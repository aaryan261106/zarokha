# Project memory

## Product intent & audience

- Frontend-only recreation of the VONDER.ai website (smart AI audio eyewear brand) built with Vite + React + TypeScript + Tailwind.
- Goal: faithful visual/interaction fidelity to the original site — full 13-section homepage, not a simplified landing page.
- Audience: premium consumers interested in smart eyewear (design, AI presence, privacy, prescription lenses).
- Products: three eyewear models — Antwerp, Basel, Oslo.
- No backend, payments, or auth; cart persists via localStorage.

## Brand personality & voice

- Premium, editorial, restrained. Lifestyle-driven storytelling ("Less phone. More presence.").
- Headlines are short, evocative statements; body copy minimal.
- Memory/AI framed as human and elegant — "interconnected memories," never a business flowchart metaphor.

## Visual design & UX direction

- Dark hero/feature areas contrasting with lighter editorial sections; Memory Graph sits in a dark visual area with thin connecting lines, subtle moving particles, animated connections, hover interactions, and multiple node categories.
- Serif display type for hero wordmarks/headlines; clean sans for body; giant typographic hero reveal.
- Layout: alternating image/text editorial blocks, large photography, generous spacing, responsive composition adapted per breakpoint (not shrunk desktop).
- Motion: GSAP + ScrollTrigger (reveals, parallax, staggered cards, page transitions) integrated with Lenis smooth scrolling; restrained 60fps movement; `prefers-reduced-motion` respected; GSAP cleanup on unmount.
- Custom desktop cursor (smooth tracking, contextual labels like VIEW/EXPLORE, subtle hover states), disabled on touch devices and never blocking text selection.
- Interactive patterns: product configurator (frame/colour/lens/prescription/quantity), 4-tab feature showcase with animated transitions, testimonial carousel, FAQ accordion, expandable prescription steps, mobile menu.
- lucide-react icons only; imagery from VONDER's own product photos plus license-free lifestyle stock.

## Decisions, constraints & rationale

- React Router with distinct page components per route (`/`, `/products`, `/products/antwerp|basel|oslo`, `/technology`, `/company`, `/support`); never render homepage for other routes.
- Architecture follows a conventional `components/`, `pages/`, `animations/`, `context/`, `data/`, `hooks/` split; data separated from presentation.
- Cart state in Context + localStorage; newsletter input is client-validated only; no fake order-confirmation flows.
- Optimized/lazy-loaded images; semantic HTML; TypeScript types throughout.
- GSAP/Lenis installed alongside the default stack as explicitly requested.

## Open questions & assumptions

- Hero relies on VONDER's own hosted campaign image (silhouette treatment); a permanent fallback swap is pending if it becomes unavailable.
- Assumed homepage section order matches the reference site's live structure; exact copy (dialogues, testimonials, specs) mirrors reference content.
- Design tokens/fonts inferred from the reference site's typography; may need refinement if brand assets change.