import { getTranslations, setRequestLocale } from "next-intl/server";
import type { Metadata } from "next";
import Image from "next/image";
import { hasLocale } from "next-intl";
import { Link } from "@/i18n/navigation";
import {
  getFeaturedVehicles,
  getHomePage,
  getVehicles,
  type MarketingPageDto,
} from "@/content";
import { LocaleText } from "@/components/cms/LocaleText";
import { PortableTextBody } from "@/components/cms/PortableTextBody";
import { VehicleCard } from "@/components/vehicles/VehicleCard";
import { routing, localeStaticParams, type Locale } from "@/i18n/routing";
import { buildPageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ locale: string }> };

export function generateStaticParams() {
  return localeStaticParams();
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) return {};
  const [tNav, tMeta] = await Promise.all([
    getTranslations({ locale, namespace: "nav" }),
    getTranslations({ locale, namespace: "metadata" }),
  ]);
  return buildPageMetadata(locale as Locale, {
    title: tNav("home"),
    description: tMeta("homeDescription"),
  });
}

export default async function HomePage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const contentLocale = locale as Locale;
  const t = await getTranslations({ locale, namespace: "home" });
  const cta = await getTranslations({ locale, namespace: "cta" });
  const nav = await getTranslations({ locale, namespace: "nav" });
  const vehiclesCopy = await getTranslations({ locale, namespace: "vehicles" });

  const cms = await getHomePage(contentLocale);
  const featured = await getFeaturedVehicles(contentLocale);
  const stock = await getVehicles(contentLocale);
  const makes = [...new Set(stock.map((vehicle) => vehicle.make))].sort();

  const page: MarketingPageDto = cms ?? {
    heroHeadline: { value: t("defaultHero"), usedFallback: false },
    heroSubheadline: { value: t("defaultSub"), usedFallback: false },
  };

  return (
    <main>
      <HomePanel
        page={page}
        latin={contentLocale === "en"}
        locale={contentLocale}
        catalogueLabel={cta("browseVehicles")}
        makes={makes}
        makeLabel={vehiclesCopy("filterMake")}
        allLabel={vehiclesCopy("filterAll")}
        searchLabel={t("search")}
      />
      {page.body ? (
        <section className="mx-auto max-w-prose px-page-gutter-mobile pb-section-y md:px-page-gutter-desktop">
          <PortableTextBody value={page.body} />
        </section>
      ) : null}
      <section className="border-t border-border">
        <div className="mx-auto max-w-content px-page-gutter-mobile py-section-y md:px-page-gutter-desktop min-[1264px]:px-page-gutter-wide">
          <h2 className="text-headline text-primary">{t("featuredTitle")}</h2>
          {featured.length ? (
            <div className="mt-4 grid gap-catalogue-gap bg-background sm:grid-cols-2 lg:grid-cols-4">
              {featured.map((vehicle) => (
                <VehicleCard
                  key={vehicle.slug}
                  vehicle={vehicle}
                  locale={contentLocale}
                />
              ))}
            </div>
          ) : (
            <p className="mt-4 text-body text-on-surface-muted">
              {t("featuredEmpty")}{" "}
              <Link href="/vehicles" className="text-primary hover:underline">
                {cta("viewAllVehicles")}
              </Link>
            </p>
          )}
        </div>
      </section>
      <section className="border-t border-border">
        <ul className="mx-auto grid max-w-content gap-catalogue-gap px-page-gutter-mobile py-section-y sm:grid-cols-2 md:px-page-gutter-desktop lg:grid-cols-4 min-[1264px]:px-page-gutter-wide">
          {(
            [
              ["/vehicles", nav("vehicles")],
              ["/services", nav("services")],
              ["/about", nav("about")],
              ["/contact", nav("contact")],
            ] as const
          ).map(([href, label]) => (
            <li key={href}>
              <Link
                href={href}
                className="flex min-h-tap items-center justify-center rounded-container border border-border bg-surface px-3 text-body font-semibold text-primary hover:border-border-strong"
              >
                {label}
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}

function HomePanel({
  page,
  latin,
  locale,
  catalogueLabel,
  makes,
  makeLabel,
  allLabel,
  searchLabel,
}: {
  page: MarketingPageDto;
  latin: boolean;
  locale: Locale;
  catalogueLabel: string;
  makes: string[];
  makeLabel: string;
  allLabel: string;
  searchLabel: string;
}) {
  const hasPhoto = Boolean(page.heroImage?.url);
  return (
    <section className="bg-on-background">
      <div className="mx-auto max-w-content px-page-gutter-mobile py-section-y md:px-page-gutter-desktop min-[1264px]:px-page-gutter-wide">
        <div className="overflow-hidden rounded-2xl bg-primary p-6 text-on-primary">
          <div
            className={`grid items-center gap-catalogue-gap${hasPhoto ? " md:grid-cols-2" : ""}`}
          >
            {page.heroImage?.url ? (
              <div className="relative aspect-[16/10] overflow-hidden rounded-container md:order-2">
                <Image
                  src={page.heroImage.url}
                  alt={page.heroImage.alt ?? page.heroHeadline.value}
                  fill
                  priority
                  className="object-cover"
                  sizes="(min-width: 768px) 50vw, 100vw"
                />
              </div>
            ) : null}
            <div className="md:order-1">
              {page.eyebrow ? (
                <p className={latin ? "text-label uppercase tracking-wide" : "text-label"}>
                  {page.eyebrow.value}
                </p>
              ) : null}
              <h1 className="mt-2 text-display-mobile md:text-display">
                {page.heroHeadline.value}
              </h1>
              {page.heroSubheadline ? (
                <LocaleText
                  value={page.heroSubheadline}
                  className="mt-2 max-w-prose text-body"
                />
              ) : null}
              <Link
                href="/vehicles"
                className="mt-4 inline-flex min-h-tap items-center justify-center rounded-md bg-accent px-3 text-body-sm font-semibold text-on-accent hover:bg-accent-hover"
              >
                {catalogueLabel}
              </Link>
            </div>
          </div>
          <form
            method="get"
            action={`/${locale}/vehicles`}
            className="mt-4 flex flex-col gap-3 border-t border-on-primary/20 pt-4 sm:flex-row sm:items-end"
          >
            <label className="flex min-w-0 flex-1 flex-col gap-1">
              <span className="text-label">{makeLabel}</span>
              <select name="make" className="field-select w-full text-body-sm" defaultValue="">
                <option value="">{allLabel}</option>
                {makes.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </label>
            <button
              type="submit"
              className="inline-flex min-h-tap items-center justify-center rounded-md bg-accent px-3 text-body-sm font-semibold text-on-accent hover:bg-accent-hover"
            >
              {searchLabel}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}