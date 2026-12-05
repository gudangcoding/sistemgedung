import type { Metadata } from "next";
import { SeoLandingPage, type SeoLandingContent } from "@/components/seo-landing-page";
import { serviceImages } from "@/lib/media";
import { siteName, siteOrigin } from "@/lib/site";

const content: SeoLandingContent = {
  path: "/aplikasi-housekeeping",
  title: "Aplikasi Housekeeping Gedung",
  metaTitle: "Aplikasi Housekeeping Gedung: Checklist & Inspeksi Area",
  metaDescription:
    "Aplikasi housekeeping gedung untuk jadwal kebersihan per zona, checklist area publik, bukti foto lapangan, dan eskalasi temuan kerusakan ke engineering.",
  eyebrow: "MODUL HOUSEKEEPING GEDUNG",
  h1: "Aplikasi Housekeeping Gedung untuk kontrol kebersihan dan inspeksi area publik.",
  lead: "Standar kebersihan lobi, koridor, lift, toilet, basement, dan area fasilitas menentukan kesan pertama penghuni maupun tamu gedung. Aplikasi housekeeping SistemGedung membantu pengawas dan petugas lapangan mencatat pekerjaan per zona secara konsisten.",
  breadcrumbParent: { name: "Aplikasi manajemen gedung", path: "/aplikasi-manajemen-gedung" },
  breadcrumbLabel: "Aplikasi housekeeping",
  image: serviceImages.operasional,
  imageAlt: "Tampilan aplikasi housekeeping gedung BMS Support untuk checklist kebersihan dan inspeksi zona",
  serviceType: "Aplikasi housekeeping untuk manajemen kebersihan apartemen dan gedung perkantoran",
  audienceType: "Supervisor housekeeping, facility management, dan building manager",
  secondaryCta: { href: "/aplikasi-manajemen-gedung", label: "Lihat koordinasi lintas divisi" },
  capabilitiesEyebrow: "KONTROL KEBERSIHAN",
  capabilitiesTitle: "Memastikan seluruh zona gedung terawat sesuai jadwal shift.",
  capabilitiesIntro: "Menggantikan lembar checklist kertas yang sering rusak atau sulit direkap oleh supervisor facility management.",
  capabilities: [
    { title: "Jadwal Pembersihan per Zona", description: "Tetapkan rute dan frekuensi pembersihan untuk lobi, koridor tiap lantai, toilet, lift, serta area parkir." },
    { title: "Checklist Inspeksi Digital", description: "Petugas mengisi poin pemeriksaan kebersihan dan kelengkapan perlengkapan langsung dari perangkat lapangan." },
    { title: "Bukti Foto Kondisi Area", description: "Dokumentasikan kondisi area setelah pembersihan atau saat ditemukan kotoran berat dan kerusakan fasilitas." },
    { title: "Eskalasi Temuan ke Engineering", description: "Jika petugas housekeeping menemukan lampu mati atau keran bocor, temuan dapat diteruskan menjadi tiket perbaikan." },
    { title: "Monitoring Vendor Cleaning", description: "Memudahkan pengelola memantau kepatuhan SLA vendor outsourcing kebersihan di seluruh area gedung." },
    { title: "Rekap Kinerja Shift & Area", description: "Building manager meninjau persentase penyelesaian checklist per hari, per zona, maupun per shift." },
  ],
  highlightsEyebrow: "KOORDINASI FACILITY MANAGEMENT",
  highlightsTitle: "Housekeeping, engineering, dan security dalam satu sistem yang sama.",
  highlightsIntro: "Semua tim operasional lapangan memakai ekosistem BMS Support sehingga laporan kondisi gedung tidak terputus.",
  highlights: [
    {
      tag: "PENGAWASAN AREA PUBLIK",
      title: "Standar Mutu Kebersihan Terukur Setiap Hari",
      description: "Membantu supervisor housekeeping mengontrol konsistensi kerja tim di banyak lantai.",
      points: [
        "Daftar area yang belum dicek terlihat jelas sebelum pergantian shift",
        "Riwayat pembersihan berkala seperti poles marmer atau pembersihan kaca terekam rapi",
        "Mendukung evaluasi vendor kebersihan berbasis catatan lapangan aktual",
      ],
    },
    {
      tag: "TINDAK LANJUT CEPAT",
      title: "Temuan Kerusakan Tidak Berhenti di Petugas Kebersihan",
      description: "Masalah fisik yang terlihat lebih dulu oleh tim cleaning langsung ditangani tim teknik.",
      points: [
        "Pelaporan cepat disertai lokasi zona dan foto temuan",
        "Terhubung dengan antrean kerja tim engineering di BMS Support",
        "Mengurangi keluhan penghuni karena fasilitas umum bermasalah segera ditindaklanjuti",
      ],
    },
  ],
  stepsEyebrow: "PENERAPAN MODUL HOUSEKEEPING",
  stepsTitle: "Digitalisasi checklist kebersihan dalam tiga tahap.",
  stepsIntro: "Pemetaan zona gedung dapat diselesaikan singkat bersama supervisor housekeeping dan facility management.",
  steps: [
    { title: "Petakan Zona & Lantai", description: "Susun daftar area publik, ruang fasilitas, serta frekuensi pembersihan harian/mingguan." },
    { title: "Buat Poin Checklist", description: "Tentukan butir pemeriksaan dan standar dokumentasi foto untuk tiap jenis area." },
    { title: "Jalankan & Evaluasi", description: "Bekali koordinator lapangan dengan BMS Support dan pantau rekap kepatuhan di web portal." },
  ],
  relatedHeading: "Pelajari modul operasional dan artikel facility management terkait.",
  relatedLinks: [
    { href: "/aplikasi-manajemen-gedung", label: "Aplikasi manajemen gedung" },
    { href: "/aplikasi-security-gedung", label: "Aplikasi security gedung" },
    { href: "/aplikasi-engineering-gedung", label: "Aplikasi engineering gedung" },
    { href: "/artikel/apa-itu-facility-management-system", label: "Apa itu Facility Management System (FMS)?" },
    { href: "/layanan/operasional", label: "Dukungan operasional gedung" },
  ],
  faqs: [
    {
      question: "Apakah modul housekeeping cocok untuk gedung yang memakai vendor cleaning outsourcing?",
      answer: "Sangat cocok. Pengelola gedung dapat mewajibkan koordinator atau petugas vendor mengisi checklist di sistem sebagai bukti pemenuhan jadwal kebersihan harian dan berkala.",
    },
    {
      question: "Apakah petugas housekeeping memakai aplikasi terpisah dari teknisi?",
      answer: "Tidak perlu. Housekeeping, engineering, dan security menggunakan aplikasi BMS Support dengan menu dan hak akses sesuai perannya masing-masing.",
    },
    {
      question: "Bisakah modul ini dipakai untuk banyak gedung sekaligus?",
      answer: "Ya. Struktur zona dan laporan housekeeping mendukung pengelolaan multi-site dengan pemisahan data per gedung.",
    },
  ],
  note: "Struktur zona, checklist kebersihan, dan hak akses supervisor disesuaikan dengan SOP facility management gedung Anda.",
  finalEyebrow: `${siteName} · HOUSEKEEPING & FMS`,
  finalTitle: "Tingkatkan konsistensi kebersihan dan inspeksi area gedung Anda.",
};

export const metadata: Metadata = {
  title: content.metaTitle,
  description: content.metaDescription,
  keywords: [
    "aplikasi housekeeping gedung",
    "software housekeeping apartemen",
    "checklist kebersihan gedung digital",
    "aplikasi facility management",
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

export default function AplikasiHousekeepingPage() {
  return <SeoLandingPage content={content} />;
}
