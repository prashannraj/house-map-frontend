import { ReactNode } from "react";
import { getTranslations } from "next-intl/server";
import { navigationItems } from "@/config/navigation";
import { Link } from "@/i18n/navigation";

export async function DashboardLayout({ children }: { children: ReactNode }) {
  const t = await getTranslations("navigation");

  return (
    <div className="min-h-screen bg-muted/20">
      <header className="flex h-16 items-center border-b bg-background px-6">
        <p className="font-semibold">{await getTranslations("common").then((copy) => copy("appName"))}</p>
      </header>
      <div className="grid md:grid-cols-[240px_1fr]">
        <aside className="hidden border-r bg-background p-4 md:block">
          <nav aria-label="Primary" className="grid gap-1">
            {navigationItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="rounded-md px-3 py-2 text-sm hover:bg-muted"
              >
                {t(item.labelKey)}
              </Link>
            ))}
          </nav>
        </aside>
        <main className="min-w-0 p-6">{children}</main>
      </div>
    </div>
  );
}
