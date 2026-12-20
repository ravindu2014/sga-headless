"use client";

import Image from "next/image";
import { useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";
import { LanguageSwitch } from "./LanguageSwitch";
import { MobileNav } from "./MobileNav";
import { NavIcon } from "./NavIcon";
import { isNavActive, NAV_ITEMS } from "./nav-items";

function DesktopNav() {
  const t = useTranslations("nav");
  const pathname = usePathname();

  return (
    <nav className="hidden lg:block" aria-label={t("primary")}>
      <ul className="flex items-stretch gap-1">
        {NAV_ITEMS.map((item) => {
          const active = isNavActive(pathname, item.href);
          return (
            <li key={item.href}>
              <Link
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={
                  active
                    ? "flex h-header items-center gap-2 border-b-2 border-on-primary px-3 text-body-sm font-semibold text-on-primary"
                    : "flex h-header items-center gap-2 border-b-2 border-transparent px-3 text-body-sm font-medium text-on-primary/80 hover:text-on-primary"
                }
              >
                <NavIcon name={item.key} />
                <span>{t(item.key)}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

export function SiteHeader() {
  const t = useTranslations("common");

  return (
    <header className="fixed left-0 right-0 top-0 z-50 bg-on-background/30 shadow-none backdrop-blur-sm">
      <div className="relative mx-auto flex h-header max-w-content items-center gap-4 px-page-gutter-mobile md:px-page-gutter-desktop min-[1264px]:px-page-gutter-wide">
        <Link href="/" className="shrink-0">
          <Image
            src="/brand/sga_small_logo.jpg"
            alt={t("brandName")}
            width={128}
            height={32}
            className="h-8 w-auto"
            priority
          />
        </Link>
        <DesktopNav />
        <div className="ml-auto flex items-center gap-3">
          <LanguageSwitch />
          <MobileNav />
        </div>
      </div>
    </header>
  );
}
