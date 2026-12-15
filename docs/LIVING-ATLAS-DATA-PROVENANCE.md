# Living Atlas — source register and limitations

This register describes only the sources exposed by the current public Atlas. It is not a claim that every source is equally current, complete or suitable for measurement.

## Active sources

| Layer | Provider / source | Date characteristics | Grid / display | Licence and attribution | Interpretation limits |
|---|---|---|---|---|---|
| Reference basemap | OpenStreetMap standard raster tile service | Continuously maintained source data; no single acquisition date | Raster tiles in Web Mercator (EPSG:3857); display scale varies with zoom | OpenStreetMap data under ODbL 1.0. Keep visible © OpenStreetMap contributors attribution and follow the tile usage policy. | General-purpose reference cartography, not a cadastral survey or authoritative administrative boundary. |
| Basemap fallback | OpenStreetMap France HOT raster tiles | Continuously maintained source data; no single acquisition date | Raster tiles in Web Mercator (EPSG:3857) | Keep OpenStreetMap contributor attribution and the provider/style credit exposed by the map. | A recovery source for reference mapping, not an independent authoritative dataset. |
| Historical satellite mosaic | EOxCloudless / modified Copernicus Sentinel data, 2016 & 2017 | Historical cloudless mosaic, labelled as a 2016 vintage | Web tiles in EPSG:3857; display scale varies with zoom | 2016 vintage CC BY 4.0. Retain the required EOxCloudless / EOX IT Services GmbH credit and modified Copernicus Sentinel data notice. | Not a current observation or a single dated scene. Completeness and appearance vary by location; not automatically suitable for quantitative analysis. |
| Daily Earth observation | NASA GIBS / Terra MODIS Corrected Reflectance True Color | User-selectable date within the verified availability window | 250 m product; GoogleMapsCompatible Level 9; EPSG:3857 | Retain NASA / GIBS credit and follow any product-specific notice. | Daily composite with cloud, viewing geometry, processing and product-resolution limitations. Availability can lag or vary by date. |

## Removed capability

The former terrain layer is not part of the current release. Its public tile endpoint returned HTTP 403 during verification, so the control and unsupported capability claim were removed rather than presented as working.

## Geographic and analytical limits

- A viewport, place search result or map label is not an authoritative administrative boundary.
- A basemap feature is not a validated inventory of buildings, roads, services or population.
- A historical mosaic is not live imagery, ground truth or a substitute for a dated scene.
- A MODIS composite is not high-resolution local imagery; product resolution and cloud conditions constrain interpretation.
- Any future analytical layer must identify its dataset, geographic extent, coordinate reference system, observation period, spatial resolution, licence, method and validation before publication.
- No population estimate, settlement boundary, infrastructure inventory or research finding is inferred from the map alone.

## Privacy and provider requests

- Map, imagery and search requests are sent to the relevant third-party providers as a visitor uses those features.
- Place search is submitted deliberately; it does not send keystrokes as autocomplete requests.
- Visitor geolocation is optional and begins only after an explicit visitor action.
- The website does not save visitor coordinates.

## Engineering

- Map engine: MapLibre GL JS 5.6.2, loaded on demand from a public CDN.
- Projection: MapLibre globe and flat projections.
- Base reference map: OpenStreetMap standard raster tiles, with a tested OpenStreetMap France HOT fallback.
- Historical imagery: EOxCloudless Sentinel-2 mosaic.
- Daily imagery: NASA GIBS Terra MODIS corrected reflectance.
- No paid map API or API key is required.

## Reference documentation

- MapLibre GL JS: https://maplibre.org/maplibre-gl-js/docs/
- NASA GIBS access: https://nasa-gibs.github.io/gibs-api-docs/access-basics/
- NASA science-data licensing: https://science.data.nasa.gov/about/license
- EOxCloudless licensing: https://cloudless.eox.at/documentation/license
- OpenStreetMap copyright and attribution: https://www.openstreetmap.org/copyright
