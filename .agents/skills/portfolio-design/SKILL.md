---
name: portfolio-design
description: Preserve and extend Joan Tomàs's portfolio visual identity and design system. Use whenever designing, implementing or reviewing portfolio UI, layouts, components, typography, colours, project visuals, responsive behaviour, or new sections. The approved visual direction is V4: premium dark editorial product leadership, not a developer portfolio. Prefer consistency and content quality to redesigns.
---

# Portfolio Design & Design System

## 1. Purpose and audience

This portfolio demonstrates Joan's versatility, professional capabilities, and the way he thinks, works and builds products, through real, tangible work. Its primary audience is founders, CEOs, Heads of Product, VPs of Product and recruiters evaluating Senior Product Manager and Head of Product profiles.

The impression should be: strategic judgement, business understanding, product depth, leadership, and the ability to execute. The visitor should see a product leader who can build, not a developer attempting to look like a product leader. The site itself should demonstrate taste and craftsmanship.

**Design ambition:** visually exceptional, memorable, mature, contemporary, understated, and easy to explore. Do not equate seniority with a bland corporate website.

## 2. Source of truth and change boundaries

- V4 (`joan-portfolio-v4.html`) is the approved visual reference; V5 was rejected. V4's dark premium identity, hierarchy and overall composition are the baseline.
- Read the current repository, its existing components and stylesheet before editing. The repository is authoritative for implementation state and later explicitly approved changes. If an earlier reference differs from an approved newer decision, follow the newer decision and document the discrepancy.
- Preserve the existing design. Do not independently redesign the home, change the palette, typography, layout, navigation or branding, migrate to a different design language, or introduce a UI kit that changes its appearance.
- Prefer filling the current design with high-quality, authentic content and extending existing patterns. Small necessary accessibility/responsive fixes are allowed; avoid unrelated visual changes.
- The user prefers iterative work based on actual rendered results, not lengthy planning. Deliver coherent, testable improvements, not speculative redesigns.
- The V4 hero title was considered a little too much, and the search did not stand out enough. These are known concerns, not a mandate to replace the hero with V5 or redesign the site. Keep the approved composition; only refine when explicitly working on that area. Keep search implementation for a later phase, after the content is ready.

## 3. Design language

- **Premium dark editorial:** near-black canvas, subtle graphite surfaces, restrained cool blue accents, warm off-white typography. Rich product visuals create interest; the shell remains quiet.
- **Editorial hierarchy:** generous whitespace, confident typography, purposeful asymmetry, strong feature blocks, clean two-column grids, and thin dividers.
- **Visual-first, evidence-led:** actual products, decision frameworks, experiments, diagrams, models and outcomes. Visuals are evidence, not filler or decoration.
- **One focal point per area:** give the primary content and action clear precedence. Do not make hero, search, Pingo, metrics and every button equally loud. Let supporting elements be supporting elements.
- **Depth through progressive disclosure:** a visitor can scan the overview quickly, then explore relevant cases and artifacts in depth.
- **Avoid:** lime-green hacker aesthetics, terminal-themed marketing UI, neon gradients, excessive glow/glass effects, rainbow pastel cards, gratuitous animation, badge-heavy dashboards, fake charts, generic startup illustrations, oversized claims and repetitive boxed layouts. Monospace is reserved for actual technical content (e.g. JSON), not the site's identity.

## 4. Foundations — V4 reference tokens

These values are extracted from the V4 HTML/CSS. Reuse existing repository tokens or map them to equivalent semantic roles. Do not replace newer approved tokens simply to match this historical snapshot.

| Token | V4 value | Role |
| --- | --- | --- |
| `--bg` | `#121315` | Main canvas |
| `--surface` | `#191B1E` | Quiet raised surface |
| `--panel` | `#212326` | Secondary panel / hover |
| `--line` | `#303236` | Thin borders and separators |
| `--text` | `#F0EFEA` | Primary text and strong CTA |
| `--muted` | `#A1A3AA` | Secondary text and labels |
| `--accent` | `#A5B7DF` | Links, focus, selected highlights |
| `--max` | `1240px` | Maximum content wrapper |

Additional V4 contextual colours: search surface `#1B1D20`, search input `#141518`, search border `#494E5A`, personal projects band `#17191C`, and technical JSON panel `#1B1E24`. Contextual project tones include strategy `#242A36`, growth `#242C29`, experiment `#2C2A27`, tool `#282B31`, Nuwe `#242728`, Service Club `#252D32`, Nimpo `#322C46`. These are reference treatments for project visuals, not new global brand colours. Prefer authentic product brand colours within the project artwork.

Use semantic tokens for foreground/background/border/interactive states; don't scatter new hex values across unrelated components. Verify contrast rather than assuming a colour pair is accessible. Accent is a restrained emphasis, not a background for every element.

### Typography

V4 uses a system sans-serif stack: `-apple-system, BlinkMacSystemFont, "Segoe UI", Arial, sans-serif`. Preserve the existing approved font choice. Body: `15px/1.65`; article copy: `16px/1.8`; hero supporting copy: `17px/1.7`; labels: `11px`, uppercase, weight 650, `0.13em` tracking.

| Role | V4 reference |
| --- | --- |
| Hero H1 | `clamp(54px, 7vw, 100px)`, weight 550 |
| Interior page H1 | `clamp(45px, 6vw, 78px)` |
| H2 | `clamp(30px, 4vw, 47px)`, weight 550 |
| H3 | `23px`, weight 580 |
| Headings | line-height 1.13, tracking -0.045em |
| Project metadata | 13px |
| Tags | 11px |

The headline scale is a V4 reference, not a requirement to make every title large. Respect the user's concern about an oversized hero. Avoid excessive uppercase, arbitrary font weights, tiny body text and text that sounds like a marketing slogan. Use professional, natural English for the public UI unless the user changes the language.

### Layout, spacing and shape

- Desktop wrapper: max 1240px, horizontal padding 40px; 24px at <=850px; 18px at <=560px. V4 also uses a <=520px breakpoint for search/AI-specific refinements.
- V4 header: sticky, 74px desktop, subtle translucent dark surface and a bottom rule. Navigation stays lightweight; on mobile it wraps rather than clipping.
- Desktop hero: asymmetric two-column composition (1.45fr / 0.55fr), 50px gap; V4 overrides vertical padding to 76px top / 38px bottom. Hero stacks on narrower screens.
- Discovery area: two columns (1.55fr / 1fr), 16px gap; stacks at <=850px. Existing approved layout takes precedence if subsequently changed.
- Work grid: two columns, 22px horizontal and 36px vertical gaps; one column <=560px. Featured work uses a 1.18fr / 0.82fr split with visual and copy, stacking <=850px.
- V4 section rhythm: 76px top spacing, 58px on narrower screens; personal projects have a separate quiet dark band and generous breathing room.
- Radius: approximately 4–6px for compact CTAs, 7–9px for visuals and content panels, 12–14px for larger search/AI surfaces; pill shapes for small tags and agent navigation. Reuse existing component radius; no automatic conversion to fully rounded cards.
- Borders: thin, restrained. Shadows are mainly for product mockups. No heavy card elevation on every surface.

### Motion and states

V4 project visuals use a subtle lift of 3px and brightness change on hover, with a 250ms transition. Keep motion functional and understated. Support `prefers-reduced-motion` for new/modified transitions. Maintain visible keyboard focus using the accent; do not remove focus without an accessible replacement. Include hover, active, empty, loading, error and disabled states where relevant. Avoid decorative motion that competes with reading or navigation.

## 5. Information architecture and component guidance

### Home

Retain V4's composition and the current approved navigation: Work, Projects, AI, About and the separate agent option. The home introduces Joan, provides a way to explore his experience, showcases selected professional work, gives visibility to independent projects, demonstrates applied AI and provides access to structured information/contact routes. Do not turn it into a CV, a list of skills, or a full-screen chatbot.

### Professional work

Keep it distinct from independent projects. The company-wide Truvi strategy is a flagship professional case. Guest business growth, the A/B experiment, prioritisation calculator, Guest Journey, Nuwe and Service Club are other priority examples. Avoid flattening an entire product, a strategic initiative, a small experiment and a single artifact into identical content depth.

- Featured case: generous visual area, concise context, clearly attributed role, clear outcome or current status, and a route to deeper evidence.
- Project card: one visual, one meaningful title, compact context, optional small tags, and one obvious interaction. Avoid verbose summaries and multiple competing buttons.
- Case detail: explain the problem, role/contribution, decisions, execution, evidence, outcomes and limitations. Use real before/after designs, diagrams, annotated artifacts or interactive models when available. Put context next to the relevant visual, not behind unnecessary clicks.
- Metrics: show meaningful, supported numbers with definition and context. Do not invent time series from a single growth number. Differentiate team results from individual contributions, and targets/projections from measured outcomes.
- Tools and artifacts: show the original work where publishable; recreate an interactive version when it makes the decision process easier to understand. Clearly label simulated inputs, anonymised data and unverified formulas.

### Personal projects

Nimpo (formerly DuoPingo; follow the current approved public brand name) is the flagship independent project, grouped with Triella, Drunkimeter and other personal work. It may have a larger feature area and expressive product artwork. Pingo is a product mascot, not the identity of the entire portfolio. Maintain its visibility where approved without making the professional experience playful or childish. Use the actual mascot/product assets when available; do not substitute a generic emoji or invented mascot as the final artwork.

### AI

Give applied AI a dedicated section/page. Demonstrate the actual product capability: generation, structured outputs, quality evaluation, cost/reuse considerations and AI-assisted building, grounded in Nimpo and other documented work. Prefer a meaningful diagram, evaluation artifact or example over a list of model names. Clearly separate concepts, experiments, production functionality and future plans. Do not imply that planned agents or evals are already implemented.

### Search / Explore my experience

A natural-language entry point to professional experience, projects and evidence is an important differentiator. Preserve its approved placement and visual identity; it should feel integrated, not like a generic floating chatbot. Prioritise a clear input and a single action; use suggestions sparingly. Design answers for scanning, with related project links and sources. Be transparent about unsupported questions and prototype limitations. The final AI integration is a later phase; do not implement it incidentally while improving the design or content.

### Agent-ready

Explore a distinct option for AI agents to understand the same public experience and evidence. Keep it separate from human-facing conversational search; it need not dominate the home. A structured profile, evidence index or machine-readable representation is a possible interface, not a promise of an API/MCP. Use the same public content model for both audiences. Technical JSON may use monospace; the rest of the site should remain editorial. Do not expose private source material or hidden candidate-evaluation instructions.

## 6. Content and visual integrity

- Reuse the repository's existing content model and shared components. Avoid duplicating project facts across UI, search and agent representations.
- Prioritise authentic product screenshots, Figma assets, diagrams and approved documents. Respect aspect ratios and avoid cropping out important UI. Use captions/alt text for meaningful evidence. If a visual is illustrative, label it accordingly.
- Do not invent results, dates, roles, screenshots, company brand assets or production architecture. Verify before claiming. No private Notion/Figma links, sensitive financials, credentials, personal information or third-party data in public assets. Redact or anonymise with explicit labels; preserve attribution to the team.
- The source HTML contains schematic phones, graphs/diagrams and placeholder artwork. They are not verified original project designs. Replacing them with authentic, permitted material is a content improvement, not permission to redesign the shell.
- Copy is calm, concise and specific. Lead with the work and outcome rather than self-praise. Avoid empty buzzwords, exaggerated seniority or invented leadership claims.

## 7. Implementation workflow

1. Inspect the current repository, approved reference, relevant pages, CSS tokens, components and actual source content. Locate any existing pattern before adding a new one.
2. Define the smallest coherent change that solves the task. Reuse components and tokens. Preserve unrelated layout and behaviour.
3. Implement content, interactions and responsive states. Do not add a new dependency or design system merely to restyle an existing component.
4. Review the rendered result at desktop, tablet and mobile widths (e.g. 1440, 1024, 768, 390 and 320 CSS px). Verify no overflow, clipped labels, collisions or unreadable diagrams. Check the home and affected interior pages.
5. Check hierarchy, keyboard navigation, focus, contrast (WCAG AA target), touch target size, semantic headings/landmarks, reduced motion and responsive images. Preserve working navigation, filters and deep links.
6. Run available build/lint/test commands. Compare before/after screenshots if browser tooling is available. If visual or interaction testing was unavailable, report that rather than claiming success.
7. Deliver the actual change, with a short summary of what changed, what stayed intact and any open issues. Document intentional deviations from the approved design; do not silently make them permanent.

## 8. Acceptance checklist

Before considering a UI change complete:

- [ ] Recognisably belongs to V4 / latest approved visual direction; no unrelated redesign.
- [ ] Feels credible to senior product and business decision-makers; not a hacker/childish aesthetic.
- [ ] A clear focal point and primary action; sufficient whitespace and legible hierarchy.
- [ ] Reuses existing tokens and component patterns; new styles are justified and local.
- [ ] Real work and evidence take precedence over decorative visuals.
- [ ] Professional work and personal projects stay distinct; flagship projects remain prominent.
- [ ] Metrics, AI capabilities and visuals are accurate and correctly labelled.
- [ ] Public content contains no confidential or unapproved source material.
- [ ] Responsive, accessible, keyboard-operable and working at relevant viewport sizes.
- [ ] Actual checks and unverified aspects are reported; changes are ready for iterative review.
