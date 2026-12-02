"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import "./atlas.css";

const MAPLIBRE_JS = "https://cdn.jsdelivr.net/npm/maplibre-gl@5.6.1/dist/maplibre-gl.js";
const MAPLIBRE_CSS = "https://cdn.jsdelivr.net/npm/maplibre-gl@5.6.1/dist/maplibre-gl.css";

const places = [
  { id: "world", label: "World", coordinates: [12, 18], zoom: 1.45, description: "A global view for geographic orientation.", scale: "GLOBAL" },
  { id: "africa", label: "Africa", coordinates: [20, 2], zoom: 3.05, description: "Explore the continent in its wider regional context.", scale: "CONTINENTAL" },
  { id: "nigeria", label: "Nigeria", coordinates: [8.6753, 9.082], zoom: 5.2, description: "A national view of Nigeria. Administrative and thematic layers will be added only when their sources are verified.", scale: "NATIONAL" },
  { id: "kaduna", label: "Kaduna", coordinates: [7.4383, 10.5105], zoom: 9.2, description: "A regional view centred on Kaduna city. This view is an orientation point, not an administrative boundary.", scale: "REGIONAL" },
  { id: "kaduna-south", label: "Kaduna South", coordinates: [7.43, 10.47], zoom: 12.2, description: "An approximate map focus for future Kaduna South research. It does not represent a surveyed LGA boundary or validated study extent.", scale: "LOCAL FOCUS" },
];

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
    node.onerror = reject;
    document.head.appendChild(node);
  });
}

export default function AtlasExplorer() {
  const mapNode = useRef(null);
  const mapRef = useRef(null);
  const [selected, setSelected] = useState("nigeria");
  const [status, setStatus] = useState("Loading map engine");
  const [error, setError] = useState("");

  const place = useMemo(() => places.find((item) => item.id === selected) || places[2], [selected]);
  const earthSearch = encodeURIComponent(
    selected === "kaduna-south" ? "Kaduna South, Kaduna, Nigeria" :
    selected === "kaduna" ? "Kaduna, Nigeria" :
    selected === "nigeria" ? "Nigeria" :
    selected === "africa" ? "Africa" : "Earth"
  );

  useEffect(() => {
    let disposed = false;
    let map;
    async function initialise() {
      try {
        await Promise.all([
          loadAsset("maplibre-atlas-css", "link", MAPLIBRE_CSS),
          loadAsset("maplibre-atlas-js", "script", MAPLIBRE_JS),
        ]);
        if (disposed || !mapNode.current || !window.maplibregl) return;
        map = new window.maplibregl.Map({
          container: mapNode.current,
          style: "https://tiles.openfreemap.org/styles/liberty",
          center: [9.082, 8.6753],
          zoom: 5.2,
          minZoom: 1,
          maxZoom: 18,
          pitch: 0,
          attributionControl: true,
          cooperativeGestures: true,
        });
        mapRef.current = map;
        map.addControl(new window.maplibregl.NavigationControl({ visualizePitch: true }), "top-right");
        map.addControl(new window.maplibregl.ScaleControl({ maxWidth: 120, unit: "metric" }), "bottom-left");
        map.on("load", () => {
          if (disposed) return;
          try { map.setProjection({ type: "globe" }); } catch (_) {}
          try { map.setFog({}); } catch (_) {}
          setStatus("Map ready");
        });
        map.on("error", () => {
          if (!disposed) setStatus("Map data is temporarily unavailable");
        });
      } catch (_) {
        if (!disposed) {
          setError("The map could not load. Check your connection and try again.");
          setStatus("Map unavailable");
        }
      }
    }
    initialise();
    return () => {
      disposed = true;
      map?.remove();
      mapRef.current = null;
    };
  }, []);

  useEffect(() => {
    if (!mapRef.current) return;
    mapRef.current.flyTo({
      center: place.coordinates,
      zoom: place.zoom,
      speed: 0.75,
      curve: 1.35,
      essential: true,
    });
  }, [place]);

  return (
    <main className="atlas-page">
      <header className="atlas-nav">
        <a className="atlas-mark" href="/" aria-label="Zulqarnain Yusuf Nadabo home">ZYN<span>.</span></a>
        <div className="atlas-nav-meta"><span>GEOGRAPHY / SPATIAL INTELLIGENCE</span><a href="/">Return to portfolio ↗</a></div>
      </header>

      <section className="atlas-intro">
        <div>
          <p className="atlas-kicker">FIELD NOTES / 001 — A GEOGRAPHICAL INTERFACE</p>
          <h1>The Living <em>Atlas.</em></h1>
          <p className="atlas-lede">A place to explore the Earth, understand spatial context and make the provenance of geographic information visible.</p>
        </div>
        <div className="atlas-intro-side">
          <span className="atlas-index">01 / 05</span>
          <p>PLACE → SCALE → EVIDENCE</p>
        </div>
      </section>

      <section className="atlas-workspace" aria-label="Interactive geographical map">
        <div className="atlas-map-head">
          <div><span className="atlas-overline">CURRENT VIEW</span><strong>{place.label}</strong></div>
          <div className="atlas-live"><i />{status}</div>
        </div>
        <div className="atlas-map-wrap">
          <div ref={mapNode} className="atlas-map" aria-label="Interactive map. Use map controls or select a geographic scale below." />
          {error && <div className="atlas-map-error" role="alert">{error}</div>}
          <div className="atlas-map-caption"><span>{place.scale}</span><span>{place.coordinates[1].toFixed(4)}° N / {place.coordinates[0].toFixed(4)}° E</span></div>
        </div>
        <div className="atlas-placebar" aria-label="Explore geographic scale">
          {places.map((item, index) => (
            <button key={item.id} type="button" className={selected === item.id ? "is-active" : ""} onClick={() => setSelected(item.id)} aria-pressed={selected === item.id}>
              <span>0{index + 1}</span>{item.label}
            </button>
          ))}
        </div>
        <div className="atlas-description">
          <p>{place.description}</p>
          <a href={`https://earth.google.com/web/search/${earthSearch}`} target="_blank" rel="noreferrer">Open this place in Google Earth ↗</a>
        </div>
      </section>

      <section className="atlas-method">
        <div className="atlas-method-heading"><span className="atlas-overline">HOW TO READ THIS SPACE</span><h2>A map is a beginning.<br/><em>Evidence gives it meaning.</em></h2></div>
        <div className="atlas-method-grid">
          <article><span>01</span><h3>Geographic context</h3><p>Move between global, continental, national, regional and local scales without confusing a map view with a verified boundary.</p></article>
          <article><span>02</span><h3>Data provenance</h3><p>Every future research layer must identify its provider, date, coverage, licence, resolution and known limitations.</p></article>
          <article><span>03</span><h3>Research integrity</h3><p>Observations, published datasets and interpretations will remain distinct. Missing evidence will be shown as a gap, not filled with invented detail.</p></article>
        </div>
      </section>

      <section className="atlas-data-note">
        <div><span className="atlas-overline">BASEMAP / SOURCE NOTE</span><h2>Know what you are looking at.</h2></div>
        <div className="atlas-data-copy">
          <p>This first release uses the OpenFreeMap Liberty basemap, built on OpenStreetMap data. It is a general-purpose reference map, not a cadastral survey, authoritative administrative boundary dataset or satellite observation.</p>
          <p>Map rendering: MapLibre GL JS. Basemap: OpenFreeMap. Geographic features: © OpenStreetMap contributors. Data availability and styling may change independently of this portfolio.</p>
          <a href="https://openfreemap.org/" target="_blank" rel="noreferrer">OpenFreeMap ↗</a>
          <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noreferrer">OpenStreetMap attribution ↗</a>
        </div>
      </section>

      <footer className="atlas-footer"><span> ZULQARNAIN YUSUF NADABO</span><span>GEOGRAPHY · SYSTEMS · EVIDENCE</span><a href="/#contact">Discuss a research collaboration ↗</a></footer>
    </main>
  );
}
