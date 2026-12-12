import "server-only";

import { mapMarketingPage } from "./marketing-page";
import { resolveLocalizedField } from "./locale";
import { sanityFetch } from "./sanity-fetch";
import type { ContentLocale, LocalizedField, MarketingPageDto } from "./types";

const PAGE_FIELDS = `{
  heroHeadline,
  heroSubheadline,
  body,
  heroImage {
    alt,
    asset->{url}
  },
  enquiryIntro
}`;

async function getMarketingSingleton(
  type: string,
  locale: ContentLocale,
): Promise<MarketingPageDto | null> {
  const doc = await sanityFetch<Record<string, unknown> | null>(
    `*[_type == $type][0]${PAGE_FIELDS}`,
    { type },
  );
  return mapMarketingPage(doc, locale);
}

export async function getHomePage(
  locale: ContentLocale,
): Promise<MarketingPageDto | null> {
  const doc = await sanityFetch<
    (Parameters<typeof mapMarketingPage>[0] & {
      eyebrow?: LocalizedField<string>;
    }) | null
  >(`*[_type == "homePage"][0]{
    heroHeadline,
    heroSubheadline,
    body,
    eyebrow,
    heroImage { alt, asset->{url} },
    enquiryIntro
  }`);
  const base = mapMarketingPage(doc, locale);
  if (!base) return null;
  const eyebrow = resolveLocalizedField(doc?.eyebrow, locale);
  const eyebrowText = eyebrow?.value.trim();
  return {
    ...base,
    ...(eyebrow && eyebrowText ? { eyebrow: { ...eyebrow, value: eyebrowText } } : {}),
  };
}

export function getAboutPage(locale: ContentLocale) {
  return getMarketingSingleton("aboutPage", locale);
}

export function getContactPage(locale: ContentLocale) {
  return getMarketingSingleton("contactPage", locale);
}