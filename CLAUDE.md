# Portfolio – PCB / Electrical Schematic Theme

## Project Overview
A personal developer portfolio styled as a robot's electrical schematic / PCB wiring diagram.
Sections (About, Projects, Skills, Contact) are "components" connected by copper wire traces on a dark PCB grid background. Hovering a component reveals its "specs" in a tooltip panel.

## Design Direction

**Aesthetic**: Industrial / utilitarian with an art-deco geometric undercurrent. Think KiCad meets a beautifully typeset datasheet.

**Color palette (CSS variables)**:
- `--bg`: #0a0f0a (very dark green-black, like a PCB substrate)
- `--copper`: #b87333 (copper trace color)
- `--copper-bright`: #e8955a (highlight / hover)
- `--silk`: #e8f4e8 (silkscreen white — labels, text)
- `--solder`: #c0c8c0 (solder mask / secondary text)
- `--accent`: #00ff88 (LED green — sparingly, for active states)
- `--pad`: #d4af37 (gold pads)

**Typography**:
- Display / component labels: `Share Tech Mono` or `B612 Mono` (engineering monospace)
- Body / specs: `DM Mono` or `Courier Prime`
- Avoid: Inter, Roboto, Arial, Space Grotesk

**Key visual elements**:
- SVG grid background (fine dot or crosshair grid, like PCB design software)
- SVG wire traces connecting sections — horizontal/vertical only (no diagonals), with 90° bends
- Component "chips" with reference designators (U1 = About, U2 = Projects, etc.)
- Gold solder pads on chip edges
- Silkscreen labels (white text printed on board)
- Hover → component lights up, trace glows, spec panel slides in
- Subtle scanline or noise texture overlay for depth

**Motion**:
- Page load: traces "draw" in sequentially (stroke-dashoffset animation)
- Hover: copper glow pulse, pad highlights
- Panel open: fast slide-in, no bounce
- Keep animations purposeful, not decorative noise

## Frontend Quality Standards

- Production-grade, functional code
- Visually striking — this should be UNFORGETTABLE
- Cohesive aesthetic point-of-view executed with precision
- Meticulous spacing, alignment, and detail
- Mobile-responsive (schematic reconfigures to vertical stack)
- Avoid any generic AI aesthetic patterns

## Tech Stack
- React + Vite (preferred) OR vanilla HTML/CSS/JS
- SVG for traces and grid (inline, so they're animatable)
- CSS custom properties throughout
- No component libraries — custom everything

## Content Sections
- **U1 – About**: Ahmed Virk, Princeton CS '28, systems / robotics / software focus
- **U2 – Projects**: C++ Limit Order Book, Signal Arb (cross-platform prediction market tool), Gradified, others
- **U3 – Skills**: Languages, frameworks, tools
- **U4 – Contact**: Email, GitHub, LinkedIn

Each project card = a "module" with reference designator, part name, and spec lines.
Keep framing general CS/systems/robotics — avoid quant or finance-specific language.
