import { DatePipe } from '@angular/common';
import {
  Component,
  LOCALE_ID,
  afterNextRender,
  computed,
  effect,
  inject,
  input,
  signal,
} from '@angular/core';
import { LogementDetail } from '../../core/api/logement';
import { adressePartage } from '../../core/api/photos';
import { Resultat } from '../../core/api/resultat';
import { Jour } from '../../core/dates/dates';
import { EQUIPEMENTS, TYPES, chambres, personnes } from '../../core/logements/libelles';
import { MontantPipe } from '../../core/prix/montant';
import { prixParNuit } from '../../core/prix/prix';
import { ReservationsApi } from '../../core/reservations/reservations-api';
import { ARIANE_ACCUEIL, ARIANE_LOGEMENTS, arianeQuartier } from '../../core/seo/ariane';
import { schemaAriane, schemaLogement, schemaOrganisation } from '../../core/seo/schemas';
import { Seo } from '../../core/seo/seo';
import { RouterLink } from '@angular/router';
import { Badge } from '../../ui/badge/badge';
import { BasculeMonnaie } from '../../ui/bascule-monnaie/bascule-monnaie';
import { Bouton } from '../../ui/bouton/bouton';
import { Calendrier } from '../../ui/calendrier/calendrier';
import { ContactWhatsapp } from '../../ui/contact-whatsapp/contact-whatsapp';
import { FilAriane } from '../../ui/fil-ariane/fil-ariane';
import { Icone } from '../../ui/icone/icone';
import { PhotoLogement } from '../../ui/photo-logement/photo-logement';
import { Prix } from '../../ui/prix/prix';
import { EtatPage } from '../etat-page/etat-page';

@Component({
  selector: 'app-fiche',
  imports: [
    DatePipe,
    MontantPipe,
    RouterLink,
    Calendrier,
    Badge,
    BasculeMonnaie,
    Bouton,
    ContactWhatsapp,
    FilAriane,
    Icone,
    PhotoLogement,
    Prix,
    EtatPage,
  ],
  templateUrl: './fiche.html',
  styleUrl: './fiche.scss',
})
export class Fiche {
  readonly resultat = input.required<Resultat<LogementDetail>>();

  private readonly locale = inject(LOCALE_ID);
  private readonly seo = inject(Seo);
  protected readonly equipements = EQUIPEMENTS;
  protected readonly types = TYPES;
  protected readonly chambres = chambres;
  protected readonly personnes = personnes;

  /** Dates choisies sur le calendrier, transmises à la page « Réserver ». */
  protected readonly debut = signal<Jour | null>(null);
  protected readonly fin = signal<Jour | null>(null);
  /** Le calendrier dépend du jour : il n'est chargé que dans le navigateur. */
  private readonly navigateur = signal(false);
  private readonly slug = computed(() => {
    const r = this.resultat();
    return this.navigateur() && r.etat === 'ok' ? r.valeur.slug : undefined;
  });
  private readonly api = inject(ReservationsApi);
  protected readonly datesPrises = this.api.ressourceDatesPrises(this.slug);
  protected readonly devis = this.api.ressourceDevis(() => {
    const slug = this.slug();
    const arrivee = this.debut();
    const depart = this.fin();
    return slug && arrivee && depart ? { slug, arrivee, depart } : undefined;
  });
  protected readonly dates = computed(() => {
    const arrivee = this.debut();
    const depart = this.fin();
    return arrivee && depart ? { arrivee, depart } : {};
  });

  protected readonly ariane = computed(() => {
    const r = this.resultat();
    return r.etat === 'ok'
      ? [
          ARIANE_ACCUEIL,
          ARIANE_LOGEMENTS,
          arianeQuartier(r.valeur.quartier),
          { libelle: r.valeur.nom, chemin: `logement/${r.valeur.slug}` },
        ]
      : [];
  });

  constructor() {
    afterNextRender(() => this.navigateur.set(true));
    effect(() => {
      const r = this.resultat();
      if (r.etat === 'ok') {
        this.decrire(r.valeur);
      }
    });
  }

  /** Le type n'est pas répété s'il figure déjà dans le nom (« Appartement 3 chambres »). */
  protected lieu(l: LogementDetail): string {
    const type = TYPES[l.type];
    const quartier = `${l.quartier.nom}, Kolwezi`;
    return l.nom.toLocaleLowerCase().includes(type.toLocaleLowerCase())
      ? quartier
      : `${type} · ${quartier}`;
  }

  protected effacer(): void {
    this.debut.set(null);
    this.fin.set(null);
  }

  protected question(nom: string): string {
    return $localize`:@@whatsapp.question:Bonjour, j'ai une question sur ce logement : ${nom}:nom:`;
  }

  private decrire(l: LogementDetail): void {
    const { origine, racine } = this.seo;
    const prix = prixParNuit(l.prixNuitCents, this.locale);
    const chemin = `logement/${l.slug}`;
    const atouts = l.equipements.slice(0, 3).map((e) => EQUIPEMENTS[e]);
    this.seo.appliquer({
      titre: $localize`:@@fiche.seo.titre:${l.nom}:nom:, ${l.quartier.nom}:quartier:, Kolwezi · ${prix}:prix: | KolHome`,
      description: [
        `${TYPES[l.type]}, ${l.quartier.nom}, Kolwezi`,
        chambres(l.chambres),
        personnes(l.capacite),
        ...atouts,
        prix,
      ].join(' · '),
      chemin,
      langues: l.langues,
      indexable: !l.exemple,
      image: l.photo ? adressePartage(l.photo.chemin) : undefined,
      donnees: [
        schemaOrganisation(origine, racine),
        schemaLogement(origine, this.seo.adresse(chemin), l),
        schemaAriane(racine, this.ariane()),
      ],
    });
  }
}
