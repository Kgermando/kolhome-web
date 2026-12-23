import { Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ConditionsAnnulation } from '../../client/conditions-annulation/conditions-annulation';
import { ReservationsApi } from '../../core/reservations/reservations-api';
import { ARIANE_ACCUEIL } from '../../core/seo/ariane';
import { schemaAriane } from '../../core/seo/schemas';
import { Seo } from '../../core/seo/seo';
import { Bouton } from '../../ui/bouton/bouton';
import { FilAriane } from '../../ui/fil-ariane/fil-ariane';
import { Icone } from '../../ui/icone/icone';

/** Joindre l'équipe : WhatsApp (pas de formulaire, il n'y a pas de messagerie), questions fréquentes. */
@Component({
  selector: 'app-contact',
  imports: [RouterLink, Bouton, ConditionsAnnulation, FilAriane, Icone],
  templateUrl: './contact.html',
  styleUrl: './contact.scss',
})
export class Contact {
  protected readonly parametres = inject(ReservationsApi).ressourceParametres();
  protected readonly ariane = [
    ARIANE_ACCUEIL,
    { libelle: $localize`:@@contact.titre-court:Contact`, chemin: 'contact' },
  ];

  protected readonly reglages = computed(() =>
    this.parametres.hasValue() ? this.parametres.value().reglages : null,
  );
  protected readonly operateurs = computed(() =>
    this.parametres.hasValue() ? this.parametres.value().operateurs : [],
  );
  /** Le numéro est enregistré au format +243… */
  protected readonly numero = computed(() => this.reglages()?.whatsapp ?? null);

  protected whatsapp(message: string): string {
    return `https://wa.me/${this.numero()?.slice(1)}?text=${encodeURIComponent(message)}`;
  }

  protected readonly messageClient = $localize`:@@contact.message-client:Bonjour KolHome, j'ai une question.`;
  protected readonly messageProprietaire = $localize`:@@contact.message-proprietaire:Bonjour KolHome, je souhaite publier mon logement à Kolwezi.`;

  constructor() {
    const seo = inject(Seo);
    seo.appliquer({
      titre: $localize`:@@contact.seo.titre:Contacter KolHome | Logements meublés à Kolwezi`,
      description: $localize`:@@contact.seo.description:Une question sur un logement, une réservation ou un paiement ? Écrivez à l'équipe KolHome sur WhatsApp.`,
      chemin: 'contact',
      donnees: [schemaAriane(seo.racine, this.ariane)],
    });
  }
}
