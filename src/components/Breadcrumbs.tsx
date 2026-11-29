import { ChevronRight } from "lucide-react";
import { Link } from "../lib/router";
import { getBreadcrumbTrail, pageRoutes } from "../data/seo";

/** Breadcrumb visibile, con lo stesso percorso del BreadcrumbList nei dati strutturati. */
export function Breadcrumbs({ path }: { path: string }) {
  const normalized = path.replace(/\/$/, "") || "/";
  if (normalized === "/" || !(pageRoutes as readonly string[]).includes(normalized)) return null;
  const trail = getBreadcrumbTrail(normalized);
  const onLightPage = normalized === "/privacy-policy" || normalized === "/cookie-policy";
  return (
    <nav className={`breadcrumbs${onLightPage ? " breadcrumbs--dark" : ""}`} aria-label="Percorso">
      <ol className="container">
        {trail.map((crumb, index) => {
          const last = index === trail.length - 1;
          return (
            <li key={crumb.path}>
              {last ? (
                <span aria-current="page">{crumb.name}</span>
              ) : (
                <>
                  <Link to={crumb.path}>{crumb.name}</Link>
                  <ChevronRight aria-hidden="true" size={14} />
                </>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
