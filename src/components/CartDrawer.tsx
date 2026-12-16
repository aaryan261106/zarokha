import { Minus, Plus, Trash2, X } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useCart } from '@/context/CartContext';

export default function CartDrawer() {
  const { items, isOpen, closeCart, removeItem, updateQuantity, total } = useCart();
  return (
    <div className={`fixed inset-0 z-[180] transition-all duration-500 ${isOpen ? 'visible' : 'invisible'}`} aria-hidden={!isOpen}>
      <div className={`absolute inset-0 bg-burgundy-deep/60 backdrop-blur-sm transition-opacity duration-500 ${isOpen ? 'opacity-100' : 'opacity-0'}`} onClick={closeCart} />
      <aside className={`absolute right-0 top-0 flex h-full w-full max-w-md flex-col bg-ivory shadow-2xl transition-transform duration-500 ease-out ${isOpen ? 'translate-x-0' : 'translate-x-full'}`} role="dialog" aria-label="Shopping bag">
        <div className="flex items-center justify-between border-b border-charcoal/10 px-6 py-5">
          <div><p className="eyebrow">ZAROKHA</p><h2 className="mt-1 font-serif text-2xl">Your bag</h2></div>
          <button onClick={closeCart} aria-label="Close bag"><X size={20} strokeWidth={1.5} /></button>
        </div>
        {items.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-6 px-6 text-center">
            <p className="font-serif text-2xl text-muted">Your bag is quiet.</p>
            <Link to="/shop" onClick={closeCart} className="btn-primary">Continue shopping</Link>
          </div>
        ) : (
          <>
            <ul className="flex-1 divide-y divide-charcoal/10 overflow-y-auto px-6">
              {items.map((item) => (
                <li key={item.id} className="flex gap-4 py-5">
                  <img src={item.image} alt="" className="h-24 w-20 object-cover" />
                  <div className="min-w-0 flex-1">
                    <p className="font-serif text-lg leading-none">{item.product}</p>
                    <p className="mt-2 text-xs text-muted">{item.color}{item.size ? ` · ${item.size}` : ''}</p>
                    <div className="mt-4 flex items-center gap-3">
                      <button onClick={() => updateQuantity(item.id, item.quantity - 1)} aria-label="Decrease quantity" className="flex h-7 w-7 items-center justify-center border border-charcoal/20"><Minus size={12} /></button>
                      <span className="w-5 text-center text-xs">{item.quantity}</span>
                      <button onClick={() => updateQuantity(item.id, item.quantity + 1)} aria-label="Increase quantity" className="flex h-7 w-7 items-center justify-center border border-charcoal/20"><Plus size={12} /></button>
                    </div>
                  </div>
                  <div className="flex flex-col items-end justify-between gap-4">
                    <p className="whitespace-nowrap text-xs">{item.priceLabel}</p>
                    <button onClick={() => removeItem(item.id)} aria-label="Remove item" className="text-muted hover:text-burgundy"><Trash2 size={15} strokeWidth={1.5} /></button>
                  </div>
                </li>
              ))}
            </ul>
            <div className="border-t border-charcoal/10 px-6 py-6">
              <div className="mb-2 flex items-center justify-between text-sm"><span className="text-muted">Subtotal</span><span>{total === null ? 'To be announced' : `$${total}`}</span></div>
              <p className="mb-5 text-xs leading-relaxed text-muted">Your selection is saved. Pricing and checkout details will be available with the collection release.</p>
              <button className="btn-primary w-full" disabled>Checkout — opening soon</button>
            </div>
          </>
        )}
      </aside>
    </div>
  );
}
