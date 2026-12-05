const configuredSiteUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim();

export const siteUrl = new URL(configuredSiteUrl || "https://www.sistemgedung.com");
if (siteUrl.hostname === "sistemgedung.com") siteUrl.hostname = "www.sistemgedung.com";
export const siteOrigin = siteUrl.origin;
export const siteName = "SistemGedung";
export const siteTitle = "Aplikasi Building Management & Manajemen Gedung | SistemGedung";
export const homeUrl = `${siteOrigin}/`;
export const demoAppUrl =
  process.env.NEXT_PUBLIC_DEMO_APP_URL?.trim() || "https://bms.gudangcoding.my.id/admin/login";

export const playStoreLinks = {
  support: "https://play.google.com/store/apps/details?id=com.apsyst.cra",
  tenant: "https://play.google.com/store/apps/details?id=com.apsyst.tenant",
} as const;

export const siteDescription =
  "Aplikasi & software building management untuk apartemen dan gedung perkantoran. Kelola tenant, tagihan IPL, keluhan, aset, dan maintenance. Coba demo live & white-label.";

export const contentPublishedAt = "2026-01-10T08:00:00+07:00";
export const contentUpdatedAt = "2026-12-05T08:00:00+07:00";

export const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": `${siteOrigin}/#organization`,
  name: siteName,
  legalName: "PT Naura Media Informatika",
  url: siteOrigin,
  description: siteDescription,
  logo: {
    "@type": "ImageObject",
    url: `${siteOrigin}/images/brand/logo-512.png`,
    width: 512,
    height: 512,
  },
  image: `${siteOrigin}/images/brand/logo-512.png`,
  contactPoint: [
    {
      "@type": "ContactPoint",
      contactType: "sales",
      telephone: "+62-813-8183-0651",
      url: "https://wa.me/6281381830651",
      areaServed: "ID",
      availableLanguage: ["Indonesian"],
    },
  ],
};

export const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${siteOrigin}/#website`,
  name: siteName,
  alternateName: "SistemGedung.com",
  url: siteOrigin,
  inLanguage: "id-ID",
  publisher: { "@id": `${siteOrigin}/#organization` },
};

export const softwareApplicationJsonLd = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  "@id": `${siteOrigin}/#software`,
  name: `${siteName} — Aplikasi & Software Building Management`,
  applicationCategory: "BusinessApplication",
  applicationSubCategory: "Building Management & Property Management Software",
  operatingSystem: "Web, Android",
  url: siteOrigin,
  description: siteDescription,
  inLanguage: "id-ID",
  image: `${siteOrigin}/images/apps/tenant.webp`,
  screenshot: [
    `${siteOrigin}/images/apps/tenant.webp`,
    `${siteOrigin}/images/apps/web-portal.webp`,
    `${siteOrigin}/images/apps/support-maintenance.webp`,
  ],
  featureList: [
    "BMS Web Portal untuk pengelola gedung & apartemen",
    "BMS Support untuk engineering, housekeeping, dan security",
    "BMS Tenant untuk tagihan IPL, pembayaran, dan layanan penghuni",
    "Manajemen tenant, unit, dan tenancy multi-site",
    "Billing tagihan IPL, pencatatan meter air, listrik, dan payment gateway",
    "Sistem keluhan penghuni, ticketing, dan work order teknisi",
    "Manajemen aset, inventori, vendor, dan preventive maintenance",
    "Akuntansi, pajak, HRIS, arsip surat, dan laporan operasional",
    "White-label branding dan pengembangan modul custom",
  ],
  provider: { "@id": `${siteOrigin}/#organization` },
  publisher: { "@id": `${siteOrigin}/#organization` },
  offers: {
    "@type": "Offer",
    url: `${siteOrigin}/harga`,
    price: "2000000",
    priceCurrency: "IDR",
    availability: "https://schema.org/InStock",
    priceSpecification: {
      "@type": "UnitPriceSpecification",
      price: "2000000",
      priceCurrency: "IDR",
      unitText: "MONTH",
    },
  },
};

export type ArticleJsonLdInput = {
  title: string;
  description: string;
  path: string;
  imagePath: string;
  section: string;
  keywords?: string[];
  publishedAt?: string;
  updatedAt?: string;
};

export function articleJsonLd({
  title,
  description,
  path,
  imagePath,
  section,
  keywords,
  publishedAt,
  updatedAt,
}: ArticleJsonLdInput) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    "@id": `${siteOrigin}${path}/#article`,
    headline: title,
    description,
    image: [`${siteOrigin}${imagePath}`],
    datePublished: publishedAt ?? contentPublishedAt,
    dateModified: updatedAt ?? contentUpdatedAt,
    inLanguage: "id-ID",
    articleSection: section,
    ...(keywords && keywords.length > 0 ? { keywords: keywords.join(", ") } : {}),
    mainEntityOfPage: { "@type": "WebPage", "@id": `${siteOrigin}${path}` },
    author: { "@type": "Organization", name: siteName, url: siteOrigin },
    publisher: { "@id": `${siteOrigin}/#organization` },
    isPartOf: { "@id": `${siteOrigin}/#website` },
  };
}

export function webPageJsonLd({
  path,
  title = siteTitle,
  description = siteDescription,
  imagePath,
  thumbnailPath,
}: {
  path: string;
  title?: string;
  description?: string;
  imagePath: string;
  thumbnailPath?: string;
}) {
  const thumb = `${siteOrigin}${thumbnailPath ?? imagePath}`;
  return {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${siteOrigin}${path}#webpage`,
    url: `${siteOrigin}${path}`,
    name: title,
    description,
    inLanguage: "id-ID",
    isPartOf: { "@id": `${siteOrigin}/#website` },
    about: { "@id": `${siteOrigin}/#software` },
    image: `${siteOrigin}${imagePath}`,
    thumbnailUrl: thumb,
    primaryImageOfPage: {
      "@type": "ImageObject",
      url: thumb,
      contentUrl: thumb,
      width: 1600,
      height: 893,
    },
  };
}

export function collectionPageJsonLd({
  path,
  title,
  description,
  items,
}: {
  path: string;
  title: string;
  description: string;
  items: { name: string; path: string }[];
}) {
  return {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "@id": `${siteOrigin}${path}#collection`,
    url: `${siteOrigin}${path}`,
    name: title,
    description,
    inLanguage: "id-ID",
    isPartOf: { "@id": `${siteOrigin}/#website` },
    mainEntity: {
      "@type": "ItemList",
      itemListElement: items.map((item, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: item.name,
        url: `${siteOrigin}${item.path}`,
      })),
    },
  };
}

export function faqJsonLd(items: { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  };
}

export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: `${siteOrigin}${item.path}`,
    })),
  };
}

export function serializeJsonLd(value: unknown) {
  return JSON.stringify(value).replace(/</g, "\\u003c");
}
