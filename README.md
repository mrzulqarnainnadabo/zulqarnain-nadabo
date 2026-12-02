# Zulqarnain Yusuf Nadabo — International Professional Platform

A personal professional platform presenting work at the intersection of geography, spatial intelligence, institutional architecture, research and digital systems.

This is not an ISEYC or Hubil corporate website. It presents selected public work and the user's own contribution while keeping private institutional workspaces, internal records and restricted operational data outside the public site.

## Experience

- **Homepage** — professional positioning, selected case studies, methodology, background and international collaboration pathways.
- **The Living Atlas** — `/atlas`; global MapLibre GL JS experience with globe and flat projections, reference mapping, historical Sentinel-2 imagery, date-selectable NASA MODIS imagery, optional elevation terrain, curated international places, coordinates, scale and Google Earth handoff.
- **Case studies** — `/work/[slug]`; dedicated pages for ISEYC institutional architecture, civic intelligence, Hubil FirstLine, MMB Class, Living Atlas and SIGMA-GEO.
- **Research and evaluation** — research concepts and prototypes are labelled by their actual maturity. SIGMA-GEO is currently a public research scaffold; its public repository does not yet contain an executable benchmark, synthetic test dataset, deterministic grading implementation or test suite.

## Technology

- Next.js 15 App Router, React 18 and Tailwind CSS.
- MapLibre GL JS 5.6.2 is loaded on demand from a public CDN.
- OpenFreeMap Liberty / OpenStreetMap for reference cartography.
- EOxCloudless 2016 Sentinel-2 mosaic under CC BY 4.0 with required attribution.
- NASA GIBS Terra MODIS corrected-reflectance imagery with selectable date.
- Mapterhorn open elevation tiles for optional 3D terrain.
- No paid map API, map API key, authentication, database or new backend is required.

## Run locally

```bash
npm ci
npm run dev
npm run build
```

## Important files

- `components/PortfolioHome.jsx` — public homepage experience.
- `lib/portfolio-work.js` — public case-study content, roles, stages and limitations.
- `app/work/[slug]/page.jsx` — case-study route and metadata.
- `components/AtlasExplorer.jsx` — interactive global map and layer controls.
- `components/atlas.css` — Atlas-specific composition, inheriting shared design tokens.
- `app/portfolio.css` — shared colour, typography and layout tokens.
- `app/atlas/page.jsx` — Living Atlas route and metadata.
- `app/layout.jsx` — site metadata and structured profile data.
- `app/sitemap.js` — public route discovery.
- `docs/DESIGN-SYSTEM.md` — design direction, tokens, responsive rules, motion and accessibility principles.
- `docs/LIVING-ATLAS-DATA-PROVENANCE.md` — geographic source register, licences, CRS, limitations and architecture decision.
- `docs/CLAIMS-TO-VERIFY.md` — editorial control for qualifications, titles and claims requiring documentary evidence.

## Geographic integrity

- A basemap is not a cadastral survey or authoritative administrative boundary.
- A satellite mosaic is not a current observation or ground truth.
- Terrain coverage, source date, resolution and licence vary by contributing dataset.
- No population estimate, settlement boundary, infrastructure inventory or research finding is fabricated.
- Future research layers are not shown until the dataset, geographic scope, method, licence and limitations can be documented.
- Visitor geolocation is optional and only requested after an explicit click. The website does not save visitor coordinates.

## Institutional and professional boundaries

- ISEYC is represented as a case study, with its four official departments and public institutional architecture.
- Private IDCC operations, staff records, credentials and restricted workspace details are not published.
- Hubil FirstLine is described from its public repository. Notion writes depend on deployment configuration and have not been independently verified here.
- SIGMA-GEO is presented as a research scaffold, not as a validated scientific benchmark.
- No client outcomes, revenue, impact metrics, qualifications or partnerships are invented.

## Review and release

- The international professional platform and Living Atlas were merged to `main` in December 2026.
- The Atlas uses MapLibre GL JS loaded on demand, OpenFreeMap / OpenStreetMap reference cartography, EOxCloudless historical imagery, NASA GIBS daily imagery and optional Mapterhorn terrain.
- Map interaction is designed for direct single-finger touch navigation as well as mouse and keyboard use. A visible recovery action is provided if map services fail to initialise.
- Deployment status and the active production URL are tracked in the hosting provider; successful compilation alone is not treated as proof of live map-tile availability or device-level usability.
