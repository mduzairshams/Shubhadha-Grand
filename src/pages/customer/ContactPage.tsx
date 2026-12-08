import React, { useState } from 'react';
import { Clock, Mail, MapPin, Phone, Send, CheckCircle2 } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export const ContactPage: React.FC = () => {
  const { settings, showToast } = useApp();
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim() || !message.trim()) return;
    setSubmitted(true);
    showToast(
      'Inquiry received (Demo)',
      'Our hospitality team will reach out shortly.'
    );
  };

  return (
    <div className="animate-fade-in">
      <section className="bg-[#171717] py-14 text-white sm:py-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold tracking-widest text-[#C49A52] uppercase">
            Get in Touch
          </p>
          <h1 className="mt-2 font-serif text-4xl font-bold sm:text-5xl">
            Location &amp; Contact
          </h1>
          <p className="mt-3 max-w-xl text-sm text-white/75 sm:text-base">
            Visit Shubhadha Grand in Vinayak Nagar, Nizamabad for family
            dining or reach out for catering &amp; group dining inquiries.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid gap-8 lg:grid-cols-2">
          {/* Info Cards */}
          <div className="space-y-5">
            <div className="rounded-2xl border border-[#171717]/8 bg-white p-6">
              <div className="flex items-start gap-3.5">
                <MapPin className="mt-1 h-5 w-5 shrink-0 text-[#651F2B]" />
                <div>
                  <h2 className="font-serif text-xl font-bold text-[#171717]">
                    Restaurant Address
                  </h2>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#6B6661]">
                    {settings.address}
                  </p>
                </div>
              </div>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <div className="rounded-2xl border border-[#171717]/8 bg-white p-6">
                <Phone className="h-5 w-5 text-[#651F2B]" />
                <h3 className="mt-3 font-serif text-lg font-bold text-[#171717]">
                  Phone &amp; WhatsApp
                </h3>
                <p className="mt-1 text-sm text-[#6B6661]">{settings.phone}</p>
                <p className="text-sm text-[#6B6661]">
                  WhatsApp: {settings.whatsapp}
                </p>
              </div>

              <div className="rounded-2xl border border-[#171717]/8 bg-white p-6">
                <Mail className="h-5 w-5 text-[#651F2B]" />
                <h3 className="mt-3 font-serif text-lg font-bold text-[#171717]">
                  Email
                </h3>
                <p className="mt-1 break-all text-sm text-[#6B6661]">
                  {settings.email}
                </p>
              </div>
            </div>

            <div className="rounded-2xl border border-[#171717]/8 bg-white p-6">
              <div className="flex items-start gap-3.5">
                <Clock className="mt-1 h-5 w-5 shrink-0 text-[#651F2B]" />
                <div>
                  <h3 className="font-serif text-xl font-bold text-[#171717]">
                    Opening Hours
                  </h3>
                  <div className="mt-2 space-y-1 text-sm text-[#6B6661]">
                    <p>
                      <span className="font-medium text-[#171717]">
                        Mon – Fri:
                      </span>{' '}
                      {settings.openingHours.weekdays}
                    </p>
                    <p>
                      <span className="font-medium text-[#171717]">
                        Sat – Sun:
                      </span>{' '}
                      {settings.openingHours.weekends}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Demo Contact Form */}
          <div className="rounded-3xl border border-[#171717]/8 bg-white p-6 shadow-xs sm:p-8">
            <h2 className="font-serif text-2xl font-bold text-[#171717]">
              Send a General or Catering Inquiry
            </h2>
            <p className="mt-1 text-xs text-[#6B6661]">
              Demo contact form — no external message is sent.
            </p>

            {submitted ? (
              <div className="mt-8 rounded-2xl border border-emerald-200 bg-emerald-50 p-6 text-center">
                <CheckCircle2 className="mx-auto h-10 w-10 text-emerald-600" />
                <h3 className="mt-3 font-serif text-xl font-bold text-[#171717]">
                  Thank You, {name}!
                </h3>
                <p className="mt-1 text-sm text-[#6B6661]">
                  Your demo inquiry has been recorded.
                </p>
                <button
                  onClick={() => {
                    setSubmitted(false);
                    setName('');
                    setPhone('');
                    setMessage('');
                  }}
                  className="mt-4 rounded-xl bg-[#171717] px-5 py-2.5 text-xs font-semibold text-white"
                >
                  Send Another Inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#6B6661]">
                    Full Name
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Enter your name"
                    className="mt-1.5 w-full rounded-xl border border-[#171717]/15 bg-[#FAF7F0] px-4 py-3 text-sm focus:border-[#C49A52] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#6B6661]">
                    Mobile Number
                  </label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="10-digit mobile number"
                    className="mt-1.5 w-full rounded-xl border border-[#171717]/15 bg-[#FAF7F0] px-4 py-3 text-sm focus:border-[#C49A52] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#6B6661]">
                    Message / Party Size
                  </label>
                  <textarea
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="E.g., Family catering inquiry for Sunday evening"
                    className="mt-1.5 w-full rounded-xl border border-[#171717]/15 bg-[#FAF7F0] px-4 py-3 text-sm focus:border-[#C49A52] focus:outline-none"
                  />
                </div>
                <button
                  type="submit"
                  className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#651F2B] text-sm font-semibold text-white transition hover:bg-[#7D2837]"
                >
                  <Send className="h-4 w-4" />
                  Submit Inquiry (Demo)
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};
