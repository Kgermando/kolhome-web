import { httpResource } from '@angular/common/http';
import { Component, input, linkedSignal, output } from '@angular/core';
import {
  FormField,
  FormRoot,
  form,
  max,
  maxLength,
  min,
  minLength,
  required,
} from '@angular/forms/signals';
import { Equipement, TypeLogement } from '../../core/api/logement';
import { Quartier } from '../../core/api/quartier';
import { Annonce, SaisieAnnonce } from '../../core/gestion/gestion';
import { EQUIPEMENTS } from '../../core/logements/libelles';
import { premiereErreur } from '../../client/formulaires';
import { Bouton } from '../../ui/bouton/bouton';
import { Champ } from '../../ui/champ/champ';

interface Modele {
  type: TypeLogement;
  nom: string;
  quartier: string;
  chambres: number;
  capacite: number;
  /** En dollars dans le champ ; en centimes pour l'API. */
  prix: number;
  description: string;
  equipements: Equipement[];
}

function depuis(a: Annonce | undefined): Modele {
  return a
    ? {
        type: a.type,
        nom: a.nom,
        quartier: a.quartier.slug,
        chambres: a.chambres,
        capacite: a.capacite,
        prix: a.prixNuitCents / 100,
        description: a.description,
        equipements: [...a.equipements],
      }
    : {
        type: 'appartement',
        nom: '',
        quartier: '',
        chambres: 1,
        capacite: 2,
        prix: 50,
        description: '',
        equipements: [],
      };
}

/** Saisie d'un logement, partagée par l'équipe et les propriétaires. */
@Component({
  selector: 'app-formulaire-annonce',
  imports: [FormField, FormRoot, Bouton, Champ],
  templateUrl: './formulaire-annonce.html',
  styleUrl: './formulaire-annonce.scss',
})
export class FormulaireAnnonce {
  readonly annonce = input<Annonce>();
  readonly envoi = input(false);
  readonly bouton = input($localize`:@@espace.formulaire-annonce.enregistrer:Enregistrer`);
  readonly enregistre = output<SaisieAnnonce>();

  protected readonly quartiers = httpResource<Quartier[]>(() => ({
    url: '/api/v1/quartiers',
    params: { langue: 'fr' },
  }));
  protected readonly equipements = Object.entries(EQUIPEMENTS) as [Equipement, string][];
  protected readonly premiereErreur = premiereErreur;
  private readonly modele = linkedSignal(() => depuis(this.annonce()));

  protected readonly f = form(
    this.modele,
    (p) => {
      required(p.nom, {
        message: $localize`:@@espace.formulaire-annonce.donnez-nom-logement:Donnez un nom au logement.`,
      });
      minLength(p.nom, 3, {
        message: $localize`:@@espace.formulaire-annonce.nom-doit-avoir-moins:Le nom doit avoir au moins 3 caractères.`,
      });
      maxLength(p.nom, 80, {
        message: $localize`:@@espace.formulaire-annonce.nom-doit-avoir-plus:Le nom doit avoir au plus 80 caractères.`,
      });
      required(p.quartier, {
        message: $localize`:@@espace.formulaire-annonce.choisissez-quartier:Choisissez le quartier.`,
      });
      min(p.chambres, 0, {
        message: $localize`:@@espace.formulaire-annonce.ecrivez-0-studio:Écrivez 0 pour un studio.`,
      });
      max(p.chambres, 20, {
        message: $localize`:@@espace.formulaire-annonce.20-chambres-plus:20 chambres au plus.`,
      });
      min(p.capacite, 1, {
        message: $localize`:@@espace.formulaire-annonce.1-personne-moins:1 personne au moins.`,
      });
      max(p.capacite, 40, {
        message: $localize`:@@espace.formulaire-annonce.40-personnes-plus:40 personnes au plus.`,
      });
      min(p.prix, 5, {
        message: $localize`:@@espace.formulaire-annonce.prix-doit-etre-moins:Le prix doit être d’au moins 5 $.`,
      });
      max(p.prix, 2000, {
        message: $localize`:@@espace.formulaire-annonce.prix-doit-etre-2:Le prix doit être de 2 000 $ au plus.`,
      });
      maxLength(p.description, 2000, {
        message: $localize`:@@espace.formulaire-annonce.2-000-caracteres-plus:2 000 caractères au plus.`,
      });
    },
    {
      submission: {
        action: async () => {
          const m = this.modele();
          this.enregistre.emit({
            type: m.type,
            nom: m.nom,
            quartier: m.quartier,
            chambres: m.chambres,
            capacite: m.capacite,
            prixNuitCents: Math.round(m.prix * 100),
            description: m.description,
            equipements: m.equipements,
          });
        },
      },
    },
  );

  protected coche(code: Equipement): boolean {
    return this.modele().equipements.includes(code);
  }

  protected basculer(code: Equipement): void {
    this.modele.update((m) => ({
      ...m,
      equipements: m.equipements.includes(code)
        ? m.equipements.filter((e) => e !== code)
        : [...m.equipements, code],
    }));
  }
}
