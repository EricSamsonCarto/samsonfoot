// Practice details live here once; every page and Google's structured data read from this file.
import headshot from './assets/headshot.jpg';

export const site = {
  name: 'Samson Foot + Ankle',
  url: 'https://samsonfoot.com',
  phone: '207-458-1809',
  fax: '207-955-4837',
  street: '20 Main St',
  city: 'Oakland',
  region: 'ME',
  zip: '04963',
  hoursDays: 'Tuesday-Wednesday-Thursday',
  hoursTime: '9:00 AM - 5:00 PM',
  hoursSchema: 'Tu-Th 09:00-17:00',
  lat: 44.5474247,
  lng: -69.7149764,
  // the practice's Google Business Profile listing
  googleMaps: 'https://www.google.com/maps?cid=15497999993734704813',
  appleMaps: 'https://maps.apple.com/place?address=20+Main+St%2C+Oakland%2C+ME++04963%2C+United+States&coordinate=44.5474685%2C-69.7150203&name=20+Main+St',
};

const address = {
  '@type': 'PostalAddress',
  streetAddress: site.street,
  addressLocality: site.city,
  addressRegion: site.region,
  postalCode: site.zip,
  addressCountry: 'US',
};

const image = new URL(headshot.src, site.url).href;

export const practiceSchema = {
  '@context': 'https://schema.org',
  '@type': 'Podiatric',
  '@id': `${site.url}/#practice`,
  name: site.name,
  alternateName: ['Samson Foot and Ankle', 'Samson Podiatry'],
  description: 'Direct care podiatric practice in Oakland, Maine specializing in foot and ankle surgery',
  url: site.url,
  telephone: site.phone,
  faxNumber: site.fax,
  image,
  hasMap: site.googleMaps,
  address,
  geo: { '@type': 'GeoCoordinates', latitude: site.lat, longitude: site.lng },
  areaServed: [
    { '@type': 'City', name: 'Oakland' },
    { '@type': 'City', name: 'Waterville' },
    { '@type': 'State', name: 'Maine' },
  ],
  medicalSpecialty: 'Podiatric',
  priceRange: '$$',
  paymentAccepted: 'Cash, Check, Card',
  openingHours: site.hoursSchema,
};

export const physicianSchema = {
  '@context': 'https://schema.org',
  '@type': 'Physician',
  '@id': `${site.url}/about/#dr-samson`,
  name: 'Dr. Richard T. Samson, DPM',
  description: 'Board-certified podiatrist and foot and ankle surgeon with almost 30 years of experience serving Oakland, Waterville, Augusta, and central Maine.',
  url: `${site.url}/about/`,
  image,
  telephone: site.phone,
  medicalSpecialty: 'Podiatric',
  qualification: [
    'Doctor of Podiatric Medicine (DPM)',
    'Diplomate, American Board of Foot and Ankle Surgery',
    'Fellow, American College of Foot and Ankle Surgeons',
  ],
  alumniOf: [
    { '@type': 'EducationalOrganization', name: 'Temple University School of Podiatric Medicine' },
    { '@type': 'EducationalOrganization', name: 'UPenn Presbyterian Medical Center' },
  ],
  hospitalAffiliation: { '@type': 'Hospital', name: 'MaineGeneral Medical Center' },
  memberOf: { '@id': practiceSchema['@id'] },
  address,
  areaServed: [
    { '@type': 'City', name: 'Fairfield' },
    { '@type': 'City', name: 'Winslow' },
    { '@type': 'City', name: 'Oakland' },
    { '@type': 'City', name: 'Waterville' },
    { '@type': 'City', name: 'Augusta' },
    { '@type': 'State', name: 'Maine' },
  ],
};

/** Google shows this trail ("samsonfoot.com › Services › Bunions") in search results. */
export function breadcrumbSchema(trail: [name: string, path: string][]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: trail.map(([name, path], i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name,
      item: new URL(path, site.url).href,
    })),
  };
}
