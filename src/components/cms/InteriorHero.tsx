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

  return (
    <section className="relative">
      {image?.url ? (
        <Image
          src={image.url}
          alt={image.alt ?? title}
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
      ) : null}
      <div className="relative mx-auto max-w-content px-page-gutter-mobile py-section-y md:px-page-gutter-desktop min-[1264px]:px-page-gutter-wide">
        <nav aria-label={t("breadcrumb")}>
          <ol className="flex flex-wrap items-center gap-2 text-body-sm text-on-surface-muted">
            <li>
              <Link href="/" className="hover:text-primary">
                {t("home")}
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li aria-current="page">{title}</li>
          </ol>
        </nav>
        <h1 className="mt-2 text-display-mobile text-primary md:text-display">
          <span className={latin ? "uppercase tracking-wide" : undefined}>
            {title}
          </span>
          <FallbackChip show={usedFallback} />
        </h1>
        {subheadline ? (
          <LocaleText
            value={subheadline}
            className="mt-2 max-w-prose text-body text-on-surface-muted"
          />
        ) : null}
      </div>
    </section>
  );
}
