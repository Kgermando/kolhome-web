import { LogementDetail } from '../api/logement';
import { adressePhoto } from '../api/photos';
import { EQUIPEMENTS } from '../logements/libelles';
import { JsonLd } from './donnees-structurees';

export interface EtapeAriane {
  libelle: string;
  /** Chemin sans la langue. */
  chemin: string;
}

export function schemaOrganisation(origine: string, racine: string): JsonLd {
  return {
    '@type': 'Organization',
    '@id': `${origine}/#organisation`,
    name: 'KolHome',
    url: racine,
    logo: `${racine}icons/icone-512.png`,
    areaServed: { '@type': 'City', name: 'Kolwezi' },
  };
}

export function schemaAriane(racine: string, etapes: readonly EtapeAriane[]): JsonLd {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: etapes.map((etape, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: etape.libelle,
      item: racine + etape.chemin,
    })),
  };
}

export function schemaLogement(origine: string, url: string, l: LogementDetail): JsonLd {
  return {
    '@type': [l.type === 'maison' ? 'House' : 'Apartment', 'Product'],
    '@id': url,
    url,
    name: l.nom,
    description: l.description,
    image: l.photos.map((p) => origine + adressePhoto(p.chemin, 1280)),
    numberOfBedrooms: l.chambres,
    occupancy: { '@type': 'QuantitativeValue', maxValue: l.capacite, unitCode: 'C62' },
    amenityFeature: l.equipements.map((e) => ({
      '@type': 'LocationFeatureSpecification',
      name: EQUIPEMENTS[e],
      value: true,
    })),
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Kolwezi',
      streetAddress: l.quartier.nom,
      addressCountry: 'CD',
    },
    offers: {
      '@type': 'Offer',
      url,
      priceCurrency: 'USD',
      price: l.prixNuitCents / 100,
      priceSpecification: {
        '@type': 'UnitPriceSpecification',
        price: l.prixNuitCents / 100,
        priceCurrency: 'USD',
        unitCode: 'DAY',
      },
      seller: { '@id': `${origine}/#organisation` },
    },
  };
}
