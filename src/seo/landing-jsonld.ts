import { absoluteUrl } from "@/config/site-url";
import { site } from "@/config/site";
import {
  landingPath,
  landingProjects,
  type LandingPage,
} from "@/seo/landing";

export function buildLandingJsonLd(page: LandingPage) {
  const pageUrl = absoluteUrl(landingPath(page.slug));
  const personId = `${absoluteUrl("/fa/")}#person`;
  const serviceId = `${pageUrl}#service`;

  const person = {
    "@type": "Person",
    "@id": personId,
    name: "احسان ماوایی",
    alternateName: ["Ehsan Mavaei", "احسان مواعی", "احسان معوایی"],
    url: absoluteUrl("/fa/"),
    image: absoluteUrl(site.photoPath),
    jobTitle: "توسعه‌دهنده فول‌استک",
    knowsAbout: [
      "React",
      "Next.js",
      "TypeScript",
      "Node.js",
      "PostgreSQL",
      "MongoDB",
      "طراحی سایت",
    ],
    sameAs: [site.github, site.instagram].filter(Boolean),
    nationality: "IR",
  };

  const service = {
    "@type": "Service",
    "@id": serviceId,
    name: page.serviceType,
    serviceType: page.serviceType,
    description: page.description,
    url: pageUrl,
    inLanguage: "fa-IR",
    provider: { "@id": personId },
    areaServed: {
      "@type": "Country",
      name: "Iran",
    },
    availableChannel: {
      "@type": "ServiceChannel",
      serviceUrl: "https://t.me/+989363310730",
    },
  };

  const faq = {
    "@type": "FAQPage",
    "@id": `${pageUrl}#faq`,
    mainEntity: page.faqs.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };

  const breadcrumbs = {
    "@type": "BreadcrumbList",
    itemListElement:
      page.slug === "services"
        ? [
            {
              "@type": "ListItem",
              position: 1,
              name: "احسان ماوایی",
              item: absoluteUrl("/fa/"),
            },
            {
              "@type": "ListItem",
              position: 2,
              name: "خدمات",
              item: pageUrl,
            },
          ]
        : [
            {
              "@type": "ListItem",
              position: 1,
              name: "خدمات",
              item: absoluteUrl("/fa/services/"),
            },
            {
              "@type": "ListItem",
              position: 2,
              name: page.navLabel,
              item: pageUrl,
            },
          ],
  };

  const projects = page.projectIds.map((id) => {
    const project = landingProjects[id];
    return {
      "@type": "CreativeWork",
      name: project.name,
      url: project.href,
      description: project.summary,
      creator: { "@id": personId },
    };
  });

  return {
    "@context": "https://schema.org",
    "@graph": [person, service, faq, breadcrumbs, ...projects],
  };
}
