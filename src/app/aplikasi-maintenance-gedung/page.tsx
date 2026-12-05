import type { Metadata } from "next";
import { SeoLandingPage, type SeoLandingContent } from "@/components/seo-landing-page";
import { appImages } from "@/lib/media";
import { siteName, siteOrigin } from "@/lib/site";

const content: SeoLandingContent = {
  path: "/aplikasi-maintenance-gedung",
  title: "Aplikasi Maintenance Gedung",
  metaTitle: "Aplikasi Maintenance Gedung, Aset & Work Order",
  metaDescription:
    "Aplikasi maintenance gedung untuk jadwal preventive maintenance MEP, work order teknisi, checklist inspeksi lapangan, dan riwayat aset. Coba demo teknisi.",
  eyebrow: "APLIKASI MAINTENANCE GEDUNG",
  h1: "Aplikasi Maintenance Gedung untuk work order dan preventive maintenance aset.",
  lead: "Jaga keandalan lift, chiller, genset, pompa, hydrant, dan fasilitas gedung tanpa bergantung pada catatan kertas. Aplikasi maintenance gedung SistemGedung menghubungkan daftar aset, jadwal perawatan berkala, dan aplikasi lapangan BMS Support.",
  breadcrumbParent: { name: "Dukungan operasional", path: "/layanan/operasional" },
  breadcrumbLabel: "Aplikasi maintenance gedung",
  image: appImages.support,
  imageAlt: "Tampilan aplikasi maintenance gedung BMS Support untuk work order, checklist inspeksi, dan aset MEP",
  serviceType: "Aplikasi maintenance gedung, work order teknisi, dan preventive maintenance aset",
  audienceType: "Chief engineer, tim engineering, facility management, dan pengelola gedung",
  secondaryCta: { href: "/portal/teknisi", label: "Buka demo portal teknisi" },
  capabilitiesEyebrow: "MODUL ENGINEERING & ASET",
  capabilitiesTitle: "Kontrol penuh atas aset MEP dan pekerjaan teknisi lapangan.",
  capabilitiesIntro: "Satukan perawatan terjadwal (preventive) dan perbaikan insidental (corrective) dari keluhan tenant dalam satu alur.",
  capabilities: [
    { title: "Inventaris & Kartu Aset Gedung", description: "Catat lokasi aset, spesifikasi teknis, vendor, garansi, dan seluruh histori perbaikan di satu tempat." },
    { title: "Jadwal Preventive Maintenance", description: "Atur rutinitas inspeksi harian, mingguan, dan bulanan untuk chiller, genset, panel listrik, pompa, dan lift." },
    { title: "Work Order & Disposisi Teknisi", description: "Terbitkan work order dari jadwal PM maupun keluhan tenant, lengkapi prioritas, penanggung jawab, dan target waktu." },
    { title: "Checklist Lapangan BMS Support", description: "Teknisi mengisi checklist pemeriksaan, mencatat temuan, serta mengunggah foto hasil kerja dari ponsel atau tablet." },
    { title: "Material, Inventori & Vendor", description: "Catat suku cadang yang terpakai pada work order dan pantau pekerjaan yang ditangani oleh vendor eksternal." },
    { title: "Laporan Kepatuhan & Riwayat", description: "Tinjau rasio penyelesaian tepat waktu dan riwayat gangguan berulang sebagai dasar evaluasi perawatan gedung." },
  ],
  highlightsEyebrow: "PREVENTIVE & CORRECTIVE",
  highlightsTitle: "Menghubungkan keluhan penghuni dengan kesiapan aset gedung.",
  highlightsIntro: "Tim engineering tidak lagi kewalahan memilah permintaan via WhatsApp saat menangani inspeksi rutin.",
  highlights: [
    {
      tag: "ALUR LAPANGAN",
      title: "BMS Support untuk Tim Engineering, Housekeeping & Security",
      description: "Satu aplikasi mobile/tablet untuk mengeksekusi tugas di lantai dan ruang mesin.",
      points: [
        "Daftar tugas aktif terurut berdasarkan prioritas dan lokasi lantai/unit",
        "Checklist inspeksi spesifik sesuai jenis peralatan atau zona gedung",
        "Pembaruan status otomatis tersinkron ke portal admin dan portal tenant",
      ],
    },
    {
      tag: "PENGELOLAAN ASET",
      title: "Jejak Audit & Riwayat Servis Setiap Peralatan",
      description: "Memudahkan serah terima antar shift teknisi maupun audit manajemen dan P3SRS.",
      points: [
        "Riwayat pergantian komponen dan catatan temuan inspeksi terdahulu",
        "Identifikasi aset yang sering bermasalah untuk perencanaan peremajaan",
        "Dokumentasi vendor servis berkala dan jadwal kunjungan berikutnya",
      ],
    },
  ],
  stepsEyebrow: "MULAI RAPATKAN PEMELIHARAAN",
  stepsTitle: "Digitalisasi checklist dan work order dalam tiga langkah.",
  stepsIntro: "Anda dapat memulainya dari daftar aset kritis gedung sebelum memperluas ke seluruh zona.",
  steps: [
    { title: "Susun Master Aset", description: "Masukkan daftar peralatan utama, lokasi, dan kategori pekerjaan engineering gedung." },
    { title: "Aktifkan Jadwal PM & WO", description: "Konfigurasi checklist inspeksi berkala serta alur eskalasi dari tiket keluhan tenant." },
    { title: "Jalankan via BMS Support", description: "Bekali tim lapangan dengan aplikasi Android/web untuk pembaruan tugas langsung dari lokasi." },
  ],
  relatedHeading: "Baca panduan SOP maintenance dan lihat modul terkait.",
  relatedLinks: [
    { href: "/fitur/keluhan-penghuni-apartemen", label: "Sistem keluhan penghuni & ticketing" },
    { href: "/artikel/cara-mengelola-maintenance-gedung", label: "Cara mengelola maintenance gedung" },
    { href: "/artikel/sistem-pengelolaan-aset-gedung", label: "Sistem pengelolaan aset gedung" },
    { href: "/artikel/checklist-preventive-maintenance", label: "Checklist preventive maintenance gedung" },
    { href: "/artikel/facility-management-aset-dan-teknisi", label: "Peran aplikasi facility management" },
    { href: "/aplikasi-manajemen-gedung", label: "Aplikasi manajemen gedung" },
  ],
  faqs: [
    {
      question: "Apakah aplikasi maintenance gedung mendukung preventive dan corrective maintenance?",
      answer: "Ya. Preventive maintenance diatur melalui jadwal inspeksi dan checklist berkala, sedangkan corrective maintenance dipicu dari tiket keluhan penghuni atau temuan lapangan menjadi work order teknisi.",
    },
    {
      question: "Apakah teknisi dapat memperbarui pekerjaan langsung dari HP atau tablet?",
      answer: "Bisa. Tim lapangan menggunakan BMS Support untuk melihat work order, mengisi checklist, dan memperbarui status pekerjaan. Akses Android saat ini tersedia melalui Google Play closed testing.",
    },
    {
      question: "Bisakah modul maintenance dihubungkan dengan inventori sparepart dan vendor?",
      answer: "Ya. Dalam modul operasional SistemGedung tersedia pengelolaan aset, vendor, serta inventori dan pengadaan yang dapat dibahas ruang lingkupnya sesuai paket.",
    },
  ],
  note: "Checklist inspeksi harus disesuaikan dengan manual pabrikan peralatan dan standar keselamatan kerja yang berlaku di gedung Anda.",
  finalEyebrow: `${siteName} · ENGINEERING & ASET`,
  finalTitle: "Buat jadwal maintenance dan work order lebih mudah diaudit.",
};

export const metadata: Metadata = {
  title: content.metaTitle,
  description: content.metaDescription,
  keywords: [
    "aplikasi maintenance gedung",
    "software preventive maintenance gedung",
    "aplikasi work order teknisi gedung",
    "aplikasi facility management gedung",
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

export default function AplikasiMaintenanceGedungPage() {
  return <SeoLandingPage content={content} />;
}
