import {
  Component,
  DOCUMENT,
  ElementRef,
  computed,
  effect,
  inject,
  input,
  signal,
  viewChild,
} from '@angular/core';
import { Router } from '@angular/router';
import { firstValueFrom } from 'rxjs';
import { codeErreur, messageErreur } from '../../core/api/messages-erreur';
import { Compte } from '../../core/compte/compte';
import { chargerGoogle } from '../../core/compte/google';
import { adresseRetour } from '../../core/compte/retour';
import { LANGUE } from '../../core/langue/langue';
import { ReservationsApi } from '../../core/reservations/reservations-api';
import { Bouton } from '../../ui/bouton/bouton';
import { Champ } from '../../ui/champ/champ';

/** Caché tant que GOOGLE_CLIENT_ID n'est pas réglé dans l'API. */
@Component({
  selector: 'app-bouton-google',
  imports: [Bouton, Champ],
  templateUrl: './bouton-google.html',
  styleUrl: './bouton-google.scss',
})
export class BoutonGoogle {
  readonly retour = input<string>();

  private readonly compte = inject(Compte);
  private readonly router = inject(Router);
  private readonly document = inject(DOCUMENT);
  private readonly langue = inject(LANGUE);
  private readonly parametres = inject(ReservationsApi).ressourceParametres();
  private readonly emplacement = viewChild<ElementRef<HTMLElement>>('emplacement');

  protected readonly clientId = computed(() =>
    this.parametres.hasValue() ? this.parametres.value().googleClientId : '',
  );
  /** Jeton gardé pendant que le client donne son numéro (première connexion). */
  private jeton = '';
  protected readonly demandeTelephone = signal(false);
  protected readonly telephone = signal('');
  protected readonly erreur = signal('');
  protected readonly envoi = signal(false);

  constructor() {
    effect(() => {
      const id = this.clientId();
      const element = this.emplacement()?.nativeElement;
      if (id && element) {
        this.afficher(id, element);
      }
    });
  }

  private async afficher(id: string, element: HTMLElement): Promise<void> {
    try {
      const google = await chargerGoogle(this.document);
      google.initialize({
        client_id: id,
        callback: (r) => this.connecter(r.credential),
        use_fedcm_for_button: true,
      });
      google.renderButton(element, {
        text: 'continue_with',
        shape: 'rectangular',
        width: 300,
        locale: this.langue,
      });
    } catch {
      this.erreur.set(
        $localize`:@@google.indisponible:La connexion avec Google ne répond pas. Utilisez votre numéro.`,
      );
    }
  }

  protected lireTelephone(evenement: Event): void {
    this.telephone.set((evenement.target as HTMLInputElement).value);
  }

  protected terminer(evenement: Event): void {
    evenement.preventDefault();
    this.connecter(this.jeton, this.telephone());
  }

  private async connecter(jeton: string, telephone = ''): Promise<void> {
    this.jeton = jeton;
    this.erreur.set('');
    this.envoi.set(true);
    try {
      const u = await firstValueFrom(this.compte.google(jeton, telephone));
      await this.router.navigateByUrl(adresseRetour(this.retour(), u?.role));
    } catch (e) {
      if (codeErreur(e) === 'telephone_requis') {
        this.demandeTelephone.set(true);
      } else {
        this.erreur.set(messageErreur(e));
      }
    } finally {
      this.envoi.set(false);
    }
  }
}
