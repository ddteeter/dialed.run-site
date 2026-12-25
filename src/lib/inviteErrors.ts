/**
 * The app's answers to a failed invite request (HANDOFF §4 M5): it
 * redirects to /invite?error=<code>. The Turnstile band's copy is round 27
 * #12's; the rest is the owner's (2026-12-24). `rate_limited` is the app's
 * limit of 5 requests an hour from one network.
 */

/** The note's limit and where its counter appears (the app's ACCESS_NOTE_*). */
export const NOTE_MAX = 140;
export const NOTE_COUNT_FROM = 120;
/** How long the confirm link lasts (the app's ACCESS_CONFIRM_HOURS). */
export const CONFIRM_HOURS = 48;
export const INVITE_ERRORS = {
  turnstile: {
    kind: "form",
    kicker: "Not sent",
    text: "We couldn't check this browser. Reload the page and try again.",
    status:
      "Your request wasn't sent. We couldn't check this browser. Reload the page and try again.",
  },
  rate_limited: {
    kind: "form",
    kicker: "Not sent",
    text: "That's too many requests from your network this hour. Try again in an hour.",
    status:
      "Your request wasn't sent. That's too many requests from your network this hour. Try again in an hour.",
  },
  invalid_email: {
    kind: "field",
    field: "invite-email",
    kicker: "Not sent",
    text: "Enter an email address, like name@example.com.",
    status: "Your request wasn't sent. One field needs a fix.",
  },
  note_too_long: {
    kind: "field",
    field: "invite-note",
    kicker: "Not sent",
    text: `Keep the note to ${String(NOTE_MAX)} characters.`,
    status: "Your request wasn't sent. One field needs a fix.",
  },
} as const;

/** "120 / 140", the app's counter. */
export function noteCount(length: number): string {
  return `${String(length)} / ${String(NOTE_MAX)}`;
}

export type InviteErrorCode = keyof typeof INVITE_ERRORS;

export function inviteErrorCode(search: string): InviteErrorCode | undefined {
  const code = new URLSearchParams(search).get("error");
  return code !== null && Object.hasOwn(INVITE_ERRORS, code)
    ? (code as InviteErrorCode)
    : undefined;
}
