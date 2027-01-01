import { approach, services, site } from './site';

/**
 * Structured data for search engines. Left out on purpose:
 * - street address and prices: the client does not publish them
 * - reviews and FAQ: Google shows no rich result for them on a business's own site
 */
export function schema(home: string) {
  const person = `${home}#caterine`;
  const practice = `${home}#consulta`;
  const inLanguage = 'es-PE';
  return {
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'WebSite', '@id': `${home}#web`, url: home, name: site.name, inLanguage, publisher: { '@id': person } },
      {
        '@type': 'WebPage', '@id': home, url: home, name: site.title, description: site.description, inLanguage,
        isPartOf: { '@id': `${home}#web` }, about: { '@id': practice }, mainEntity: { '@id': person },
      },
      {
        '@type': 'Person', '@id': person, name: site.name, url: home, image: `${home}compartir.jpg`,
        jobTitle: 'Psicóloga clínica y psicoterapeuta',
        identifier: { '@type': 'PropertyValue', name: 'Colegio de Psicólogos del Perú', value: site.license },
        alumniOf: { '@type': 'CollegeOrUniversity', name: 'Universidad Femenina del Sagrado Corazón (UNIFÉ)' },
        knowsAbout: [...approach.items.map((item) => item.name), ...services.items.map((item) => item.title)],
        worksFor: { '@id': practice },
        sameAs: [site.instagram.href],
      },
      {
        '@type': 'MedicalBusiness', '@id': practice, name: `${site.name}, ${site.tagline.toLowerCase()}`, url: home,
        image: `${home}compartir.jpg`, description: site.description,
        address: { '@type': 'PostalAddress', addressLocality: 'San Borja', addressRegion: 'Lima', addressCountry: 'PE' },
        areaServed: { '@type': 'Country', name: 'Perú' },
        availableLanguage: 'es',
        founder: { '@id': person },
        makesOffer: services.items.map((item) => ({
          '@type': 'Offer',
          itemOffered: { '@type': 'Service', name: `Psicoterapia: ${item.title}`, description: item.topics.join(', ') },
        })),
      },
    ],
  };
}
