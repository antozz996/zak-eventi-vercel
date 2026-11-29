import { ArrowUpRight } from "lucide-react";
import { Link } from "../lib/router";
import type { EventType } from "../types/content";
import { MediaPlaceholder } from "./MediaPlaceholder";
import { EventPhoto } from "./EventPhoto";

/** Inviti specifici al posto del generico "Scopri" (anchor text descrittivi). */
const ctaLabels: Record<string, string> = {
  diciottesimi: "Vedi i diciottesimi",
  compleanni: "Vedi i compleanni",
  comunioni: "Vedi le comunioni",
  battesimi: "Vedi i battesimi",
  cerimonie: "Vedi le cerimonie",
  "feste-private": "Vedi le feste private",
  lauree: "Vedi le feste di laurea",
  "eventi-personalizzati": "Vedi gli eventi su misura",
};

export function EventCard({ event }: { event: EventType }) {
  const destination =
    event.slug === "diciottesimi"
      ? "/diciottesimi"
      : event.slug === "comunioni"
        ? "/comunioni"
        : event.slug === "battesimi"
          ? "/battesimi"
          : event.slug === "compleanni"
          ? "/compleanni"
          : event.slug === "feste-private"
            ? "/feste-private"
            : event.slug === "lauree"
              ? "/lauree"
              : `/eventi#${event.slug}`;
  return (
    <article className="event-card">
      {event.media ? <EventPhoto src={event.media} alt={event.mediaAlt ?? event.title} aspect="portrait" sizes="(max-width: 559px) calc(100vw - 2.5rem), (max-width: 959px) calc((100vw - 3.5rem) / 2), 33vw" /> : <MediaPlaceholder label={`Foto ${event.title}`} aspect="portrait" />}
      <div className="event-card__shade" />
      {/* Rende cliccabile tutta la card; il link vero, per tastiera e lettori di schermo, è quello sotto. */}
      <Link to={destination} className="event-card__overlay" aria-hidden="true" tabIndex={-1} />

      <div className="event-card__content">
        <p>{event.moment}</p>
        <h3>{event.title}</h3>
        <Link to={destination} className="event-card__link">
          {ctaLabels[event.slug] ?? `Vedi ${event.title.toLowerCase()}`} <ArrowUpRight aria-hidden="true" size={18} />
        </Link>
      </div>
    </article>
  );
}
