# Beat Shift — Design Brief

**Category:** Interactive / Game  
**Theme:** Dark Mode Only  
**App Type:** FNF-style rhythm game with character progression

## Purpose & Tone
Arcade rhythm game with retro-futuristic energy. Players transform through weeks (snail→cat→human), unlock opponents and backgrounds. Tone: energetic, playful, immersive — arcade ambiance with modern UI clarity.

## Color Palette

| Token | OKLCH | Purpose |
|---|---|---|
| Primary | 0.58 0.19 285 | Deep indigo; rhythm core, active states |
| Accent | 0.65 0.21 195 | Vibrant cyan; feedback, highlights, glow |
| Secondary | 0.72 0.18 60 | Warm peachy; UI text, foreground |
| Background | 0.12 0 0 | Deep slate; game canvas, dark immersion |
| Card | 0.16 0 0 | Menu overlays, UI panels |
| Destructive | 0.6 0.22 22 | Warning red; missed notes, health loss |

## Typography

| Role | Font | Usage |
|---|---|---|
| Display | General Sans | UI buttons, week labels, score labels |
| Body | General Sans | Menu text, instructions |
| Mono | Geist Mono | Score display, combo counter |

**Type Scale:** 12px (caption), 14px (body), 16px (UI), 20px (label), 28px (heading), 36px (display)

## Structural Zones

| Zone | Treatment | Notes |
|---|---|---|
| Game Canvas | `bg-background` full-bleed | Primary gameplay area, character sprites, note lanes |
| Score Overlay | `bg-card` with `shadow-elevated` | Top-right corner; score, combo, health |
| Menu Panels | `bg-card` with 4px radius | Week selector, song list, freeplay/story tabs |
| Button States | `bg-primary` active, `bg-muted` inactive | 4px corners; use `glow-accent` on hover |

## Shape Language
- **Border radius:** 0px (pixel-perfect), 4px (buttons, cards, note hit zones)
- **Spacing:** 8px (tight), 12px (standard), 16px (section), 24px (major)
- **Shadows:** `shadow-elevated` (menus, overlays), `shadow-accent` (interactive focus), `glow-accent` (text highlights)

## Signature Detail
**Pixelated Glow Accent:** Cyan neon-like text/shadow effect on active UI elements and score displays. Reinforces arcade energy without extreme pixelation. Anti-aliased rendering keeps 8/16-bit sprite aesthetic smooth.

## Motion & Animation

| Animation | Timing | Use Case |
|---|---|---|
| `pulse-glow` | 2s infinite | Idle button states, waiting for input |
| `slide-in` | 0.3s ease-out | Menu appear, new score display |
| `transition-smooth` | 0.3s cubic-bezier | All interactive state changes |

## Differentiation per Week

| Week | Character | Opponent | Background | Accent Shift |
|---|---|---|---|---|
| 1 | Snail | TBD | Nature/garden | Standard cyan |
| 2 | Cat | TBD | Urban/tech | Deeper magenta tint |
| 3 | Human | TBD | Abstract/cosmic | Brighter cyan-white |

## Constraints
- **No light mode.** Dark arcade ambiance only.
- **High contrast:** Min AA+ for all text on background/card.
- **Pixel-aligned rendering:** Sprites at 1x or 2x integer scales.
- **Game canvas:** Full-width on mobile, centered with max-width on desktop.
- **Score readability:** Mono font, glowing text for clarity during gameplay.

## Component Patterns
- **Buttons:** `bg-primary` with 4px corners, `glow-accent` on `:hover`, `pulse-glow` idle
- **Cards:** `bg-card` with `shadow-elevated`, 4px corners
- **Score Display:** `font-mono` with `glow-accent`, right-aligned on game canvas
- **Week Indicator:** Horizontal icon row (snail, cat, human silhouettes), current week highlighted with `accent` color

## Notes
Design supports responsive scaling. Canvas stretches 100vw on mobile, clamped to 1200px on desktop. UI overlays scale proportionally. All interactions support arrow keys + WASD simultaneously for accessibility.
