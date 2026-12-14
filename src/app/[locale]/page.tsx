import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";

export default async function LocaleHome() {
  const t = await getTranslations("common");

  return (
    <main className="mx-auto flex min-h-[70vh] max-w-5xl flex-col items-center justify-center px-6 text-center">
      <p className="mb-3 text-sm font-semibold text-primary">{t("organization")}</p>
      <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">{t("appName")}</h1>
      <Link
        href="/dashboard"
        className="mt-8 inline-flex h-10 items-center rounded-lg bg-primary px-5 text-sm font-medium text-primary-foreground"
      >
        {t("appName")}
      </Link>
    </main>
  );
}
