import { CalendarCheck, KeyRound, Music2, Star } from "lucide-react";
import { siteConfig } from "../data/siteConfig";

/**
 * Motivi concreti e verificabili per scegliere ZAK (nessun confronto con i concorrenti, solo fatti già pubblicati sul sito).
 */
export function ReasonsToChoose({ headingLevel = "h2" }: { headingLevel?: "h2" | "h3" }) {
  const Heading = headingLevel;
  const { rating, reviewCount } = siteConfig.googleReviews;
  const reasons = [
    {
      icon: KeyRound,
      title: "Un solo evento alla volta",
      text: "Sala interna e terrazza sono riservate ai tuoi ospiti: nessun'altra festa in contemporanea.",
    },
    {
      icon: Music2,
      title: "Nei diciottesimi c'è già tutto il necessario",
      text: "I pacchetti prevedono DJ, speaker, fotografo, allestimenti, food & beverage e torta.",
    },
    {
      icon: CalendarCheck,
      title: "Sopralluogo gratuito e preventivo scritto",
      text: "Vieni a vedere la sala senza impegno; poi ricevi la proposta con inclusi ed extra, prima di confermare.",
    },
    {
      icon: Star,
      title: `${rating.toLocaleString("it-IT", { minimumFractionDigits: 1 })} su Google, ${reviewCount} recensioni`,
      text: "Le famiglie che hanno festeggiato qui lo raccontano: accoglienza, cucina e organizzazione.",
    },
  ];
  return (
    <ul className="reasons-grid">
      {reasons.map(({ icon: Icon, title, text }) => (
        <li key={title}>
          <Icon aria-hidden="true" strokeWidth={1.5} />
          <Heading>{title}</Heading>
          <p>{text}</p>
        </li>
      ))}
    </ul>
  );
}
