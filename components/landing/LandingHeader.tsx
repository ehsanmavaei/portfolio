"use client";

import Link from "next/link";
import { useState } from "react";
import {
  landingPages,
  landingPath,
  telegramUrl,
  type LandingSlug,
} from "@/seo/landing";

const navSlugs: LandingSlug[] = [
  "services",
  "website-design",
  "online-shop-design",
  "web-app-development",
  "cafe-restaurant-software",
  "hire-nextjs-developer",
];

export function LandingHeader({ current }: { current: LandingSlug }) {
  const [open, setOpen] = useState(false);

  return (
    <header className="landing-header">
      <div className="landing-wrap landing-header-inner">
        <Link href={landingPath("services")} className="landing-brand">
          احسان ماوایی
        </Link>
        <nav className="landing-nav" aria-label="خدمات">
          {navSlugs.map((slug) => (
            <Link
              key={slug}
              href={landingPath(slug)}
              aria-current={slug === current ? "page" : undefined}
            >
              {landingPages[slug].navLabel}
            </Link>
          ))}
        </nav>
        <a
          className="landing-btn landing-btn-primary landing-header-cta"
          href={telegramUrl}
          target="_blank"
          rel="noopener noreferrer"
        >
          تلگرام
        </a>
        <button
          type="button"
          className="landing-menu-btn"
          aria-expanded={open}
          aria-controls="landing-mobile-nav"
          onClick={() => setOpen((value) => !value)}
        >
          <span className="sr-only">{open ? "بستن منو" : "باز کردن منو"}</span>
          <span aria-hidden="true">{open ? "×" : "☰"}</span>
        </button>
      </div>
      {open ? (
        <nav
          id="landing-mobile-nav"
          className="landing-wrap landing-mobile-nav"
          aria-label="خدمات"
        >
          {navSlugs.map((slug) => (
            <Link
              key={slug}
              href={landingPath(slug)}
              aria-current={slug === current ? "page" : undefined}
              onClick={() => setOpen(false)}
            >
              {landingPages[slug].navLabel}
            </Link>
          ))}
        </nav>
      ) : null}
    </header>
  );
}
