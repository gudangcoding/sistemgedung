import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Eyebrow } from "@/components/eyebrow";
import { solutionImages } from "@/lib/media";
import { breadcrumbJsonLd, serializeJsonLd, siteName, siteOrigin } from "@/lib/site";

const pagePath = "/solusi/perkantoran";
const pageTitle = "Aplikasi Pengelolaan Gedung Perkantoran";
const pageDescription =
  "Pendekatan manajemen gedung perkantoran untuk layanan tenant, pekerjaan engineering, aset MEP, dan pemeliharaan fasilitas terpadu.";

const serviceJsonLd = {
  "@context": "https://schema.org",
  "@type": "Service",
  "@id": `${siteOrigin}${pagePath}/#service`,
  name: pageTitle,
  serviceType: "Aplikasi pengelolaan gedung perkantoran dan komersial",
  description: pageDescription,
  url: `${siteOrigin}${pagePath}`,
  image: `${siteOrigin}${solutionImages.perkantoran}`,
  provider: { "@id": `${siteOrigin}/#organization` },
  areaServed: { "@type": "Country", name: "Indonesia" },
  audience: { "@type": "BusinessAudience", audienceType: "Pengelola gedung perkantoran dan komersial" },
};

export const metadata: Metadata = {
  title: pageTitle,
  description: pageDescription,
  keywords: [
    "aplikasi pengelolaan gedung perkantoran",
    "software manajemen gedung kantor",
    "aplikasi building management perkantoran",
  ],
  alternates: { canonical: pagePath },
  openGraph: {
    type: "website",
    locale: "id_ID",
    siteName,
    title: `${pageTitle} | ${siteName}`,
    description: pageDescription,
    url: pagePath,
    images: [{ url: solutionImages.perkantoran, width: 1600, height: 893, alt: "BMS Web Portal untuk pengelolaan gedung perkantoran" }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${pageTitle} | ${siteName}`,
    description: pageDescription,
    images: [{ url: solutionImages.perkantoran, alt: "BMS Web Portal untuk pengelolaan gedung perkantoran" }],
  },
};

export default function OfficePage() {
  return (
    <section className="inner-hero">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(serviceJsonLd) }} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: serializeJsonLd(
            breadcrumbJsonLd([
              { name: "Beranda", path: "/" },
              { name: "Solusi properti", path: "/solusi" },
              { name: "Gedung perkantoran", path: pagePath },
            ]),
          ),
        }}
      />
      <div className="container">
        <div className="article-breadcrumb">
          <Link href="/">Beranda</Link><span>/</span>
          <Link href="/solusi">Solusi</Link><span>/</span>
          <span>Gedung perkantoran</span>
        </div>
        <Eyebrow>SOLUSI GEDUNG PERKANTORAN</Eyebrow>
        <h1>Operasional yang lebih<br /><span>siap dikoordinasikan.</span></h1>
        <p className="inner-lead">Bantu tim gedung perkantoran menghubungkan kebutuhan tenant korporat, aset MEP, jadwal preventive maintenance, dan pekerjaan teknisi dalam proses yang terstruktur.</p>
        <div className="page-visual">
          <Image
            src={solutionImages.perkantoran}
            alt="Tampilan BMS Web Portal dengan modul tenancy, engineering, billing, operation, security, dan housekeeping untuk gedung perkantoran"
            width={1600}
            height={893}
            sizes="(max-width: 1180px) 100vw, 1180px"
            priority
          />
        </div>
        <div className="solution-detail">
          <div><b>01</b><h2>Permintaan layanan tenant</h2><p>Tangkap laporan dengan kategori, prioritas, dan konteks yang dibutuhkan.</p></div>
          <div><b>02</b><h2>Work order teknisi</h2><p>Atur penugasan, catatan pekerjaan, inspeksi, dan eskalasi.</p></div>
          <div><b>03</b><h2>Data aset &amp; jadwal</h2><p>Rencanakan preventive maintenance dan dokumentasikan aktivitas aset.</p></div>
        </div>
        <div className="go-live-actions">
          <Link className="button button-dark" href="/demo">Diskusikan kebutuhan gedung ↗</Link>
          <Link className="text-link" href="/aplikasi-manajemen-gedung">Lihat aplikasi manajemen gedung <span>→</span></Link>
        </div>
      </div>
    </section>
  );
}
