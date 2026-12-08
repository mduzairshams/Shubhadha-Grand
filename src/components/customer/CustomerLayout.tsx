import React, { useEffect } from 'react';
import { Link, Outlet, useLocation, useSearchParams } from 'react-router-dom';
import { MessageCircle, ShoppingBag, ArrowRight } from 'lucide-react';
import { Navbar } from './Navbar';
import { Footer } from './Footer';
import { CartDrawer } from './CartDrawer';
import { ScrollToTop } from '../common/ScrollToTop';
import { useApp } from '../../context/AppContext';

export const CustomerLayout: React.FC = () => {
  const { cartCount, cartSubtotal, settings, setTableNumber } = useApp();
  const { pathname } = useLocation();
  const [searchParams] = useSearchParams();

  useEffect(() => {
    const qrTable = searchParams.get('table');
    if (qrTable) {
      setTableNumber(qrTable);
    }
  }, [searchParams, setTableNumber]);
  const hideStickyCartBar =
    pathname === '/cart' ||
    pathname === '/checkout' ||
    pathname === '/order-success';

  const showStickyBar = cartCount > 0 && !hideStickyCartBar;

  return (
    <div className="flex min-h-screen flex-col bg-[#FAF7F0] text-[#171717]">
      <Navbar />
      <main className={`flex-1 ${showStickyBar ? 'pb-20 md:pb-0' : ''}`}>
        <Outlet />
      </main>
      <Footer />
      <CartDrawer />
      <ScrollToTop />

      {/* Floating WhatsApp Contact Icon */}
      <a
        href={`https://wa.me/${settings.whatsapp.replace(/[^0-9]/g, '')}`}
        target="_blank"
        rel="noreferrer"
        aria-label="Chat on WhatsApp"
        className={`fixed right-4 z-40 flex h-12 w-12 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg transition hover:scale-105 hover:bg-[#20BD5A] md:bottom-6 md:right-6 ${
          showStickyBar ? 'bottom-20' : 'bottom-5'
        }`}
      >
        <MessageCircle className="h-6 w-6" />
      </a>

      {/* Sticky Mobile Cart Summary Bar */}
      {showStickyBar && (
        <div className="fixed inset-x-0 bottom-0 z-40 border-t border-[#C49A52]/30 bg-[#171717] px-4 py-3 text-white shadow-2xl md:hidden">
          <Link
            to="/cart"
            className="flex items-center justify-between gap-3"
          >
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#C49A52]/20 text-[#C49A52]">
                <ShoppingBag className="h-5 w-5" />
              </div>
              <div>
                <p className="text-xs font-medium text-white/75">
                  {cartCount} {cartCount === 1 ? 'item' : 'items'} added
                </p>
                <p className="text-sm font-bold text-white">
                  ₹{cartSubtotal}{' '}
                  <span className="text-[11px] font-normal text-white/60">
                    + GST
                  </span>
                </p>
              </div>
            </div>
            <span className="inline-flex items-center gap-1.5 rounded-xl bg-[#651F2B] px-4 py-2.5 text-xs font-semibold text-white">
              View Cart
              <ArrowRight className="h-3.5 w-3.5" />
            </span>
          </Link>
        </div>
      )}
    </div>
  );
};
