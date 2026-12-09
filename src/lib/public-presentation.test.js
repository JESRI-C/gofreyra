import { describe, expect, test } from "bun:test";
import { CRAWLER_RULES, EMPTY_SITEMAP, ISEN_URL, isPublicPageRequest, NEUTRAL_COPY, publicPageResponse, renderPublicPage } from "./public-presentation";
import { COPY as PRIVACY_COPY } from "../i18n/pages/privatliv";

const assets = { logo: "/logo.svg", styles: "/styles.css", neutralCss: "/* compiled trusted CSS */" };

describe("neutral public presentation boundaries", () => {
  test("all legacy public URLs return the neutral response, including locales and unknown routes", async () => {
    for (const prefix of ["", "/en", "/de"]) {
      for (const path of ["/", "/ydelser", "/ydelser/baseline", "/kommuner", "/fonde-og-lodsejere", "/luftfoto", "/viden/article", "/ordbog/term", "/projekter", "/data", "/datakilder", "/platformen", "/platform", "/brancher", "/loesninger", "/kontakt", "/unknown", "/old.html"]) {
        const response = publicPageResponse(new Request(`https://gofreyra.com${prefix}${path}`), assets);
        expect(response?.status).toBe(200);
        expect(response?.headers.get("X-Robots-Tag")).toBe("noindex, follow");
        const html = await response?.text();
        expect(html).not.toContain("application/ld+json");
        expect(html).toContain(`href="${ISEN_URL}"`);
      }
    }
  });
  test("backend, queue, auth, RPC and asset requests are never intercepted", () => {
    for (const path of ["/api/public/test", "/lovable/email/queue/process", "/auth/callback", "/_serverFn/abc", "/__l5e/assets-v1/logo.svg", "/assets/font.woff2", "/src/start.ts", "/@vite/client", "/favicon.png", "/robots.txt", "/sitemap.xml"]) {
      expect(isPublicPageRequest(new Request(`https://gofreyra.com${path}`))).toBe(false);
    }
    for (const method of ["POST", "PUT", "DELETE", "OPTIONS"]) {
      expect(isPublicPageRequest(new Request("https://gofreyra.com/kontakt", { method }))).toBe(false);
    }
  });
  test("HEAD supplies noindex headers without a body", async () => {
    const response = publicPageResponse(new Request("https://gofreyra.com/en/ydelser", { method: "HEAD" }), assets);
    expect(response?.headers.get("X-Robots-Tag")).toBe("noindex, follow");
    expect(await response?.text()).toBe("");
  });
  test("crawling is allowed and sitemap contains no URLs", () => {
    expect(CRAWLER_RULES).toBe("User-agent: *\nAllow: /\n");
    expect(EMPTY_SITEMAP).toBe('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"></urlset>\n');
  });
  test("existing privacy paragraphs remain available unchanged in all locales", () => {
    for (const locale of ["da", "en", "de"]) {
      const html = renderPublicPage(`${locale === "da" ? "" : `/${locale}`}/privatlivspolitik`, assets);
      expect(html).toContain(PRIVACY_COPY[locale].controller.description);
      expect(html).toContain(PRIVACY_COPY[locale].rights.description);
      expect(html).toContain(PRIVACY_COPY[locale].changes.description);
      expect(html).toContain('name="robots" content="noindex, follow"');
    }
  });
  test("owner-approved ISEN introduction is exact in each language", () => {
    const expected = {
      da: ["GoFreyra står bag ISEN", "ISEN er vores udviklingsprogram for energiteknologi og software til kraftvarme- og industrianlæg.", "Læs om teknologien og mulighederne for samarbejde på ISENs hjemmeside.", "Læs mere om ISEN"],
      en: ["GoFreyra is behind ISEN", "ISEN is our development programme for energy technology and software for combined heat and power plants and industrial facilities.", "Explore the technology and opportunities for collaboration on the ISEN website.", "Learn more about ISEN"],
      de: ["GoFreyra steht hinter ISEN", "ISEN ist unser Entwicklungsprogramm für Energietechnologie und Software für Kraft-Wärme-Kopplungs- und Industrieanlagen.", "Mehr über die Technologie und Möglichkeiten der Zusammenarbeit erfahren Sie auf der ISEN-Website.", "Mehr über ISEN"],
    };
    for (const locale of ["da", "en", "de"]) {
      const copy = NEUTRAL_COPY[locale];
      expect([copy.heading, copy.body, copy.secondParagraph, copy.link]).toEqual(expected[locale]);
    }
    expect(ISEN_URL).toBe("https://www.isenenergy.com/");
  });
});