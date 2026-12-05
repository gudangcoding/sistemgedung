import type { Metadata } from "next";
import { SeoLandingPage, type SeoLandingContent } from "@/components/seo-landing-page";
import { serviceImages } from "@/lib/media";
import { siteName, siteOrigin } from "@/lib/site";

const content: SeoLandingContent = {
  path: "/aplikasi-security-gedung",
  title: "Aplikasi Security Gedung",
  metaTitle: "Aplikasi Security Gedung: Patroli, Gate Pass & Log Insiden",
  metaDescription:
    "Aplikasi security gedung untuk patroli pos keamanan, log kejadian harian, gate pass tamu & kontraktor fit-out, serta koordinasi antar shift tim pengamanan.",
  eyebrow: "MODUL SECURITY GEDUNG",
  h1: "Aplikasi Security Gedung untuk patroli, gate pass, dan log kejadian yang tertib.",
  lead: "Gantikan buku mutasi fisik di pos jaga dengan pencatatan digital yang mudah ditelusuri kapan saja. Aplikasi security SistemGedung membantu komandan regu dan petugas keamanan mencatat patroli titik rawan, pergerakan tamu/kontraktor, serta insiden harian secara real-time.",
  breadcrumbParent: { name: "Aplikasi manajemen gedung", path: "/aplikasi-manajemen-gedung" },
  breadcrumbLabel: "Aplikasi security gedung",
  image: serviceImages.operasional,
  imageAlt: "Tampilan aplikasi security gedung BMS Support untuk patroli keamanan, log kejadian, dan gate pass pengunjung",
  serviceType: "Aplikasi security dan kontrol akses operasional gedung dan apartemen",
  audienceType: "Chief security, facility management, building manager, dan pengelola gedung",
  secondaryCta: { href: "/aplikasi-manajemen-gedung", label: "Lihat koordinasi divisi gedung" },
  capabilitiesEyebrow: "KEAMANAN & AKSES",
  capabilitiesTitle: "Kontrol keamanan gedung yang lebih mudah diaudit pengelola.",
  capabilitiesIntro: "Seluruh aktivitas pos keamanan dan temuan patroli tersimpan rapi di BMS Web Portal tanpa takut buku catatan hilang atau rusak.",
  capabilities: [
    { title: "Patroli Titik Keamanan", description: "Catat jadwal patroli petugas di lantai, ruang panel, tangga darurat, basement, dan area perimeter gedung." },
    { title: "Log Kejadian & Buku Mutasi Digital", description: "Dokumentasikan insiden keamanan, temuan pintu tidak terkunci, atau gangguan ketertiban lengkap dengan foto." },
    { title: "Gate Pass Tamu & Kontraktor", description: "Atur pencatatan kunjungan tamu, pekerja fit-out, serta izin keluar-masuk barang sesuai prosedur gedung." },
    { title: "Koordinasi Serah Terima Shift", description: "Catatan penting dari regu sebelumnya tetap terbaca jelas oleh regu berikutnya dan building manager." },
    { title: "Eskalasi ke Engineering & Admin", description: "Temuan seperti kebocoran pipa atau lampu koridor padam saat patroli malam langsung diteruskan ke tim terkait." },
    { title: "Arsip Audit Insiden", description: "Memudahkan pencarian riwayat kunjungan atau kejadian pada tanggal dan lokasi tertentu saat diperlukan manajemen." },
  ],
  highlightsEyebrow: "KEAMANAN TERINTEGRASI",
  highlightsTitle: "Menyatukan tim security dengan kantor pengelola dan portal tenant.",
  highlightsIntro: "Izin kerja atau kunjungan yang disetujui admin dapat langsung terkonfirmasi di pos pengamanan.",
  highlights: [
    {
      tag: "POS JAGA & PATROLI",
      title: "Pencatatan Cepat di Lapangan via BMS Support",
      description: "Petugas keamanan tidak perlu menulis ulang laporan patroli ke komputer di akhir shift.",
      points: [
        "Input checklist patroli dan jam pemeriksaan langsung dari perangkat mobile",
        "Lampiran foto bukti kondisi area saat terjadi anomali keamanan",
        "Pemisahan hak akses sehingga data sensitif hanya terlihat oleh pihak berwenang",
      ],
    },
    {
      tag: "GATE PASS & FIT-OUT",
      title: "Pengawasan Keluar-Masuk Barang dan Kontraktor",
      description: "Membantu menekan pelanggaran tata tertib renovasi maupun akses area terbatas.",
      points: [
        "Verifikasi izin kerja atau fit-out unit sebelum pekerja memasuki area gedung",
        "Pencatatan identitas tamu dan tujuan unit secara terstruktur",
        "Opsi kustomisasi alur gate pass sesuai SOP pengamanan masing-masing properti",
      ],
    },
  ],
  stepsEyebrow: "IMPLEMENTASI MODUL SECURITY",
  stepsTitle: "Terapkan pencatatan keamanan digital per pos jaga.",
  stepsIntro: "Struktur titik patroli dan aturan gate pass disesuaikan dengan tata tertib gedung Anda.",
  steps: [
    { title: "Petakan Titik Patroli & Pos", description: "Tentukan rute patroli, pos jaga utama, serta kategori insiden keamanan gedung." },
    { title: "Atur Alur Gate Pass", description: "Konfirmasi prosedur izin masuk tamu, paket/pengiriman, barang pindahan, dan kontraktor." },
    { title: "Training Regu Keamanan", description: "Latih komandan regu dan petugas pos untuk pencatatan digital menggunakan BMS Support." },
  ],
  relatedHeading: "Baca panduan gate pass dan pelajari modul operasional lainnya.",
  relatedLinks: [
    { href: "/berita/software-gate-pass-pengunjung-apartemen", label: "Software gate pass pengunjung & fit-out" },
    { href: "/aplikasi-manajemen-gedung", label: "Aplikasi manajemen gedung" },
    { href: "/aplikasi-housekeeping", label: "Aplikasi housekeeping gedung" },
    { href: "/aplikasi-engineering-gedung", label: "Aplikasi engineering gedung" },
    { href: "/artikel/apa-itu-facility-management-system", label: "Apa itu Facility Management System (FMS)?" },
  ],
  faqs: [
    {
      question: "Apakah aplikasi security gedung mencakup gate pass dan izin fit-out?",
      answer: "Ya. Alur pencatatan pengunjung, kontraktor fit-out, dan izin keluar-masuk barang dapat dikonfigurasi atau dikustomisasi mengikuti SOP keamanan gedung.",
    },
    {
      question: "Apakah laporan patroli security bisa dipantau oleh building manager secara langsung?",
      answer: "Bisa. Hasil patroli dan log insiden yang diinput petugas di BMS Support langsung masuk ke dashboard BMS Web Portal sesuai hak akses manajemen.",
    },
    {
      question: "Bagaimana jika ada temuan teknis saat patroli malam hari?",
      answer: "Petugas security dapat membuat laporan temuan beserta foto agar keesokan paginya atau saat shift jaga langsung ditindaklanjuti tim engineering.",
    },
  ],
  note: "Pencatatan data pengunjung dan foto insiden harus mengikuti kebijakan privasi serta prosedur keamanan resmi pengelola properti.",
  finalEyebrow: `${siteName} · SECURITY & AKSES`,
  finalTitle: "Tingkatkan ketertiban patroli dan akses gedung Anda.",
};

export const metadata: Metadata = {
  title: content.metaTitle,
  description: content.metaDescription,
  keywords: [
    "aplikasi security gedung",
    "software patroli security gedung",
    "aplikasi gate pass apartemen",
    "buku mutasi security digital",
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

export default function AplikasiSecurityGedungPage() {
  return <SeoLandingPage content={content} />;
}
