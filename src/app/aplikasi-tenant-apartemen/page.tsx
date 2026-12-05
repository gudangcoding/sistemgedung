import type { Metadata } from "next";
import { SeoLandingPage, type SeoLandingContent } from "@/components/seo-landing-page";
import { appImages } from "@/lib/media";
import { siteName, siteOrigin } from "@/lib/site";

const content: SeoLandingContent = {
  path: "/aplikasi-tenant-apartemen",
  title: "Aplikasi Tenant Apartemen",
  metaTitle: "Aplikasi Tenant Apartemen: Tagihan IPL, Komplain & Berita",
  metaDescription:
    "Aplikasi tenant apartemen (BMS Tenant) untuk penghuni dan pemilik unit: cek tagihan IPL & meter, bayar QRIS/VA, kirim komplain unit, deposit, dan info P3SRS.",
  eyebrow: "MODUL PENGHUNI APARTEMEN",
  h1: "Aplikasi Tenant Apartemen untuk layanan penghuni, tagihan IPL, dan komplain unit.",
  lead: "Berikan pengalaman tinggal yang lebih modern bagi pemilik dan penyewa unit apartemen melalui BMS Tenant. Penghuni dapat memantau tagihan IPL, air, listrik, saldo deposit, mengirim keluhan perbaikan unit, hingga membaca informasi resmi pengelola langsung dari ponsel.",
  breadcrumbParent: { name: "Aplikasi pengelolaan apartemen", path: "/aplikasi-pengelolaan-apartemen" },
  breadcrumbLabel: "Aplikasi tenant apartemen",
  image: appImages.tenant,
  imageAlt: "BMS Tenant — Aplikasi tenant apartemen untuk tagihan IPL, air, listrik, pembayaran, deposit, dan layanan penghuni",
  serviceType: "Aplikasi mobile dan portal tenant khusus penghuni apartemen dan kondominium",
  audienceType: "Pengelola apartemen, P3SRS, tenant relation, dan developer hunian vertikal",
  secondaryCta: { href: "/portal/tenant", label: "Coba simulasi portal tenant" },
  capabilitiesEyebrow: "PENGALAMAN PENGHUNI",
  capabilitiesTitle: "Semua kebutuhan informasi penghuni apartemen dalam satu genggaman.",
  capabilitiesIntro: "Dirancang sederhana agar penghuni mudah mengecek kewajiban bulanan maupun menyampaikan permintaan layanan tanpa bingung.",
  capabilities: [
    { title: "Rincian Tagihan IPL, Air & Listrik", description: "Penghuni melihat rincian iuran pengelolaan, sinking fund, serta pemakaian air dan listrik unit tiap bulan." },
    { title: "Pembayaran Online & Riwayat Lunas", description: "Bayar tagihan lewat QRIS, Virtual Account, atau transfer bank lalu akses arsip kuitansi pembayaran kapan saja." },
    { title: "Saldo Deposit & Multi-Unit", description: "Pemilik yang memiliki lebih dari satu unit dapat memantau tagihan dan deposit masing-masing unit dengan rapi." },
    { title: "Tiket Keluhan & Perbaikan Unit", description: "Kirim laporan kerusakan AC, kebocoran, atau keluhan fasilitas beserta foto dan pantau progres penanganannya." },
    { title: "Berita & Pengumuman P3SRS", description: "Sampaikan jadwal pembersihan toren, fogging, perawatan lift, dan edaran tata tertib apartemen secara merata." },
    { title: "Branding Nama Apartemen Sendiri", description: "Tersedia opsi white-label agar aplikasi tenant mencerminkan identitas resmi apartemen atau pengelola Anda." },
  ],
  highlightsEyebrow: "KOLABORASI TENANT RELATION",
  highlightsTitle: "Mengurangi antrean loket admin dan pesan WhatsApp yang menumpuk.",
  highlightsIntro: "Tim tenant relation apartemen dapat fokus menangani kasus prioritas karena informasi rutin sudah tersedia mandiri.",
  highlights: [
    {
      tag: "UNTUK PENGHUNI & PEMILIK UNIT",
      title: "Transparansi Tagihan dan Progres Perbaikan Tanpa Tanya Berulang",
      description: "Setiap perubahan status dari admin maupun teknisi terlihat langsung di aplikasi.",
      points: [
        "Notifikasi tagihan terbit dan ringkasan tunggakan sebelum jatuh tempo",
        "Jejak status tiket komplain dari diterima hingga selesai dikerjakan engineering",
        "Akses informasi kontak darurat dan layanan gedung yang jelas",
      ],
    },
    {
      tag: "UNTUK PENGELOLA & P3SRS",
      title: "Komunikasi Resmi yang Terdokumentasi Rapi",
      description: "Menjaga kepercayaan penghuni terhadap transparansi iuran dan kualitas layanan gedung.",
      points: [
        "Data unit dan penghuni sinkron langsung dengan modul billing dan engineering",
        "Mengurangi miskomunikasi soal nominal IPL, meter air/listrik, maupun jadwal kerja teknisi",
        "Mendukung pendaftaran tester Android via Google Play closed testing sebelum peluncuran penuh",
      ],
    },
  ],
  stepsEyebrow: "LUNCURKAN DI APARTEMEN ANDA",
  stepsTitle: "Uji BMS Tenant bersama tim pengelola sebelum disosialisasikan ke penghuni.",
  stepsIntro: "Kami membantu penyiapan data unit, materi panduan singkat, serta pendampingan onboarding.",
  steps: [
    { title: "Daftarkan Email Uji Coba", description: "Coba aplikasi BMS Tenant di Google Play closed testing serta simulasi portal tenant di web." },
    { title: "Sinkronkan Unit & Billing", description: "Pindahkan data unit, pemilik/penyewa, dan komponen tagihan IPL ke BMS Web Portal." },
    { title: "Go-Live ke Penghuni", description: "Aktifkan akses penghuni secara bertahap per tower dengan dukungan tim kami." },
  ],
  relatedHeading: "Lihat modul apartemen, billing IPL, dan panduan portal penghuni.",
  relatedLinks: [
    { href: "/aplikasi-portal-tenant", label: "Aplikasi portal tenant (Apartemen & Kantor)" },
    { href: "/aplikasi-pengelolaan-apartemen", label: "Aplikasi pengelolaan apartemen" },
    { href: "/software-billing-apartemen", label: "Software billing apartemen" },
    { href: "/fitur/keluhan-penghuni-apartemen", label: "Sistem keluhan penghuni apartemen" },
    { href: "/artikel/manfaat-aplikasi-tenant-portal", label: "Manfaat aplikasi tenant portal" },
    { href: "/berita/biaya-aplikasi-mobile-tenant-apartemen", label: "Biaya aplikasi mobile tenant apartemen" },
  ],
  faqs: [
    {
      question: "Apakah aplikasi tenant apartemen sudah tersedia di Google Play?",
      answer: "BMS Tenant tersedia untuk Android melalui program Google Play closed testing. Daftarkan email uji coba Anda di halaman demo untuk memperoleh akses unduh.",
    },
    {
      question: "Apakah penghuni bisa melihat tagihan IPL dan mengajukan komplain di aplikasi yang sama?",
      answer: "Ya. BMS Tenant menggabungkan rincian tagihan IPL/utilitas, riwayat pembayaran dan deposit, pengiriman keluhan, serta berita pengumuman gedung dalam satu aplikasi.",
    },
    {
      question: "Bisakah aplikasi tenant memakai logo dan nama apartemen kami sendiri?",
      answer: "Bisa. Melalui paket custom dan white-label, tampilan brand, nama aplikasi, warna, serta domain portal dapat disesuaikan dengan identitas properti Anda.",
    },
  ],
  note: "Aplikasi mobile BMS Tenant saat ini diakses melalui Google Play closed testing; email tester wajib didaftarkan terlebih dahulu via formulir demo.",
  finalEyebrow: `${siteName} · BMS TENANT APARTEMEN`,
  finalTitle: "Hadirkan layanan digital modern untuk seluruh penghuni apartemen Anda.",
};

export const metadata: Metadata = {
  title: content.metaTitle,
  description: content.metaDescription,
  keywords: [
    "aplikasi tenant apartemen",
    "aplikasi penghuni apartemen",
    "aplikasi komplain dan ipl apartemen",
    "bms tenant apartemen",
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

export default function AplikasiTenantApartemenPage() {
  return <SeoLandingPage content={content} />;
}
