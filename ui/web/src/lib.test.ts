import { describe, expect, it } from "vitest";

import { iconUrl } from "./lib";

describe("iconUrl", () => {
  it("names Unia's release, so a new one never reuses a cached icon", () => {
    expect(iconUrl("scientia", "2.3.4")).toBe("/apps/scientia.png?v=2.3.4");
  });

  it("is the plain path for a local build, which has no release", () => {
    expect(iconUrl("vita", "")).toBe("/apps/vita.png");
  });
});
