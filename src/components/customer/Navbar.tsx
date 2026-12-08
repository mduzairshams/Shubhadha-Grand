import React, { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Menu, ShoppingBag, X, UtensilsCrossed, MapPin } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export const Navbar: React.FC = () => {
  const { cartCount, setIsCartOpen, settings, tableNumber } = useApp();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { to: '/', label: 'Home' },
    { to: '/menu', label: 'Menu' },
    { to: '/track-order', label: 'Track Order' },
    { to: '/about', label: 'About' },
    { to: '/contact', label: 'Contact' },
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-[#171717]/8 bg-[#FAF7F0]/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:h-20 sm:px-6 lg:px-8">
        {/* Brand */}
        <Link
          to="/"
          className="flex items-center gap-2.5 focus:outline-none"
          onClick={() => setMobileMenuOpen(false)}
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#171717] text-[#C49A52] shadow-sm sm:h-11 sm:w-11">
            <UtensilsCrossed className="h-5 w-5" />
          </div>
          <div>
            <span className="block font-serif text-xl font-bold tracking-tight text-[#171717] sm:text-2xl">
              {settings.restaurantName}
            </span>
            <span className="hidden items-center gap-1 text-[10px] font-medium tracking-widest text-[#6B6661] uppercase sm:flex">
              <MapPin className="h-2.5 w-2.5 text-[#C49A52]" />
              Nizamabad • Family Dining
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-7 lg:flex">
          {navLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === '/'}
              className={({ isActive }) =>
                `relative py-1 text-sm font-medium transition-colors ${
                  isActive
                    ? 'text-[#651F2B] font-semibold'
                    : 'text-[#171717]/80 hover:text-[#651F2B]'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  {link.label}
                  {isActive && (
                    <span className="absolute inset-x-0 -bottom-0.5 h-0.5 rounded-full bg-[#C49A52]" />
                  )}
                </>
              )}
            </NavLink>
          ))}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2.5 sm:gap-3">
          {tableNumber && (
            <span className="hidden items-center rounded-xl border border-[#C49A52]/40 bg-white px-3 py-2 text-xs font-bold text-[#651F2B] sm:inline-flex">
              {tableNumber}
            </span>
          )}
          <button
            onClick={() => setIsCartOpen(true)}
            className="relative flex h-11 items-center gap-2 rounded-xl border border-[#171717]/12 bg-white px-3.5 text-sm font-semibold text-[#171717] shadow-xs transition hover:border-[#C49A52] hover:bg-[#FAF7F0]"
            aria-label="Open order cart"
          >
            <ShoppingBag className="h-4.5 w-4.5 text-[#651F2B]" />
            <span className="hidden sm:inline">Cart</span>
            {cartCount > 0 && (
              <span className="flex h-5 min-w-[1.25rem] items-center justify-center rounded-full bg-[#651F2B] px-1.5 text-[11px] font-bold text-white">
                {cartCount}
              </span>
            )}
          </button>

          <Link
            to="/menu"
            className="hidden h-11 items-center justify-center rounded-xl bg-[#651F2B] px-5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#7D2837] sm:inline-flex"
          >
            Order Now
          </Link>

          {/* Mobile Hamburger */}
          <button
            onClick={() => setMobileMenuOpen((v) => !v)}
            className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#171717]/12 bg-white text-[#171717] lg:hidden"
            aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="border-t border-[#171717]/8 bg-[#FAF7F0] px-4 py-4 shadow-lg lg:hidden animate-fade-in">
          <nav className="flex flex-col gap-1">
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === '/'}
                onClick={() => setMobileMenuOpen(false)}
                className={({ isActive }) =>
                  `rounded-xl px-4 py-3 text-base font-medium transition ${
                    isActive
                      ? 'bg-[#651F2B] text-white'
                      : 'text-[#171717] hover:bg-white'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
            <Link
              to="/cart"
              onClick={() => setMobileMenuOpen(false)}
              className="mt-2 flex items-center justify-between rounded-xl border border-[#171717]/10 bg-white px-4 py-3 text-base font-semibold text-[#171717]"
            >
              <span>View Full Cart</span>
              {cartCount > 0 && (
                <span className="rounded-full bg-[#C49A52] px-2.5 py-0.5 text-xs font-bold text-white">
                  {cartCount} items
                </span>
              )}
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
};
