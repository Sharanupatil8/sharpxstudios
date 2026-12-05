import { Plus_Jakarta_Sans, DM_Sans } from "next/font/google";
import "./globals.css";
import AnimatedCursor from "react-animated-cursor";

import InteriorNavbar from "@/app/_components/interior-growth-partner-components/InteriorNav";
import Tourmusic from "@/app/_components/interior-growth-partner-components/Tourmusic";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
});

const dmSans = DM_Sans({
  subsets: ["latin"],
});

const siteUrl = "https://www.sharpxstudios.com";

export const metadata = {
  metadataBase: new URL(siteUrl),

  title: {
    default:
      "Digital Marketing for Interior Designers in Bangalore | SharpXstudios",
    template: "%s | SharpXstudios",
  },

  description:
    "SharpXstudios helps interior designers and architects in Bangalore grow through portfolio websites, SEO, Google Ads, social media marketing and AI-powered lead generation and WhatsApp automation.",

  applicationName: "SharpXstudios",
  category: "Digital Marketing",

  keywords: [
    "digital marketing for interior designers",
    "digital marketing for interior designers in Bangalore",
    "interior design marketing agency Bangalore",
    "marketing agency for interior designers",
    "digital marketing for architects",
    "digital marketing for architects in Bangalore",
    "marketing agency for architects",
    "interior design business growth",
    "website design for interior designers",
    "portfolio website for interior designers",
    "website development for architects",
    "SEO for interior designers",
    "local SEO for interior designers",
    "Google Maps SEO for interior designers",
    "Google Business Profile optimisation",
    "Google Ads for interior designers",
    "Meta Ads for interior designers",
    "social media marketing for interior designers",
    "Instagram marketing for interior designers",
    "lead generation for interior designers",
    "AI automation for interior designers",
    "AI lead generation for interior designers",
    "WhatsApp automation for interior designers",
    "AI chatbot for interior design business",
    "automated lead follow up for interior designers",
    "interior design marketing services",
  ],

  authors: [
    {
      name: "SharpXstudios",
    },
  ],

  creator: "SharpXstudios",
  publisher: "SharpXstudios",

  alternates: {
    canonical: "/",
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },

  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "/",
    siteName: "SharpXstudios",

    title:
      "Digital Marketing for Interior Designers in Bangalore | SharpXstudios",

    description:
      "Helping interior designers and architects attract better projects through website design, SEO, Google Ads, social media and AI-powered lead automation.",

    images: [
      {
        url: "/assets/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "SharpXstudios - Digital Growth Partners for Interior Designers and Architects",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",

    title: "Digital Marketing for Interior Designers | SharpXstudios",

    description:
      "Website design, SEO, Google Ads, social media marketing and AI-powered lead generation for interior designers and architects in Bangalore.",

    images: ["/assets/og-image.jpg"],
  },

  icons: {
    icon: "/favicon.png",
    apple: "/apple-touch-icon.png",
  },
};

const schema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${siteUrl}/#organization`,
      name: "SharpXstudios",
      url: siteUrl,
      description:
        "SharpXstudios is a digital growth agency helping interior designers and architects grow through website development, digital marketing, SEO and AI-powered lead automation.",
      logo: {
        "@type": "ImageObject",
        "@id": `${siteUrl}/#logo`,
        url: `${siteUrl}/logo.png`,
        contentUrl: `${siteUrl}/logo.png`,
        caption: "SharpXstudios Logo",
      },
      sameAs: [
        "https://www.instagram.com/sharpxstudios",
        "https://www.linkedin.com/company/sharpxstudios",
      ],
      knowsAbout: [
        "Digital Marketing for Interior Designers",
        "Architecture Marketing",
        "Interior Design Website Development",
        "Portfolio Website Design",
        "SEO for Interior Designers",
        "Local SEO",
        "Google Business Profile Optimisation",
        "Google Maps Marketing",
        "Google Ads Management",
        "Meta Advertising",
        "Instagram Marketing",
        "Interior Design Lead Generation",
        "AI Automation",
        "AI Lead Qualification",
        "WhatsApp Automation",
        "Automated Lead Follow-up",
        "Appointment Booking Automation",
      ],
    },

    {
      "@type": "ProfessionalService",
      "@id": `${siteUrl}/#business`,
      name: "SharpXstudios",
      url: siteUrl,
      description:
        "Digital marketing and AI automation services for interior designers and architects in Bangalore. Services include website design, SEO, Google Ads, social media marketing, AI lead capture, lead qualification and WhatsApp automation.",
      telephone: "+91-8050923077",
      image: `${siteUrl}/assets/og-image.jpg`,

      address: {
        "@type": "PostalAddress",
        addressLocality: "Bangalore",
        addressRegion: "Karnataka",
        addressCountry: "IN",
      },

      areaServed: [
        {
          "@type": "City",
          name: "Bangalore",
        },
        {
          "@type": "State",
          name: "Karnataka",
        },
        {
          "@type": "Country",
          name: "India",
        },
      ],

      parentOrganization: {
        "@id": `${siteUrl}/#organization`,
      },

      priceRange: "₹19,999 – ₹39,999+",

      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Digital Growth Services for Interior Designers and Architects",

        itemListElement: [
          {
            "@type": "OfferCatalog",
            name: "Website Design and Development",
          },
          {
            "@type": "OfferCatalog",
            name: "SEO and Local SEO",
          },
          {
            "@type": "OfferCatalog",
            name: "Google Business Profile Optimisation",
          },
          {
            "@type": "OfferCatalog",
            name: "Google Ads and Meta Ads",
          },
          {
            "@type": "OfferCatalog",
            name: "Social Media Marketing",
          },
          {
            "@type": "OfferCatalog",
            name: "AI Lead Generation and Automation",
          },
          {
            "@type": "OfferCatalog",
            name: "WhatsApp Automation and Lead Follow-up",
          },
        ],
      },

      contactPoint: {
        "@type": "ContactPoint",
        telephone: "+91-8050923077",
        contactType: "sales",
        areaServed: "IN",
        availableLanguage: ["English", "Kannada", "Hindi"],
      },
    },

    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      url: siteUrl,
      name: "SharpXstudios",
      description:
        "Digital growth, website development, marketing and AI automation for interior designers and architects.",
      publisher: {
        "@id": `${siteUrl}/#organization`,
      },
      inLanguage: "en-IN",
    },

    {
      "@type": "WebPage",
      "@id": `${siteUrl}/#webpage`,
      url: siteUrl,
      name: "Digital Marketing for Interior Designers in Bangalore | SharpXstudios",
      headline:
        "Digital Growth Partners for Interior Designers and Architects in Bangalore",
      description:
        "SharpXstudios helps interior designers and architects get discovered online, attract qualified enquiries and convert more leads through digital marketing and AI-powered automation.",
      isPartOf: {
        "@id": `${siteUrl}/#website`,
      },
      about: {
        "@id": `${siteUrl}/#organization`,
      },
      publisher: {
        "@id": `${siteUrl}/#organization`,
      },
      inLanguage: "en-IN",
    },
  ],
};

export default function RootLayout({ children }) {
  return (
    <html className="scroll-smooth" lang="en-IN" suppressHydrationWarning>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(schema).replace(/</g, "\\u003c"),
          }}
        />
      </head>

      <body
        className={`${jakarta.className} ${dmSans.className} overflow-x-hidden bg-gray-50`}
      >
        <AnimatedCursor
          innerSize={12}
          outerSize={48}
          color="14,165,233"
          outerAlpha={0.1}
          innerScale={0.3}
          outerScale={2}
          style={{
            mixBlendMode: "difference",
          }}
          clickables={[
            "a",
            'input[type="text"]',
            'input[type="email"]',
            'input[type="number"]',
            'input[type="submit"]',
            'input[type="image"]',
            "label[for]",
            "select",
            "textarea",
            "button",
            ".link",
          ]}
        />

        <InteriorNavbar />

        {children}

        <Tourmusic
          musicSrc="/calm-piano-violin.mp3"
          whatsappNumber="+918050923077"
        />
      </body>
    </html>
  );
}
