import { useEffect, useRef, useState } from 'react';

interface CursorState {
  label: string | null;
  hovered: boolean;
}

export default function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const [state, setState] = useState<CursorState>({ label: null, hovered: false });
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!fine || reduced) return;
    setEnabled(true);
    document.body.classList.add('custom-cursor');

    const pos = { x: -100, y: -100 };
    const ring = { x: -100, y: -100 };
    let raf = 0;

    const onMove = (e: MouseEvent) => {
      pos.x = e.clientX;
      pos.y = e.clientY;
      const target = e.target as HTMLElement | null;
      const interactive = target?.closest(
        'a, button, [role="button"], input, select, textarea, [data-cursor]'
      ) as HTMLElement | null;
      const label = interactive?.dataset?.cursor ?? null;
      setState((s) =>
        s.hovered === !!interactive && s.label === label
          ? s
          : { hovered: !!interactive, label }
      );
    };

    const loop = () => {
      ring.x += (pos.x - ring.x) * 0.16;
      ring.y += (pos.y - ring.y) * 0.16;
      if (dotRef.current) {
        dotRef.current.style.transform = `translate(${pos.x}px, ${pos.y}px) translate(-50%, -50%)`;
      }
      if (ringRef.current) {
        ringRef.current.style.transform = `translate(${ring.x}px, ${ring.y}px) translate(-50%, -50%)`;
      }
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    window.addEventListener('mousemove', onMove, { passive: true });

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('mousemove', onMove);
      document.body.classList.remove('custom-cursor');
    };
  }, []);

  if (!enabled) return null;

  return (
    <>
      <div
        ref={dotRef}
        className="pointer-events-none fixed left-0 top-0 z-[200] h-1.5 w-1.5 rounded-full bg-ink mix-blend-difference invert"
        aria-hidden="true"
      />
      <div
        ref={ringRef}
        aria-hidden="true"
        className={`pointer-events-none fixed left-0 top-0 z-[199] flex items-center justify-center rounded-full border transition-all duration-300 ease-out ${
          state.label
            ? 'h-20 w-20 border-ivory/80 bg-ink/80 backdrop-blur-sm'
            : state.hovered
              ? 'h-12 w-12 border-ink/60 bg-transparent'
              : 'h-8 w-8 border-ink/30 bg-transparent'
        }`}
      >
        {state.label && (
          <span className="text-[9px] uppercase tracking-widest2 text-ivory font-medium">
            {state.label}
          </span>
        )}
      </div>
    </>
  );
}
