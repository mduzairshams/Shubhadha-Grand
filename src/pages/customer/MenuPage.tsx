import React, { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  Search,
  Sparkles,
  SlidersHorizontal,
  X,
  Info,
  UtensilsCrossed,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { MENU_CATEGORIES, type MenuCategory } from '../../types';
import { FoodCard } from '../../components/customer/FoodCard';

type DietFilter = 'all' | 'veg' | 'nonveg';
type SortOption = 'featured' | 'price-asc' | 'price-desc';

export const MenuPage: React.FC = () => {
  const { menu, settings } = useApp();
  const [searchParams, setSearchParams] = useSearchParams();

  const initialCategory = searchParams.get('category') as MenuCategory | null;
  const initialBestSeller = searchParams.get('bestseller') === 'true';

  const [selectedCategory, setSelectedCategory] = useState<
    MenuCategory | 'All'
  >(
    initialCategory && MENU_CATEGORIES.includes(initialCategory)
      ? initialCategory
      : 'All'
  );
  const [searchQuery, setSearchQuery] = useState('');
  const [dietFilter, setDietFilter] = useState<DietFilter>('all');
  const [bestSellerOnly, setBestSellerOnly] = useState(initialBestSeller);
  const [sortBy, setSortBy] = useState<SortOption>('featured');
  const [isFiltering, setIsFiltering] = useState(false);

  useEffect(() => {
    const cat = searchParams.get('category') as MenuCategory | null;
    if (cat && MENU_CATEGORIES.includes(cat)) {
      setSelectedCategory(cat);
    }
    if (searchParams.get('bestseller') === 'true') {
      setBestSellerOnly(true);
    }
  }, [searchParams]);

  const handleSearchChange = (val: string) => {
    setSearchQuery(val);
    setIsFiltering(true);
    setTimeout(() => setIsFiltering(false), 180);
  };

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { All: menu.length };
    MENU_CATEGORIES.forEach((cat) => {
      counts[cat] = menu.filter((m) => m.category === cat).length;
    });
    return counts;
  }, [menu]);

  const filteredItems = useMemo(() => {
    let list = menu.filter((item) => {
      if (selectedCategory !== 'All' && item.category !== selectedCategory) {
        return false;
      }
      if (dietFilter === 'veg' && !item.isVeg) return false;
      if (dietFilter === 'nonveg' && item.isVeg) return false;
      if (bestSellerOnly && !item.isBestSeller) return false;
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        return (
          item.name.toLowerCase().includes(q) ||
          item.description.toLowerCase().includes(q) ||
          item.category.toLowerCase().includes(q)
        );
      }
      return true;
    });

    if (sortBy === 'price-asc') {
      list = [...list].sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-desc') {
      list = [...list].sort((a, b) => b.price - a.price);
    }

    return list;
  }, [menu, selectedCategory, dietFilter, bestSellerOnly, searchQuery, sortBy]);

  const resetFilters = () => {
    setSelectedCategory('All');
    setSearchQuery('');
    setDietFilter('all');
    setBestSellerOnly(false);
    setSortBy('featured');
    setSearchParams({});
  };

  const selectCategory = (cat: MenuCategory | 'All') => {
    setSelectedCategory(cat);
    if (cat === 'All') {
      searchParams.delete('category');
    } else {
      searchParams.set('category', cat);
    }
    setSearchParams(searchParams, { replace: true });
  };

  return (
    <div className="min-h-screen bg-[#FAF7F0] animate-fade-in">
      {/* Page Header */}
      <section className="bg-[#171717] py-10 text-white sm:py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-semibold tracking-widest text-[#C49A52] uppercase">
                Shubhadha Grand • Digital Menu
              </p>
              <h1 className="mt-1.5 font-serif text-3xl font-bold sm:text-5xl">
                Crafted for Every Palate
              </h1>
              <p className="mt-2 max-w-xl text-xs text-white/75 sm:text-sm">
                Explore {menu.length} dishes across {MENU_CATEGORIES.length}{' '}
                culinary categories — from Hyderabadi dum biryanis to coastal
                seafood and tandoori kebabs.
              </p>
            </div>
            <div className="inline-flex items-center gap-2 self-start rounded-xl border border-[#C49A52]/30 bg-white/5 px-3.5 py-2 text-xs text-[#C49A52] md:self-auto">
              <Info className="h-4 w-4 shrink-0" />
              <span>{settings.demoPricingNotice}</span>
            </div>
          </div>
        </div>
      </section>

      {/* Mobile Sticky Search & Category Chips */}
      <div className="sticky top-16 z-30 border-b border-[#171717]/8 bg-[#FAF7F0]/95 backdrop-blur-md sm:top-20 lg:hidden">
        <div className="mx-auto max-w-7xl px-4 py-3">
          {/* Search Bar */}
          <div className="relative">
            <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#6B6661]" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => handleSearchChange(e.target.value)}
              placeholder="Search biryani, chicken 65, paneer..."
              className="h-11 w-full rounded-xl border border-[#171717]/12 bg-white pr-9 pl-10 text-sm text-[#171717] placeholder:text-[#6B6661] focus:border-[#C49A52] focus:outline-none"
            />
            {searchQuery && (
              <button
                onClick={() => handleSearchChange('')}
                className="absolute top-1/2 right-3 -translate-y-1/2 text-[#6B6661]"
                aria-label="Clear search"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>

          {/* Horizontal Category Chips */}
          <div className="no-scrollbar mt-2.5 flex gap-2 overflow-x-auto pb-1">
            <button
              onClick={() => selectCategory('All')}
              className={`shrink-0 rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                selectedCategory === 'All'
                  ? 'bg-[#651F2B] text-white'
                  : 'border border-[#171717]/12 bg-white text-[#171717]'
              }`}
            >
              All ({categoryCounts.All})
            </button>
            {MENU_CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => selectCategory(cat)}
                className={`shrink-0 rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                  selectedCategory === cat
                    ? 'bg-[#651F2B] text-white'
                    : 'border border-[#171717]/12 bg-white text-[#171717]'
                }`}
              >
                {cat} ({categoryCounts[cat]})
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8 lg:py-10">
        <div className="flex flex-col gap-8 lg:flex-row">
          {/* Desktop Sticky Category Sidebar */}
          <aside className="hidden w-68 shrink-0 lg:block">
            <div className="sticky top-26 rounded-2xl border border-[#171717]/8 bg-white p-4 shadow-xs">
              <h2 className="px-2 font-serif text-lg font-bold text-[#171717]">
                Categories
              </h2>
              <div className="mt-3 max-h-[calc(100vh-12rem)] space-y-1 overflow-y-auto pr-1">
                <button
                  onClick={() => selectCategory('All')}
                  className={`flex w-full items-center justify-between rounded-xl px-3 py-2 text-left text-xs font-semibold transition ${
                    selectedCategory === 'All'
                      ? 'bg-[#651F2B] text-white'
                      : 'text-[#171717]/80 hover:bg-[#FAF7F0]'
                  }`}
                >
                  <span>All Dishes</span>
                  <span
                    className={`rounded-full px-2 py-0.5 text-[10px] ${
                      selectedCategory === 'All'
                        ? 'bg-white/20 text-white'
                        : 'bg-[#FAF7F0] text-[#6B6661]'
                    }`}
                  >
                    {categoryCounts.All}
                  </span>
                </button>
                {MENU_CATEGORIES.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => selectCategory(cat)}
                    className={`flex w-full items-center justify-between rounded-xl px-3 py-2 text-left text-xs font-medium transition ${
                      selectedCategory === cat
                        ? 'bg-[#651F2B] font-semibold text-white'
                        : 'text-[#171717]/80 hover:bg-[#FAF7F0]'
                    }`}
                  >
                    <span className="truncate">{cat}</span>
                    <span
                      className={`ml-2 rounded-full px-2 py-0.5 text-[10px] ${
                        selectedCategory === cat
                          ? 'bg-white/20 text-white'
                          : 'bg-[#FAF7F0] text-[#6B6661]'
                      }`}
                    >
                      {categoryCounts[cat]}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </aside>

          {/* Right Dish Grid & Filters */}
          <div className="min-w-0 flex-1">
            {/* Desktop Search + Filter Bar */}
            <div className="rounded-2xl border border-[#171717]/8 bg-white p-3.5 shadow-xs sm:p-4">
              <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
                {/* Desktop Search */}
                <div className="relative hidden flex-1 lg:block">
                  <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#6B6661]" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => handleSearchChange(e.target.value)}
                    placeholder="Search dishes by name or ingredient..."
                    className="h-11 w-full rounded-xl border border-[#171717]/12 bg-[#FAF7F0] pr-9 pl-10 text-sm text-[#171717] placeholder:text-[#6B6661] focus:border-[#C49A52] focus:bg-white focus:outline-none"
                  />
                  {searchQuery && (
                    <button
                      onClick={() => handleSearchChange('')}
                      className="absolute top-1/2 right-3 -translate-y-1/2 text-[#6B6661]"
                      aria-label="Clear search"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  )}
                </div>

                {/* Diet, Best Seller & Sort Controls */}
                <div className="flex flex-wrap items-center gap-2">
                  <div className="inline-flex rounded-xl border border-[#171717]/10 bg-[#FAF7F0] p-1">
                    {(
                      [
                        { id: 'all', label: 'All' },
                        { id: 'veg', label: 'Veg' },
                        { id: 'nonveg', label: 'Non-Veg' },
                      ] as const
                    ).map((tab) => (
                      <button
                        key={tab.id}
                        onClick={() => setDietFilter(tab.id)}
                        className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                          dietFilter === tab.id
                            ? 'bg-white text-[#171717] shadow-xs'
                            : 'text-[#6B6661] hover:text-[#171717]'
                        }`}
                      >
                        {tab.label}
                      </button>
                    ))}
                  </div>

                  <button
                    onClick={() => setBestSellerOnly((v) => !v)}
                    className={`inline-flex h-9 items-center gap-1.5 rounded-xl border px-3 text-xs font-semibold transition ${
                      bestSellerOnly
                        ? 'border-[#C49A52] bg-[#171717] text-[#C49A52]'
                        : 'border-[#171717]/12 bg-white text-[#171717]'
                    }`}
                  >
                    <Sparkles className="h-3.5 w-3.5" />
                    Best Sellers
                  </button>

                  <div className="flex items-center gap-1.5 rounded-xl border border-[#171717]/12 bg-white px-2.5 py-1.5">
                    <SlidersHorizontal className="h-3.5 w-3.5 text-[#6B6661]" />
                    <select
                      value={sortBy}
                      onChange={(e) => setSortBy(e.target.value as SortOption)}
                      aria-label="Sort dishes"
                      className="bg-transparent text-xs font-semibold text-[#171717] focus:outline-none"
                    >
                      <option value="featured">Sort: Featured</option>
                      <option value="price-asc">Price: Low to High</option>
                      <option value="price-desc">Price: High to Low</option>
                    </select>
                  </div>
                </div>
              </div>
            </div>

            {/* Active Category Title */}
            <div className="mt-6 flex items-center justify-between">
              <h2 className="font-serif text-2xl font-bold text-[#171717] sm:text-3xl">
                {selectedCategory === 'All' ? 'Complete Menu' : selectedCategory}
              </h2>
              <span className="text-xs font-medium text-[#6B6661]">
                {filteredItems.length}{' '}
                {filteredItems.length === 1 ? 'dish' : 'dishes'}
              </span>
            </div>

            {/* Loading Skeleton during search */}
            {isFiltering ? (
              <div className="mt-5 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
                {Array.from({ length: 6 }).map((_, idx) => (
                  <div
                    key={idx}
                    className="h-76 animate-pulse rounded-2xl border border-[#171717]/5 bg-white p-4"
                  >
                    <div className="h-40 rounded-xl bg-neutral-200" />
                    <div className="mt-4 h-5 w-2/3 rounded bg-neutral-200" />
                    <div className="mt-2 h-3 w-full rounded bg-neutral-100" />
                    <div className="mt-6 h-8 w-1/3 rounded bg-neutral-200" />
                  </div>
                ))}
              </div>
            ) : filteredItems.length === 0 ? (
              <div className="mt-8 rounded-3xl border border-[#171717]/8 bg-white px-6 py-14 text-center">
                <UtensilsCrossed className="mx-auto h-10 w-10 text-[#C49A52]" />
                <h3 className="mt-4 font-serif text-2xl font-semibold text-[#171717]">
                  No dishes match your filter
                </h3>
                <p className="mt-1.5 text-sm text-[#6B6661]">
                  Try clearing your search or switching back to all categories.
                </p>
                <button
                  onClick={resetFilters}
                  className="mt-5 rounded-xl bg-[#651F2B] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#7D2837]"
                >
                  Reset Filters
                </button>
              </div>
            ) : (
              <div className="mt-5 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
                {filteredItems.map((item) => (
                  <FoodCard key={item.id} item={item} />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
