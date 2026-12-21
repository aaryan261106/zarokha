import { useEffect } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { initSmoothScroll, ScrollTrigger } from '@/animations/gsap';
import { CartProvider } from '@/context/CartContext';
import Preloader from '@/components/Preloader';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import CustomCursor from '@/components/CustomCursor';
import Home from '@/pages/Home';
import Shop from '@/pages/Products';
import Collections from '@/pages/Collections';
import Collection from '@/pages/Collection';
import ProductDetails from '@/pages/ProductDetails';
import OurStory from '@/pages/Company';
import Contact from '@/pages/Support';

function ScrollManager() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
    const timer = window.setTimeout(() => ScrollTrigger.refresh(), 100);
    return () => window.clearTimeout(timer);
  }, [pathname]);
  return null;
}

export default function App() {
  useEffect(() => {
    initSmoothScroll();
  }, []);
  return (
    <BrowserRouter>
      <CartProvider>
        <Preloader />
        <CustomCursor />
        <ScrollManager />
        <Navbar />
        <main className="overflow-hidden">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/shop" element={<Shop />} />
            <Route path="/collections" element={<Collections />} />
            <Route path="/collections/:slug" element={<Collection />} />
            <Route path="/products/:slug" element={<ProductDetails />} />
            <Route path="/our-story" element={<OurStory />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="*" element={<Home />} />
          </Routes>
        </main>
        <Footer />
      </CartProvider>
    </BrowserRouter>
  );
}
