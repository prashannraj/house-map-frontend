import { describe, expect, it } from "vitest";
import en from "@/../messages/en.json";
import ne from "@/../messages/ne.json";

describe("localization", () => {
  it("provides English and Nepali common keys", () => {
    expect(en.common.appName).toBe("Janakpur House Map");
    expect(ne.common.appName).toBe("जनकपुर हाउस म्याप");
  });
});
