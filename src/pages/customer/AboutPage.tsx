import React from 'react';
import { Link } from 'react-router-dom';
import { Award, Flame, HeartHandshake, UtensilsCrossed } from 'lucide-react';
import { FoodImage } from '../../components/common/FoodImage';

export const AboutPage: React.FC = () => {
  return (
    <div className="animate-fade-in">
      {/* Header */}
      <section className="bg-[#171717] py-16 text-white sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold tracking-widest text-[#C49A52] uppercase">
            Our Heritage &amp; Promise
          </p>
          <h1 className="mt-2 max-w-2xl font-serif text-4xl font-bold sm:text-5xl">
            A Family Table Built on Warmth and Culinary Craft
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-white/75 sm:text-base">
            Located in Vinayak Nagar on Hyderabad Road, Shubhadha Grand brings
            together the beloved flavours of Andhra, Telangana, Mughlai, North
            India, Seafood, and Indo-Chinese cuisine under one welcoming roof.
          </p>
        </div>
      </section>

      {/* Story */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <div className="overflow-hidden rounded-3xl">
            <FoodImage
              src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1000&q=80"
              alt="Shubhadha Grand Dining Room"
              className="aspect-[4/3] w-full object-cover"
            />
          </div>
          <div>
            <h2 className="font-serif text-3xl font-bold text-[#171717]">
              Designed for Nizamabad's Families &amp; Celebrations
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#6B6661] sm:text-base">
              Whether it is a weekday family dinner, a Sunday biryani feast, or
              a festive celebration with friends, Shubhadha Grand is crafted to
              make every guest feel at home.
            </p>
            <p className="mt-3 text-sm leading-relaxed text-[#6B6661] sm:text-base">
              Our chefs prepare spice blends fresh daily, marinate kebabs
              overnight for our charcoal tandoor, and seal every biryani handi
              with saffron and aromatic herbs.
            </p>

            <div className="mt-8 grid grid-cols-2 gap-4">
              {[
                { icon: Flame, label: '23+ Menu Categories' },
                { icon: UtensilsCrossed, label: '20 Dining Tables' },
                { icon: HeartHandshake, label: 'Family Hospitality' },
                { icon: Award, label: 'Freshly Prepared Daily' },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="flex items-center gap-3 rounded-2xl border border-[#171717]/8 bg-white p-4"
                >
                  <stat.icon className="h-5 w-5 shrink-0 text-[#C49A52]" />
                  <span className="text-xs font-semibold text-[#171717] sm:text-sm">
                    {stat.label}
                  </span>
                </div>
              ))}
            </div>

            <div className="mt-8">
              <Link
                to="/menu"
                className="inline-flex h-12 items-center rounded-xl bg-[#651F2B] px-6 text-sm font-semibold text-white transition hover:bg-[#7D2837]"
              >
                Explore Our Digital Menu
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
