import Script from 'next/script'

export function HeritageSchema() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "LodgingBusiness",
    "name": "Mad & Nomad",
    "description": "A 100-year-old colonial-era bungalow, working tea estate, and premium heritage hostel in the Nilgiris.",
    "url": "https://madandnomad.com",
    "address": {
      "@type": "PostalAddress",
      "addressLocality": "Coonoor",
      "addressRegion": "Tamil Nadu",
      "addressCountry": "IN"
    },
    "starRating": {
      "@type": "Rating",
      "ratingValue": "5"
    },
    "amenityFeature": [
      { "@type": "LocationFeatureSpecification", "name": "Working Tea Estate", "value": true },
      { "@type": "LocationFeatureSpecification", "name": "Private Waterfalls", "value": true },
      { "@type": "LocationFeatureSpecification", "name": "Stargazing Zones", "value": true }
    ]
  }

  return (
    <Script id="json-ld" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
  )
}
