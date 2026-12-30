import { notFound } from "next/navigation";
import { LandingPageView } from "@/components/landing/LandingPageView";
import { createLandingMetadata } from "@/seo/landing-metadata";
import {
  getLandingPage,
  landingSlugs,
} from "@/seo/landing";

export const dynamicParams = false;

type PageProps = {
  params: Promise<{ locale: string; slug: string }>;
};

export function generateStaticParams() {
  return landingSlugs.map((slug) => ({ locale: "fa", slug }));
}

export async function generateMetadata({ params }: PageProps) {
  const { locale, slug } = await params;
  if (locale !== "fa") {
    return {};
  }
  const page = getLandingPage(slug);
  if (!page) {
    return {};
  }
  return createLandingMetadata(page);
}

export default async function LandingRoutePage({ params }: PageProps) {
  const { locale, slug } = await params;

  if (locale !== "fa") {
    notFound();
  }

  const page = getLandingPage(slug);
  if (!page) {
    notFound();
  }

  return <LandingPageView page={page} />;
}
