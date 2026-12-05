import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Eyebrow } from "@/components/eyebrow";
import { serviceImages } from "@/lib/media";
import { breadcrumbJsonLd, serializeJsonLd, siteName, siteOrigin } from "@/lib/site";

const pagePath = "/layanan/operasional";
const pageTitle = "Dukungan Operasional Gedung";
const pageDescription =
  "Diskusikan dukungan proses operasional, layanan tenant, preventive maintenance, dan koordinasi tim engineering gedung Anda.";

const serviceJsonLd = {
  "@context": "https://schema.org",
  "@type": "Service",
  "@id": `${siteOrigin}${pagePath}/#service`,
  name: pageTitle,
  serviceType: "Dukungan operasional dan implementasi manajemen gedung",
  description: pageDescription,
  url: `${siteOrigin}${pagePath}`,
  image: `${siteOrigin}${serviceImages.operasional}`,
  provider: { "@id": `${siteOrigin}/#organization` },
  areaServed: { "@type": "Country", name: "Indonesia" },
  audience: { "@type": "BusinessAudience", audienceType: "Pengelola gedung dan apartemen" },
};

export const metadata: Metadata = {
  title: pageTitle,
  description: pageDescription,
  alternates: { canonical: pagePath },
  openGraph: {
    type: "website",
    locale: "id_ID",
    siteName,
    title: `${pageTitle} | ${siteName}`,
    description: pageDescription,
    url: pagePath,
    images: [{ url: serviceImages.operasional, width: 1600, height: 893, alt: "BMS Support untuk tim engineering, housekeeping, dan security" }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${pageTitle} | ${siteName}`,
    description: pageDescription,
    images: [serviceImages.operasional],
  },
};

export default function OperationsServicePage() {
  return (
    <section className="inner-hero">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(serviceJsonLd) }} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: serializeJsonLd(
            breadcrumbJsonLd([
              { name: "Beranda", path: "/" },
              { name: "Dukungan operasional", path: pagePath },
            ]),
          ),
        }}
      />
      <div className="container">
        <div className="article-breadcrumb">
          <Link href="/">Beranda</Link><span>/</span><span>Dukungan operasional</span>
        </div>
        <Eyebrow>DUKUNGAN OPERASIONAL</Eyebrow>
        <h1>Proses layanan yang jelas<br /><span>untuk setiap kebutuhan.</span></h1>
        <p className="inner-lead">Bicarakan cara menata layanan penghuni, koordinasi pekerjaan, pemeriksaan rutin, dan pencatatan aset sesuai konteks gedung Anda.</p>
        <div className="page-visual">
          <Image
            src={serviceImages.operasional}
            alt="Tampilan BMS Support untuk tim engineering, housekeeping, dan security di tablet maupun mobile"
            width={1600}
            height={893}
            sizes="(max-width: 1180px) 100vw, 1180px"
            priority
          />
        </div>
        <div className="go-live-actions">
          <Link className="button button-dark" href="/demo">Mulai percakapan <span>↗</span></Link>
          <Link className="text-link" href="/aplikasi-maintenance-gedung">Lihat aplikasi maintenance gedung <span>→</span></Link>
        </div>
        <div className="inner-feature-grid">
          {[["Layanan tenant", "Petakan penerimaan keluhan dan pembaruan informasi kepada penghuni."], ["Koordinasi pekerjaan", "Susun mekanisme prioritas, penugasan, eskalasi, dan tindak lanjut."], ["Rutinitas pemeliharaan", "Rencanakan inspeksi dan pencatatan hasil kerja secara konsisten."]].map(([title, text], i) => (
            <article key={title}><span>0{i + 1}</span><h2>{title}</h2><p>{text}</p></article>
          ))}
        </div>
      </div>
    </section>
  );
}
