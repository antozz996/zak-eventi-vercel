import { ArrowRight } from "lucide-react";
import { Link } from "../lib/router";

const occasions = [
  { path: "/diciottesimi", label: "Sala per diciottesimi" },
  { path: "/compleanni", label: "Sala per compleanni" },
  { path: "/comunioni", label: "Sala per comunioni" },
  { path: "/battesimi", label: "Sala per battesimi" },
  { path: "/cerimonie", label: "Cerimonie e promesse" },
  { path: "/lauree", label: "Feste di laurea" },
  { path: "/feste-private", label: "Feste private" },
];

/** Collegamenti tra le pagine evento: chi arriva da Google su un'occasione trova subito le altre. */
export function OtherOccasions({ path }: { path: string }) {
  const normalized = path.replace(/\/$/, "") || "/";
  if (!occasions.some((item) => item.path === normalized)) return null;
  return (
    <section className="other-occasions" aria-labelledby="other-occasions-title">
      <div className="container">
        <h2 id="other-occasions-title">Altre occasioni ad Arzano</h2>
        <ul>
          {occasions.filter((item) => item.path !== normalized).map((item) => (
            <li key={item.path}>
              <Link to={item.path}>{item.label} <ArrowRight aria-hidden="true" size={16} /></Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
