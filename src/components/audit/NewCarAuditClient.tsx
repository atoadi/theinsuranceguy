'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  ShieldCheck,
  CheckCircle2,
  AlertTriangle,
  MessageCircle,
  ArrowRight,
  Copy,
  Check,
  FileText,
  MapPin,
  Car,
  Sparkles,
  Lock,
} from 'lucide-react';
import { sendTelegramLead } from '@/app/actions';
import { trackMetaEvent } from '@/components/analytics/MetaPixel';

const WHATSAPP_FALLBACK_URL = 'https://wa.me/message/STEVTRHZLMTPJ1';

const AUDIT_CHECKLIST = [
  {
    q: 'Did your dealer give you the full line-by-line quote PDF?',
    a: 'Most showrooms only hand over a lump-sum figure on a booking sheet—hiding 20–40% markups and missing add-ons.',
  },
  {
    q: 'Your dealer says "Cashless PAN India" — did you verify?',
    a: 'Cashless claims depend on the insurer’s active garage tie-up in your city, not the salesperson’s verbal promise.',
  },
  {
    q: '"Everything is covered" — are you sure?',
    a: 'Basic Zero Dep often excludes Engine Secure, Tyre Secure, Consumables, and Return to Invoice (RTI).',
  },
  {
    q: 'How much will you pay out-of-pocket at claim time?',
    a: 'A single missing hydrostatic lock or tyre-cut rider on a ₹15L–₹25L car can cost ₹35,000+ out of pocket.',
  },
];

const DELIVERY_TIMELINES = [
  'Within 7 days (Urgent)',
  'Within 2–4 weeks',
  '1+ month / Researching',
  'Already took delivery',
];

export default function NewCarAuditClient() {
  const [formData, setFormData] = useState({
    name: '',
    whatsapp: '',
    carModel: '',
    rto: '',
    deliveryTimeline: DELIVERY_TIMELINES[0],
    dealerQuote: '',
  });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');
  const [copied, setCopied] = useState(false);

  const cleanPhone = formData.whatsapp.replace(/\D/g, '').slice(-10);

  const buildSummaryText = () => {
    const lines = [
      'Hi TheInsuranceGuy! Please audit my new car insurance quote:',
      `• Name: ${formData.name.trim()}`,
      `• Car & Variant: ${formData.carModel.trim()}`,
      `• RTO / City: ${formData.rto.trim().toUpperCase()}`,
      `• Delivery: ${formData.deliveryTimeline}`,
      formData.dealerQuote.trim()
        ? `• Dealer Quote: ₹${formData.dealerQuote.trim()}`
        : '• Dealer Quote: Not shared yet',
    ];
    return lines.join('\n');
  };

  const getWhatsAppUrl = () => {
    const num = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER?.replace(/\D/g, '');
    if (num) {
      return `https://wa.me/${num}?text=${encodeURIComponent(buildSummaryText())}`;
    }
    return WHATSAPP_FALLBACK_URL;
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(buildSummaryText());
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Clipboard may be unavailable in restricted contexts
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!formData.name.trim() || cleanPhone.length < 10 || !formData.carModel.trim() || !formData.rto.trim()) {
      setError('Please fill in your name, 10-digit WhatsApp number, car model, and RTO/city.');
      return;
    }

    setSubmitting(true);
    try {
      const numericDealerQuote = Number(formData.dealerQuote.replace(/[^0-9]/g, '')) || 0;

      await sendTelegramLead({
        email: `${cleanPhone}@newcar-audit.theinsuranceguy.in`,
        whatsapp: cleanPhone,
        makeModel: formData.carModel.trim(),
        variant: `Name: ${formData.name.trim()} | Delivery: ${formData.deliveryTimeline}`,
        budget: numericDealerQuote,
        mode: 'new-car-audit',
        rto: formData.rto.trim().toUpperCase(),
      });

      trackMetaEvent('Lead', {
        content_name: 'New Car Quote Audit',
        content_category: formData.carModel.trim(),
        value: numericDealerQuote || undefined,
        currency: 'INR',
      });

      if (typeof window !== 'undefined' && typeof (window as unknown as { gtag?: (...args: unknown[]) => void }).gtag === 'function') {
        (window as unknown as { gtag: (...args: unknown[]) => void }).gtag('event', 'generate_lead', {
          event_category: 'new_car_audit',
          event_label: formData.carModel.trim(),
        });
      }

      await handleCopy();
      setSubmitted(true);
    } catch {
      setError('Could not save your request right now. Please tap WhatsApp directly below.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="bg-slate-50 min-h-screen pt-24 pb-20">
      {/* HERO + LEAD CAPTURE */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 pt-6 pb-14">
        <div className="grid lg:grid-cols-12 gap-10 items-start">
          {/* Left Column: Value Prop */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-semibold tracking-wide uppercase">
              <ShieldCheck className="w-4 h-4 text-emerald-700" />
              New Car Insurance Audit • Zero Spam Calls
            </div>

            <h1 className="font-serif text-4xl sm:text-5xl font-bold text-emerald-950 leading-[1.12] tracking-tight">
              Buying an XEV 9S or XUV 7XO?{' '}
              <span className="text-emerald-700 italic">Check the Real Math.</span>
            </h1>

            <p className="text-slate-600 text-lg leading-relaxed max-w-2xl">
              Showroom quotes often bundle hidden markups while quietly skipping{' '}
              <strong className="text-slate-900">Return to Invoice (RTI)</strong>,{' '}
              <strong className="text-slate-900">Engine Secure</strong>, or{' '}
              <strong className="text-slate-900">Battery &amp; Charger Cover</strong>. Share your model &amp; RTO—get an
              official, line-by-line <strong className="text-slate-900">Tata AIG / IndusInd</strong> policy breakup on
              WhatsApp in 10 minutes.
            </p>

            {/* Quick Trust Pills */}
            <div className="grid sm:grid-cols-3 gap-3 pt-2">
              <div className="bg-white border border-slate-200/80 rounded-2xl p-4 shadow-sm">
                <p className="text-xs font-bold uppercase tracking-wider text-emerald-700">100% Transparent</p>
                <p className="text-sm text-slate-700 mt-1">Official insurer PDF before you pay a single rupee.</p>
              </div>
              <div className="bg-white border border-slate-200/80 rounded-2xl p-4 shadow-sm">
                <p className="text-xs font-bold uppercase tracking-wider text-emerald-700">Zero Spam Policy</p>
                <p className="text-sm text-slate-700 mt-1">No telemarketers. One WhatsApp thread with an advisor.</p>
              </div>
              <div className="bg-white border border-slate-200/80 rounded-2xl p-4 shadow-sm">
                <p className="text-xs font-bold uppercase tracking-wider text-emerald-700">Extended Warranty</p>
                <p className="text-sm text-slate-700 mt-1">Optional 3-yr / 4-yr warranty shield check included.</p>
              </div>
            </div>

            {/* Real XEV 9S & XUV 7XO Proof Card */}
            <div className="bg-emerald-950 text-white rounded-3xl p-6 sm:p-7 shadow-xl border border-emerald-900">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                <span className="text-xs font-bold uppercase tracking-widest text-emerald-300">
                  Verified Tata AIG Benchmarks • Metro &amp; Tier-1 Cities
                </span>
                <Link
                  href="/calculator"
                  className="text-xs bg-emerald-900 hover:bg-emerald-800 text-emerald-200 px-3 py-1 rounded-full border border-emerald-700 transition"
                >
                  Open Live Calculator →
                </Link>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div className="bg-emerald-900/50 rounded-2xl p-4 border border-emerald-800/80">
                  <p className="text-xs text-emerald-300 font-semibold uppercase">Mahindra XEV 9S (Pack 3 Above 79kWh)</p>
                  <p className="text-3xl font-serif font-bold text-white mt-1">₹83,878</p>
                  <p className="text-xs text-emerald-200/80 mt-2">
                    1+3 Top Plan (Mumbai/Delhi/BLR/Pune/Hyd) • Base from ₹50,846 • 3+3 Full Shield ₹1,37,666.
                  </p>
                </div>
                <div className="bg-emerald-900/50 rounded-2xl p-4 border border-amber-500/40">
                  <p className="text-xs text-amber-300 font-semibold uppercase">Mahindra XUV 7XO (AX7 Diesel AT)</p>
                  <p className="text-3xl font-serif font-bold text-white mt-1">₹84,238</p>
                  <p className="text-xs text-emerald-200/80 mt-2">
                    1+3 Top No-Deductible (Mumbai/Delhi/BLR) • Base from ₹72,398 • 3+3 Full Shield ₹1,07,857.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Structured Lead Form */}
          <div className="lg:col-span-5">
            <div className="bg-white rounded-3xl shadow-xl border border-slate-200 p-6 sm:p-8 sticky top-24">
              {!submitted ? (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="border-b border-slate-100 pb-4">
                    <h2 className="font-serif text-2xl font-bold text-emerald-950">
                      Get Your Dealer Quote Audited
                    </h2>
                    <p className="text-sm text-slate-500 mt-1">
                      Takes 30 seconds. Your details pre-fill straight into WhatsApp.
                    </p>
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">
                      Car Brand, Model &amp; Variant *
                    </label>
                    <div className="relative">
                      <Car className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
                      <input
                        type="text"
                        required
                        placeholder="e.g. Mahindra XEV 9S / XUV 7XO AX7"
                        value={formData.carModel}
                        onChange={(e) => setFormData({ ...formData, carModel: e.target.value })}
                        className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-200 text-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-600"
                      />
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">
                        RTO / City *
                      </label>
                      <div className="relative">
                        <MapPin className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
                        <input
                          type="text"
                          required
                          placeholder="e.g. MH-01 Mumbai"
                          value={formData.rto}
                          onChange={(e) => setFormData({ ...formData, rto: e.target.value })}
                          className="w-full pl-10 pr-3 py-3 rounded-xl border border-slate-200 text-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-600"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">
                        Dealer Quote (₹)
                      </label>
                      <div className="relative">
                        <FileText className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
                        <input
                          type="text"
                          placeholder="e.g. 1,05,000 (Optional)"
                          value={formData.dealerQuote}
                          onChange={(e) => setFormData({ ...formData, dealerQuote: e.target.value })}
                          className="w-full pl-10 pr-3 py-3 rounded-xl border border-slate-200 text-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-600"
                        />
                      </div>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">
                      Expected Delivery
                    </label>
                    <select
                      value={formData.deliveryTimeline}
                      onChange={(e) => setFormData({ ...formData, deliveryTimeline: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 text-slate-900 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-emerald-600"
                    >
                      {DELIVERY_TIMELINES.map((item) => (
                        <option key={item} value={item}>
                          {item}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">
                        Your Name *
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="Full Name"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl border border-slate-200 text-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-600"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">
                        WhatsApp Number *
                      </label>
                      <input
                        type="tel"
                        required
                        placeholder="10-digit mobile"
                        value={formData.whatsapp}
                        onChange={(e) => setFormData({ ...formData, whatsapp: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl border border-slate-200 text-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-600"
                      />
                    </div>
                  </div>

                  {error && (
                    <div className="flex items-start gap-2 text-xs text-red-700 bg-red-50 border border-red-200 rounded-xl p-3">
                      <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
                      <span>{error}</span>
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full bg-emerald-700 hover:bg-emerald-800 disabled:opacity-60 text-white font-bold py-4 px-6 rounded-2xl shadow-lg transition flex items-center justify-center gap-2 text-base cursor-pointer"
                  >
                    {submitting ? 'Saving & Preparing WhatsApp...' : 'Compare My Quote on WhatsApp'}
                    <ArrowRight className="w-5 h-5" />
                  </button>

                  <div className="flex items-center justify-center gap-2 text-xs text-slate-400 pt-1">
                    <Lock className="w-3.5 h-3.5" />
                    <span>Zero spam guarantee • Direct advisor reply</span>
                  </div>
                </form>
              ) : (
                <div className="space-y-5 text-center py-4">
                  <div className="w-16 h-16 bg-emerald-100 text-emerald-700 rounded-full flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-9 h-9" />
                  </div>
                  <div>
                    <h2 className="font-serif text-2xl font-bold text-emerald-950">
                      Details Logged! Open WhatsApp Next
                    </h2>
                    <p className="text-sm text-slate-600 mt-1.5">
                      We&apos;ve received your <strong>{formData.carModel}</strong> ({formData.rto.toUpperCase()}) request
                      and copied your summary. Tap below to send your dealer quote PDF on WhatsApp.
                    </p>
                  </div>

                  <a
                    href={getWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-4 px-6 rounded-2xl shadow-lg transition flex items-center justify-center gap-2"
                  >
                    <MessageCircle className="w-5 h-5" />
                    Open WhatsApp &amp; Share Dealer PDF
                  </a>

                  <button
                    type="button"
                    onClick={handleCopy}
                    className="w-full bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold py-3 px-4 rounded-xl transition flex items-center justify-center gap-2 cursor-pointer"
                  >
                    {copied ? <Check className="w-4 h-4 text-emerald-700" /> : <Copy className="w-4 h-4" />}
                    {copied ? 'Summary Copied to Clipboard!' : 'Copy Summary Again'}
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* 4 QUESTIONS CHECKLIST */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-10">
        <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-10 shadow-sm">
          <div className="max-w-2xl mb-8">
            <span className="text-xs font-bold uppercase tracking-widest text-amber-600 flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5" /> New Car Buyer Checklist
            </span>
            <h2 className="font-serif text-3xl font-bold text-emerald-950 mt-2">
              4 Questions to Ask Before Paying Your Dealer
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 gap-6">
            {AUDIT_CHECKLIST.map((item, idx) => (
              <div key={idx} className="p-5 rounded-2xl bg-slate-50 border border-slate-200/80">
                <p className="text-xs font-bold text-emerald-700 uppercase tracking-wider mb-1">
                  Check #{idx + 1}
                </p>
                <h3 className="font-serif text-lg font-bold text-slate-900 mb-2">{item.q}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{item.a}</p>
              </div>
            ))}
          </div>

          <div className="mt-8 pt-6 border-t border-slate-100 flex flex-wrap items-center justify-between gap-4">
            <p className="text-sm text-slate-600">
              Want to check cashless garages in your city or run numbers yourself?
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/garages"
                className="px-4 py-2.5 rounded-xl border border-slate-200 text-sm font-semibold text-slate-700 hover:bg-slate-50 transition"
              >
                Check Cashless Garages
              </Link>
              <Link
                href="/calculator"
                className="px-4 py-2.5 rounded-xl bg-emerald-50 text-emerald-800 border border-emerald-200 text-sm font-semibold hover:bg-emerald-100 transition"
              >
                Open Quote Calculator
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
