# Roadmap: Freyra Evidence Workspace

## Runde 1 (færdig)
- [x] Syv danske sider, redirects fra gamle ruter, footer med selskabsfakta, badge skjult

## Runde 2 (færdig)
- [x] Egne dronefotos på CDN, foto-hero, galleri, roligt design, troværdighedssektioner, skærmbillede-pladsholdere

## Runde 3 (færdig)
- [x] Seks korrekte ydelser med anker-links fra forsiden til /ydelser
- [x] /ydelser: hvad du får, hvornår det giver mening, pris pr. ydelse
- [x] FAQ uden tidsløfter; kontaktside uden svartidsløfter, ærlig bekræftelse + TODO om email-notifikation
- [x] 19 ubrugte stock-/AI-billeder slettet
- [x] Ord-sweep: ingen forbudte ord i synligt indhold
- [x] Mobil (375px): overflow rettet i CTA-boks, menu virker, galleri stabler

## Runde 4 (færdig)
- [x] 5 nye dronefotos (07-11) på CDN, mærket august/september 2026
- [x] /saadan-arbejder-vi: 6 faser, kvalitet og sporbarhed, hvad vi ikke gør
- [x] /ydelser/<slug>: underside pr. ydelse med leverance, behov, trin, pris, relaterede
- [x] /luftfoto: galleri med alle 11 fotos og tilgængelig lightbox
- [x] /fonde-og-lodsejere: målgruppeside
- [x] /faq: grupperet FAQ + ordliste + FAQPage schema
- [x] Menu med Ydelser-dropdown, grupperet footer, sitemap opdateret

Åbent (afventer kunden):
- Rigtige skærmbilleder til public/images/screens/ (erstat pladsholdere)
- Direkte email og telefon til /kontakt og privatlivspolitik (TODO i koden)
- Email-notifikation ved nye kontaktbeskeder (TODO i koden)
- Publicering: sker først når kunden siger til

## Runde 2, del 2
- [x] Integrér de præcise batches, ret kun de to godkendte metaDescriptions og kontrollér links/sitemap
- [x] Brug kun mindre dronevarianter og kontrollér sider og billedstørrelser
- [x] Kontrollér tests og automatisk build/typecheck; publicér ikke

## Flersproget site (DA/EN/DE)
- [x] Sprogvælger, /en og /de URL'er, husket sprog på forsiden, oversat indhold, hreflang og sitemap
- [x] Test af sprogskift, tilbage/frem, genindlæsning, mobil og 404; publicér ikke

## Freyra family brandguide (nov 2026)
- [x] GoFreyra-logo i header/footer, farver, typografi, PageHero, regler i lister, mørk CTA, Landskab/Forgrening
- [x] Browsertjek 390/1440 px på alle tre sprog; publicér ikke

## Neutral public presentation (December 2026)
- [x] Gate public HTML with a localized neutral page and noindex; preserve backend and factual sources
- [x] Keep the existing privacy policy available without marketing navigation
- [x] Allow crawling and serve an empty sitemap
- [x] Verify HTTP GET/HEAD, assets and desktop/mobile; commit without publishing

## Neutral production CSS correction
- [x] Embed compiled critical CSS and preserve copy/indexing/backend boundaries
- [x] Verify production CSS, desktop/mobile and GET/HEAD controls; commit without publishing

## ISEN introduction refinement
- [x] Replace localized public copy and metadata; preserve privacy and indexing controls
- [x] Verify embedded production CSS and heading wrapping; run tests and commit without deploying
