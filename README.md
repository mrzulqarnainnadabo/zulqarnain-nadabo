# Zulqarnain Yusuf Nadabo — Professional Platform

A concise professional portfolio focused on **institutional architecture, research and strategy, operating models and digital systems**. Geography and sustainability are applied foundations—not limits on the work.

This is a personal professional profile, not an ISEYC or Hubil corporate website. It shows selected work, explains each system's purpose and makes maturity and limitations visible.

## Selected work

1. **ISEYC institutional architecture** — governance, departments, programmes, roles and operating logic.
2. **NDEO / Civic Intelligence** — ISEYC's shared public-interest evidence foundation, connected to Civic Mandate Nigeria and Civic Brain.
3. **Hubil FirstLine** — a structured business diagnostic and human-reviewed delivery pathway.
4. **Nigeria's CNG transition** — national spatial research, with Kaduna as a regional case study.
5. **SIGMA-GEO** — a synthetic prototype for testing geospatial evidence integrity.
6. **Living Atlas** — an interactive spatial research interface.
7. **Applied GIS methods** — georeferencing, digitising, spatial data preparation and cartography.

## NDEO: one system, three clear responsibilities

- **Civic Mandate Nigeria** owns community submissions, human review and published community records.
- **NDEO — Nigeria Development & Evidence Observatory** owns the public evidence catalogue, observations, geographic context, source provenance and approved briefs.
- **Civic Brain** retrieves and interprets evidence, identifies gaps and prepares drafts for human review.

The shared flow is: community concern → published record → evidence retrieval → grounded analysis → human review → documented response.

NDEO is an early-stage national pilot, not a national statistics office or a complete national evidence system. A listed source is not proof that its data have been integrated. Public claims retain their source, period, geography and limitations.

## Public experience

- Homepage with seven selected works and a clear professional proposition.
- Living Atlas at `/atlas`.
- Case studies at `/work/[slug]`.
- Research and delivery maturity clearly labelled.

## Technology and map sources

- Next.js 15 App Router and React 18.
- MapLibre GL JS 5.6.2, loaded on demand.
- OpenStreetMap reference cartography.
- EOxCloudless historical Sentinel-2 mosaic, labelled with its 2016 vintage.
- NASA GIBS Terra MODIS corrected-reflectance imagery, within its verified availability window.
- No paid map API key required.

A basemap is not an authoritative administrative boundary or ground survey. Source date, resolution, coverage and licence vary by dataset.

## Important files

- `components/PortfolioHome.jsx` — homepage and selected-work hierarchy.
- `components/ProjectVisual.jsx` — original system diagrams.
- `lib/portfolio-work.js` — case-study content, roles, stages and limitations.
- `components/AtlasExplorer.jsx` — interactive map.
- `docs/DESIGN-SYSTEM.md` — visual and interaction standards.
- `docs/LIVING-ATLAS-DATA-PROVENANCE.md` — map-source register.
- `docs/CLAIMS-TO-VERIFY.md` — claims requiring documentary evidence.
- `docs/CAREER-POSITIONING.md` — target roles and professional evidence plan.

## Professional boundaries

- Private ISEYC workspaces, staff records and credentials are not published.
- NDEO coverage is not described as complete or continuously refreshed.
- Hubil FirstLine's live Notion writes depend on deployment configuration and have not been independently verified here.
- SIGMA-GEO is a prototype: no external AI model results, comparative rankings or validated benchmark claims are published.
- No client outcomes, revenue, impact metrics, qualifications or partnerships are invented.

## Run locally

```bash
npm ci
npm run dev
npm run build
```

A successful build is not proof of production readiness. Release checks include real route tests, mobile layout, map tile responses, browser errors and accessibility.
