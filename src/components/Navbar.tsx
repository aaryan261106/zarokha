import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, Search, ShoppingBag, UserRound, X } from 'lucide-react';
import { useCart } from '@/context/CartContext';
import CartDrawer from './CartDrawer';

const LINKS = [
  { label: 'Home', to: '/' },
  { label: 'Shop', to: '/shop' },
  { label: 'Collections', to: '/collections' },
  { label: 'Our Story', to: '/our-story' },
  { label: 'Contact', to: '/contact' },
];

export default function Navbar() {
  const { count, openCart } = useCart();
  const location = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => { setMenuOpen(false); setSearchOpen(false); }, [location.pathname]);
  useEffect(() => { document.body.style.overflow = menuOpen ? 'hidden' : ''; return () => { document.body.style.overflow = ''; }; }, [menuOpen]);

  const light = !scrolled && location.pathname === '/';
  const textClass = light ? 'text-ivory' : 'text-charcoal';

  return (
    <>
      <header className={`fixed inset-x-0 top-0 z-[100] transition-all duration-500 ${scrolled ? 'border-b border-charcoal/10 bg-ivory/92 backdrop-blur-md' : 'bg-transparent'}`}>
        <div className="container-x flex items-center justify-between py-4 md:py-5">
          <Link to="/" className="flex items-center gap-3" aria-label="ZAROKHA home">
            <img src="/images/zarokha-logo.png" alt="" className="h-10 w-10 object-cover" />
            <span className={`font-serif text-xl font-medium tracking-[0.24em] transition-colors duration-500 ${textClass}`}>ZAROKHA</span>
          </Link>
          <nav className="hidden items-center gap-8 lg:flex" aria-label="Primary">
            {LINKS.map((link) => (
              <NavLink key={link.to} to={link.to} end={link.to === '/'} className={({ isActive }) => `relative text-[10px] uppercase tracking-widest2 transition-colors duration-500 after:absolute after:-bottom-2 after:left-0 after:h-px after:bg-current after:transition-all after:duration-300 ${isActive ? 'after:w-full' : 'after:w-0 hover:after:w-full'} ${textClass}`}>
                {link.label}
              </NavLink>
            ))}
          </nav>
          <div className={`flex items-center gap-4 ${textClass}`}>
            <button onClick={() => setSearchOpen((value) => !value)} aria-label="Search"><Search size={17} strokeWidth={1.5} /></button>
            <button aria-label="Account placeholder"><UserRound size={17} strokeWidth={1.5} /></button>
            <button onClick={openCart} aria-label={`Shopping bag, ${count} items`} className="relative"><ShoppingBag size={17} strokeWidth={1.5} />{count > 0 && <span className="absolute -right-2 -top-2 flex h-4 w-4 items-center justify-center rounded-full bg-gold text-[9px] text-ivory">{count}</span>}</button>
            <button onClick={() => setMenuOpen(true)} aria-label="Open menu" className="lg:hidden"><Menu size={20} strokeWidth={1.5} /></button>
          </div>
        </div>
        <div className={`overflow-hidden border-t border-charcoal/10 bg-ivory/95 transition-all duration-500 ${searchOpen ? 'max-h-20' : 'max-h-0'}`}>
          <div className="container-x py-3"><input autoFocus={searchOpen} type="search" placeholder="Search the collection" className="w-full border-b border-charcoal/20 bg-transparent py-2 text-sm outline-none placeholder:text-muted/70 focus:border-burgundy" aria-label="Search the collection" /></div>
        </div>
      </header>
      <div className={`fixed inset-0 z-[150] bg-burgundy-deep text-ivory transition-all duration-500 lg:hidden ${menuOpen ? 'visible opacity-100' : 'invisible opacity-0'}`} role="dialog" aria-modal="true" aria-label="Mobile menu">
        <div className="flex items-center justify-between px-6 py-5"><div className="flex items-center gap-3"><img src="/images/zarokha-logo.png" alt="" className="h-9 w-9 object-cover" /><span className="font-serif text-xl tracking-[0.24em]">ZAROKHA</span></div><button onClick={() => setMenuOpen(false)} aria-label="Close menu"><X size={22} strokeWidth={1.5} /></button></div>
        <nav className={`mt-12 flex flex-col gap-1 px-6 transition-all delay-100 duration-500 ${menuOpen ? 'translate-y-0 opacity-100' : 'translate-y-5 opacity-0'}`} aria-label="Mobile">
          {LINKS.map((link, index) => <Link key={link.to} to={link.to} className="border-b border-ivory/15 py-4 font-serif text-4xl font-light"><span className="mr-4 text-xs text-ivory/40">0{index + 1}</span>{link.label}</Link>)}
          <Link to="/collections/signature" className="btn-primary mt-8 w-full bg-gold hover:bg-champagne hover:text-burgundy-deep">Explore the collection</Link>
        </nav>
      </div>
      <CartDrawer />
    </>
  );
}
