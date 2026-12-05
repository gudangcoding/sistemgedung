import type { Metadata } from "next";
import { SeoLandingPage, type SeoLandingContent } from "@/components/seo-landing-page";
import { serviceImages } from "@/lib/media";
import { siteName, siteOrigin } from "@/lib/site";

const content: SeoLandingContent = {
  path: "/jasa-pembuatan-aplikasi-gedung",
  title: "Jasa Pembuatan Aplikasi Gedung",
  metaTitle: "Jasa Pembuatan Aplikasi Gedung Custom & White-Label",
  metaDescription:
    "Jasa pembuatan aplikasi gedung custom dan white-label berbasis BMS yang sudah live. Lebih cepat dari bangun nol, siap integrasi ERP, POS, gate pass & API.",
  eyebrow: "JASA PEMBUATAN APLIKASI GEDUNG",
  h1: "Jasa Pembuatan Aplikasi Gedung custom & white-label tanpa menunggu dari nol.",
  lead: "Membangun aplikasi gedung dari nol sering memakan waktu berbulan-bulan dengan risiko revisi alur di tengah jalan. SistemGedung menawarkan pendekatan lebih cerdas: mulai dari platform building management yang sudah live, pasang brand white-label Anda, lalu kembangkan modul custom sesuai SOP perusahaan.",
  breadcrumbParent: { name: "Jasa aplikasi", path: "/layanan/software" },
  breadcrumbLabel: "Jasa pembuatan aplikasi gedung",
  image: serviceImages.software,
  imageAlt: "Jasa pembuatan aplikasi gedung custom dan white-label SistemGedung dengan modul web dan mobile",
  serviceType: "Jasa pembuatan dan kustomisasi aplikasi manajemen gedung dan apartemen",
  audienceType: "Developer properti, pengelola gedung, konsultan BMS, dan perusahaan enterprise",
  secondaryCta: { href: "/demo?paket=custom", label: "Konsultasikan modul custom" },
  capabilitiesEyebrow: "OPSI PENGEMBANGAN",
  capabilitiesTitle: "Sesuaikan aplikasi dengan SOP unik properti atau perusahaan Anda.",
  capabilitiesIntro: "Gabungkan fondasi modul inti yang sudah teruji dengan fitur spesifik yang benar-benar membedakan layanan Anda.",
  capabilities: [
    { title: "White-Label & Rebranding Penuh", description: "Pasang logo, palet warna, nama aplikasi, serta domain web perusahaan Anda sendiri." },
    { title: "Pengembangan Modul Custom", description: "Tambahkan modul POS tenant komersial, inventory khusus, absensi staf, booking fasilitas, atau fit-out." },
    { title: "Integrasi ERP & Akuntansi", description: "Hubungkan data transaksi billing dan pengadaan ke sistem ERP atau software keuangan perusahaan melalui API." },
    { title: "Integrasi Gate Pass & Visitor", description: "Sesuaikan alur pendaftaran tamu, kontraktor fit-out, dan otorisasi akses dengan prosedur keamanan gedung." },
    { title: "WhatsApp & Payment Gateway", description: "Automasi notifikasi tiket, pengingat tagihan IPL, dan rekonsiliasi pembayaran QRIS atau Virtual Account." },
    { title: "Migrasi, Training & Teknisi Onsite", description: "Paket pendampingan menyeluruh mulai dari pemindahan data Excel hingga pelatihan pengguna di lokasi." },
  ],
  highlightsEyebrow: "KENAPA MULAI DARI INTI YANG LIVE",
  highlightsTitle: "Memangkas waktu development sekaligus menekan risiko gagal implementasi.",
  highlightsIntro: "Anda bisa menguji 80% alur standar building management sejak hari pertama, lalu memfokuskan anggaran pada 20% kebutuhan khusus.",
  highlights: [
    {
      tag: "EFISIENSI PROYEK",
      title: "Dibandingkan dengan Membangun dari Nol (Scratch)",
      description: "Modul umum tidak perlu dirancang ulang dari awal.",
      points: [
        "Tenancy, billing, work order, aset, dan portal user sudah tersedia untuk diuji",
        "Tim gedung dapat memberi masukan berdasarkan demo nyata, bukan sekadar mockup",
        "Go-live bertahap: modul inti jalan lebih dulu sambil modul custom dikerjakan",
      ],
    },
    {
      tag: "UNTUK KONSULTAN & DEVELOPER",
      title: "Bangun Aset Digital Brand Perusahaan Anda",
      description: "Cocok bagi konsultan pengelola gedung atau grup properti dengan banyak proyek.",
      points: [
        "Arsitektur multi-site dengan isolasi data per gedung klien",
        "Identitas aplikasi mencerminkan profesionalisme perusahaan pengelola",
        "Dukungan lanjutan dari tim teknis untuk pemeliharaan dan pengembangan baru",
      ],
    },
  ],
  stepsEyebrow: "TAHAP KOLABORASI",
  stepsTitle: "Proses jelas dari survei kebutuhan hingga go-live.",
  stepsIntro: "Setiap pekerjaan kustomisasi memiliki ruang lingkup, jadwal, dan estimasi yang disepakati di awal.",
  steps: [
    { title: "Demo & Survei Kebutuhan", description: "Uji aplikasi live bersama tim kami lalu catat gap proses yang perlu dikustomisasi." },
    { title: "Blueprint & Estimasi", description: "Kami susun spesifikasi modul tambahan, integrasi API, opsi white-label, dan jadwal pengerjaan." },
    { title: "Build, Uji & Go-Live", description: "Pengembangan bertahap, migrasi data, UAT bersama pengguna, training, dan pendampingan go-live." },
  ],
  relatedHeading: "Pelajari layanan software, panduan vendor, dan estimasi biaya.",
  relatedLinks: [
    { href: "/layanan/software", label: "Jasa aplikasi web & mobile gedung" },
    { href: "/software-building-management", label: "Arsitektur software building management" },
    { href: "/harga", label: "Paket aplikasi, VPS & teknisi" },
    { href: "/artikel/jasa-pembuatan-aplikasi-building-management", label: "Panduan memilih vendor aplikasi gedung" },
    { href: "/artikel/biaya-aplikasi-manajemen-gedung", label: "Komponen biaya aplikasi manajemen gedung" },
    { href: "/berita/aplikasi-manajemen-apartemen-custom", label: "Kebutuhan aplikasi apartemen custom" },
  ],
  faqs: [
    {
      question: "Apakah SistemGedung menerima pembuatan aplikasi gedung custom sepenuhnya?",
      answer: "Kami memulai dari fondasi aplikasi building management SistemGedung yang sudah live, lalu melakukan rebranding white-label dan mengembangkan modul atau integrasi custom sesuai proses bisnis Anda agar lebih cepat dan terukur.",
    },
    {
      question: "Berapa lama waktu pengerjaan hingga aplikasi bisa dipakai?",
      answer: "Untuk setup standar dan white-label dasar dari aplikasi yang sudah live dapat berjalan dalam hitungan hari setelah data siap. Untuk modul custom atau integrasi API khusus, durasi ditentukan berdasarkan kompleksitas ruang lingkup.",
    },
    {
      question: "Apakah modul custom seperti POS, inventory, atau absensi bisa ditambahkan?",
      answer: "Bisa. Anda dapat mendiskusikan kebutuhan modul tambahan seperti POS, inventory lanjutan, absensi staf, integrasi ERP, atau gate pass pengunjung melalui formulir konsultasi custom.",
    },
  ],
  note: "Ruang lingkup kustomisasi, hak akses, jadwal pengerjaan, dan estimasi biaya ditetapkan secara tertulis setelah sesi asesmen kebutuhan.",
  finalEyebrow: `${siteName} · CUSTOM & WHITE-LABEL`,
  finalTitle: "Diskusikan kebutuhan custom dan white-label gedung Anda.",
};

export const metadata: Metadata = {
  title: content.metaTitle,
  description: content.metaDescription,
  keywords: [
    "jasa pembuatan aplikasi gedung",
    "jasa pembuatan aplikasi building management",
    "jasa pembuatan aplikasi apartemen custom",
    "vendor software manajemen gedung",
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

export default function JasaPembuatanAplikasiGedungPage() {
  return <SeoLandingPage content={content} />;
}
