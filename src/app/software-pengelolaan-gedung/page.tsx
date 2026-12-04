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

const pagePath = "/software-pengelolaan-gedung";
const pageTitle = "Software Pengelolaan Gedung";
const pageDescription =
  "Software pengelolaan gedung untuk administrasi tenant/unit, tagihan, layanan, aset, dan pelaporan. Pelajari kriteria memilih sistem, lihat paket, dan uji demo.";

const faqs = [
  {
    question: "Apa yang perlu diperiksa saat memilih software pengelolaan gedung?",
    answer:
      "Periksa kesesuaian alur kerja, peran dan akses, kebutuhan data (tenant/unit/tagihan), integrasi, dukungan implementasi, serta ketentuan ekspor dan kepemilikan data. Uji dengan skenario nyata saat demo.",
  },
  {
    question: "Apakah software ini cocok untuk apartemen dan gedung perkantoran?",
    answer:
      "Ya, dapat disesuaikan untuk apartemen, gedung perkantoran, dan properti campuran. Modul, konfigurasi, dan ruang lingkup dibahas berdasarkan kebutuhan dan paket.",
  },
  {
    question: "Bagaimana proses migrasi dari sistem lama atau Excel?",
    answer:
      "Data dipetakan dan diverifikasi bersama pengguna (mis. Excel/CSV). Cakupan migrasi, sumber data yang sah, dan penanganan koreksi disepakati sebelum proses berjalan.",
  },
  {
    question: "Berapa biaya software pengelolaan gedung?",
    answer:
      "Biaya bergantung pada paket, jumlah gedung/unit, pengguna, server, migrasi, integrasi, dan dukungan. Informasi estimasi ada di halaman harga; kebutuhan khusus dikonfirmasi setelah asesmen.",
  },
];

const serviceJsonLd = {
  "@context": "https://schema.org",
  "@type": "Service",
  "@id": `${siteOrigin}${pagePath}/#service`,
  name: pageTitle,
  serviceType: "Software dan sistem pengelolaan gedung",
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
    "software pengelolaan gedung",
    "software manajemen gedung",
    "sistem pengelolaan gedung",
    "software building management",
    "sistem manajemen properti gedung",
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

export default function SoftwarePengelolaanGedungPage() {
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
              { name: "Software pengelolaan gedung", path: pagePath },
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
            <span>Software pengelolaan gedung</span>
          </div>
          <Eyebrow>SOFTWARE PENGELOLAAN GEDUNG</Eyebrow>
          <h1>Software pengelolaan gedung yang mengikuti proses properti Anda.</h1>
          <p className="inner-lead">
            Pilih sistem berdasarkan alur kerja nyata: administrasi tenant/unit, tagihan, layanan penghuni/tenant,
            aset, dan pelaporan. Uji dengan demo, lalu sepakati paket dan ruang lingkup implementasi.
          </p>
          <div className="page-visual">
            <Image
              src={solutionImages.apartemen}
              alt="Tampilan software pengelolaan gedung"
              width={1600}
              height={893}
              sizes="(max-width: 1180px) 100vw, 1180px"
              priority
            />
          </div>
          <div className="go-live-actions">
            <Link className="button button-dark" href="/demo">Diskusikan kebutuhan <span>↗</span></Link>
            <Link className="text-link" href="/harga">Lihat paket dan harga <span>→</span></Link>
          </div>
        </div>
      </section>

      <section className="section capability-section">
        <div className="container">
          <div className="section-heading">
            <div><Eyebrow>KRITERIA PEMILIHAN</Eyebrow><h2>Yang perlu dicek<br /><span>sebelum memilih sistem.</span></h2></div>
            <p>Gunakan daftar ini sebagai dasar diskusi dengan penyedia software gedung.</p>
          </div>
          <div className="capability-grid">
            {[
              { title: "Kesesuaian alur", desc: "Sistem harus mengikuti cara kerja properti, bukan sebaliknya." },
              { title: "Peran dan akses", desc: "Pastikan pembatasan akses sesuai tanggung jawab tiap peran." },
              { title: "Kesiapan data", desc: "Periksa cara input dan verifikasi data tenant, unit, tarif, dan riwayat." },
              { title: "Integrasi", desc: "Petakan kebutuhan integrasi pembayaran/notifikasi/perangkat bila ada." },
              { title: "Dukungan", desc: "Tanyakan pelatihan, bantuan teknis, dan penanganan perubahan kebutuhan." },
              { title: "Kepemilikan data", desc: "Pahami ketentuan ekspor, backup, retensi, dan penghapusan data." },
            ].map((item, i) => (
              <article className="capability-card" key={item.title}>
                <span className="card-number">0{i + 1} / 06</span>
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </article>
            ))}
          </div>
          <p className="pricing-term">
            Lihat juga: <Link href="/aplikasi-pengelolaan-gedung">aplikasi pengelolaan gedung <span>→</span></Link>
          </p>
        </div>
      </section>

      <section className="section faq-section" id="faq">
        <div className="container faq-layout">
          <div>
            <Eyebrow>PERTANYAAN UMUM</Eyebrow>
            <h2>Sebelum memilih<br /><span>software gedung.</span></h2>
            <p>Butuh bantuan memetakan kebutuhan? Diskusikan melalui formulir demo.</p>
            <Link className="text-link" href="/demo">Diskusikan kebutuhan <span>→</span></Link>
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
          <Eyebrow>{siteName} · SOFTWARE GEDUNG</Eyebrow>
          <h2>Cocokkan sistemnya<br /><span>dengan proses Anda.</span></h2>
          <p className="inner-lead">{pageDescription}</p>
          <div className="go-live-actions">
            <Link className="button button-dark" href="/demo">Jadwalkan diskusi <span>↗</span></Link>
            <Link className="text-link" href="/aplikasi-pengelolaan-gedung">Lihat aplikasi pengelolaan gedung <span>→</span></Link>
          </div>
        </div>
      </section>
    </article>
  );
}