// app/sitemap.js
// Next.js serves this at https://www.sharpxstudios.com/sitemap.xml
// Add each new page here as you build it (services, case studies, guides).

const SITE_URL = "https://www.sharpxstudios.com";

export default function sitemap() {
  return [
    {
      url: SITE_URL,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 1,
    },
    // Uncomment as each page goes live:
    // { url: `${SITE_URL}/services/website-design-for-interior-designers`, lastModified: new Date(), priority: 0.9 },
    // { url: `${SITE_URL}/services/local-seo-for-interior-designers`, lastModified: new Date(), priority: 0.9 },
    // { url: `${SITE_URL}/services/google-ads-for-interior-designers`, lastModified: new Date(), priority: 0.9 },
    // { url: `${SITE_URL}/services/meta-ads-for-interior-designers`, lastModified: new Date(), priority: 0.9 },
    // { url: `${SITE_URL}/services/whatsapp-automation`, lastModified: new Date(), priority: 0.9 },
    // { url: `${SITE_URL}/services/content-and-reels`, lastModified: new Date(), priority: 0.9 },
    // { url: `${SITE_URL}/architects`, lastModified: new Date(), priority: 0.8 },
    // { url: `${SITE_URL}/work/g-cube-studios`, lastModified: new Date(), priority: 0.7 },
    // { url: `${SITE_URL}/work/g-cube-infra`, lastModified: new Date(), priority: 0.7 },
    // { url: `${SITE_URL}/pricing`, lastModified: new Date(), priority: 0.8 },
    // { url: `${SITE_URL}/about`, lastModified: new Date(), priority: 0.6 },
    // { url: `${SITE_URL}/resources`, lastModified: new Date(), priority: 0.7 },
  ];
}
