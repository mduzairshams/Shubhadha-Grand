import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Award,
  Clock,
  Flame,
  MapPin,
  Phone,
  ShieldCheck,
  Sparkles,
  Star,
  Users,
  Utensils,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { FoodCard } from '../../components/customer/FoodCard';
import { FoodImage } from '../../components/common/FoodImage';

const FEATURED_CATEGORIES = [
  {
    name: 'Biryani',
    menuCategory: 'Non-Veg Biryani',
    subtitle: 'Royal Dum & Fry Piece',
    image:
      'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=700&q=80',
  },
  {
    name: 'Starters',
    menuCategory: 'Chicken Starters',
    subtitle: 'Crisp Andhra Classics',
    image:
      'https://images.unsplash.com/photo-1610057099443-fde8c4d50f91?auto=format&fit=crop&w=700&q=80',
  },
  {
    name: 'Kebabs',
    menuCategory: 'Non-Veg Kebabs',
    subtitle: 'Charcoal Tandoor',
    image:
      'https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?auto=format&fit=crop&w=700&q=80',
  },
  {
    name: 'Curries',
    menuCategory: 'Chicken Curries',
    subtitle: 'Mughlai & North Indian',
    image:
      'https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?auto=format&fit=crop&w=700&q=80',
  },
  {
    name: 'Chinese',
    menuCategory: 'Non-Veg Chinese',
    subtitle: 'Wok-Tossed Specials',
    image:
      'https://images.unsplash.com/photo-1585032226651-759b368d7246?auto=format&fit=crop&w=700&q=80',
  },
  {
    name: 'Seafood',
    menuCategory: 'Seafood Starters',
    subtitle: 'Apollo Fish & Prawns',
    image:
      'https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?auto=format&fit=crop&w=700&q=80',
  },
  {
    name: 'Desserts',
    menuCategory: 'Desserts and Beverages',
    subtitle: 'Coolers & Sweets',
    image:
      'https://images.unsplash.com/photo-1563805042-7684c019e1cb?auto=format&fit=crop&w=700&q=80',
  },
];

const SIGNATURE_IDS = [
  'biryani-shubhadha-special',
  'biryani-chicken-65',
  'biryani-mutton-fry-piece',
  'starter-apollo-fish',
  'starter-chicken-majestic',
  'platter-shubhadha-nonveg',
];

const SAMPLE_TESTIMONIALS = [
  {
    name: 'Srinivas Rao',
    context: 'Family Dinner • Sample Testimonial',
    quote:
      'The Shubhadha Special Boneless Biryani and Apollo Fish are consistently outstanding. Warm hospitality and great seating for large family gatherings.',
  },
  {
    name: 'Meghana Kulkarni',
    context: 'Weekend Lunch • Sample Testimonial',
    quote:
      'Clean, calm ambience right on Hyderabad Road. Scanning the table QR and ordering directly made our lunch with kids effortless.',
  },
  {
    name: 'Arjun Goud',
    context: 'Takeaway Guest • Sample Testimonial',
    quote:
      'Mutton Fry Piece Biryani and Chicken Majestic are our go-to weekend favourites in Nizamabad. Always packed hot and fresh.',
  },
];

const GALLERY_IMAGES = [
  {
    src: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=900&q=80',
    caption: 'Saffron Hyderabadi Dum Biryani',
  },
  {
    src: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=900&q=80',
    caption: 'Signature Non-Veg Grill Platter',
  },
  {
    src: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=900&q=80',
    caption: 'Warm Family Dining Hall',
  },
  {
    src: 'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?auto=format&fit=crop&w=900&q=80',
    caption: 'Rich Mughlai & North Indian Curries',
  },
];

export const HomePage: React.FC = () => {
  const { menu, settings } = useApp();

  const signatureDishes = SIGNATURE_IDS.map((id) =>
    menu.find((m) => m.id === id)
  ).filter((x): x is NonNullable<typeof x> => x !== undefined);

  const bestSellers = menu
    .filter((m) => m.isBestSeller && !SIGNATURE_IDS.includes(m.id))
    .slice(0, 4);

  return (
    <div className="animate-fade-in">
      {/* 1. HERO SECTION */}
      <section className="relative min-h-[78vh] overflow-hidden bg-[#171717] text-white sm:min-h-[82vh]">
        <img
          src="https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=1800&q=85"
          alt="Shubhadha Grand Signature Biryani Platter"
          className="absolute inset-0 h-full w-full object-cover object-center opacity-55"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#171717] via-[#171717]/65 to-[#171717]/40" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#171717]/90 via-[#171717]/45 to-transparent" />

        <div className="relative mx-auto flex min-h-[78vh] max-w-7xl flex-col justify-center px-4 py-16 sm:min-h-[82vh] sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#C49A52]/40 bg-[#171717]/70 px-4 py-1.5 text-xs font-medium tracking-widest text-[#C49A52] uppercase backdrop-blur-xs">
              <Sparkles className="h-3.5 w-3.5" />
              Vinayak Nagar, Nizamabad
            </div>

            <h1 className="mt-6 font-serif text-4xl font-bold leading-[1.08] tracking-tight text-white sm:text-6xl lg:text-7xl">
              An Experience Beyond Every Meal.
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-white/85 sm:text-lg">
              Discover the rich flavours of India, crafted with passion and
              served with warmth at Shubhadha Grand.
            </p>

            <div className="mt-8 flex flex-col gap-3.5 sm:flex-row sm:items-center">
              <Link
                to="/menu"
                className="inline-flex h-13 items-center justify-center gap-2 rounded-xl bg-[#651F2B] px-7 text-sm font-semibold text-white shadow-lg transition hover:bg-[#7D2837]"
              >
                Explore Our Menu
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/menu?bestseller=true"
                className="inline-flex h-13 items-center justify-center gap-2 rounded-xl border border-[#C49A52]/60 bg-[#171717]/60 px-7 text-sm font-semibold text-[#FAF7F0] backdrop-blur-xs transition hover:bg-[#C49A52] hover:text-[#171717]"
              >
                Order Now
              </Link>
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-6 border-t border-white/15 pt-6 text-xs text-white/75 sm:text-sm">
              <div className="flex items-center gap-2">
                <Utensils className="h-4 w-4 text-[#C49A52]" />
                <span>Andhra • Mughlai • North Indian • Chinese</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="h-4 w-4 text-[#C49A52]" />
                <span>Open Daily {settings.openingHours.weekdays}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. FEATURED CATEGORIES */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="text-xs font-semibold tracking-widest text-[#C49A52] uppercase">
              Culinary Spectrum
            </p>
            <h2 className="mt-1 font-serif text-3xl font-bold text-[#171717] sm:text-4xl">
              Explore by Category
            </h2>
          </div>
          <Link
            to="/menu"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#651F2B] transition hover:text-[#7D2837]"
          >
            Full Menu
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="no-scrollbar mt-7 flex gap-4 overflow-x-auto pb-2 sm:grid sm:grid-cols-3 sm:overflow-visible lg:grid-cols-7">
          {FEATURED_CATEGORIES.map((cat) => (
            <Link
              key={cat.name}
              to={`/menu?category=${encodeURIComponent(cat.menuCategory)}`}
              className="group relative w-36 shrink-0 overflow-hidden rounded-2xl border border-[#171717]/8 bg-white shadow-xs transition hover:-translate-y-1 hover:shadow-md sm:w-auto"
            >
              <div className="aspect-[4/4.2] w-full overflow-hidden bg-[#EFEAE0]">
                <FoodImage
                  src={cat.image}
                  alt={cat.name}
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-108"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#171717]/85 via-[#171717]/20 to-transparent" />
              </div>
              <div className="absolute inset-x-0 bottom-0 p-3 text-white">
                <h3 className="font-serif text-lg font-bold leading-tight">
                  {cat.name}
                </h3>
                <p className="mt-0.5 text-[11px] text-white/75">
                  {cat.subtitle}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 3. SIGNATURE DISHES */}
      <section className="border-y border-[#171717]/6 bg-white py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold tracking-widest text-[#C49A52] uppercase">
                House Favourites
              </p>
              <h2 className="mt-1 font-serif text-3xl font-bold text-[#171717] sm:text-4xl">
                Signature Creations
              </h2>
              <p className="mt-2 max-w-xl text-sm text-[#6B6661]">
                Iconic recipes that define Shubhadha Grand across Nizamabad —
                from slow-cooked saffron dum biryanis to crisp Andhra starters.
              </p>
            </div>
            <p className="text-xs font-medium text-[#6B6661]">
              {settings.demoPricingNotice}
            </p>
          </div>

          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {signatureDishes.map((dish) => (
              <FoodCard key={dish.id} item={dish} />
            ))}
          </div>
        </div>
      </section>

      {/* 4. WHY CHOOSE SHUBHADHA GRAND */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <div className="text-center">
          <p className="text-xs font-semibold tracking-widest text-[#C49A52] uppercase">
            The Shubhadha Standard
          </p>
          <h2 className="mt-1 font-serif text-3xl font-bold text-[#171717] sm:text-4xl">
            Why Families Choose Shubhadha Grand
          </h2>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {[
            {
              icon: Flame,
              title: 'Authentic Dum & Spices',
              desc: 'Hand-roasted whole spices, aged basmati, and slow-sealed dum cooking for unmistakable aroma.',
            },
            {
              icon: Users,
              title: 'Welcoming Family Dining',
              desc: 'Spacious, comfortable seating designed for memorable family dinners and celebrations.',
            },
            {
              icon: ShieldCheck,
              title: 'Fresh & Hygienic Kitchen',
              desc: 'Locally sourced produce, fresh river fish, and rigorous kitchen hygiene standards.',
            },
            {
              icon: Award,
              title: 'Effortless Table Ordering',
              desc: 'Browse the live digital menu, customize spice notes, and track your order from your table.',
            },
          ].map((item) => (
            <div
              key={item.title}
              className="rounded-2xl border border-[#171717]/8 bg-white p-6 shadow-xs transition hover:border-[#C49A52]/40"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#FAF7F0] text-[#651F2B]">
                <item.icon className="h-6 w-6" />
              </div>
              <h3 className="mt-4 font-serif text-xl font-semibold text-[#171717]">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#6B6661]">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 5. OUR FOOD PHILOSOPHY */}
      <section className="bg-[#171717] py-14 text-white lg:py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div className="relative overflow-hidden rounded-3xl">
            <FoodImage
              src="https://images.unsplash.com/photo-1589302168068-964664d93dc0?auto=format&fit=crop&w=1000&q=80"
              alt="Shubhadha Grand Culinary Craft"
              className="aspect-[4/3] w-full object-cover"
            />
            <div className="absolute bottom-4 left-4 rounded-xl border border-[#C49A52]/30 bg-[#171717]/85 px-4 py-2.5 backdrop-blur-xs">
              <p className="text-xs font-semibold tracking-wider text-[#C49A52] uppercase">
                Crafted Fresh to Order
              </p>
              <p className="text-xs text-white/80">
                Andhra • Mughlai • Tandoor • Coastal
              </p>
            </div>
          </div>

          <div>
            <p className="text-xs font-semibold tracking-widest text-[#C49A52] uppercase">
              Our Food Philosophy
            </p>
            <h2 className="mt-2 font-serif text-3xl font-bold leading-tight text-white sm:text-4xl">
              Honest Ingredients. Timeless Recipes. Warm Hospitality.
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-white/75 sm:text-base">
              At Shubhadha Grand, every dish begins with respect for regional
              tradition — whether it is the fiery curry-leaf tempering of our
              Andhra starters, the saffron-scented steam of our Hyderabadi
              biryani, or the smoky char of our clay tandoor.
            </p>
            <p className="mt-3 text-sm leading-relaxed text-white/75 sm:text-base">
              We believe great food brings generations together around one
              table, without compromise on quality, portion generosity, or
              warmth.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                to="/about"
                className="inline-flex h-11 items-center gap-2 rounded-xl border border-[#C49A52] px-5 text-sm font-semibold text-[#C49A52] transition hover:bg-[#C49A52] hover:text-[#171717]"
              >
                Read Our Story
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/menu"
                className="inline-flex h-11 items-center gap-2 rounded-xl bg-[#651F2B] px-5 text-sm font-semibold text-white transition hover:bg-[#7D2837]"
              >
                Order Now
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 6. BEST SELLERS */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="text-xs font-semibold tracking-widest text-[#C49A52] uppercase">
              Guest Favourites
            </p>
            <h2 className="mt-1 font-serif text-3xl font-bold text-[#171717] sm:text-4xl">
              Most Ordered Best Sellers
            </h2>
          </div>
          <Link
            to="/menu?bestseller=true"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#651F2B]"
          >
            See All
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {bestSellers.map((dish) => (
            <FoodCard key={dish.id} item={dish} />
          ))}
        </div>
      </section>

      {/* 7. SAMPLE GUEST TESTIMONIALS */}
      <section className="border-y border-[#171717]/6 bg-white py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <span className="inline-block rounded-full border border-[#C49A52]/40 bg-[#FAF7F0] px-3.5 py-1 text-[11px] font-semibold tracking-wider text-[#A67E38] uppercase">
              Sample Guest Testimonials (Demo)
            </span>
            <h2 className="mt-3 font-serif text-3xl font-bold text-[#171717] sm:text-4xl">
              Moments Shared at Our Tables
            </h2>
          </div>

          <div className="mt-9 grid gap-5 md:grid-cols-3">
            {SAMPLE_TESTIMONIALS.map((review) => (
              <div
                key={review.name}
                className="flex flex-col justify-between rounded-2xl border border-[#171717]/8 bg-[#FAF7F0] p-6"
              >
                <div>
                  <div className="flex gap-1 text-[#C49A52]">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-current" />
                    ))}
                  </div>
                  <p className="mt-4 text-sm leading-relaxed text-[#171717]/85">
                    "{review.quote}"
                  </p>
                </div>
                <div className="mt-5 border-t border-[#171717]/8 pt-4">
                  <p className="text-sm font-semibold text-[#171717]">
                    {review.name}
                  </p>
                  <p className="text-xs text-[#6B6661]">{review.context}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. RESTAURANT GALLERY */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <div>
          <p className="text-xs font-semibold tracking-widest text-[#C49A52] uppercase">
            Visual Taste
          </p>
          <h2 className="mt-1 font-serif text-3xl font-bold text-[#171717] sm:text-4xl">
            From Our Kitchen &amp; Dining Hall
          </h2>
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {GALLERY_IMAGES.map((img) => (
            <div
              key={img.caption}
              className="group relative overflow-hidden rounded-2xl bg-[#EFEAE0]"
            >
              <FoodImage
                src={img.src}
                alt={img.caption}
                className="aspect-[4/3] w-full object-cover transition duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
              <p className="absolute bottom-3 left-3.5 right-3.5 text-sm font-medium text-white">
                {img.caption}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 8.5 PROMOTIONAL GAME BANNER */}
      <section className="mx-auto max-w-7xl px-4 pb-12 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center justify-between gap-5 rounded-3xl border border-[#C49A52]/35 bg-[#171717] px-6 py-7 text-white sm:flex-row sm:px-9">
          <div className="text-center sm:text-left">
            <p className="text-[11px] font-semibold tracking-widest text-[#C49A52] uppercase">
              Restaurant Mini-Game
            </p>
            <h3 className="mt-1 font-serif text-2xl font-bold sm:text-3xl">
              Mirchi Catch Challenge 🌶️
            </h3>
            <p className="mt-1 text-xs text-white/75 sm:text-sm">
              How long can you survive the spice? Catch green chillies and dodge
              the red ones while dining at Shubhadha Grand!
            </p>
          </div>
          <Link
            to="/mirchi-catch"
            className="inline-flex h-11 shrink-0 items-center gap-2 rounded-xl bg-[#C49A52] px-6 text-sm font-bold text-[#171717] transition hover:bg-[#D4AD66]"
          >
            Play Now 🌶️
          </Link>
        </div>
      </section>

      {/* 9. OPENING HOURS & LOCATION */}
      <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8">
        <div className="overflow-hidden rounded-3xl border border-[#171717]/10 bg-white shadow-sm">
          <div className="grid lg:grid-cols-2">
            <div className="p-7 sm:p-10">
              <p className="text-xs font-semibold tracking-widest text-[#C49A52] uppercase">
                Visit Shubhadha Grand
              </p>
              <h2 className="mt-2 font-serif text-3xl font-bold text-[#171717]">
                Dine With Us in Nizamabad
              </h2>
              <div className="mt-6 space-y-4 text-sm text-[#6B6661]">
                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#651F2B]" />
                  <p>{settings.address}</p>
                </div>
                <div className="flex items-start gap-3">
                  <Clock className="mt-0.5 h-5 w-5 shrink-0 text-[#651F2B]" />
                  <div>
                    <p className="font-semibold text-[#171717]">
                      Opening Hours
                    </p>
                    <p>Mon – Fri: {settings.openingHours.weekdays}</p>
                    <p>Sat – Sun: {settings.openingHours.weekends}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Phone className="h-5 w-5 shrink-0 text-[#651F2B]" />
                  <p className="font-medium text-[#171717]">{settings.phone}</p>
                </div>
              </div>

              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  to="/menu"
                  className="inline-flex h-11 items-center gap-2 rounded-xl bg-[#651F2B] px-5 text-sm font-semibold text-white transition hover:bg-[#7D2837]"
                >
                  Order Online / Table QR
                </Link>
                <Link
                  to="/contact"
                  className="inline-flex h-11 items-center gap-2 rounded-xl border border-[#171717]/15 px-5 text-sm font-semibold text-[#171717] transition hover:bg-[#FAF7F0]"
                >
                  Directions &amp; Contact
                </Link>
              </div>
            </div>

            <div className="relative min-h-[260px] bg-[#171717]">
              <FoodImage
                src="https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=1000&q=80"
                alt="Shubhadha Grand Dining Experience"
                className="h-full w-full object-cover opacity-80"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#171717]/80 via-transparent to-transparent" />
              <div className="absolute bottom-5 left-5 right-5 rounded-2xl border border-white/15 bg-[#171717]/80 p-4 text-white backdrop-blur-xs">
                <p className="text-xs font-semibold tracking-wider text-[#C49A52] uppercase">
                  Hyderabad Road Landmark
                </p>
                <p className="mt-1 text-sm text-white/90">
                  New Housing Board, Vinayak Nagar, Nizamabad – 503003
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
