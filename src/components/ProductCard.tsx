import { useEffect, useRef, type ReactNode } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { gsap } from '@/animations/gsap';
import { useScrollReveal } from '@/animations/scrollAnimations';
import type { Product } from '@/data/products';

export function RevealHeadline({ text, className = '', as: Tag = 'h2' }: { text: string; className?: string; as?: 'h1' | 'h2' | 'h3' }) {
  const ref = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    const words = element.querySelectorAll('[data-word-inner]');
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      gsap.set(words, { yPercent: 0 });
      return;
    }
    const context = gsap.context(() => {
      gsap.fromTo(words, { yPercent: 110 }, { yPercent: 0, duration: 1.1, ease: 'power4.out', stagger: 0.05, scrollTrigger: { trigger: element, start: 'top 85%', once: true } });
    }, element);
    return () => context.revert();
  }, []);

  return (
    <Tag ref={ref} className={className} aria-label={text}>
      {text.split(' ').map((word, index) => (
        <span key={`${word}-${index}`} className="inline-block overflow-hidden pb-[0.08em] align-bottom" aria-hidden="true">
          <span data-word-inner className="inline-block will-change-transform">{word}{index < text.split(' ').length - 1 ? '\u00A0' : ''}</span>
        </span>
      ))}
    </Tag>
  );
}

export function RevealGroup({ children, className = '', stagger = 0.12 }: { children: ReactNode; className?: string; stagger?: number }) {
  const ref = useScrollReveal<HTMLDivElement>({ stagger });
  return <div ref={ref} className={className}>{children}</div>;
}

export function ProductCard({ product, index = 0 }: { product: Product; index?: number }) {
  return (
    <Link to={`/products/${product.slug}`} data-cursor="VIEW" className="group block" aria-label={`View ${product.name}`}>
      <div className="relative overflow-hidden bg-champagne">
        <img src={product.image} alt={product.name} loading={index > 0 ? 'lazy' : 'eager'} className="aspect-[4/5] w-full object-cover transition-all duration-700 ease-out group-hover:scale-[1.025] group-hover:opacity-0" />
        <img src={product.alternateImage} alt="" aria-hidden="true" loading="lazy" className="absolute inset-0 aspect-[4/5] w-full object-cover opacity-0 transition-all duration-700 ease-out group-hover:scale-[1.025] group-hover:opacity-100" />
        <span className="absolute bottom-4 left-4 flex items-center gap-2 text-[10px] uppercase tracking-widest2 text-ivory opacity-0 transition-opacity duration-500 group-hover:opacity-100"><span className="h-px w-6 bg-gold" />View piece</span>
        <span className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-ivory/90 text-charcoal opacity-0 transition-opacity duration-500 group-hover:opacity-100"><ArrowUpRight size={17} strokeWidth={1.5} /></span>
      </div>
      <div className="mt-5 flex items-start justify-between gap-5">
        <div>
          <h3 className="max-w-xs font-serif text-2xl leading-none">{product.name}</h3>
          <p className="mt-2 text-[10px] uppercase tracking-widest2 text-muted">{product.category}</p>
        </div>
        <p className="whitespace-nowrap text-right text-xs text-muted">{product.priceLabel}</p>
      </div>
    </Link>
  );
}
