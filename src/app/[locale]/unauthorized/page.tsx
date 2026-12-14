import { getTranslations } from "next-intl/server";

export default async function UnauthorizedPage() {
  const t = await getTranslations("auth");
  return (
    <main className="flex min-h-[60vh] items-center justify-center px-6">
      <p role="alert" className="text-lg font-semibold text-destructive">
        {t("unauthorized")}
      </p>
    </main>
  );
}
