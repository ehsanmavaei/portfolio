import type { Metadata } from "next";
import { absoluteUrl, getMetadataBase } from "@/config/site-url";
import { landingPath, type LandingPage } from "@/seo/landing";

export function createLandingMetadata(page: LandingPage): Metadata {
  const path = landingPath(page.slug);
  const pageUrl = absoluteUrl(path);
  const image = {
    url: absoluteUrl(page.heroImage.src),
    width: page.heroImage.width,
    height: page.heroImage.height,
    alt: page.heroImage.alt,
  };

  return {
    metadataBase: getMetadataBase(),
    title: { absolute: page.title },
    description: page.description,
    alternates: {
      canonical: path,
    },
    openGraph: {
      title: page.title,
      description: page.description,
      url: pageUrl,
      siteName: "احسان ماوایی",
      type: "website",
      locale: "fa_IR",
      images: [image],
    },
    twitter: {
      card: "summary_large_image",
      title: page.title,
      description: page.description,
      images: [image.url],
    },
    robots: {
      index: true,
      follow: true,
    },
  };
}
