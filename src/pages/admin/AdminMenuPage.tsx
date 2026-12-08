import React, { useMemo, useState } from 'react';
import {
  Edit2,
  Plus,
  Search,
  Sparkles,
  Trash2,
  X,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { MENU_CATEGORIES, type MenuCategory, type MenuItem } from '../../types';
import { FoodImage } from '../../components/common/FoodImage';
import { VegIndicator } from '../../components/common/VegIndicator';
import { ConfirmDialog } from '../../components/common/ConfirmDialog';

const EMPTY_FORM: Omit<MenuItem, 'id'> = {
  name: '',
  description: '',
  category: 'Non-Veg Biryani',
  price: 249,
  image:
    'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=800&q=80',
  isVeg: false,
  isBestSeller: false,
  isAvailable: true,
};

export const AdminMenuPage: React.FC = () => {
  const {
    menu,
    addMenuItem,
    updateMenuItem,
    deleteMenuItem,
    toggleItemAvailability,
  } = useApp();

  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<'All' | MenuCategory>(
    'All'
  );
  const [modalOpen, setModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<MenuItem | null>(null);
  const [form, setForm] = useState<Omit<MenuItem, 'id'>>(EMPTY_FORM);
  const [deleteTarget, setDeleteTarget] = useState<MenuItem | null>(null);

  const filtered = useMemo(() => {
    return menu.filter((m) => {
      if (categoryFilter !== 'All' && m.category !== categoryFilter) {
        return false;
      }
      if (search.trim()) {
        const q = search.toLowerCase();
        return (
          m.name.toLowerCase().includes(q) ||
          m.category.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [menu, categoryFilter, search]);

  const openAdd = () => {
    setEditingItem(null);
    setForm(EMPTY_FORM);
    setModalOpen(true);
  };

  const openEdit = (item: MenuItem) => {
    setEditingItem(item);
    setForm({
      name: item.name,
      description: item.description,
      category: item.category,
      price: item.price,
      image: item.image,
      isVeg: item.isVeg,
      isBestSeller: item.isBestSeller,
      isAvailable: item.isAvailable,
    });
    setModalOpen(true);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim()) return;
    if (editingItem) {
      updateMenuItem({ ...form, id: editingItem.id });
    } else {
      addMenuItem(form);
    }
    setModalOpen(false);
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="font-serif text-3xl font-bold text-[#171717]">
            Menu Management
          </h1>
          <p className="mt-1 text-sm text-[#6B6661]">
            Edit demo prices, toggle availability, or add new dishes. Changes
            reflect immediately on the customer menu.
          </p>
        </div>

        <button
          onClick={openAdd}
          className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-[#651F2B] px-5 text-sm font-semibold text-white transition hover:bg-[#7D2837]"
        >
          <Plus className="h-4 w-4" />
          Add New Dish
        </button>
      </div>

      {/* Filters */}
      <div className="flex flex-col gap-3 rounded-2xl border border-[#171717]/8 bg-white p-4 sm:flex-row">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#6B6661]" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search menu items..."
            className="h-10 w-full rounded-xl border border-[#171717]/12 bg-[#FAF7F0] pr-4 pl-10 text-sm focus:border-[#C49A52] focus:outline-none"
          />
        </div>
        <select
          value={categoryFilter}
          onChange={(e) =>
            setCategoryFilter(e.target.value as 'All' | MenuCategory)
          }
          className="h-10 rounded-xl border border-[#171717]/12 bg-[#FAF7F0] px-3.5 text-sm font-medium text-[#171717] focus:outline-none"
        >
          <option value="All">All Categories ({menu.length})</option>
          {MENU_CATEGORIES.map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>
      </div>

      {/* Desktop Table */}
      <div className="hidden overflow-hidden rounded-2xl border border-[#171717]/8 bg-white shadow-xs lg:block">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-neutral-100 bg-[#FAF7F0] text-xs font-semibold text-[#6B6661] uppercase">
              <tr>
                <th className="px-5 py-3.5">Dish</th>
                <th className="px-4 py-3.5">Category</th>
                <th className="px-4 py-3.5">Demo Price</th>
                <th className="px-4 py-3.5">Status</th>
                <th className="px-5 py-3.5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-100">
              {filtered.map((item) => (
                <tr key={item.id} className="hover:bg-[#FAF7F0]/50">
                  <td className="px-5 py-3.5">
                    <div className="flex items-center gap-3">
                      <FoodImage
                        src={item.image}
                        alt={item.name}
                        className="h-12 w-12 shrink-0 rounded-xl object-cover"
                      />
                      <div>
                        <div className="flex items-center gap-2">
                          <VegIndicator isVeg={item.isVeg} size="sm" />
                          <span className="font-semibold text-[#171717]">
                            {item.name}
                          </span>
                          {item.isBestSeller && (
                            <span className="inline-flex items-center gap-1 rounded-full bg-[#FAF7F0] px-2 py-0.5 text-[10px] font-bold text-[#A67E38]">
                              <Sparkles className="h-2.5 w-2.5" />
                              Best Seller
                            </span>
                          )}
                        </div>
                        <p className="mt-0.5 line-clamp-1 max-w-md text-xs text-[#6B6661]">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3.5 text-xs font-medium text-[#6B6661]">
                    {item.category}
                  </td>
                  <td className="px-4 py-3.5 font-bold text-[#171717]">
                    ₹{item.price}
                  </td>
                  <td className="px-4 py-3.5">
                    <button
                      onClick={() => toggleItemAvailability(item.id)}
                      className={`rounded-full px-3 py-1 text-xs font-semibold transition ${
                        item.isAvailable
                          ? 'bg-emerald-100 text-emerald-800 hover:bg-emerald-200'
                          : 'bg-rose-100 text-rose-700 hover:bg-rose-200'
                      }`}
                    >
                      {item.isAvailable ? 'Available' : 'Unavailable'}
                    </button>
                  </td>
                  <td className="px-5 py-3.5 text-right">
                    <div className="inline-flex items-center gap-1.5">
                      <button
                        onClick={() => openEdit(item)}
                        className="rounded-lg border border-neutral-200 p-2 text-[#171717] hover:bg-[#FAF7F0]"
                        aria-label={`Edit ${item.name}`}
                      >
                        <Edit2 className="h-4 w-4" />
                      </button>
                      <button
                        onClick={() => setDeleteTarget(item)}
                        className="rounded-lg border border-rose-200 p-2 text-rose-600 hover:bg-rose-50"
                        aria-label={`Delete ${item.name}`}
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Mobile Cards */}
      <div className="grid gap-3 sm:grid-cols-2 lg:hidden">
        {filtered.map((item) => (
          <div
            key={item.id}
            className="flex flex-col justify-between rounded-2xl border border-[#171717]/8 bg-white p-4"
          >
            <div className="flex gap-3">
              <FoodImage
                src={item.image}
                alt={item.name}
                className="h-16 w-16 shrink-0 rounded-xl object-cover"
              />
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-1.5">
                  <VegIndicator isVeg={item.isVeg} size="sm" />
                  <h3 className="truncate text-sm font-bold text-[#171717]">
                    {item.name}
                  </h3>
                </div>
                <p className="text-xs text-[#6B6661]">{item.category}</p>
                <p className="mt-1 text-sm font-bold text-[#171717]">
                  ₹{item.price}
                </p>
              </div>
            </div>

            <div className="mt-3 flex items-center justify-between border-t border-neutral-100 pt-3">
              <button
                onClick={() => toggleItemAvailability(item.id)}
                className={`rounded-full px-3 py-1 text-xs font-semibold ${
                  item.isAvailable
                    ? 'bg-emerald-100 text-emerald-800'
                    : 'bg-rose-100 text-rose-700'
                }`}
              >
                {item.isAvailable ? 'Available' : 'Unavailable'}
              </button>

              <div className="flex gap-2">
                <button
                  onClick={() => openEdit(item)}
                  className="rounded-lg border border-neutral-200 px-3 py-1.5 text-xs font-semibold"
                >
                  Edit
                </button>
                <button
                  onClick={() => setDeleteTarget(item)}
                  className="rounded-lg border border-rose-200 px-3 py-1.5 text-xs font-semibold text-rose-600"
                >
                  Delete
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Add / Edit Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-[90] flex items-center justify-center bg-black/55 p-4 backdrop-blur-xs">
          <div className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-3xl bg-white p-6 shadow-2xl">
            <div className="flex items-center justify-between">
              <h2 className="font-serif text-2xl font-bold text-[#171717]">
                {editingItem ? 'Edit Menu Item' : 'Add New Menu Item'}
              </h2>
              <button
                onClick={() => setModalOpen(false)}
                className="rounded-lg p-1.5 text-[#6B6661] hover:bg-neutral-100"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleSave} className="mt-5 space-y-4">
              <div>
                <label className="block text-xs font-semibold text-[#6B6661] uppercase">
                  Dish Name *
                </label>
                <input
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="mt-1 h-11 w-full rounded-xl border border-[#171717]/15 bg-[#FAF7F0] px-3.5 text-sm"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-[#6B6661] uppercase">
                    Category
                  </label>
                  <select
                    value={form.category}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        category: e.target.value as MenuCategory,
                      })
                    }
                    className="mt-1 h-11 w-full rounded-xl border border-[#171717]/15 bg-[#FAF7F0] px-3 text-sm"
                  >
                    {MENU_CATEGORIES.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#6B6661] uppercase">
                    Demo Price (₹) *
                  </label>
                  <input
                    type="number"
                    min={1}
                    required
                    value={form.price}
                    onChange={(e) =>
                      setForm({ ...form, price: Number(e.target.value) })
                    }
                    className="mt-1 h-11 w-full rounded-xl border border-[#171717]/15 bg-[#FAF7F0] px-3.5 text-sm"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#6B6661] uppercase">
                  Description
                </label>
                <textarea
                  rows={2}
                  value={form.description}
                  onChange={(e) =>
                    setForm({ ...form, description: e.target.value })
                  }
                  className="mt-1 w-full rounded-xl border border-[#171717]/15 bg-[#FAF7F0] p-3 text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#6B6661] uppercase">
                  Food Image URL
                </label>
                <input
                  type="url"
                  value={form.image}
                  onChange={(e) => setForm({ ...form, image: e.target.value })}
                  className="mt-1 h-11 w-full rounded-xl border border-[#171717]/15 bg-[#FAF7F0] px-3.5 text-sm"
                />
              </div>

              <div className="flex flex-wrap gap-4 pt-1">
                <label className="flex items-center gap-2 text-sm font-medium">
                  <input
                    type="checkbox"
                    checked={form.isVeg}
                    onChange={(e) =>
                      setForm({ ...form, isVeg: e.target.checked })
                    }
                    className="h-4 w-4 accent-emerald-700"
                  />
                  Vegetarian
                </label>
                <label className="flex items-center gap-2 text-sm font-medium">
                  <input
                    type="checkbox"
                    checked={form.isBestSeller}
                    onChange={(e) =>
                      setForm({ ...form, isBestSeller: e.target.checked })
                    }
                    className="h-4 w-4 accent-[#C49A52]"
                  />
                  Best Seller
                </label>
                <label className="flex items-center gap-2 text-sm font-medium">
                  <input
                    type="checkbox"
                    checked={form.isAvailable}
                    onChange={(e) =>
                      setForm({ ...form, isAvailable: e.target.checked })
                    }
                    className="h-4 w-4 accent-[#651F2B]"
                  />
                  Available
                </label>
              </div>

              <div className="flex justify-end gap-3 pt-3">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="rounded-xl border border-neutral-200 px-5 py-2.5 text-sm font-semibold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="rounded-xl bg-[#651F2B] px-6 py-2.5 text-sm font-semibold text-white hover:bg-[#7D2837]"
                >
                  {editingItem ? 'Save Changes' : 'Add Dish'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        title={`Delete "${deleteTarget?.name}"?`}
        description="This will remove the dish from both the admin menu and customer digital menu."
        confirmLabel="Delete Dish"
        onConfirm={() => {
          if (deleteTarget) deleteMenuItem(deleteTarget.id);
          setDeleteTarget(null);
        }}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
};
