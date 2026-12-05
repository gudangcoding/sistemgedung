import type { Metadata } from "next";
import { SeoLandingPage, type SeoLandingContent } from "@/components/seo-landing-page";
import { serviceImages } from "@/lib/media";
import { siteName, siteOrigin } from "@/lib/site";

const content: SeoLandingContent = {
  path: "/software-building-management",
  title: "Software Building Management",
  metaTitle: "Software Building Management B2B, API & White-Label",
  metaDescription:
    "Software building management B2B berbasis Next.js, React, PostgreSQL/MySQL dengan kontrol akses multi-site, API integration, dan opsi white-label.",
  eyebrow: "SOFTWARE BUILDING MANAGEMENT",
  h1: "Software Building Management modern yang siap di-white-label dan dikembangkan.",
  lead: "Dibangun dengan arsitektur web dan database modern agar cepat diakses, aman untuk data multi-site, serta terbuka untuk integrasi pembayaran, WhatsApp gateway, maupun sistem ERP internal perusahaan Anda.",
  breadcrumbParent: { name: "Layanan aplikasi", path: "/layanan/software" },
  breadcrumbLabel: "Software building management",
  image: serviceImages.software,
  imageAlt: "Arsitektur software building management B2B SistemGedung dengan dukungan multi-site, API, dan white-label",
  serviceType: "Software building management system (BMS) B2B dan white-label",
  audienceType: "Tim IT perusahaan properti, developer, dan pengelola gedung enterprise",
  secondaryCta: { href: "/jasa-pembuatan-aplikasi-gedung", label: "Lihat opsi custom & white-label" },
  capabilitiesEyebrow: "SPESIFIKASI TEKNIS",
  capabilitiesTitle: "Fondasi teknis yang dirancang untuk skalabilitas jangka panjang.",
  capabilitiesIntro: "Menggabungkan kecepatan implementasi software siap pakai dengan fleksibilitas arsitektur untuk kebutuhan enterprise.",
  capabilities: [
    { title: "Frontend Next.js & React", description: "Antarmuka web responsif berbasis TypeScript, ringan dibuka di browser desktop maupun tablet lapangan." },
    { title: "Database PostgreSQL / MySQL", description: "Struktur relasional yang rapi untuk data unit, transaksi billing, jurnal akuntansi, dan log work order." },
    { title: "Kontrol Akses & Multi-Site", description: "Pemisahan izin berbasis peran (RBAC) dan isolasi data antar gedung untuk keamanan informasi tiap site." },
    { title: "REST API & Webhook", description: "Menghubungkan software building management dengan ERP, akuntansi eksternal, HRIS, atau aplikasi internal." },
    { title: "Integrasi Pembayaran & Notifikasi", description: "Mendukung alur integrasi QRIS, Virtual Account, transfer bank, serta notifikasi via WhatsApp gateway." },
    { title: "Deploy VPS / Cloud Terkelola", description: "Fleksibilitas penempatan di VPS dedicated dengan SSL, domain perusahaan sendiri, dan jadwal backup." },
  ],
  highlightsEyebrow: "ARSITEKTUR & TATA KELOLA DATA",
  highlightsTitle: "Kontrol penuh atas brand, infrastruktur, dan data properti.",
  highlightsIntro: "Solusi ideal bagi perusahaan manajemen properti atau developer yang mengutamakan kepemilikan data dan kesiapan integrasi.",
  highlights: [
    {
      tag: "WHITE-LABEL & INFRASTRUKTUR",
      title: "Domain Sendiri, Brand Sendiri, Server Terkelola",
      description: "Tampilkan software seolah dibangun oleh tim internal perusahaan Anda.",
      points: [
        "Penyesuaian logo, palet warna, nama aplikasi, dan domain web perusahaan",
        "Pilihan VPS Starter, Bisnis, hingga Enterprise sesuai beban pengguna",
        "Konfigurasi SSL dan pendampingan teknis oleh tim engineer kami",
      ],
    },
    {
      tag: "KEAMANAN & EKSPOR DATA",
      title: "Tata Kelola Data yang Transparan",
      description: "Data operasional gedung tetap berada dalam kendali pemilik proyek sesuai kesepakatan.",
      points: [
        "Skema migrasi terstruktur dari Excel, CSV, atau database sistem lama",
        "Backup berkala dan kebijakan retensi yang jelas dalam ruang lingkup paket",
        "Pemisahan lingkungan demo dan lingkungan produksi yang aman",
      ],
    },
  ],
  stepsEyebrow: "EVALUASI TEKNIS",
  stepsTitle: "Uji arsitektur dan kesesuaian alurnya sebelum berkomitmen.",
  stepsIntro: "Tim pengelola dan IT Anda dapat mengevaluasi langsung demo serta kebutuhan integrasi.",
  steps: [
    { title: "Review Modul & Demo", description: "Validasi alur tenancy, billing, akuntansi, dan engineering pada aplikasi yang sudah berjalan." },
    { title: "Asesmen Integrasi & VPS", description: "Petakan kebutuhan API, payment gateway, WhatsApp, kapasitas server, dan white-label." },
    { title: "Setup & Go-Live", description: "Siapkan domain, SSL, migrasi data terverifikasi, serta serah terima akses ke tim Anda." },
  ],
  relatedHeading: "Bandingkan opsi lisensi, custom development, dan artikel teknis.",
  relatedLinks: [
    { href: "/aplikasi-building-management", label: "Aplikasi building management" },
    { href: "/jasa-pembuatan-aplikasi-gedung", label: "Jasa pembuatan aplikasi gedung custom" },
    { href: "/sewa-aplikasi-manajemen-gedung", label: "Sewa aplikasi web manajemen gedung" },
    { href: "/harga", label: "Rincian harga paket & VPS" },
    { href: "/artikel/memilih-aplikasi-building-management", label: "Panduan memilih aplikasi building management" },
    { href: "/artikel/jasa-pembuatan-aplikasi-building-management", label: "Panduan memilih vendor BMS" },
  ],
  faqs: [
    {
      question: "Teknologi apa yang digunakan software building management SistemGedung?",
      answer: "Stack utama menggunakan Next.js, React, dan TypeScript untuk aplikasi web, serta database relasional PostgreSQL atau MySQL dengan dukungan REST API, webhook, dan aplikasi mobile Android untuk lapangan dan tenant.",
    },
    {
      question: "Apakah software dapat dipasang di VPS dedicated dengan domain perusahaan?",
      answer: "Bisa. Anda dapat memilih paket lengkap (Aplikasi + VPS + Support) atau menyewa lisensi dan VPS sesuai kapasitas beban pengguna dengan domain dan SSL milik perusahaan Anda.",
    },
    {
      question: "Apakah tersedia opsi integrasi dengan ERP atau sistem akuntansi yang sudah ada?",
      answer: "Kebutuhan integrasi API dengan ERP, software akuntansi, payment gateway, atau WhatsApp gateway dapat dibahas pada tahap asesmen untuk menentukan endpoint, alur sinkronisasi, dan estimasinya.",
    },
  ],
  note: "Spesifikasi server, integrasi pihak ketiga, dan ruang lingkup white-label dikonfirmasi berdasarkan hasil asesmen teknis.",
  finalEyebrow: `${siteName} · B2B SOFTWARE`,
  finalTitle: "Diskusikan kebutuhan teknis dan white-label perusahaan Anda.",
};

export const metadata: Metadata = {
  title: content.metaTitle,
  description: content.metaDescription,
  keywords: [
    "software building management",
    "software building management Indonesia",
    "software manajemen gedung",
    "software bms white-label",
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

export default function SoftwareBuildingManagementPage() {
  return <SeoLandingPage content={content} />;
}
