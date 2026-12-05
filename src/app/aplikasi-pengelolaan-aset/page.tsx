import type { Metadata } from "next";
import { SeoLandingPage, type SeoLandingContent } from "@/components/seo-landing-page";
import { appImages } from "@/lib/media";
import { siteName, siteOrigin } from "@/lib/site";

const content: SeoLandingContent = {
  path: "/aplikasi-pengelolaan-aset",
  title: "Aplikasi Pengelolaan Aset Gedung",
  metaTitle: "Aplikasi Pengelolaan Aset Gedung, Riwayat Servis & Vendor",
  metaDescription:
    "Aplikasi pengelolaan aset gedung untuk inventarisasi peralatan MEP, kartu riwayat perawatan, jadwal garansi, sparepart, dan manajemen vendor dalam satu sistem.",
  eyebrow: "MODUL PENGELOLAAN ASET",
  h1: "Aplikasi Pengelolaan Aset Gedung dengan riwayat perawatan yang mudah diaudit.",
  lead: "Ketahui kondisi, lokasi, dan histori perbaikan setiap mesin maupun fasilitas gedung dalam hitungan detik. Aplikasi pengelolaan aset SistemGedung menghubungkan master aset MEP dengan jadwal preventive maintenance, work order teknisi, inventori suku cadang, serta kontrak vendor.",
  breadcrumbParent: { name: "Aplikasi maintenance gedung", path: "/aplikasi-maintenance-gedung" },
  breadcrumbLabel: "Aplikasi pengelolaan aset",
  image: appImages.webPortal,
  imageAlt: "Tampilan aplikasi pengelolaan aset gedung SistemGedung untuk master aset MEP, jadwal servis, dan vendor",
  serviceType: "Aplikasi pengelolaan aset fasilitas dan peralatan MEP gedung",
  audienceType: "Facility manager, chief engineer, tim pengadaan, dan building manager",
  secondaryCta: { href: "/aplikasi-maintenance-gedung", label: "Lihat modul maintenance gedung" },
  capabilitiesEyebrow: "SIKLUS HIDUP ASET",
  capabilitiesTitle: "Satu sumber data aset untuk engineering, finance, dan audit.",
  capabilitiesIntro: "Mengakhiri daftar aset Excel yang usang dengan kartu aset digital yang terus terbarui lewat work order lapangan.",
  capabilities: [
    { title: "Master & Kode Aset Terstruktur", description: "Klasifikasikan aset elektrikal, HVAC, plumbing, lift, proteksi kebakaran, serta lokasi lantai/ruang mesin." },
    { title: "Kartu Riwayat Servis & Perbaikan", description: "Setiap inspeksi PM dan work order perbaikan otomatis tercatat dalam lini masa riwayat aset tersebut." },
    { title: "Manajemen Vendor & Garansi", description: "Simpan data kontraktor servis, periode garansi perangkat, serta jadwal kunjungan perawatan pihak ketiga." },
    { title: "Keterkaitan Inventori & Sparepart", description: "Lacak suku cadang dan material yang digunakan pada setiap pemeliharaan aset gedung." },
    { title: "Pengajuan Pengadaan & Penggantian", description: "Bantu manajemen menilai kapan aset lebih ekonomis diperbaiki atau diremajakan berdasarkan frekuensi rusak." },
    { title: "Kesiapan Audit & Serah Terima", description: "Memudahkan pemeriksaan berkala oleh manajemen gedung, auditor internal, maupun pengurus P3SRS." },
  ],
  highlightsEyebrow: "INTEGRASI ASET & CMMS",
  highlightsTitle: "Aset tidak berdiri sendiri—ia terhubung langsung ke jadwal teknisi.",
  highlightsIntro: "Setiap perubahan kondisi peralatan di lapangan langsung memperbarui profil aset di BMS Web Portal.",
  highlights: [
    {
      tag: "DATA TEKNIS & LOKASI",
      title: "Informasi Lengkap Sebelum Teknisi Membuka Panel atau Mesin",
      description: "Mengurangi waktu diagnosa gangguan karena spesifikasi dan catatan terdahulu sudah tersedia.",
      points: [
        "Menyimpan merek, model, nomor seri, kapasitas, dan tahun instalasi",
        "Riwayat penggantian komponen dan catatan teknisi shift sebelumnya",
        "Pemisahan data aset antar gedung untuk portofolio multi-site",
      ],
    },
    {
      tag: "KEPUTUSAN ANGGARAN",
      title: "Dasar Objektif untuk Anggaran Perawatan Tahunan",
      description: "Pimpinan gedung mengambil keputusan belanja modal berdasarkan data historis nyata.",
      points: [
        "Identifikasi aset dengan tingkat kerusakan tertinggi dalam 6–12 bulan terakhir",
        "Rekap aktivitas vendor perawatan beserta riwayat penyelesaian pekerjaan",
        "Pelaporan aset terintegrasi dengan modul operasional dan pengadaan",
      ],
    },
  ],
  stepsEyebrow: "MULAI DIGITALISASI ASET",
  stepsTitle: "Pindahkan daftar aset Excel Anda ke sistem terintegrasi.",
  stepsIntro: "Kami bantu pembersihan dan impor daftar aset awal agar siap ditautkan ke jadwal preventive maintenance.",
  steps: [
    { title: "Audit Daftar Aset Awal", description: "Kumpulkan file inventaris aset gedung yang ada lalu standarkan kode dan lokasinya." },
    { title: "Impor & Hubungkan Vendor", description: "Masukkan data aset ke BMS Web Portal bersama data vendor dan jadwal servis berkala." },
    { title: "Tautkan ke Work Order", description: "Mulai catat seluruh inspeksi dan perbaikan tim engineering berdasarkan kode aset." },
  ],
  relatedHeading: "Pelajari modul engineering, CMMS, dan artikel manajemen aset.",
  relatedLinks: [
    { href: "/aplikasi-maintenance-gedung", label: "Aplikasi maintenance gedung" },
    { href: "/aplikasi-engineering-gedung", label: "Aplikasi engineering gedung" },
    { href: "/artikel/sistem-pengelolaan-aset-gedung", label: "Sistem pengelolaan aset gedung" },
    { href: "/artikel/cmms-untuk-maintenance-gedung", label: "CMMS untuk maintenance gedung" },
    { href: "/artikel/apa-itu-facility-management-system", label: "Apa itu Facility Management System (FMS)?" },
  ],
  faqs: [
    {
      question: "Apakah data aset yang sudah ada di Excel bisa diimpor ke SistemGedung?",
      answer: "Bisa. Tim kami membantu memetakan, membersihkan, dan memigrasikan master data aset dari Excel atau CSV ke dalam modul aset BMS Web Portal.",
    },
    {
      question: "Apakah modul aset terhubung dengan inventori suku cadang dan vendor?",
      answer: "Ya. Dalam modul operasional SistemGedung tersedia modul Aset & Vendor serta Inventori & Pengadaan yang saling terhubung dengan work order engineering.",
    },
    {
      question: "Jenis aset apa saja yang dapat dicatat?",
      answer: "Seluruh aset fisik gedung seperti chiller, AHU, lift, genset, panel listrik, pompa air, hydrant, peralatan kantor pengelola, hingga fasilitas umum apartemen.",
    },
  ],
  note: "Cakupan modul aset, inventori, dan pengadaan mengikuti paket aplikasi yang dipilih serta hasil pemetaan data awal.",
  finalEyebrow: `${siteName} · ASET & VENDOR`,
  finalTitle: "Bangun database aset gedung yang akurat dan siap diaudit.",
};

export const metadata: Metadata = {
  title: content.metaTitle,
  description: content.metaDescription,
  keywords: [
    "aplikasi pengelolaan aset gedung",
    "software manajemen aset gedung",
    "aplikasi inventaris aset mep",
    "sistem pengelolaan aset properti",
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

export default function AplikasiPengelolaanAsetPage() {
  return <SeoLandingPage content={content} />;
}
