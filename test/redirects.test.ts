import { describe, expect, it } from "vitest";
import { APP_REDIRECTS, redirectsFile } from "@/lib/redirects";

describe("redirectsFile", () => {
  const file = redirectsFile("https://app.dialed.run");

  it("moves each path to the page the app serves for it, with a 301", () => {
    expect(file).toBe(
      [
        "/feed https://app.dialed.run/feed 301",
        "/feed/* https://app.dialed.run/feed/:splat 301",
        "/login https://app.dialed.run/auth/login 301",
        "/join https://app.dialed.run/join 301",
        "/account/* https://app.dialed.run/account/:splat 301",
        "/reset https://app.dialed.run/account/reset 301",
        "/confirm https://app.dialed.run/account/verify 301",
        "/takedown https://app.dialed.run/takedown 301",
        "/takedown/* https://app.dialed.run/takedown/:splat 301",
        "",
      ].join("\n"),
    );
  });

  it("keeps the rest of the path only where the rule says so", () => {
    for (const { from, to } of APP_REDIRECTS) {
      expect(from.endsWith("/*"), from).toBe(to.endsWith("/:splat"));
    }
  });

  it("follows APP_ORIGIN", () => {
    expect(redirectsFile("https://staging.example")).toContain(
      "/join https://staging.example/join 301",
    );
  });
});
