import React, { useState } from 'react';
import { RotateCcw, Save } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { ConfirmDialog } from '../../components/common/ConfirmDialog';

export const AdminSettingsPage: React.FC = () => {
  const { settings, updateSettings, resetDemoData } = useApp();
  const [form, setForm] = useState(settings);
  const [confirmReset, setConfirmReset] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateSettings(form);
  };

  return (
    <div className="max-w-4xl space-y-6 animate-fade-in">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="font-serif text-3xl font-bold text-[#171717]">
            Restaurant Settings
          </h1>
          <p className="mt-1 text-sm text-[#6B6661]">
            Configure demo restaurant profile, GST %, and order notifications.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setConfirmReset(true)}
          className="inline-flex h-10 items-center gap-2 rounded-xl border border-rose-200 bg-white px-4 text-xs font-semibold text-rose-600 hover:bg-rose-50"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          Reset All Demo Data
        </button>
      </div>

      <form onSubmit={handleSave} className="space-y-6">
        {/* Restaurant Information */}
        <section className="rounded-2xl border border-[#171717]/8 bg-white p-6 shadow-xs">
          <h2 className="font-serif text-xl font-bold text-[#171717]">
            Restaurant Information
          </h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-xs font-semibold text-[#6B6661] uppercase">
                Restaurant Name
              </label>
              <input
                type="text"
                value={form.restaurantName}
                onChange={(e) =>
                  setForm({ ...form, restaurantName: e.target.value })
                }
                className="mt-1 h-11 w-full rounded-xl border border-[#171717]/15 bg-[#FAF7F0] px-3.5 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#6B6661] uppercase">
                Tagline
              </label>
              <input
                type="text"
                value={form.tagline}
                onChange={(e) => setForm({ ...form, tagline: e.target.value })}
                className="mt-1 h-11 w-full rounded-xl border border-[#171717]/15 bg-[#FAF7F0] px-3.5 text-sm"
              />
            </div>
            <div className="sm:col-span-2">
              <label className="block text-xs font-semibold text-[#6B6661] uppercase">
                Address
              </label>
              <input
                type="text"
                value={form.address}
                onChange={(e) => setForm({ ...form, address: e.target.value })}
                className="mt-1 h-11 w-full rounded-xl border border-[#171717]/15 bg-[#FAF7F0] px-3.5 text-sm"
              />
            </div>
          </div>
        </section>

        {/* Contact & Hours */}
        <section className="rounded-2xl border border-[#171717]/8 bg-white p-6 shadow-xs">
          <h2 className="font-serif text-xl font-bold text-[#171717]">
            Contact &amp; Opening Hours
          </h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-xs font-semibold text-[#6B6661] uppercase">
                Phone
              </label>
              <input
                type="text"
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                className="mt-1 h-11 w-full rounded-xl border border-[#171717]/15 bg-[#FAF7F0] px-3.5 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#6B6661] uppercase">
                WhatsApp Number
              </label>
              <input
                type="text"
                value={form.whatsapp}
                onChange={(e) => setForm({ ...form, whatsapp: e.target.value })}
                className="mt-1 h-11 w-full rounded-xl border border-[#171717]/15 bg-[#FAF7F0] px-3.5 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#6B6661] uppercase">
                Weekday Hours
              </label>
              <input
                type="text"
                value={form.openingHours.weekdays}
                onChange={(e) =>
                  setForm({
                    ...form,
                    openingHours: {
                      ...form.openingHours,
                      weekdays: e.target.value,
                    },
                  })
                }
                className="mt-1 h-11 w-full rounded-xl border border-[#171717]/15 bg-[#FAF7F0] px-3.5 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#6B6661] uppercase">
                Weekend Hours
              </label>
              <input
                type="text"
                value={form.openingHours.weekends}
                onChange={(e) =>
                  setForm({
                    ...form,
                    openingHours: {
                      ...form.openingHours,
                      weekends: e.target.value,
                    },
                  })
                }
                className="mt-1 h-11 w-full rounded-xl border border-[#171717]/15 bg-[#FAF7F0] px-3.5 text-sm"
              />
            </div>
          </div>
        </section>

        {/* Billing, GST & Preferences */}
        <section className="rounded-2xl border border-[#171717]/8 bg-white p-6 shadow-xs">
          <h2 className="font-serif text-xl font-bold text-[#171717]">
            Tax &amp; Order Preferences
          </h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-3">
            <div>
              <label className="block text-xs font-semibold text-[#6B6661] uppercase">
                Demo GST (%)
              </label>
              <input
                type="number"
                min={0}
                max={28}
                value={form.gstPercentage}
                onChange={(e) =>
                  setForm({ ...form, gstPercentage: Number(e.target.value) })
                }
                className="mt-1 h-11 w-full rounded-xl border border-[#171717]/15 bg-[#FAF7F0] px-3.5 text-sm"
              />
            </div>
            <div className="sm:col-span-2">
              <label className="block text-xs font-semibold text-[#6B6661] uppercase">
                Demo Pricing Notice
              </label>
              <input
                type="text"
                value={form.demoPricingNotice}
                onChange={(e) =>
                  setForm({ ...form, demoPricingNotice: e.target.value })
                }
                className="mt-1 h-11 w-full rounded-xl border border-[#171717]/15 bg-[#FAF7F0] px-3.5 text-sm"
              />
            </div>
          </div>

          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            {[
              { key: 'autoAcceptOrders', label: 'Auto-Accept Incoming Orders' },
              { key: 'notifyNewOrders', label: 'Sound/Badge Alert on New Order' },
            ].map((toggle) => (
              <label
                key={toggle.key}
                className="flex items-center justify-between rounded-xl border border-neutral-100 bg-[#FAF7F0] px-4 py-3 text-sm font-medium"
              >
                <span>{toggle.label}</span>
                <input
                  type="checkbox"
                  checked={Boolean(form[toggle.key as keyof typeof form])}
                  onChange={(e) =>
                    setForm({ ...form, [toggle.key]: e.target.checked })
                  }
                  className="h-4 w-4 accent-[#651F2B]"
                />
              </label>
            ))}
          </div>
        </section>

        <button
          type="submit"
          className="inline-flex h-12 items-center gap-2 rounded-xl bg-[#651F2B] px-7 text-sm font-semibold text-white transition hover:bg-[#7D2837]"
        >
          <Save className="h-4 w-4" />
          Save All Settings
        </button>
      </form>

      <ConfirmDialog
        open={confirmReset}
        title="Reset all demo data?"
        description="This restores the default seeded menu, sample orders, and settings."
        confirmLabel="Reset Demo Data"
        onConfirm={() => {
          resetDemoData();
          setConfirmReset(false);
        }}
        onCancel={() => setConfirmReset(false)}
      />
    </div>
  );
};
