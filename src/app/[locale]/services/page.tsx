import { getTranslations, setRequestLocale } from "next-intl/server";
import type { Metadata } from "next";
import Image from "next/image";
import { hasLocale } from "next-intl";
import { getServicesPage, type ServiceItemDto } from "@/content";
import { InteriorHero } from "@/components/cms/InteriorHero";
import { LocaleText } from "@/components/cms/LocaleText";
import { PortableTextBody } from "@/components/cms/PortableTextBody";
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
    path: "services",
    title: tNav("services"),
    description: tMeta("servicesDescription"),
  });
}

export default async function ServicesPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const page = await getServicesPage(locale as Locale);
  const t = await getTranslations({ locale, namespace: "nav" });

  if (!page) {
    return (
      <main>
        <InteriorHero locale={locale as Locale} title={t("services")} />
        <p className="mx-auto max-w-content px-page-gutter-mobile py-section-y text-body text-on-surface-muted md:px-page-gutter-desktop min-[1264px]:px-page-gutter-wide">
          Content coming soon.
        </p>
      </main>
    );
  }

  return (
    <main>
      <InteriorHero
        locale={locale as Locale}
        title={page.heroHeadline.value}
        usedFallback={page.heroHeadline.usedFallback}
        subheadline={page.heroSubheadline}
        image={page.heroImage}
      />
      {page.body ? (
        <section className="mx-auto max-w-prose px-page-gutter-mobile pb-8 md:px-page-gutter-desktop">
          <PortableTextBody value={page.body} />
        </section>
      ) : null}
      {page.services[0] ? <ServiceLeadBand service={page.services[0]} /> : null}
      {page.services.length > 1 ? (
        <section className="border-t border-border">
          <div className="mx-auto grid max-w-content gap-catalogue-gap px-page-gutter-mobile py-section-y md:grid-cols-3 md:px-page-gutter-desktop min-[1264px]:px-page-gutter-wide">
            {page.services.slice(1).map((service) => (
              <article
                key={service.key}
                className="rounded-container border border-border bg-surface p-card-padding"
              >
                <h2 className="text-title text-primary">{service.title.value}</h2>
                <LocaleText
                  value={service.body}
                  className="mt-2 text-body text-on-surface"
                />
              </article>
            ))}
          </div>
        </section>
      ) : null}
    </main>
  );
}

function ServiceLeadBand({ service }: { service: ServiceItemDto }) {
  return (
    <section className="border-t border-border">
      <div className="mx-auto grid max-w-content items-center gap-catalogue-gap px-page-gutter-mobile py-section-y md:grid-cols-2 md:px-page-gutter-desktop min-[1264px]:px-page-gutter-wide">
        {service.image?.url ? (
          <div className="relative aspect-[16/10] overflow-hidden rounded-container">
            <Image
              src={service.image.url}
              alt={service.image.alt ?? service.title.value}
              fill
              className="object-cover"
              sizes="(min-width: 768px) 50vw, 100vw"
            />
          </div>
        ) : null}
        <div>
          <h2 className="text-title text-primary">{service.title.value}</h2>
          <LocaleText
            value={service.body}
            className="mt-2 max-w-prose text-body text-on-surface"
          />
        </div>
      </div>
    </section>
  );
}