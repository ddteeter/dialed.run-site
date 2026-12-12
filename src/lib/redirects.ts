/**
 * Cloudflare's `_redirects` for the static assets (design round 31 #5b):
 * app paths that used to live on this host, and links typed or bookmarked
 * the old way, 301 to the app. Each rule sends a path to the page the app
 * serves for it (#1829): the app adds no compatibility routes, so a path
 * with no page on the app has no rule here (owner, 2026-11-30, #1386).
 * Nor has `/confirm`: no link points to it, since the app's confirm emails
 * link to app.dialed.run directly, and it has two pages a confirm could mean.
 * `/takedown` is here because the legal texts link to it, and they are
 * drawn on both hosts. Written into dist/ at the end of the build
 * (src/integrations/headers.ts). The query string rides along (checked
 * against `wrangler dev` in tests/e2e/flows.spec.ts).
 *
 * A `from` ending `/*` keeps the rest of the path: `to` ends `/:splat`.
 * test/app-links.test.ts checks every `to` against the app's routes.
 */
export const APP_REDIRECTS = [
  { from: "/feed", to: "/feed" },
  { from: "/feed/*", to: "/feed/:splat" },
  { from: "/login", to: "/auth/login" },
  { from: "/join", to: "/join" },
  // No bare /account: the app's account pages are /account/{section}.
  { from: "/account/*", to: "/account/:splat" },
  { from: "/reset", to: "/account/reset" },
  { from: "/takedown", to: "/takedown" },
  { from: "/takedown/*", to: "/takedown/:splat" },
] as const satisfies readonly { from: string; to: string }[];

export function redirectsFile(appOrigin: string): string {
  return `${APP_REDIRECTS.map(({ from, to }) => `${from} ${appOrigin}${to} 301`).join("\n")}\n`;
}
