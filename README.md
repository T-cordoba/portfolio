# Portfolio - Tomás Córdoba Urquijo

A premium personal portfolio built to feel like a **piece of hardware** rather
than a website. The visual language follows a restrained *modern skeuomorphism*
- matte polymer surfaces, real bevels, layered shadows and tactile physical
buttons - over a procedural WebGL water-caustics backdrop.

Built with **Angular 21** (standalone components, signals, zoneless change
detection) and **SCSS** driven entirely by design tokens.

## Getting started

```bash
npm install
npm start          # dev server at http://localhost:4200
npm run build      # production build → dist/app/browser
```

## Design language

- **Materials** - every surface is premium polymer: soft matte body, top
  highlight, bottom bevel, layered ambient + inset shadows. No glass, no blur,
  no flat/neumorphic/material styling.
- **Colour** - mostly monochromatic dark slate/teal palette; the rose accent
  (`#d45488`) is used sparingly (see `src/styles/_tokens.scss`).
- **Typography** - Figtree Variable (sans) + JetBrains Mono, self-hosted via
  Fontsource.
- **Motion** - subtle and physical: 200ms hover, 120ms press, 500ms section
  reveals, 900ms hero entrance. All motion respects `prefers-reduced-motion`.
- **Background** - a procedural caustics field generated in a WebGL fragment
  shader (iterative domain warping), composited with `screen` blending at 12%
  opacity (`--opacity-caustics`). No videos, GIFs or sprites.

## Architecture

```
src/
  app/
    components/
      layout/            navbar · hero · about · tech-stack · projects ·
                         contact · footer · caustics-background
      project-card/      reusable alternating project showcase
    shared/              button · section-title · browser-preview · icons
    directives/          reveal-on-scroll (IntersectionObserver entrance)
    data/                site content, projects, tech stack (configurable)
    models/              typed interfaces
  styles/                design tokens, mixins, reset, layout, animations
  public/images/         project preview mockups (SVG)
```

### Engineering notes

- **Standalone + OnPush everywhere**, signal inputs, zoneless change detection.
- **Design tokens only** - no hardcoded colours, spacing, radii or durations in
  components; everything resolves through CSS custom properties.
- **Reusable primitives** - the physical `Button`, `BrowserPreview`,
  `SectionTitle` and icon components are composed, never duplicated.
- **Brand icons** are generated from `simple-icons` into a static registry
  (`shared/icons/brand-icon-data.generated.ts`) to keep the bundle small; dark
  marks are auto-lightened for contrast on the dark surface.
- **Accessibility** - semantic landmarks, ARIA labels, visible focus rings, a
  skip link, keyboard-operable navigation and AA-contrast text.

## Content

Personal details, projects and the technology stack live in `src/app/data/` and
are the only place you need to edit to update the site's content.

## Conventions

**Comments explain *why*, never *what*.** A comment that restates the identifier
it sits on does not earn its place - rename the code instead.

**Commits** are a single imperative line: `<action>: <what changed, how, and why>`,
where `<action>` is `feat` · `fix` · `refactor` · `style` · `docs` · `chore` ·
`perf` · `test`. All three parts belong in the subject, kept under ~110 chars.
One coherent change per commit, roughly 3-8 files.

```
fix: anchor backdrops to lvh instead of dvh to stop the jump when mobile browser bars retract
```

**Commits carry no co-author, trailer or tooling attribution** - no
`Co-Authored-By`, no "generated with" lines. The commit message is the change and
nothing else.
