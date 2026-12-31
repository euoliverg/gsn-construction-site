/**
 * ─────────────────────────────────────────────────────────────────────────
 *  GSN CONSTRUCTION — CENTRAL SITE CONFIGURATION
 * ─────────────────────────────────────────────────────────────────────────
 *  Everything you may need to change without touching components lives here.
 *  Tracking IDs are read from environment variables (see `.env.example`), so
 *  they can be set in Vercel → Project → Settings → Environment Variables
 *  without editing code.
 */

export const SITE = {
  url: "https://gsnconstructionwa.com",
  name: "GSN Construction LLC",
  shortName: "GSN Construction",
};

/**
 * HERO VIDEO
 * Replace the files in /public/videos and /public/images keeping the same
 * names, or point these paths at new files. Recommended export:
 *   - desktop:  1920×1080 (or 1280×720), H.264 MP4, 8–15 s loop, no audio, < 6 MB
 *   - webm:     same cut, VP9 (optional, smaller for Chrome/Firefox/Edge)
 *   - mobile:   vertical 9:16 cut (720×1280), H.264 MP4, < 2 MB — shown on phones/tablets
 *   - poster:   first frame as WebP, same aspect ratio as the video
 * The poster is shown immediately (it is the LCP image) while the video loads,
 * and stays visible only on data-saver / 2G connections. The video always
 * autoplays muted and can be paused with the button in the hero.
 */
export const HERO_VIDEO = {
  mp4: "/videos/gsn-hero.mp4",
  webm: "/videos/gsn-hero.webm",
  mobileMp4: "/videos/gsn-hero-mobile-v2.mp4",
  poster: "/images/gsn-hero-poster.webp",
  /** first frame of the vertical phone cut */
  mobilePoster: "/images/gsn-hero-poster-mobile.webp",
  /** focal point used for object-position when the video is cropped */
  focus: "50% 45%",
};

/**
 * TRACKING — Google Tag Manager, GA4 and Google Ads.
 * Leave a value empty to disable that integration. Nothing loads until an ID
 * is provided. If you use GTM, you usually only need `gtmId` and can configure
 * GA4 / Ads tags inside GTM using the dataLayer events listed in
 * src/lib/tracking.ts.
 */
const env = import.meta.env;
export const TRACKING = {
  /** e.g. GTM-XXXXXXX */
  gtmId: (env.VITE_GTM_ID as string | undefined)?.trim() || "",
  /** e.g. G-XXXXXXXXXX */
  ga4Id: (env.VITE_GA4_ID as string | undefined)?.trim() || "",
  /** e.g. AW-123456789 */
  adsId: (env.VITE_GOOGLE_ADS_ID as string | undefined)?.trim() || "",
  /** Conversion label for a successful estimate request, e.g. AbCdEfGhIj */
  adsLeadLabel: (env.VITE_GOOGLE_ADS_LEAD_LABEL as string | undefined)?.trim() || "",
  /** Conversion label for phone-call clicks */
  adsCallLabel: (env.VITE_GOOGLE_ADS_CALL_LABEL as string | undefined)?.trim() || "",
};

/**
 * LEAD FORM DESTINATION
 * Default: FormSubmit (https://formsubmit.co) delivering to the business inbox.
 * Override with VITE_LEAD_FORM_ENDPOINT to send leads to a CRM/webhook that
 * accepts a JSON POST instead.
 */
export const LEAD_FORM = {
  inbox: "dkgge@hotmail.com",
  endpoint:
    (env.VITE_LEAD_FORM_ENDPOINT as string | undefined)?.trim() ||
    "https://formsubmit.co/ajax/dkgge@hotmail.com",
};
