const PIXEL_ID = "3132799710244140";
const CONSENT_KEY = "zak-marketing-consent";
type Fbq = ((...args: unknown[]) => void) & { callMethod?: (...args: unknown[]) => void; queue?: unknown[][]; loaded?: boolean; version?: string };
declare global { interface Window { fbq?: Fbq; _fbq?: Fbq } }
let initialized = false;
let lastPage = "";
function createEventId(eventName: string): string {
  const id = typeof window.crypto?.randomUUID === "function"
    ? window.crypto.randomUUID()
    : `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`;
  return `zak_${eventName.toLowerCase()}_${id}`;
}
export function hasMarketingConsent(): boolean {
  try { return localStorage.getItem(CONSENT_KEY) === "accepted"; } catch { return false; }
}
export function setMarketingConsent(accepted: boolean) {
  // Reload after a choice so Meta Pixel Helper and Meta Test Events can detect
  // the same initialization flow as a returning visitor. Rejecting or
  // withdrawing consent also unloads any already-initialized Pixel.
  try {
    localStorage.setItem(CONSENT_KEY, accepted ? "accepted" : "rejected");
  } catch {
    // Without persistent opt-in, the page must remain untracked.
    if (!accepted) window.location.reload();
    return;
  }
  window.location.reload();
}
export function initMetaPixel() {
  if (typeof window === "undefined" || !hasMarketingConsent() || initialized) return;
  initialized = true;
  if (!window.fbq) {
    const fbq = function (...args: unknown[]) {
      if (fbq.callMethod) fbq.callMethod(...args);
      else (fbq.queue ??= []).push(args);
    } as Fbq;
    fbq.loaded = true;
    fbq.version = "2.0";
    fbq.queue = [];
    window.fbq = fbq;
    window._fbq = fbq;
    const script = document.createElement("script");
    script.async = true;
    script.src = "https://connect.facebook.net/en_US/fbevents.js";
    document.head.appendChild(script);
  }
  // This site sends explicitly defined events; disable Meta's automatic
  // button and metadata collection before initializing the Pixel.
  window.fbq("set", "autoConfig", false, PIXEL_ID);
  window.fbq("init", PIXEL_ID);
}
export function trackMetaPage(path: string) {
  if (!hasMarketingConsent()) return;
  initMetaPixel();
  if (lastPage === path) return;
  lastPage = path;
  // Meta uses eventID here; the matching Conversions API event must receive
  // the same value as event_id to be deduplicated.
  window.fbq?.("track", "PageView", {}, { eventID: createEventId("PageView") });
  if (/^\/(diciottesimi|comunioni|battesimi|compleanni|cerimonie|eventi-personalizzati|feste-private|lauree|servizi|location|eventi)$/.test(path)) {
    window.fbq?.(
      "track",
      "ViewContent",
      { content_name: path.slice(1), content_category: "eventi" },
      { eventID: createEventId("ViewContent") },
    );
  }
}
/** Richiesta compilata dal modulo contatti: è il lead vero, distinto dal semplice clic su WhatsApp. */
export function trackMetaLead(eventType: string) {
  if (!hasMarketingConsent()) return;
  initMetaPixel();
  window.fbq?.("track", "Lead", { content_name: eventType, content_category: "richiesta_disponibilita" }, { eventID: createEventId("Lead") });
}
export function trackMetaContact(method: "whatsapp" | "form_whatsapp" | "phone") {
  if (!hasMarketingConsent()) return;
  initMetaPixel();
  window.fbq?.("track", "Contact", { contact_method: method }, { eventID: createEventId("Contact") });
}
