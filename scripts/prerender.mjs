import { mkdir, readFile, rm, writeFile } from "node:fs/promises";
import { createServer } from "vite";
import { dirname } from "node:path";

const server = await createServer({ server: { middlewareMode: true }, appType: "custom" });
try {
  const { render, getPageImage, getPageSeo, getPageSocialImage, getRouteFile, getStructuredData, imageProps, pageRoutes, siteConfig, socialImageSize } = await server.ssrLoadModule("/src/entry-server.tsx");
  // La foto dell'hero è l'elemento LCP della home: la precarichiamo con lo stesso srcset dell'<img>.
  const heroSrcSet = imageProps(siteConfig.heroPoster).srcSet ?? siteConfig.heroPoster;
  const heroPreload = `<link rel="preload" as="image" href="${siteConfig.heroPoster}" imagesrcset="${heroSrcSet}" imagesizes="100vw" fetchpriority="high" />`;
  const template = await readFile("dist/index.html", "utf8");
  // Ogni pagina ha un chunk JS proprio: lo dichiariamo nell'HTML così il browser
  // lo scarica in parallelo al bundle principale invece che dopo.
  const manifest = JSON.parse(await readFile("dist/.vite/manifest.json", "utf8"));
  const chunkFiles = (key, seen = new Set()) => {
    const chunk = manifest[key];
    if (!chunk || seen.has(key)) return seen;
    seen.add(key);
    for (const imported of chunk.imports ?? []) chunkFiles(imported, seen);
    return seen;
  };
  const preloadTags = (path) => [...chunkFiles(getRouteFile(path))]
    .map((key) => `/${manifest[key].file}`)
    .filter((file) => !template.includes(file))
    .map((file) => `<link rel="modulepreload" crossorigin href="${file}" />`)
    .join("\n      ");
  const escape = (value) => value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");
  for (const path of [...pageRoutes, "/404"]) {
    const meta = getPageSeo(path);
    const url = `${siteConfig.siteUrl}${path}`;
    const image = `${siteConfig.siteUrl}${getPageSocialImage(path)}`;
    const head = `<title>${escape(meta.title)}</title>
      <meta name="description" content="${escape(meta.description)}" />
      <meta name="robots" content="${meta.noIndex ? "noindex, follow" : "index, follow, max-image-preview:large"}" />
      <link rel="canonical" href="${url}" />
      <meta property="og:title" content="${escape(meta.title)}" />
      <meta property="og:description" content="${escape(meta.description)}" />
      <meta property="og:url" content="${url}" />
      <meta property="og:type" content="${path.startsWith("/guide/") ? "article" : "website"}" />
      <meta property="og:locale" content="it_IT" />
      <meta property="og:site_name" content="ZAK Eventi" />
      <meta property="og:image" content="${image}" />
      <meta property="og:image:type" content="image/jpeg" />
      <meta property="og:image:width" content="${socialImageSize.width}" />
      <meta property="og:image:height" content="${socialImageSize.height}" />
      <meta property="og:image:alt" content="Ingresso di una festeggiata alla location ZAK Eventi" />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content="${escape(meta.title)}" />
      <meta name="twitter:description" content="${escape(meta.description)}" />
      <meta name="twitter:image" content="${image}" />
      ${path === "/" ? heroPreload : ""}
      ${preloadTags(path)}
      <script id="site-schema" type="application/ld+json">${JSON.stringify(getStructuredData(path, meta.title)).replace(/</g, "\\u003c")}</script>`;
    const output = path === "/" ? "dist/index.html" : path === "/404" ? "dist/404.html" : `dist${path}/index.html`;
    await mkdir(dirname(output), { recursive: true });
    await writeFile(output, template.replace(/<!--seo-start-->[\s\S]*?<!--seo-end-->/, `<!--seo-start-->${head}<!--seo-end-->`).replace('<div id="root"></div>', `<div id="root">${render(path)}</div>`));
  }
  await rm("dist/.vite", { recursive: true, force: true });
  const indexedRoutes = pageRoutes.filter((path) => !getPageSeo(path).noIndex);
  // Ogni deploy rigenera tutte le pagine: la data di build è il lastmod di ciascuna.
  const buildDate = new Date().toISOString().slice(0, 10);
  await writeFile("dist/sitemap.xml", `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n${indexedRoutes.map(path => `<url><loc>${siteConfig.siteUrl}${path}</loc><lastmod>${buildDate}</lastmod><image:image><image:loc>${siteConfig.siteUrl}${getPageImage(path)}</image:loc></image:image></url>`).join("\n")}\n</urlset>`);
  await writeFile("dist/robots.txt", `User-agent: *\nAllow: /\n\nSitemap: ${siteConfig.siteUrl}/sitemap.xml\n`);
  // llms.txt: riepilogo in Markdown per assistenti e motori di ricerca AI.
  const pageLine = (path) => {
    const meta = getPageSeo(path);
    return `- [${meta.title.split(" | ")[0]}](${siteConfig.siteUrl}${path === "/" ? "" : path}): ${meta.description}`;
  };
  const guideRoutes = indexedRoutes.filter((path) => path.startsWith("/guide/"));
  const mainRoutes = indexedRoutes.filter((path) => !path.startsWith("/guide/"));
  await writeFile("dist/llms.txt", [
    `# ${siteConfig.name}`,
    "",
    `> ${siteConfig.description}`,
    "",
    "## Contatti",
    "",
    `- Indirizzo: ${siteConfig.contact.address}`,
    `- Telefono e WhatsApp: +${siteConfig.contact.whatsapp}`,
    `- Google Maps: ${siteConfig.contact.googleMapsUrl}`,
    `- Richiesta di disponibilità: ${siteConfig.siteUrl}/contatti`,
    "",
    "## Pagine",
    "",
    ...mainRoutes.map(pageLine),
    "",
    "## Guide",
    "",
    ...guideRoutes.map(pageLine),
    "",
  ].join("\n"));
  console.log(`Prerender: ${pageRoutes.length} pagine + 404; ${indexedRoutes.length} URL in sitemap.`);
} finally {
  await server.close();
}
