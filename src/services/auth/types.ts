export type AuthUser = {
  id: string;
  name: string;
  organizationId?: string;
  wardId?: string;
  permissions: string[];
};
