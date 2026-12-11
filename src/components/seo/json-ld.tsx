import * as React from "react"
import { clinic } from "@/lib/data/clinic"

export function JsonLd({ data }: { data: any }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  )
}

// Helper to generate LocalBusiness / Dentist schema
export function generateLocalBusinessSchema() {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"
  return {
    "@context": "https://schema.org",
    "@type": ["Dentist", "LocalBusiness", "MedicalBusiness"],
    "name": clinic.name,
    "image": `${siteUrl}/images/clinic-exterior.jpg`,
    "@id": siteUrl,
    "url": siteUrl,
    "telephone": clinic.phone,
    "address": {
      "@type": "PostalAddress",
      "streetAddress": clinic.address.split(',')[0],
      "addressLocality": clinic.city,
      "addressRegion": clinic.state,
      "postalCode": clinic.zip,
      "addressCountry": "US"
    },
    "openingHoursSpecification": [
      {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": ["Monday", "Tuesday", "Wednesday"],
        "opens": "08:00",
        "closes": "17:00"
      },
      {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": ["Thursday"],
        "opens": "08:00",
        "closes": "18:00"
      },
      {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": ["Friday"],
        "opens": "08:00",
        "closes": "14:00"
      }
    ]
  }
}
