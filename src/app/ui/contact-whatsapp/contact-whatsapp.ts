import { Component, computed, inject, input } from '@angular/core';
import { ReservationsApi } from '../../core/reservations/reservations-api';
import { Bouton } from '../bouton/bouton';

/** Caché tant que l'équipe n'a pas renseigné de numéro WhatsApp. */
@Component({
  selector: 'app-contact-whatsapp',
  imports: [Bouton],
  templateUrl: './contact-whatsapp.html',
  styleUrl: './contact-whatsapp.scss',
})
export class ContactWhatsapp {
  readonly message = input.required<string>();
  private readonly parametres = inject(ReservationsApi).ressourceParametres();

  protected readonly lien = computed(() => {
    const numero = this.parametres.hasValue() && this.parametres.value().reglages.whatsapp;
    return numero
      ? `https://wa.me/${numero.slice(1)}?text=${encodeURIComponent(this.message())}`
      : null;
  });
}
