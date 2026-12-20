import Image from "next/image";
import { getTranslations } from "next-intl/server";
import type { ImageDto, LocalizedValue } from "@/content";
import type { Locale } from "@/i18n/routing";
import { Link } from "@/i18n/navigation";
import { FallbackChip } from "./FallbackChip";
import { LocaleText } from "./LocaleText";

type Props = {
  locale: Locale;
  title: string;
  usedFallback?: boolean;
  subheadline?: LocalizedValue<string>;
  image?: ImageDto;
};

export async function InteriorHero({
  locale,
  title,
  usedFallback = false,
  subheadline,
  image,
}: Props) {
  const t = await getTranslations({ locale, namespace: "nav" });
  const latin = locale === "en";
  const onPhoto = Boolean(image?.url);
  const crumbClass = onPhoto
    ? "text-body-sm text-on-primary/80"
    : "text-body-sm text-on-surface-muted";
  const homeLinkClass = onPhoto
    ? "hover:text-on-primary"
    : "hover:text-primary";
  const titleClass = onPhoto
    ? "mt-2 text-display-mobile text-on-primary md:text-display"
    : "mt-2 text-display-mobile text-primary md:text-display";
  const subClass = onPhoto
    ? "mt-2 max-w-prose text-body text-on-primary/80"
    : "mt-2 max-w-prose text-body text-on-surface-muted";

  return (
    <section className="relative">
      {image?.url ? (
        <>
          <Image
            src={image.url}
            alt={image.alt ?? title}
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-on-background/40" aria-hidden />
        </>
      ) : null}
      <div
        className={`relative mx-auto max-w-content px-page-gutter-mobile pb-section-y md:px-page-gutter-desktop min-[1264px]:px-page-gutter-wide ${
          onPhoto
            ? "pt-[calc(theme(spacing.header)+theme(spacing.section-y))]"
            : "pt-header"
        }`}
      >
        <nav aria-label={t("breadcrumb")}>
          <ol className={`flex flex-wrap items-center gap-2 ${crumbClass}`}>
            <li>
              <Link href="/" className={homeLinkClass}>
                {t("home")}
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li aria-current="page">{title}</li>
          </ol>
        </nav>
        <h1 className={titleClass}>
          <span className={latin ? "uppercase tracking-wide" : undefined}>
            {title}
          </span>
          <FallbackChip show={usedFallback} />
        </h1>
        {subheadline ? (
          <LocaleText value={subheadline} className={subClass} />
        ) : null}
      </div>
    </section>
  );
}
