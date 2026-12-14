export type ModuleStatus = "Implemented" | "Partially Implemented" | "Planned" | "Blocked";

export type FrontendModule = {
  id: number;
  name: string;
  purpose: string;
  routes: string[];
  permissions: string[];
  dependencies: string[];
  status: ModuleStatus;
};

export const frontendModules: readonly FrontendModule[] = [
  { id: 1, name: "Project Setup & Architecture", purpose: "Foundation and feature structure", routes: ["/[locale]"], permissions: [], dependencies: ["Next.js", "TypeScript"], status: "Implemented" },
  { id: 2, name: "Design System & UI Components", purpose: "Municipal theme and reusable components", routes: ["All"], permissions: [], dependencies: ["Tailwind CSS", "shadcn/ui"], status: "Partially Implemented" },
  { id: 3, name: "Authentication & Authorization", purpose: "Login, session and UI permission guards", routes: ["/[locale]/login", "/[locale]/unauthorized"], permissions: ["auth.*"], dependencies: ["Laravel Sanctum"], status: "Partially Implemented" },
  { id: 4, name: "Dashboard & Analytics", purpose: "Authenticated municipal dashboard", routes: ["/[locale]/dashboard"], permissions: ["dashboard.view"], dependencies: ["TanStack Query"], status: "Partially Implemented" },
  { id: 5, name: "Organization & Ward Management", purpose: "Organization and ward administration", routes: ["Planned"], permissions: ["organizations.*", "wards.*"], dependencies: ["Backend contracts"], status: "Planned" },
  { id: 6, name: "Department & Employee Management", purpose: "Department and employee records", routes: ["Planned"], permissions: ["departments.*", "employees.*"], dependencies: ["Backend contracts"], status: "Planned" },
  { id: 7, name: "Property Owner Management", purpose: "Property owner records", routes: ["Planned"], permissions: ["property-owners.*"], dependencies: ["Backend contracts"], status: "Planned" },
  { id: 8, name: "Property & Land Parcel Management", purpose: "Property and parcel records", routes: ["Planned"], permissions: ["properties.*"], dependencies: ["Backend contracts"], status: "Planned" },
  { id: 9, name: "Building Management", purpose: "Building records", routes: ["Planned"], permissions: ["buildings.*"], dependencies: ["Backend contracts"], status: "Planned" },
  { id: 10, name: "Digital House Map Archive", purpose: "Archived house map collection", routes: ["Planned"], permissions: ["archives.*"], dependencies: ["Object storage", "Backend contracts"], status: "Planned" },
  { id: 11, name: "Document Management & PDF Viewer", purpose: "Secure document preview", routes: ["Planned"], permissions: ["documents.*"], dependencies: ["PDF.js", "Backend contracts"], status: "Partially Implemented" },
  { id: 12, name: "Bulk Digitization & Data Migration", purpose: "Bulk archive ingestion", routes: ["Planned"], permissions: ["digitization.*"], dependencies: ["Backend contracts"], status: "Planned" },
  { id: 13, name: "OCR & AI Metadata Extraction", purpose: "Document OCR metadata", routes: ["Planned"], permissions: ["ocr.*"], dependencies: ["OCR service", "Backend contracts"], status: "Planned" },
  { id: 14, name: "Building Permit Management", purpose: "Permit applications", routes: ["Planned"], permissions: ["permits.*"], dependencies: ["Backend contracts"], status: "Planned" },
  { id: 15, name: "Technical Review & Approval", purpose: "Permit technical review", routes: ["Planned"], permissions: ["approvals.*"], dependencies: ["Workflow contracts"], status: "Planned" },
  { id: 16, name: "GIS & Spatial Search", purpose: "PostGIS-backed mapping", routes: ["/[locale]/dashboard/gis"], permissions: ["gis.*"], dependencies: ["OpenLayers", "PostGIS API"], status: "Partially Implemented" },
  { id: 17, name: "Workflow & Inspection", purpose: "Inspection and approvals", routes: ["Planned"], permissions: ["inspections.*"], dependencies: ["Backend contracts"], status: "Planned" },
  { id: 18, name: "Citizen Portal", purpose: "Public citizen services", routes: ["/[locale]/verify"], permissions: [], dependencies: ["Backend contracts"], status: "Partially Implemented" },
  { id: 19, name: "QR-based Public Verification", purpose: "Verify public records", routes: ["/[locale]/verify"], permissions: [], dependencies: ["Public verification API"], status: "Partially Implemented" },
  { id: 20, name: "Reports & Analytics", purpose: "Municipal reports", routes: ["Planned"], permissions: ["reports.*"], dependencies: ["Recharts", "Backend contracts"], status: "Planned" },
  { id: 21, name: "Audit Trail & Notifications", purpose: "Audit and notification UI", routes: ["Planned"], permissions: ["audit.*", "notifications.*"], dependencies: ["Backend contracts"], status: "Planned" },
  { id: 22, name: "System Configuration", purpose: "Municipal system settings", routes: ["/[locale]/dashboard/settings"], permissions: ["settings.*"], dependencies: ["Backend contracts"], status: "Planned" },
] as const;
