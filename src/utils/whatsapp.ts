import { siteConfig } from "../data/siteConfig";

const defaultMessage = "Ciao ZAK, vorrei ricevere informazioni per organizzare un evento.";

export type ContactWhatsAppData = {
  name: string;
  phone: string;
  email?: string;
  eventType?: string;
  eventDate?: string;
  guests?: string;
  message?: string;
  /** Provenienza della visita (es. "instagram / social"), per sapere da dove arriva la richiesta. */
  source?: string;
};

const CAMPAIGN_KEY = "zak-campaign-source";

/** Salva per la sessione utm_source/utm_medium/utm_campaign della pagina d'ingresso. */
export function rememberCampaignSource(search: string) {
  const params = new URLSearchParams(search);
  const parts = ["utm_source", "utm_medium", "utm_campaign"]
    .map((key) => params.get(key)?.trim().slice(0, 40) ?? "")
    .filter(Boolean);
  if (!parts.length) return;
  try {
    window.sessionStorage.setItem(CAMPAIGN_KEY, parts.join(" / "));
  } catch {
    // Senza sessionStorage la provenienza semplicemente non viene indicata.
  }
}

export function getCampaignSource(): string {
  try {
    return window.sessionStorage.getItem(CAMPAIGN_KEY) ?? "";
  } catch {
    return "";
  }
}

export function getWhatsAppLink(message = defaultMessage): string | null {
  const number = siteConfig.contact.whatsapp.replace(/\D/g, "");
  if (!number) return null;
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}

export function getEventWhatsAppMessage(eventName: string): string {
  return `Ciao ZAK, vorrei ricevere informazioni per ${eventName.toLowerCase()}.`;
}

export function getContactWhatsAppMessage(data: ContactWhatsAppData): string {
  const lines = [
    "Ciao ZAK, vorrei ricevere informazioni per organizzare un evento.",
    "",
    `Nome e cognome: ${data.name}`,
    `Telefono: ${data.phone}`,
    data.email ? `Email: ${data.email}` : "",
    data.eventType ? `Tipologia di evento: ${data.eventType}` : "",
    data.eventDate ? `Data indicativa: ${data.eventDate}` : "",
    data.guests ? `Numero indicativo di invitati: ${data.guests}` : "",
    data.message ? `Messaggio: ${data.message}` : "",
    data.source ? `(Rif. sito: ${data.source})` : "",
  ];

  return lines.filter((line, index) => line || index === 1).join("\n");
}
