import type { Metadata } from "next";
import { SeoLandingPage, type SeoLandingContent } from "@/components/seo-landing-page";
import { appImages } from "@/lib/media";
import { siteName, siteOrigin } from "@/lib/site";

const content: SeoLandingContent = {
  path: "/aplikasi-portal-tenant",
  title: "Aplikasi Portal Tenant",
  metaTitle: "Aplikasi Portal Tenant Penghuni Apartemen & Gedung",
  metaDescription:
    "Aplikasi portal tenant (BMS Tenant) untuk penghuni apartemen dan penyewa gedung: cek tagihan IPL, bayar online, kirim keluhan, pantau status & info gedung.",
  eyebrow: "APLIKASI PORTAL TENANT",
  h1: "Aplikasi Portal Tenant untuk pengalaman penghuni dan penyewa yang lebih transparan.",
  lead: "Kurangi antrean chat WhatsApp ke admin gedung. Dengan aplikasi portal tenant BMS Tenant, penghuni apartemen maupun tenant perkantoran dapat mengecek tagihan IPL, mengirim keluhan disertai foto, memantau progres teknisi, dan membaca pengumuman resmi gedung dari satu aplikasi.",
  breadcrumbParent: { name: "Portal demo", path: "/portal" },
  breadcrumbLabel: "Aplikasi portal tenant",
  image: appImages.tenant,
  imageAlt: "Tampilan aplikasi portal tenant BMS Tenant untuk cek tagihan IPL, pembayaran, keluhan penghuni, dan berita gedung",
  serviceType: "Aplikasi portal tenant (BMS Tenant) untuk penghuni apartemen dan penyewa gedung",
  audienceType: "Pengelola apartemen, pengelola gedung perkantoran, dan layanan tenant relations",
  secondaryCta: { href: "/portal/tenant", label: "Buka demo portal tenant" },
  capabilitiesEyebrow: "FITUR PORTAL TENANT",
  capabilitiesTitle: "Layanan mandiri penghuni yang langsung terhubung ke tim gedung.",
  capabilitiesIntro: "Setiap aktivitas tenant di portal otomatis tercatat pada BMS Web Portal pengelola dan diteruskan ke divisi terkait.",
  capabilities: [
    { title: "Informasi Tagihan & Pembayaran", description: "Penghuni dapat melihat rincian tagihan IPL, air, listrik, jatuh tempo, deposit, serta riwayat pembayaran unit." },
    { title: "Pelaporan Keluhan & Permintaan", description: "Kirim laporan kerusakan atau permintaan layanan lengkap dengan kategori, lokasi unit, uraian, dan lampiran foto." },
    { title: "Pelacakan Status Real-Time", description: "Pantau status tiket dari diterima, ditugaskan ke engineering, sedang dikerjakan, hingga selesai ditangani." },
    { title: "Pengumuman & Berita Gedung", description: "Sampaikan jadwal pemeliharaan lift, fogging, pengurasan toren, atau informasi P3SRS secara resmi dan merata." },
    { title: "Profil Unit & Data Penghuni", description: "Akses ringkasan informasi unit, status hunian, dan kontak layanan resmi pengelola gedung." },
    { title: "Rebrand White-Label Aplikasi", description: "Tampilkan portal tenant dengan nama gedung atau perusahaan manajemen properti Anda sendiri." },
  ],
  highlightsEyebrow: "DAMPAK KE LAYANAN PENGHUNI",
  highlightsTitle: "Menekan pertanyaan berulang sekaligus meningkatkan kepercayaan tenant.",
  highlightsIntro: "Komunikasi antara tenant relations dan penghuni menjadi lebih terstruktur karena seluruh riwayat berada di satu tiket.",
  highlights: [
    {
      tag: "UNTUK PENGHUNI & PENYEWA",
      title: "Akses Praktis Kapan Saja dari Web & Android",
      description: "Penghuni tidak perlu menanyakan status perbaikan atau nominal tagihan berulang kali ke resepsionis.",
      points: [
        "Satu layar untuk tagihan bulanan, riwayat bayar, dan progres keluhan",
        "Komunikasi terarah tanpa pesan tenggelam di grup percakapan pribadi",
        "Informasi gedung resmi terdokumentasi rapi di halaman berita tenant",
      ],
    },
    {
      tag: "UNTUK TIM TENANT RELATIONS",
      title: "Semua Permintaan Masuk dengan Konteks Lengkap",
      description: "Admin tidak perlu menyalin manual laporan dari WhatsApp ke lembar kerja teknisi.",
      points: [
        "Identitas unit, kategori keluhan, dan foto langsung melekat pada tiket",
        "Disposisi cepat ke engineering, housekeeping, atau security di BMS Support",
        "Riwayat penanganan unit tersimpan rapi untuk evaluasi kualitas layanan",
      ],
    },
  ],
  stepsEyebrow: "AKTIVASI PORTAL TENANT",
  stepsTitle: "Uji pengalaman penghuni sebelum peluncuran gedung.",
  stepsIntro: "Anda dapat mencoba simulasi portal tenant di web maupun mendaftarkan email uji coba untuk aplikasi Android BMS Tenant.",
  steps: [
    { title: "Coba Simulasi Portal", description: "Buka demo portal tenant untuk melihat alur pengiriman keluhan dan ringkasan layanan." },
    { title: "Uji Aplikasi BMS Tenant", description: "Daftarkan email Anda melalui formulir demo untuk akses Google Play closed testing." },
    { title: "Onboarding Penghuni", description: "Setelah data unit siap, kami bantu panduan sosialisasi agar penghuni mudah mulai memakai portal." },
  ],
  relatedHeading: "Pelajari fitur dan panduan terkait portal penghuni.",
  relatedLinks: [
    { href: "/fitur/keluhan-penghuni-apartemen", label: "Sistem komunikasi keluhan penghuni" },
    { href: "/sistem-billing-apartemen", label: "Sistem billing apartemen & IPL" },
    { href: "/aplikasi-pengelolaan-apartemen", label: "Aplikasi pengelolaan apartemen" },
    { href: "/artikel/manfaat-aplikasi-tenant-portal", label: "Manfaat aplikasi tenant portal" },
    { href: "/berita/biaya-aplikasi-mobile-tenant-apartemen", label: "Biaya aplikasi mobile tenant apartemen" },
    { href: "/portal/tenant", label: "Demo interaktif portal tenant" },
  ],
  faqs: [
    {
      question: "Apakah aplikasi portal tenant tersedia di Android?",
      answer: "Ya, BMS Tenant tersedia untuk Android (saat ini melalui Google Play closed testing dengan pendaftaran email tester) serta terhubung dengan ekosistem web portal SistemGedung.",
    },
    {
      question: "Apakah portal tenant bisa memakai nama dan logo apartemen kami sendiri?",
      answer: "Bisa. Melalui opsi white-label, identitas tampilan dapat disesuaikan dengan brand gedung atau perusahaan pengelola properti Anda sesuai ruang lingkup yang disepakati.",
    },
    {
      question: "Apakah penghuni bisa melihat tagihan IPL sekaligus mengirim komplain di satu aplikasi?",
      answer: "Ya. BMS Tenant mencakup pengecekan tagihan IPL, air, listrik, status pembayaran dan deposit, pengajuan layanan atau keluhan, serta berita pengumuman gedung.",
    },
  ],
  note: "Akses Android BMS Tenant saat ini melalui Google Play closed testing; daftarkan email uji coba pada formulir demo untuk mencoba.",
  finalEyebrow: `${siteName} · BMS TENANT`,
  finalTitle: "Berikan portal layanan mandiri yang rapi untuk penghuni Anda.",
};

export const metadata: Metadata = {
  title: content.metaTitle,
  description: content.metaDescription,
  keywords: [
    "aplikasi portal tenant",
    "portal penghuni apartemen",
    "aplikasi tenant gedung",
    "aplikasi mobile penghuni apartemen",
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

export default function AplikasiPortalTenantPage() {
  return <SeoLandingPage content={content} />;
}
