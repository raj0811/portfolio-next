# Creative direction standards (project-wide)

Applies alongside the official `frontend-design` plugin skill. Every creative
page, component or section in this project is held to these rules.

## Prioritise
- Awwwards-level art direction: one clear concept per page, executed consistently.
- Cinematic storytelling: sections are scenes; scroll is the timeline.
- Premium typography: a deliberate display/text pairing, fluid `clamp()` scale,
  tight display leading, generous measure control (45–75ch for body).
- Strong hierarchy: one focal point per viewport.
- Original, asymmetric and split-screen layouts; let the grid break on purpose.
- Intentional motion: every animation explains state, direction or depth.
- Natural motion: springs/inertia over linear tweens; easing has a reason.
- Seamless transitions between sections and routes (see `GlassTransition`,
  React `<ViewTransition>`).
- Reuse this project's existing tokens in `app/globals.css` / `app/reference.css`
  and `Components/ui/` before inventing new ones.

## Avoid
- Generic AI layouts: hero → three feature cards → testimonial grid → CTA.
- Gradient soup, decorative glassmorphism, blobs without meaning.
- Repetitive card grids and over-rounded containers everywhere.
- Motion for its own sake; everything fading up the same way.
- Heavy or unoptimised 3D where a still image would tell the story.
- Hardcoded business content inside visual/animation components.

## Non-negotiables
- 60 FPS target on capable devices; animate `transform`/`opacity`/`clip-path`
  and shader uniforms, not layout properties.
- `prefers-reduced-motion` respected everywhere (static, fully readable fallback).
- Mobile has its own motion plan (fewer pins, no scroll-jacking, lighter 3D).
- No layout shift: reserve media dimensions, skeletons match final size.
- Content is real HTML text (SEO, screen readers), never baked into canvas only.
- Keyboard and focus states are designed, not default.
