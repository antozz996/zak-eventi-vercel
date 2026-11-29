import { Facebook, Instagram, Mail, MapPin, Phone, Star } from "lucide-react";
import { navigation, siteConfig } from "../data/siteConfig";
import { Link } from "../lib/router";
import { Brand } from "./Brand";
import { OPEN_CONSENT_EVENT } from "./CookieBanner";
import { WhatsAppButton } from "./WhatsAppButton";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container site-footer__grid">
        <div className="site-footer__brand">
          <Brand />
          <p>{siteConfig.payoff}</p>
          <WhatsAppButton label="WhatsApp" />
        </div>
        <div>
          <h2>Esplora</h2>
          <nav aria-label="Navigazione footer">
            {navigation.map((item) => <Link key={item.href} to={item.href}>{item.label}</Link>)}
            <Link to="/come-raggiungerci">Come raggiungerci</Link>
          </nav>
        </div>
        <div>
          <h2>Contatti</h2>
          <ul className="footer-contacts">
            <li><MapPin aria-hidden="true" /> {siteConfig.contact.address}</li>
            <li>
              <Phone aria-hidden="true" />
              <a href={siteConfig.contact.phoneHref}>{siteConfig.contact.phone}</a>
            </li>
            {siteConfig.contact.email && <li><Mail aria-hidden="true" /><a href={`mailto:${siteConfig.contact.email}`}>{siteConfig.contact.email}</a></li>}
            <li>
              <Star aria-hidden="true" />
              <a href={`https://search.google.com/local/writereview?placeid=${siteConfig.googleReviews.placeId}`} target="_blank" rel="noreferrer">
                Lascia una recensione su Google<span className="sr-only"> (si apre in una nuova scheda)</span>
              </a>
            </li>
          </ul>
        </div>
        {(siteConfig.social.instagram || siteConfig.social.facebook) && <div>
          <h2>Seguici</h2>
          <div className="social-links">
            {siteConfig.social.instagram && (
              <a href={siteConfig.social.instagram} target="_blank" rel="noreferrer" aria-label="Instagram (si apre in una nuova scheda)"><Instagram /></a>
            )}
            {siteConfig.social.facebook && (
              <a href={siteConfig.social.facebook} target="_blank" rel="noreferrer" aria-label="Facebook (si apre in una nuova scheda)"><Facebook /></a>
            )}
          </div>
        </div>}
      </div>
      <div className="container site-footer__bottom">
        <div>
          <p>© {new Date().getFullYear()} ZAK Eventi.</p>
          <p>
            {siteConfig.legal.companyName} · {siteConfig.legal.registeredOffice} · P.IVA {siteConfig.legal.vatNumber} ·
            REA {siteConfig.legal.rea} · Capitale sociale {siteConfig.legal.shareCapital}
          </p>
        </div>
        <div>
          <Link to="/privacy-policy">Privacy Policy</Link>
          <Link to="/cookie-policy">Cookie Policy</Link>
          <button type="button" className="footer-link-button" onClick={() => window.dispatchEvent(new Event(OPEN_CONSENT_EVENT))}>
            Preferenze cookie
          </button>
        </div>
      </div>
    </footer>
  );
}
