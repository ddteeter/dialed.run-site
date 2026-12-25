/**
 * M4's questions, from the Marketing Site board as updated in design
 * round 32, reworded by the owner (2026-12-24). One array feeds both the
 * page and its FAQPage JSON-LD, so the two can't disagree. "Why
 * invite-only?" is the app's own approved answer.
 */
import type { Faq } from "@/lib/jsonLd";

export const FAQS: readonly Faq[] = [
  {
    question: "Do I need Strava?",
    answer:
      "No. Upload the GPX, TCX or FIT file from your watch, or enter the run by hand. If you connect Strava, all it does is remind you to log your kit after a run.",
  },
  {
    question: "Where does the weather come from?",
    answer:
      "Visual Crossing, for the time and place your run started. If there's no record for that hour, you set it yourself, and that run stays out of the guides.",
  },
  {
    question: "Who sees my runs?",
    answer:
      "You choose for each run. Shared, the usual setting, means runners logged in to dialed.run. Private means only you. Public means anyone. Whichever you pick, the kit and verdict can count in the guides, combined with other runners' and never with your name.",
  },
  {
    question: "Can I keep my runs out of the guides?",
    answer:
      "Yes. In Settings, turn off Count my runs in anonymous totals. Your runs leave the guides the next time we update them, within a month.",
  },
  {
    question: "Why invite-only?",
    answer:
      "We're opening in small batches so we can fix what breaks before more runners rely on it.",
  },
];
