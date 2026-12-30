import type { MetadataRoute } from "next";
import { getSiteOrigin, locales } from "@/config/site";
import { localeAlternates } from "@/lib/structured-data";
import { landingPath, landingSlugs } from "@/seo/landing";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const origin = getSiteOrigin();
  const lastModified = new Date();
  const languages = localeAlternates();

  const portfolioEntries = locales.map((locale) => ({
    url: `${origin}/${locale}/`,
    lastModified,
    changeFrequency: "monthly" as const,
    priority: locale === "en" ? 1 : 0.9,
    alternates: {
      languages,
    },
  }));

  const landingEntries = landingSlugs.map((slug) => ({
    url: `${origin}${landingPath(slug)}`,
    lastModified,
    changeFrequency: "monthly" as const,
    priority: slug === "services" ? 0.8 : 0.7,
  }));

  return [...portfolioEntries, ...landingEntries];
}
