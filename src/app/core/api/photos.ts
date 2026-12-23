import { IMAGE_LOADER, ImageLoaderConfig } from '@angular/common';
import { Provider } from '@angular/core';

/** Mêmes largeurs que services/photo dans kolhome-api. */
const LARGEURS = [320, 640, 960, 1280];
export const SRCSET_PHOTOS = LARGEURS.map((l) => `${l}w`).join(', ');

export function adressePhoto(chemin: string, largeur: number): string {
  return `/medias/${chemin}-${largeur}.webp`;
}

/** Image JPEG de 1200 px pour les aperçus WhatsApp et réseaux sociaux. */
export function adressePartage(chemin: string): string {
  return `/medias/${chemin}-partage.jpg`;
}

const PREFIXE = 'photo:';

/** ngSrc="photo:ab/uuid" donne /medias/ab/uuid-640.webp ; les autres images restent inchangées. */
export function chargeurImages({ src, width }: ImageLoaderConfig): string {
  if (!src.startsWith(PREFIXE)) {
    return src;
  }
  const largeur = LARGEURS.find((l) => l >= (width ?? 640)) ?? LARGEURS[LARGEURS.length - 1];
  return adressePhoto(src.slice(PREFIXE.length), largeur);
}

export function provideImages(): Provider {
  return { provide: IMAGE_LOADER, useValue: chargeurImages };
}
