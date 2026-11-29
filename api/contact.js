// Copia email della richiesta del modulo contatti (riserva nel caso WhatsApp non si apra o l'utente non invii).
// Resta spenta finché mancano le variabili d'ambiente: RESEND_API_KEY, CONTACT_EMAIL_TO, CONTACT_EMAIL_FROM.

const ALLOWED_HOSTS = [/^https:\/\/www\.zakeventi\.com$/, /^https:\/\/zak-eventi-vercel[a-z0-9-]*\.vercel\.app$/, /^http:\/\/localhost:\d+$/];
const LIMITS = { name: 100, phone: 30, email: 200, eventType: 60, eventDate: 20, guests: 6, message: 1500, source: 120 };

function json(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store", "X-Content-Type-Options": "nosniff" },
  });
}

function clean(value, max) {
  return String(value ?? "").replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "").trim().slice(0, max);
}

export function buildContactEmail(input) {
  const data = Object.fromEntries(Object.entries(LIMITS).map(([key, max]) => [key, clean(input?.[key], max)]));
  if (!data.name || data.phone.replace(/\D/g, "").length < 6) return null;
  const rows = [
    ["Nome e cognome", data.name],
    ["Telefono", data.phone],
    ["Email", data.email],
    ["Tipologia di evento", data.eventType],
    ["Data indicativa", data.eventDate],
    ["Invitati", data.guests],
    ["Messaggio", data.message],
    ["Provenienza", data.source],
  ].filter(([, value]) => value);
  return {
    subject: `Nuova richiesta dal sito: ${data.eventType || "evento"} · ${data.name}`,
    text: [
      "Richiesta arrivata dal modulo contatti di zakeventi.com.",
      "Il cliente è stato indirizzato anche su WhatsApp: se non vi ha scritto, ricontattatelo voi.",
      "",
      ...rows.map(([label, value]) => `${label}: ${value}`),
    ].join("\n"),
    replyTo: /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email) ? data.email : undefined,
  };
}

async function handle(request, body, env) {
  if (request.method !== "POST") return json({ error: "Metodo non consentito" }, 405);
  const origin = request.headers.origin || "";
  if (!ALLOWED_HOSTS.some((pattern) => pattern.test(origin))) return json({ error: "Origine non consentita" }, 403);
  if (!env.RESEND_API_KEY || !env.CONTACT_EMAIL_TO || !env.CONTACT_EMAIL_FROM) return json({ configured: false }, 503);

  // Campo esca nascosto: se compilato è un bot, rispondiamo ok senza inviare.
  if (clean(body?.website, 200)) return json({ ok: true });

  const email = buildContactEmail(body);
  if (!email) return json({ error: "Dati non validi" }, 400);

  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    signal: AbortSignal.timeout(8000),
    headers: { Authorization: `Bearer ${env.RESEND_API_KEY}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: env.CONTACT_EMAIL_FROM,
      to: env.CONTACT_EMAIL_TO.split(",").map((item) => item.trim()).filter(Boolean),
      subject: email.subject,
      text: email.text,
      ...(email.replyTo ? { reply_to: email.replyTo } : {}),
    }),
  });
  return response.ok ? json({ ok: true }) : json({ error: "Invio non riuscito" }, 502);
}

export default async function handler(request, response) {
  let result;
  try {
    const body = typeof request.body === "string" ? JSON.parse(request.body || "{}") : request.body ?? {};
    result = await handle(request, body, process.env);
  } catch {
    result = json({ error: "Richiesta non valida" }, 400);
  }
  if (request.method !== "POST") response.setHeader("Allow", "POST");
  for (const [name, value] of result.headers) response.setHeader(name, value);
  response.status(result.status).send(await result.text());
}
