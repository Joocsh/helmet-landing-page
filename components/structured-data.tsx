export function StructuredData() {
  const organizationSchema = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'RideShield',
    url: 'https://rideshield.com',
    logo: 'https://rideshield.com/logo.png',
    description: 'Premium AXXIS Phoenix motorcycle helmets with ECE 22.06 certification. Professional-grade safety and performance.',
    sameAs: [
      'https://www.facebook.com/rideshield',
      'https://www.instagram.com/rideshield',
      'https://twitter.com/rideshield',
      'https://www.linkedin.com/company/rideshield',
    ],
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: '+1-800-RIDE-SHIELD',
      contactType: 'Customer Service',
      areaServed: 'International',
      availableLanguage: ['en'],
      email: 'support@rideshield.com',
    },
    address: {
      '@type': 'PostalAddress',
      streetAddress: '123 Motor Avenue',
      addressLocality: 'Los Angeles',
      addressRegion: 'CA',
      postalCode: '90001',
      addressCountry: 'US',
    },
  }

  const productSchema = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: 'AXXIS Phoenix Racing Helmet',
    description: 'Professional-grade full-face motorcycle racing helmet with ECE 22.06 certification',
    image: 'https://rideshield.com/helmet-axxis-phoenix-gray-front-nobg.jpg',
    brand: {
      '@type': 'Brand',
      name: 'AXXIS',
    },
    offers: [
      {
        '@type': 'Offer',
        name: 'AXXIS Phoenix - Gray',
        price: '349',
        priceCurrency: 'USD',
        availability: 'https://schema.org/InStock',
        url: 'https://rideshield.com',
        description: 'Professional racing helmet in premium gray finish',
      },
      {
        '@type': 'Offer',
        name: 'AXXIS Phoenix - White',
        price: '349',
        priceCurrency: 'USD',
        availability: 'https://schema.org/InStock',
        url: 'https://rideshield.com',
        description: 'Professional racing helmet in premium white finish',
      },
    ],
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: '4.9',
      reviewCount: '1200',
    },
  }

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: [
      {
        '@type': 'Question',
        name: 'What certifications does the AXXIS Phoenix helmet have?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'The AXXIS Phoenix helmet meets ECE 22.06 and DOT standards for professional motorcycle safety and protection.',
        },
      },
      {
        '@type': 'Question',
        name: 'What sizes are available for the AXXIS Phoenix helmet?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'The AXXIS Phoenix racing helmet is available in standard motorsport sizes. Gray and white finishes available.',
        },
      },
      {
        '@type': 'Question',
        name: 'Is the AXXIS Phoenix helmet suitable for racing?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Yes, the AXXIS Phoenix is a professional-grade racing helmet engineered for motorsport performance and maximum safety protection.',
        },
      },
      {
        '@type': 'Question',
        name: 'What is the warranty on AXXIS Phoenix helmets?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'All AXXIS Phoenix helmets come with a comprehensive manufacturer warranty. Contact our support team for detailed warranty information.',
        },
      },
    ],
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
    </>
  )
}
