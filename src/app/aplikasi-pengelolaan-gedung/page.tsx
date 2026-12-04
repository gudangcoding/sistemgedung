import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Eyebrow } from "@/components/eyebrow";
import { solutionImages } from "@/lib/media";
import {
  breadcrumbJsonLd,
  faqJsonLd,
  serializeJsonLd,
  siteName,
  siteOrigin,
} from "@/lib/site";

const pagePath = "/aplikasi-pengelolaan-gedung";
const pageTitle = "Aplikasi Pengelolaan Gedung";
const pageDescription =
  "Aplikasi pengelolaan gedung untuk mengelola tenant, unit, tagihan, keluhan penghuni, work order, aset, dan operasional dalam satu sistem. Coba demo aplikasinya.";

const faqs = [
  {
    question: "Apa itu aplikasi pengelolaan gedung?",
    answer:
      "Aplikasi pengelolaan gedung adalah sistem digital untuk mencatat dan menindaklanjuti operasional properti seperti data tenant dan unit, tagihan, keluhan, work order teknisi, aset, serta pemeliharaan. Tujuannya membantu tim pengelola bekerja dari satu alur yang lebih terstruktur.",
  },
  {
    question: "Untuk jenis gedung apa aplikasi ini cocok?",
    answer:
      "Cocok untuk apartemen, gedung perkantoran, dan properti campuran yang membutuhkan administrasi, layanan penghuni/tenant, dan koordinasi teknis. Modul dan konfigurasi disesuaikan dengan kebutuhan properti melalui diskusi dan demo.",
  },
  {
    question: "Apakah bisa dicoba sebelum memutuskan?",
    answer:
      "Bisa. Anda dapat membuka demo aplikasi untuk melihat alur tenancy, billing, engineering, dan modul lain yang tersedia. Setelah itu, bahas kebutuhan konfigurasi, white-label, atau modul tambahan.",
  },
  {
    question: "Siapa saja yang memakai aplikasi ini?",
    answer:
      "Pengelola/P3SRS, admin properti, tim engineering, dan tenant/penghuni dapat memakai sistem sesuai hak akses. Setiap peran melihat informasi dan tugas yang relevan dengan tanggung jawabnya.",
  },
];

const serviceJsonLd = {
  "@context": "https://schema.org",
  "@type": "Service",
  "@id": `${siteOrigin}${pagePath}/#service`,
  name: pageTitle,
  serviceType: "Aplikasi pengelolaan gedung untuk operasional properti",
  description: pageDescription,
  url: `${siteOrigin}${pagePath}`,
  image: `${siteOrigin}${solutionImages.apartemen}`,
  provider: { "@id": `${siteOrigin}/#organization` },
  areaServed: { "@type": "Country", name: "Indonesia" },
  audience: { "@type": "BusinessAudience", audienceType: "Pengelola gedung dan properti" },
};

export const metadata: Metadata = {
  title: pageTitle,
  description: pageDescription,
  keywords: [
    "aplikasi pengelolaan gedung",
    "aplikasi manajemen gedung",
    "sistem aplikasi pengelolaan gedung",
    "aplikasi building management",
    "aplikasi pengelola gedung",
  ],
  alternates: { canonical: pagePath },
  openGraph: {
    type: "website",
    locale: "id_ID",
    siteName,
    title: `${pageTitle} | ${siteName}`,
    description: pageDescription,
    url: pagePath,
    images: [{ url: solutionImages.apartemen, width: 1600, height: 893, alt: pageTitle }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${pageTitle} | ${siteName}`,
    description: pageDescription,
    images: [{ url: solutionImages.apartemen, alt: pageTitle }],
  },
};

export default function AplikasiPengelolaanGedungPage() {
  return (
    <article>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(serviceJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: serializeJsonLd(
            breadcrumbJsonLd([
              { name: "Beranda", path: "/" },
              { name: "Layanan aplikasi", path: "/layanan/software" },
              { name: "Aplikasi pengelolaan gedung", path: pagePath },
            ]),
          ),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(faqJsonLd(faqs)) }}
      />

      <section className="inner-hero">
        <div className="container">
          <div className="article-breadcrumb">
            <Link href="/">Beranda</Link><span>/</span>
            <Link href="/layanan/software">Layanan aplikasi</Link><span>/</span>
            <span>Aplikasi pengelolaan gedung</span>
          </div>
          <Eyebrow>APLIKASI PENGELOLAAN GEDUNG</Eyebrow>
          <h1>Aplikasi pengelolaan gedung untuk operasional yang lebih terstruktur.</h1>
          <p className="inner-lead">
            Kelola tenant/unit, tagihan, keluhan, work order, aset, dan pemeliharaan dalam satu sistem.
            Cocok untuk apartemen, gedung perkantoran, dan properti campuran. Uji alurnya lewat demo,
            lalu sesuaikan modul dengan kebutuhan properti Anda.
          </p>
          <div className="page-visual">
            <Image
              src={solutionImages.apartemen}
              alt="Tampilan aplikasi pengelolaan gedung"
              width={1600}
              height={893}
              sizes="(max-width: 1180px) 100vw, 1180px"
              priority
            />
          </div>
          <div className="go-live-actions">
            <Link className="button button-dark" href="/demo">Diskusikan kebutuhan <span>↗</span></Link>
            <Link className="text-link" href="/software-pengelolaan-gedung">Lihat software pengelolaan gedung <span>→</span></Link>
          </div>
        </div>
      </section>

      <section className="section capability-section">
        <div className="container">
          <div className="section-heading">
            <div><Eyebrow>FUNGSI UTAMA</Eyebrow><h2>Satu tempat untuk<br /><span>pekerjaan harian gedung.</span></h2></div>
            <p>Gunakan modul yang relevan dengan jenis properti dan tim Anda.</p>
          </div>
          <div className="capability-grid">
            {[
              { title: "Tenant dan unit", desc: "Data penghuni/tenant dan unit menjadi dasar administrasi dan layanan." },
              { title: "Tagihan dan pembayaran", desc: "Siapkan alur tagihan sesuai kebijakan pengelola dan data yang diverifikasi." },
              { title: "Keluhan dan layanan", desc: "Catat permintaan, tetapkan status, dan pantau tindak lanjut." },
              { title: "Work order teknisi", desc: "Tugaskan pekerjaan, perbarui status, dan simpan riwayat penanganan." },
              { title: "Aset dan pemeliharaan", desc: "Hubungkan aset, jadwal pemeriksaan, dan catatan pekerjaan lapangan." },
              { title: "Portal pengguna", desc: "Sediakan kanal untuk tenant/penghuni dan tim operasional sesuai peran." },
            ].map((item, i) => (
              <article className="capability-card" key={item.title}>
                <span className="card-number">0{i + 1} / 06</span>
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section faq-section" id="faq">
        <div className="container faq-layout">
          <div>
            <Eyebrow>PERTANYAAN UMUM</Eyebrow>
            <h2>Hal yang sering<br /><span>ditanyakan.</span></h2>
            <p>Butuh diskusi untuk gedung Anda? Jadwalkan demo dan bahas kebutuhan spesifik.</p>
            <Link className="text-link" href="/demo">Ajukan diskusi <span>→</span></Link>
          </div>
          <div className="faq-list">
            {faqs.map((faq) => (
              <details key={faq.question}>
                <summary>{faq.question}<span>＋</span></summary>
                <p>{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="section final-cta-section">
        <div className="container">
          <Eyebrow>{siteName} · APLIKASI GEDUNG</Eyebrow>
          <h2>Lihat aplikasinya,<br /><span>baru putuskan.</span></h2>
          <p className="inner-lead">{pageDescription}</p>
          <div className="go-live-actions">
            <Link className="button button-dark" href="/demo">Jadwalkan diskusi <span>↗</span></Link>
            <Link className="text-link" href="/solusi">Lihat solusi properti <span>→</span></Link>
          </div>
        </div>
      </section>
    </article>
  );
}