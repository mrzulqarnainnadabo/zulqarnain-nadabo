"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import "./atlas.css";

const MAPLIBRE_JS = "https://cdnjs.cloudflare.com/ajax/libs/maplibre-gl/5.6.2/maplibre-gl.min.js";
const MAPLIBRE_CSS = "https://cdnjs.cloudflare.com/ajax/libs/maplibre-gl/5.6.2/maplibre-gl.min.css";
const CARTO_STYLE = { version: 8, sources: { osm: { type: "raster", tiles: ["https://basemaps.cartocdn.com/light_all/{z}/{x}/{y}.png"], tileSize: 256, attribution: "© OpenStreetMap contributors © CARTO" } }, layers: [{ id: "osm-raster", type: "raster", source: "osm", minzoom: 0, maxzoom: 20 }] };
const FALLBACK_STYLE = { version: 8, sources: { osm: { type: "raster", tiles: ["https://tile.openstreetmap.org/{z}/{x}/{y}.png"], tileSize: 256, attribution: "© OpenStreetMap contributors" } }, layers: [{ id: "osm-raster", type: "raster", source: "osm", minzoom: 0, maxzoom: 19 }] };
const EOX_TILES = "https://tiles.maps.eox.at/wmts/1.0.0/s2cloudless_3857/default/GoogleMapsCompatible/{z}/{y}/{x}.jpg";
const NASA_LAYER = "MODIS_Terra_CorrectedReflectance_TrueColor";
const NASA_TILE = (date) => `https://gibs.earthdata.nasa.gov/wmts/epsg3857/best/${NASA_LAYER}/default/${date}/GoogleMapsCompatible_Level9/{z}/{y}/{x}.jpg`;

const places = [
  { id: "world", label: "World", coordinates: [0, 18], zoom: 1.35 },
  { id: "west-africa", label: "West Africa", coordinates: [-2, 10], zoom: 3.1 },
  { id: "nigeria", label: "Nigeria", coordinates: [8.6753, 9.082], zoom: 4.1 },
  { id: "kaduna", label: "Kaduna", coordinates: [7.4383, 10.5105], zoom: 8.2 },
  { id: "africa", label: "Africa", coordinates: [20, 2], zoom: 3.1 },
  { id: "new-york", label: "New York", coordinates: [-74.006, 40.7128], zoom: 9.2 },
  { id: "london", label: "London", coordinates: [-0.1276, 51.5072], zoom: 9.2 },
  { id: "geneva", label: "Geneva", coordinates: [6.1432, 46.2044], zoom: 9.4 },
  { id: "nairobi", label: "Nairobi", coordinates: [36.8219, -1.2921], zoom: 9.2 },
  { id: "singapore", label: "Singapore", coordinates: [103.8198, 1.3521], zoom: 9.2 },
  { id: "tokyo", label: "Tokyo", coordinates: [139.6917, 35.6895], zoom: 9.2 },
  { id: "sao-paulo", label: "São Paulo", coordinates: [-46.6333, -23.5505], zoom: 9.2 },
  { id: "sydney", label: "Sydney", coordinates: [151.2093, -33.8688], zoom: 9.2 },
];

function defaultObservationDate() {
  const date = new Date(Date.now() - 3 * 24 * 60 * 60 * 1000);
  return date.toISOString().slice(0, 10);
}

function loadAsset(id, tag, href) {
  return new Promise((resolve, reject) => {
    const existing = document.getElementById(id);
    if (existing?.dataset.loaded === "true") return resolve();
    if (existing) {
      existing.addEventListener("load", resolve, { once: true });
      existing.addEventListener("error", reject, { once: true });
      return;
    }
    const node = document.createElement(tag);
    node.id = id;
    if (tag === "script") {
      node.src = href;
      node.async = true;
      node.onload = () => { node.dataset.loaded = "true"; resolve(); };
    } else {
      node.rel = "stylesheet";
      node.href = href;
      node.onload = () => { node.dataset.loaded = "true"; resolve(); };
    }
    node.onerror = () => { node.remove(); reject(new Error(`Could not load ${href}`)); };
    document.head.appendChild(node);
  });
}

function coordinatesLabel([longitude, latitude]) {
  const lat = `${Math.abs(latitude).toFixed(4)}° ${latitude >= 0 ? "N" : "S"}`;
  const lon = `${Math.abs(longitude).toFixed(4)}° ${longitude >= 0 ? "E" : "W"}`;
  return `${lat} / ${lon}`;
}

export default function AtlasExplorer({ compact = false }) {
  const AtlasRoot = compact ? "div" : "main";
  const mapNode = useRef(null);
  const mapRef = useRef(null);
  const [selected, setSelected] = useState("nigeria");
  const [projection, setProjection] = useState("globe");
  const [imagery, setImagery] = useState("streets");
  const [terrain, setTerrain] = useState(false);
  const [observationDate, setObservationDate] = useState(defaultObservationDate);
  const [center, setCenter] = useState([8.6753, 9.082]);
  const [zoom, setZoom] = useState(2.25);
  const [status, setStatus] = useState("Preparing map");
  const [error, setError] = useState("");
  const [locationStatus, setLocationStatus] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [searchStatus, setSearchStatus] = useState("");
  const [searching, setSearching] = useState(false);
  const [mapAttempt, setMapAttempt] = useState(0);

  const place = useMemo(() => places.find((item) => item.id === selected) || places[0], [selected]);
  const sourceDetails = useMemo(() => {
    if (imagery === "sentinel") return {
      title: "EOxCloudless · Sentinel-2",
      date: "2016 vintage · contains modified 2016 & 2017 data",
      resolution: "Sentinel-2 source mosaic; tile display scale varies with zoom",
      crs: "EPSG:3857 · Web Mercator tile grid",
      coverage: "Global mosaic; source completeness varies by location",
      provider: "EOX IT Services GmbH · modified Copernicus Sentinel data",
      licence: "CC BY 4.0 for the 2016 vintage",
      note: "A historical cloudless mosaic, not a current observation. It is suitable for broad visual context, not a substitute for a dated scene or a validated analytical product.",
      href: "https://cloudless.eox.at/documentation/license",
    };
    if (imagery === "nasa") return {
      title: "NASA GIBS · MODIS Terra true colour",
      date: observationDate,
      resolution: "250 m product / GoogleMapsCompatible Level 9",
      crs: "EPSG:3857 · Web Mercator tile grid",
      coverage: "Global daily coverage; cloud and tile availability vary",
      provider: "NASA Global Imagery Browse Services · Terra MODIS",
      licence: "NASA-led mission data are generally CC0 unless source-specific restrictions are marked; retain NASA/GIBS credit.",
      note: "A daily corrected-reflectance composite with cloud and acquisition limitations. The selected date is requested from GIBS; tile availability can lag or vary by date.",
      href: "https://nasa-gibs.github.io/gibs-api-docs/access-basics/",
    };
    return {
      title: "OpenStreetMap · CARTO light",
      date: "Continuously maintained source data; no single acquisition date",
      resolution: "Raster tiles; display scale varies with zoom",
      crs: "EPSG:3857 · Web Mercator tile grid",
      coverage: "Worldwide; OpenStreetMap feature coverage varies by place",
      provider: "CARTO raster basemap using OpenStreetMap data",
      licence: "OpenStreetMap data: ODbL 1.0 · CARTO basemap terms apply",
      note: "A general-purpose reference basemap, not a cadastral survey or authoritative boundary dataset.",
      href: "https://www.openstreetmap.org/copyright",
    };
  }, [imagery, observationDate]);

  useEffect(() => {
    let disposed = false;
    let map;
    let resizeObserver;
    let resizeHandler;
    let styleLoaded = false;
    let fallbackAttempted = false;
    let baseTilesLoaded = false;
    let tileTimeout;
    let styleTimeout;
    let mapEventsAttached = false;
    async function initialise() {
      try {
        await Promise.all([
          loadAsset("maplibre-international-css", "link", MAPLIBRE_CSS),
          loadAsset("maplibre-international-js", "script", MAPLIBRE_JS),
        ]);
        if (disposed || !mapNode.current || !window.maplibregl) return;

        map = new window.maplibregl.Map({
          container: mapNode.current,
          style: CARTO_STYLE,
          center: [8.6753, 9.082],
          zoom: 2.25,
          minZoom: 1,
          maxZoom: 18,
          pitch: 0,
          attributionControl: true,
          cooperativeGestures: false,
          renderWorldCopies: false,
        });
        mapRef.current = map;
        if (typeof ResizeObserver !== "undefined") {
          resizeObserver = new ResizeObserver(() => map?.resize());
          resizeObserver.observe(mapNode.current);
        } else {
          resizeHandler = () => map?.resize();
          window.addEventListener("resize", resizeHandler);
        }
        map.addControl(new window.maplibregl.NavigationControl({ visualizePitch: true }), "top-right");
        map.addControl(new window.maplibregl.ScaleControl({ maxWidth: 130, unit: "metric" }), "bottom-left");

        const requestFallback = () => {
          if (disposed || fallbackAttempted || baseTilesLoaded) return;
          fallbackAttempted = true;
          if (tileTimeout) { window.clearTimeout(tileTimeout); tileTimeout = undefined; }
          setError("");
          setStatus("Switching map tile provider · preserving your view");
          try {
            const current = map.getCenter();
            const currentZoom = map.getZoom();
            map.setStyle(FALLBACK_STYLE);
            map.once("style.load", () => {
              if (disposed) return;
              map.jumpTo({ center: [current.lng, current.lat], zoom: currentZoom });
              tileTimeout = window.setTimeout(() => {
                if (!disposed && !baseTilesLoaded) {
                  setStatus("Map tiles unavailable");
                  setError("The map view is ready, but neither open tile service returned geographic tiles. Check your connection and retry. The map controls and place search remain available.");
                }
              }, 10000);
            });
          } catch (_) {
            setStatus("Map tiles unavailable");
            setError("The map could not connect to either open basemap provider. Check your connection and retry.");
          }
        };
        tileTimeout = window.setTimeout(requestFallback, 9000);

        map.on("sourcedata", (event) => {
          if (disposed || event.sourceId !== "osm" || event.sourceDataType !== "content") return;
          baseTilesLoaded = true;
          if (tileTimeout) { window.clearTimeout(tileTimeout); tileTimeout = undefined; }
          setError("");
          setStatus(fallbackAttempted ? "OpenStreetMap tiles loaded · map ready" : "CARTO map tiles loaded · map ready");
        });
        map.on("error", (event) => {
          if (disposed) return;
          if (event?.sourceId === "osm") {
            setStatus("Map tile request failed · checking another provider");
          } else if (styleLoaded) {
            setStatus("Map active · an optional imagery or terrain layer may be unavailable");
          }
        });

        map.on("style.load", () => {
          if (disposed) return;
          styleLoaded = true;
          if (styleTimeout) { window.clearTimeout(styleTimeout); styleTimeout = undefined; }
          try {
            map.resize();
          try { map.setProjection({ type: "globe" }); } catch (_) {}
          try { map.setSky({ 'sky-color': '#10212b', 'horizon-color': '#274655', 'atmosphere-blend': 0.9 }); } catch (_) {}

          map.addSource("atlas-sentinel", {
            type: "raster",
            tiles: [EOX_TILES],
            tileSize: 256,
            maxzoom: 14,
            attribution: 'EOxCloudless https://cloudless.eox.at by EOX IT Services GmbH (Contains modified Copernicus Sentinel data 2016 & 2017) · CC BY 4.0',
          });
          map.addSource("atlas-nasa", {
            type: "raster",
            tiles: [NASA_TILE(defaultObservationDate())],
            tileSize: 256,
            minzoom: 0,
            maxzoom: 9,
            attribution: "Imagery provided by NASA Global Imagery Browse Services (GIBS) / NASA Earthdata.",
          });
          map.addSource("atlas-terrain", {
            type: "raster-dem",
            url: "https://tiles.mapterhorn.com/tilejson.json",
            tileSize: 512,
            encoding: "terrarium",
            attribution: "Terrain data from open elevation sources · © Mapterhorn",
          });

          const firstSymbol = map.getStyle().layers.find((layer) => layer.type === "symbol");
          const beforeId = firstSymbol?.id;
          map.addLayer({ id: "atlas-sentinel-layer", type: "raster", source: "atlas-sentinel", layout: { visibility: "none" }, paint: { "raster-opacity": 1 } }, beforeId);
          map.addLayer({ id: "atlas-nasa-layer", type: "raster", source: "atlas-nasa", layout: { visibility: "none" }, paint: { "raster-opacity": 1 } }, beforeId);

          if (!mapEventsAttached) {
            mapEventsAttached = true;
            map.on("moveend", () => {
              const current = map.getCenter();
              setCenter([current.lng, current.lat]);
              setZoom(map.getZoom());
            });
          }
          map.once("idle", () => {
            if (!disposed && !baseTilesLoaded) setStatus("Map engine ready · waiting for base map tiles");
          });
          setStatus(fallbackAttempted ? "OpenStreetMap fallback · requesting map tiles" : "CARTO reference map · requesting geographic tiles");
          } catch (initialisationError) {
            if (!disposed) {
              setError("The map engine loaded, but its layers could not be initialised. Try reloading the map.");
              setStatus("Map initialisation failed");
            }
          }
        });
        map.on("error", (event) => {
          if (disposed) return;
          if (styleLoaded) {
            if (event?.sourceId === "osm") setStatus("Map tile request failed · checking another provider");
            else setStatus("Map active · an optional imagery or terrain layer may be unavailable");
          } else if (fallbackAttempted && event?.error) {
            setStatus("Fallback map is connecting · waiting for map tiles");
          }
        });
      } catch (_) {
        if (!disposed) {
          setError("The map engine could not load. Check your connection and try again.");
          setStatus("Map unavailable");
        }
      }
    }
    initialise();
    return () => {
      disposed = true;
      if (styleTimeout) window.clearTimeout(styleTimeout);
      if (tileTimeout) window.clearTimeout(tileTimeout);
      resizeObserver?.disconnect();
      if (resizeHandler) window.removeEventListener("resize", resizeHandler);
      map?.remove();
      mapRef.current = null;
    };
  }, [mapAttempt]);

  useEffect(() => {
    const map = mapRef.current;
    if (!map || !map.isStyleLoaded()) return;
    try { map.setProjection({ type: projection === "globe" ? "globe" : "mercator" }); if (projection === "flat") map.setSky(undefined); else map.setSky({ "sky-color": "#10212b", "horizon-color": "#274655", "atmosphere-blend": 0.9 }); } catch (_) {}
  }, [projection, status]);

  useEffect(() => {
    const map = mapRef.current;
    if (!map || !map.isStyleLoaded()) return;
    const sentinel = map.getLayer("atlas-sentinel-layer");
    const nasa = map.getLayer("atlas-nasa-layer");
    if (sentinel) map.setLayoutProperty("atlas-sentinel-layer", "visibility", imagery === "sentinel" ? "visible" : "none");
    if (nasa) map.setLayoutProperty("atlas-nasa-layer", "visibility", imagery === "nasa" ? "visible" : "none");
  }, [imagery, status]);

  useEffect(() => {
    const map = mapRef.current;
    if (!map || !map.isStyleLoaded()) return;
    const source = map.getSource("atlas-nasa");
    if (source && imagery === "nasa") source.setTiles([NASA_TILE(observationDate)]);
  }, [observationDate, imagery]);

  useEffect(() => {
    const map = mapRef.current;
    if (!map || !map.isStyleLoaded()) return;
    try {
      map.setTerrain(terrain ? { source: "atlas-terrain", exaggeration: 1 } : null);
      if (terrain) map.easeTo({ pitch: 58, duration: 700 });
      else map.easeTo({ pitch: 0, duration: 500 });
    } catch (_) {
      setStatus("Terrain is not supported in this browser");
    }
  }, [terrain, status]);

  function goToPlace(id) {
    const next = places.find((item) => item.id === id) || places[0];
    setSelected(id);
    mapRef.current?.flyTo({ center: next.coordinates, zoom: next.zoom, speed: 0.72, curve: 1.25, essential: false });
  }

  async function searchPlace(event) {
    event.preventDefault();
    const query = searchQuery.trim();
    if (!query || searching) return;
    setSearching(true);
    setSearchStatus("Searching OpenStreetMap place data…");
    try {
      const response = await fetch(`https://nominatim.openstreetmap.org/search?format=jsonv2&limit=1&q=${encodeURIComponent(query)}`, { headers: { Accept: "application/json" } });
      if (!response.ok) throw new Error("Place search is temporarily unavailable.");
      const results = await response.json();
      if (!results.length) { setSearchStatus("No matching place found. Try a more specific name."); return; }
      const result = results[0];
      const coordinates = [Number(result.lon), Number(result.lat)];
      if (!coordinates.every(Number.isFinite)) throw new Error("The place result did not contain usable coordinates.");
      setCenter(coordinates);
      setSelected("world");
      mapRef.current?.flyTo({ center: coordinates, zoom: 10, speed: 0.72, curve: 1.25, essential: false });
      setSearchStatus(`Showing ${result.display_name}. Place search by OpenStreetMap / Nominatim.`);
    } catch (err) { setSearchStatus(err.message || "Place search failed. Please try again."); }
    finally { setSearching(false); }
  }

  function locateMe() {
    if (!navigator.geolocation) {
      setLocationStatus("Location is not available in this browser.");
      return;
    }
    setLocationStatus("Waiting for permission…");
    navigator.geolocation.getCurrentPosition(
      (position) => {
        const coordinates = [position.coords.longitude, position.coords.latitude];
        setCenter(coordinates);
        setLocationStatus("Your location is shown for this visit only.");
        mapRef.current?.flyTo({ center: coordinates, zoom: 10, speed: 0.8 });
      },
      () => setLocationStatus("Location permission was declined or unavailable. The Atlas still works without it."),
      { enableHighAccuracy: false, timeout: 9000, maximumAge: 60000 }
    );
  }

  const earthUrl = `https://earth.google.com/web/@${center[1]},${center[0]},1800a,0d,35y,0h,0t,0r`;

  return (
    <AtlasRoot className={`living-atlas${compact ? " atlas-embedded" : ""}`} id={compact ? "atlas-preview" : "main"}>
      {!compact && <header className="atlas-header">
        <a className="atlas-wordmark" href="/" aria-label="Zulqarnain Yusuf Nadabo home">ZN<span> / </span></a>
        <nav aria-label="Atlas navigation">
          <a href="#explorer">Explore</a>
          <a href="#provenance">Data &amp; methods</a>
          <a href="/#contact">Collaboration</a>
        </nav>
      </header>}

      {!compact && <section className="atlas-opening">
        <div className="atlas-opening-copy">
          <p className="atlas-eyebrow">GEOGRAPHY / SPATIAL INTELLIGENCE / RESEARCH</p>
          <h1>The Living<br/><em>Atlas.</em></h1>
          <p className="atlas-lede">Understanding the world through place, evidence and spatial relationships.</p>
          <p className="atlas-opening-note">An open geographic workspace for exploring scale, comparing representations of the Earth and asking better questions about the places that connect us.</p>
        </div>
        <div className="atlas-opening-index" aria-label="Atlas principles">
          <span>01 / PLACE</span><span>02 / SCALE</span><span>03 / EVIDENCE</span>
          <p>Every layer has a source. Every interpretation has limits.</p>
        </div>
      </section>}

      <section className="atlas-explorer-section" id="explorer" aria-labelledby="atlas-explorer-title">
        <div className="atlas-section-heading">
          <div><p className="atlas-eyebrow">INTERACTIVE EARTH</p><h2 id="atlas-explorer-title">{compact ? "Explore the world." : <>Explore across <em>scales.</em></>}</h2></div>
          {!compact && <p>Move from a global view to selected cities and regions. Choose how the Earth is represented; the data source and its limitations remain visible.</p>}
        </div>

        <div className="atlas-console">
          <div className="atlas-console-top">
            <div className="atlas-console-title"><span className="atlas-live-dot" />{status}</div>
            <div className="atlas-console-readout"><span>VIEW CENTRE</span><strong>{coordinatesLabel(center)}</strong><span>ZOOM {zoom.toFixed(2)}</span></div>
          </div>

          <div className="atlas-map-frame">
            <div ref={mapNode} className="atlas-map-canvas" role="region" aria-label="Interactive world map. Use the map controls, geographic location selector and display options." />
            {error && <div className="atlas-map-error" role="alert"><div><p>{error}</p><button type="button" onClick={() => { setError(""); setStatus("Retrying map connection"); setMapAttempt((attempt) => attempt + 1); }}>Retry map ↻</button></div></div>}
            <div className="atlas-map-stamp"><span>EARTH / 01</span><span>{projection === "globe" ? "3D GLOBE" : "2D MAP"}</span><small>DRAG TO MOVE · PINCH TO ZOOM · CHOOSE A REGION BELOW</small></div>
          </div>

          <div className="atlas-search-row">
            <form className="atlas-place-search" onSubmit={searchPlace}>
              <label htmlFor="atlas-search">FIND A PLACE</label>
              <input id="atlas-search" type="search" value={searchQuery} onChange={(event) => setSearchQuery(event.target.value)} placeholder="Search any city, region or landmark" />
              <button type="submit" disabled={searching || !searchQuery.trim()}>{searching ? "Searching…" : "Find place ↗"}</button>
            </form>
            {searchStatus && <p className="atlas-search-status" role="status">{searchStatus}</p>}
          </div>

          <div className="atlas-controls">
            <div className="atlas-control-group">
              <label htmlFor="atlas-place">GEOGRAPHIC INDEX</label>
              <select id="atlas-place" value={selected} onChange={(event) => goToPlace(event.target.value)}>
                {places.map((item) => <option value={item.id} key={item.id}>{item.label}</option>)}
              </select>
            </div>
            <div className="atlas-control-group">
              <span className="atlas-control-label">PROJECTION</span>
              <div className="atlas-segmented" role="group" aria-label="Map projection">
                <button type="button" aria-pressed={projection === "globe"} className={projection === "globe" ? "active" : ""} onClick={() => setProjection("globe")}>3D Globe</button>
                <button type="button" aria-pressed={projection === "flat"} className={projection === "flat" ? "active" : ""} onClick={() => setProjection("flat")}>2D Map</button>
              </div>
            </div>
            <div className="atlas-control-group">
              <label htmlFor="atlas-imagery">MAP LAYER</label>
              <select id="atlas-imagery" value={imagery} onChange={(event) => setImagery(event.target.value)}>
                <option value="streets">Reference map</option>
                <option value="sentinel">Sentinel-2 · 2016 mosaic</option>
                <option value="nasa">NASA MODIS · daily</option>
              </select>
            </div>
            <label className="atlas-terrain-toggle"><input type="checkbox" checked={terrain} onChange={(event) => setTerrain(event.target.checked)} /><span>3D terrain</span></label>
            <button type="button" className="atlas-location-button" onClick={locateMe}>Use my location</button>
          </div>
          <div className="atlas-observation-row">
            {imagery === "nasa" ? <label htmlFor="atlas-observation-date">NASA observation date <input id="atlas-observation-date" type="date" value={observationDate} max={new Date(Date.now() - 86400000).toISOString().slice(0, 10)} onChange={(event) => setObservationDate(event.target.value)} /></label> : <span>{imagery === "sentinel" ? "Historical satellite mosaic · 2016" : "Reference basemap · OpenStreetMap / CARTO"}</span>}
            <span className="atlas-coordinate-foot">{coordinatesLabel(center)}</span>
            <a href={earthUrl} target="_blank" rel="noreferrer">Continue in Google Earth ↗</a>
          </div>
          {locationStatus && <p className="atlas-location-status" role="status">{locationStatus}</p>}
        </div>

        {!compact && <div className="atlas-source-strip" id="provenance">
          <div><p className="atlas-eyebrow">ACTIVE LAYER / PROVENANCE</p><h3>{sourceDetails.title}</h3></div>
          <dl>
            <div><dt>DATE / VINTAGE</dt><dd>{sourceDetails.date}</dd></div>
            <div><dt>SPATIAL DETAIL</dt><dd>{sourceDetails.resolution}</dd></div>
            <div><dt>PROVIDER</dt><dd>{sourceDetails.provider}</dd></div>
            <div><dt>COORDINATE REFERENCE</dt><dd>{sourceDetails.crs}</dd></div>
            <div><dt>GEOGRAPHIC COVERAGE</dt><dd>{sourceDetails.coverage}</dd></div>
            <div><dt>LICENCE / TERMS</dt><dd>{sourceDetails.licence}</dd></div>
          </dl>
          <p className="atlas-source-note">{sourceDetails.note} <a href={sourceDetails.href} target="_blank" rel="noreferrer">Source documentation ↗</a>{terrain && <span className="atlas-terrain-note">Terrain enabled: Mapterhorn aggregates open elevation sources. Approximately 30 m global coverage, with finer regional datasets where available; source dates and licences vary by contributing dataset. Tile grid: Web Mercator (EPSG:3857). <a href="https://mapterhorn.com/attribution/" target="_blank" rel="noreferrer">Inspect source catalogue ↗</a></span>}</p>
        </div>}
      </section>

      {!compact && <section className="atlas-research">
        <div className="atlas-research-heading"><p className="atlas-eyebrow">RESEARCH PRINCIPLES</p><h2>Maps are representations.<br/><em>Evidence is the responsibility.</em></h2></div>
        <div className="atlas-research-list">
          <article><span>01</span><h3>Place is not just a point.</h3><p>Geographic questions depend on extent, scale, coordinate reference systems and the relationships between locations.</p></article>
          <article><span>02</span><h3>Imagery is not ground truth.</h3><p>A satellite mosaic, a daily composite, a terrain model and an administrative boundary answer different questions and carry different uncertainties.</p></article>
          <article><span>03</span><h3>Missing data stays visible.</h3><p>Future research layers will be added only with traceable datasets, dates, coverage, licences and validation notes. Where evidence is absent, the map will show the gap—not invent a finding.</p></article>
        </div>
      </section>}

      {!compact && <section className="atlas-future">
        <div><p className="atlas-eyebrow">RESEARCH LAYERS / IN DEVELOPMENT</p><h2>Questions before <em>overlays.</em></h2></div>
        <p>Settlement change, infrastructure access, environmental conditions, population distribution and community evidence are possible research themes—not live layers in this release. Each requires an identified dataset, defined geography, appropriate method and documented quality review before it belongs on the map.</p>
      </section>}

      {!compact && <footer className="atlas-footer">
        <a className="atlas-wordmark" href="/">ZN<span> / </span></a>
        <span>PLACE · INSTITUTIONS · EVIDENCE · TECHNOLOGY</span>
        <a href="/#contact">Discuss international research collaboration ↗</a>
      </footer>}
    </AtlasRoot>
  );
}
