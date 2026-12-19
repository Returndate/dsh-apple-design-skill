---
name: apple-design
description: Apply Apple's current design language (Human Interface Guidelines + Liquid Glass, late 2026) to any UI work — app interfaces in the iOS/iPadOS/macOS style, and marketing/landing pages in the Apple.com style (huge headlines, alternating light/dark sections, scroll-driven product reveals). Use this skill whenever the user asks for "Apple style", "Apple-like", "HIG", "iOS style", "macOS style", "Liquid Glass", "iOS 26 style", "Cupertino", a "clean premium minimal" landing page, or a product page that feels like an iPhone/Mac launch page — even if they don't say "Apple" explicitly but describe frosted glass, floating tab bars, pill buttons, giant centered headlines, or scroll-scrubbed product animations. Also use when reviewing/critiquing a design for Apple-platform fit. Works for HTML/CSS/JS prototypes, React + Tailwind, and Figma design guidance. Also includes Apple color logic, Apple.com marketing page design, spring/continuity web motion, Apple Store globalnav flyout observations and motion, official component/accessibility notes (buttons, menus, sheets, disclosure, segmented controls, tab bars, Apple Design Resources), interaction affordance, typography weight/optical-size rules, sheet/bag QA, pre-iOS 26 (iOS 18 and earlier) conventions, SF Pro tracking values, and official Apple motion/typography notes.
---

# Apple Design (HIG + Liquid Glass edition)

This skill makes output actually *feel* Apple — not "generic minimal with more whitespace". The difference lives in specific numbers (type scales, radii, hit targets, easing) and in a philosophy of restraint. Specs here are synthesized from Apple's Human Interface Guidelines as of late 2026 (including iOS 27 / macOS 27, iPhone Duo, and touch Mac updates), which means the current **Liquid Glass** design language, not the pre-2025 flat look.

## The one thing to know first: Liquid Glass

Since 2025, Apple platforms separate every screen into two layers:

1. **Content layer** — the app's actual content. Extends edge-to-edge, scrolls under everything, uses opaque backgrounds and standard materials.
2. **Functional layer (Liquid Glass)** — controls and navigation (tab bars, toolbars, sidebars, buttons) that *float above* content on a dynamic glass material. It has no color of its own; it refracts what's beneath, adapts light/dark from the underlying content, and keeps symbols monochrome by default.

Practical rules: bars are floating rounded/capsule islands, not full-width strips glued to edges. Content visibly scrolls beneath them. A *scroll edge effect* (progressive blur/fade) separates floating controls from content — never a hard hairline by default. Color on glass is reserved: tint the **background** of at most one prominent action (e.g. Done); everything else stays monochrome. Don't build content-layer cards out of glass — glass is for interactive chrome only.

## Route to the right reference

| Deliverable | Read |
|---|---|
| App UI — any screen, component, or flow | `references/hig-foundations.md` + `references/hig-components.md` |
| UX flows, copy, empty/error/loading states, onboarding, settings, search | `references/hig-patterns.md` |
| Marketing/landing/product page | `references/marketing-pages.md` |
| HTML/CSS/JS or React+Tailwind build (tokens, glass recipes, motion code) | `references/code-implementation.md` (in addition to the above) |
| Figma work (frames, variables, text styles, effects) | `references/figma-workflow.md` (in addition to the above) |
| Typography, tracking / letter-spacing, Dynamic Type, Chinese AI-look fixes | `references/hig-foundations.md` + `references/typography-tracking.md` + `references/apple-official-typography-notes.md` |
| Motion, transitions, spring physics, SF Symbols animation, Reduce Motion | `references/motion-spec.md` |
| Pre-iOS 26 (iOS 18 and earlier) UI/motion conventions, version migration | `references/ios-design-evolution.md` |
| Color system, semantic colors, dark mode, contrast, Liquid Glass color | `references/color-system.md` |
| Apple.com product/marketing page system (not App UI) | `references/apple-com-design.md` + `references/marketing-pages.md` |
| Web motion implementation: entrance, scroll choreography, spring, reveal, sheets, micro-feedback | `references/web-motion-cookbook.md` |
| Official Apple motion/transition notes and extracted rules | `references/apple-official-motion-notes.md` |
| 2026 HIG updates: Liquid Glass variants, iPhone Duo, macOS touch, widgets/Live Activities, icon formats | `references/apple-official-whats-new-2026.md` |
| Apple Store globalnav flyout: observed layout, curtain, height animation, mobile menu | `references/apple-official-store-flyout.md` |
| Official component/accessibility notes: buttons, menus, sheets, disclosure, segmented, tab bars, resources | `references/apple-official-components-notes.md` |
| Apple Writing & Settings: concise labels, on-state descriptions, error/empty copy, settings structure | `references/apple-official-writing-settings-notes.md` |
| Navigation/menu system: global nav, tab bar, menu sheet, footer, category menus | `references/navigation-menus.md` |
| Interaction affordance: clickable vs static, button hierarchy, multi-level flyout/accordion, modal scrollbar lock | `references/interaction-affordance.md` |
| Sources, Apple URLs and verification dates | `references/sources.md` |

Mixed requests (landing page showing app screenshots): marketing rules govern the page; HIG rules govern anything depicted as an app.

## Version scope

- **iOS 26–27 and later / Liquid Glass** — use the current HIG files: `hig-foundations.md`, `hig-components.md`, `materials` guidance, and Liquid Glass rules. For 2026 additions (regular/clear variants, iPhone Duo, touch Mac, widgets/Live Activities, icon formats) read `apple-official-whats-new-2026.md`.
- **Pre-iOS 26 (through iOS 18)** — use `ios-design-evolution.md` for edge-to-edge navigation bars, bottom tab bars, sheets, search placement and motion conventions. Do not put iOS 26 floating glass islands into a legacy design unless the target supports them.
- **Tracking tables** — `typography-tracking.md`. In native apps the system font calculates tracking automatically; use the table for design mockups, web recreation or third-party font simulation.
- **Motion** — `motion-spec.md` covers both the pre-26 system conventions and iOS 26's floating glass behavior. When Apple's live HIG and this summary disagree, the live HIG wins.
- **Color** — `color-system.md` for HIG semantic colors and Liquid Glass color; `apple-com-design.md` for the Apple.com marketing palette. App UI and Apple.com use different roles: App UI = semantic system colors; Apple.com = neutral page + one blue + product imagery.

## Motion, navigation & interaction delivery gate

A page that is visually correct but static, menu-poor, or full of ambiguous dead-looking controls fails this skill.

- **Motion storyboard** (5–8 lines before coding): first-screen entrance, scroll-linked/reveal system, component feedback, sheet/navigation transition, state feedback (bag badge, toast, quantity), and reduced-motion fallback. See `references/web-motion-cookbook.md`.
- **Required motion moments**: staggered hero text + clip/scale media reveal; at least one scroll-linked or grouped reveal; **spring-smoothed scroll/pointer response or shared-element/zoom continuity where appropriate**; button/card press and hover feedback; product/menu/bag sheet transition; bag badge/toast/quantity feedback. Do not use uniform fade-up for every section or linear/default easing on interactions. `prefers-reduced-motion: reduce` must disable non-essential motion without hiding content.
- **Required navigation**: desktop Global Nav with ≥4 real destinations plus Footer; mobile Tab bar (3–5 items) and/or a grouped menu Sheet; for commerce, category entries must filter products and every link must have a real target. See `references/navigation-menus.md`.
- **Required multi-level menu**: desktop uses Apple Store-style globalnav flyout, not a custom two-pane selector: full-width `#fafafc` panel under the 44px nav, first group with 24px/600 elevated links, following groups with 12px/600 quick links, 12px/400 gray headings, group padding-right 88/44px, and a full-screen `backdrop-filter:blur(20px)` curtain. Height animates `0.24s cubic-bezier(.4,0,.6,1)`; curtain fades `0.32s` with `0.08s` delay. On mobile, use a full-screen drop-down menu (Apple Store), not a bottom sheet, with nested accordion levels. Triggers use `aria-expanded` / `aria-controls` / `aria-haspopup`; hover/click/Esc/outside close; selection applies a real filter; no decorative rows. See `references/apple-official-store-flyout.md` and `references/interaction-affordance.md`.
- **Required affordance**: every clickable element has at least two cues (semantic element + hover/active/focus/background/chevron). Buttons and icon buttons must have visible hover feedback: `filter:brightness(1.04–1.06)` plus `transform:scale(1.02–1.06)` (or an equally clear background/color change), ~0.25s transition, and active `scale(.97)`; Apple Store nav triggers slide in a chevron on hover. Static images/cards must not hover-zoom, use pointer cursor, or otherwise pretend to be clickable. Primary actions are filled pills; secondary actions use accent text + chevron or gray fill. Icon-only controls need accessible labels. See `references/interaction-affordance.md`.
- **Required typography**: use Regular/Medium/Semibold (400/500/600) as the main hierarchy; avoid 700/800 all-bold Chinese, 96px+700 AI-poster heroes, added letter-spacing on Chinese, Light/Thin body text, and a single repeated tiny-gray + huge-bold template for every section. On Windows fallback (Microsoft YaHei has only Regular/Bold), 600 may synthesize heavy Bold: prefer 500 for large Chinese headings and check on Windows. Follow Apple's optical-size/weight guidance and `references/apple-official-typography-notes.md`.
- **Required settings/writing copy**: keep labels as short nouns; descriptions describe only the on/selected behavior in one clear sentence; minimize settings and group infrequent global ones; avoid internal terms (profile, schema, refresh skill content), stacked adjectives, "we", redundant possessives, and long explanations of off-states. Errors name the action and next step; empty states give a next step. Follow `references/apple-official-writing-settings-notes.md`.
- **Official component rules**: buttons ≥44×44px hit region, visible press state, 1–2 prominent buttons per view, destructive actions never Primary; menus use pull-down for actions and pop-up/segmented for mutually exclusive choices, submenu one level; one sheet at a time, close first before opening another, provide Cancel/Close alternative to Done; segmented controls ~5 items on mobile, 5–7 on wide; tab bars for top-level navigation only. Accessibility: contrast, keyboard/focus, semantic labels, no color-only state, Reduce Motion disables zoom/parallax/blur/spring bounce. See `references/apple-official-components-notes.md`.
- **Anti-patterns**: no fake scroll progress bar / HUD under the top nav, no bag-only navigation, no dead links, no "Apple style" page whose only animation is a hover color, no ambiguous static elements that look like buttons. A good color system does not compensate for a dead page.
- **2026 platform rules**: Liquid Glass only on functional controls (not content cards); provide regular/clear semantics and reduced-transparency/contrast fallbacks. For foldable/dual-screen targets (iPhone Duo) use container/size-class queries, safe areas, reserved regions (hinge/camera), and side controls when height is constrained; never fix layouts to one pose. For touch Mac, hover must not be the only input: enlarge tap targets (not controls), keep same layout/control density, reveal hidden controls on touch, and provide context-menu equivalents. For widgets/Live Activities, use limited-width adaptations and at most 2s update animation. Branding colors stay restrained; icons stay simple/layered, no text screenshots or Apple hardware. See `references/apple-official-whats-new-2026.md`.
- **Sheet / bag QA**: test mobile 375px full-width sheet, empty/full bag, quantity/remove/total, all entry points, close/Esc/backdrop, focus return and scroll unlock. Avoid base-specificity width bugs (e.g. bag sheet desktop width overriding mobile 100%). Opening any dialog must not shift the sticky nav or main content: compensate for scrollbar removal with body `padding-right`; measure nav/h1 `left/width` before and after. Do not combine `scrollbar-gutter: stable` with JS padding. See `references/navigation-menus.md` §9.
- **Verify**: motion list, menu inventory, multi-level menu selection, affordance audit, typography audit, reduced-motion, focus return, Esc/backdrop close, no horizontal overflow, no layout shift.

## Working with other design skills (conflict resolution)

- **`deepseek-frontend-design`** (if available): follow its design-plan process, Chinese typography rules and measured self-check. For Apple-specific requests, **this skill's Apple visual rules take precedence** over its generic anti-template checklist. In particular, Apple.com intentionally uses centered heroes, large display type, SF/system fonts, glass navigation and (occasionally) gradient headline text; these are allowed when the user asks for Apple style. Apple pages also use purposeful multi-stage motion (hero reveal, scroll-linked media, reveal groups, sheet/nav transitions) and several navigation destinations — do not flatten these into a static page because the generic checklist says "animate 1–2 elements". Still do not add gratuitous rainbow gradients, emoji icons, low contrast or motion without reduced-motion fallbacks.
- **`ui-ux-pro-max`** (if available): treat `design_recommend` / `design_search` / `design_review` as supplementary research, not an override. Do not replace Apple's semantic colors, neutral + single accent system or system typography with a generic palette/style recommendation unless the user explicitly asks for another style. If its output conflicts with Apple HIG or this skill, Apple HIG and this skill win.
- If the user explicitly asks for a non-Apple style (e.g. brutalist, playful, luxury hotel), this skill must yield; use the other style instead of forcing Apple rules.

## Core philosophy (applies to everything)

Apple's stated principles — purpose, agency, responsibility, familiarity, flexibility, simplicity, craft, delight — cash out in practice as:

- **One idea per screen/section.** Each view makes one point with one hero element. If it feels busy, cut elements; don't shrink them.
- **Content first, chrome recedes.** Controls float above and stay minimal; content owns the screen edge-to-edge.
- **Typography carries hierarchy** — dramatic size/weight jumps, not boxes and borders. Body 17pt (iOS) / 13pt (macOS); headlines are several steps up, never one.
- **Near-monochrome chrome.** Tint marks *interactivity* — anything tinted looks tappable, so never tint static decoration. One or two tinted elements per view, maximum.
- **Depth through material, not shadow stacks.** Glass, background-level steps (system → secondary → tertiary), and hairlines at 8–30% opacity. Shadows only for genuinely floating things, soft and low-opacity.
- **Motion is physics, tied to input.** Springs and scroll-linked transforms that settle fast; direction of dismissal mirrors direction of arrival; always honor Reduce Motion.
- **Forgiveness.** Easy undo, obvious dismiss, confirmation only for non-undoable destruction.

## Font strategy (read before choosing fonts)

Apple's SF Pro / SF Compact / New York fonts are licensed for Apple-platform design and development only:

- **Prototypes viewed on Apple devices**: use the system stack — `-apple-system, BlinkMacSystemFont, "SF Pro Display", "SF Pro Text", "Helvetica Neue", Arial, sans-serif` — which renders true SF on Mac/iPhone.
- **Client production work / non-Apple distribution**: recommend **Inter** (with `font-feature-settings: "cv05", "cv11"` for SF-like letterforms) and tell the client why. Never embed SF font files in deliverables.
- **In Figma**: SF Pro is fine (free for design), Inter as fallback.
- SF is a variable font with dynamic optical sizing; mimic it by tightening tracking as size grows: ~`-0.003em` at 17px → `-0.015em` at 48px → `-0.022em` at 80px+.

## Quality bar — self-check before delivering

1. Could one more element be removed? (Usually yes — do it.)
2. Do bars/controls float over content with a scroll edge effect, or are they opaque strips? (Strips = pre-2025.)
3. Is anything tinted that isn't interactive? Is more than one control's *background* tinted?
4. Are hit targets ≥ 44×44pt (28×28 macOS) with breathing room?
5. Do buttons read as Apple capsules/rounded-rects — not 1px-outlined rectangles (Material) and no ripple effects (Android)?
6. Dark surfaces: `#000` base with elevated `#1c1c1e`-family steps, text `#f5f5f7`-family — never pure white text?
7. Does every gesture have an on-screen alternative, and every destructive action a Cancel?
8. Would a casual observer accept a screenshot of this as an Apple app / apple.com?
9. Does the page move as a system — hero entrance, scroll-linked/reveal motion, component feedback, sheet/nav transition — and still pass `prefers-reduced-motion`?
10. Is navigation complete: desktop global nav, mobile tab bar/menu sheet, footer, and real category access?
11. Is the desktop menu a real Apple Store-style flyout (full-width `#fafafc`, elevated first group, small-link groups, blurred curtain, 0.24s height transition) and is the mobile menu a full-screen drop-down with working nested levels?
12. Can a first-time user tell what is clickable? Do static images/cards avoid hover/pointer cues, while every button has hover brighten/scale/active/focus and clear hierarchy?
13. Does opening the bag/menu leave the sticky nav and main content at exactly the same position and width?
14. Is typography driven by 400/500/600 hierarchy rather than 700/800 everywhere? Are Chinese headings free of added tracking and free of 96px+700 AI-poster styling?
15. Do official component rules hold: 44×44px hit regions, 1–2 prominent buttons, destructive confirmation, one sheet at a time, segmented/tab bar count limits, menu submenu depth, keyboard/focus and Reduce Motion accessibility?
16. Do 2026 platform rules hold where relevant: functional-only Liquid Glass with regular/clear and transparency/contrast fallbacks, foldable reserved-region/size-class layout, touch Mac hover alternatives, limited-width Live Activity/widget layouts, and restrained brand/icon treatment?
17. Is settings/UI copy Apple-like: short labels, one-sentence on-state descriptions, no internal terms, no stacked adjectives, clear error/next step?

If the user's brand conflicts with strict Apple rules (e.g., a gold hotel accent), keep the structure and restraint and swap only the tint color — and say you're doing this.
