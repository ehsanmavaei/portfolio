import Image from "next/image";
import Link from "next/link";
import { LandingHeader } from "@/components/landing/LandingHeader";
import { serializeJsonLd } from "@/lib/structured-data";
import { buildLandingJsonLd } from "@/seo/landing-jsonld";
import {
  landingPages,
  landingPath,
  landingProjects,
  telegramUrl,
  type LandingPage,
} from "@/seo/landing";

const persianDigits = ["۱", "۲", "۳", "۴", "۵", "۶"];

export function LandingPageView({ page }: { page: LandingPage }) {
  const jsonLd = buildLandingJsonLd(page);

  return (
    <div className="landing-root font-fa">
      <a className="landing-skip" href="#landing-main">
        رفتن به محتوا
      </a>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }}
      />
      <LandingHeader current={page.slug} />
      <main id="landing-main">
        <section className="landing-hero">
          <div className="landing-wrap landing-hero-grid">
            <div>
              <h1>{page.h1}</h1>
              <p className="landing-lead">{page.lead}</p>
              <div className="landing-actions">
                <a
                  className="landing-btn landing-btn-primary"
                  href={telegramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  مشاوره رایگان در تلگرام
                </a>
                <a className="landing-btn landing-btn-secondary" href="#projects">
                  نمونه‌کارها
                </a>
              </div>
            </div>
            <div className="landing-hero-media">
              <Image
                src={page.heroImage.src}
                alt={page.heroImage.alt}
                width={page.heroImage.width}
                height={page.heroImage.height}
                priority
                unoptimized
              />
            </div>
          </div>
        </section>

        <section className="landing-section" id="services">
          <div className="landing-wrap">
            <h2>{page.servicesHeading}</h2>
            <div className="landing-grid landing-grid-3">
              {page.services.map((item) => (
                <article key={item.title} className="landing-card">
                  <h3>{item.title}</h3>
                  <p>{item.body}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="landing-section" id="projects">
          <div className="landing-wrap">
            <h2>{page.projectsHeading}</h2>
            <div
              className={`landing-grid ${page.projectIds.length > 2 ? "landing-grid-2" : "landing-grid-2"}`}
            >
              {page.projectIds.map((id) => {
                const project = landingProjects[id];
                return (
                  <article key={id} className="landing-card landing-project">
                    <Image
                      src={project.image.src}
                      alt={project.image.alt}
                      width={project.image.width}
                      height={project.image.height}
                      unoptimized
                    />
                    <h3>{project.name}</h3>
                    <p>{project.summary}</p>
                    <a
                      className="landing-live"
                      href={project.href}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      مشاهده نسخه زنده
                    </a>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        <section className="landing-section">
          <div className="landing-wrap landing-copy">
            <h2>{page.bodyHeading}</h2>
            {page.body.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </section>

        <section className="landing-section" id="process">
          <div className="landing-wrap">
            <h2>{page.processHeading}</h2>
            <div className="landing-steps">
              {page.process.map((step, index) => (
                <article key={step.title} className="landing-step">
                  <b>{persianDigits[index]}</b>
                  <strong>{step.title}</strong>
                  <p>{step.body}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="landing-section" id="pricing">
          <div className="landing-wrap">
            <h2>{page.priceHeading}</h2>
            <article className="landing-card">
              <p>{page.priceBody}</p>
            </article>
          </div>
        </section>

        <section className="landing-section landing-faq" id="faq">
          <div className="landing-wrap">
            <h2>{page.faqHeading}</h2>
            {page.faqs.map((item) => (
              <details key={item.question}>
                <summary>{item.question}</summary>
                <p>{item.answer}</p>
              </details>
            ))}
          </div>
        </section>

        <section className="landing-section">
          <div className="landing-wrap">
            <h2>صفحات مرتبط</h2>
            <div className="landing-related">
              {page.related.map((slug) => (
                <Link key={slug} href={landingPath(slug)}>
                  {landingPages[slug].navLabel}
                  {" · "}
                  {landingPages[slug].keyword}
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section className="landing-cta" id="contact">
          <div className="landing-wrap">
            <h2>{page.ctaHeading}</h2>
            <p>{page.ctaBody}</p>
            <a
              className="landing-btn landing-btn-primary"
              href={telegramUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              همین حالا در تلگرام پیام بدهید
            </a>
          </div>
        </section>
      </main>
      <footer className="landing-footer">
        <div className="landing-wrap">
          <p>© {new Date().getFullYear()} احسان ماوایی · طراحی سایت و نرم‌افزار تحت وب</p>
        </div>
      </footer>
      <div className="landing-sticky">
        <a
          className="landing-btn landing-btn-primary"
          href={telegramUrl}
          target="_blank"
          rel="noopener noreferrer"
        >
          مشاوره رایگان در تلگرام
        </a>
      </div>
    </div>
  );
}
