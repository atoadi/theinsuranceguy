'use client';

import React, { useState } from 'react';
import { PlusCircle, CheckCircle2, MessageCircle, AlertCircle, Car, MapPin } from 'lucide-react';
import { sendTelegramLead } from '@/app/actions';

export default function ModelRtoRequestCard() {
  const [carModel, setCarModel] = useState('');
  const [variant, setVariant] = useState('');
  const [rto, setRto] = useState('');
  const [whatsapp, setWhatsapp] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    const cleanPhone = whatsapp.replace(/\D/g, '').slice(-10);

    if (!carModel.trim() || !rto.trim()) {
      setError('Please enter at least the car model and RTO / city.');
      return;
    }

    setSubmitting(true);
    try {
      await sendTelegramLead({
        email: cleanPhone
          ? `${cleanPhone}@calc-request.theinsuranceguy.in`
          : 'anonymous@calc-request.theinsuranceguy.in',
        whatsapp: cleanPhone || 'Not provided',
        makeModel: carModel.trim(),
        variant: variant.trim() || 'Calculator Model/RTO Request',
        budget: 0,
        mode: 'calculator-request',
        rto: rto.trim().toUpperCase(),
      });
      setSubmitted(true);
    } catch {
      setError('Could not save request right now. Please ping us on WhatsApp directly.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="request-model" className="max-w-6xl mx-auto px-4 sm:px-6 pb-16 pt-4">
      <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-6 sm:p-8">
        <div className="grid lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-5 space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-semibold uppercase tracking-wider">
              <PlusCircle className="w-3.5 h-3.5 text-emerald-700" />
              Request Missing Car or RTO
            </div>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-emerald-950">
              Don&apos;t see your car model or RTO?
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              We&apos;re adding new models and RTO benchmarks every week based on buyer demand. Drop your car + RTO
              below—we&apos;ll prioritize adding it to the calculator and (if you share WhatsApp) send your official
              Tata AIG / IndusInd breakup directly.
            </p>
          </div>

          <div className="lg:col-span-7">
            {!submitted ? (
              <form onSubmit={handleSubmit} className="grid sm:grid-cols-2 gap-3.5">
                <div className="relative">
                  <Car className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
                  <input
                    type="text"
                    required
                    placeholder="Car Brand & Model (e.g. Creta, Seltos, BE 6) *"
                    value={carModel}
                    onChange={(e) => setCarModel(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-200 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-600"
                  />
                </div>

                <input
                  type="text"
                  placeholder="Variant / Fuel (e.g. SX(O) Diesel AT)"
                  value={variant}
                  onChange={(e) => setVariant(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-600"
                />

                <div className="relative">
                  <MapPin className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
                  <input
                    type="text"
                    required
                    placeholder="RTO / City (e.g. MH02 Mumbai, GJ01) *"
                    value={rto}
                    onChange={(e) => setRto(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-200 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-600"
                  />
                </div>

                <input
                  type="tel"
                  placeholder="WhatsApp (Optional — for instant quote)"
                  value={whatsapp}
                  onChange={(e) => setWhatsapp(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-600"
                />

                {error && (
                  <div className="sm:col-span-2 flex items-center gap-2 text-xs text-red-700 bg-red-50 border border-red-200 rounded-xl p-3">
                    <AlertCircle className="w-4 h-4 shrink-0" />
                    <span>{error}</span>
                  </div>
                )}

                <div className="sm:col-span-2 flex flex-wrap items-center gap-3 pt-1">
                  <button
                    type="submit"
                    disabled={submitting}
                    className="px-6 py-3 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white font-semibold text-sm transition disabled:opacity-60"
                  >
                    {submitting ? 'Submitting Request...' : 'Request Model & RTO →'}
                  </button>
                  <a
                    href="https://wa.me/message/STEVTRHZLMTPJ1"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700 hover:underline"
                  >
                    <MessageCircle className="w-4 h-4" /> Or send dealer quote PDF on WhatsApp
                  </a>
                </div>
              </form>
            ) : (
              <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-6 flex items-start gap-3">
                <CheckCircle2 className="w-6 h-6 text-emerald-700 shrink-0 mt-0.5" />
                <div>
                  <h3 className="font-semibold text-emerald-950">
                    Request Logged: {carModel} ({rto.toUpperCase()})
                  </h3>
                  <p className="text-sm text-emerald-900/80 mt-1">
                    Thanks! We&apos;ve added your model &amp; RTO to our priority build queue. If you shared your WhatsApp
                    number, we&apos;ll send your real insurer breakup shortly.
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
