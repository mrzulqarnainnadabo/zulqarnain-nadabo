# Zulqarnain Yusuf Nadabo — Professional Platform

A personal portfolio positioning Zulqarnain Yusuf Nadabo around institutional architecture, research and strategy, operating models and digital systems, with geography and sustainability as important research foundations.

This is a professional profile, not an ISEYC or Hubil corporate website. Case studies distinguish completed interface work, active development, pilots and research proposals. Private institutional workspaces, staff records and credentials are not published.

## Public experience

- **Homepage** — institutional architecture, research and strategy, operating models, selected case studies and contact links.
- **Living Atlas** — `/atlas`; a MapLibre-based global map with globe and flat projections, curated places, deliberate place search, coordinates, scale and independently labelled imagery layers.
- **Case studies** — `/work/[slug]`; ISEYC institutional architecture, Civic Intelligence, Hubil FirstLine, Kaduna CNG transition research, MMB Learning Portal, SIGMA-GEO, Living Atlas, GIS workflow capability and selected digital-product work.
- **Research integrity** — concepts and prototypes are labelled by their actual maturity. SIGMA-GEO's companion `Sigma-Geo-Eval` repository contains a 12-case synthetic prototype and deterministic tests; no external AI model results or validated benchmark claims are published.

## Technology and map sources

- Next.js 15 App Router and React 18.
- MapLibre GL JS 5.6.2, loaded on demand from a public CDN.
- OpenStreetMap standard raster tiles for reference cartography, with an OpenStreetMap France HOT tile fallback.
- EOxCloudless historical Sentinel-2 mosaic, labelled by its 2016 vintage and source limitations.
- NASA GIBS Terra MODIS corrected-reflectance imagery with a selectable date constrained to the verified availability window.
- No paid map API or map API key is required.

The former terrain layer was removed because its public tile endpoint could not be verified reliably. The interface must not advertise unsupported terrain or imply that a basemap is an authoritative boundary dataset.

## Run locally

```bash
npm ci
npm run dev
npm run build
```

## Important files

- `components/PortfolioHome.jsx` — public homepage.
- `components/ProjectVisual.jsx` — original project diagrams shared by homepage and case studies.
- `lib/portfolio-work.js` — public case-study content, roles, stages and limitations.
- `app/work/[slug]/page.jsx` — case-study route and metadata.
- `components/AtlasExplorer.jsx` — interactive map and layer controls.
- `components/atlas.css` — Atlas-specific composition and responsive rules.
- `app/visual-system.css` — active editorial portfolio visual system.
- `docs/DESIGN-SYSTEM.md` — visual and interaction standards.
- `docs/LIVING-ATLAS-DATA-PROVENANCE.md` — map-source register and limitations.
- `docs/CLAIMS-TO-VERIFY.md` — editorial control for claims requiring documentary evidence.
- `docs/CAREER-POSITIONING.md` — target roles, evidence requirements and a 90-day portfolio completion plan.

## Geographic integrity

- A basemap is not a cadastral survey or authoritative administrative boundary.
- Historical satellite mosaics are not current observations or ground truth.
- Source date, resolution, coverage and licence vary by dataset.
- No population estimate, settlement boundary, infrastructure inventory or research finding is fabricated.
- Visitor geolocation is optional and requested only after an explicit action. The site does not save visitor coordinates.
- Map attribution and source limitations remain visible.

## Professional and institutional boundaries

- ISEYC is presented as an institutional architecture case study; the portfolio does not expose private IDCC operations or staff records.
- Hubil FirstLine is described from its public repository. Live Notion writes depend on deployment configuration and have not been independently verified here.
- SIGMA-GEO is presented as a proposed evaluation method. No benchmark results, model rankings or validated scientific findings are claimed.
- No client outcomes, revenue, impact metrics, qualifications or partnerships are invented.

## Release discipline

A successful build is not treated as proof of live map availability. Release verification includes real production route checks, map-container dimensions, tile responses, mobile overflow, browser errors and accessibility scans.
