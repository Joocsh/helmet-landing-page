// Enhanced SEO meta tags and schema components
export function BreadcrumbSchema() {
  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Home',
        item: 'https://rideshield.com',
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Racing Helmets',
        item: 'https://rideshield.com/#models',
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: 'AXXIS Phoenix',
        item: 'https://rideshield.com/#featured-product',
      },
    ],
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
    />
  )
}

export function LocalBusinessSchema() {
  const localBusinessSchema = {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    name: 'RideShield - Professional Motorcycle Helmets',
    image: 'https://rideshield.com/logo.png',
    description: 'Premium AXXIS Phoenix racing helmets with ECE 22.06 certification',
    address: {
      '@type': 'PostalAddress',
      streetAddress: '123 Motor Avenue',
      addressLocality: 'Los Angeles',
      addressRegion: 'CA',
      postalCode: '90001',
      addressCountry: 'US',
    },
    telephone: '+1-800-RIDE-SHIELD',
    email: 'support@rideshield.com',
    url: 'https://rideshield.com',
    openingHoursSpecification: {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
      opens: '09:00',
      closes: '18:00',
    },
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
    />
  )
}
