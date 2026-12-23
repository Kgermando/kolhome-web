import { DOCUMENT } from '@angular/common';
import { Service, computed, inject, signal } from '@angular/core';

/** Événement non standard de Chrome et Edge sur Android, absent des types du DOM. */
interface DemandeInstallation extends Event {
  prompt(): Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>;
}

const CLE_REFUS = 'kolhome.installation.refusee';
/** Après « Plus tard », on ne repropose pas avant 30 jours. */
const DELAI_REFUS = 30 * 24 * 3600 * 1000;

/**
 * Propose d'installer KolHome sur l'écran d'accueil. Android : bouton qui ouvre la fenêtre du navigateur.
 * iPhone : Safari n'a pas cette fenêtre, on explique le geste à faire.
 */
@Service()
export class Installation {
  private readonly fenetre = inject(DOCUMENT).defaultView;
  private readonly demande = signal<DemandeInstallation | null>(null);
  private readonly refusee = signal(this.refusRecent());
  private readonly installee = signal(this.estInstallee());
  private readonly iphone = /iPhone|iPad|iPod/.test(this.fenetre?.navigator.userAgent ?? '');

  /** « bouton » : Android ; « geste » : iPhone ; null : rien à proposer. */
  readonly proposition = computed<'bouton' | 'geste' | null>(() => {
    if (this.refusee() || this.installee()) {
      return null;
    }
    if (this.demande()) {
      return 'bouton';
    }
    return this.iphone ? 'geste' : null;
  });

  constructor() {
    this.fenetre?.addEventListener('beforeinstallprompt', (e) => {
      e.preventDefault();
      this.demande.set(e as DemandeInstallation);
    });
    this.fenetre?.addEventListener('appinstalled', () => this.installee.set(true));
  }

  async installer(): Promise<void> {
    const demande = this.demande();
    if (!demande) {
      return;
    }
    this.demande.set(null);
    await demande.prompt();
    const { outcome } = await demande.userChoice;
    if (outcome === 'dismissed') {
      this.plusTard();
    }
  }

  plusTard(): void {
    this.refusee.set(true);
    try {
      this.fenetre?.localStorage.setItem(CLE_REFUS, String(Date.now()));
    } catch {
      // Stockage refusé (navigation privée) : la proposition reviendra à la prochaine visite.
    }
  }

  private refusRecent(): boolean {
    try {
      const le = Number(this.fenetre?.localStorage.getItem(CLE_REFUS));
      return le > 0 && Date.now() - le < DELAI_REFUS;
    } catch {
      return false;
    }
  }

  private estInstallee(): boolean {
    const f = this.fenetre;
    if (!f) {
      return true; // Rendu serveur : rien à proposer.
    }
    const iosStandalone = (f.navigator as Navigator & { standalone?: boolean }).standalone;
    return f.matchMedia?.('(display-mode: standalone)').matches || iosStandalone === true;
  }
}
