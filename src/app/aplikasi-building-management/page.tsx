import type { Metadata } from "next";
import { SeoLandingPage, type SeoLandingContent } from "@/components/seo-landing-page";
import { appImages } from "@/lib/media";
import { demoAppUrl, siteName, siteOrigin } from "@/lib/site";

const content: SeoLandingContent = {
  path: "/aplikasi-building-management",
  title: "Aplikasi Building Management",
  metaTitle: "Aplikasi Building Management Live & White-Label",
  metaDescription:
    "Aplikasi building management terintegrasi untuk apartemen & gedung. Kelola unit, tenant, tagihan IPL, keluhan, aset & work order. Coba demo live.",
  eyebrow: "APLIKASI BUILDING MANAGEMENT",
  h1: "Aplikasi Building Management terintegrasi untuk operasional gedung.",
  lead: "SistemGedung menyediakan aplikasi building management yang sudah live dan siap dicoba untuk menghubungkan pengelola gedung, tim engineering, dan penghuni. Mulai dari pencatatan unit, tagihan IPL, portal tenant, hingga preventive maintenance dalam satu ekosistem.",
  breadcrumbParent: { name: "Layanan aplikasi", path: "/layanan/software" },
  breadcrumbLabel: "Aplikasi building management",
  image: appImages.webPortal,
  imageAlt: "Tampilan aplikasi building management SistemGedung dengan modul tenancy, billing, engineering, dan housekeeping",
  serviceType: "Aplikasi building management (BMS) untuk apartemen dan gedung perkantoran",
  audienceType: "Pengelola gedung, P3SRS, developer, dan konsultan properti",
  secondaryCta: { href: demoAppUrl, label: "Coba demo live", external: true },
  capabilitiesEyebrow: "MODUL TERHUBUNG",
  capabilitiesTitle: "Dari data unit hingga laporan operasional gedung.",
  capabilitiesIntro: "Setiap modul berbagi data yang sama sehingga tidak ada input ulang antar divisi admin, finance, dan teknisi.",
  capabilities: [
    { title: "Tenancy & Data Unit", description: "Kelola struktur tower, lantai, unit, data pemilik, penyewa, kontrak sewa, dan riwayat serah terima." },
    { title: "Billing IPL & Utilitas", description: "Hubungkan pencatatan meter air/listrik dengan komponen iuran IPL, periode penagihan, dan status pembayaran." },
    { title: "Keluhan & Work Order", description: "Terima tiket penghuni lalu distribusikan langsung menjadi work order ke tim engineering, housekeeping, atau security." },
    { title: "Aset & Preventive Maintenance", description: "Pantau daftar aset MEP, jadwal inspeksi rutin, checklist lapangan, dan riwayat perawatan oleh teknisi." },
    { title: "Akuntansi, Pajak & Arsip", description: "Catat invoice, piutang unit, deposit, jurnal akuntansi, serta arsip surat-menyurat gedung dalam satu platform." },
    { title: "Multi-Site & White-Label", description: "Kelola banyak gedung dengan isolasi data per site dan tampilkan brand perusahaan Anda sendiri." },
  ],
  highlightsEyebrow: "TIGA APLIKASI SATU EKOSISTEM",
  highlightsTitle: "Antarmuka khusus untuk setiap peran di gedung.",
  highlightsIntro: "Alih-alih memaksakan satu tampilan untuk semua orang, SistemGedung membagi antarmuka sesuai kebutuhan kerja harian.",
  highlights: [
    {
      tag: "WEB & ADMIN",
      title: "BMS Web Portal untuk Pengelola & Finance",
      description: "Pusat kendali bagi building manager, admin tenancy, finance, dan pengawas operasional.",
      points: [
        "Dashboard ringkas untuk tiket, tagihan, dan jadwal pemeliharaan",
        "Kontrol hak akses berbasis peran dan isolasi data per site",
        "Rekap laporan operasional siap tinjau untuk rapat manajemen atau P3SRS",
      ],
    },
    {
      tag: "MOBILE LAPANGAN & PENGHUNI",
      title: "BMS Support & BMS Tenant yang Sinkron",
      description: "Teknisi bekerja langsung dari lapangan dan penghuni memantau layanan dari ponsel.",
      points: [
        "BMS Support untuk teknisi engineering, housekeeping, dan patroli security",
        "BMS Tenant untuk cek tagihan IPL, pembayaran, pengumuman, dan lapor keluhan",
        "Pembaruan status real-time tanpa perlu koordinasi berulang lewat chat pribadi",
      ],
    },
  ],
  stepsEyebrow: "ALUR MULAI",
  stepsTitle: "Coba demonya, lalu implementasikan dalam hitungan hari.",
  stepsIntro: "Karena inti aplikasi sudah berjalan live, proses onboarding berfokus pada penyesuaian data dan alur properti Anda.",
  steps: [
    { title: "Uji Demo Live", description: "Buka demo BMS Web Portal dan simulasi portal tenant, admin, serta teknisi." },
    { title: "Pemetaan Kebutuhan", description: "Tentukan modul prioritas, opsi white-label, dan integrasi pembayaran atau WhatsApp." },
    { title: "Migrasi & Training", description: "Pindahkan data unit/IPL dari Excel lalu latih tim admin dan lapangan sampai siap go-live." },
  ],
  relatedHeading: "Pelajari modul dan panduan terkait aplikasi building management.",
  relatedLinks: [
    { href: "/software-building-management", label: "Software building management & arsitektur" },
    { href: "/aplikasi-manajemen-gedung", label: "Aplikasi manajemen gedung multi-divisi" },
    { href: "/aplikasi-pengelolaan-apartemen", label: "Aplikasi pengelolaan apartemen" },
    { href: "/sistem-billing-apartemen", label: "Sistem billing apartemen & IPL" },
    { href: "/aplikasi-maintenance-gedung", label: "Aplikasi maintenance gedung" },
    { href: "/artikel/apa-itu-building-management-system", label: "Apa itu Building Management System?" },
  ],
  faqs: [
    {
      question: "Apa perbedaan aplikasi building management SistemGedung dengan software SaaS biasa?",
      answer: "SistemGedung sudah live untuk dicoba langsung, namun tetap mendukung rebranding white-label (logo, warna, nama, domain sendiri) serta pengembangan modul custom jika gedung memiliki SOP khusus.",
    },
    {
      question: "Apakah aplikasi ini bisa digunakan untuk apartemen dan gedung perkantoran sekaligus?",
      answer: "Ya. Struktur unit, tenant, billing, dan work order dapat dikonfigurasi untuk apartemen hunian, gedung perkantoran komersial, maupun kawasan campuran dengan isolasi data per site.",
    },
    {
      question: "Berapa biaya mulai berlangganan aplikasi building management?",
      answer: "Sewa aplikasi dimulai dari Rp2.000.000 per bulan untuk 1 gedung (minimum 12 bulan), dengan pilihan paket lengkap bersama VPS dan kunjungan teknisi mulai Rp4.500.000 per bulan.",
    },
  ],
  note: "Seluruh modul inti berjalan pada satu basis data terhubung. Kebutuhan integrasi pihak ketiga dan custom modul dikonfirmasi melalui asesmen.",
  finalEyebrow: `${siteName} · BMS INDONESIA`,
  finalTitle: "Siap melihat aplikasi building management yang sudah live?",
};

export const metadata: Metadata = {
  title: content.metaTitle,
  description: content.metaDescription,
  keywords: [
    "aplikasi building management",
    "aplikasi bms gedung",
    "aplikasi building management Indonesia",
    "aplikasi building management white-label",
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

export default function AplikasiBuildingManagementPage() {
  return <SeoLandingPage content={content} />;
}
