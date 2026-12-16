import { useParams } from 'react-router-dom';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { categories, products } from '@/data/products';
import { RevealGroup, RevealHeadline, ProductCard } from '@/components/ProductCard';

export default function Collection() {
  const { slug } = useParams<{ slug: string }>();
  const category = categories.find((item) => item.slug === slug) ?? categories[0];
  const matches = products.filter((product) => product.category === category.name || (category.name === 'Jackets' && product.category === 'Signature Collection'));
  return <><section className="border-b border-charcoal/10 pb-16 pt-36 md:pt-44"><div className="container-x"><Link to="/collections" className="inline-flex items-center gap-2 text-[10px] uppercase tracking-widest2 text-muted hover:text-burgundy"><ArrowLeft size={14} /> All collections</Link><p className="eyebrow mt-12">Collection / {category.name}</p><RevealHeadline text={category.name} className="mt-5 font-serif text-6xl font-light md:text-9xl" /><p className="mt-6 max-w-md text-sm leading-relaxed text-muted">{category.description}</p></div></section><section className="py-16 md:py-24"><div className="container-x">{matches.length > 0 ? <RevealGroup className="grid gap-x-8 gap-y-14 sm:grid-cols-2" stagger={0.12}>{matches.map((product, index) => <ProductCard key={product.slug} product={product} index={index} />)}</RevealGroup> : <div className="border-y border-charcoal/10 py-20 text-center"><p className="font-serif text-3xl">This edit is taking shape.</p><p className="mx-auto mt-4 max-w-sm text-sm leading-relaxed text-muted">More pieces for {category.name.toLowerCase()} will be introduced as the collection grows.</p><Link to="/shop" className="btn-outline mt-8">Shop available pieces</Link></div>}</div></section></>;
}
