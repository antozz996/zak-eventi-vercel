import { eventFaqs } from "./faqs";
import { eventTypes, navigation, pageMeta, siteConfig } from "./siteConfig";

export type BreadcrumbItem = { name: string; path: string };

const eventLandingPaths = new Set(["/diciottesimi", "/compleanni", "/comunioni", "/battesimi", "/cerimonie", "/feste-private", "/lauree"]);
const extraLabels: Record<string, string> = {
  "/come-raggiungerci": "Come raggiungerci",
  "/privacy-policy": "Privacy Policy",
  "/cookie-policy": "Cookie Policy",
};

/** Percorso Home > (Guide | Eventi) > pagina: alimenta sia il breadcrumb visibile sia il BreadcrumbList. */
export function getBreadcrumbTrail(path: string): BreadcrumbItem[] {
  const normalized = path.replace(/\/$/, "") || "/";
  if (normalized === "/") return [];
  const label =
    navigation.find((item) => item.href === normalized)?.label ??
    eventTypes.find((item) => `/${item.slug}` === normalized)?.title ??
    extraLabels[normalized] ??
    getPageSeo(normalized).title.split(" | ")[0];
  const trail: BreadcrumbItem[] = [{ name: "Home", path: "/" }];
  if (normalized.startsWith("/guide/")) trail.push({ name: "Guide", path: "/guide" });
  else if (eventLandingPaths.has(normalized)) trail.push({ name: "Eventi", path: "/eventi" });
  trail.push({ name: label, path: normalized });
  return trail;
}

export const pageRoutes = ["/", "/location", "/eventi", "/diciottesimi", "/comunioni", "/battesimi", "/compleanni", "/feste-private", "/lauree", "/cerimonie", "/servizi", "/perche-scegliere-zak", "/guide", "/guide/come-scegliere-sala-diciottesimo-napoli", "/guide/quanto-costa-diciottesimo-napoli", "/guide/buffet-o-cena-servita-diciottesimo", "/guide/checklist-diciottesimo", "/guide/come-organizzare-comunione-napoli", "/guide/quanto-prima-prenotare-sala-diciottesimo", "/guide/allestimento-diciottesimo-napoli", "/guide/festa-50-anni-napoli", "/guide/come-organizzare-battesimo-napoli", "/guide/festa-di-laurea-napoli", "/guide/quanti-invitati-festa-sala", "/gallery", "/contatti", "/come-raggiungerci", "/privacy-policy", "/cookie-policy"];

const pageImages: Record<string, string> = {
  "/": "/images/events/ingresso-abito-blu.webp",
  "/location": "/images/events/xtgb6517.webp",
  "/eventi": "/images/events/xtgb2618.webp",
  "/diciottesimi": "/images/events/xtgb3357.webp",
  "/comunioni": "/images/events/xtgb6585.webp",
  "/battesimi": "/images/events/xtgb6585.webp",
  "/compleanni": "/images/events/xtgb3320.webp",
  "/feste-private": "/images/events/xtgb2648.webp",
  "/lauree": "/images/events/xtgb9908.webp",
  "/cerimonie": "/images/events/xtgb5080.webp",
  "/servizi": "/images/events/xtgb5080.webp",
  "/perche-scegliere-zak": "/images/events/xtgb2618.webp",
  "/guide": "/images/events/xtgb3357.webp",
  "/gallery": "/images/events/xtgb2618.webp",
  "/contatti": "/images/events/xtgb6517.webp",
  "/come-raggiungerci": "/images/events/xtgb6517.webp",
};

const guideImages: Record<string, string> = {
  "/guide/come-scegliere-sala-diciottesimo-napoli": "/images/events/xtgb3357.webp",
  "/guide/quanto-costa-diciottesimo-napoli": "/images/events/xtgb3531.webp",
  "/guide/buffet-o-cena-servita-diciottesimo": "/images/events/xtgb6517.webp",
  "/guide/checklist-diciottesimo": "/images/events/xtgb1140.webp",
  "/guide/come-organizzare-comunione-napoli": "/images/events/xtgb5080.webp",
  "/guide/quanto-prima-prenotare-sala-diciottesimo": "/images/events/xtgb2834.webp",
  "/guide/allestimento-diciottesimo-napoli": "/images/events/xtgb3529.webp",
  "/guide/festa-50-anni-napoli": "/images/events/xtgb9908.webp",
  "/guide/come-organizzare-battesimo-napoli": "/images/events/xtgb6517.webp",
  "/guide/festa-di-laurea-napoli": "/images/events/xtgb2618.webp",
  "/guide/quanti-invitati-festa-sala": "/images/events/xtgb2648.webp",
};

/** Guide pubblicate dopo il lancio: data e sezione per il markup Article. */
const newGuides: Record<string, { date: string; section: string }> = {
  "/guide/festa-50-anni-napoli": { date: "2026-11-29", section: "Compleanni" },
  "/guide/come-organizzare-battesimo-napoli": { date: "2026-11-29", section: "Battesimi" },
  "/guide/festa-di-laurea-napoli": { date: "2026-11-29", section: "Lauree" },
  "/guide/quanti-invitati-festa-sala": { date: "2026-11-29", section: "Organizzazione" },
};

export function getPageImage(path: string) {
  return guideImages[path] ?? pageImages[path] ?? siteConfig.heroPoster;
}

/** Anteprima per WhatsApp, Facebook e simili: JPG 1200×630 ricavato dall'immagine della pagina. */
export const socialImageSize = { width: 1200, height: 630 } as const;

export function getPageSocialImage(path: string) {
  const name = getPageImage(path).replace(/^.*\//, "").replace(/\.webp$/, "");
  return `/images/og/${name}.jpg`;
}

const routeMeta = {
  "/": pageMeta.home,
  "/location": pageMeta.location,
  "/eventi": pageMeta.eventi,
  "/diciottesimi": pageMeta.diciottesimi,
  "/comunioni": pageMeta.comunioni,
  "/battesimi": pageMeta.battesimi,
  "/compleanni": pageMeta.compleanni,
  "/feste-private": pageMeta["feste-private"],
  "/lauree": pageMeta.lauree,
  "/cerimonie": pageMeta.cerimonie,
  "/servizi": pageMeta.servizi,
  "/perche-scegliere-zak": pageMeta.percheZak,
  "/guide": pageMeta.guide,
  "/guide/come-scegliere-sala-diciottesimo-napoli": pageMeta.guideDiciottesimo,
  "/guide/quanto-costa-diciottesimo-napoli": pageMeta.guideCostoDiciottesimo,
  "/guide/buffet-o-cena-servita-diciottesimo": pageMeta.guideBuffetCena,
  "/guide/checklist-diciottesimo": pageMeta.guideChecklistDiciottesimo,
  "/guide/come-organizzare-comunione-napoli": pageMeta.guideComunione,
  "/guide/quanto-prima-prenotare-sala-diciottesimo": pageMeta.guidePrenotazioneDiciottesimo,
  "/guide/allestimento-diciottesimo-napoli": pageMeta.guideAllestimentoDiciottesimo,
  "/guide/festa-50-anni-napoli": pageMeta.guideFesta50,
  "/guide/come-organizzare-battesimo-napoli": pageMeta.guideBattesimo,
  "/guide/festa-di-laurea-napoli": pageMeta.guideLaurea,
  "/guide/quanti-invitati-festa-sala": pageMeta.guideInvitati,
  "/gallery": pageMeta.gallery,
  "/contatti": pageMeta.contatti,
  "/come-raggiungerci": pageMeta.comeRaggiungerci,
} as const;

export function getPageSeo(path: string) {
  const normalized = path.replace(/\/$/, "") || "/";
  const meta = routeMeta[normalized as keyof typeof routeMeta];
  if (meta) return { ...meta, noIndex: false };
  const legal = normalized === "/privacy-policy" || normalized === "/cookie-policy";
  return {
    title: legal ? `${normalized === "/privacy-policy" ? "Privacy Policy" : "Cookie Policy"} | ZAK Eventi` : "Pagina non trovata | ZAK Eventi",
    description: legal ? "Informazioni sulla privacy e sull’utilizzo del sito ZAK Eventi." : "La pagina richiesta non è disponibile.",
    noIndex: true,
  };
}

export function getStructuredData(path: string, title: string) {
  const origin = siteConfig.siteUrl;
  const url = `${origin}${path}`;

  const organization = {
    "@type": "Organization",
    "@id": `${origin}/#organization`,
    name: siteConfig.name,
    legalName: siteConfig.legal.companyName,
    logo: { "@type": "ImageObject", url: `${origin}/logos/zak-logo-oro.png`, width: 900, height: 524 },
    url: origin,
    telephone: "+393533198020",
    vatID: `IT${siteConfig.legal.vatNumber}`,
    address: {
      "@type": "PostalAddress",
      streetAddress: "Via Napoli 270",
      postalCode: "80022",
      addressLocality: "Arzano",
      addressRegion: "Campania",
      addressCountry: "IT",
    },
  };

  // Coordinate, orari e profili social entrano nello schema solo quando sono compilati in siteConfig.
  const { latitude, longitude } = siteConfig.contact.geo;
  const geo = latitude && longitude
    ? { geo: { "@type": "GeoCoordinates", latitude: Number(latitude), longitude: Number(longitude) } }
    : {};
  const openingHours = siteConfig.contact.openingHoursSpecification.length
    ? {
        openingHoursSpecification: siteConfig.contact.openingHoursSpecification.map((slot) => ({
          "@type": "OpeningHoursSpecification",
          dayOfWeek: slot.days,
          opens: slot.opens,
          closes: slot.closes,
        })),
      }
    : {};
  const socialProfiles = [siteConfig.social.instagram, siteConfig.social.facebook].filter(Boolean);

  const venue = {
    "@type": ["LocalBusiness", "EventVenue"],
    "@id": `${origin}/#venue`,
    name: siteConfig.name,
    url: origin,
    telephone: "+393533198020",
    description: siteConfig.description,
    logo: `${origin}/logos/zak-logo-oro.png`,
    image: `${origin}${siteConfig.heroPoster}`,
    hasMap: siteConfig.contact.googleMapsUrl,
    sameAs: [siteConfig.contact.googleMapsUrl, ...socialProfiles],
    areaServed: [
      { "@type": "City", name: "Arzano" },
      { "@type": "City", name: "Napoli" },
    ],
    ...geo,
    ...openingHours,
    address: {
      "@type": "PostalAddress",
      streetAddress: "Via Napoli 270",
      postalCode: "80022",
      addressLocality: "Arzano",
      addressRegion: "Campania",
      addressCountry: "IT",
    },
  };

  const website = {
    "@type": "WebSite",
    "@id": `${origin}/#website`,
    url: origin,
    name: siteConfig.name,
    inLanguage: "it-IT",
    publisher: { "@id": organization["@id"] },
  };

  const webpage = {
    "@type": "WebPage",
    "@id": `${url}#webpage`,
    url,
    name: title,
    inLanguage: "it-IT",
    isPartOf: { "@id": website["@id"] },
    about: { "@id": venue["@id"] },
  };

  const breadcrumbs = path === "/" ? [] : [{
    "@type": "BreadcrumbList",
    itemListElement: getBreadcrumbTrail(path).map((crumb, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: crumb.name,
      item: crumb.path === "/" ? `${origin}/` : `${origin}${crumb.path}`,
    })),
  }];

  const article = path.startsWith("/guide/") ? [{
    "@type": "Article",
    "@id": `${url}#article`,
    headline: title.split(" | ")[0],
    mainEntityOfPage: { "@id": webpage["@id"] },
    author: { "@id": organization["@id"] },
    publisher: { "@id": organization["@id"] },
    datePublished: newGuides[path]?.date ?? "2026-10-07",
    dateModified: newGuides[path]?.date ?? ([
      "/guide/come-scegliere-sala-diciottesimo-napoli",
      "/guide/buffet-o-cena-servita-diciottesimo",
      "/guide/come-organizzare-comunione-napoli",
      "/guide/quanto-prima-prenotare-sala-diciottesimo",
    ].includes(path) ? "2026-10-08" : "2026-10-07"),
    image: `${origin}${getPageImage(path)}`,
    articleSection: newGuides[path]?.section ?? (path.includes("comunione") ? "Comunioni" : "Diciottesimi"),
    inLanguage: "it-IT",
  }] : [];

  // Servizi realmente offerti; non creiamo prezzi, Offer o eventi fittizi.
  const serviceNames: Record<string, string> = {
    "/compleanni": "Location in esclusiva per feste di compleanno",
    "/diciottesimi": "Organizzazione di diciottesimi in esclusiva",
    "/comunioni": "Ricevimenti per comunioni",
    "/battesimi": "Ricevimenti per battesimi",
    "/feste-private": "Location per feste private",
    "/lauree": "Location per feste di laurea",
    "/cerimonie": "Ricevimenti per cerimonie, promesse e matrimoni",
  };
  const service = serviceNames[path] ? [{
    "@type": "Service",
    "@id": `${url}#service`,
    name: serviceNames[path],
    serviceType: serviceNames[path],
    provider: { "@id": venue["@id"] },
    areaServed: { "@type": "City", name: "Arzano" },
    url,
  }] : [];

  // FAQPage solo dove le stesse domande sono visibili nella pagina.
  const faqs = eventFaqs[path];
  const faqPage = faqs ? [{
    "@type": "FAQPage",
    "@id": `${url}#faq`,
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.q,
      acceptedAnswer: { "@type": "Answer", text: faq.a },
    })),
  }] : [];

  return { "@context": "https://schema.org", "@graph": [organization, venue, website, webpage, ...service, ...faqPage, ...article, ...breadcrumbs] };
}
