import Image from "next/image";
import Link from "next/link";
import { Eyebrow } from "@/components/eyebrow";
import {
  breadcrumbJsonLd,
  demoAppUrl,
  faqJsonLd,
  serializeJsonLd,
  siteName,
  siteOrigin,
  webPageJsonLd,
} from "@/lib/site";

type FaqItem = { question: string; answer: string };
type RelatedLink = { href: string; label: string };
type HighlightBlock = { tag: string; title: string; description: string; points: string[] };

export type SeoLandingContent = {
  path: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  eyebrow: string;
  h1: string;
  lead: string;
  breadcrumbParent: { name: string; path: string };
  breadcrumbLabel: string;
  image: string;
  imageAlt: string;
  serviceType: string;
  audienceType: string;
  primaryCtaLabel?: string;
  secondaryCta?: { href: string; label: string; external?: boolean };
  capabilitiesEyebrow: string;
  capabilitiesTitle: string;
  capabilitiesIntro: string;
  capabilities: { title: string; description: string }[];
  highlightsEyebrow: string;
  highlightsTitle: string;
  highlightsIntro: string;
  highlights: HighlightBlock[];
  stepsEyebrow: string;
  stepsTitle: string;
  stepsIntro: string;
  steps: { title: string; description: string }[];
  relatedHeading: string;
  relatedLinks: RelatedLink[];
  faqs: FaqItem[];
  note: string;
  finalEyebrow: string;
  finalTitle: string;
};

export function SeoLandingPage({ content }: { content: SeoLandingContent }) {
  const serviceJsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${siteOrigin}${content.path}/#service`,
    name: content.title,
    serviceType: content.serviceType,
    description: content.metaDescription,
    url: `${siteOrigin}${content.path}`,
    image: `${siteOrigin}${content.image}`,
    provider: { "@id": `${siteOrigin}/#organization` },
    areaServed: { "@type": "Country", name: "Indonesia" },
    audience: { "@type": "BusinessAudience", audienceType: content.audienceType },
  };

  return (
    <article>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: serializeJsonLd(
            webPageJsonLd({
              path: content.path,
              title: `${content.metaTitle} | ${siteName}`,
              description: content.metaDescription,
              imagePath: content.image,
            }),
          ),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(serviceJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: serializeJsonLd(
            breadcrumbJsonLd([
              { name: "Beranda", path: "/" },
              content.breadcrumbParent,
              { name: content.breadcrumbLabel, path: content.path },
            ]),
          ),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(faqJsonLd(content.faqs)) }}
      />

      <section className="inner-hero">
        <div className="container">
          <div className="article-breadcrumb">
            <Link href="/">Beranda</Link>
            <span>/</span>
            <Link href={content.breadcrumbParent.path}>{content.breadcrumbParent.name}</Link>
            <span>/</span>
            <span>{content.breadcrumbLabel}</span>
          </div>
          <Eyebrow>{content.eyebrow}</Eyebrow>
          <h1>{content.h1}</h1>
          <p className="inner-lead">{content.lead}</p>
          <div className="page-visual">
            <Image
              src={content.image}
              alt={content.imageAlt}
              width={1600}
              height={893}
              sizes="(max-width: 1180px) 100vw, 1180px"
              priority
            />
          </div>
          <div className="go-live-actions">
            <Link className="button button-dark" href="/demo">
              {content.primaryCtaLabel ?? "Jadwalkan demo & diskusi"} <span>↗</span>
            </Link>
            {content.secondaryCta ? (
              content.secondaryCta.external ? (
                <a
                  className="text-link"
                  href={content.secondaryCta.href}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {content.secondaryCta.label} <span>↗</span>
                </a>
              ) : (
                <Link className="text-link" href={content.secondaryCta.href}>
                  {content.secondaryCta.label} <span>→</span>
                </Link>
              )
            ) : (
              <a className="text-link" href={demoAppUrl} target="_blank" rel="noopener noreferrer">
                Buka demo live <span>↗</span>
              </a>
            )}
          </div>
        </div>
      </section>

      <section className="section capability-section">
        <div className="container">
          <div className="section-heading">
            <div>
              <Eyebrow>{content.capabilitiesEyebrow}</Eyebrow>
              <h2>{content.capabilitiesTitle}</h2>
            </div>
            <p>{content.capabilitiesIntro}</p>
          </div>
          <div className="capability-grid">
            {content.capabilities.map((item, index) => (
              <article className="capability-card" key={item.title}>
                <span className="card-number">
                  0{index + 1} / 0{content.capabilities.length}
                </span>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </article>
            ))}
          </div>
          <p className="pricing-term">{content.note}</p>
        </div>
      </section>

      <section className="section tech-section">
        <div className="container">
          <div className="section-heading">
            <div>
              <Eyebrow>{content.highlightsEyebrow}</Eyebrow>
              <h2>{content.highlightsTitle}</h2>
            </div>
            <p>{content.highlightsIntro}</p>
          </div>
          <div className="landing-highlight-grid">
            {content.highlights.map((block) => (
              <article className="landing-highlight-card" key={block.title}>
                <span>{block.tag}</span>
                <h3>{block.title}</h3>
                <p>{block.description}</p>
                <ul>
                  {block.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section go-live-section">
        <div className="container">
          <div className="section-heading go-live-heading">
            <div>
              <Eyebrow>{content.stepsEyebrow}</Eyebrow>
              <h2>{content.stepsTitle}</h2>
            </div>
            <p>{content.stepsIntro}</p>
          </div>
          <div className="go-live-grid">
            {content.steps.map((step, index) => (
              <article className="go-live-step" key={step.title}>
                <span>0{index + 1}</span>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </article>
            ))}
          </div>
          <div className="services-editorial">
            <div>
              <Eyebrow>TOPIK &amp; MODUL TERKAIT</Eyebrow>
              <h3>{content.relatedHeading}</h3>
            </div>
            <div className="feature-related-links">
              {content.relatedLinks.map((link) => (
                <Link className="text-link" href={link.href} key={link.href}>
                  {link.label} <span>→</span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section faq-section" id="faq">
        <div className="container faq-layout">
          <div>
            <Eyebrow>PERTANYAAN UMUM</Eyebrow>
            <h2>
              Hal yang sering
              <br />
              <span>ditanyakan pengelola.</span>
            </h2>
            <p>Masih perlu memastikan kecocokan alur atau opsi white-label? Diskusikan bersama tim kami.</p>
            <Link className="text-link" href="/demo">
              Ajukan pertanyaan <span>→</span>
            </Link>
          </div>
          <div className="faq-list">
            {content.faqs.map((faq) => (
              <details key={faq.question}>
                <summary>
                  {faq.question}
                  <span>＋</span>
                </summary>
                <p>{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="section final-cta-section">
        <div className="container">
          <Eyebrow>{content.finalEyebrow}</Eyebrow>
          <h2>{content.finalTitle}</h2>
          <p className="inner-lead">{content.metaDescription}</p>
          <div className="go-live-actions">
            <Link className="button button-dark" href="/demo">
              Diskusikan kebutuhan <span>↗</span>
            </Link>
            <Link className="text-link" href="/harga">
              Lihat paket &amp; harga <span>→</span>
            </Link>
          </div>
        </div>
      </section>
    </article>
  );
}
