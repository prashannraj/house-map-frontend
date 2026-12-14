import { getTranslations } from "next-intl/server";

export default async function VerificationPage() {
  const t = await getTranslations("verification");

  return (
    <main className="mx-auto min-h-[60vh] max-w-3xl px-6 py-16">
      <h1 className="text-2xl font-bold">{t("title")}</h1>
    </main>
  );
}
