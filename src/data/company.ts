/**
 * Real corporate profile, contact data, and operational telemetry for ENTEC.
 * Powers the Header, Footer, SEO JSON-LD structured data, and Analytics Dashboard.
 */

/** Date of the NANPA NPA database export the site's facts are built from (data-sources/nanpa/npa_report.csv). */
export const NANPA_FILE_DATE = "2026-12-10";

export const COMPANY = {
  // Core Identity
  name: "ENTEC",
  legalName: "ENTEC LLC", // confirmed by the owner 2026-12-11
  tradeName: "ENTEC Data Solutions",
  brand: "ENTEC Phone Intelligence Hub",
  tagline: "Authoritative North American Numbering Plan & Phone Intelligence",
  description:
    "Real-time North American Numbering Plan (NANP) intelligence, live timezone mapping, TCPA calling windows, carrier insights, and robocall fraud mitigation engineered by ENTEC.",

  // Headquarters & Operations
  address: "Malvern, Pennsylvania, United States",
  street: "",
  city: "Malvern",
  state: "Pennsylvania",
  stateAbbr: "PA",
  zip: "",
  country: "United States",
  countryCode: "US",

  // Contact Channels
  phone: "",
  phoneRaw: "",
  email: "info@entec.store",
  supportEmail: "info@entec.store",
  businessHours: "Monday - Friday: 9:00 AM - 5:00 PM EST",

  // Online Presence & URLs
  url: "https://usaareacodea.com",
  logoUrl: "https://usaareacodea.com/entec-logo.webp",
  canonicalDomain: "usaareacodea.com",

  // Social & Registry Profiles
  // Only profiles ENTEC actually owns. Add confirmed URLs here AND to jsonLd Organization.sameAs.
  social: {
    facebook: "https://www.facebook.com/profile.php?id=100089648835032",
    instagram: "https://www.instagram.com/entectv06/",
    youtube: "https://www.youtube.com/@EnTecPlayer",
    tiktok: "https://www.tiktok.com/@entecplayer",
    telegram: "https://t.me/entecplayer",
    x: "https://x.com/ENTECPLAYER",
    snapchat: "https://www.snapchat.com/@entecplayer",
    whatsapp: "https://wa.me/17085844733",
  } as Record<string, string>,

  // Regulatory & Sourcing Partners
  regulatorySources: [
    { name: "NANPA (Somos)", url: "https://www.nanpa.com", note: "Official NANP Administrator" },
    { name: "FCC", url: "https://www.fcc.gov", note: "Federal Communications Commission" },
    { name: "CRTC", url: "https://crtc.gc.ca", note: "Canadian Radio-television & Telecommunications" },
    { name: "FTC", url: "https://www.ftc.gov", note: "Consumer Protection & Do Not Call Registry" },
  ],

  // Schema.org JSON-LD Objects for SEO
  jsonLd: {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": "https://usaareacodea.com/#organization",
        "name": "ENTEC",
        "legalName": "ENTEC LLC",
        "url": "https://usaareacodea.com",
        "address": {
          "@type": "PostalAddress",
          "addressLocality": "Malvern",
          "addressRegion": "PA",
          "addressCountry": "US",
        },
        "logo": "https://usaareacodea.com/entec-logo.webp",
        "email": "info@entec.store",
        // Only list profiles ENTEC actually owns. Add real X / LinkedIn / Facebook URLs here.
        "sameAs": [
          "https://www.facebook.com/profile.php?id=100089648835032",
          "https://www.instagram.com/entectv06/",
          "https://www.youtube.com/@EnTecPlayer",
          "https://www.tiktok.com/@entecplayer",
          "https://t.me/entecplayer",
          "https://x.com/ENTECPLAYER",
          "https://www.snapchat.com/@entecplayer",
        ],
        "contactPoint": {
          "@type": "ContactPoint",
          "contactType": "customer service",
          "email": "info@entec.store",
          "availableLanguage": ["English", "Arabic"],
          "hoursAvailable": {
            "@type": "OpeningHoursSpecification",
            "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
            "opens": "09:00",
            "closes": "17:00",
          },
        },
      },
      {
        "@type": "WebSite",
        "@id": "https://usaareacodea.com/#website",
        "url": "https://usaareacodea.com",
        "name": "ENTEC USA Area Code Lookup & Phone Intelligence Hub",
        "inLanguage": ["en-US", "ar"],
        "publisher": {
          "@id": "https://usaareacodea.com/#organization",
        },
        "potentialAction": {
          "@type": "SearchAction",
          "target": {
            "@type": "EntryPoint",
            "urlTemplate": "https://usaareacodea.com/?q={search_term_string}",
          },
          "query-input": "required name=search_term_string",
        },
      },
      {
        "@type": "WebApplication",
        "@id": "https://usaareacodea.com/#webapp",
        "name": "USA Area Code Lookup & Phone Intelligence Hub",
        "url": "https://usaareacodea.com",
        "applicationCategory": "UtilitiesApplication",
        "operatingSystem": "Any",
        "offers": {
          "@type": "Offer",
          "price": "0",
          "priceCurrency": "USD",
        },
        "author": {
          "@id": "https://usaareacodea.com/#organization",
        },
        "description":
          "Instantly identify locations, timezones, and valid area codes for US and Canada. Reverse lookup, bulk processing, and smart extraction tools by ENTEC.",
      },
    ],
  },
} as const;
