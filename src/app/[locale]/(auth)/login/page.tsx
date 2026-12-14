import { getTranslations } from "next-intl/server";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export default async function LoginPage() {
  const t = await getTranslations("auth");

  return (
    <main className="flex min-h-screen items-center justify-center bg-muted/40 px-4">
      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle>{t("login")}</CardTitle>
        </CardHeader>
        <CardContent>
          <form className="space-y-4">
            <label className="grid gap-2 text-sm font-medium">
              {t("username")}
              <Input name="username" autoComplete="username" />
            </label>
            <label className="grid gap-2 text-sm font-medium">
              {t("password")}
              <Input name="password" type="password" autoComplete="current-password" />
            </label>
            <Button type="submit" className="w-full">
              {t("login")}
            </Button>
          </form>
        </CardContent>
      </Card>
    </main>
  );
}
