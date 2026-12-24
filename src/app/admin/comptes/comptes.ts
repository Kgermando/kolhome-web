import { DatePipe } from '@angular/common';
import { HttpClient, httpResource } from '@angular/common/http';
import { Component, computed, inject, input, signal } from '@angular/core';
import { FormField, FormRoot, form, required } from '@angular/forms/signals';
import { Router, RouterLink } from '@angular/router';
import { premiereErreur } from '../../client/formulaires';
import { Compte as CompteConnecte } from '../../core/compte/compte';
import { Action, messageApi } from '../../core/gestion/action';
import { Compte, CompteGere, ListeComptes } from '../../core/gestion/gestion';
import { FORMAT_DATE_HEURE, ROLES } from '../../core/gestion/libelles';
import { Seo } from '../../core/seo/seo';
import { Bouton } from '../../ui/bouton/bouton';
import { Champ } from '../../ui/champ/champ';
import { Pagination } from '../../ui/pagination/pagination';
import { Confirmer } from '../../espace/confirmer/confirmer';

type Role = Compte['role'];

const FILTRES_ROLE: { valeur: string; libelle: string }[] = [
  { valeur: '', libelle: $localize`:@@admin.comptes.filtre-tous:Tous` },
  { valeur: 'client', libelle: $localize`:@@admin.comptes.filtre-clients:Clients` },
  { valeur: 'proprietaire', libelle: $localize`:@@admin.comptes.filtre-proprietaires:Propriétaires` },
  { valeur: 'equipe', libelle: $localize`:@@admin.comptes.filtre-equipe:Équipe` },
  { valeur: 'admin', libelle: $localize`:@@admin.comptes.filtre-admins:Admins` },
];

const FILTRES_STATUT: { valeur: string; libelle: string }[] = [
  { valeur: '', libelle: $localize`:@@admin.comptes.statut-tous:Actifs et désactivés` },
  { valeur: 'actifs', libelle: $localize`:@@admin.comptes.statut-actifs:Actifs` },
  { valeur: 'desactives', libelle: $localize`:@@admin.comptes.statut-desactives:Désactivés` },
];

/** Ce que chaque rôle peut faire, montré à côté du choix du rôle. */
const DROITS: Record<Role, string> = {
  client: $localize`:@@admin.comptes.droits-client:Réserve et paie ses séjours.`,
  proprietaire: $localize`:@@admin.comptes.droits-proprietaire:Ajoute ses logements, bloque des dates, suit ses versements.`,
  equipe: $localize`:@@admin.comptes.droits-equipe:Confirme les paiements, suit les séjours, vérifie les logements.`,
  admin: $localize`:@@admin.comptes.droits-admin:Tous les droits : commissions, publication, versements, comptes, journal, taux et réglages.`,
};

/** Comptes : tous les utilisateurs, leur rôle, leur activation, et l'aide aux mots de passe oubliés. */
@Component({
  selector: 'app-comptes',
  imports: [DatePipe, FormField, FormRoot, RouterLink, Bouton, Champ, Confirmer, Pagination],
  templateUrl: './comptes.html',
  styleUrl: './comptes.scss',
})
export class Comptes {
  /** Paramètres de l'adresse : un lien partagé ouvre la même liste. */
  readonly role = input<string>();
  readonly statut = input<string>();
  readonly recherche = input<string>();
  readonly page = input<string>();

  private readonly http = inject(HttpClient);
  private readonly router = inject(Router);
  private readonly moi = inject(CompteConnecte);
  protected readonly roles = ROLES;
  protected readonly droits = DROITS;
  protected readonly listeRoles = Object.keys(DROITS) as Role[];
  protected readonly filtresRole = FILTRES_ROLE;
  protected readonly filtresStatut = FILTRES_STATUT;
  protected readonly formatDate = FORMAT_DATE_HEURE;
  protected readonly messageApi = messageApi;
  protected readonly premiereErreur = premiereErreur;
  protected readonly action = new Action();
  protected readonly numero = computed(() => Math.max(1, Math.trunc(Number(this.page())) || 1));
  protected readonly liste = httpResource<ListeComptes>(() => ({
    url: '/api/v1/admin/comptes',
    params: {
      role: this.role() ?? '',
      statut: this.statut() ?? '',
      recherche: this.recherche() ?? '',
      page: this.numero(),
    },
  }));
  /** Rôle choisi dans la liste déroulante de chaque compte, avant confirmation. */
  protected readonly choix = signal<Record<string, Role>>({});
  /** Mot de passe provisoire, montré une seule fois. */
  protected readonly provisoire = signal<{
    nom: string;
    telephone: string;
    motDePasse: string;
  } | null>(null);
  private readonly modele = signal<{ nom: string; telephone: string; role: Role }>({
    nom: '',
    telephone: '',
    role: 'proprietaire',
  });

  protected readonly f = form(
    this.modele,
    (p) => {
      required(p.nom, {
        message: $localize`:@@admin.comptes.ecrivez-nom-complet:Écrivez le nom complet.`,
      });
      required(p.telephone, {
        message: $localize`:@@admin.comptes.ecrivez-numero:Écrivez le numéro.`,
      });
    },
    {
      submission: {
        action: async () => {
          const r = await this.action.lancer(() =>
            this.http.post<{ utilisateur: Compte; motDePasse: string }>(
              '/api/v1/admin/utilisateurs',
              this.modele(),
            ),
          );
          if (r) {
            this.provisoire.set({
              nom: r.utilisateur.nom,
              telephone: r.utilisateur.telephone,
              motDePasse: r.motDePasse,
            });
            this.modele.set({ nom: '', telephone: '', role: 'proprietaire' });
            this.f().reset();
            this.liste.reload();
          }
        },
      },
    },
  );

  constructor() {
    inject(Seo).prive($localize`:@@admin.comptes.comptes:Comptes`);
  }

  /** Son propre compte se gère dans « Mon compte » : pas d'action ici. */
  protected estMoi(c: CompteGere): boolean {
    return this.moi.utilisateur()?.id === c.id;
  }

  protected texteTotal(total: number): string {
    if (total === 0) {
      return $localize`:@@admin.comptes.total-aucun:Aucun compte`;
    }
    return total === 1
      ? $localize`:@@admin.comptes.total-un:1 compte`
      : $localize`:@@admin.comptes.total-plusieurs:${total}:nombre: comptes`;
  }

  protected roleChoisi(c: CompteGere): Role {
    return this.choix()[c.id] ?? c.role;
  }

  protected choisirRole(c: CompteGere, evenement: Event): void {
    const role = (evenement.target as HTMLSelectElement).value as Role;
    this.choix.update((tous) => ({ ...tous, [c.id]: role }));
  }

  protected chercher(evenement: Event): void {
    const texte = (evenement.target as HTMLInputElement).value.trim();
    void this.router.navigate([], {
      queryParams: { recherche: texte || null, page: null },
      queryParamsHandling: 'merge',
    });
  }

  protected questionRole(c: CompteGere): string {
    const role = this.roles[this.roleChoisi(c)];
    return $localize`:@@admin.comptes.question-role:${c.nom}:nom: deviendra « ${role}:role: ». Ses droits changent tout de suite.`;
  }

  protected questionActif(c: CompteGere): string {
    return c.actif
      ? $localize`:@@admin.comptes.question-desactiver:${c.nom}:nom: ne pourra plus se connecter et ses appareils seront déconnectés.`
      : $localize`:@@admin.comptes.question-reactiver:${c.nom}:nom: pourra de nouveau se connecter.`;
  }

  protected questionMotDePasse(c: CompteGere): string {
    return $localize`:@@admin.comptes.question-mot-de-passe:Avez-vous vérifié que c’est bien ${c.nom}:nom: ? Ses appareils seront déconnectés.`;
  }

  protected async changerRole(c: CompteGere): Promise<void> {
    const role = this.roleChoisi(c);
    await this.action.lancer(
      () => this.http.put(`/api/v1/admin/utilisateurs/${c.id}/role`, { role }),
      $localize`:@@admin.comptes.role-change:${c.nom}:nom: est maintenant « ${this.roles[role]}:role: ».`,
    );
    if (!this.action.erreur()) {
      this.choix.update(({ [c.id]: _, ...autres }) => autres);
    }
    this.liste.reload();
  }

  protected async changerActif(c: CompteGere): Promise<void> {
    await this.action.lancer(
      () => this.http.put(`/api/v1/admin/utilisateurs/${c.id}/actif`, { actif: !c.actif }),
      c.actif
        ? $localize`:@@admin.comptes.desactive:Le compte de ${c.nom}:nom: est désactivé.`
        : $localize`:@@admin.comptes.reactive:Le compte de ${c.nom}:nom: est réactivé.`,
    );
    this.liste.reload();
  }

  protected async reinitialiser(c: CompteGere): Promise<void> {
    const r = await this.action.lancer(() =>
      this.http.post<{ motDePasse: string }>(
        `/api/v1/admin/utilisateurs/${c.id}/mot-de-passe`,
        null,
      ),
    );
    if (r) {
      this.provisoire.set({ nom: c.nom, telephone: c.telephone, motDePasse: r.motDePasse });
    }
  }
}
