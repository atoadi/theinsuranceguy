'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import {
  ShieldCheck,
  CheckCircle2,
  MessageCircle,
  ArrowRight,
  Copy,
  Check,
  Bike,
  Car,
  Clock,
  Lock,
  FileCheck2,
  AlertCircle,
} from 'lucide-react';
import { sendTelegramLead } from '@/app/actions';
import { trackMetaEvent } from '@/components/analytics/MetaPixel';

const WHATSAPP_FALLBACK_URL = 'https://wa.me/message/STEVTRHZLMTPJ1';

const TWO_WHEELER_TARIFFS = [
  { cc: 'Up to 75cc', premium: '₹635', base: '₹538 + GST' },
  { cc: '75cc – 150cc (Activa, Access, Shine)', premium: '₹843', base: '₹714 + GST' },
  { cc: '150cc – 350cc (Classic 350, Apache)', premium: '₹1,612', base: '₹1,366 + GST' },
  { cc: 'Above 350cc (Himalayan 450, 650 Twins)', premium: '₹3,309', base: '₹2,804 + GST' },
];

const FOUR_WHEELER_TARIFFS = [
  { cc: 'Up to 1000cc (Alto, WagonR, Tiago)', premium: '₹2,471', base: '₹2,094 + GST' },
  { cc: '1000cc – 1500cc (Swift, Creta, Nexon)', premium: '₹4,031', base: '₹3,416 + GST' },
  { cc: 'Above 1500cc (XUV700, Scorpio-N, Innova)', premium: '₹9,318', base: '₹7,897 + GST' },
];

type VehicleType = '2W' | '4W';
type PolicyStatus = 'Active / Expiring Soon' | 'Already Expired';

export default function TpInsuranceClient() {
  const [vehicleType, setVehicleType] = useState<VehicleType>('2W');
  const [regNumber, setRegNumber] = useState('');
  const [whatsapp, setWhatsapp] = useState('');
  const [email, setEmail] = useState('');
  const [policyStatus, setPolicyStatus] = useState<PolicyStatus>('Active / Expiring Soon');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      if (params.get('type')?.toLowerCase() === '4w') {
        setVehicleType('4W');
      }
    }
  }, []);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');
  const [copied, setCopied] = useState(false);

  const cleanPhone = whatsapp.replace(/\D/g, '').slice(-10);
  const cleanReg = regNumber.replace(/\s+/g, '').toUpperCase();
  const rtoPrefix = cleanReg.slice(0, 4) || 'PAN-IN';

  const buildSummaryText = () =>
    [
      'Hi TheInsuranceGuy! I want an instant Third-Party (TP) policy:',
      `• Vehicle Type: ${vehicleType === '2W' ? 'Two-Wheeler (Bike / Scooter)' : 'Four-Wheeler (Car / SUV)'}`,
      `• Reg Number: ${cleanReg}`,
      `• Policy Status: ${policyStatus}`,
      `• WhatsApp: ${cleanPhone}`,
      ...(email.trim() ? [`• Email: ${email.trim()}`] : []),
    ].join('\n');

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

    if (cleanReg.length < 6 || cleanPhone.length < 10) {
      setError('Please enter your vehicle registration number (e.g. MH12AB1234) and 10-digit WhatsApp number.');
      return;
    }

    setSubmitting(true);
    try {
      await sendTelegramLead({
        email: email.trim() || `${cleanPhone}@tp-insurance.theinsuranceguy.in`,
        whatsapp: cleanPhone,
        makeModel: `${vehicleType === '2W' ? '2W' : '4W'} TP — ${cleanReg}`,
        variant: `TP Instant | ${policyStatus}`,
        budget: 0,
        mode: 'tp-insurance',
        rto: rtoPrefix,
      });

      trackMetaEvent('Lead', {
        content_name: 'Instant TP Insurance',
        content_category: vehicleType === '2W' ? 'Two-Wheeler TP' : 'Four-Wheeler TP',
        currency: 'INR',
      });

      if (typeof window !== 'undefined' && typeof (window as unknown as { gtag?: (...args: unknown[]) => void }).gtag === 'function') {
        const gtag = (window as unknown as { gtag: (...args: unknown[]) => void }).gtag;
        gtag('event', 'generate_lead', {
          event_category: 'tp_insurance',
          event_label: `${vehicleType}_${policyStatus}`,
        });
        const adsSendTo =
          process.env.NEXT_PUBLIC_GOOGLE_ADS_TP_SEND_TO || 'AW-16621002141/-0fkCPr3ksMdEJ27wfU9';
        gtag('event', 'conversion', { send_to: adsSendTo });
      }

      await handleCopy();
      setSubmitted(true);
    } catch {
      setError('Could not submit right now. Please tap WhatsApp directly below.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="bg-slate-50 min-h-screen pt-24 pb-20">
      <section className="max-w-6xl mx-auto px-4 sm:px-6 pt-6 pb-14">
        <div className="grid lg:grid-cols-12 gap-10 items-start">
          {/* Left Column: Instant Trust + IRDAI Fixed Tariff */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-semibold tracking-wide uppercase">
              <ShieldCheck className="w-4 h-4 text-emerald-700" />
              Official Policy PDF in 5 Mins • Zero Spam Calls
            </div>

            <h1 className="font-serif text-4xl sm:text-5xl font-bold text-emerald-950 leading-[1.12] tracking-tight">
              Instant Third-Party Insurance{' '}
              <span className="text-emerald-700 italic">for Bike &amp; Car.</span>
            </h1>

            <p className="text-slate-600 text-lg leading-relaxed max-w-2xl">
              Third-Party (TP) rates are <strong className="text-slate-900">100% government-fixed by IRDAI</strong>—the
              price is identical everywhere. Get your official <strong className="text-slate-900">Tata AIG / IndusInd</strong>{' '}
              policy PDF straight on WhatsApp in minutes, without telemarketer spam.
            </p>

            {/* 3 Quick Value Pills */}
            <div className="grid sm:grid-cols-3 gap-3 pt-1">
              <div className="bg-white border border-slate-200/80 rounded-2xl p-4 shadow-sm">
                <Clock className="w-4 h-4 text-emerald-700 mb-1.5" />
                <p className="text-xs font-bold uppercase tracking-wider text-emerald-800">5-Min Issuance</p>
                <p className="text-sm text-slate-600 mt-1">Share reg no., pay official insurer link directly, get PDF.</p>
              </div>
              <div className="bg-white border border-slate-200/80 rounded-2xl p-4 shadow-sm">
                <FileCheck2 className="w-4 h-4 text-emerald-700 mb-1.5" />
                <p className="text-xs font-bold uppercase tracking-wider text-emerald-800">Instant Vahan Sync</p>
                <p className="text-sm text-slate-600 mt-1">Updates on Parivahan / mParivahan immediately for challan safety.</p>
              </div>
              <div className="bg-white border border-slate-200/80 rounded-2xl p-4 shadow-sm">
                <ShieldCheck className="w-4 h-4 text-emerald-700 mb-1.5" />
                <p className="text-xs font-bold uppercase tracking-wider text-emerald-800">Zero Spam Promise</p>
                <p className="text-sm text-slate-600 mt-1">One advisor on WhatsApp. No call-center harassment ever.</p>
              </div>
            </div>

            {/* IRDAI Tariff Reference Card */}
            <div className="bg-emerald-950 text-white rounded-3xl p-6 sm:p-7 shadow-xl border border-emerald-900">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                <span className="text-xs font-bold uppercase tracking-widest text-emerald-300">
                  Final IRDAI TP Prices (Incl. 18% GST)
                </span>
                <span className="text-xs bg-emerald-900 text-emerald-200 px-3 py-1 rounded-full border border-emerald-700">
                  PAN India (Excl. HR, RJ, MP, CG)
                </span>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div className="bg-emerald-900/50 rounded-2xl p-4 border border-emerald-800/80">
                  <div className="flex items-center gap-2 text-emerald-300 text-xs font-bold uppercase mb-2.5">
                    <Bike className="w-4 h-4" /> Two-Wheeler (1 Year)
                  </div>
                  <ul className="space-y-2 text-xs text-emerald-100/90">
                    {TWO_WHEELER_TARIFFS.map((row) => (
                      <li key={row.cc} className="flex justify-between gap-2 border-b border-emerald-800/60 pb-1.5 last:border-0 last:pb-0">
                        <span className="text-emerald-200/90">{row.cc}</span>
                        <span className="text-right shrink-0">
                          <span className="font-bold text-white block">{row.premium}</span>
                          <span className="text-[10px] text-emerald-300/75">{row.base}</span>
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="bg-emerald-900/50 rounded-2xl p-4 border border-emerald-800/80">
                  <div className="flex items-center gap-2 text-amber-300 text-xs font-bold uppercase mb-2.5">
                    <Car className="w-4 h-4" /> Private Car (1 Year)
                  </div>
                  <ul className="space-y-2 text-xs text-emerald-100/90">
                    {FOUR_WHEELER_TARIFFS.map((row) => (
                      <li key={row.cc} className="flex justify-between gap-2 border-b border-emerald-800/60 pb-1.5 last:border-0 last:pb-0">
                        <span className="text-emerald-200/90">{row.cc}</span>
                        <span className="text-right shrink-0">
                          <span className="font-bold text-white block">{row.premium}</span>
                          <span className="text-[10px] text-emerald-300/75">{row.base}</span>
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Ultra-Fast 3-Field Form */}
          <div className="lg:col-span-5">
            <div className="bg-white rounded-3xl shadow-xl border border-slate-200 p-6 sm:p-8 sticky top-24">
              {!submitted ? (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="border-b border-slate-100 pb-4">
                    <h2 className="font-serif text-2xl font-bold text-emerald-950">
                      Get Your TP Policy in 5 Mins
                    </h2>
                    <p className="text-sm text-slate-500 mt-1">
                      Takes 15 seconds. Direct insurer payment link sent on WhatsApp.
                    </p>
                  </div>

                  {/* Vehicle Type Toggle */}
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-2">
                      1. Select Vehicle Type
                    </label>
                    <div className="grid grid-cols-2 gap-3">
                      <button
                        type="button"
                        onClick={() => setVehicleType('2W')}
                        className={`flex items-center justify-center gap-2 py-3 px-4 rounded-xl border text-sm font-semibold transition ${
                          vehicleType === '2W'
                            ? 'bg-emerald-950 text-white border-emerald-950 shadow-sm'
                            : 'bg-white text-slate-700 border-slate-200 hover:border-emerald-400'
                        }`}
                      >
                        <Bike className="w-4 h-4" /> Two-Wheeler
                      </button>
                      <button
                        type="button"
                        onClick={() => setVehicleType('4W')}
                        className={`flex items-center justify-center gap-2 py-3 px-4 rounded-xl border text-sm font-semibold transition ${
                          vehicleType === '4W'
                            ? 'bg-emerald-950 text-white border-emerald-950 shadow-sm'
                            : 'bg-white text-slate-700 border-slate-200 hover:border-emerald-400'
                        }`}
                      >
                        <Car className="w-4 h-4" /> Four-Wheeler
                      </button>
                    </div>
                  </div>

                  {/* Registration Number */}
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">
                      2. Vehicle Registration Number *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder={vehicleType === '2W' ? 'e.g. MH12AB1234' : 'e.g. GJ01CD5678'}
                      value={regNumber}
                      onChange={(e) => setRegNumber(e.target.value.toUpperCase())}
                      className="w-full px-4 py-3.5 rounded-xl border border-slate-200 text-slate-900 font-semibold tracking-wider uppercase text-sm focus:outline-none focus:ring-2 focus:ring-emerald-600"
                    />
                  </div>

                  {/* Policy Status */}
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">
                      Current Policy Status
                    </label>
                    <div className="grid grid-cols-2 gap-2.5">
                      {(['Active / Expiring Soon', 'Already Expired'] as PolicyStatus[]).map((status) => (
                        <button
                          key={status}
                          type="button"
                          onClick={() => setPolicyStatus(status)}
                          className={`py-2.5 px-3 rounded-xl border text-xs font-semibold transition ${
                            policyStatus === status
                              ? 'bg-emerald-50 text-emerald-900 border-emerald-500'
                              : 'bg-white text-slate-600 border-slate-200 hover:border-slate-300'
                          }`}
                        >
                          {status}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* WhatsApp Number */}
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">
                      3. WhatsApp Number (for Policy PDF) *
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="10-digit mobile number"
                      value={whatsapp}
                      onChange={(e) => setWhatsapp(e.target.value)}
                      className="w-full px-4 py-3.5 rounded-xl border border-slate-200 text-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-600"
                    />
                  </div>

                  {/* Optional Email */}
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">
                      Email for Policy Copy <span className="text-slate-400 font-normal normal-case">(Optional)</span>
                    </label>
                    <input
                      type="email"
                      placeholder="you@example.com (for official insurer PDF)"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 text-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-600"
                    />
                  </div>

                  {error && (
                    <div className="flex items-start gap-2 text-xs text-red-700 bg-red-50 border border-red-200 rounded-xl p-3">
                      <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                      <span>{error}</span>
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full py-4 px-6 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white font-semibold text-base shadow-lg shadow-emerald-700/20 flex items-center justify-center gap-2 transition disabled:opacity-60"
                  >
                    {submitting ? 'Fetching Official Quote...' : 'Get Instant TP Link & PDF'}
                    <ArrowRight className="w-4 h-4" />
                  </button>

                  <div className="flex items-center justify-center gap-2 text-xs text-slate-500 pt-1">
                    <Lock className="w-3.5 h-3.5 text-emerald-700" />
                    <span>Pay directly to Tata AIG / IndusInd. Zero telemarketing calls.</span>
                  </div>
                </form>
              ) : (
                <div className="space-y-5 py-2">
                  <div className="w-12 h-12 rounded-2xl bg-emerald-100 text-emerald-700 flex items-center justify-center">
                    <CheckCircle2 className="w-7 h-7" />
                  </div>
                  <div>
                    <h2 className="font-serif text-2xl font-bold text-emerald-950">
                      Request Received!
                    </h2>
                    <p className="text-sm text-slate-600 mt-1.5">
                      We&apos;ve received <strong className="text-slate-900">{cleanReg}</strong> ({vehicleType}). Tap below
                      to open WhatsApp right now for fastest 5-minute issuance:
                    </p>
                  </div>

                  <a
                    href={getWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-4 px-5 rounded-xl bg-[#25D366] hover:bg-[#1ebe5d] text-white font-bold text-base shadow-lg flex items-center justify-center gap-2 transition"
                  >
                    <MessageCircle className="w-5 h-5" />
                    Open WhatsApp for Instant PDF
                  </a>

                  <button
                    type="button"
                    onClick={handleCopy}
                    className="w-full py-3 px-4 rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-700 text-sm font-medium flex items-center justify-center gap-2 transition"
                  >
                    {copied ? <Check className="w-4 h-4 text-emerald-700" /> : <Copy className="w-4 h-4" />}
                    {copied ? 'Details Copied!' : 'Copy Vehicle Details'}
                  </button>
                </div>
              )}

              <div className="mt-6 pt-5 border-t border-slate-100 text-center">
                <p className="text-xs text-slate-500">
                  Buying a brand-new car instead?{' '}
                  <Link href="/new-car-audit" className="text-emerald-700 font-semibold hover:underline">
                    Audit your dealer quote →
                  </Link>
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
