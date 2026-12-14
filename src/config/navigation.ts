export type NavigationItem = {
  labelKey: "dashboard" | "properties" | "documents" | "gis" | "reports" | "settings";
  href: string;
  permissions?: readonly string[];
};

export const navigationItems: readonly NavigationItem[] = [
  { labelKey: "dashboard", href: "/dashboard" },
  { labelKey: "properties", href: "/dashboard/properties", permissions: ["properties.view"] },
  { labelKey: "documents", href: "/dashboard/documents", permissions: ["documents.view"] },
  { labelKey: "gis", href: "/dashboard/gis", permissions: ["gis.view"] },
  { labelKey: "reports", href: "/dashboard/reports", permissions: ["reports.view"] },
  { labelKey: "settings", href: "/dashboard/settings", permissions: ["settings.view"] },
] as const;
