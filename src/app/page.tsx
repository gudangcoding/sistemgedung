import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { AppShowcase } from "@/components/app-showcase";
import { DemoForm } from "@/components/demo-form";
import { Eyebrow } from "@/components/eyebrow";
import berita from "@/content/berita.json";
import { bundlePlans } from "@/content/pricing";
import { beritaImage, appImages } from "@/lib/media";
import { demoAppUrl, faqJsonLd, serializeJsonLd, siteDescription, siteName, siteOrigin, siteTitle, webPageJsonLd } from "@/lib/site";

const heroImageAlt = "BMS Tenant — Solusi Manajemen Hunian dan Apartemen Modern SistemGedung untuk tagihan IPL, pembayaran, deposit, dan layanan penghuni";

export const metadata: Metadata = {
  title: { absolute: siteTitle },
  description: siteDescription,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "id_ID",
    siteName,
    title: siteTitle,
    description: siteDescription,
    url: "/",
    images: [{ url: appImages.tenant, width: 1600, height: 893, alt: heroImageAlt }],
  },
  twitter: {
    card: "summary_large_image",
    title: siteTitle,
    description: siteDescription,
    images: [{ url: appImages.tenant, alt: heroImageAlt }],
  },
  other: {
    thumbnail: `${siteOrigin}${appImages.tenant}`,
  },
};

const capabilities = [
  { n: "01", title: "Keluhan & work order", text: "Catat keluhan tenant, tentukan prioritas, tugaskan teknisi, dan pantau progres hingga selesai.", href: "/fitur/keluhan-penghuni-apartemen" },
  { n: "02", title: "Aset & maintenance gedung", text: "Susun inventaris aset MEP, jadwal preventive maintenance, dan riwayat servis dalam satu alur.", href: "/aplikasi-maintenance-gedung" },
  { n: "03", title: "Billing IPL & portal tenant", text: "Hubungkan data unit, meter air/listrik, tagihan IPL, dan portal penghuni secara transparan.", href: "/sistem-billing-apartemen" },
];

const proofStats = [
  { value: "3 App", label: "Web, Support & Tenant", detail: "Ekosistem live untuk pengelola, tim lapangan, dan penghuni." },
  { value: "12+", label: "Modul operasional inti", detail: "Tenancy, billing, akuntansi, engineering, aset, security, HRIS." },
  { value: "Multi-Site", label: "Isolasi data per gedung", detail: "Satu sistem untuk apartemen, perkantoran, dan konsultan properti." },
  { value: "100%", label: "White-label & custom", detail: "Logo, warna, nama, domain sendiri, plus pengembangan modul khusus." },
];

const connectedFlow = [
  {
    step: "01",
    title: "Unit & Tenancy",
    desc: "Data tower, lantai, unit, pemilik, penyewa, masa kontrak, dan deposit tersimpan rapi sebagai sumber utama operasional.",
    href: "/aplikasi-pengelolaan-apartemen",
    linkLabel: "Pengelolaan apartemen",
  },
  {
    step: "02",
    title: "Meter & Billing IPL",
    desc: "Angka meter air dan listrik terhubung ke siklus penagihan IPL otomatis, lengkap dengan komponen iuran dan jatuh tempo.",
    href: "/sistem-billing-apartemen",
    linkLabel: "Sistem billing apartemen",
  },
  {
    step: "03",
    title: "Pembayaran & Akuntansi",
    desc: "Pembayaran melalui QRIS, Virtual Account, atau transfer tercatat ke invoice, piutang unit, jurnal akuntansi, dan pajak.",
    href: "/fitur/tagihan-ipl-apartemen",
    linkLabel: "Alur tagihan IPL",
  },
  {
    step: "04",
    title: "Portal Tenant & Keluhan",
    desc: "Penghuni cek tagihan, baca pengumuman, ajukan izin, dan kirim keluhan dengan foto langsung dari aplikasi portal tenant.",
    href: "/aplikasi-portal-tenant",
    linkLabel: "Aplikasi portal tenant",
  },
  {
    step: "05",
    title: "Work Order & Maintenance",
    desc: "Keluhan atau jadwal preventive maintenance diteruskan menjadi work order ke tim engineering di aplikasi BMS Support.",
    href: "/aplikasi-maintenance-gedung",
    linkLabel: "Aplikasi maintenance gedung",
  },
];

const featuredServices = [
  {
    icon: "↗",
    title: "Software Manajemen Gedung Terintegrasi",
    text: "Kelola tenant, unit, tagihan IPL, keluhan, aset, dan work order dalam satu dashboard operasional yang saling terhubung.",
    points: ["Data penghuni & unit multi-site", "Billing IPL & utilitas otomatis", "Work order & laporan operasional"],
    href: "/aplikasi-building-management",
    cta: "Pelajari aplikasi BMS",
  },
  {
    icon: "◎",
    title: "Digitalisasi Pengelolaan Tenant & Portal",
    text: "Beri penghuni apartemen dan penyewa kantor ruang mandiri untuk tagihan, keluhan, status tiket, dan pengumuman gedung.",
    points: ["Cek & bayar tagihan IPL", "Tiket keluhan & riwayat status", "Pengumuman & layanan gedung"],
    href: "/aplikasi-portal-tenant",
    cta: "Lihat portal tenant",
  },
  {
    icon: "⌘",
    title: "Aplikasi Engineering & Facility Management",
    text: "Satu ruang kerja untuk admin dan teknisi memantau tiket, checklist preventive maintenance, aset MEP, dan pekerjaan lapangan.",
    points: ["Tiket & prioritas SLA", "Jadwal preventive maintenance", "Kartu riwayat aset & vendor"],
    href: "/aplikasi-maintenance-gedung",
    cta: "Lihat aplikasi maintenance",
  },
  {
    icon: "◇",
    title: "Jasa Pembuatan Aplikasi Gedung Custom",
    text: "Butuh alur khusus di luar standar? Kembangkan modul POS, inventory, ERP bridge, gate pass, atau integrasi API sesuai proses Anda.",
    points: ["Mulai dari sistem yang live", "Integrasi WhatsApp, QRIS & API", "Pengembangan bertahap & terukur"],
    href: "/jasa-pembuatan-aplikasi-gedung",
    cta: "Lihat layanan custom",
  },
  {
    icon: "✳",
    title: "White-Label & Rebrand Perusahaan",
    text: "Hadirkan aplikasi building management dengan logo, warna, nama brand, domain web, dan identitas perusahaan Anda sendiri.",
    points: ["Identitas brand & domain sendiri", "Multi-gedung untuk konsultan", "Siap tayang dalam hitungan hari"],
    href: "/software-building-management",
    cta: "Pelajari arsitektur & white-label",
  },
  {
    icon: "＋",
    title: "Support & Kunjungan Teknisi Onsite",
    text: "Bantuan remote harian serta kunjungan onsite untuk migrasi data, instalasi, training pengguna, dan troubleshooting.",
    points: ["Kunjungan 4 jam per sesi", "Paket fleksibel s/d 20x/bulan", "Bantuan migrasi Excel & sistem lama"],
    href: "/harga#support",
    cta: "Lihat paket support",
  },
];

const positioningComparison = [
  {
    aspect: "Waktu Mulai Operasional",
    manual: "Spreadsheet & grup chat cepat berantakan saat unit bertambah.",
    saas: "Terikat fitur bawaan vendor; sulit menyesuaikan SOP unik gedung.",
    sistemgedung: "Sudah live & siap demo hari ini; go-live dalam hitungan hari.",
  },
  {
    aspect: "Identitas Brand & Domain",
    manual: "Tidak ada portal resmi untuk penghuni maupun tenant korporat.",
    saas: "Memakai nama & domain vendor SaaS; minim opsi rebranding.",
    sistemgedung: "100% white-label dengan logo, warna, nama aplikasi & domain sendiri.",
  },
  {
    aspect: "Fleksibilitas Modul & Integrasi",
    manual: "Input ulang manual antar tagihan, meter air/listrik, dan teknisi.",
    saas: "Permintaan custom modul atau integrasi ERP sering ditolak atau mahal.",
    sistemgedung: "Bisa custom modul (POS, inventory, ERP, absensi) & integrasi API.",
  },
  {
    aspect: "Pendampingan & Migrasi Data",
    manual: "Semua dikerjakan manual tanpa panduan terstruktur.",
    saas: "Umumnya self-service atau onboarding daring terbatas.",
    sistemgedung: "Migrasi Excel/CSV dibantu, training tim & teknisi bisa onsite.",
  },
];

const reportSamples = [
  {
    tag: "BILLING & FINANCE",
    title: "Rekap Tagihan IPL & Aging Piutang",
    summary: "Memantau total tagihan terbit, status lunas QRIS/VA, serta daftar unit menunggak per tower atau periode.",
    columns: ["Periode", "Unit Terbit", "Terbayar", "Outstanding"],
    rows: [
      ["IPL & Air Nov", "420 unit", "386 unit (91,9%)", "34 unit"],
      ["Listrik & Sinking", "420 unit", "398 unit (94,8%)", "22 unit"],
    ],
  },
  {
    tag: "ENGINEERING & CMMS",
    title: "Kepatuhan Preventive Maintenance & WO",
    summary: "Mengukur work order selesai, aset MEP yang sudah diinspeksi sesuai jadwal, dan temuan lapangan teknisi.",
    columns: ["Kategori", "Jadwal / Masuk", "Selesai", "Status"],
    rows: [
      ["PM Chiller, Lift & Genset", "48 item", "46 item", "95,8% on-time"],
      ["Work Order Komplain Unit", "64 tiket", "59 tiket", "5 proses"],
    ],
  },
  {
    tag: "HOUSEKEEPING & SECURITY",
    title: "Checklist Zona Kebersihan & Patroli",
    summary: "Memastikan inspeksi area publik oleh housekeeping serta patroli titik rawan oleh security berjalan tiap shift.",
    columns: ["Divisi Lapangan", "Target Harian", "Tercatat", "Temuan Eskalasi"],
    rows: [
      ["Housekeeping (18 Zona)", "54 checklist", "52 checklist", "2 lampu padam"],
      ["Security (12 Titik)", "36 patroli", "36 patroli", "1 pintu darurat"],
    ],
  },
  {
    tag: "MULTI-SITE KONSULTAN",
    title: "Ringkasan Konsolidasi Portofolio Gedung",
    summary: "Tampilan ringkas bagi building manager dan konsultan properti untuk memantau beberapa site dalam satu akun.",
    columns: ["Site Gedung", "Unit / Tenant", "Tiket Aktif", "Kepatuhan PM"],
    rows: [
      ["Tower Hunian A & B", "600 unit", "14 tiket", "96,2%"],
      ["Office Tower CBD", "48 tenant", "6 tiket", "98,0%"],
    ],
  },
];

const solutionDirectory = [
  { title: "Aplikasi Building Management", desc: "Ikhtisar ekosistem BMS Web, Support & Tenant.", href: "/aplikasi-building-management" },
  { title: "Aplikasi Manajemen Gedung", desc: "Koordinasi admin, engineering, housekeeping & security.", href: "/aplikasi-manajemen-gedung" },
  { title: "Software Building Management", desc: "Arsitektur Next.js, PostgreSQL/MySQL, API & white-label.", href: "/software-building-management" },
  { title: "Aplikasi Pengelolaan Apartemen", desc: "Operasional unit, penghuni, P3SRS & layanan apartemen.", href: "/aplikasi-pengelolaan-apartemen" },
  { title: "Software Billing Apartemen", desc: "Otomasi invoice IPL, meter, QRIS/VA & jurnal akuntansi.", href: "/software-billing-apartemen" },
  { title: "Aplikasi Engineering Gedung", desc: "Work order teknisi, logsheet ruang mesin & inspeksi MEP.", href: "/aplikasi-engineering-gedung" },
  { title: "Aplikasi Housekeeping", desc: "Jadwal kebersihan per zona, checklist & eskalasi temuan.", href: "/aplikasi-housekeeping" },
  { title: "Aplikasi Security Gedung", desc: "Patroli pos keamanan, log insiden & gate pass pengunjung.", href: "/aplikasi-security-gedung" },
  { title: "Aplikasi Pengelolaan Aset", desc: "Master aset MEP, kartu riwayat servis, garansi & vendor.", href: "/aplikasi-pengelolaan-aset" },
  { title: "Aplikasi Tenant Apartemen", desc: "Tagihan IPL, bayar online, komplain & berita penghuni.", href: "/aplikasi-tenant-apartemen" },
  { title: "Aplikasi Maintenance Gedung", desc: "CMMS, preventive maintenance & perbaikan fasilitas.", href: "/aplikasi-maintenance-gedung" },
  { title: "Jasa Pembuatan Aplikasi Gedung", desc: "Pengembangan modul custom & rebranding white-label.", href: "/jasa-pembuatan-aplikasi-gedung" },
];

const pillarGuides = [
  { title: "Apa itu Building Management System (BMS)?", desc: "Pengertian, modul inti, dan cara kerja BMS modern.", href: "/artikel/apa-itu-building-management-system" },
  { title: "Facility Management System (FMS)", desc: "Menyatukan aset, engineering, housekeeping, security & vendor.", href: "/artikel/apa-itu-facility-management-system" },
  { title: "Property Management System (PMS)", desc: "Fokus unit, kontrak sewa, billing IPL, dan tenant relations.", href: "/artikel/apa-itu-property-management-system" },
  { title: "CMMS untuk Maintenance Gedung", desc: "Work order teknisi, aset MEP, dan preventive maintenance.", href: "/artikel/cmms-untuk-maintenance-gedung" },
  { title: "Cara Mengelola Tagihan IPL Apartemen", desc: "Langkah dari data unit dan meter hingga rekonsiliasi.", href: "/artikel/cara-mengelola-tagihan-ipl-apartemen" },
  { title: "Perbedaan BMS dan Property Management System", desc: "Kapan gedung butuh BMS, PMS, atau keduanya terintegrasi.", href: "/artikel/perbedaan-bms-dan-property-management-system" },
  { title: "Cara Mengelola Maintenance Gedung", desc: "Menyusun preventive maintenance, aset, dan work order.", href: "/artikel/cara-mengelola-maintenance-gedung" },
  { title: "Sistem Pengelolaan Aset Gedung", desc: "Inventarisasi aset MEP, kode aset, dan riwayat servis.", href: "/artikel/sistem-pengelolaan-aset-gedung" },
  { title: "Manfaat Aplikasi Tenant Portal", desc: "Mengurangi beban chat admin dan meningkatkan transparansi.", href: "/artikel/manfaat-aplikasi-tenant-portal" },
];

const goLiveSteps = [
  { n: "01", title: "Demo & Survei Gratis", text: "Coba 3 aplikasi live + kami petakan kebutuhan: jumlah unit, gedung, peran user, dan alur kerja Anda." },
  { n: "02", title: "Setup & White-Label", text: "Aplikasi disiapkan + dipasang identitas brand Anda: logo, warna, nama aplikasi, dan domain sendiri." },
  { n: "03", title: "Migrasi Data Operasional", text: "Data lama (Excel / CSV / sistem lama) kami pindahkan: penghuni, unit, tarif IPL, dan histori transaksi." },
  { n: "04", title: "Training Pengguna Aplikasi", text: "Building manager, tenant relation, finance, engineering, security, housekeeping, dan facility management dilatih sampai siap pakai." },
  { n: "05", title: "Go-Live Didampingi", text: "Peluncuran didampingi tim teknis agar operasional hari pertama berjalan tertib dan terukur." },
  { n: "06", title: "Support & Pengembangan", text: "Bantuan remote harian + kunjungan teknisi terjadwal hingga 20x/bulan, serta opsi custom modul lanjutan." },
];

const techGroups = [
  { title: "Aplikasi Web", items: ["Next.js & React", "TypeScript", "Responsif & PWA-ready", "Multi-role UI"] },
  { title: "Backend & Data", items: ["REST API & webhook", "PostgreSQL / MySQL", "Backup & monitoring", "Kontrol akses per site & peran"] },
  { title: "Integrasi", items: ["WhatsApp gateway", "QRIS & Virtual Account", "Payment & maps API", "Notifikasi realtime"] },
  { title: "Infrastruktur", items: ["Cloud hosting / VPS", "SSL & domain sendiri", "Deploy terkelola", "Update & pemeliharaan berkala"] },
];

const bundleHighlights = [
  {
    title: "Aplikasi Mobile & Pembayaran",
    items: [
      "Mobile engineering untuk work order dan pemeliharaan",
      "Mobile tenant untuk keluhan, meter, dan tagihan",
      "Payment gateway terintegrasi (QRIS, VA, transfer bank)",
    ],
  },
  {
    title: "Modul Inti",
    items: ["Tenancy", "Engineering", "Billing", "Akuntansi & Pajak", "HRIS", "Security"],
  },
  {
    title: "Modul Operasional",
    items: [
      "Housekeeping",
      "Aset & vendor",
      "Inventori & pengadaan",
      "Arsip surat",
      "Custom akses pengguna",
    ],
  },
  {
    title: "Multi-Site & Konsultan",
    items: [
      "Satu aplikasi untuk banyak site",
      "Isolasi data per site",
      "Hak akses per site dan peran",
      "Cocok untuk konsultan pengelolaan gedung",
    ],
  },
];

const liveDemos = [
  { tag: "LIVE DEMO", title: "Building Management", text: "Kelola tenant, tagihan IPL, keluhan, aset, dan work order.", href: demoAppUrl, action: "Buka demo live", external: true },
  { tag: "DEMO PORTAL", title: "Demo Portal Tenant", text: "Lihat pengalaman penghuni mengirim keluhan dan memantau status.", href: "/portal/tenant", action: "Buka portal tenant" },
  { tag: "DEMO PORTAL", title: "Portal Admin", text: "Tinjau tiket, tenant, aset, vendor, dan ringkasan operasional.", href: "/portal/admin", action: "Buka portal admin" },
  { tag: "DEMO PORTAL", title: "Portal Engineering", text: "Coba alur work order teknisi, checklist inspeksi, dan aset.", href: "/portal/teknisi", action: "Buka portal teknisi" },
  { tag: "CUSTOM & WHITE-LABEL", title: "Rebrand & Modul Khusus", text: "Logo, warna, nama aplikasi, domain sendiri, serta modul custom.", href: "/jasa-pembuatan-aplikasi-gedung", action: "Pelajari layanan custom" },
  { tag: "SUPPORT", title: "Teknisi Onsite", text: "Instalasi, training, dan troubleshooting hingga 20x per bulan.", href: "/harga#support", action: "Lihat paket support" },
];

const supportTypes = [
  { n: "01", title: "Migrasi Data", text: "Pindahkan data unit, penghuni, tarif, dan histori dari sistem lama, Excel, CSV, atau Google Sheets tanpa input ulang.", points: ["Pemetaan & pembersihan data", "Verifikasi bersama finance & admin", "Pendampingan awal"] },
  { n: "02", title: "Pelatihan Tim & Onboarding", text: "Latih building manager, tenant relation, finance, engineering, security, housekeeping, dan facility management sampai menguasai alur kerja.", points: ["Sesi online atau onsite", "Panduan penggunaan per peran", "Pendampingan hari pertama go-live"] },
  { n: "03", title: "Custom Module & Integrasi", text: "Tambahkan modul atau integrasi khusus agar aplikasi mengikuti SOP bisnis dan pelaporan perusahaan Anda.", points: ["Modul baru terintegrasi", "Estimasi & ruang lingkup jelas", "Pengembangan bertahap"] },
];

const scenarios = [
  {
    segment: "Studi Kasus Blueprint · Apartemen 2 Tower",
    profile: "±600 unit hunian · Tim tenant relation, finance & engineering",
    before: "Data unit, meter air/listrik, dan tagihan IPL tersebar di file Excel; keluhan penghuni menumpuk di WhatsApp tanpa status tindak lanjut.",
    process: "Hari 1–2 migrasi data unit & tarif IPL; Hari 3–4 setup BMS Tenant & BMS Support; Hari 5–7 training tim & pendampingan tagihan periode pertama.",
    after: "Unit, meter, billing IPL, QRIS/VA, serta tiket keluhan terhubung dalam satu sistem; building manager memantau status work order dan aging piutang real-time.",
    href: "/aplikasi-pengelolaan-apartemen",
    cta: "Lihat solusi apartemen",
  },
  {
    segment: "Studi Kasus Blueprint · Gedung Perkantoran",
    profile: "Gedung komersial 18 lantai · Tim facility management, engineering, housekeeping & security",
    before: "Koordinasi work order antar shift engineering, checklist kebersihan housekeeping, dan log patroli security masih memakai formulir kertas terpisah.",
    process: "Pemetaan master aset MEP & zona lantai; aktivasi checklist PM & patroli di BMS Support; pelatihan komandan regu, teknisi, dan supervisor facility.",
    after: "Setiap aset memiliki kode, jadwal preventive maintenance, checklist kebersihan/keamanan digital, dan laporan siap audit manajemen.",
    href: "/solusi/perkantoran",
    cta: "Lihat solusi perkantoran",
  },
  {
    segment: "Studi Kasus Blueprint · Konsultan Multi-Site",
    profile: "Portofolio 5 properti · Building manager & tim konsultan pusat",
    before: "Mengelola banyak gedung dengan sistem berbeda menyulitkan konsolidasi laporan lintas properti dan tidak menonjolkan brand konsultan.",
    process: "Setup arsitektur multi-site dengan isolasi data per gedung, konfigurasi white-label logo & domain perusahaan, serta hak akses per jabatan.",
    after: "Satu platform untuk seluruh site klien dengan standar SOP seragam, identitas brand milik konsultan, dan rekap operasional terpusat.",
    href: "/software-building-management",
    cta: "Lihat arsitektur multi-site",
  },
];

const faqs = [
  {
    question: "Apa itu aplikasi building management?",
    answer: "Aplikasi building management membantu pengelola apartemen dan gedung perkantoran menangani data tenant, unit, tagihan IPL, pencatatan meter, keluhan penghuni, aset, jadwal preventive maintenance, dan work order dalam satu sistem informasi manajemen gedung yang terhubung.",
  },
  {
    question: "Apa keunggulan SistemGedung dibanding software properti yang kaku?",
    answer: "SistemGedung menggabungkan aplikasi building management yang sudah live dan siap dicoba, opsi white-label dengan logo dan domain perusahaan Anda sendiri, serta kemampuan custom module dan integrasi sesuai SOP properti maupun konsultan multi-site.",
  },
  {
    question: "Apakah aplikasinya sudah live dan bisa dicoba?",
    answer: "Ya. Demo BMS Web Portal dapat dibuka langsung melalui tautan demo aplikasi. Anda juga dapat mencoba simulasi portal tenant, admin, dan teknisi serta mendaftarkan email uji coba untuk aplikasi Android BMS Support dan BMS Tenant.",
  },
  {
    question: "Berapa biaya sewa dan apa saja yang termasuk?",
    answer: "Sewa aplikasi building management mulai dari Rp2.000.000 per bulan untuk satu gedung (atau Rp1.700.000/bulan total hingga 5 gedung dan Rp1.500.000/bulan total hingga 10 gedung), dengan masa berlangganan minimum 12 bulan. VPS, domain, dan support teknisi dapat ditambahkan sesuai kebutuhan di halaman harga.",
  },
  {
    question: "Apakah bisa white-label dan custom modul tambahan?",
    answer: "Bisa. Identitas aplikasi dapat disesuaikan dengan logo, warna, nama aplikasi, dan domain perusahaan Anda. Modul atau integrasi tambahan seperti POS, inventory, ERP, gate pass, atau WhatsApp gateway dibahas ruang lingkupnya sebelum implementasi.",
  },
  {
    question: "Bagaimana proses migrasi data, training, dan support teknisi?",
    answer: "Data lama dari Excel, CSV, Google Sheets, atau sistem sebelumnya dipetakan, dibersihkan, lalu diverifikasi. Setelah itu tim admin, finance, dan engineering dilatih secara online maupun onsite. Dukungan kunjungan teknisi tersedia lepas maupun paket bulanan hingga 20x/bulan (area awal Jakarta dan sekitarnya).",
  },
];

export default function HomePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(faqJsonLd(faqs)) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(webPageJsonLd({ path: "/", title: siteTitle, description: siteDescription, imagePath: appImages.tenant, thumbnailPath: appImages.tenant })) }} />

      <section className="hero">
        <div className="hero-orb orb-one" /><div className="hero-orb orb-two" />
        <div className="container hero-layout">
          <div className="hero-copy">
            <Eyebrow>SOFTWARE BUILDING MANAGEMENT INDONESIA</Eyebrow>
            <h1>Aplikasi Building Management<br /><span>untuk apartemen &amp; gedung perkantoran.</span></h1>
            <p className="hero-lead">Software manajemen gedung terintegrasi yang menghubungkan data unit, tenant, tagihan IPL, pembayaran, keluhan, aset, dan maintenance teknisi. Aplikasi sudah live, siap di-white-label, dan dapat dikembangkan custom sesuai kebutuhan Anda.</p>
            <div className="hero-actions"><Link className="button button-lime" href="/demo">Jadwalkan demo gratis <span>↗</span></Link><Link className="text-link light-link" href="/aplikasi-building-management">Pelajari fitur BMS <span>→</span></Link><a className="text-link light-link" href={demoAppUrl} target="_blank" rel="noopener noreferrer">Coba demo live <span>↗</span></a></div>
            <div className="hero-proof"><span className="proof-icon">✳</span><span>Aplikasi live, white-label &amp; siap custom<br /><b>setup cepat, migrasi data, training tim, support teknisi onsite</b></span></div>
          </div>
          <div className="hero-visual" aria-label="Tampilan aplikasi BMS Tenant dan Portal Pengelolaan Gedung SistemGedung">
            <div className="visual-glow" />
            <div className="hero-screenshot">
              <div className="hero-screenshot-bar">
                <span className="hero-browser-dots"><i /><i /><i /></span>
                <span>sistemgedung.com</span>
                <span className="hero-live">LIVE</span>
              </div>
              <Image src={appImages.tenant} alt={heroImageAlt} width={1600} height={893} sizes="(max-width: 760px) 100vw, (max-width: 980px) 50vw, 540px" priority />
            </div>
            <div className="visual-note"><span className="note-icon">↗</span><span><b>BMS Tenant &amp; Web Portal</b><small>Tampilan aplikasi live</small></span></div>
            <div className="visual-side">BUILDING<br />OPERATIONS</div>
          </div>
        </div>
        <div className="container hero-bottom"><span>DIRANCANG UNTUK OPERASIONAL GEDUNG &amp; KONSULTAN PROPERTI</span><div><span>Apartemen</span><i /> <span>Perkantoran</span><i /> <span>Multi-site &amp; white-label</span></div></div>
      </section>

      <div className="trust-strip">
        <div className="container trust-strip-inner">
          <span><b>Live</b> &amp; siap demo</span>
          <span><b>White-label</b> brand sendiri</span>
          <span><b>Custom modul</b> sesuai SOP</span>
          <span><b>Migrasi data</b> dibantu</span>
          <span><b>Support</b> remote &amp; onsite</span>
        </div>
      </div>

      <section className="section intro-section" id="tentang">
        <div className="container intro-grid"><div><Eyebrow>SISTEM INFORMASI MANAJEMEN GEDUNG</Eyebrow><h2>Satu alur kerja dari unit<br /><span>hingga maintenance gedung.</span></h2></div><div className="intro-copy"><p>Informasi penghuni, pencatatan meter, tagihan IPL, keluhan, aset, dan pekerjaan teknisi sering berjalan di spreadsheet dan chat yang terpisah. SistemGedung menyatukan seluruh siklus operasional tersebut dalam satu sistem pengelolaan apartemen dan gedung perkantoran yang terhubung.</p><Link className="text-link" href="/aplikasi-pengelolaan-apartemen">Lihat alur pengelolaan apartemen <span>→</span></Link></div></div>
        <div className="container">
          <div className="flow-chain-grid">
            {connectedFlow.map((item) => (
              <article className="flow-chain-card" key={item.step}>
                <span className="flow-chain-step">{item.step}</span>
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
                <Link href={item.href}>{item.linkLabel} <span>→</span></Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section capability-section" id="keunggulan">
        <div className="container"><div className="section-heading"><div><Eyebrow>DIGITALISASI OPERASIONAL GEDUNG</Eyebrow><h2>Sistem informasi pengelolaan<br />apartemen &amp; komersial.</h2></div><p>Mulai dari modul inti yang sudah berjalan, lalu sesuaikan ruang lingkup dan hak akses dengan tata kelola properti Anda.</p></div>
          <div className="capability-grid">{capabilities.map((item) => <article className="capability-card" key={item.n}><div className="cap-icon">{item.n === "01" ? "↗" : item.n === "02" ? "⌘" : "◎"}</div><span className="card-number">{item.n} / 03</span><h3>{item.title}</h3><p>{item.text}</p><Link href={item.href} aria-label={`Pelajari ${item.title}`}>↗</Link></article>)}</div>
          <div className="proof-stats">{proofStats.map((stat) => <div key={stat.label}><strong>{stat.value}</strong><span>{stat.label}</span><p>{stat.detail}</p></div>)}</div>
        </div>
      </section>

      <section className="section services-showcase" id="layanan">
        <div className="container">
          <div className="section-heading"><div><Eyebrow>MODUL &amp; LAYANAN UNGGULAN</Eyebrow><h2>Aplikasi siap pakai,<br /><span>white-label, dan bisa custom.</span></h2></div><p>Software manajemen gedung terintegrasi untuk pengelola internal, P3SRS, developer, hingga konsultan properti multi-site.</p></div>
          <div className="service-showcase-grid">
            {featuredServices.map((service) => (
              <article className="service-showcase-card" key={service.title}>
                <div className="service-showcase-head"><span className="service-showcase-icon">{service.icon}</span><span>{service.cta}</span></div>
                <h3>{service.title}</h3>
                <p>{service.text}</p>
                <ul>{service.points.map((point) => <li key={point}><span aria-hidden="true">✓</span>{point}</li>)}</ul>
                <Link href={service.href}>{service.cta} <span>↗</span></Link>
              </article>
            ))}
          </div>
          <div className="services-editorial">
            <div><Eyebrow>POSISI SISTEMGEDUNG</Eyebrow><h3>Siap pakai seperti SaaS, fleksibel seperti software custom.</h3></div>
            <p>Membangun aplikasi gedung dari nol memakan waktu berbulan-bulan, sementara SaaS kaku sering memaksa tim mengubah SOP yang sudah berjalan. Dengan SistemGedung, Anda memulai dari aplikasi building management yang sudah live, memasang brand perusahaan (white-label), lalu menambahkan modul khusus sesuai prioritas operasional.</p>
          </div>
          <div className="comparison-wrap">
            <table className="comparison-table">
              <thead>
                <tr>
                  <th>Aspek Evaluasi</th>
                  <th>Excel &amp; Chat Manual</th>
                  <th>SaaS Properti Standar</th>
                  <th>SistemGedung (BMS Live + Custom)</th>
                </tr>
              </thead>
              <tbody>
                {positioningComparison.map((row) => (
                  <tr key={row.aspect}>
                    <td><strong>{row.aspect}</strong></td>
                    <td>{row.manual}</td>
                    <td>{row.saas}</td>
                    <td className="comparison-highlight">{row.sistemgedung}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="section tech-section" id="teknologi">
        <div className="container">
          <div className="section-heading"><div><Eyebrow>ARSITEKTUR &amp; TEKNOLOGI</Eyebrow><h2>Software building management<br /><span>dengan stack modern.</span></h2></div><p>Cepat, aman, dan dapat diakses dari laptop maupun mobile untuk admin, tim engineering, security, dan penghuni.</p></div>
          <div className="tech-grid">
            {techGroups.map((group) => (
              <article className="tech-card" key={group.title}>
                <span>{group.title}</span>
                <ul>{group.items.map((item) => <li key={item}>{item}</li>)}</ul>
              </article>
            ))}
          </div>
          <p className="pricing-term">Ingin mengetahui detail arsitektur, isolasi data multi-site, dan opsi integrasi? <Link href="/software-building-management">Pelajari spesifikasi software building management <span>→</span></Link></p>
        </div>
      </section>

      <section className="section go-live-section" id="proses">
        <div className="container">
          <div className="section-heading go-live-heading">
            <div><Eyebrow>PROSES IMPLEMENTASI</Eyebrow><h2>Dari Demo ke Go-Live<br /><span>dalam Hitungan Hari</span></h2></div>
            <p>Karena aplikasi building management sudah jadi dan live, tim Anda tidak perlu menunggu development berbulan-bulan.</p>
          </div>
          <div className="go-live-grid">
            {goLiveSteps.map((step) => (
              <article className="go-live-step" key={step.n}>
                <span>{step.n}</span>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </article>
            ))}
          </div>
          <div className="go-live-actions">
            <a className="button button-dark" href={demoAppUrl} target="_blank" rel="noopener noreferrer">Coba demo aplikasi <span>↗</span></a>
            <Link className="text-link" href="/demo">Jadwalkan survei gratis <span>→</span></Link>
          </div>
        </div>
      </section>

      <section className="section live-demo-section" id="demo">
        <div className="container">
          <div className="section-heading"><div><Eyebrow>BUKAN JANJI, BUKTIKAN</Eyebrow><h2>Klik &amp; coba<br /><span>demo aplikasinya.</span></h2></div><p>Buka demo live, jelajahi simulasi portal per peran, dan lihat contoh struktur laporan operasional gedung.</p></div>
          <div className="live-demo-grid">
            {liveDemos.map((demo) => (
              <article className="live-demo-card" key={demo.title}>
                <span className="live-demo-tag">{demo.tag}</span>
                <h3>{demo.title}</h3>
                <p>{demo.text}</p>
                {demo.external ? (
                  <a href={demo.href} target="_blank" rel="noopener noreferrer">{demo.action} <span>↗</span></a>
                ) : (
                  <Link href={demo.href}>{demo.action} <span>↗</span></Link>
                )}
              </article>
            ))}
          </div>
          <div className="report-preview-grid">
            {reportSamples.map((report) => (
              <article className="report-preview-card" key={report.title}>
                <div className="report-preview-head">
                  <span>{report.tag}</span>
                  <small>Contoh output modul</small>
                </div>
                <h3>{report.title}</h3>
                <p>{report.summary}</p>
                <div className="table-scroll">
                  <table className="report-preview-table">
                    <thead>
                      <tr>{report.columns.map((col) => <th key={col}>{col}</th>)}</tr>
                    </thead>
                    <tbody>
                      {report.rows.map((row) => (
                        <tr key={row[0]}>{row.map((cell) => <td key={cell}>{cell}</td>)}</tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section app-download-section" id="aplikasi">
        <div className="container">
          <div className="section-heading"><div><Eyebrow>EKOSISTEM APLIKASI</Eyebrow><h2>Tiga aplikasi,<br /><span>satu alur operasional.</span></h2></div><p>BMS Web Portal untuk pengelola, BMS Support untuk tim engineering &amp; lapangan, dan BMS Tenant untuk penghuni. Aplikasi Support dan Tenant tersedia melalui Google Play closed testing.</p></div>
          <AppShowcase />
          <div className="app-download-help"><p><strong>Belum terdaftar sebagai tester?</strong> Isi email pada formulir uji coba sebelum mengunduh BMS Support atau BMS Tenant lewat Google Play. Web portal dapat dibuka langsung melalui demo aplikasi.</p><Link href="/demo">Daftarkan email uji coba <span>→</span></Link></div>
        </div>
      </section>

      <section className="section home-pricing" id="harga">
        <div className="container">
          <div className="section-heading"><div><Eyebrow>HARGA TRANSPARAN</Eyebrow><h2>Paket lengkap<br /><span>aplikasi + VPS + support.</span></h2></div><Link className="text-link" href="/harga">Lihat semua paket <span>→</span></Link></div>
          <div className="pricing-grid">
            {bundlePlans.map((plan) => (
              <article className={`pricing-card${"featured" in plan && plan.featured ? " pricing-card-featured" : ""}`} key={plan.id}>
                {"featured" in plan && plan.featured ? <span className="pricing-recommended">PILIHAN PAKET</span> : null}
                <div className="pricing-card-heading"><h3>Paket {plan.name}</h3><p>{plan.summary}</p></div>
                <p className="pricing-price">{plan.price}<span> / bulan</span></p>
                <p className="pricing-capacity">{plan.capacity}</p>
                <p className="pricing-server">{plan.server}</p>
                <ul>{plan.features.map((feature) => <li key={feature}><span aria-hidden="true">✓</span>{feature}</li>)}</ul>
                <Link className="button button-dark pricing-cta" href={`/demo?paket=${plan.id}`}>Pilih Paket {plan.name}<span>↗</span></Link>
              </article>
            ))}
          </div>
          <div className="services-editorial bundle-details">
            <div><Eyebrow>TERMASUK DALAM PAKET LENGKAP</Eyebrow><h3>Aplikasi, server, dan support untuk pengelolaan banyak site.</h3></div>
            <p>Paket lengkap menggabungkan web portal, aplikasi mobile engineering dan tenant, VPS, serta pendampingan teknisi. Seluruh modul berjalan dalam satu sistem dengan akses dan isolasi data per site, dirancang untuk pengelola gedung maupun perusahaan konsultan properti yang menangani banyak klien.</p>
          </div>
          <div className="tech-grid bundle-module-grid">
            {bundleHighlights.map((group) => (
              <article className="tech-card" key={group.title}>
                <span>{group.title}</span>
                <ul>{group.items.map((item) => <li key={item}>{item}</li>)}</ul>
              </article>
            ))}
          </div>
          <p className="pricing-term">Masa berlangganan minimum 12 bulan. Lisensi aplikasi saja mulai Rp2.000.000/bulan. Domain, pajak, dan kebutuhan integrasi dikonfirmasi setelah asesmen.</p>
        </div>
      </section>

      <section className="section support-types-section">
        <div className="container">
          <div className="section-heading"><div><Eyebrow>JENIS SUPPORT &amp; IMPLEMENTASI</Eyebrow><h2>Dukungan sesuai<br /><span>kebutuhan bisnis.</span></h2></div><p>Bukan hanya datang saat error. Kami bantu dari migrasi data, melatih tim, sampai pengembangan modul baru.</p></div>
          <div className="support-types-grid">
            {supportTypes.map((support) => (
              <article className="support-type-card" key={support.n}>
                <span>{support.n}</span>
                <h3>{support.title}</h3>
                <p>{support.text}</p>
                <ul>{support.points.map((point) => <li key={point}>{point}</li>)}</ul>
                <Link href="/demo">Diskusikan kebutuhan <span>↗</span></Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section testimonial-section">
        <div className="container">
          <div className="section-heading"><div><Eyebrow>BUKTI &amp; STUDI KASUS IMPLEMENTASI</Eyebrow><h2>Alur implementasi dan hasil<br /><span>di tiap tipe properti.</span></h2></div><p>Blueprint studi kasus implementasi berdasarkan skenario operasional gedung (ilustrasi proses &amp; dampak alur kerja, bukan klaim pelanggan komersial).</p></div>
          <div className="testimonial-grid">
            {scenarios.map((item) => (
              <article className="testimonial-card scenario-card" key={item.segment}>
                <span className="scenario-badge">{item.segment}</span>
                <p className="scenario-profile">{item.profile}</p>
                <div className="scenario-compare">
                  <div><small>TANTANGAN AWAL</small><p>{item.before}</p></div>
                  <div><small>PROSES IMPLEMENTASI</small><p>{item.process}</p></div>
                  <div><small>HASIL OPERASIONAL</small><p>{item.after}</p></div>
                </div>
                <div className="scenario-foot">
                  <span>Blueprint implementasi</span>
                  <Link href={item.href}>{item.cta} <span>→</span></Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section seo-hub-section" id="solusi-khusus">
        <div className="container">
          <div className="section-heading">
            <div><Eyebrow>JELAJAHI SOLUSI &amp; PANDUAN</Eyebrow><h2>Temukan modul dan panduan<br /><span>sesuai kebutuhan gedung Anda.</span></h2></div>
            <Link className="text-link" href="/artikel">Lihat semua panduan <span>→</span></Link>
          </div>
          <div className="seo-hub-grid">
            {solutionDirectory.map((item) => (
              <Link className="seo-hub-card" href={item.href} key={item.href}>
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
                <span>Buka halaman ↗</span>
              </Link>
            ))}
          </div>
          <div className="pillar-guides-wrap">
            <Eyebrow>PANDUAN BUILDING MANAGEMENT</Eyebrow>
            <div className="pillar-guides-grid">
              {pillarGuides.map((guide) => (
                <Link className="pillar-guide-link" href={guide.href} key={guide.href}>
                  <strong>{guide.title}</strong>
                  <span>{guide.desc}</span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section insight-section home-news-section"><div className="container"><div className="section-heading"><div><Eyebrow>BERITA TERBARU</Eyebrow><h2>Panduan praktis untuk<br />operasional gedung.</h2></div><Link className="text-link" href="/berita">Lihat semua berita <span>→</span></Link></div><div className="home-news-grid">{berita.slice(0, 3).map((item, index) => <Link className="home-news-card" href={`/berita/${item.slug}`} key={item.slug}><div className="home-news-thumb"><Image src={beritaImage(item.slug)} alt={`Ilustrasi ${item.category}: ${item.title}`} fill sizes="(max-width: 760px) 100vw, (max-width: 980px) 50vw, 33vw" /><span>0{index + 1}</span></div><div><span className="article-tag">{item.category}</span><h3>{item.title}</h3><p>{item.excerpt}</p><small>{item.readTime} baca <b>↗</b></small></div></Link>)}</div></div></section>

      <section className="section faq-section" id="faq">
        <div className="container faq-layout">
          <div><Eyebrow>FAQ</Eyebrow><h2>Sering ditanyakan<br /><span>soal aplikasi gedung.</span></h2><p>Belum menemukan jawaban? Diskusikan kebutuhan Anda melalui formulir demo atau WhatsApp.</p><Link className="text-link" href="/demo">Ajukan pertanyaan <span>→</span></Link></div>
          <div className="faq-list">
            {faqs.map((faq) => (
              <details key={faq.question}>
                <summary>{faq.question}<span>＋</span></summary>
                <p>{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="section final-cta-section" id="kontak">
        <div className="container final-cta-layout">
          <div>
            <Eyebrow>DEMO 100% GRATIS</Eyebrow>
            <h2>Coba demonya dulu,<br /><span>bayar kalau cocok.</span></h2>
            <p>Masih ragu? Buka demo live, lihat portal tenant, admin, dan teknisi, atau ceritakan kebutuhan white-label dan custom Anda. Kami bantu memetakan langkah paling masuk akal.</p>
            <ul className="final-cta-points"><li>Demo live tanpa daftar</li><li>Setup, migrasi, dan training dibantu</li><li>Bisa white-label &amp; custom modul</li><li>Teknisi bisa datang ke lokasi</li></ul>
            <div className="go-live-actions"><a className="button button-dark" href={demoAppUrl} target="_blank" rel="noopener noreferrer">Buka demo aplikasi <span>↗</span></a><Link className="text-link" href="/portal">Lihat portal demo <span>→</span></Link></div>
          </div>
          <DemoForm />
        </div>
      </section>
    </>
  );
}
