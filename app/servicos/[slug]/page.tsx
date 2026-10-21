/* eslint-disable @next/next/no-img-element -- Fotografias locais com dimensões explícitas. */
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { services, whatsappUrl } from "../../site-content";
import { isServiceId, servicePages } from "../../service-pages";
import { workPhotos } from "../../work-photos";
import { Header } from "../../ui/header";
import { Footer } from "../../ui/footer";
import { PageBanner } from "../../ui/page-banner";
import { WaveDivider } from "../../ui/wave-divider";
import { WorkGallery } from "../../ui/work-gallery";
import "../../service-detail.css";

export const dynamicParams = false;

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  if (!isServiceId(slug)) return {};
  const page = servicePages[slug];
  return { title: page.seoTitle, description: page.seoDescription };
}

export default async function ServicePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  if (!isServiceId(slug)) notFound();
  const service = services.find((item) => item.id === slug)!;
  const page = servicePages[slug];
  const photos = page.galleryId
    .map((id) => workPhotos.find((photo) => photo.id === id))
    .filter((photo) => photo !== undefined);
  const hero = photos[0];
  const others = services.filter((item) => item.id !== slug);

  return (
    <>
      <Header />
      <main id="conteudo" tabIndex={-1}>
        <PageBanner eyebrow={service.category} title={service.title}>
          {page.bannerLead}
        </PageBanner>

        <section className="surface-white sd-intro">
          <div className="container sd-intro-grid">
            <div className="sd-intro-copy" data-reveal="left">
              <nav className="sd-crumbs" aria-label="Você está em">
                <Link href="/servicos">Serviços</Link>
                <span aria-hidden="true">/</span>
                <span aria-current="page">{service.navigationTitle}</span>
              </nav>
              {page.intro.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
              <p className="svc-note">{service.note}</p>
              <a
                className="button"
                href={whatsappUrl(service.message)}
                target="_blank"
                rel="noopener noreferrer"
                data-track="whatsapp"
                data-location="service-page"
                data-service={service.id}
              >
                {service.cta}
                <span aria-hidden="true">↗</span>
              </a>
            </div>
            {hero ? (
              <figure className="sd-hero-photo" data-reveal="right">
                <img
                  src={hero.src}
                  srcSet={hero.srcSet}
                  sizes="(max-width: 899px) 92vw, 460px"
                  width={hero.width}
                  height={hero.height}
                  alt={hero.alt}
                  decoding="async"
                />
                <figcaption>{hero.caption}</figcaption>
              </figure>
            ) : null}
          </div>
        </section>

        <WaveDivider from="white" to="paper" />
        <section className="sd-activities container section-space" aria-labelledby="sd-activities-title">
          <div className="title-block" data-reveal>
            <h2 id="sd-activities-title">{page.activitiesTitle}</h2>
            <span className="title-rule" aria-hidden="true" />
          </div>
          <ul className="sd-cards">
            {page.activities.map((activity, index) => (
              <li key={activity.title} data-reveal data-reveal-delay={index * 50}>
                <span className="sd-index" aria-hidden="true">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3>{activity.title}</h3>
                <p>{activity.description}</p>
              </li>
            ))}
          </ul>
        </section>

        <section className="surface-white sd-gallery-wrap">
          <div className="container">
            <WorkGallery
              photos={photos}
              title={page.galleryTitle}
              intro={page.galleryIntro}
            />
            <p className="sd-portfolio-link">
              <Link className="text-link" href="/portfolio">
                Ver o portfólio completo <span aria-hidden="true">→</span>
              </Link>
            </p>
          </div>
        </section>

        <section className="sd-split container section-space">
          <div data-reveal="left">
            <h2>{page.forWhomTitle}</h2>
            <span className="title-rule" aria-hidden="true" />
            <ul className="sd-list">
              {page.forWhom.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
          <div data-reveal="right">
            <h2>{page.howTitle}</h2>
            <span className="title-rule" aria-hidden="true" />
            <ol className="sd-steps">
              {page.how.map((step) => (
                <li key={step.title}>
                  <h3>{step.title}</h3>
                  <p>{step.description}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="surface-white sd-faq" aria-labelledby="sd-faq-title">
          <div className="container sd-faq-inner">
            <h2 id="sd-faq-title" data-reveal>
              Dúvidas sobre este serviço.
            </h2>
            <div className="faq-list">
              {page.faq.map((item, index) => (
                <details key={item.question} data-reveal data-reveal-delay={index * 40}>
                  <summary>
                    <span className="faq-number" aria-hidden="true">
                      0{index + 1}
                    </span>
                    <span>{item.question}</span>
                    <span className="faq-toggle" aria-hidden="true" />
                  </summary>
                  <p>{item.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="sd-cta container" aria-labelledby="sd-cta-title">
          <div className="sd-cta-box" data-reveal>
            <div>
              <h2 id="sd-cta-title">Vamos conversar sobre a sua demanda?</h2>
              <p>{service.start}</p>
            </div>
            <a
              className="button button-light"
              href={whatsappUrl(service.message)}
              target="_blank"
              rel="noopener noreferrer"
              data-track="whatsapp"
              data-location="service-page-cta"
              data-service={service.id}
            >
              Falar com a Alfa <span aria-hidden="true">↗</span>
            </a>
          </div>
          <nav className="sd-others" aria-label="Outros serviços">
            <span className="eyebrow">Outros serviços</span>
            {others.map((item) => (
              <Link key={item.id} href={`/servicos/${item.id}`}>
                {item.title} <span aria-hidden="true">→</span>
              </Link>
            ))}
          </nav>
        </section>
      </main>
      <Footer />
    </>
  );
}
