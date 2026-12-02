# Zulqarnain Yusuf Nadabo — Professional Portfolio

A personal professional platform presenting work at the intersection of geography, spatial research, institutional architecture, enterprise systems and digital technology.

Built with **Next.js 15** and Tailwind CSS. The visual direction is editorial and restrained: deep forest green, warm cream, charcoal and restrained gold.

## Run locally

```bash
npm ci
npm run dev
npm run build
```

## Structure

- `lib/content.js` — public-facing identity, project records, links and maturity labels.
- `components/CaseStudies.jsx` — selected work with explicit project stages and evidence limits.
- `components/ImpactProfile.jsx` — working approach and areas of practice.
- `components/EvidenceField.jsx` — conceptual evidence visual; explicitly not a geographic dataset.
- `components/AtlasExplorer.jsx` — client-side Living Atlas experience using MapLibre GL JS.
- `components/atlas.css` — responsive Living Atlas interface.
- `app/atlas/page.jsx` — dedicated geographical experience and metadata.
- `components/MotionSystem.jsx` — restrained scroll reveals and progress indicator with reduced-motion support.
- `app/layout.jsx` — metadata, canonical URL and structured profile data.
- `app/robots.js` and `app/sitemap.js` — search discovery.
- `public/og.svg` — social preview image.
- `docs/CLAIMS-TO-VERIFY.md` — editorial checklist for claims that need documentary confirmation.

## Living Atlas data boundaries

The first release uses MapLibre GL JS with the OpenFreeMap Liberty basemap, which uses OpenStreetMap data. The map is a general-purpose geographic reference, not satellite imagery, a cadastral survey or an authoritative administrative boundary dataset.

The Kaduna and Kaduna South views are orientation points only. They are not presented as validated study extents or official boundaries. Google Earth links are provided for independent exploration.

Future research layers must identify their source, date, spatial coverage, resolution where known, licence and limitations. Do not publish unsupported population estimates, administrative boundaries or spatial findings.

## Editorial safeguards

- Do not invent metrics, clients, partnerships, qualifications or outcomes.
- Distinguish personal work from organisational work.
- Distinguish pilots, research prototypes, implementations and operational products.
- Do not describe community submissions as representative public opinion.
- Do not describe publication as independent verification.
- Confirm permission before naming private commercial engagements.
- Keep the authoritative ISEYC Digital Operations Centre repository private.

## Review and deployment

Work is prepared on `feat/living-atlas-geospatial-portfolio`. The Living Atlas is proposed in PR #9 for review. A Vercel preview is generated for review only; production deployment requires a separate merge/release decision.
