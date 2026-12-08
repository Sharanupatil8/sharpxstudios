// app/interior-design-growth-partners-bangalore/layout.js

import InteriorNavbar from "../_components/interior-growth-partner-components/InteriorNav";
import Tourmusic from "../_components/interior-growth-partner-components/Tourmusic";

const SITE_URL = "https://www.sharpxstudios.com";
// This route is served as the homepage, so its canonical URL is the root domain.
const PAGE_URL = SITE_URL;
// Use the file itself, not the /_next/image optimiser URL: social crawlers handle a plain file URL better.
// TODO: replace with a 1200x630 share image when you have one (switch twitter card back to summary_large_image).
const OG_IMAGE = `${SITE_URL}/logo.png`;

const TITLE = "Interior Design Marketing Agency Bangalore | SharpXstudios"; // 58 chars
const DESCRIPTION =
  "Websites, local SEO, Google Ads and AI WhatsApp lead automation for interior designers and architects in Bangalore. Get a free growth audit."; // ~150 chars

export const metadata = {
  title: TITLE,
  description: DESCRIPTION,

  // No `keywords`: Google ignores the tag and Bing can treat a stuffed one as spam.
  // Put target phrases in the title, H1, intro and URL of the page built for each one.

  alternates: {
    canonical: PAGE_URL,
  },

  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: PAGE_URL,
    siteName: "SharpXstudios",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: OG_IMAGE,
        alt: "SharpXstudios logo",
      },
    ],
  },

  twitter: {
    card: "summary", // small square card suits a logo; a wide card would crop it
    title: TITLE,
    description: DESCRIPTION,
    images: [OG_IMAGE],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ProfessionalService",
      "@id": `${SITE_URL}/#organization`, // same @id on every page = one entity
      name: "SharpXstudios",
      url: SITE_URL,
      logo: `${SITE_URL}/logo.png`,
      image: OG_IMAGE,
      description:
        "SharpXstudios is a Bangalore digital marketing agency for interior designers and architects, based in RR Nagar. It builds portfolio websites and runs local SEO, Google Business Profile optimisation, Google and Meta ads, content and AI WhatsApp lead automation.",
      telephone: "+91-80509-23077",
      priceRange: "₹25,000 – ₹50,000+",
      // Service-area business: no public street address, just the area you work from.
      address: {
        "@type": "PostalAddress",
        addressLocality: "RR Nagar, Bangalore",
        addressRegion: "Karnataka",
        addressCountry: "IN",
      },
      areaServed: [
        { "@type": "City", name: "Bangalore" },
        { "@type": "Country", name: "India" },
      ],
      audience: {
        "@type": "BusinessAudience",
        audienceType: "Interior designers and architects",
      },
      knowsAbout: [
        "Digital marketing for interior designers",
        "Digital marketing for architects",
        "Local SEO",
        "Google Business Profile optimisation",
        "Answer engine optimisation",
      ],
      sameAs: [
        "https://www.instagram.com/sharpxstudios",
        "https://www.linkedin.com/company/sharpxstudios",
        // TODO: add your Google Business Profile URL, Clutch and other listings as they go live
      ],
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Marketing services for interior designers and architects",
        itemListElement: [
          "Portfolio website design",
          "Local SEO and Google Maps",
          "Google Ads management",
          "Meta and Instagram ads",
          "AI WhatsApp lead automation",
          "Content, reels and brand design",
        ].map((name) => ({
          "@type": "Offer",
          itemOffered: { "@type": "Service", name },
        })),
      },
    },
    {
      "@type": "WebPage",
      "@id": `${SITE_URL}/#webpage`,
      url: PAGE_URL,
      name: TITLE,
      description: DESCRIPTION,
      inLanguage: "en-IN",
      isPartOf: { "@id": `${SITE_URL}/#website` },
      about: { "@id": `${SITE_URL}/#organization` },
      primaryImageOfPage: OG_IMAGE,
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: "SharpXstudios",
      publisher: { "@id": `${SITE_URL}/#organization` },
    },
  ],
};

export default function InteriorDesignersLayout({ children }) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          // escape "<" so the JSON can never break out of the script tag
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />

      <InteriorNavbar />

      {children}

      {/* Make sure Tourmusic starts paused and only plays after a click. */}
      <Tourmusic
        musicSrc="/calm-piano-violin.mp3"
        whatsappNumber="+918050923077"
      />
    </>
  );
}
