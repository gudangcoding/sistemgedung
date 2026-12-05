import Image from "next/image";
import Link from "next/link";
import { demoAppUrl, homeUrl } from "@/lib/site";

export function SiteHeader() {
  return (
    <header className="site-header">
      <div className="container nav-wrap">
        <Link className="brand" href="/" aria-label="SistemGedung, beranda">
          <Image className="brand-logo" src="/logo.svg" alt="Logo SistemGedung - Solusi Pengelolaan Gedung" width={34} height={34} />
          <span>Sistem<span className="brand-light">Gedung</span></span>
        </Link>
        <nav className="main-nav" aria-label="Navigasi utama">
          <a href={homeUrl}>Home</a>
          <Link href="/aplikasi-building-management">Aplikasi BMS</Link>
          <Link href="/jasa-pembuatan-aplikasi-gedung">Jasa Custom</Link>
          <Link href="/solusi">Solusi</Link>
          <Link href="/harga">Paket &amp; harga</Link>
          <Link href="/artikel">Panduan</Link>
          <Link href="/berita">Berita</Link>
          <Link href="/#faq">FAQ</Link>
          <a className="nav-demo" href={demoAppUrl} target="_blank" rel="noopener noreferrer">Demo aplikasi <span aria-hidden="true">↗</span></a>
        </nav>
        <Link className="button button-dark nav-cta" href="/demo#form-diskusi">Diskusikan kebutuhan <span>↗</span></Link>
        <details className="mobile-nav">
          <summary aria-label="Buka navigasi">☰</summary>
          <div className="mobile-menu">
            <a href={homeUrl}>Home</a>
            <Link href="/aplikasi-building-management">Aplikasi BMS</Link>
            <Link href="/jasa-pembuatan-aplikasi-gedung">Jasa Custom &amp; White-Label</Link>
            <Link href="/solusi">Solusi Properti</Link>
            <Link href="/harga">Paket &amp; harga</Link>
            <Link href="/artikel">Artikel &amp; Panduan</Link>
            <Link href="/berita">Berita</Link>
            <Link href="/#faq">FAQ</Link>
            <Link href="/#aplikasi">Aplikasi SistemGedung</Link>
            <Link href="/demo#form-diskusi">Diskusikan kebutuhan</Link>
            <a href={demoAppUrl} target="_blank" rel="noopener noreferrer">Demo aplikasi ↗</a>
          </div>
        </details>
      </div>
    </header>
  );
}
