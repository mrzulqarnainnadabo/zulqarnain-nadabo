# Personal platform design system

## Direction selected: an interactive geographic publication

The homepage embeds the actual Living Atlas explorer. Visitors can navigate curated places, search a place through OpenStreetMap Nominatim, switch globe/flat projection, compare reference cartography with dated satellite layers, inspect coordinates and optionally request their own location. The dedicated `/atlas` route retains the full provenance register and research principles. Place search is request-on-submit only (no autocomplete), to avoid unnecessary geocoding traffic.

The homepage should feel cinematic through scale, composition and purposeful camera movement—not through a fake globe or decorative animation. The map remains a functional geographic instrument.

The platform uses a restrained editorial language with a working map as the primary visual proof. The identity is built from geography and systems—not from generic SaaS components, agency-style service cards or decorative technology imagery.

Three directions were evaluated:

| Direction | Strength | Decision |
|---|---|---|
| Cartographic research journal | Makes place, scale, evidence and method legible; balances a human professional identity with real technical work. | **Selected.** The homepage is an editorial portfolio; the Atlas is a dedicated geographic environment. |
| Dark geospatial mission control | Strong technical atmosphere and compact operational data presentation. | Rejected for the public portfolio: it risks looking like a dashboard and suggests live operational data that the site does not have. |
| Cinematic 3D / shader-led Earth | Immediate visual impact and a strong sense of depth. | Rejected as the primary experience: a decorative globe would compete with geographic evidence, increase rendering cost and obscure source limitations. Three.js and Shadertoy remain options for a future, justified specialist visualisation. |

## Shared visual tokens

The homepage and Living Atlas use the same tokens from `app/portfolio.css`.

| Token | Value | Use |
|---|---|---|
| Ink | `#17212B` | Primary text |
| Midnight | `#111923` | Personal identity / dark surfaces |
| Ivory | `#F4F0E8` | Main canvas |
| Sand | `#E8E1D6` | Atlas stage and secondary surface |
| Slate | `#69737B` | Supporting text |
| Mineral slate | `#526A7B` | Secondary structural accent |
| Fine rule | `rgba(23,33,43,.17)` | Section and data separators |
| Muted copper | `#B87952` | Emphasis, metadata accents and focus details |

The palette is a strict personal editorial system: midnight ink anchors navigation and dark surfaces; warm ivory is the reading canvas; mineral slate-blue provides geographic/technical structure; muted copper is reserved for emphasis and focus. Green is not an approved brand colour and must not be introduced in future UI. No gradients, blur panels or repeated rounded cards are required for the core experience.

## Typography

- Display: the existing serif stack, led by Iowan Old Style / Baskerville / Palatino / Georgia.
- Body and navigation: the existing Inter/system sans stack.
- Coordinates, dates, source labels and technical metadata: system monospace.
- Headings rely on scale, line length and serif contrast rather than excessive boldness.
- The Atlas inherits the same typography tokens; it does not load a second external font family.

## Layout and spacing

- Editorial content width: 1,240 px maximum.
- Atlas explorer width: 1,320 px maximum.
- Desktop page gutters: approximately 32–76 px depending on viewport and section.
- Mobile gutters: 10–22 px for the map environment; 22 px for reading content.
- Use generous section spacing and hairline dividers instead of cards to group content.
- Case studies use a readable narrative column and system diagrams only where they explain relationships.

## Motion

- Geographic movement uses MapLibre camera transitions when a visitor selects a curated place.
- Motion is functional: changing projection, navigating to a location or toggling terrain.
- No autoplaying globe, scroll hijacking, cursor-following effects or decorative continuous motion. Camera movement is user-initiated; the embedded map is a real MapLibre instance rather than a static map motif.
- CSS transitions remain short and subtle.
- `prefers-reduced-motion: reduce` disables CSS animation and transition effects; map navigation uses non-essential transitions.

## Responsive behaviour

- Desktop uses a two-column editorial hero. Tablet uses a full-width map below the introduction and a three-column practice grid. Phone uses compact navigation, a single-column reading flow, touch-sized controls and a map height tuned to portrait screens.
- The Atlas map remains a substantial interactive surface on small screens; its controls wrap rather than overflow.
- Metadata shifts from two-column reading groups to a single column on narrow screens.
- Navigation retains an accessible compact menu on mobile.

## Accessibility and privacy

- Place search is submitted deliberately and reports its OpenStreetMap Nominatim source; it does not send keystrokes as autocomplete requests.

- Semantic landmarks and labelled navigation.
- Visible keyboard focus.
- Form controls have associated labels and buttons expose pressed state.
- The map has an accessible region label; geographic controls remain available outside the canvas.
- Reduced-motion support.
- Visitor geolocation is opt-in and initiated only by the visitor.
- No visitor coordinates are stored by this site.
- Map provider attribution remains visible through MapLibre controls and the source register.

## Reference interpretation

- Watched Earth (https://www.watched.earth/) could not be retrieved by the research browser in this session. Its place/time/imagery/evidence/uncertainty themes were taken from the project brief; the Atlas does not reproduce satellite-pass tracking or surveillance features.
- Awwwards and Godly are treated as craft references, not layout templates. Their more cinematic examples were not adopted where they would reduce evidence readability.
- 60FPS was inspected as a library of concrete interaction details (including map, permission, pan, scrub and transition patterns); it informed restrained, state-based motion. Scrolltide's live site was not retrievable in this session, so no specific template or scroll effect was adopted.
- Refero's accessible search results informed the study of editorial type hierarchy, small metadata labels and open layouts; the full gallery was not readable in this session. ThinkUI was not retrievable, so no component or pattern was copied from it.
- Three.js was reviewed as a specialist 3D scene renderer; Shadertoy was not retrievable in this session. Both are deferred because MapLibre already provides the required geographic projection, raster/vector layers and terrain interaction in one coordinate-aware engine. No shader art or decorative WebGL layer was added.

## Implementation note

The shared tokens live in `app/portfolio.css`; Atlas-specific composition lives in `components/atlas.css`. Avoid creating a second palette or typography system when adding future case studies, research pages or visualisations.
