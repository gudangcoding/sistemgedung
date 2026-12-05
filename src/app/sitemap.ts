import type { MetadataRoute } from "next";
import { articles } from "@/content/articles";
import berita from "@/content/berita.json";
import { appImages, artikelOgImage, beritaOgImage, serviceImages, solutionImages } from "@/lib/media";
import { contentUpdatedAt, siteUrl } from "@/lib/site";

const staticPages: { path: string; priority: number; changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"]; lastModified?: string; images?: string[] }[] = [
  { path: "", priority: 1, changeFrequency: "weekly", lastModified: "2026-12-05T08:00:00+07:00", images: [appImages.tenant, appImages.webPortal, appImages.support] },
  { path: "/aplikasi-building-management", priority: 0.95, changeFrequency: "monthly", lastModified: "2026-12-05T08:00:00+07:00", images: [appImages.webPortal, appImages.tenant] },
  { path: "/aplikasi-manajemen-gedung", priority: 0.9, changeFrequency: "monthly", lastModified: "2026-12-05T08:00:00+07:00", images: [solutionImages.perkantoran] },
  { path: "/software-building-management", priority: 0.9, changeFrequency: "monthly", lastModified: "2026-12-05T08:00:00+07:00", images: [serviceImages.software] },
  { path: "/aplikasi-pengelolaan-apartemen", priority: 0.9, changeFrequency: "monthly", lastModified: "2026-12-05T08:00:00+07:00", images: [appImages.tenant, solutionImages.apartemen] },
  { path: "/aplikasi-maintenance-gedung", priority: 0.9, changeFrequency: "monthly", lastModified: "2026-12-05T08:00:00+07:00", images: [appImages.support] },
  { path: "/sistem-billing-apartemen", priority: 0.9, changeFrequency: "monthly", lastModified: "2026-12-05T08:00:00+07:00", images: [appImages.tenant, solutionImages.apartemen] },
  { path: "/software-billing-apartemen", priority: 0.9, changeFrequency: "monthly", lastModified: "2026-12-05T08:00:00+07:00", images: [appImages.tenant] },
  { path: "/aplikasi-portal-tenant", priority: 0.9, changeFrequency: "monthly", lastModified: "2026-12-05T08:00:00+07:00", images: [appImages.tenant] },
  { path: "/aplikasi-tenant-apartemen", priority: 0.9, changeFrequency: "monthly", lastModified: "2026-12-05T08:00:00+07:00", images: [appImages.tenant] },
  { path: "/aplikasi-engineering-gedung", priority: 0.9, changeFrequency: "monthly", lastModified: "2026-12-05T08:00:00+07:00", images: [appImages.support] },
  { path: "/aplikasi-housekeeping", priority: 0.9, changeFrequency: "monthly", lastModified: "2026-12-05T08:00:00+07:00", images: [serviceImages.operasional] },
  { path: "/aplikasi-security-gedung", priority: 0.9, changeFrequency: "monthly", lastModified: "2026-12-05T08:00:00+07:00", images: [serviceImages.operasional] },
  { path: "/aplikasi-pengelolaan-aset", priority: 0.9, changeFrequency: "monthly", lastModified: "2026-12-05T08:00:00+07:00", images: [appImages.webPortal] },
  { path: "/jasa-pembuatan-aplikasi-gedung", priority: 0.9, changeFrequency: "monthly", lastModified: "2026-12-05T08:00:00+07:00", images: [serviceImages.software] },
  { path: "/layanan/software", priority: 0.9, changeFrequency: "monthly", lastModified: "2026-11-04T08:00:00+07:00", images: [serviceImages.software, appImages.tenant] },
  { path: "/aplikasi-pengelolaan-gedung", priority: 0.9, changeFrequency: "monthly", lastModified: "2026-12-04T08:00:00+07:00", images: [solutionImages.apartemen] },
  { path: "/software-pengelolaan-gedung", priority: 0.9, changeFrequency: "monthly", lastModified: "2026-12-04T08:00:00+07:00", images: [solutionImages.apartemen] },
  { path: "/layanan/operasional", priority: 0.8, changeFrequency: "monthly", lastModified: "2026-12-05T08:00:00+07:00", images: [serviceImages.operasional] },
  { path: "/sewa-aplikasi-manajemen-gedung", priority: 0.9, changeFrequency: "monthly", lastModified: "2026-11-04T08:00:00+07:00", images: [serviceImages.software] },
  { path: "/fitur/tagihan-ipl-apartemen", priority: 0.8, changeFrequency: "monthly", lastModified: "2026-11-04T08:00:00+07:00", images: [appImages.tenant] },
  { path: "/fitur/pencatatan-meter-gedung", priority: 0.8, changeFrequency: "monthly", lastModified: "2026-11-04T08:00:00+07:00", images: [serviceImages.software] },
  { path: "/fitur/keluhan-penghuni-apartemen", priority: 0.8, changeFrequency: "monthly", lastModified: "2026-11-04T08:00:00+07:00", images: [appImages.tenant] },
  { path: "/harga", priority: 0.9, changeFrequency: "monthly", lastModified: "2026-12-05T08:00:00+07:00", images: [appImages.webPortal] },
  { path: "/solusi", priority: 0.8, changeFrequency: "monthly", lastModified: "2026-12-05T08:00:00+07:00", images: [solutionImages.perkantoran, appImages.tenant] },
  { path: "/solusi/apartemen", priority: 0.8, changeFrequency: "monthly", lastModified: "2026-11-04T08:00:00+07:00", images: [appImages.tenant, solutionImages.apartemen] },
  { path: "/software-pengelolaan-apartemen", priority: 0.9, changeFrequency: "monthly", lastModified: "2026-11-25T08:00:00+07:00", images: [solutionImages.apartemen] },
  { path: "/solusi/perkantoran", priority: 0.8, changeFrequency: "monthly", lastModified: "2026-12-05T08:00:00+07:00", images: [solutionImages.perkantoran] },
  { path: "/artikel", priority: 0.8, changeFrequency: "weekly", lastModified: "2026-12-05T08:00:00+07:00" },
  { path: "/berita", priority: 0.8, changeFrequency: "weekly", lastModified: "2026-12-05T08:00:00+07:00" },
];

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...staticPages.map((page) => ({
      url: new URL(page.path, siteUrl).toString(),
      lastModified: page.lastModified ?? contentUpdatedAt,
      changeFrequency: page.changeFrequency,
      priority: page.priority,
      ...(page.images ? { images: page.images.map((image) => new URL(image, siteUrl).toString()) } : {}),
    })),
    ...articles.map((article) => ({
      url: new URL(`/artikel/${article.slug}`, siteUrl).toString(),
      lastModified: contentUpdatedAt,
      changeFrequency: "monthly" as const,
      priority: 0.7,
      images: [new URL(artikelOgImage(article.slug, article.imageSlug), siteUrl).toString()],
    })),
    ...berita.map((article) => ({
      url: new URL(`/berita/${article.slug}`, siteUrl).toString(),
      lastModified: contentUpdatedAt,
      changeFrequency: "monthly" as const,
      priority: 0.7,
      images: [new URL(beritaOgImage(article.slug), siteUrl).toString()],
    })),
  ];
}
