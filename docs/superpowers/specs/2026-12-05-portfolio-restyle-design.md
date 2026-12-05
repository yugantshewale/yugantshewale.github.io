# Portfolio Restyle — Design

**Date:** 2026-12-05
**Status:** Draft for approval
**Owner:** Yugant Shewale
**Builder:** OpenCode

## Intent

Restyle the whole personal site — the main portfolio page and the blog pages — into
one coherent, aesthetic, genuinely mobile-responsive design. The current site works
but looks unfinished on phones (overflowing nav, crushed hero, fixed-size image) and
the blog pages are effectively unstyled because their stylesheets are missing.

The site should feel like a personal, thoughtful CS portfolio: readable, calm, and
distinctive, not a generic dark-mode developer template.

**Success looks like:** the site looks intentional at 320px through 1440px wide, no
horizontal scrolling, comfortable tap targets, readable long-form text, and the blog
pages share the same visual language as the main page.

## Goals

- One visual system (tokens, type, spacing, components) used by every page.
- Fluid, mobile-first layout: nav wraps, hero stacks, timelines and blog rows reflow.
- Direction A "Ink & Paper": warm paper background, serif display type, one rust
  accent, generous whitespace.
- Fix the broken/dead pieces: `#projecs` typo, missing blog stylesheets, empty
  `blogs_style.css`.
- Keep it dependency-free: static HTML/CSS/JS, no build step, no HTMX, no framework.
- Improve accessibility: semantics, focus states, contrast, reduced motion, alt text.
- Keep the existing clock/weather feature and the existing blog content format.

## Non-goals

- No CMS, server, database, or build tooling.
- No HTMX or other JS libraries. The site is static on GitHub Pages and its only
  dynamic behaviour (clock, weather, blog list/article) is already handled by vanilla
  JS. Adding HTMX would add weight and a dependency without a benefit.
- No dark-mode toggle in this pass (light "paper" theme only).
- No fabricated project content, dates, or blog metadata.
- No analytics, comments, search, or newsletter.
- No motion-heavy effects (no parallax, scroll-jacking, or animated section reveals).

## Anti-goals

These would make the result a failure even if it technically runs:

- A generic dark dev-portfolio look.
- Text that is low-contrast or too small to read comfortably.
- Horizontal scrolling or clipped content at any common phone width.
- Tap targets smaller than ~44px on touch.
- Decoration that gets in the way of reading.

## Constraints

- Hosted as static files on GitHub Pages via `.github/workflows/static.yml`; every
  path must stay relative and work from the repo subpath.
- No build step and no package dependencies.
- Existing blog token format must be preserved:
  `__Heading__ … __End__ __Body__ … __End__`.
- Fonts may come from Google Fonts (network allowed) with system-font fallbacks.
- The portrait asset is `yugant.jpg`; no new imagery is required.

## Approaches considered

**A. Ink & Paper — chosen.**
Warm off-white paper, near-black ink, large serif display headings (Fraunces),
clean sans body (Inter), a single rust accent, thin rules and generous whitespace.
Reads as personal and editorial; ages well; supports long-form blog text; easy to
make accessible. Trade-off: less "flashy" than a dark dev theme, and needs
disciplined typography to avoid looking plain.

**B. Terminal / Studio.**
Near-black background, off-white text, monospace labels, lime/cyan accent, thin
borders, grain, numbered sections. Strong "systems programmer" identity and striking
at first glance. Trade-off: dates quickly, is harder to keep readable, and risks the
generic dark dev-portfolio look.

**C. Swiss Minimal.**
White, oversized grotesk type, heavy rules, asymmetric grid, one red accent. Bold
and editorial. Trade-off: can feel cold and impersonal, and constrains layout
flexibility for the education timeline and blog cards.

A was chosen because it best fits the site's content (a short bio, education, and
writing), gives the blog pages a natural reading layout, and avoids the template
look of B while staying warmer than C.

## Design

### Type and colour system

CSS custom properties on `:root`:

- `--paper: #faf7f2` (warm off-white page)
- `--surface: #fffdf9` (cards / raised areas)
- `--ink: #1c1917` (primary text)
- `--muted: #6b6259` (secondary text, AA on paper)
- `--line: #e4ddd2` (hairlines and borders)
- `--accent: #b5502f` (rust links, focus rings, markers)
- `--max-width: 72rem`
- `--reading-width: 65ch`

Fonts:

- Display/headings: **Fraunces** (variable serif), weights 400/600, with
  `Georgia, 'Times New Roman', serif` fallback.
- Body/UI: **Inter** (variable sans), weights 400/500/600, with
  `system-ui, -apple-system, 'Segoe UI', sans-serif` fallback.
- Meta/labels (date, time, tags): same sans in uppercase with letter-spacing, or
  `ui-monospace, 'SF Mono', Menlo, monospace`.

Fluid type via `clamp()`: display name roughly `clamp(2.6rem, 8vw, 5.25rem)`;
section headings `clamp(1.6rem, 3vw, 2.25rem)`; body `1.0625rem`–`1.125rem` with
line-height ~1.65. No text below 16px for body copy.

Layout: a `.container` with `max-width: var(--max-width)`,
`margin-inline: auto`, and `padding-inline: clamp(1.25rem, 5vw, 2.5rem)`.
Reading content capped at `--reading-width`.

### Main page (`index.html`)

- **Header / nav:** compact sticky top bar on the paper background with a bottom
  hairline. Logo ("Yugant Shewale") left; links right. Nav links are Education,
  Writing, and an external GitHub link. The dead `Projects` / `#projecs` link is
  removed because there is no projects section (my call; can be added later when
  there is real content). On narrow screens the nav wraps to a second line with
  reduced gap; links get padded tap targets. Skip-to-content link, `aria-current`
  on the current page, visible `:focus-visible` ring in the accent colour.
- **Hero:**
  - Slim meta strip: date, time, weather. Small, muted, separated by dots, wraps
    on mobile. Weather shows "Weather —" while pending and "Weather unavailable" if
    permission is denied or the request fails (no silent blank).
  - Eyebrow label: "Computer Science · Pune, India".
  - Large serif name as `h1`, then a short lead paragraph, then the full intro in a
    `--reading-width` column with social links inline (GitHub, X, LinkedIn, Email),
    accent underline on hover.
  - Portrait: right column on desktop, square-ish crop with a thin ink border and a
    small caption; stacks under the intro on mobile at a modest size (capped around
    180–220px). `alt="Portrait of Yugant Shewale"`.
  - Light copy tidy: remove the duplicated "Mathematics", fix punctuation and the
    "first principles not just…" comma, keep the voice and meaning intact.
- **Education:** a vertical timeline. Each entry: institution name in serif, degree
  beneath, score as a right-aligned or sub-line meta detail, separated by a thin
  line with an accent dot. Stacks cleanly at narrow widths. No invented years.
- **Footer:** small muted line with copyright, social links, and "Pune, India".

### Blogs

- **Shared stylesheet:** the main `style.css` becomes the single shared stylesheet,
  imported by the blog pages via `../style.css`. Remove references to the missing
  `blogs/style.css` and `blogs/blog_style.css`; delete the empty
  `blogs/blogs_style.css`.
- **`blogs/index.html`:** same header/nav language (logo links home), a page title
  in serif, an intro line, and a list of blog rows. Fix the invalid HTML where a
  `<div>` sits inside a `<p>`.
- **Blog list rendering (`blogs/blogs.js`):** keep fetching `blog-contents.json`,
  but support both the current string form and an optional object form
  (`{ "file", "title", "date", "excerpt" }`) for future posts. Render title from
  metadata or the filename, with date/excerpt when present. Remove the unused,
  broken translator code from this file. Keep the "unable to load" error visible.
- **`blogs/detailed-blog.html`:** semantic `header` / `main` / `article`, proper
  title, link to the shared stylesheet, back link to the blog index.
- **Article rendering (`blogs/detailed-blog.js`):** keep the working tokenizer and
  generator; render headings/paragraphs into the article. Set the document title
  from the first heading when available. Keep the filename validation and visible
  error states. Style article headings in serif, body at `--reading-width`, and
  comfortable paragraph spacing.
- **Content format:** unchanged. `blog-contents.json` stays valid as-is (the test
  entry stays a plain filename; no fake metadata).

### Motion

Subtle interaction feedback only, following the animation rules:

- Transitions on link/underline colour and card border/background, 120–180ms,
  `ease`/strong ease-out.
- Blog rows may lift ~2px on hover, gated behind
  `@media (hover: hover) and (pointer: fine)`, 150–200ms.
- No entrance animations, no animated everything.
- Every transition gets a `prefers-reduced-motion: reduce` fallback that removes
  movement while keeping state changes legible.

### Responsiveness targets

- 320px: no horizontal scroll; nav wraps; hero single column; image ≤ ~180px;
  timeline single column; blog rows stack.
- 375–430px: comfortable body size, 44px+ tap targets, no clipped metadata strip.
- 768px: hero may still stack; content column comfortable.
- 1024px+: hero two-column; container centered with generous margins.
- Long emails/URLs wrap (`overflow-wrap: anywhere` in reading content); images use
  `max-width: 100%; height: auto`.

### JS behaviour

- Keep the clock updating date/time; keep weather via Open-Meteo.
- Guard against missing elements so the script is safe on blog pages.
- Use `defer`; show graceful fallback text when geolocation/fetch fails.
- Do not request location before the page is usable in a way that blocks rendering.

## Verification

- Serve locally and check every page at 320, 375, 768, 1024, and 1440 widths.
- Confirm no horizontal overflow, all nav/footer links resolve, back links work, and
  a blog opens from the list and renders its heading/body.
- Keyboard pass: tab order, skip link, visible focus, nav current state.
- Check colour contrast for body, muted text, and accent-on-paper.
- Emulate `prefers-reduced-motion` and confirm transitions are neutralised.
- Confirm the GitHub Pages relative paths still resolve from a subpath.

## What is left to the builder

- Exact wording of the copy tidy (meaning preserved).
- Precise portrait crop/caption and border treatment within the stated direction.
- Whether to use self-hosted font files vs the Google Fonts CDN (CDN is the default).
- Any minor spacing/scale adjustments needed to make the type feel right.
