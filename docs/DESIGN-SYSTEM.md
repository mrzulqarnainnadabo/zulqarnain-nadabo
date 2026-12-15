# Personal platform design system

## Current direction

The active experience is an editorial, geography-led portfolio: warm paper, graphite, cobalt and coral; strong serif display typography; concise sans-serif reading text; restrained monospace metadata; original diagrams; and a real interactive map.

The homepage is not a generic SaaS dashboard. It presents the person and selected work first, then uses the Living Atlas as functional proof of spatial capability.

## Palette

| Token | Value | Use |
|---|---|---|
| Paper | `#f2f0e8` | Main reading canvas |
| Paper alt | `#e7e5dc` | Secondary surfaces and diagram fields |
| Graphite | `#202629` | Primary text |
| Night | `#171d20` | Dark sections and map console |
| Muted | `#59625f` | Supporting text |
| Cobalt | `#2345c8` | Links, selected states and structural emphasis |
| Coral | `#f05a36` | Markers, focus details and secondary emphasis |

Do not reintroduce the superseded navy/copper palette or green-heavy surfaces. Keep project artwork neutral and let each diagram's structure—not decorative colour—distinguish it.

## Typography and layout

- Display: Iowan Old Style / Baskerville / Palatino / Georgia fallback stack.
- Body and navigation: Inter/system sans-serif.
- Coordinates, dates, source labels and technical metadata: system monospace.
- Use generous whitespace and fine rules rather than repeated cards.
- Maintain readable line lengths and concise project descriptions.
- Desktop uses an editorial split hero; mobile uses a single-column flow with no horizontal overflow.

## Motion and interaction

- Map camera movement is visitor-initiated.
- Place search runs on submit, not autocomplete.
- Globe/flat projection and imagery controls must reflect real working map states.
- Do not add decorative autoplay, scroll hijacking or fake controls.
- Respect reduced-motion preferences.

## Accessibility and privacy

- Semantic landmarks and labelled navigation.
- Visible keyboard focus and sufficient text contrast.
- Form controls have associated labels; interactive controls expose state.
- The map has a labelled region and accessible controls outside the canvas.
- Visitor geolocation is opt-in and coordinates are not stored.
- Provider attribution remains visible.

## Release rule

A map is not ready because its style metadata loaded. Verify a non-zero map canvas, visible base tiles, provider fallback behaviour, real mobile dimensions, browser errors and accessibility before release.
