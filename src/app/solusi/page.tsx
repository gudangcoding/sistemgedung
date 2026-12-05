import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Eyebrow } from "@/components/eyebrow";
import { solutionImages } from "@/lib/media";
import { breadcrumbJsonLd, collectionPageJsonLd, serializeJsonLd, siteName } from "@/lib/site";

const pageTitle = "Solusi Manajemen Apartemen dan Gedung";
const pageDescription =
  "Jelajahi pendekatan pengelolaan layanan dan operasional untuk apartemen, gedung perkantoran, dan portofolio properti multi-site.";

export const metadata: Metadata = {
  title: pageTitle,
  description: pageDescription,
  alternates: { canonical: "/solusi" },
  openGraph: {
    type: "website",
    locale: "id_ID",
    siteName,
    title: `${pageTitle} | ${siteName}`,
    description: pageDescription,
    url: "/solusi",
    images: [{ url: solutionImages.perkantoran, width: 1600, height: 893, alt: pageTitle }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${pageTitle} | ${siteName}`,
    description: pageDescription,
    images: [solutionImages.perkantoran],
  },
};

export default function SolutionsPage() {
  return (
    <section className="inner-hero">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: serializeJsonLd(
            breadcrumbJsonLd([
              { name: "Beranda", path: "/" },
              { name: "Solusi properti", path: "/solusi" },
            ]),
          ),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: serializeJsonLd(
            collectionPageJsonLd({
              path: "/solusi",
              title: pageTitle,
              description: pageDescription,
              items: [
                { name: "Solusi Apartemen", path: "/solusi/apartemen" },
                { name: "Solusi Gedung Perkantoran", path: "/solusi/perkantoran" },
                { name: "Aplikasi Building Management", path: "/aplikasi-building-management" },
                { name: "Aplikasi Manajemen Gedung", path: "/aplikasi-manajemen-gedung" },
              ],
            }),
          ),
        }}
      />
      <div className="container">
        <div className="article-breadcrumb">
          <Link href="/">Beranda</Link><span>/</span><span>Solusi properti</span>
        </div>
        <Eyebrow>SOLUSI PER PROPERTI</Eyebrow>
        <h1>Ruang yang lebih baik<br /><span>dimulai dari proses.</span></h1>
        <p className="inner-lead">Setiap jenis properti memiliki ritme dan kebutuhan layanan yang berbeda.</p>
        <div className="solution-grid">
          <Link href="/solusi/apartemen">
            <div className="solution-thumb">
              <Image
                src={solutionImages.apartemen}
                alt="Tampilan aplikasi BMS Tenant untuk layanan penghuni apartemen"
                fill
                sizes="(max-width: 760px) 100vw, 50vw"
              />
            </div>
            <span>01 / HUNIAN</span>
            <h2>Apartemen</h2>
            <p>Keluhan tenant, tagihan IPL, pengumuman, fasilitas, dan koordinasi pemeliharaan.</p>
            <b>Jelajahi solusi ↗</b>
          </Link>
          <Link href="/solusi/perkantoran">
            <div className="solution-thumb">
              <Image
                src={solutionImages.perkantoran}
                alt="Tampilan BMS Web Portal untuk pengelolaan operasional gedung perkantoran"
                fill
                sizes="(max-width: 760px) 100vw, 50vw"
              />
            </div>
            <span>02 / KOMERSIAL</span>
            <h2>Gedung perkantoran</h2>
            <p>Alur layanan tenant, pekerjaan teknisi, aset MEP, dan perawatan fasilitas.</p>
            <b>Jelajahi solusi ↗</b>
          </Link>
        </div>
      </div>
    </section>
  );
}
