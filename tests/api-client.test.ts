import { describe, expect, it } from "vitest";
import { ApiError, getApiUrl } from "@/services/api/api-client";

describe("API foundation", () => {
  it("uses the configured API prefix", () => {
    expect(getApiUrl("/health")).toBe("/api/v1/health");
  });

  it("exposes validation errors", () => {
    const error = new ApiError(422, {
      message: "Validation failed",
      errors: { username: ["Username is required"] },
    });
    expect(error.status).toBe(422);
    expect(error.payload.errors?.username).toEqual(["Username is required"]);
  });
});
