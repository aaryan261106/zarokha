import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { gsap } from '@/animations/gsap';
import { useEffect, useRef } from 'react';
import { RevealGroup, RevealHeadline, ProductCard } from '@/components/ProductCard';
import { products, categories, collectionImages } from '@/data/products';
import { editorialImages } from '@/data/features';

export default function Home() {
  return <><Hero /><Philosophy /><CollectionShowcase /><FeaturedProducts /><Perspective /><Craft /><BrandStory /><Campaign /><Experience /><Newsletter /></>;
}

function Hero() {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const element = ref.current;
    if (!element || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const context = gsap.context(() => {
      gsap.fromTo('[data-hero-image]', { scale: 1.08 }, { scale: 1, duration: 2.2, ease: 'power3.out' });
      gsap.fromTo('[data-hero-copy]', { opacity: 0, y: 28 }, { opacity: 1, y: 0, duration: 1.1, ease: 'power3.out', stagger: 0.12, delay: 0.45 });
    }, element);
    return () => context.revert();
  }, []);
  return <section ref={ref} className="relative flex min-h-screen items-end overflow-hidden bg-burgundy-deep text-ivory"><div data-hero-image className="absolute inset-0"><img src="/images/rust-jacket.jpg" alt="The Rust Heritage Jacket editorial campaign" className="h-full w-full object-cover object-center mix-blend-multiply" /><div className="absolute inset-0 bg-gradient-to-r from-burgundy-deep/80 via-burgundy-deep/25 to-burgundy-deep/50" /></div><div className="container-x relative z-10 pb-16 pt-40 md:pb-20"><p data-hero-copy className="eyebrow text-champagne opacity-0">ZAROKHA · AUTUMN EDIT</p><h1 data-hero-copy className="mt-6 max-w-5xl font-serif text-[16vw] font-light leading-[0.82] tracking-tight text-ivory opacity-0 md:text-[10.5rem]">THE ART OF<br /><em>UNDERSTATEMENT.</em></h1><div data-hero-copy className="mt-10 flex flex-col justify-between gap-8 opacity-0 md:flex-row md:items-end"><div><p className="font-serif text-2xl text-champagne">An expression of character. Not status.</p><p className="mt-3 max-w-sm text-sm leading-relaxed text-ivory/70">Discover a different perspective on everyday elegance.</p></div><div className="flex flex-wrap gap-3"><Link to="/collections/signature" className="btn-primary bg-gold text-burgundy-deep hover:bg-champagne" data-cursor="EXPLORE">Discover the collection</Link><Link to="/our-story" className="inline-flex items-center gap-2 border border-ivory/40 px-7 py-4 text-[11px] uppercase tracking-widest2 text-ivory hover:bg-ivory hover:text-burgundy-deep">Explore ZAROKHA <ArrowUpRight size={15} /></Link></div></div></div><div className="absolute bottom-8 right-6 hidden items-center gap-3 text-[10px] uppercase tracking-widest2 text-ivory/65 md:flex"><ArrowDown size={14} /> Scroll to discover</div></section>;
}

function Philosophy() {
  return <section className="py-28 md:py-40"><div className="container-x grid gap-14 lg:grid-cols-[1.25fr_1fr] lg:items-end"><RevealGroup><p className="eyebrow">The ZAROKHA philosophy</p><RevealHeadline text="Not everything valuable needs to announce itself." className="mt-6 max-w-4xl font-serif text-5xl font-light leading-[0.95] md:text-7xl" /></RevealGroup><RevealGroup className="space-y-5 text-sm leading-relaxed text-muted md:text-base"><p>At ZAROKHA, we believe true elegance exists beyond attention. It lives in the details, in the way something feels, and in the confidence of knowing who you are.</p><p>Our approach to clothing is rooted in restraint, character and timeless expression.</p><p className="font-serif text-2xl text-burgundy">Because style isn't about being noticed. It's about being remembered.</p></RevealGroup></div></section>;
}

function CollectionShowcase() {
  return <section className="bg-champagne/55 py-24 md:py-32"><div className="container-x"><RevealGroup className="mb-14 flex flex-col justify-between gap-5 md:flex-row md:items-end"><div><p className="eyebrow">Shop by perspective</p><RevealHeadline text="Curated for your character." className="mt-5 font-serif text-5xl font-light md:text-7xl" /></div><p className="max-w-xs text-sm leading-relaxed text-muted">A quiet wardrobe, composed with intention.</p></RevealGroup><RevealGroup className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4" stagger={0.1}>{categories.map((category) => <Link key={category.slug} to={`/collections/${category.slug}`} data-cursor="EXPLORE" className="group relative overflow-hidden bg-burgundy-deep"><img src={collectionImages[category.name]} alt={category.name} className="aspect-[3/4] w-full object-cover opacity-75 transition-all duration-700 group-hover:scale-105 group-hover:opacity-90" /><div className="absolute inset-0 bg-gradient-to-t from-burgundy-deep/80 via-transparent to-transparent" /><div className="absolute inset-x-5 bottom-5 text-ivory"><p className="font-serif text-2xl">{category.name}</p><p className="mt-2 text-xs text-ivory/70">{category.description}</p><span className="mt-5 inline-flex items-center gap-2 text-[10px] uppercase tracking-widest2">Discover <ArrowUpRight size={14} /></span></div></Link>)}</RevealGroup></div></section>;
}

function FeaturedProducts() {
  return <section className="py-28 md:py-36"><div className="container-x"><RevealGroup className="mb-14 flex items-end justify-between gap-8"><div><p className="eyebrow">A considered edit</p><RevealHeadline text="The signature collection." className="mt-5 font-serif text-5xl font-light md:text-7xl" /></div><Link to="/shop" className="hidden border-b border-burgundy pb-1 text-[10px] uppercase tracking-widest2 text-burgundy sm:block">View all pieces</Link></RevealGroup><RevealGroup className="grid gap-10 md:grid-cols-2" stagger={0.15}>{products.map((product, index) => <ProductCard key={product.slug} product={product} index={index} />)}</RevealGroup></div></section>;
}

function Perspective() {
  return <section className="bg-burgundy-deep py-24 text-ivory md:py-32"><div className="container-x grid gap-14 lg:grid-cols-[1fr_1.2fr] lg:items-center"><RevealGroup><p className="eyebrow text-champagne/65">The ZAROKHA perspective</p><RevealHeadline text="Quietly distinct." className="mt-5 font-serif text-6xl font-light leading-none text-ivory md:text-8xl" /></RevealGroup><RevealGroup className="space-y-5 text-sm leading-relaxed text-ivory/70 md:text-base"><p>Some things don't need to compete for attention. They simply belong.</p><p>ZAROKHA is for those who understand that personal style is an extension of character — considered, confident and effortlessly individual.</p></RevealGroup></div></section>;
}

function Craft() {
  return <section className="py-28 md:py-36"><div className="container-x grid gap-14 lg:grid-cols-[0.8fr_1.2fr] lg:items-center"><RevealGroup><p className="eyebrow">Craft and detail</p><RevealHeadline text="It's all in the details." className="mt-5 font-serif text-5xl font-light leading-none md:text-7xl" /><p className="mt-8 max-w-sm text-sm leading-relaxed text-muted">An appreciation for thoughtful design, considered details and the subtle elements that define personal style.</p></RevealGroup><div className="grid grid-cols-2 gap-4"><RevealGroup><div className="overflow-hidden bg-champagne"><img src="/images/olive-jacket.jpg" alt="Olive jacket detail" loading="lazy" className="aspect-[3/4] w-full object-cover object-center transition-transform duration-700 hover:scale-105" /></div><p className="mt-3 text-[10px] uppercase tracking-widest2 text-muted">A considered silhouette</p></RevealGroup><RevealGroup className="pt-16"><div className="overflow-hidden bg-champagne"><img src="/images/rust-jacket.jpg" alt="Rust jacket detail" loading="lazy" className="aspect-[3/4] w-full object-cover object-center transition-transform duration-700 hover:scale-105" /></div><p className="mt-3 text-[10px] uppercase tracking-widest2 text-muted">Character in colour</p></RevealGroup></div></div></section>;
}

function BrandStory() {
  return <section className="bg-olive py-28 text-ivory md:py-36"><div className="container-x grid gap-12 lg:grid-cols-2"><RevealGroup><p className="eyebrow text-ivory/60">The house of ZAROKHA</p><RevealHeadline text="More than what you wear." className="mt-5 max-w-2xl font-serif text-5xl font-light leading-none md:text-7xl" /></RevealGroup><RevealGroup className="flex flex-col items-start justify-between gap-10"><div className="space-y-5 text-sm leading-relaxed text-ivory/75 md:text-base"><p>ZAROKHA was created around a simple belief: elegance is not something you display. It is something you embody.</p><p>We look beyond passing trends and loud statements, choosing instead to celebrate individuality, restraint and timeless character.</p><p>For those who prefer substance over spectacle. For those who understand the art of understatement.</p></div><Link to="/our-story" className="btn-outline border-ivory/40 text-ivory hover:border-ivory hover:bg-ivory hover:text-olive">Discover our story <ArrowUpRight size={15} /></Link></RevealGroup></div></section>;
}

function Campaign() {
  return <section className="py-28 md:py-36"><div className="container-x"><RevealGroup className="mb-14 text-center"><p className="eyebrow">Editorial campaign</p><RevealHeadline text="An expression of character." className="mt-5 font-serif text-5xl font-light md:text-7xl" /></RevealGroup><div className="grid gap-5 md:grid-cols-[1.15fr_0.85fr] md:items-end"><RevealGroup><div className="overflow-hidden bg-champagne"><img src={editorialImages[0]} alt="ZAROKHA campaign" loading="lazy" className="aspect-[4/3] w-full object-cover transition-transform duration-1000 hover:scale-105" /></div><p className="mt-3 text-[10px] uppercase tracking-widest2 text-muted">The quiet confidence of being yourself</p></RevealGroup><RevealGroup className="md:pb-16"><div className="overflow-hidden bg-champagne"><img src={editorialImages[1]} alt="ZAROKHA editorial portrait" loading="lazy" className="aspect-[3/4] w-full object-cover transition-transform duration-1000 hover:scale-105" /></div><p className="mt-3 text-[10px] uppercase tracking-widest2 text-muted">Beyond trends. Beyond attention.</p></RevealGroup></div></div></section>;
}

function Experience() {
  const items = ['Customer reviews', 'Shipping information', 'Returns and exchanges', 'Size guidance'];
  return <section className="bg-champagne/55 py-24 md:py-32"><div className="container-x grid gap-12 lg:grid-cols-[0.8fr_1.2fr]"><RevealGroup><p className="eyebrow">Customer experience</p><RevealHeadline text="The ZAROKHA experience." className="mt-5 font-serif text-5xl font-light leading-none md:text-7xl" /><p className="mt-6 max-w-sm text-sm leading-relaxed text-muted">We are building a considered experience from first discovery to the pieces that become part of your everyday. Details will be shared as each collection becomes available.</p></RevealGroup><RevealGroup className="divide-y divide-charcoal/15">{items.map((item, index) => <div key={item} className="flex items-center justify-between py-6"><div><span className="mr-5 font-serif text-xl text-gold">0{index + 1}</span><span className="font-serif text-2xl">{item}</span></div><span className="text-[10px] uppercase tracking-widest2 text-muted">Coming soon</span></div>)}</RevealGroup></div></section>;
}

function Newsletter() {
  return <section className="py-24 md:py-32"><div className="container-x mx-auto max-w-3xl text-center"><p className="eyebrow">A quieter way to stay close</p><RevealHeadline text="Be part of the quietly distinct." className="mt-5 font-serif text-5xl font-light md:text-7xl" /><p className="mx-auto mt-6 max-w-md text-sm leading-relaxed text-muted">Discover new collections, thoughtful stories and the latest from ZAROKHA.</p><form className="mx-auto mt-10 flex max-w-lg border-b border-charcoal/30" onSubmit={(event) => event.preventDefault()}><input type="email" required placeholder="Your email address" className="w-full bg-transparent py-4 text-sm outline-none placeholder:text-muted/70" aria-label="Email address" /><button className="px-2 text-[10px] uppercase tracking-widest2 text-burgundy">Subscribe</button></form></div></section>;
}
