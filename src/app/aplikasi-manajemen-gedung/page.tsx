import type { Metadata } from "next";
import { SeoLandingPage, type SeoLandingContent } from "@/components/seo-landing-page";
import { solutionImages } from "@/lib/media";
import { siteName, siteOrigin } from "@/lib/site";

const content: SeoLandingContent = {
  path: "/aplikasi-manajemen-gedung",
  title: "Aplikasi Manajemen Gedung",
  metaTitle: "Aplikasi Manajemen Gedung untuk Tim Operasional",
  metaDescription:
    "Aplikasi manajemen gedung untuk koordinasi admin, engineering, housekeeping, security, dan multi-site properti dalam satu alur kerja. Jadwalkan demo.",
  eyebrow: "APLIKASI MANAJEMEN GEDUNG",
  h1: "Aplikasi Manajemen Gedung untuk koordinasi lintas divisi yang lebih rapi.",
  lead: "Operasional gedung melibatkan banyak peran sekaligus—admin tenant, finance, engineering, housekeeping, hingga security. Aplikasi manajemen gedung SistemGedung menyatukan alur kerja harian setiap divisi agar tindak lanjut lebih cepat dan terdokumentasi.",
  breadcrumbParent: { name: "Solusi properti", path: "/solusi" },
  breadcrumbLabel: "Aplikasi manajemen gedung",
  image: solutionImages.perkantoran,
  imageAlt: "Tampilan aplikasi manajemen gedung SistemGedung untuk koordinasi admin, engineering, security, dan housekeeping",
  serviceType: "Aplikasi manajemen gedung untuk tim operasional dan pengelola multi-site",
  audienceType: "Building manager, tim operasional gedung, dan konsultan properti",
  secondaryCta: { href: "/portal/admin", label: "Buka demo portal admin" },
  capabilitiesEyebrow: "KOORDINASI DIVISI",
  capabilitiesTitle: "Setiap tim bekerja dari sumber informasi yang sama.",
  capabilitiesIntro: "Hilangkan miskomunikasi antar shift dan antar departemen dengan pembagian tugas serta riwayat digital.",
  capabilities: [
    { title: "Administrasi & Layanan Tenant", description: "Kelola profil tenant komersial maupun penghuni, dokumen perjanjian, serta permintaan layanan harian." },
    { title: "Operasional Engineering", description: "Kelola disposisi work order, pengecekan utilitas harian, dan jadwal preventive maintenance perangkat gedung." },
    { title: "Housekeeping & Kebersihan", description: "Jadwalkan inspeksi area publik, checklist kebersihan per zona, serta tindak lanjut temuan lapangan." },
    { title: "Security & Akses Pengunjung", description: "Catat patroli keamanan, log kejadian harian, serta alur izin kerja atau akses pengunjung sesuai SOP gedung." },
    { title: "Inventori, Pengadaan & Vendor", description: "Pantau pemakaian suku cadang maintenance, data vendor kontraktor, dan riwayat pekerjaan pihak ketiga." },
    { title: "Konsolidasi Multi-Gedung", description: "Kelola beberapa menara atau portofolio gedung dari satu platform dengan pemisahan hak akses per lokasi." },
  ],
  highlightsEyebrow: "KONTROL MANAJEMEN",
  highlightsTitle: "Transparansi operasional untuk pengelola dan konsultan properti.",
  highlightsIntro: "Dirancang agar building manager tidak perlu menunggu rekap manual di akhir bulan untuk mengetahui kondisi gedung.",
  highlights: [
    {
      tag: "TATA KELOLA TIM",
      title: "Pembagian Hak Akses & Jejak Tindak Lanjut",
      description: "Setiap peran hanya melihat dan mengubah modul sesuai kewenangannya.",
      points: [
        "Admin melihat data unit, tenant, dan validasi tagihan",
        "Supervisor engineering memantau antrean work order dan beban teknisi",
        "Manajemen melihat ringkasan tiket terbuka, penyelesaian, dan kepatuhan jadwal",
      ],
    },
    {
      tag: "PORTFOLIO MULTI-SITE",
      title: "Cocok untuk Pengelola Internal & Konsultan Gedung",
      description: "Perusahaan manajemen properti dapat mengelola banyak gedung klien dengan rapi.",
      points: [
        "Isolasi data antar site agar data tiap gedung tetap terpisah aman",
        "Standarisasi SOP operasional di seluruh portofolio properti",
        "Opsi rebranding white-label dengan nama perusahaan pengelola gedung",
      ],
    },
  ],
  stepsEyebrow: "PENERAPAN BERTAHAP",
  stepsTitle: "Rapikan operasional tanpa menghentikan rutinitas gedung.",
  stepsIntro: "Implementasi dimulai dari proses paling mendesak agar tim cepat beradaptasi.",
  steps: [
    { title: "Audit Alur Berjalan", description: "Petakan proses manual yang paling menyita waktu di admin, finance, atau engineering." },
    { title: "Konfigurasi Peran & Site", description: "Siapkan struktur gedung, daftar pengguna, hak akses, dan migrasi data awal." },
    { title: "Training Onsite / Daring", description: "Latih seluruh divisi lapangan dan admin hingga alur kerja harian berjalan konsisten." },
  ],
  relatedHeading: "Eksplorasi modul spesifik untuk manajemen gedung Anda.",
  relatedLinks: [
    { href: "/aplikasi-building-management", label: "Ikhtisar aplikasi building management" },
    { href: "/aplikasi-maintenance-gedung", label: "Aplikasi maintenance gedung & MEP" },
    { href: "/aplikasi-portal-tenant", label: "Aplikasi portal tenant" },
    { href: "/solusi/perkantoran", label: "Solusi gedung perkantoran" },
    { href: "/layanan/operasional", label: "Dukungan operasional gedung" },
    { href: "/artikel/perbedaan-bms-dan-property-management-system", label: "Perbedaan BMS dan Property Management System" },
  ],
  faqs: [
    {
      question: "Apakah aplikasi manajemen gedung ini bisa dipakai di perkantoran selain apartemen?",
      answer: "Ya. Modul tenancy, ticketing, work order, preventive maintenance, housekeeping, dan security dirancang untuk gedung perkantoran, apartemen, maupun properti komersial campuran.",
    },
    {
      question: "Bagaimana jika perusahaan kami mengelola lebih dari satu gedung?",
      answer: "SistemGedung mendukung pengelolaan multi-site dengan isolasi data per gedung dan paket khusus hingga 5 atau 10 gedung maupun konfigurasi enterprise.",
    },
    {
      question: "Apakah tersedia kunjungan teknisi untuk membantu tim di gedung?",
      answer: "Tersedia. Kami menyediakan bantuan remote harian serta paket kunjungan teknisi onsite (4 jam per kunjungan) untuk instalasi, training, dan troubleshooting.",
    },
  ],
  note: "Modul yang diaktifkan dapat disesuaikan dengan jenis properti dan jumlah pengguna pada paket yang disepakati.",
  finalEyebrow: `${siteName} · MANAJEMEN GEDUNG`,
  finalTitle: "Satukan tim operasional gedung dalam satu sistem yang jelas.",
};

export const metadata: Metadata = {
  title: content.metaTitle,
  description: content.metaDescription,
  keywords: [
    "aplikasi manajemen gedung",
    "sistem informasi manajemen gedung",
    "aplikasi operasional gedung",
    "aplikasi pengelola gedung perkantoran",
  ],
  alternates: { canonical: content.path },
  openGraph: {
    type: "website",
    locale: "id_ID",
    siteName,
    title: `${content.metaTitle} | ${siteName}`,
    description: content.metaDescription,
    url: content.path,
    images: [{ url: content.image, width: 1600, height: 893, alt: content.imageAlt }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${content.metaTitle} | ${siteName}`,
    description: content.metaDescription,
    images: [{ url: content.image, alt: content.imageAlt }],
  },
  other: {
    thumbnail: `${siteOrigin}${content.image}`,
  },
};

export default function AplikasiManajemenGedungPage() {
  return <SeoLandingPage content={content} />;
}
