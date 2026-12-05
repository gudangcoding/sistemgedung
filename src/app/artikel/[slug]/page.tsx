import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Eyebrow } from "@/components/eyebrow";
import { articles } from "@/content/articles";
import { artikelImage, artikelOgImage } from "@/lib/media";
import { articleJsonLd, breadcrumbJsonLd, contentPublishedAt, contentUpdatedAt, serializeJsonLd } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return articles.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const article = articles.find((item) => item.slug === slug);
  if (!article) return {};
  const image = artikelOgImage(article.slug, article.imageSlug);
  return {
    title: article.title,
    description: article.summary,
    keywords: article.keywords,
    alternates: { canonical: `/artikel/${article.slug}` },
    openGraph: {
      title: article.title,
      description: article.summary,
      type: "article",
      url: `/artikel/${article.slug}`,
      publishedTime: contentPublishedAt,
      modifiedTime: contentUpdatedAt,
      images: [{ url: image, width: 1200, height: 630, alt: article.title }],
    },
    twitter: {
      card: "summary_large_image",
      title: article.title,
      description: article.summary,
      images: [image],
    },
  };
}

export default async function ArticlePage({ params }: Props) {
  const { slug } = await params;
  const article = articles.find((item) => item.slug === slug);
  if (!article) notFound();

  const explicitRelated = (article.relatedArticles ?? [])
    .map((item) => {
      const target = articles.find((entry) => entry.slug === item.slug);
      return target ? { ...target, customLabel: item.label } : undefined;
    })
    .filter((entry): entry is NonNullable<typeof entry> => entry !== undefined);
  const fallbackRelated = articles
    .filter((item) => item.slug !== article.slug && !explicitRelated.some((r) => r.slug === item.slug))
    .slice(0, Math.max(0, 2 - explicitRelated.length))
    .map((entry) => ({ ...entry, customLabel: entry.title }));
  const otherArticles = [...explicitRelated, ...fallbackRelated];

  return (
    <article className="article-detail">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: serializeJsonLd(
            articleJsonLd({
              title: article.title,
              description: article.summary,
              path: `/artikel/${article.slug}`,
              imagePath: artikelOgImage(article.slug, article.imageSlug),
              section: article.category,
              keywords: article.keywords,
            }),
          ),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: serializeJsonLd(
            breadcrumbJsonLd([
              { name: "Beranda", path: "/" },
              { name: "Artikel", path: "/artikel" },
              { name: article.title, path: `/artikel/${article.slug}` },
            ]),
          ),
        }}
      />
      <div className="container">
        <div className="article-breadcrumb"><Link href="/">Beranda</Link><span>/</span><Link href="/artikel">Artikel</Link><span>/</span><span>{article.category}</span></div>
        <div className="article-detail-heading">
          <Eyebrow>{article.category}</Eyebrow>
          <h1>{article.title}</h1>
          <p>{article.summary}</p>
          <span className="article-reading">{article.readTime} baca · Panduan evergreen</span>
        </div>
        <figure className="article-hero-media">
          <Image
            src={artikelImage(article.slug, article.imageSlug)}
            alt={`Ilustrasi ${article.category}: ${article.title}`}
            width={1200}
            height={630}
            sizes="(max-width: 1180px) 100vw, 1180px"
            priority
          />
        </figure>
        <div className="article-layout">
          <aside><span>DALAM ARTIKEL INI</span>{article.sections.map((section, i) => <a href={`#bagian-${i + 1}`} key={section.heading}>{section.heading}</a>)}</aside>
          <div className="article-body">
            {article.sections.map((section, i) => (
              <section id={`bagian-${i + 1}`} key={section.heading}>
                <h2>{section.heading}</h2>
                {section.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
                {section.bullets && <ul>{section.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}</ul>}
              </section>
            ))}
            <div className="article-note">Informasi ini bersifat panduan umum. Sesuaikan keputusan dengan kondisi gedung, panduan teknis, dan ketentuan yang berlaku.</div>
            <div className="feature-related-links">
              {article.relatedSolutions?.map((link) => (
                <Link className="text-link" href={link.href} key={link.href}>{link.label} <span>→</span></Link>
              ))}
              <Link className="text-link" href="/aplikasi-building-management">Pelajari aplikasi building management <span>→</span></Link>
              <Link className="text-link" href="/demo">Jadwalkan demo gratis <span>↗</span></Link>
            </div>
          </div>
        </div>
        {otherArticles.length > 0 && (
          <section className="read-also">
            <div className="section-heading"><div><Eyebrow>PANDUAN LAINNYA</Eyebrow><h2>Baca juga.</h2></div><Link className="text-link" href="/artikel">Semua artikel <span>→</span></Link></div>
            <div className="read-also-grid">
              {otherArticles.map((related) => (
                <Link className="read-also-card" href={`/artikel/${related.slug}`} key={related.slug}>
                  <span>{related.category}</span>
                  <h3>{related.customLabel}</h3>
                  <p>{related.summary}</p>
                  <b>Baca panduan <span>↗</span></b>
                </Link>
              ))}
            </div>
          </section>
        )}
      </div>
    </article>
  );
}
