import { useState } from 'react';
import { ArrowRight, Instagram, Mail, Twitter } from 'lucide-react';
import { Link } from 'react-router-dom';

const columns = [
  { title: 'Shop', links: [{ label: 'All pieces', to: '/shop' }, { label: 'Outerwear', to: '/collections/outerwear' }, { label: 'Jackets', to: '/collections/jackets' }] },
  { title: 'Collections', links: [{ label: 'Signature', to: '/collections/signature' }, { label: 'Everyday Essentials', to: '/collections/everyday-essentials' }, { label: 'View all', to: '/collections' }] },
  { title: 'ZAROKHA', links: [{ label: 'Our Story', to: '/our-story' }, { label: 'Contact', to: '/contact' }, { label: 'Shipping & Returns', to: '/contact' }] },
];

export default function Footer() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'error' | 'done'>('idle');
  const subscribe = () => {
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { setStatus('error'); return; }
    setStatus('done'); setEmail('');
  };
  return (
    <footer className="bg-burgundy-deep text-ivory">
      <div className="container-x grid gap-16 py-20 lg:grid-cols-[1.25fr_2fr] lg:py-24">
        <div>
          <div className="flex items-center gap-3"><img src="/images/zarokha-logo.png" alt="ZAROKHA peacock emblem" className="h-14 w-14 object-cover" /><div><p className="font-serif text-3xl tracking-[0.24em]">ZAROKHA</p><p className="mt-1 text-[9px] uppercase tracking-widest2 text-champagne/70">The Art of Understatement</p></div></div>
          <p className="mt-8 max-w-sm font-serif text-2xl font-light leading-snug text-champagne">Quietly distinct clothing for those who let their presence speak.</p>
          <div className="mt-8 flex gap-5 text-champagne/70"><a href="#" aria-label="Instagram" className="hover:text-ivory"><Instagram size={17} strokeWidth={1.5} /></a><a href="#" aria-label="Twitter" className="hover:text-ivory"><Twitter size={17} strokeWidth={1.5} /></a><a href="mailto:contact@zarokha.com" aria-label="Email" className="hover:text-ivory"><Mail size={17} strokeWidth={1.5} /></a></div>
          <div className="mt-12 max-w-sm"><p className="eyebrow text-champagne/60">The quietly distinct</p><div className="mt-3 flex border-b border-champagne/30 focus-within:border-champagne"><input value={email} onChange={(event) => { setEmail(event.target.value); setStatus('idle'); }} onKeyDown={(event) => event.key === 'Enter' && subscribe()} type="email" placeholder="Your email address" className="w-full bg-transparent py-3 text-sm outline-none placeholder:text-champagne/45" aria-label="Email address" /><button onClick={subscribe} aria-label="Subscribe" className="text-champagne hover:text-ivory"><ArrowRight size={17} strokeWidth={1.5} /></button></div>{status === 'error' && <p className="mt-2 text-xs text-champagne">Please enter a valid email address.</p>}{status === 'done' && <p className="mt-2 text-xs text-champagne">Thank you. You are on the list.</p>}</div>
        </div>
        <div className="grid grid-cols-2 gap-10 sm:grid-cols-3">{columns.map((column) => <div key={column.title}><p className="text-[10px] uppercase tracking-widest2 text-champagne/60">{column.title}</p><ul className="mt-5 space-y-3">{column.links.map((link) => <li key={link.label}><Link to={link.to} className="text-sm text-ivory/75 transition-colors hover:text-ivory">{link.label}</Link></li>)}</ul></div>)}</div>
      </div>
      <div className="border-t border-champagne/15"><div className="container-x flex flex-col items-center justify-between gap-3 py-6 text-xs text-champagne/55 sm:flex-row"><p>© {new Date().getFullYear()} ZAROKHA. All rights reserved.</p><div className="flex gap-5"><span>Privacy Policy</span><span>Terms & Conditions</span></div></div></div>
    </footer>
  );
}
