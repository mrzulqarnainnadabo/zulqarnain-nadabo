# The Living Atlas — data and interpretation register

## Scope

The Living Atlas is a public, global geographic exploration interface. Its first release provides geographic orientation and access to openly available map, imagery and elevation services. It is not a production GIS analysis service and does not publish original spatial findings.

## Active layers

| Layer | Provider / dataset | Date or vintage | Spatial detail / CRS | Licence and attribution | Coverage and limitations |
|---|---|---|---|---|---|
| Reference map | OpenFreeMap Liberty style; OpenStreetMap contributors | Continuously maintained; no single acquisition date | Vector tiles in Web Mercator (EPSG:3857); display scale depends on zoom | OpenStreetMap data under ODbL 1.0; retain visible OpenFreeMap and OSM attribution | General-purpose reference map. Not a cadastral survey or authoritative administrative-boundary source. |
| Satellite mosaic | EOxCloudless / modified Copernicus Sentinel data, 2016 & 2017 | Historical cloudless mosaic, labelled 2016 vintage | Sentinel-2 source imagery; web tiles in EPSG:3857. The map display scale is not the same as source resolution. | 2016 vintage CC BY 4.0. Required credit: “EOxCloudless by EOX IT Services GmbH (Contains modified Copernicus Sentinel data 2016 & 2017)” with provider link. | Historical mosaic, not a current scene or continuous video. It is a visual reference, not automatically suitable for quantitative analysis. |
| Daily Earth observation | NASA GIBS / Terra MODIS Corrected Reflectance True Color | User-selectable date | 250 m product; GoogleMapsCompatible Level 9; EPSG:3857 | NASA GIBS / NASA Earthdata attribution; public NASA visualisation service | Daily composite. Availability can lag or vary by date. Cloud, viewing geometry, processing and product resolution constrain interpretation. |
| Terrain | Mapterhorn public terrain tiles, aggregating open elevation sources | Source dates vary by contributing dataset | Terrarium-encoded DEM tiles; approximately 30 m global with finer local sources where available | Source-specific licences are listed in Mapterhorn's attribution catalogue; map credits © Mapterhorn | Coverage and resolution vary geographically. The interface does not expose a surveyed elevation product or guarantee a uniform source/resolution across the globe. |

## Interaction and privacy

- The map starts at a global view; no visitor location is requested automatically.
- “Use my location” is an explicit, user-initiated browser geolocation action. The coordinates are used to centre the current visit and are not saved by this website.
- Map, imagery and terrain requests are sent to the named third-party tile providers as the visitor explores.
- Google Earth is an external handoff using the map's current coordinates. It is not embedded and does not supply the Atlas basemap.

## Research boundaries

The interface currently contains no custom administrative boundaries, population estimates, infrastructure inventories, settlement extents, community observations or spatial inequality indicators. These are future research themes, not active datasets.

A future layer must document, at minimum:

1. Dataset title, publisher and stable source URL.
2. Acquisition date, publication date or observation period.
3. Spatial resolution, scale or positional accuracy where known.
4. Coordinate reference system and any transformations.
5. Geographic coverage and inclusion/exclusion rules.
6. Licence and required attribution.
7. Known data gaps, uncertainty and validation checks.
8. The distinction between source observations and research interpretation.

A map viewport is not a boundary. A satellite image is not ground truth. A settlement footprint is not a population count. An institutional report is not automatically a verified spatial observation.

## Engineering

- Map engine: MapLibre GL JS 5.6.1, loaded on demand from a public CDN.
- Base style: OpenFreeMap Liberty.
- Globe and flat views use MapLibre projection changes.
- Terrain is a separate raster-DEM source; imagery and basemap layers are independent.
- No paid map API, API key, visitor account, backend, database or automatic geolocation is required.
- If a provider is unavailable, the interface should communicate the failure rather than fabricate a substitute layer.

## Reference documentation

- MapLibre globe and raster/terrain examples: https://maplibre.org/maplibre-gl-js/docs/
- NASA GIBS access documentation: https://nasa-gibs.github.io/gibs-api-docs/access-basics/
- EOxCloudless licensing and attribution: https://cloudless.eox.at/documentation/license
- Mapterhorn data access and source attribution: https://mapterhorn.com/data-access/ and https://mapterhorn.com/attribution/
- OpenStreetMap attribution: https://www.openstreetmap.org/copyright
