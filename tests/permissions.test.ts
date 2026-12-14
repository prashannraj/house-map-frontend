import { describe, expect, it } from "vitest";
import { hasPermission } from "@/services/auth/permissions";

describe("permission filtering", () => {
  it("allows a matching permission", () => {
    expect(hasPermission(["properties.view"], "properties.view")).toBe(true);
  });

  it("rejects missing permissions", () => {
    expect(hasPermission(["dashboard.view"], "properties.view")).toBe(false);
  });
});
