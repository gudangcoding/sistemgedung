import type { Metadata } from "next";
import { SeoLandingPage, type SeoLandingContent } from "@/components/seo-landing-page";
import { appImages } from "@/lib/media";
import { siteName, siteOrigin } from "@/lib/site";

const content: SeoLandingContent = {
  path: "/sistem-billing-apartemen",
  title: "Sistem Billing Apartemen",
  metaTitle: "Sistem Billing Apartemen: IPL, Meter & Pembayaran",
  metaDescription:
    "Sistem billing apartemen terintegrasi: tagihan IPL, pencatatan meter air/listrik, payment gateway QRIS & VA, deposit, hingga akuntansi & pajak. Coba demo.",
  eyebrow: "SISTEM BILLING APARTEMEN",
  h1: "Sistem Billing Apartemen dari pencatatan meter hingga rekonsiliasi akuntansi.",
  lead: "Menagih ratusan hingga ribuan unit apartemen setiap bulan rawan selisih jika masih mengandalkan rumus spreadsheet manual. Sistem billing apartemen SistemGedung menghubungkan data unit, meter utilitas, invoice IPL, payment gateway, hingga pencatatan akuntansi.",
  breadcrumbParent: { name: "Solusi apartemen", path: "/solusi/apartemen" },
  breadcrumbLabel: "Sistem billing apartemen",
  image: appImages.tenant,
  imageAlt: "Tampilan sistem billing apartemen untuk tagihan IPL, air, listrik, pembayaran QRIS/VA, dan riwayat unit",
  serviceType: "Sistem billing apartemen, penagihan IPL, utilitas, dan akuntansi properti",
  audienceType: "Tim finance, admin billing, pengelola apartemen, dan P3SRS",
  secondaryCta: { href: "/fitur/tagihan-ipl-apartemen", label: "Lihat detail aturan tagihan IPL" },
  capabilitiesEyebrow: "SIKLUS PENAGIHAN",
  capabilitiesTitle: "Alur billing apartemen yang rapi dan mudah diaudit.",
  capabilitiesIntro: "Dirancang untuk mempercepat penerbitan tagihan bulanan sekaligus memudahkan penghuni melihat rincian iuran dan melakukan pembayaran.",
  capabilities: [
    { title: "Komponen IPL & Sinking Fund", description: "Kelola struktur tarif iuran pengelolaan lingkungan berdasarkan luas unit, tipe unit, atau kebijakan P3SRS." },
    { title: "Sinkronisasi Meter Air & Listrik", description: "Gabungkan angka pembacaan meter bulanan dengan biaya tetap maupun abodemen ke dalam satu lembar tagihan." },
    { title: "Penerbitan Invoice Massal", description: "Siapkan tagihan per periode untuk seluruh tower/unit setelah data meter dan penyesuaian diverifikasi admin." },
    { title: "Payment Gateway QRIS & VA", description: "Permudah pembayaran penghuni lewat QRIS, Virtual Account, atau transfer bank sesuai konfigurasi integrasi." },
    { title: "Denda, Deposit & Tunggakan", description: "Pantau aging piutang unit, deposit fit-out atau sewa, serta riwayat pembayaran per unit secara transparan." },
    { title: "Akuntansi & Pajak Properti", description: "Hubungkan transaksi tagihan yang terbayar dengan pencatatan akuntansi dan pelaporan keuangan pengelola." },
  ],
  highlightsEyebrow: "KETERHUBUNGAN DATA",
  highlightsTitle: "Data unit, tagihan, dan aplikasi penghuni berjalan sinkron.",
  highlightsIntro: "Penghuni langsung melihat rincian tagihan terbaru di BMS Tenant tanpa menunggu pengiriman PDF manual satu per satu.",
  highlights: [
    {
      tag: "UNTUK TIM FINANCE & ADMIN",
      title: "Validasi Sebelum Terbit & Monitoring Pembayaran",
      description: "Menjaga akurasi tagihan sebelum dikirim ke pemilik atau penyewa unit.",
      points: [
        "Pemeriksaan selisih angka meter sebelum proses generate billing bulanan",
        "Riwayat koreksi tagihan tercatat dengan keterangan dan otorisasi pengguna",
        "Rekap unit lunas dan outstanding tersedia real-time per periode",
      ],
    },
    {
      tag: "UNTUK PENGHUNI DI BMS TENANT",
      title: "Transparansi Tagihan IPL, Air & Listrik",
      description: "Mengurangi pertanyaan berulang ke meja admin mengenai nominal dan riwayat bayar.",
      points: [
        "Rincian komponen IPL, pemakaian air, listrik, dan periode jatuh tempo",
        "Akses riwayat pembayaran dan status deposit unit dari ponsel",
        "Notifikasi tagihan terbit atau pengingat pembayaran (sesuai konfigurasi gateway)",
      ],
    },
  ],
  stepsEyebrow: "PERSIAPAN BILLING",
  stepsTitle: "Pindahkan siklus penagihan dari Excel ke sistem terstruktur.",
  stepsIntro: "Tim kami membantu memetakan komponen tarif dan memvalidasi data awal agar transisi berjalan aman.",
  steps: [
    { title: "Petakan Komponen Tarif", description: "Dokumentasikan rumus IPL, sinking fund, tarif air/listrik, PPN, dan aturan denda." },
    { title: "Migrasi Saldo & Unit", description: "Impor data unit, pemilik/penyewa, serta saldo awal atau histori transaksi yang dibutuhkan." },
    { title: "Uji Siklus & Pembayaran", description: "Lakukan simulasi penerbitan invoice dan verifikasi pembayaran sebelum go-live ke penghuni." },
  ],
  relatedHeading: "Pelajari lebih dalam soal billing IPL, meter utilitas, dan SOP penagihan.",
  relatedLinks: [
    { href: "/fitur/tagihan-ipl-apartemen", label: "Aplikasi tagihan IPL apartemen" },
    { href: "/fitur/pencatatan-meter-gedung", label: "Software pencatatan meter air & listrik" },
    { href: "/aplikasi-portal-tenant", label: "Aplikasi portal tenant untuk pembayaran" },
    { href: "/aplikasi-pengelolaan-apartemen", label: "Aplikasi pengelolaan apartemen" },
    { href: "/artikel/cara-mengelola-tagihan-ipl-apartemen", label: "Cara mengelola tagihan IPL apartemen" },
    { href: "/berita/sistem-tagihan-ipl-dan-meter-apartemen", label: "Panduan sistem IPL & meter apartemen" },
  ],
  faqs: [
    {
      question: "Apakah sistem billing apartemen sudah termasuk akuntansi dan pajak?",
      answer: "Dalam modul inti BMS Web Portal SistemGedung terdapat modul Billing dan Akuntansi & Pajak. Cakupan jurnal dan alur persetujuan disesuaikan dengan kebutuhan pengelola saat implementasi.",
    },
    {
      question: "Apakah mendukung pembayaran melalui QRIS dan Virtual Account?",
      answer: "Sistem mendukung integrasi payment gateway (QRIS, Virtual Account, transfer bank). Aktivasi dan biaya transaksi pihak ketiga payment gateway dikonfirmasi sesuai pilihan provider.",
    },
    {
      question: "Bagaimana jika apartemen memiliki aturan perhitungan IPL khusus?",
      answer: "Rumus komponen tagihan, tarif progresif air/listrik, atau pemisahan tagihan pemilik dan penyewa dapat dipetakan dan dikonfirmasi pada tahap asesmen maupun pengembangan modul custom.",
    },
  ],
  note: "Aturan tarif, pajak, denda, dan integrasi payment gateway mengikuti kebijakan pengelola apartemen serta kesepakatan ruang lingkup.",
  finalEyebrow: `${siteName} · BILLING APARTEMEN`,
  finalTitle: "Rapikan penagihan IPL dan utilitas apartemen Anda.",
};

export const metadata: Metadata = {
  title: content.metaTitle,
  description: content.metaDescription,
  keywords: [
    "sistem billing apartemen",
    "aplikasi billing apartemen",
    "software tagihan IPL apartemen",
    "aplikasi iuran pengelolaan apartemen",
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

export default function SistemBillingApartemenPage() {
  return <SeoLandingPage content={content} />;
}
