"use client";

import { getTranslations } from "next-intl/server";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useState, FormEvent } from "react";
import { useAuth } from "@/hooks/useAuth";
import { ApiError } from "@/services/api/api-client";

export default async function LoginPage() {
  const t = await getTranslations("auth");
  const { login } = useAuth();
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);

    const formData = new FormData(e.currentTarget);
    const email = formData.get("email") as string;
    const password = formData.get("password") as string;

    try {
      await login(email, password);
    } catch (err) {
      if (err instanceof ApiError) {
        setError(err.payload.message || "Login failed");
      } else {
        setError("An unexpected error occurred");
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <main className="flex min-h-screen items-center justify-center bg-muted/40 px-4">
      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle>{t("login")}</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <label className="grid gap-2 text-sm font-medium">
              {t("username")}
              <Input name="email" type="email" autoComplete="username" required disabled={isLoading} />
            </label>
            <label className="grid gap-2 text-sm font-medium">
              {t("password")}
              <Input name="password" type="password" autoComplete="current-password" required disabled={isLoading} />
            </label>
            {error && (
              <div className="text-sm text-destructive font-medium">
                {error}
              </div>
            )}
            <Button type="submit" className="w-full" disabled={isLoading}>
              {isLoading ? t("loading") : t("login")}
            </Button>
          </form>
        </CardContent>
      </Card>
    </main>
  );
}
