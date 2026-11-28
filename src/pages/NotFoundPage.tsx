import { MessageCircle } from "lucide-react";
import { Link } from "../lib/router";
import { Seo } from "../components/Seo";
import { getWhatsAppLink } from "../utils/whatsapp";

const shortcuts = [
  { to: "/compleanni", label: "Compleanni" },
  { to: "/diciottesimi", label: "Diciottesimi" },
  { to: "/comunioni", label: "Comunioni" },
  { to: "/location", label: "La location" },
  { to: "/contatti", label: "Contatti" },
];

export function NotFoundPage() {
  const whatsapp = getWhatsAppLink();
  return (
    <section className="not-found">
      <Seo title="Pagina non trovata | ZAK Eventi" description="La pagina richiesta non è disponibile." path="/404" noIndex />
      <div className="container">
        <p className="eyebrow">Errore 404</p>
        <h1>Questa scena non è ancora stata scritta.</h1>
        <p>La pagina che cerchi non esiste più o è stata spostata. Da qui puoi ripartire:</p>
        <nav className="inline-links" aria-label="Pagine principali">
          {shortcuts.map((item) => <Link key={item.to} to={item.to}>{item.label}</Link>)}
        </nav>
        <div className="button-group">
          <Link className="button button--gold" to="/">Torna alla home</Link>
          {whatsapp && (
            <a className="button button--ghost" href={whatsapp} target="_blank" rel="noreferrer">
              <MessageCircle aria-hidden="true" size={18} />
              Scrivici su WhatsApp<span className="sr-only"> (si apre in una nuova scheda)</span>
            </a>
          )}
        </div>
      </div>
    </section>
  );
}
