# Design Brief

## Direction

**Warm Hospitality** — Premium Indian food catering website that celebrates homemade authenticity with inviting, approachable design language.

## Tone

Warm, authentic, and welcoming without rusticity; balances visual richness with clarity for smooth order interactions.

## Differentiation

Vibrant orange primary (#ff6b35 / OKLCH 0.63 0.22 30) paired with warm cream backgrounds and earth tones creates premium-casual aesthetic that feels homemade yet refined.

## Color Palette

| Token      | OKLCH            | Role                          |
|------------|------------------|-------------------------------|
| background | 0.96 0.015 75    | Warm cream light base         |
| foreground | 0.2 0.03 50      | Deep warm text                |
| card       | 0.98 0.01 75     | Elevated card surfaces        |
| primary    | 0.63 0.22 30     | Orange brand + CTAs           |
| accent     | 0.63 0.22 30     | Highlights & active states    |
| muted      | 0.92 0.02 75     | Secondary surfaces            |

## Typography

- Display: Space Grotesk — bold headings, hero text, brand presence
- Body: Figtree — friendly, accessible body copy and UI labels
- Scale: Hero `text-5xl md:text-6xl font-bold tracking-tight`, h2 `text-3xl md:text-4xl font-bold`, label `text-sm font-semibold tracking-widest`, body `text-base`

## Elevation & Depth

Cards use warm subtle shadows (`shadow-warm` / `shadow-warm-md`) for gentle depth; header fixed with orange background anchors page structure.

## Structural Zones

| Zone     | Background        | Border                  | Notes                              |
|----------|-------------------|-------------------------|----------------------------------|
| Header   | primary (orange)  | none                    | Fixed, white text, 80px height   |
| Hero     | background        | none                    | Full-height with image overlay    |
| Section  | background        | border-muted (subtle)   | Alternates background for rhythm  |
| Menu     | muted (pale)      | —                       | Grid cards elevated with shadows  |
| Contact  | muted (pale)      | border-muted            | Warm footer closure               |

## Spacing & Rhythm

80px section gaps, 1.5rem card padding, 1rem micro-spacing; compact mobile spacing tightens to 40px section gaps on mobile for rhythm.

## Component Patterns

- Buttons: Primary orange rounded-full pill shape, hover lifts with `shadow-warm-md` and slight scale, secondary outline variant for secondary actions
- Cards: `rounded-lg` (12px), `shadow-warm`, hover lifts with `shadow-warm-md` and `-translate-y-1`, background white or muted cream
- Forms: Warm border on focus (`border-primary`), label orange accent, input background pale cream

## Motion

- Entrance: Fade-in + slight slide-up on section scroll (0.4s ease-out)
- Hover: Card lift on hover, button scale (1.02x), smooth color transitions (0.15s)
- Decorative: Smooth scrolling, gentle button transitions, no bouncing

## Constraints

- Warm shadows only (no cool greys) — use OKLCH hue ~50 for shadows
- Orange primary used sparingly for hierarchy, not saturation
- Mobile-first responsive, navbar collapses to hamburger ≤768px
- Fonts loaded via WOFF2 with font-display swap for performance

## Signature Detail

Warm-toned shadows (`shadow-warm`) throughout create cohesive warmth without harsh blacks — a premium-casual signature that reinforces homemade hospitality brand.
