import { COPY as PRIVACY_COPY } from "../i18n/pages/privatliv";

/** Reversible presentation switch: original routes, content and backend stay intact. */
export const NEUTRAL_PUBLIC_PRESENTATION = true;
export const ROBOTS = "noindex, follow";
export const ISEN_URL = "https://www.isenenergy.com/";
export const EMPTY_SITEMAP = '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"></urlset>\n';
export const CRAWLER_RULES = "User-agent: *\nAllow: /\n";

export const NEUTRAL_COPY = {
  da: {
    body: "Hjemmesiden er midlertidigt sat på pause. Du kan læse mere om ISEN på isenenergy.com.",
    link: "Besøg ISEN", group: "En del af Freyra Group ApS", privacy: "Privatlivspolitik", home: "GoFreyra",
  },
  en: {
    body: "The website is temporarily on hold. You can read more about ISEN at isenenergy.com.",
    link: "Visit ISEN", group: "Part of Freyra Group ApS", privacy: "Privacy policy", home: "GoFreyra",
  },
  de: {
    body: "Die Website ist vorübergehend pausiert. Mehr über ISEN erfahren Sie auf isenenergy.com.",
    link: "ISEN besuchen", group: "Teil der Freyra Group ApS", privacy: "Datenschutzerklärung", home: "GoFreyra",
  },
};

export function publicLocale(pathname: string): keyof typeof NEUTRAL_COPY {
  const first = pathname.split("/")[1];
  return first === "en" || first === "de" ? first : "da";
}

/** GET/HEAD pages only. Never intercept RPC, auth, queue handlers or static assets. */
export function isPublicPageRequest(request: Request): boolean {
  if (!NEUTRAL_PUBLIC_PRESENTATION || !["GET", "HEAD"].includes(request.method)) return false;
  const path = new URL(request.url).pathname;
  if (/^\/(?:api|lovable|auth|_serverFn|__[^/]*|src|node_modules|assets)(?:\/|$)/.test(path) || path.startsWith("/@")) return false;
  if (path === "/robots.txt" || path === "/sitemap.xml") return false;
  return !/\.(?:css|js|mjs|map|json|svg|png|jpe?g|webp|gif|ico|woff2?|ttf|otf|pdf|txt|xml|webmanifest)$/i.test(path);
}

function escapeHtml(text: string): string {
  return text.replace(/[&<>"']/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char] ?? char);
}

export type PublicAssets = { logo: string; styles: string; neutralStyles: string };

export function renderPublicPage(pathname: string, assets: PublicAssets): string {
  const locale = publicLocale(pathname);
  const t = NEUTRAL_COPY[locale];
  const prefix = locale === "da" ? "" : `/${locale}`;
  const privacy = /^\/(?:en\/|de\/)?privatlivspolitik\/?$/.test(pathname);
  const policy = PRIVACY_COPY[locale];
  const title = privacy ? `${t.privacy} | GoFreyra` : "GoFreyra";
  // No old marketing descriptions or structured data, including on privacy pages.
  const description = t.body;
  const section = (heading: string, paragraphs: string[]) => `<section class="neutral-policy-section"><h2>${escapeHtml(heading)}</h2>${paragraphs.map((p) => `<p>${escapeHtml(p)}</p>`).join("")}</section>`;
  const policyBody = privacy ? `<article class="neutral-policy"><h1>${escapeHtml(t.privacy)}</h1><p>${escapeHtml(policy.updated)}</p>${policy.translationNotice ? `<p>${escapeHtml(policy.translationNotice)}</p>` : ""}${
    section(policy.controller.title, [policy.controller.description, policy.controller.contact]) +
    section(policy.collection.title, [policy.collection.contactForm, policy.collection.workspace]) +
    section(policy.purpose.title, [policy.purpose.description]) +
    section(policy.retention.title, [policy.retention.description]) +
    section(policy.disclosure.title, [policy.disclosure.description]) +
    section(policy.cookies.title, [policy.cookies.description]) +
    section(policy.rights.title, [policy.rights.description, policy.rights.complaint]) +
    section(policy.changes.title, [policy.changes.description])
  }</article>` : `<div class="neutral-message"><h1>GoFreyra</h1><p>${escapeHtml(t.body)}</p><a class="neutral-primary" href="${ISEN_URL}">${escapeHtml(t.link)} <span aria-hidden="true">↗</span></a></div>`;
  return `<!doctype html><html lang="${locale}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>${escapeHtml(title)}</title><meta name="robots" content="${ROBOTS}"><meta name="description" content="${escapeHtml(description)}"><meta property="og:title" content="${escapeHtml(title)}"><meta property="og:description" content="${escapeHtml(description)}"><meta property="og:type" content="website"><meta name="twitter:card" content="summary"><meta name="twitter:title" content="${escapeHtml(title)}"><meta name="twitter:description" content="${escapeHtml(description)}"><link rel="icon" href="/favicon.png"><link rel="stylesheet" href="${escapeHtml(assets.styles)}"><link rel="stylesheet" href="${escapeHtml(assets.neutralStyles)}"></head><body class="neutral-public"><div class="neutral-shell"><header class="neutral-header"><img src="${escapeHtml(assets.logo)}" width="305" height="100" alt="GoFreyra"><nav aria-label="${locale === "da" ? "Sprog" : locale === "de" ? "Sprache" : "Language"}">${(["da", "en", "de"] as const).map((l) => `<a href="${l === "da" ? "/" : `/${l}`}${privacy ? (l === "da" ? "privatlivspolitik" : "/privatlivspolitik") : ""}" lang="${l}" hreflang="${l}"${l === locale ? ' aria-current="page"' : ""}>${{ da: "Dansk", en: "English", de: "Deutsch" }[l]}</a>`).join("")}</nav></header><main>${policyBody}</main><footer class="neutral-footer"><div><p>GoFreyra ApS</p><p>CVR 45384489</p><p>Bøgevej 4, 7160 Tørring</p><p>${escapeHtml(t.group)}</p></div><a href="${prefix}${privacy ? "/" : "/privatlivspolitik"}">${escapeHtml(privacy ? t.home : t.privacy)}</a></footer></div></body></html>`;
}

export function publicPageResponse(request: Request, assets: PublicAssets): Response | undefined {
  if (!isPublicPageRequest(request)) return undefined;
  return new Response(request.method === "HEAD" ? null : renderPublicPage(new URL(request.url).pathname, assets), {
    headers: { "Content-Type": "text/html; charset=utf-8", "X-Robots-Tag": ROBOTS, "Cache-Control": "no-store" },
  });
}