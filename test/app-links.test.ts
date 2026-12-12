import { describe, expect, it } from "vitest";
import { app } from "@/config/urls";
import { APP_REDIRECTS } from "@/lib/redirects";
import { APP_ROUTES } from "./app-routes";

/**
 * #1829: every link and redirect into the app lands on a page the app
 * serves, by the snapshot of its routes in test/app-routes.ts. This checks
 * the paths, not production: a deployed app that lags its routes is out of
 * scope here.
 */

function segmentPattern(segment: string): string {
  if (segment === "$") return ".+";
  if (segment.startsWith("$")) return "[^/]+";
  return segment
    .replaceAll(/[.*+?^()|[\]\\]/g, String.raw`\$&`)
    .replaceAll(/\{\$\w+\}/g, "[^/]+");
}

const routes = APP_ROUTES.map((route) =>
  route === "/" ? route : route.replace(/\/$/, ""),
);
const patterns = routes.map(
  (route) => new RegExp(`^${route.split("/").map(segmentPattern).join("/")}$`),
);

function serves(path: string): boolean {
  return patterns.some((pattern) => pattern.test(path));
}

/** A `/:splat` target keeps the rest of the path: some route sits under it. */
function servesUnder(prefix: string): boolean {
  return routes.some((route) => route.startsWith(`${prefix}/`));
}

describe("the app's routes, as the checks below read them", () => {
  it("serves its pages, with a param or a splat in a segment", () => {
    for (const path of [
      "/",
      "/auth/login",
      "/feed",
      "/feed/entry/42",
      "/feed/photo/a/b.jpg",
      "/account/export",
      "/takedown",
      "/@ana",
    ]) {
      expect(serves(path), path).toBe(true);
    }
  });

  it("has no page at the paths #1829 found answering 404", () => {
    for (const path of ["/login", "/account", "/reset", "/confirm"]) {
      expect(serves(path), path).toBe(false);
    }
  });

  it("puts pages under a prefix that has them, and none under a leaf", () => {
    expect(servesUnder("/takedown")).toBe(true);
    expect(servesUnder("/join")).toBe(false);
  });
});

describe("links and redirects into the app", () => {
  it.each(Object.entries(app))(
    "links %s to a page the app serves",
    (_, url) => {
      expect(serves(new URL(url).pathname), url).toBe(true);
    },
  );

  it.each(APP_REDIRECTS)(
    "redirects $from to a page the app serves",
    ({ to }) => {
      if (to.endsWith("/:splat")) {
        expect(servesUnder(to.slice(0, -"/:splat".length)), to).toBe(true);
      } else {
        expect(serves(to), to).toBe(true);
      }
    },
  );
});
