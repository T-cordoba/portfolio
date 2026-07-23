# CLAUDE.md

Context for working on this repository.

## What this is

A personal portfolio for Tomás Córdoba Urquijo, built to feel like a **premium
physical object** rather than a website - a restrained *modern skeuomorphism*:
matte polymer surfaces, real bevels, layered shadows, tactile physical buttons,
over a procedural WebGL water-caustics backdrop.

**Explicitly not**: glassmorphism, neumorphism, Material Design, flat design, or
cyberpunk. No huge gradients, floating blobs, glowing circles, oversized shadows,
or decoration without a functional purpose. Accent color is used *sparingly*;
most of the interface stays monochromatic.

## Stack & commands

Angular 21 (standalone, signals, **zoneless**), TypeScript, SCSS. No UI library.

```bash
npm start        # dev server (http://localhost:4200)
npm run build    # production build -> dist/app/browser
```

Dependencies are deliberately minimal: `@fontsource-variable/figtree`,
`@fontsource/jetbrains-mono` (self-hosted fonts, registered in `angular.json`
`styles`), and `simple-icons` (used only at build time, see Icons below).

Figtree is the **variable** cut: one 20 kB file covers the whole 300-900 range,
where four static weights cost 139 kB. Its family name is `Figtree Variable`,
not `Figtree`. Changing `angular.json` needs `ng serve` restarted - the dev
server only reads it at startup, and the page silently falls back to `system-ui`
until then.

## Architecture

```
src/
  app/
    components/
      layout/      navbar · hero · about · tech-stack · projects · contact ·
                   footer · caustics-background
      project-card/
    shared/        button · section-title · browser-preview · icons · toast ·
                   language-switch · locale.service (active language + copy) ·
                   viewport-state.service (shared hero/footer visibility)
    directives/    reveal-on-scroll (IntersectionObserver entrance) ·
                   scroll-fade (+ registry: one rAF loop dims departing sections)
    data/          site-content · projects.data · tech-stack.data ·
                   i18n/ (en · es · site-copy.model - the translation contract)
    models/        typed interfaces
  styles/          _tokens · _mixins · _reset · _layout · _animations
  public/images/projects/   preview mockups (SVG)
```

### Conventions

- **Standalone components + `ChangeDetectionStrategy.OnPush` everywhere.**
- Signal `input()` / `output()`; `viewChild()` for element refs.
- Zoneless: `provideZonelessChangeDetection()` in `app.config.ts`. Signal writes
  from `IntersectionObserver`/`rAF` callbacks correctly schedule CD - no zone.
- Use `afterNextRender()` for DOM measurement and observer setup, with
  `DestroyRef.onDestroy()` for teardown.
- One responsibility per file. Prefer composition over duplication. Keep
  components small; no deep nesting.

### Comments

**The default is no comment.** Write one only if its absence would cause someone
to break the code. Everything else gets deleted on sight.

That leaves four kinds, and nothing else:

1. A constraint that breaks silently - `MUST come after the mixin, which sets
   position: relative`, `declares no transition of its own, or it replaces the
   reveal's`.
2. A value that must stay in sync with somewhere else - the `tablet` breakpoint
   duplicated in TS and SCSS, `EXIT_DURATION` and the exit transition.
3. A unit, coordinate space, or useful range - `CSS px, origin bottom-left`,
   `0.15-0.45, in viewport heights`.
4. A `// --- Section ---` marker, to navigate a long file.

Never write: what the code already says, why an approach was chosen, what was
tried before, how something reads or feels, a doc comment on a self-evident type
or input, or a class doc that re-lists the template. **Design intent and
rationale go in this file, not the source.** The gotchas below are that record.

Keep it to one line. If a comment is needed because the code is unclear, rename
the thing instead. As a rough gauge, comments sit near **2%** of non-blank lines;
if a file is drifting well past that, the extra ones are noise.

### Text

**Never use an em dash (`—`) or an en dash (`–`). Use a plain hyphen (`-`).**

This covers everything written in the repo: UI copy in both languages, comments,
identifiers, documentation and commit messages. A hyphen with spaces around it
(` - `) does the job of an em dash; a hyphen without them does the job of a range
(`2-8`, `3-8 files`).

## Commits

Format - a single line, imperative, in English:

```
<action>: <what changed, how, and why>
```

`<action>` is one of `feat` · `fix` · `refactor` · `style` · `docs` · `chore` ·
`perf` · `test`.

The subject must carry all three parts. Long enough to be understood without
opening the diff, short enough to stay one line (~110 chars). Add a body only
when the *why* genuinely does not fit.

**Never add a co-author, trailer or tooling attribution.** No `Co-Authored-By`,
no "generated with" line, no bot signature - regardless of who or what wrote the
change. The message describes the change and ends there.

```
feat: add sliding navbar indicator measured from offsetLeft so it survives the bar's expansion
fix: anchor backdrops to lvh instead of dvh to stop the jump when mobile browser bars retract
refactor: move hero/footer observation into ViewportStateService so nothing is observed twice
```

Not this - states *what* but never *how* or *why*:

```
feat: add navbar indicator
fix: fix scroll bug
update files
```

**Grouping.** One coherent change per commit: a component with its template and
styles belongs together; unrelated changes do not. Aim for roughly 3-8 files -
split anything sprawling into steps that each stand on their own, and order them
so every commit builds on the last (primitives before the things that use them).

## Design system - the rules

**Never hardcode colors, spacing, radii, font sizes, shadows, or durations.**
Everything resolves through CSS custom properties in `src/styles/_tokens.scss`.
`stylePreprocessorOptions.includePaths` is set to `src/styles`, so component
SCSS does `@use 'mixins' as *;`.

Current palette (dark slate/teal with a **rose accent**):

| Token | Value |
|---|---|
| `--color-background` | `#12191c` |
| `--color-surface` / `-elevated` / `-raised` | `#1c282d` / `#25353c` / `#31515a` |
| `--color-text-primary` / `-secondary` / `-muted` | `#f1efee` / `#c5c0be` / `#8b9498` |
| `--color-accent` / hover / pressed | `#d45488` / `#df6998` / `#bb3f72` |
| `--color-danger` / `--color-success` | `#d95362` / `#64d3b6` |

Scale: strict **8px** spacing (`--space-1..15`), section rhythm `120px`, content
max-width `1400px`, radius `22px` buttons / `32px` cards. Motion: hover `200ms`,
press `120ms`, sections `500ms`, hero entrance `900ms`.

### Key mixins (`_mixins.scss`)

- `polymer-surface($radius)` - raised convex panel (top highlight, bottom bevel,
  layered ambient shadow).
- `polymer-well($radius)` - recessed inset well.
- `specular-sheen` - for a `::before` overlay; fine plastic sheen.
- `below('laptop'|'tablet'|'mobile')` - **desktop-first** max-width queries.
- `content-container`, `focus-visible-ring`, `bare-button`.

> ⚠️ **`polymer-surface` sets `position: relative`.** If an element must be
> `absolute`/`fixed`, declare its `position` *after* the `@include`, or the mixin
> silently overrides it. This caused a real bug: `.tile__label` became a grid
> item, widened the tile track and pushed the icons off-center.

## Non-obvious gotchas (all previously hit and fixed - don't regress)

1. **One `<ng-content>` per component.** `Button` renders `<a>` or `<button>` via
   `@if`. Two `<ng-content>` slots (one per branch) makes Angular project into
   the *last-declared* one - which lives in the inactive branch - so all content
   vanishes. Fixed with a single `<ng-content>` inside an `<ng-template #body>`
   stamped by `ngTemplateOutlet` in both branches.
2. **`.button` must reset native chrome** (`appearance: none; border: 0`).
   Without it, `<button>` variants render the UA's `2px outset` border while
   `<a>` variants don't, so they look different.
3. **Don't animate a CSS custom property.** Custom properties do not transition.
   The button's hover sheen animates the bevel element's own `opacity`
   (`--btn-sheen` is only its resting value).
4. **`entry.isIntersecting` ignores `threshold`** - it is `true` for *any*
   overlap. To act on "mostly visible", compare `entry.intersectionRatio` and
   supply **dense thresholds** (the navbar uses 21 steps) so the callback fires
   near the midpoint. A single threshold leaves large gaps with no callbacks.
5. **`body` uses `overflow-x: clip`, not `hidden`.** `hidden` makes `<body>` a
   scroll container and breaks `position: sticky`/fixed descendants.
6. **The navbar is `fixed`, not `sticky`** - sticky occupies flow space and
   pushed the hero down, breaking its vertical centering.
7. **Nothing full-viewport may use `dvh`** (or plain `inset: 0` / a fixed
   background) - those track the mobile browser bars *live*, so every time the
   URL bar hides or returns the element is resized mid-scroll and the page
   appears to jump. Two different anchors, by role:
   - **Hero: `100svh`** (bars shown, the smallest) - the content box must never
     be taller than what is actually visible.
   - **Backdrops: `100lvh`** (bars hidden, the largest) - the gradient
     (`body::before`), the grain (`body::after`) and the caustics host must
     always cover the viewport. The gradient is a fixed pseudo-element rather
     than `background-attachment: fixed` on `body` precisely so its height can
     be pinned this way. Resizing the caustics host is especially visible: it
     fires the ResizeObserver, which remaps the shader's uv space.

   Both keep `100vh` as the preceding fallback declaration.
8. **Measure intrinsic width with `scrollWidth`, and set children `flex: none`.**
   Measuring an already-constrained/collapsed element feeds back on itself and
   keeps it squeezed. This drives `--nav-compact-width` and
   `--nav-brandmark-width`.
9. **Center absolutely-positioned elements with `inset-inline: 0; margin-inline:
   auto; width: fit-content`** - `left: 50% + translateX(-50%)` drifted off-center
   against the padding box.
10. **`space-between` does not center the middle item** unless the outer items
    are equal width. The footer uses a `1fr auto 1fr` grid instead.
11. Prefer non-required `viewChild()` + guards over `viewChild.required()` in
    async callbacks (`fonts.ready`, `resize`) - a destroyed view throws `NG0951`.
12. **A `box-shadow` list only interpolates when both states declare the same
    number of layers, in the same order and of the same type.** Mismatched lists
    snap with *no* animation - this is why the button's hover had no transition
    despite one being declared. Every state of `.button` and of the
    `physical-press` mixin now declares an identical layer stack, padding with
    `0 0 0 rgba(0,0,0,0)` where a layer is not wanted. Gradients can't be
    transitioned either, so hover brightening rides on `filter` instead.
13. **Scoped selectors cannot style projected content.** `<app-brand-icon>`
    written by the *caller* carries the caller's `_ngcontent` attribute, so
    `.button__content app-brand-icon { font-size: 1.2em }` never matched and the
    icons silently rendered at 1em. Custom properties *do* inherit through
    projection: the icon components read `--icon-size` / `--icon-optical-shift`,
    and hosts set them.
14. **Icons beside a label need an optical lift** (`--icon-optical-shift`).
    Centring on the line box leaves them a measurable fraction *below* the
    cap-height band the text reads on - always downwards.
15. **`justify-self` also aligns absolutely positioned boxes.** The mobile
    dropdown inherited `justify-self: end` from the desktop grid layout, so
    despite `left: 0; right: 0` it shrink-wrapped its links and hugged the right
    edge. Reset it (`stretch`) when an element is repositioned responsively.
16. Two components must never observe the same thing twice. Hero/footer
    visibility lives in `ViewportStateService`; the navbar's compact state and
    the edge fades both read those signals.
17. **A component's `transition` shorthand silently replaces the one
    `appRevealOnScroll` sets.** `transition` is a single property: a
    component-scoped rule wins over the global `.reveal` on specificity
    (Angular's `[_ngcontent]` attribute adds to it) and takes the
    `transition-delay` with it - so the entrance runs at the *hover* duration
    with no stagger at all. The tech tiles hid this for a long time: they looked
    like they animated, just far too fast. Entrance and interaction must not
    share an element when both animate `transform` - the tile carries `.reveal`
    and declares no transition, and `.tile__surface` owns the hover.

## Navbar: compact ↔ expanded

Two shapes with a real **expansion** animation (not a fade):

- **Compact** (hero ≥50% visible): content-hugging centered pill, no brandmark.
- **Expanded**: full-width bar; brandmark = badge + name (emphasised) + role
  (subtitle beneath), links on the right.

The bar is a 3-track grid `[brandmark] [spacer] [links]`. Expansion interpolates
`grid-template-columns` (spacer `0fr → 1fr`, brandmark `0px → var(--nav-brandmark-width)`)
plus `max-width`. Track values must stay **interpolable** - px↔px and fr↔fr; an
`auto` track that changes will not animate.

The bar's `max-width` is `--nav-max-width` - the content container *minus* its
gutters - so it lines up with the projects beneath it rather than overhanging.

Below the `tablet` breakpoint the whole compact/expand behaviour is dropped in
favour of the hamburger + dropdown panel.

**Active link.** A single `.menu__indicator` slides between links: its
`transform`/`width`/`height` are measured from the active anchor's
`offsetLeft/Top/Width/Height` (already in the list's coordinate space, unaffected
by the bar's in-flight expansion) and re-placed by an `effect()` on
`activeSection` plus a `layoutVersion` bumped on resize/font settle. It is
revealed only once measured (`is-ready`), so it never slides in from the origin.
Its accent rim breathes via a `box-shadow` keyframe. Stacked on mobile there is
nowhere to travel, so the active link carries the well itself.

## Caustics background

`components/layout/caustics-background/` - a WebGL fragment shader (iterative
domain-warped caustics). No video, GIF, or sprites.

- **All tunables live in `CAUSTICS_CONFIG`** (`caustics-renderer.ts`): `speed`,
  `scale`, `iterations`, `intensity`, `contrast`, `sharpness`, `tintLow/High`,
  `mouseGlow`. They are fed to the shader as uniforms; `iterations` is injected
  as a `#define`.
- The pointer light **multiplies the veins**, never the background - dim water
  stays dim, so it reads as light catching the ripples, not a glowing blob. The
  cursor is converted into the shader's aspect-corrected uv space (normalised by
  *height* on both axes, origin bottom-left) and eased towards each frame.
  Mouse-only (`pointer: fine`).
- Overall visibility is separate: the `--opacity-caustics` token.
- `precision highp float` is required - mobile GPUs default to `mediump` and the
  gradients render blocky.
- Renders at 0.5× device pixels, throttled to ~30fps, paused when the tab is
  hidden, and reduced to a single static frame under `prefers-reduced-motion`.

## Motion beyond entrances

- **Hero tagline** cycles `TAGLINES` with a timeout chain (type → hold → erase →
  next). The longest phrase is rendered invisibly *in flow* to reserve the box
  and the live text is overlaid on it, so typing never reflows the copy. The
  caret blinks only while idle. Reduced motion shows the first phrase, static.
- **Hero centring is literal**: one centred column, so the CV button, the copy
  and the social buttons read as a single block on the viewport's centre line.
  (A `1fr auto 1fr` grid that centred the *copy* alone was tried and reverted -
  it also forced the two outer rows to match, which inflated the hero past the
  viewport on small phones.)
- **Section anchors rest on the heading, not the box.** `.section` subtracts its
  own top rhythm from `scroll-margin-top`, so a nav click leaves the heading
  `--nav-clearance` from the top instead of a rhythm's worth lower. Both values
  come from `--section-pad-top`, which is what the media queries change.
- **Sections fade as they leave.** `appScrollFade` on each `<section>`, driven by
  `ScrollFadeRegistry`: one rAF-throttled scroll listener for all of them,
  writing `opacity`/`transform` straight to the element (no change detection).
  `IntersectionObserver` cannot express this - a section taller than the viewport
  never leaves ratio 1. It bottoms out at 0.15, never 0.
- **Edge fades** leave *before* the page bottoms out: the top one on the same
  boundary that expands the navbar, the bottom one when the footer appears.

## Toasts

`shared/toast/` - `ToastService` (signal queue) + `ToastHost` (mounted once in
the app shell, bottom-right, `aria-live` region). Tap anywhere to dismiss, plus a
real close button; 2500ms; a progress bar counts the lifetime down.

Duplicates never stack: re-showing a live message restarts its timer and bumps a
`cycle` counter. The bar's animation alternates between two *identical* keyframe
names (`toast-progress` / `-alt`) because CSS cannot replay a running animation
in place.

## Icons

`shared/icons/` has two components: `BrandIcon` (filled brand glyphs, 24px
viewBox) and `UiIcon` (Lucide-style stroked, `currentColor`).

- Size and vertical trim come from the inherited `--icon-size` /
  `--icon-optical-shift` custom properties (see gotchas 13-14), not from
  selectors in the host component.

- `brand-icon-data.generated.ts` is **generated** from `simple-icons` to keep the
  package out of the bundle. `brand-icon-data.custom.ts` holds glyphs
  simple-icons omits for trademark reasons (`css3`, `vscode`, `linkedin`).
- **Adding a technology requires adding its icon key to the generated file** -
  otherwise the tile renders empty and silently. Regenerate with:

```bash
node -e "
const s=require('simple-icons');
const map={ typescript:'siTypescript', /* ...key: 'siName' */ };
let out='export interface BrandIconDefinition { readonly title: string; readonly hex: string; readonly path: string; }\n\nexport const BRAND_ICON_DATA: Record<string, BrandIconDefinition> = {\n';
for(const [k,v] of Object.entries(map)) out += '  '+k+': { title: '+JSON.stringify(s[v].title)+', hex: '+JSON.stringify('#'+s[v].hex)+', path: '+JSON.stringify(s[v].path)+' },\n';
require('fs').writeFileSync('src/app/shared/icons/brand-icon-data.generated.ts', out+'};\n');
"
```

- `BrandIcon` auto-lightens near-black marks (Vercel, Next.js, Cursor, Angular)
  to `--color-text-primary` via a luminance check, so they stay visible.

## Internationalisation

English and Spanish, resolved at **runtime** through signals - not
`@angular/localize`, which builds one bundle per locale and cannot switch
without a reload (that would restart the hero entrance and drop the shader).

- `LocaleService` (`shared/`) holds the `locale` signal and exposes
  `copy = computed(() => SITE_COPY[locale()])`. Components read `copy()`, so a
  switch re-renders only the bindings that touch it.
- **Detection order**: stored choice → `navigator.languages` matched on the
  primary subtag (`es-CO` → `es`) → `en`. The choice is persisted to
  `localStorage`; every access is wrapped, since it throws outright in Safari
  private mode.
- An `effect` mirrors the locale onto `<html lang>`, `document.title` and the
  meta description - the document is translated content too.
- **The type is the contract.** Every locale file is annotated `: SiteCopy`, so
  a key added to `site-copy.model.ts` - or a new `SectionId` / `ProjectId` /
  `TechGroupId` - fails to compile until *both* languages supply it. Missing
  translations cannot ship silently.
- Interpolated strings are **functions**, not templates with placeholders
  (`profileAria: (network) => …`), so each language controls its own word order.
- **Split invariant from translatable.** URLs, icon keys, image paths, tags and
  product names live in `data/*.data.ts` keyed by `id`; only prose lives in
  `data/i18n/`. Nothing is duplicated per language. `projects.ts` joins the two
  halves in a `computed`.
- The switch shows **only over the hero**, on the same `heroMostlyVisible`
  boundary that collapses the navbar: top-right on desktop, centred between the
  two floating controls on mobile. It carries `inert` when hidden, so it leaves
  the tab order rather than just fading.
- Translated labels are a different width, so a locale change is a **layout
  change**: the navbar re-runs its width measurement a frame later (the effect
  fires before the new labels are in the DOM).

## Editing content

All copy and data live in `src/app/data/` - the only files to touch for content:

- `i18n/en.ts` · `i18n/es.ts` - **all prose**: role, taglines, bio, section
  titles, button labels, toasts and every ARIA string. Edit both, or the build
  fails (see Internationalisation above).
- `site-content.ts` - locale-independent identity: `PERSONAL` (name, email,
  username), `RESUME`, `SOCIAL_LINKS`, `NAVIGATION_ITEMS` (section order).
  - `RESUME.url` is empty on purpose: until a CV is published the hero button
    explains itself in a toast. Filling the URL in is the whole change needed.
- `projects.data.ts` - links, tags and assets per project (alternate layout
  automatically); the title and description live in `i18n`, keyed by `id`. A
  project with a `liveDemo` turns its browser-mockup address bar into a link.
- `tech-stack.data.ts` - grouped technologies (see Icons above); group titles
  live in `i18n`, keyed by `id`.

## Accessibility & performance targets

Semantic landmarks, ARIA labels, keyboard navigation, visible focus rings, skip
link, AA contrast, and **every** animation gated on `prefers-reduced-motion`.

Targets: Lighthouse Performance ≥95, Accessibility/Best Practices/SEO = 100.
Keep the bundle lean (currently ~75 kB transferred), avoid layout shift (images
carry explicit `width`/`height`), and keep animations on GPU-friendly properties
(`opacity`, `transform`).
