# Portfolio Restyle Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Restyle the portfolio and blog pages into one polished, mobile-responsive "Ink & Paper" design.

**Architecture:** One shared `style.css` provides design tokens, base typography, layout primitives, and components used by all pages. Each HTML page is restructured around semantic landmarks and a centered container. Vanilla JS keeps the clock/weather and blog rendering, hardened with graceful fallbacks.

**Tech Stack:** Static HTML, CSS (custom properties, grid/flex, `clamp()`), vanilla JS. No build step, no libraries, no HTMX.

**Spec:** `docs/superpowers/specs/2026-12-05-portfolio-restyle-design.md`

## Global Constraints

- Static GitHub Pages only: relative paths, no build step, no package dependencies.
- No HTMX, no frameworks, no new JS libraries.
- Direction A tokens: `--paper: #faf7f2`, `--surface: #fffdf9`, `--ink: #1c1917`, `--muted: #6b6259`, `--line: #e4ddd2`, `--accent: #b5502f`, `--max-width: 72rem`, `--reading-width: 65ch`.
- Fonts: Fraunces (display) + Inter (body), Google Fonts with serif/sans fallbacks.
- Body copy never below 16px; tap targets at least 44px tall on touch.
- Every transition has a `prefers-reduced-motion: reduce` fallback.
- Preserve the blog token format `__Heading__ … __End__ __Body__ … __End__`.
- Do not fabricate project content, dates, or blog metadata.

## Review Focus

- A long unbroken email/URL at 320px: must wrap, not force horizontal scroll.
- Geolocation denied, unsupported, or weather fetch failed: weather must show visible fallback text, not an empty slot or console-only error.
- `blog-contents.json` containing both string entries and `{file,title,date,excerpt}` objects: both must render without breaking the list.
- Missing/invalid `?blog=` value or failed fetch: article must show a visible error, not a blank page or uncaught rejection.
- Keyboard users on the nav and skip link: focus must be visible and the skip link must reach `#main`.
- Reduced-motion users: no movement, but state changes remain legible.

---

### Task 1: Main page restyle

**Files:**
- Rewrite: `style.css`
- Rewrite: `index.html`
- Modify: `script.js`
- Keep: `yugant.jpg`

**Interfaces:**
- Consumes: nothing.
- Produces: CSS tokens listed in Global Constraints; shared classes `.container`, `.skip-link`, `.site-header`, `.nav`, `.nav__brand`, `.nav__links`, `.nav__link`, `.meta-strip`, `.meta`, `.meta__item`, `.hero`, `.hero__content`, `.hero__eyebrow`, `.hero__title`, `.hero__lead`, `.hero__body`, `.hero__aside`, `.portrait`, `.portrait__caption`, `.socials`, `.social-link`, `.section`, `.section__title`, `.timeline`, `.timeline__item`, `.timeline__marker`, `.timeline__institution`, `.timeline__degree`, `.timeline__score`, `.site-footer`. JS keeps `.date-object`, `.time-object`, `.weather-object` selectors.

- [ ] **Step 1: Write `style.css` base and main-page components**

Include in this order:
1. `:root` tokens, `*, *::before, *::after { box-sizing: border-box }`, zero body margin, `overflow-wrap: anywhere` only inside prose/body copy, `img { max-width: 100%; height: auto; display: block }`.
2. `@import`/`<link>` is handled in HTML; CSS sets `font-family` stacks.
3. Body: `background: var(--paper)`, `color: var(--ink)`, Inter, `font-size: clamp(1.0625rem, 1rem + 0.2vw, 1.125rem)`, `line-height: 1.65`.
4. `.container { width: 100%; max-width: var(--max-width); margin-inline: auto; padding-inline: clamp(1.25rem, 5vw, 2.5rem) }`.
5. Headings: Fraunces, `line-height: 1.05`, `text-wrap: balance`; `.hero__title { font-size: clamp(2.6rem, 8vw, 5.25rem) }`; section titles `clamp(1.6rem, 3vw, 2.25rem)`.
6. Links: ink, accent on hover, underline offset 0.2em; `:focus-visible { outline: 2px solid var(--accent); outline-offset: 3px }`.
7. `.skip-link` positioned off-screen until focused, then top-left on paper.
8. `.site-header` sticky, paper background, bottom `1px solid var(--line)`; `.nav` flex, `flex-wrap: wrap`, `gap: 0.5rem 1.5rem`, `align-items: center`, padded to 44px tap targets; `.nav__brand` serif bold, no underline; `.nav__links` flex wrap with `gap`; `.nav__link[aria-current="page"]` accent + underline.
9. `.meta-strip` bottom hairline; `.meta` flex wrap, small uppercase letter-spaced muted text; items separated by a middot via `.meta__item + .meta__item::before`.
10. `.hero` grid: single column by default, `@media (min-width: 900px) { grid-template-columns: minmax(0, 1fr) auto; align-items: start; gap: 3rem }`. `.hero__aside` order after content on mobile. Portrait square crop `width: clamp(9rem, 30vw, 13rem); aspect-ratio: 1; object-fit: cover; border: 1px solid var(--ink); padding: 0.5rem; background: var(--surface)`. Caption small muted.
11. `.hero__lead` larger serif or 1.25rem; `.hero__body` `max-width: var(--reading-width)`. `.socials` inline flex wrap with gap.
12. `.section` top margin `clamp(3rem, 8vw, 6rem)`. `.timeline` list reset. `.timeline__item` grid with an accent dot column and content; `border-top: 1px solid var(--line)`; last item bottom border. Institution serif 1.15rem; degree muted; score small uppercase accent.
13. `.site-footer` border-top, muted small, flex wrap between copyright and socials.
14. Motion: named transitions only (`color`, `background-color`, `border-color`, `transform`, `text-decoration-color`), 150ms ease. Card/hover lift gated behind `@media (hover: hover) and (pointer: fine)`. Add `@media (prefers-reduced-motion: reduce) { *, *::before, *::after { transition-duration: 0.01ms !important; animation-duration: 0.01ms !important; scroll-behavior: auto !important } }`.
15. Mobile fallbacks under 600px: reduce header gap, stack meta cleanly, timeline dot column fixed, no fixed widths.

- [ ] **Step 2: Rewrite `index.html`**

Structure exactly:
- `<head>`: charset, viewport with `viewport-fit=cover`, title `Yugant Shewale — Computer Science`, description meta, preconnect to Google Fonts, Fraunces + Inter link, `style.css`, `script.js` with `defer`.
- `<body>`: skip link to `#main`.
- `.site-header` > `.nav.container` with `.nav__brand` home, `.nav__links` containing Education (`#education`), Writing (`./blogs/`), GitHub (external, `rel="noopener"`).
- `.meta-strip` > `.meta.container` with `.date-object`, `.time-object`, `.weather-object` (initial text `Weather —`).
- `<main id="main" class="container">` containing:
  - `.hero`: `.hero__content` (eyebrow "Computer Science · Pune, India", `h1` "Yugant Shewale", lead, body paragraphs, socials) and `.hero__aside` (`figure.portrait` with `img` + caption "Pune, India").
  - `#education.section`: `h2` + `ol.timeline` in reverse chronological order (MCA pursuing, B.Sc. Computer Science CGPA 8.5, 12th 80.33%). Each item has institution, degree, score. No invented years.
- `.site-footer`: © 2026, socials, "Pune, India".
- Copy tidy: fix duplicated "Mathematics", split the intro into a lead paragraph and one body paragraph, keep the voice.

- [ ] **Step 3: Harden `script.js`**

- Select `.date-object`, `.time-object`, `.weather-object` once.
- `updateDateTime()` returns early if date/time elements are absent; writes `Date : …` and `Time : …` only when present.
- Start the interval only when both elements exist.
- `setWeather(text)` writes only if the weather element exists.
- If `navigator.geolocation` is missing: `setWeather("Weather unavailable")`.
- On permission/position error: `setWeather("Weather unavailable")`.
- On a failed or non-OK fetch: `setWeather("Weather unavailable")`.
- Keep the Open-Meteo request and `Temperature: X°C` success text.

- [ ] **Step 4: Verify the main page**

Run from repo root:
```bash
python3 -m http.server 8080
```
In another shell:
```bash
for w in 320 375 768 1024 1440; do
  npx playwright screenshot --channel chrome --viewport-size "$w,900" --full-page --wait-for-timeout 1500 http://localhost:8080/ "/tmp/opencode/home-$w.png"
  identify -format "$w -> %w x %h\n" "/tmp/opencode/home-$w.png"
done
```
Expected: every file reports width equal to `$w` (no horizontal overflow). Open the 320 and 1440 screenshots and confirm: nav wraps, hero stacks, portrait is modest, timeline is readable, no clipped text.

- [ ] **Step 5: Commit**

```bash
git add style.css index.html script.js
git commit -m "feat: restyle main portfolio page with responsive ink-and-paper design"
```

---

### Task 2: Blog index restyle and list rendering

**Files:**
- Modify: `style.css` (add blog-list/page components)
- Rewrite: `blogs/index.html`
- Rewrite: `blogs/blogs.js`
- Keep: `blogs/blog-contents.json`
- Delete: `blogs/blogs_style.css` (empty, unreferenced)

**Interfaces:**
- Consumes: Task 1 tokens and shared header/nav/footer classes.
- Produces: classes `.page`, `.page-header`, `.page-header__eyebrow`, `.page-header__title`, `.page-header__lead`, `.blog-list`, `.blog-row`, `.blog-row__main`, `.blog-row__title`, `.blog-row__meta`, `.blog-row__excerpt`, `.blog-row__arrow`, `.notice`. `blogs.js` exports nothing; it renders into `.blogs-cards`.

- [ ] **Step 1: Add page/blog-list styles to `style.css`**

- `.page { padding-block: clamp(2rem, 6vw, 4rem) }`.
- `.page-header__title` serif `clamp(2rem, 5vw, 3.25rem)`; lead muted at `--reading-width`.
- `.blog-list` list reset, border-top hairline; `.blog-row` grid `1fr auto`, padding-block 1.25rem, border-bottom hairline, color ink, no underline; title serif 1.2–1.4rem; meta/excerpt muted; arrow accent transforms `translateX(3px)` on hover under fine-pointer gating.
- `.notice` bordered surface card for empty/error states.

- [ ] **Step 2: Rewrite `blogs/index.html`**

Shared header (brand links `../index.html`; Writing `aria-current="page"`; Education `../index.html#education`; GitHub external). Skip link to `#main`. Main `.container.page` with `.page-header` ("Writing", `h1` "Notes & writing", lead "Essays, notes, and things I'm figuring out.") and `<div class="blog-list blogs-cards" aria-live="polite"></div>`. Shared footer. Link `../style.css` and `./blogs.js` with `defer`. Remove the invalid `<div>` inside `<p>`.

- [ ] **Step 3: Rewrite `blogs/blogs.js`**

- Delete the unused translator/tokenizer/generator code.
- `normalizeEntry(entry)` returns `{ file, title, date, excerpt }`:
  - string: title = filename without `.txt`.
  - object: require `file`; title falls back to filename without `.txt`; date/excerpt optional.
- `loadBlogs()` fetches `./blog-contents.json`, normalizes, and builds an `<a class="blog-row">` per entry with `href="./detailed-blog.html?blog=" + encodeURIComponent(file)`.
- Render `.blog-row__main` (title + optional excerpt), `.blog-row__meta` (date when present), `.blog-row__arrow` (→).
- Empty array: show `.notice` "No posts yet."
- Fetch/parse failure: show `.notice` with the error message.
- Keep it safe against missing `.blogs-cards`.

- [ ] **Step 4: Verify the blog index**

With the server running:
```bash
npx playwright screenshot --channel chrome --viewport-size "375,900" --full-page --wait-for-timeout 1500 http://localhost:8080/blogs/ /tmp/opencode/blogs-375.png
npx playwright screenshot --channel chrome --viewport-size "1280,900" --full-page --wait-for-timeout 1500 http://localhost:8080/blogs/ /tmp/opencode/blogs-1280.png
identify -format "%w x %h\n" /tmp/opencode/blogs-375.png /tmp/opencode/blogs-1280.png
curl -s http://localhost:8080/blogs/blog-contents.json | head -c 200
```
Expected: widths 375 and 1280; the test post row is visible; no styled-with-nothing page; JSON is unchanged.

- [ ] **Step 5: Commit**

```bash
git add style.css blogs/index.html blogs/blogs.js blogs/blogs_style.css
git commit -m "feat: restyle blog index and support richer post metadata"
```

---

### Task 3: Detailed blog article restyle

**Files:**
- Modify: `style.css` (article/prose components)
- Rewrite: `blogs/detailed-blog.html`
- Modify: `blogs/detailed-blog.js`
- Delete reference to missing `blogs/blog_style.css`

**Interfaces:**
- Consumes: Task 1 tokens/header/footer; Task 2 `.page`/`.page-header` conventions.
- Produces: `.article-page`, `.back-link`, `.article`, `.article__body`, `.prose` styles. `detailed-blog.js` keeps `tokenization`, `generator`, and `init` names.

- [ ] **Step 1: Add article styles to `style.css`**

- `.back-link` small muted with accent on hover, inline-block with 44px tap height.
- `.article` max-width `--reading-width`, margin-inline auto.
- `.prose h1` serif `clamp(2rem, 5vw, 3rem)`, margin-top 0; `.prose p` margin-block 0 1.35em, line-height 1.75; `.prose p + h1` top margin 2.5rem; `.prose` `overflow-wrap: anywhere` for long tokens.
- Loading/error text uses `.notice` styling.

- [ ] **Step 2: Rewrite `blogs/detailed-blog.html`**

Shared header (Writing `aria-current="page"`), skip link, `main.container.page` containing `.back-link` ("← All writing", `./index.html`), `<article class="article">` with `<div class="article__body prose blog-content"><p>Loading…</p></div>`. Shared footer. Link `../style.css`, `./detailed-blog.js` with `defer`, title `Writing | Yugant Shewale`.

- [ ] **Step 3: Modify `blogs/detailed-blog.js`**

- Keep `tokenization` and `generator` behaviour.
- Guard `.blog-content`: if missing, return.
- Set `aria-busy="true"` while loading; `false` after success/failure.
- After rendering, set `document.title` from the first generated `h1` if present (`"<heading> | Yugant Shewale"`).
- Keep filename validation (`/` or `\` rejected) and visible `.notice` text on invalid input and fetch failure.
- Remove the debug `console.log` calls.

- [ ] **Step 4: Verify an article**

```bash
npx playwright screenshot --channel chrome --viewport-size "375,900" --full-page --wait-for-timeout 1500 "http://localhost:8080/blogs/detailed-blog.html?blog=blog_test.txt" /tmp/opencode/article-375.png
npx playwright screenshot --channel chrome --viewport-size "1280,900" --full-page --wait-for-timeout 1500 "http://localhost:8080/blogs/detailed-blog.html?blog=blog_test.txt" /tmp/opencode/article-1280.png
identify -format "%w x %h\n" /tmp/opencode/article-375.png /tmp/opencode/article-1280.png
curl -s "http://localhost:8080/blogs/detailed-blog.html?blog=../blog-contents.json" | grep -c "Invalid blog filename"
```
Expected: widths 375/1280; screenshots show "This is heading" and "This is body"; the curl grep prints `0` because validation is client-side (confirm visually that an invalid `?blog=` shows the error).

- [ ] **Step 5: Commit**

```bash
git add style.css blogs/detailed-blog.html blogs/detailed-blog.js
git commit -m "feat: restyle blog article reading view"
```

---

### Task 4: Full responsive and accessibility verification

**Files:**
- Modify any file needed for fixes found below.

**Interfaces:**
- Consumes: completed Tasks 1–3.
- Produces: a verified site; no new interfaces.

- [ ] **Step 1: Check every page at five widths**

Start the server if needed. Capture home, blog index, and article at 320, 375, 768, 1024, 1440. Verify each `identify` width equals the viewport width and inspect the 320/375 screenshots for clipping, overlap, or tiny tap targets.

- [ ] **Step 2: Check links and console**

```bash
for p in / /blogs/ "/blogs/detailed-blog.html?blog=blog_test.txt"; do
  printf '%s -> ' "$p"; curl -s -o /dev/null -w '%{http_code}\n' "http://localhost:8080$p"
done
```
Expected: `200` for all three. Browse with the browser console open; no uncaught JS errors. Confirm the weather slot shows either a temperature or "Weather unavailable".

- [ ] **Step 3: Check keyboard and reduced motion**

Tab from the top of each page: skip link appears first, nav links receive a visible accent ring, the skip link jumps to `#main`. Emulate reduced motion in DevTools and confirm no moving transitions.

- [ ] **Step 4: Check long-content resilience**

Temporarily (without committing) add a long email/URL and a long unbroken word to the intro in DevTools; confirm they wrap at 320px and do not create horizontal scroll. Remove the temporary change.

- [ ] **Step 5: Commit any fixes**

```bash
git add -A
git commit -m "fix: polish responsive and accessibility issues from verification"
```
Skip this commit if verification found nothing to change.

---

## Self-Review

- **Spec coverage:** tokens/fonts (Task 1), main page restructure + copy tidy + dead Projects link removed (Task 1), blog index/shared stylesheet/broken CSS removal/JSON compatibility (Task 2), article layout + title + error states (Task 3), all responsive/accessibility/motion requirements (Tasks 1–4).
- **Step scan:** each step names exact files, classes, selectors, and commands; no TBDs.
- **Type consistency:** class names and JS selectors are defined once in Task 1 and reused verbatim in Tasks 2–3.
- **Review focus:** long-token wrapping (Task 4 Step 4), geolocation/fetch fallback (Task 1 Step 3), string+object blog entries (Task 2 Step 3), invalid/failed article (Task 3 Step 3), keyboard/skip link (Tasks 1 and 4), reduced motion (Tasks 1 and 4).
- **Proportion:** this plan is shorter than the spec and leaves exact CSS bodies to the implementation where the tokens and class contracts already determine them.
