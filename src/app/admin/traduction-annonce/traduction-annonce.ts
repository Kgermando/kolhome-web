import { Component, computed, inject, input, linkedSignal, output } from '@angular/core';
import { FormField, FormRoot, form, maxLength, minLength } from '@angular/forms/signals';
import { premiereErreur } from '../../client/formulaires';
import { Action } from '../../core/gestion/action';
import { AnnoncesApi } from '../../core/gestion/annonces-api';
import { Annonce, LangueTraduite } from '../../core/gestion/gestion';
import { Bouton } from '../../ui/bouton/bouton';
import { Champ } from '../../ui/champ/champ';

/** Phrase entière : la majuscule du nom de langue dépend de la langue du site. */
const BOUTONS: Record<LangueTraduite, string> = {
  en: $localize`:@@admin.traduction-annonce.enregistrer-en:Enregistrer en anglais`,
  sw: $localize`:@@admin.traduction-annonce.enregistrer-sw:Enregistrer en swahili`,
};

const NOMS: Record<LangueTraduite, string> = {
  en: $localize`:@@admin.traduction-annonce.anglais:Anglais`,
  sw: $localize`:@@admin.traduction-annonce.swahili:Swahili`,
};

/** Texte d'une annonce dans une autre langue. Le propriétaire écrit en français ; l'équipe traduit. */
@Component({
  selector: 'app-traduction-annonce',
  imports: [FormField, FormRoot, Bouton, Champ],
  templateUrl: './traduction-annonce.html',
  styleUrl: './traduction-annonce.scss',
})
export class TraductionAnnonce {
  private readonly api = inject(AnnoncesApi);
  readonly annonce = input.required<Annonce>();
  readonly langue = input.required<LangueTraduite>();
  readonly modifiee = output<Annonce>();

  protected readonly premiereErreur = premiereErreur;
  protected readonly action = new Action();
  protected readonly nomLangue = computed(() => NOMS[this.langue()]);
  protected readonly bouton = computed(() => BOUTONS[this.langue()]);
  protected readonly actuelle = computed(() =>
    this.annonce().traductions.find((t) => t.langue === this.langue()),
  );
  private readonly modele = linkedSignal(() => {
    const t = this.actuelle();
    return { nom: t?.nom ?? '', description: t?.description ?? '', relue: t?.relue ?? false };
  });

  protected readonly f = form(
    this.modele,
    (p) => {
      minLength(p.nom, 3, {
        message: $localize`:@@admin.traduction-annonce.nom-doit-avoir-moins:Le nom doit avoir au moins 3 caractères.`,
      });
      maxLength(p.nom, 80, {
        message: $localize`:@@admin.traduction-annonce.nom-doit-avoir-plus:Le nom doit avoir au plus 80 caractères.`,
      });
      maxLength(p.description, 2000, {
        message: $localize`:@@admin.traduction-annonce.2-000-caracteres-plus:2 000 caractères au plus.`,
      });
    },
    {
      submission: {
        action: async () => {
          const m = this.modele();
          const retiree = !m.nom.trim();
          const a = await this.action.lancer(
            () => this.api.traduire(this.annonce().id, this.langue(), m),
            retiree
              ? $localize`:@@admin.traduction-annonce.traduction-retiree-site-montre:Traduction retirée : le site montre le français.`
              : $localize`:@@admin.traduction-annonce.traduction-enregistree:Traduction enregistrée.`,
          );
          if (a) {
            this.modifiee.emit(a);
          }
        },
      },
    },
  );
}
