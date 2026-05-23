# Composers Inside Electronics — Site

A modernized version of [composers-inside-electronics.net](https://composers-inside-electronics.net/cie/cie/cie_home.html).

The original was built in iWeb (~2014). This is a static rebuild: one HTML file, one CSS file, one small JS file. No build step, no framework.

## Stack

- Plain HTML / CSS / vanilla JS
- Google Fonts: **Fraunces** (display serif, variable) + **JetBrains Mono** (accents)
- ~16 KB of CSS, ~1 KB of JS

## Design notes

- Warm dark editorial palette (off-black `#0e0d0b`, cream `#ece5d6`, signal amber `#ff5a1f`)
- Single-page with section anchors — content is small enough that pagination adds friction
- Subtle grain overlay + animated oscilloscope line in the hero as nods to the electronic / signal aesthetic
- Mobile drawer nav, scroll-reveals via `IntersectionObserver`, respects `prefers-reduced-motion`

## Structure

```
index.html     # all content
styles.css     # all styles, design tokens at top
script.js      # year stamp, mobile nav, scroll reveals
```

## Run locally

Just open `index.html` in a browser. Or:

```bash
python3 -m http.server 8000
```

## Deploy

Any static host works. Drag the folder into Netlify / Vercel / Cloudflare Pages, or push to GitHub Pages.

## Content sources

Content pulled from the existing site:
- `cie_home.html` → About section
- `cie_history.html` → History timeline
- `people.html` → People bios
- `performance_works.html` → Works section
- `current_activities.html` → Activities list

Member roster reflects the description on the original home page (Driscoll, Edelstein, Nakai, Wellins, Rogalsky, Van Nort). Hamilton's bio is preserved from the original people page.

## To do

- Pull in selected performance photos from the original site (none included yet — original photo URLs are 2012-era assets behind the old iWeb structure)
- Audio samples for the works that link "Play Audio File" on the original
- Past Concerts / Projects / Focused Loudspeakers / Focused Sound Fields pages if those are still wanted as separate pages
