import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Eyebrow } from "@/components/eyebrow";
import berita from "@/content/berita.json";
import { appImages, beritaImage } from "@/lib/media";
import { breadcrumbJsonLd, collectionPageJsonLd, serializeJsonLd, siteName, siteOrigin } from "@/lib/site";

const pageTitle = "Berita & Panduan Building Management";
const pageDescription =
  "Berita dan panduan evergreen tentang aplikasi building management, pengelolaan apartemen, tagihan IPL, dan maintenance gedung.";

export const metadata: Metadata = {
  title: pageTitle,
  description: pageDescription,
  alternates: { canonical: "/berita" },
  openGraph: {
    title: `${pageTitle} | ${siteName}`,
    description: pageDescription,
    url: "/berita",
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

export default function BeritaPage() {
  return (
    <section className="inner-hero articles-page">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: serializeJsonLd(
            breadcrumbJsonLd([
              { name: "Beranda", path: "/" },
              { name: "Berita", path: "/berita" },
            ]),
          ),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: serializeJsonLd(
            collectionPageJsonLd({
              path: "/berita",
              title: pageTitle,
              description: pageDescription,
              items: berita.map((item) => ({
                name: item.title,
                path: `/berita/${item.slug}`,
              })),
            }),
          ),
        }}
      />
      <div className="container">
        <div className="article-breadcrumb">
          <Link href="/">Beranda</Link><span>/</span><span>Berita</span>
        </div>
        <Eyebrow>BERITA & PANDUAN</Eyebrow>
        <h1>Wawasan untuk<br /><span>pengelolaan gedung.</span></h1>
        <p className="inner-lead">Panduan evergreen untuk membantu pengelola menilai sistem, merencanakan biaya, dan merapikan proses apartemen maupun gedung komersial.</p>
        <div className="article-grid">
          {berita.map((item, index) => (
            <Link className="article-card" href={`/berita/${item.slug}`} key={item.slug}>
              <div className="article-cover">
                <Image
                  src={beritaImage(item.slug)}
                  alt={`Ilustrasi ${item.category}: ${item.title}`}
                  fill
                  sizes="(max-width: 760px) 100vw, (max-width: 980px) 50vw, 33vw"
                />
                <span>{item.category}</span>
                <b>{String(index + 1).padStart(2, "0")}</b>
              </div>
              <div className="article-card-copy">
                <span className="article-tag">{item.category}</span>
                <h2>{item.title}</h2>
                <p>{item.excerpt}</p>
                <small><span>{item.readTime} baca · Panduan evergreen</span><span aria-hidden="true">↗</span></small>
              </div>
            </Link>
          ))}
        </div>
        <p className="news-editorial-note">Konten ini merupakan panduan umum, bukan berita terkini atau nasihat hukum/teknis. Sesuaikan keputusan dengan kondisi properti dan ketentuan yang berlaku.</p>
      </div>
    </section>
  );
}
