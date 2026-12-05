import type { Metadata } from "next";
import { SeoLandingPage, type SeoLandingContent } from "@/components/seo-landing-page";
import { appImages } from "@/lib/media";
import { siteName, siteOrigin } from "@/lib/site";

const content: SeoLandingContent = {
  path: "/aplikasi-engineering-gedung",
  title: "Aplikasi Engineering Gedung",
  metaTitle: "Aplikasi Engineering Gedung: Work Order & Inspeksi MEP",
  metaDescription:
    "Aplikasi engineering gedung (BMS Support) untuk teknisi MEP: work order perbaikan, checklist inspeksi chiller, genset, lift, pompa, dan pencatatan ruang mesin.",
  eyebrow: "MODUL ENGINEERING GEDUNG",
  h1: "Aplikasi Engineering Gedung untuk work order teknisi dan inspeksi MEP.",
  lead: "Bekali chief engineer dan teknisi lapangan dengan aplikasi kerja digital BMS Support. Terima disposisi keluhan dari tenant relation, jalankan jadwal preventive maintenance di ruang mesin, catat hasil inspeksi, dan dokumentasikan penyelesaian pekerjaan tanpa kertas.",
  breadcrumbParent: { name: "Aplikasi maintenance gedung", path: "/aplikasi-maintenance-gedung" },
  breadcrumbLabel: "Aplikasi engineering gedung",
  image: appImages.support,
  imageAlt: "Tampilan aplikasi engineering gedung BMS Support untuk work order teknisi dan preventive maintenance MEP",
  serviceType: "Aplikasi engineering gedung untuk work order dan pemeliharaan sistem MEP",
  audienceType: "Chief engineer, supervisor engineering, dan teknisi gedung",
  secondaryCta: { href: "/portal/teknisi", label: "Buka demo portal teknisi" },
  capabilitiesEyebrow: "ALUR KERJA ENGINEERING",
  capabilitiesTitle: "Dari ruang mesin hingga unit penghuni dalam satu aplikasi teknisi.",
  capabilitiesIntro: "Memudahkan koordinasi antar shift pagi, sore, dan malam agar tidak ada tugas atau temuan mesin yang terlewat.",
  capabilities: [
    { title: "Antrean Work Order Terurut", description: "Teknisi melihat daftar tugas harian berdasarkan prioritas urgensi, kategori MEP, dan lokasi lantai/unit." },
    { title: "Checklist Inspeksi Ruang Mesin", description: "Catat parameter harian chiller, cooling tower, genset, panel LVMDP, booster pump, STP, dan lift." },
    { title: "Foto Temuan & Bukti Selesai", description: "Lampirkan dokumentasi kondisi sebelum dan sesudah perbaikan langsung dari tablet atau ponsel teknisi." },
    { title: "Konteks Aset & Riwayat Unit", description: "Lihat histori perbaikan sebelumnya pada aset atau unit yang sama sebelum memulai tindakan teknis." },
    { title: "Permintaan Material & Sparepart", description: "Catat kebutuhan suku cadang pada setiap work order sehingga terhubung dengan modul inventori gedung." },
    { title: "Eskalasi & Serah Terima Shift", description: "Tugas yang masih menunggu komponen atau vendor tetap terlihat jelas oleh chief engineer dan shift berikutnya." },
  ],
  highlightsEyebrow: "DISIPLIN LAPANGAN",
  highlightsTitle: "Menghubungkan tim engineering, admin, dan portal tenant secara real-time.",
  highlightsIntro: "Teknisi tidak perlu bolak-balik ke ruang admin atau mengirim foto acak ke grup chat.",
  highlights: [
    {
      tag: "APLIKASI BMS SUPPORT",
      title: "Dirancang untuk Kecepatan Kerja Teknisi di Lapangan",
      description: "Antarmuka ringan di perangkat mobile dan tablet untuk kondisi ruang mesin maupun unit.",
      points: [
        "Filter tugas berdasarkan status baru, dikerjakan, tertunda, atau selesai",
        "Checklist preventive maintenance terstruktur sesuai kategori peralatan",
        "Pembaruan progres langsung terbaca oleh building manager & tenant relation",
      ],
    },
    {
      tag: "KONTROL CHIEF ENGINEER",
      title: "Pengawasan Beban Kerja & Kepatuhan Jadwal PM",
      description: "Chief engineer mendapat gambaran jelas performa penyelesaian pekerjaan tiap periode.",
      points: [
        "Rekap work order selesai vs masih terbuka per kategori pekerjaan",
        "Identifikasi dini aset yang sering mengalami gangguan berulang",
        "Dokumentasi rapi untuk audit internal maupun rapat manajemen gedung",
      ],
    },
  ],
  stepsEyebrow: "MULAI PAKAI DI TIM ENGINEERING",
  stepsTitle: "Uji alur teknisi dan sinkronkan jadwal MEP gedung Anda.",
  stepsIntro: "Penerapan dapat dimulai dari daftar aset kritis dan kategori keluhan unit yang paling sering muncul.",
  steps: [
    { title: "Daftar Kategori & Aset", description: "Masukkan daftar sistem MEP utama dan kategori pekerjaan engineering gedung." },
    { title: "Susun Checklist Inspeksi", description: "Terapkan daftar periksa harian, mingguan, dan bulanan sesuai panduan teknis peralatan." },
    { title: "Aktifkan BMS Support", description: "Daftarkan akun teknisi dan jalankan training langsung di lokasi bersama tim engineering." },
  ],
  relatedHeading: "Pelajari modul CMMS, aset, dan panduan engineering gedung.",
  relatedLinks: [
    { href: "/aplikasi-maintenance-gedung", label: "Aplikasi maintenance gedung" },
    { href: "/aplikasi-pengelolaan-aset", label: "Aplikasi pengelolaan aset gedung" },
    { href: "/aplikasi-housekeeping", label: "Aplikasi housekeeping gedung" },
    { href: "/artikel/cmms-untuk-maintenance-gedung", label: "CMMS untuk maintenance gedung" },
    { href: "/artikel/checklist-preventive-maintenance", label: "Checklist preventive maintenance" },
    { href: "/portal/teknisi", label: "Demo interaktif portal teknisi" },
  ],
  faqs: [
    {
      question: "Apakah aplikasi engineering ini bisa dipakai di HP dan tablet Android?",
      answer: "Ya. BMS Support berjalan di Android (tersedia melalui Google Play closed testing dengan pendaftaran email tester) dan sinkron dengan BMS Web Portal.",
    },
    {
      question: "Bisakah keluhan penghuni langsung masuk ke antrean kerja tim engineering?",
      answer: "Bisa. Tiket keluhan dari BMS Tenant atau admin dapat langsung didisposisikan sebagai work order kepada teknisi yang bertugas.",
    },
    {
      question: "Apakah checklist inspeksi ruang mesin bisa disesuaikan dengan SOP gedung kami?",
      answer: "Ya. Daftar pemeriksaan per aset dan alur eskalasi dapat dikonfigurasi mengikuti SOP engineering gedung Anda.",
    },
  ],
  note: "Akses Android BMS Support saat ini menggunakan Google Play closed testing; silakan daftarkan email uji coba melalui halaman demo.",
  finalEyebrow: `${siteName} · BMS SUPPORT`,
  finalTitle: "Rapikan work order dan inspeksi tim engineering gedung Anda.",
};

export const metadata: Metadata = {
  title: content.metaTitle,
  description: content.metaDescription,
  keywords: [
    "aplikasi engineering gedung",
    "aplikasi teknisi gedung",
    "aplikasi work order engineering",
    "software mep gedung",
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

export default function AplikasiEngineeringGedungPage() {
  return <SeoLandingPage content={content} />;
}
