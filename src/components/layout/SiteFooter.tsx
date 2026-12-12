import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import type { SiteSettingsDto } from "@/content";
import type { Locale } from "@/i18n/routing";
import { whatsAppHref } from "@/lib/format";
import { NAV_ITEMS } from "./nav-items";

type Props = {
  locale: Locale;
  settings: SiteSettingsDto | null;
};

export async function SiteFooter({ locale, settings }: Props) {
  const [nav, footer, meta, common, contact] = await Promise.all([
    getTranslations({ locale, namespace: "nav" }),
    getTranslations({ locale, namespace: "footer" }),
    getTranslations({ locale, namespace: "metadata" }),
    getTranslations({ locale, namespace: "common" }),
    getTranslations({ locale, namespace: "contact" }),
  ]);
  const year = new Date().getFullYear();

  return (
    <footer className="mt-auto bg-primary text-on-primary">
      <div className="mx-auto grid max-w-content gap-catalogue-gap px-page-gutter-mobile py-section-y md:grid-cols-2 md:px-page-gutter-desktop min-[1264px]:px-page-gutter-wide lg:grid-cols-3">
        <p className="max-w-prose text-body">{meta("description")}</p>
        <div>
          <h2 className="text-title">{footer("navHeading")}</h2>
          <ul className="mt-3 space-y-2 text-body-sm">
            {NAV_ITEMS.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="hover:underline">
                  {nav(item.key)}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="text-title">{footer("contactHeading")}</h2>
          {settings ? (
            <ul className="mt-3 space-y-2 text-body-sm">
              <li>
                <span className="block text-label">{contact("phone")}</span>
                <a
                  href={`tel:${settings.phone.replace(/\s/g, "")}`}
                  className="hover:underline"
                >
                  {settings.phone}
                </a>
              </li>
              <li>
                <span className="block text-label">{contact("whatsapp")}</span>
                <a
                  href={whatsAppHref(settings.whatsapp)}
                  className="hover:underline"
                  rel="noopener noreferrer"
                  target="_blank"
                >
                  {settings.whatsapp}
                </a>
              </li>
              <li>
                <span className="block text-label">{contact("email")}</span>
                <a href={`mailto:${settings.email}`} className="hover:underline">
                  {settings.email}
                </a>
              </li>
            </ul>
          ) : null}
        </div>
      </div>
      <div className="mx-auto max-w-content space-y-2 px-page-gutter-mobile pb-section-y text-body-sm md:px-page-gutter-desktop min-[1264px]:px-page-gutter-wide">
        <p>{footer("legalPlaceholder")}</p>
        <p>
          © {year} {common("brandName")}
        </p>
      </div>
    </footer>
  );
}
