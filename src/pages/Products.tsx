import { useMemo, useState } from 'react';
import { SlidersHorizontal } from 'lucide-react';
import { Link } from 'react-router-dom';
import { RevealGroup, RevealHeadline, ProductCard } from '@/components/ProductCard';
import { categories, products } from '@/data/products';

export default function Shop() {
  const [category, setCategory] = useState('All');
  const [sort, setSort] = useState('Featured');
  const filtered = useMemo(() => {
    const current = category === 'All' ? products : products.filter((product) => product.category === category || (category === 'Jackets' && product.category === 'Signature Collection'));
    return sort === 'Name' ? [...current].sort((a, b) => a.name.localeCompare(b.name)) : current;
  }, [category, sort]);
  return <><section className="border-b border-charcoal/10 pb-16 pt-36 md:pt-44"><div className="container-x"><p className="eyebrow">ZAROKHA shop</p><RevealHeadline text="A wardrobe with a point of view." className="mt-6 max-w-4xl font-serif text-5xl font-light leading-[0.95] md:text-8xl" /><p className="mt-7 max-w-lg text-sm leading-relaxed text-muted">Explore considered layers, signature silhouettes and everyday pieces designed to become part of your character.</p></div></section><section className="py-12 md:py-20"><div className="container-x"><div className="flex flex-col justify-between gap-5 border-b border-charcoal/10 pb-5 md:flex-row md:items-center"><div className="flex flex-wrap gap-4 text-[10px] uppercase tracking-widest2">{['All', ...categories.map((item) => item.name)].map((item) => <button key={item} onClick={() => setCategory(item)} className={`transition-colors ${category === item ? 'text-burgundy' : 'text-muted hover:text-charcoal'}`}>{item}</button>)}</div><div className="flex items-center gap-5"><span className="flex items-center gap-2 text-[10px] uppercase tracking-widest2 text-muted"><SlidersHorizontal size={14} /> Filters</span><label className="flex items-center gap-2 text-[10px] uppercase tracking-widest2 text-muted">Sort <select value={sort} onChange={(event) => setSort(event.target.value)} className="bg-transparent text-charcoal outline-none"><option>Featured</option><option>Name</option></select></label></div></div><p className="py-6 text-xs text-muted">{filtered.length} pieces</p><RevealGroup className="grid gap-x-8 gap-y-14 sm:grid-cols-2" stagger={0.12}>{filtered.map((product, index) => <ProductCard key={product.slug} product={product} index={index} />)}</RevealGroup><div className="mt-20 border-t border-charcoal/10 pt-8 text-center"><p className="font-serif text-2xl text-muted">More considered pieces are on their way.</p><Link to="/collections" className="mt-5 inline-flex border-b border-burgundy pb-1 text-[10px] uppercase tracking-widest2 text-burgundy">Explore collections</Link></div></div></section></>;
}
