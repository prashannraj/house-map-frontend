export type Permission = string;

export function hasPermission(
  permissions: readonly Permission[],
  required: Permission | readonly Permission[],
): boolean {
  if (typeof required !== "string") {
    return required.every((permission) => permissions.includes(permission));
  }
  return permissions.includes(required);
}
