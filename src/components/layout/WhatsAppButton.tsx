import { getTranslations } from "next-intl/server";
import type { Locale } from "@/i18n/routing";
import { whatsAppHref } from "@/lib/format";

type Props = {
  locale: Locale;
  phone: string;
};

export async function WhatsAppButton({ locale, phone }: Props) {
  const t = await getTranslations({ locale, namespace: "contact" });

  return (
    <a
      href={whatsAppHref(phone)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={t("whatsapp")}
      className="fixed bottom-4 right-4 z-40 inline-flex min-h-tap min-w-tap items-center justify-center rounded-md bg-accent px-3 text-body-sm font-semibold text-on-accent"
    >
      {t("whatsapp")}
    </a>
  );
}
