import { getTranslations } from "next-intl/server";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { DashboardLayout } from "@/components/layout/dashboard-layout";

export default async function DashboardPage() {
  const t = await getTranslations("common");

  return (
    <DashboardLayout>
      <div className="mb-6">
        <h1 className="text-2xl font-bold">{t("appName")}</h1>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>{t("appName")}</CardTitle>
        </CardHeader>
        <CardContent>{t("loading")}</CardContent>
      </Card>
    </DashboardLayout>
  );
}
