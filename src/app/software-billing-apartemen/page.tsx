import type { Metadata } from "next";
import { SeoLandingPage, type SeoLandingContent } from "@/components/seo-landing-page";
import { appImages } from "@/lib/media";
import { siteName, siteOrigin } from "@/lib/site";

const content: SeoLandingContent = {
  path: "/software-billing-apartemen",
  title: "Software Billing Apartemen",
  metaTitle: "Software Billing Apartemen, Payment Gateway & Akuntansi",
  metaDescription:
    "Software billing apartemen untuk tim finance: generator invoice IPL massal, validasi meter utilitas, rekonsiliasi QRIS & VA, denda, deposit, dan jurnal akuntansi.",
  eyebrow: "MODUL BILLING & FINANCE APARTEMEN",
  h1: "Software Billing Apartemen untuk otomatisasi invoice, payment gateway, dan akuntansi.",
  lead: "Dirancang untuk tim finance dan administrasi apartemen agar penerbitan tagihan IPL, sinking fund, air, listrik, serta rekonsiliasi pembayaran QRIS maupun Virtual Account berjalan cepat tanpa selisih perhitungan spreadsheet.",
  breadcrumbParent: { name: "Sistem billing apartemen", path: "/sistem-billing-apartemen" },
  breadcrumbLabel: "Software billing apartemen",
  image: appImages.tenant,
  imageAlt: "Tampilan software billing apartemen dan rincian tagihan IPL, air, listrik, serta pembayaran di BMS Tenant",
  serviceType: "Software billing apartemen untuk otomasi invoice, payment gateway, dan akuntansi properti",
  audienceType: "Tim finance, accounting, dan pengelola apartemen atau P3SRS",
  secondaryCta: { href: "/sistem-billing-apartemen", label: "Lihat alur sistem billing" },
  capabilitiesEyebrow: "FITUR FINANCE & PENAGIHAN",
  capabilitiesTitle: "Mengurangi kerja rekonsiliasi manual tim finance gedung.",
  capabilitiesIntro: "Setiap invoice yang terbit langsung terhubung ke master unit, histori pembayaran, dan pencatatan akuntansi.",
  capabilities: [
    { title: "Template Tarif & Komponen IPL", description: "Atur skema tarif per m2, tipe unit, sinking fund, asuransi, dan biaya layanan khusus pengelola." },
    { title: "Validasi Meter Sebelum Terbit", description: "Tinjau lonjakan pemakaian air dan listrik sebelum angka dikunci menjadi tagihan bulanan massal." },
    { title: "Otomasi Virtual Account & QRIS", description: "Pembayaran penghuni terverifikasi otomatis ke status lunas tanpa memeriksa mutasi bank satu per satu." },
    { title: "Deposit & Pemotongan Tagihan", description: "Kelola saldo deposit unit, uang jaminan fit-out, atau pengembalian dana dengan jejak transaksi lengkap." },
    { title: "Aging Piutang & Pengingat", description: "Pantau daftar tunggakan berdasarkan umur piutang serta kirim pengingat tagihan terjadwal." },
    { title: "Jurnal Akuntansi & Pajak", description: "Integrasikan penerimaan billing dengan pembukuan keuangan dan kebutuhan pelaporan pajak gedung." },
  ],
  highlightsEyebrow: "INTEGRASI FINANCE & PENGHUNI",
  highlightsTitle: "Invoice finance langsung tampil rapi di aplikasi penghuni.",
  highlightsIntro: "Penghuni menerima rincian tagihan transparan di BMS Tenant sementara finance memantau arus kas di BMS Web Portal.",
  highlights: [
    {
      tag: "OTOMATISASI FINANCE",
      title: "Siklus Tutup Buku Bulanan Lebih Cepat",
      description: "Data dari meter utilitas hingga pelunasan tersimpan dalam satu alur audit.",
      points: [
        "Penomoran invoice otomatis per periode dan per tower",
        "Catatan penyesuaian atau koreksi nominal tercatat dengan otorisasi user",
        "Ekspor rekap tagihan dan pelunasan untuk rapat P3SRS maupun manajemen",
      ],
    },
    {
      tag: "PEMBAYARAN DIGITAL",
      title: "Kemudahan Pembayaran Mengurangi Tunggakan",
      description: "Penghuni membayar kapan saja melalui kanal pembayaran yang familiar.",
      points: [
        "Mendukung QRIS, Virtual Account bank, dan transfer terverifikasi",
        "Riwayat kuitansi dan status deposit dapat dicek mandiri di ponsel",
        "Opsi pengingat jatuh tempo via WhatsApp gateway sesuai konfigurasi",
      ],
    },
  ],
  stepsEyebrow: "IMPLEMENTASI BILLING",
  stepsTitle: "Pindahkan data tarif dan saldo awal dengan aman.",
  stepsIntro: "Tim kami mendampingi pemetaan rumus tarif dan uji coba invoice sebelum diterbitkan ke penghuni.",
  steps: [
    { title: "Pemetaan Rumus & Pajak", description: "Konfirmasi komponen IPL, tarif air/listrik, PPN, dan kebijakan denda keterlambatan." },
    { title: "Impor & Verifikasi Saldo", description: "Migrasikan data unit, pemilik/penyewa, serta saldo tunggakan atau deposit dari Excel." },
    { title: "Uji Terbit & Payment Gateway", description: "Simulasikan siklus billing satu periode penuh bersama tim finance dan pengelola." },
  ],
  relatedHeading: "Pelajari panduan tagihan IPL dan modul finance terkait.",
  relatedLinks: [
    { href: "/sistem-billing-apartemen", label: "Sistem billing apartemen" },
    { href: "/fitur/tagihan-ipl-apartemen", label: "Aplikasi tagihan IPL apartemen" },
    { href: "/fitur/pencatatan-meter-gedung", label: "Software pencatatan meter utilitas" },
    { href: "/aplikasi-tenant-apartemen", label: "Aplikasi tenant apartemen" },
    { href: "/artikel/cara-mengelola-tagihan-ipl-apartemen", label: "Cara mengelola tagihan IPL apartemen" },
    { href: "/artikel/apa-itu-property-management-system", label: "Panduan Property Management System (PMS)" },
  ],
  faqs: [
    {
      question: "Apakah software billing apartemen ini mendukung pemisahan tagihan pemilik dan penyewa?",
      answer: "Ya. Pengaturan penanggung jawab tagihan per unit dan riwayat tenancy dapat disesuaikan dengan kebijakan properti pada saat setup dan migrasi data.",
    },
    {
      question: "Bagaimana jika gedung sudah memiliki software akuntansi terpisah?",
      answer: "Selain modul akuntansi dan pajak bawaan di BMS Web Portal, data transaksi billing dapat diekspor terstruktur atau dihubungkan melalui REST API sesuai ruang lingkup integrasi.",
    },
    {
      question: "Apakah biaya admin payment gateway bisa diatur sesuai kebijakan pengelola?",
      answer: "Pengaturan integrasi payment gateway (QRIS, VA, transfer bank) beserta skema biaya transaksi dibahas dan dikonfirmasi sesuai provider yang dipilih.",
    },
  ],
  note: "Skema tarif IPL, denda, komponen pajak, dan integrasi payment gateway mengikuti ketentuan pengelola serta kesepakatan asesmen.",
  finalEyebrow: `${siteName} · BILLING & FINANCE`,
  finalTitle: "Uji alur billing apartemen langsung dari demo live.",
};

export const metadata: Metadata = {
  title: content.metaTitle,
  description: content.metaDescription,
  keywords: [
    "software billing apartemen",
    "aplikasi billing ipl apartemen",
    "software penagihan apartemen",
    "aplikasi finance apartemen",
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

export default function SoftwareBillingApartemenPage() {
  return <SeoLandingPage content={content} />;
}
