import { useEffect, useRef, useState } from 'react';
import { gsap } from '@/animations/gsap';

export default function Preloader() {
  const [done, setDone] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { setDone(true); return; }
    document.body.style.overflow = 'hidden';
    const timeline = gsap.timeline({ onComplete: () => { setDone(true); document.body.style.overflow = ''; } });
    timeline.to('[data-preloader-brand]', { opacity: 1, y: 0, duration: 0.9, ease: 'power3.out' }).to('[data-preloader-line]', { scaleX: 1, duration: 1.1, ease: 'power2.inOut' }, '-=0.35').to(rootRef.current, { yPercent: -100, duration: 0.9, ease: 'power4.inOut', delay: 0.25 });
    return () => { timeline.kill(); document.body.style.overflow = ''; };
  }, []);
  if (done) return null;
  return <div ref={rootRef} className="fixed inset-0 z-[300] flex flex-col items-center justify-center bg-burgundy-deep" aria-hidden="true"><div className="overflow-hidden"><span data-preloader-brand className="block translate-y-8 font-serif text-4xl tracking-[0.28em] text-ivory opacity-0 md:text-5xl">ZAROKHA</span></div><div className="mt-8 h-px w-40 overflow-hidden bg-ivory/20"><div data-preloader-line className="h-full w-full origin-left scale-x-0 bg-gold" /></div></div>;
}
