import Image from "next/image";
import { Link } from "@/i18n/navigation";
import type { VehicleSummaryDto } from "@/content";
import { formatLkr } from "@/lib/format";
import type { Locale } from "@/i18n/routing";

export type VehicleSummaryCardLabels = {
  priceOnRequest: string;
  featured: string;
  available: string;
  sold: string;
  unavailable: string;
  explore: string;
};

type Props = {
  vehicle: VehicleSummaryDto;
  locale: Locale;
  labels: VehicleSummaryCardLabels;
  headingLevel?: "h2" | "h3";
};

export function VehicleSummaryCard({
  vehicle,
  locale,
  labels,
  headingLevel = "h3",
}: Props) {
  const Heading = headingLevel;
  const href = `/vehicles/${vehicle.slug}`;
  const priceLabel =
    vehicle.priceLkr != null
      ? formatLkr(vehicle.priceLkr, locale)
      : labels.priceOnRequest;

  const chips = [vehicle.fuelType, vehicle.transmission].filter(
    (chip): chip is string => Boolean(chip),
  );
  const photoAlt =
    vehicle.mainImage?.alt && vehicle.mainImage.alt !== vehicle.title.value
      ? vehicle.mainImage.alt
      : "";

  return (
    <article className="flex h-full">
      <Link
        href={href}
        className="flex h-full w-full flex-col overflow-hidden rounded-container border border-border bg-surface hover:border-border-strong"
      >
        {vehicle.mainImage?.url ? (
          <div className="relative aspect-[4/3] overflow-hidden border-b border-border">
            <Image
              src={vehicle.mainImage.url}
              alt={photoAlt}
              fill
              className="object-cover"
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
            />
          </div>
        ) : null}
        <div className="flex flex-1 flex-col p-card-padding">
          <div className="mb-2 flex flex-wrap items-center gap-2">
            {vehicle.featured ? (
              <span className="inline-block rounded-full bg-primary px-2 py-0.5 text-label font-medium text-on-primary">
                {labels.featured}
              </span>
            ) : null}
            <span
              className={
                vehicle.availability === "available"
                  ? "inline-block rounded-full bg-[#DCFCE7] px-2 py-0.5 text-label font-medium text-success"
                  : "inline-block rounded-full border border-border px-2 py-0.5 text-label font-medium text-on-surface-muted"
              }
            >
              {labels[vehicle.availability]}
            </span>
          </div>
          <Heading className="text-body font-semibold leading-snug text-on-surface">
            <span className={locale === "en" ? "uppercase tracking-wide" : undefined}>
              {vehicle.title.value}
            </span>
          </Heading>
          <p className="mt-1 text-body-sm text-on-surface-muted">
            {[String(vehicle.year), vehicle.make, vehicle.model]
              .filter(Boolean)
              .join(" · ")}
          </p>
          {chips.length ? (
            <ul className="mt-2 flex flex-wrap gap-2">
              {chips.map((chip, index) => (
                <li
                  key={`${index}-${chip}`}
                  className="rounded-full border border-border px-2 py-0.5 text-label text-on-surface"
                >
                  {chip}
                </li>
              ))}
            </ul>
          ) : null}
          {vehicle.priceLkr != null ? (
            <p className="mt-2 text-price text-on-surface">{priceLabel}</p>
          ) : (
            <p className="mt-2 inline-flex w-fit rounded-md border border-border px-2 py-0.5 text-body-sm font-medium text-price-muted">
              {priceLabel}
            </p>
          )}
          <span className="mt-auto block pt-3">
            <span className="inline-flex min-h-tap w-full items-center justify-center rounded-md bg-accent px-3 text-body-sm font-semibold text-on-accent">
              {labels.explore}
            </span>
          </span>
        </div>
      </Link>
    </article>
  );
}
