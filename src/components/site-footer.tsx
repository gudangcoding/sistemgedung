import Image from "next/image";
import Link from "next/link";
import { demoAppUrl } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div>
          <Link className="brand footer-brand" href="/"><Image className="brand-logo" src="/logo.svg" alt="Logo SistemGedung - Solusi Pengelolaan Gedung" width={34} height={34} /><span>Sistem<span className="brand-light">Gedung</span></span></Link>
          <p>Teknologi dan dukungan operasional untuk pengelolaan gedung yang lebih terstruktur.</p>
        </div>
        <div>
          <strong>Jelajahi</strong>
          <Link href="/aplikasi-building-management">Aplikasi building management</Link>
          <Link href="/aplikasi-manajemen-gedung">Aplikasi manajemen gedung</Link>
          <Link href="/software-building-management">Software building management</Link>
          <Link href="/jasa-pembuatan-aplikasi-gedung">Jasa pembuatan aplikasi gedung</Link>
          <Link href="/layanan/software">Jasa aplikasi web &amp; mobile</Link>
          <Link href="/aplikasi-pengelolaan-gedung">Aplikasi pengelolaan gedung</Link>
          <Link href="/software-pengelolaan-gedung">Software pengelolaan gedung</Link>
          <Link href="/sewa-aplikasi-manajemen-gedung">Sewa aplikasi web gedung</Link>
          <Link href="/harga">Rincian harga paket</Link>
          <Link href="/artikel">Artikel &amp; panduan BMS</Link>
          <Link href="/berita">Berita operasional</Link>
          <Link href="/privasi">Kebijakan privasi</Link>
          <Link href="/syarat-ketentuan">Syarat dan ketentuan</Link>
        </div>
        <div>
          <strong>Solusi &amp; Modul</strong>
          <Link href="/aplikasi-pengelolaan-apartemen">Aplikasi pengelolaan apartemen</Link>
          <Link href="/software-pengelolaan-apartemen">Software pengelolaan apartemen</Link>
          <Link href="/sistem-billing-apartemen">Sistem billing apartemen</Link>
          <Link href="/software-billing-apartemen">Software billing apartemen</Link>
          <Link href="/aplikasi-maintenance-gedung">Aplikasi maintenance gedung</Link>
          <Link href="/aplikasi-engineering-gedung">Aplikasi engineering gedung</Link>
          <Link href="/aplikasi-housekeeping">Aplikasi housekeeping</Link>
          <Link href="/aplikasi-security-gedung">Aplikasi security gedung</Link>
          <Link href="/aplikasi-pengelolaan-aset">Aplikasi pengelolaan aset</Link>
          <Link href="/aplikasi-portal-tenant">Aplikasi portal tenant</Link>
          <Link href="/aplikasi-tenant-apartemen">Aplikasi tenant apartemen</Link>
          <Link href="/solusi/apartemen">Solusi apartemen</Link>
          <Link href="/solusi/perkantoran">Solusi gedung perkantoran</Link>
          <Link href="/fitur/tagihan-ipl-apartemen">Tagihan IPL apartemen</Link>
          <Link href="/fitur/pencatatan-meter-gedung">Pencatatan meter gedung</Link>
          <Link href="/fitur/keluhan-penghuni-apartemen">Keluhan penghuni</Link>
          <Link href="/portal">Masuk ke portal demo</Link>
          <a href={demoAppUrl} target="_blank" rel="noopener noreferrer">Demo aplikasi live ↗</a>
        </div>
        <div><strong>Kontak</strong><p>PT Naura Media Informatika<br />Terdaftar Kemenkumham No. AHU-000304.AH.01.30.Tahun 2022<br />WhatsApp: <a href="https://wa.me/6281381830651" target="_blank" rel="noopener noreferrer">081381830651</a></p><Link className="footer-cta" href="/demo">Ajukan diskusi ↗</Link></div>
      </div>
      <div className="container footer-bottom"><span>© {new Date().getFullYear()} SistemGedung</span><span>Informasi layanan perlu dikonfirmasi sebelum publikasi.</span></div>
    </footer>
  );
}
