import React from 'react';
import { Link } from 'react-router-dom';
import {
  MapPin,
  Phone,
  Clock,
  UtensilsCrossed,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';

export const Footer: React.FC = () => {
  const { settings } = useApp();

  return (
    <footer className="bg-[#171717] text-white">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2.5">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#C49A52]/40 bg-white/5 text-[#C49A52]">
                <UtensilsCrossed className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-serif text-2xl font-bold text-white">
                  {settings.restaurantName}
                </h3>
                <p className="text-[11px] tracking-widest text-[#C49A52] uppercase">
                  {settings.tagline}
                </p>
              </div>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-white/70">
              Celebrating authentic Andhra, Hyderabadi, North Indian, Mughlai,
              Seafood, and Indo-Chinese culinary traditions in the heart of
              Nizamabad.
            </p>
            <div className="mt-5 flex items-center gap-3">
              <a
                href="#instagram"
                onClick={(e) => e.preventDefault()}
                aria-label="Instagram"
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 text-white/75 transition hover:border-[#C49A52] hover:text-[#C49A52]"
              >
                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                </svg>
              </a>
              <a
                href="#facebook"
                onClick={(e) => e.preventDefault()}
                aria-label="Facebook"
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 text-white/75 transition hover:border-[#C49A52] hover:text-[#C49A52]"
              >
                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Quick Navigation */}
          <div>
            <h4 className="text-xs font-semibold tracking-widest text-[#C49A52] uppercase">
              Explore
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm text-white/75">
              <li>
                <Link to="/" className="transition hover:text-white">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/menu" className="transition hover:text-white">
                  Digital Menu
                </Link>
              </li>
              <li>
                <Link to="/track-order" className="transition hover:text-white">
                  Track Your Order
                </Link>
              </li>
              <li>
                <Link to="/about" className="transition hover:text-white">
                  Our Story
                </Link>
              </li>
              <li>
                <Link to="/contact" className="transition hover:text-white">
                  Contact &amp; Location
                </Link>
              </li>
            </ul>
          </div>

          {/* Opening Hours */}
          <div>
            <h4 className="text-xs font-semibold tracking-widest text-[#C49A52] uppercase">
              Opening Hours
            </h4>
            <div className="mt-4 space-y-3 text-sm text-white/75">
              <div className="flex items-start gap-2.5">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#C49A52]" />
                <div>
                  <p className="font-medium text-white">Monday – Friday</p>
                  <p>{settings.openingHours.weekdays}</p>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#C49A52]" />
                <div>
                  <p className="font-medium text-white">Saturday – Sunday</p>
                  <p>{settings.openingHours.weekends}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Location */}
          <div>
            <h4 className="text-xs font-semibold tracking-widest text-[#C49A52] uppercase">
              Visit Us
            </h4>
            <div className="mt-4 space-y-3 text-sm text-white/75">
              <div className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#C49A52]" />
                <p className="leading-relaxed">{settings.address}</p>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-[#C49A52]" />
                <a
                  href={`tel:${settings.phone}`}
                  className="transition hover:text-white"
                >
                  {settings.phone}
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-xs text-white/55 sm:flex-row">
          <p>
            © {new Date().getFullYear()} {settings.restaurantName}. Interactive
            Ordering UI Demo.
          </p>
          <p className="text-[#C49A52]/90">{settings.demoPricingNotice}</p>
        </div>
      </div>
    </footer>
  );
};
