import { DOCUMENT, Service, inject } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { LANGUE } from '../langue/langue';
import { CodeLangue, LANGUES, LANGUE_PAR_DEFAUT } from '../langue/langues';
import { DonneesStructurees, JsonLd } from './donnees-structurees';
import { ORIGINE_SITE } from './origine-site';

export interface PageSeo {
  titre: string;
  description: string;
  /** Chemin sans la langue : '' pour l'accueil, 'logements'… */
  chemin: string;
  /** Faux pour les pages d'erreur et les espaces privés. */
  indexable?: boolean;
  /** Langues dont le contenu est traduit et relu. */
  langues?: readonly CodeLangue[];
  /** Image de partage, depuis la racine du site. */
  image?: string;
  donnees?: readonly JsonLd[];
}

const OG_LOCALES: Record<CodeLangue, string> = { fr: 'fr_CD', en: 'en_US', sw: 'sw_CD' };

@Service()
export class Seo {
  private readonly document = inject(DOCUMENT);
  private readonly titre = inject(Title);
  private readonly meta = inject(Meta);
  private readonly langue = inject(LANGUE);
  private readonly donnees = inject(DonneesStructurees);
  readonly origine = inject(ORIGINE_SITE);
  /** Accueil de la langue affichée, avec la barre finale. */
  readonly racine = this.url(this.langue, '');

  appliquer(page: PageSeo): void {
    const langues = LANGUES.filter((l) => l.relue && (page.langues?.includes(l.code) ?? true)).map(
      (l) => l.code,
    );
    const indexable = (page.indexable ?? true) && langues.includes(this.langue);
    const url = this.url(this.langue, page.chemin);

    this.titre.setTitle(page.titre);
    this.meta.updateTag({ name: 'description', content: page.description });
    this.meta.updateTag({ name: 'robots', content: indexable ? 'index, follow' : 'noindex' });
    this.meta.updateTag({ property: 'og:site_name', content: 'KolHome' });
    this.meta.updateTag({ property: 'og:type', content: 'website' });
    this.meta.updateTag({ property: 'og:title', content: page.titre });
    this.meta.updateTag({ property: 'og:description', content: page.description });
    this.meta.updateTag({ property: 'og:url', content: url });
    this.meta.updateTag({ property: 'og:locale', content: OG_LOCALES[this.langue] });
    this.meta.updateTag({
      property: 'og:image',
      content: page.image ? this.origine + page.image : `${this.racine}icons/icone-512.png`,
    });
    this.meta.updateTag({
      name: 'twitter:card',
      content: page.image ? 'summary_large_image' : 'summary',
    });
    this.donnees.appliquer(indexable ? (page.donnees ?? []) : []);

    this.document.head.querySelectorAll('link[data-seo]').forEach((lien) => lien.remove());
    if (indexable) {
      this.ajouterLien('canonical', url);
      for (const code of langues) {
        this.ajouterLien('alternate', this.url(code, page.chemin), code);
      }
      this.ajouterLien('alternate', this.url(LANGUE_PAR_DEFAUT, page.chemin), 'x-default');
    }
  }

  /** Page d'un espace privé : un titre, et jamais d'indexation. */
  prive(titre: string): void {
    this.appliquer({ titre: `${titre} | KolHome`, description: '', chemin: '', indexable: false });
  }

  /** Adresse complète d'une page dans la langue affichée. */
  adresse(chemin: string): string {
    return this.racine + chemin;
  }

  private url(langue: CodeLangue, chemin: string): string {
    return `${this.origine}/${langue}/${chemin}`;
  }

  private ajouterLien(rel: string, href: string, hreflang?: string): void {
    const lien = this.document.createElement('link');
    lien.setAttribute('rel', rel);
    if (hreflang) {
      lien.setAttribute('hreflang', hreflang);
    }
    lien.setAttribute('href', href);
    lien.setAttribute('data-seo', '');
    this.document.head.appendChild(lien);
  }
}
