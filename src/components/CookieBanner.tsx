import { useEffect, useState, useSyncExternalStore } from "react";
import { X } from "lucide-react";
import { Link } from "../lib/router";
import { initializeClarity, updateClarityConsent } from "../lib/microsoftClarity";
import { trackGoogleAnalyticsPage } from "../lib/googleAnalytics";
import { trackMetaPage } from "../lib/metaPixel";

const ANALYTICS_CONSENT_KEY = "zak-analytics-consent";
const MARKETING_CONSENT_KEY = "zak-marketing-consent";
const CONSENT_DATE_KEY = "zak-consent-date";
/** Linee guida Garante 10/06/2021: la scelta va richiesta di nuovo dopo circa 6 mesi. */
const CONSENT_MAX_AGE_MS = 180 * 24 * 60 * 60 * 1000;
/** Evento con cui altri componenti chiedono di riaprire le preferenze. */
export const OPEN_CONSENT_EVENT = "zak-consent-open";
type ConsentStatus = "checking" | "unknown" | "complete";

function subscribeToConsentChanges(onChange: () => void) {
  window.addEventListener("storage", onChange);
  window.addEventListener("zak-consent-update", onChange);
  return () => {
    window.removeEventListener("storage", onChange);
    window.removeEventListener("zak-consent-update", onChange);
  };
}

function getConsentSnapshot(): ConsentStatus {
  try {
    const analytics = window.localStorage.getItem(ANALYTICS_CONSENT_KEY);
    const marketing = window.localStorage.getItem(MARKETING_CONSENT_KEY);
    return [analytics, marketing].every((value) => value === "accepted" || value === "rejected")
      ? "complete"
      : "unknown";
  } catch {
    return "unknown";
  }
}

function getServerConsentSnapshot(): ConsentStatus {
  return "checking";
}

/**
 * Scelte più vecchie di 6 mesi vengono cancellate, così il banner ricompare e i tracker restano spenti.
 * Le scelte salvate prima di questa versione (senza data) ricevono la data di oggi.
 */
function expireOldConsent() {
  try {
    const hasChoice = window.localStorage.getItem(ANALYTICS_CONSENT_KEY) !== null;
    if (!hasChoice) return;
    const saved = Number(window.localStorage.getItem(CONSENT_DATE_KEY));
    if (!saved) {
      window.localStorage.setItem(CONSENT_DATE_KEY, String(Date.now()));
      return;
    }
    if (Date.now() - saved > CONSENT_MAX_AGE_MS) {
      [ANALYTICS_CONSENT_KEY, MARKETING_CONSENT_KEY, CONSENT_DATE_KEY].forEach((key) => window.localStorage.removeItem(key));
      window.dispatchEvent(new Event("zak-consent-update"));
    }
  } catch {
    // Senza localStorage non c'è nessun consenso salvato da far scadere.
  }
}

export function CookieBanner() {
  const choice = useSyncExternalStore(
    subscribeToConsentChanges,
    getConsentSnapshot,
    getServerConsentSnapshot,
  );
  const [settingsOpen, setSettingsOpen] = useState(false);
  const bannerOpen = choice === "unknown" || settingsOpen;

  // Gira prima degli effetti di Layout (componente figlio), quindi prima che i tracker leggano il consenso.
  useEffect(() => {
    expireOldConsent();
  }, []);

  // Il footer riapre il banner con questo evento (vedi Footer).
  useEffect(() => {
    const open = () => setSettingsOpen(true);
    window.addEventListener(OPEN_CONSENT_EVENT, open);
    return () => window.removeEventListener(OPEN_CONSENT_EVENT, open);
  }, []);

  const saveChoices = (analytics: boolean, marketing: boolean) => {
    let revoked = false;
    try {
      revoked =
        (window.localStorage.getItem(ANALYTICS_CONSENT_KEY) === "accepted" && !analytics) ||
        (window.localStorage.getItem(MARKETING_CONSENT_KEY) === "accepted" && !marketing);
      window.localStorage.setItem(ANALYTICS_CONSENT_KEY, analytics ? "accepted" : "rejected");
      window.localStorage.setItem(MARKETING_CONSENT_KEY, marketing ? "accepted" : "rejected");
      window.localStorage.setItem(CONSENT_DATE_KEY, String(Date.now()));
    } catch {
      // Without a saved opt-in, both trackers remain blocked.
    }
    updateClarityConsent(analytics);
    window.dispatchEvent(new Event("zak-analytics-consent-change"));
    window.dispatchEvent(new Event("zak-marketing-consent-change"));
    window.dispatchEvent(new Event("zak-consent-update"));
    setSettingsOpen(false);

    // Revocare un consenso già dato richiede di ricaricare per scaricare gli script già attivi.
    if (revoked) {
      window.location.reload();
      return;
    }
    // Nuovo consenso: i tracker partono subito sulla pagina corrente, senza ricaricare.
    const path = window.location.pathname;
    if (analytics) {
      initializeClarity();
      trackGoogleAnalyticsPage(path);
    }
    if (marketing) trackMetaPage(path);
  };

  return (
    bannerOpen ? (
      <div className="zak-consent" role="dialog" aria-label="Preferenze cookie">
        <button
          type="button"
          className="zak-consent__close"
          aria-label="Chiudi: continua senza cookie non necessari"
          onClick={() => saveChoices(false, false)}
        >
          <X aria-hidden="true" size={18} />
        </button>
        <strong>La tua privacy</strong>
        <p>
          Statistiche (Google Analytics, Microsoft Clarity) e marketing (Meta Pixel) si attivano solo se li
          scegli.{" "}
          <span className="zak-consent__more">Puoi modificare la scelta quando vuoi. </span>
          <Link to="/cookie-policy">Cookie Policy</Link>.
        </p>
        <div className="zak-consent__actions">
          <button
            type="button"
            className="button button--outline-dark"
            onClick={() => saveChoices(false, false)}
          >
            Rifiuta
          </button>
          <button
            type="button"
            className="button button--outline-dark"
            onClick={() => saveChoices(true, false)}
          >
            Solo statistiche
          </button>
          <button
            type="button"
            className="button button--outline-dark"
            onClick={() => saveChoices(true, true)}
          >
            Accetta tutto
          </button>
        </div>
      </div>
    ) : null
  );
}
