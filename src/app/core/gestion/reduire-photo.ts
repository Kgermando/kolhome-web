/** Plus grand côté envoyé : assez pour les variantes de 1 280 px, léger sur un réseau 3G. */
const COTE_MAX = 1600;

/**
 * Redresse la photo selon son orientation EXIF et la réduit sur le téléphone avant l'envoi.
 * Une photo de 4 Mo en devient une d'environ 300 Ko.
 */
export async function reduirePhoto(fichier: File): Promise<Blob> {
  const image = await createImageBitmap(fichier, { imageOrientation: 'from-image' });
  const echelle = Math.min(1, COTE_MAX / Math.max(image.width, image.height));
  const toile = document.createElement('canvas');
  toile.width = Math.round(image.width * echelle);
  toile.height = Math.round(image.height * echelle);
  toile.getContext('2d')?.drawImage(image, 0, 0, toile.width, toile.height);
  image.close();
  return new Promise((reussite, echec) =>
    toile.toBlob((b) => (b ? reussite(b) : echec(new Error('photo'))), 'image/jpeg', 0.85),
  );
}
