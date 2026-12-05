import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Eyebrow } from "@/components/eyebrow";
import { articles } from "@/content/articles";
import { appImages, artikelImage } from "@/lib/media";
import { breadcrumbJsonLd, collectionPageJsonLd, serializeJsonLd, siteName, siteOrigin } from "@/lib/site";

const pageTitle = "Artikel & Panduan Manajemen Gedung";
const pageDescription =
  "Panduan lengkap building management system (BMS), perbedaan BMS dan PMS, pengelolaan tagihan IPL apartemen, maintenance gedung, aset, dan tenant portal.";

export const metadata: Metadata = {
  title: pageTitle,
  description: pageDescription,
  alternates: { canonical: "/artikel" },
  openGraph: {
    title: `${pageTitle} | ${siteName}`,
    description: pageDescription,
    url: "/artikel",
    type: "website",
    locale: "id_ID",
    siteName,
    images: [{ url: appImages.tenant, width: 1600, height: 893, alt: pageTitle }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${pageTitle} | ${siteName}`,
    description: pageDescription,
    images: [appImages.tenant],
  },
  other: {
    thumbnail: `${siteOrigin}${appImages.tenant}`,
  },
};

export default function ArticlesPage() {
  return (
    <section className="inner-hero articles-page">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: serializeJsonLd(
            breadcrumbJsonLd([
              { name: "Beranda", path: "/" },
              { name: "Artikel", path: "/artikel" },
            ]),
          ),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: serializeJsonLd(
            collectionPageJsonLd({
              path: "/artikel",
              title: pageTitle,
              description: pageDescription,
              items: articles.map((article) => ({
                name: article.title,
                path: `/artikel/${article.slug}`,
              })),
            }),
          ),
        }}
      />
      <div className="container">
        <div className="article-breadcrumb">
          <Link href="/">Beranda</Link><span>/</span><span>Artikel</span>
        </div>
        <Eyebrow>WAWASAN & PANDUAN</Eyebrow>
        <h1>Catatan untuk<br /><span>operasional yang lebih rapi.</span></h1>
        <p className="inner-lead">Panduan evergreen tentang building management system, pengelolaan apartemen, billing IPL, aset, tenant portal, dan maintenance gedung.</p>
        <div className="article-grid">
          {articles.map((article, index) => (
            <Link className="article-card" href={`/artikel/${article.slug}`} key={article.slug}>
              <div className="article-cover">
                <Image
                  src={artikelImage(article.slug, article.imageSlug)}
                  alt={`Ilustrasi ${article.category}: ${article.title}`}
                  fill
                  sizes="(max-width: 760px) 100vw, (max-width: 980px) 50vw, 33vw"
                />
                <span>{article.category}</span>
                <b>{String(index + 1).padStart(2, "0")}</b>
              </div>
              <div className="article-card-copy">
                <span className="article-tag">{article.category}</span>
                <h2>{article.title}</h2>
                <p>{article.summary}</p>
                <small>{article.readTime} baca <span>↗</span></small>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
