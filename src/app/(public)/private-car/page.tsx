"use client";
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  CheckCircle2,
  ShieldCheck,
  ChevronRight,
  Car,
  Fuel,
  KeyRound,
  Zap,
  Droplets,
  Wrench,
  MessageCircle,
} from 'lucide-react';
import Link from 'next/link';

const TABS = [
  { id: 'new', label: 'New Car' },
  { id: 'used', label: 'Used Car' },
  { id: 'rollover', label: 'Rollover / Renewal' },
] as const;

type TabId = (typeof TABS)[number]['id'];

const CONTENT: Record<
  TabId,
  {
    title: string;
    desc: string;
    features: { bold: string; text: string }[];
    cta: string;
    href: string;
  }
> = {
  new: {
    title: 'New Car Protection',
    desc: 'Dealerships quote inflated lump sums while quietly skipping high-value riders. Get an official line-by-line policy built for 100% claim protection.',
    features: [
      { bold: 'Return to Invoice (RTI)', text: 'Receive full on-road invoice value (including RTO & GST) in total loss or theft.' },
      { bold: 'Zero Depreciation + Consumables', text: '100% payout on fiber, glass, metal, nuts, bolts, engine oil & coolant.' },
      { bold: 'Engine & Battery Protect', text: 'Protects against monsoon hydrostatic lock and EV high-voltage battery water ingress.' },
    ],
    cta: 'Compare New Car Options',
    href: '/calculator',
  },
  used: {
    title: 'Used Car Shield',
    desc: 'Buying a pre-owned car? Never blindly trust the previous owner’s leftover policy—hidden deductibles or wrong NCB declarations can void claims.',
    features: [
      { bold: 'RC & Policy Transfer Support', text: 'Smooth endorsement paperwork so your name and NCB match your RC.' },
      { bold: 'Pre-Existing Damage Inspection', text: 'Guided inspection so there are zero surprises when a claim arises.' },
      { bold: 'Unlock Zero Dep (Up to 7 Yrs)', text: 'Eligible pre-owned cars get Zero Depreciation & Consumables protection.' },
    ],
    cta: 'Get Used Car Quote',
    href: '/diamond-wizard?mode=used',
  },
  rollover: {
    title: 'Rollover & Renewal Audit',
    desc: 'Switching insurers or renewing? Most apps slash your IDV just to look cheap—leaving you lakhs short during a major loss.',
    features: [
      { bold: 'IDV & NCB Calibration', text: 'Verify true market IDV and protect your 20%–50% No Claim Bonus.' },
      { bold: 'Strip Useless Duplicate Covers', text: 'Skip redundant RSA or duplicate ₹15L PA cover if you already hold one.' },
      { bold: 'Zero Telemarketer Spam', text: 'One dedicated advisor on WhatsApp—never sold to 20 call centers.' },
    ],
    cta: 'Audit My Renewal',
    href: '/diamond-wizard?mode=renewal',
  },
};

const MISSED_COVERS = [
  {
    icon: Car,
    title: 'Daily Allowance Plus',
    desc: 'Pays a daily cash/cab allowance while your car sits at the workshop for approved repairs—so you aren’t stranded.',
  },
  {
    icon: Fuel,
    title: 'Misfuelling Cover',
    desc: 'Accidentally filled petrol in a diesel tank (or vice versa)? Covers fuel system flushing and pump damage.',
  },
  {
    icon: Droplets,
    title: 'Engine & Hydrostatic Lock',
    desc: 'Base policies reject flood-seized engines as consequential damage. Engine Secure covers pistons, rods & crankshaft.',
  },
  {
    icon: Zap,
    title: 'EV Battery & Charger Cover',
    desc: 'Covers water ingress, short-circuit & accidental damage to EV battery packs and home wallbox chargers.',
  },
  {
    icon: KeyRound,
    title: 'Key, Lock & Tyre/Rim Secure',
    desc: 'Smart key fobs and alloy/run-flat tyres cost ₹25,000–₹75,000+. Covered without losing your base NCB.',
  },
  {
    icon: Wrench,
    title: 'Consumables + NCB Protect',
    desc: 'Pays for oils, coolants, AC gas & fasteners during repairs, and preserves your 20%–50% NCB after an eligible claim.',
  },
];

export default function PrivateCarPage() {
  const [activeTab, setActiveTab] = useState<TabId>('new');
  const current = CONTENT[activeTab];

  return (
    <main className="pt-20 min-h-screen bg-slate-50">
      {/* HERO */}
      <section className="text-center pt-20 pb-14 px-6 bg-white border-b border-slate-100">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-semibold uppercase tracking-wider mb-5">
          <ShieldCheck className="w-4 h-4 text-emerald-700" />
          Curated Car Insurance • Zero Spam Advisory
        </div>
        <h1 className="text-4xl md:text-7xl font-serif text-emerald-950 mb-6 tracking-tight">
          Car Insurance, Built Right.
        </h1>
        <p className="text-lg text-slate-600 max-w-2xl mx-auto mb-10 leading-relaxed">
          Whether it&apos;s a brand-new SUV, a pre-owned buy, or an annual rollover—we strip dealer padding and build
          policies that actually pay out at claim time.
        </p>

        {/* GLIDER NAV */}
        <div className="inline-flex bg-slate-100 p-2 rounded-full relative shadow-inner overflow-x-auto max-w-full">
          {TABS.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`relative z-10 px-6 md:px-8 py-3 rounded-full font-bold text-sm transition-colors duration-200 whitespace-nowrap ${
                activeTab === tab.id ? 'text-white' : 'text-slate-500 hover:text-emerald-700'
              }`}
            >
              {activeTab === tab.id && (
                <motion.div
                  layoutId="glider"
                  className="absolute inset-0 bg-emerald-700 rounded-full shadow-lg shadow-emerald-900/20"
                  transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                />
              )}
              <span className="relative z-20">{tab.label}</span>
            </button>
          ))}
        </div>
      </section>

      {/* DYNAMIC TAB CARD */}
      <section className="py-14 px-6">
        <div className="max-w-4xl mx-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.25 }}
              className="bg-white rounded-[32px] border border-slate-200 p-8 md:p-12 shadow-sm"
            >
              <h2 className="text-3xl font-serif text-emerald-950 mb-3">{current.title}</h2>
              <p className="text-slate-600 mb-8 leading-relaxed">{current.desc}</p>

              <div className="space-y-4 mb-10">
                {current.features.map((f) => (
                  <div key={f.bold} className="flex items-start gap-3 p-4 rounded-2xl bg-slate-50 border border-slate-200/70">
                    <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                    <p className="text-sm text-slate-700">
                      <strong className="text-slate-900">{f.bold}:</strong> {f.text}
                    </p>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap gap-3">
                <Link
                  href={current.href}
                  className="flex-1 min-w-[220px] py-4 px-6 bg-emerald-700 text-white font-bold rounded-xl hover:bg-emerald-800 transition flex items-center justify-center gap-2"
                >
                  {current.cta} <ChevronRight size={18} />
                </Link>
                <a
                  href="https://wa.me/message/STEVTRHZLMTPJ1"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="py-4 px-6 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-800 font-semibold text-sm flex items-center gap-2 transition"
                >
                  <MessageCircle size={18} className="text-emerald-700" /> Finalise Quote on WhatsApp
                </a>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* COVERS MOST BUYERS MISS */}
      <section className="pb-20 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-10">
            <p className="text-xs font-bold uppercase tracking-widest text-emerald-700 mb-2">
              Beyond Basic Bumper-to-Bumper
            </p>
            <h2 className="font-serif text-3xl md:text-4xl text-emerald-950 font-bold">
              Covers Most Policies Quietly Skip
            </h2>
            <p className="text-slate-600 text-sm mt-2 max-w-xl mx-auto">
              Showrooms sell &ldquo;Zero Dep&rdquo; and stop there. These riders save ₹20,000–₹1,50,000+ when real-world
              incidents happen.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {MISSED_COVERS.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
                  <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center mb-4">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="font-serif text-lg font-bold text-emerald-950 mb-2">{item.title}</h3>
                  <p className="text-xs text-slate-600 leading-relaxed">{item.desc}</p>
                </div>
              );
            })}
          </div>

          <div className="mt-10 text-center">
            <p className="text-xs text-slate-500">
              Only need mandatory Third-Party liability?{' '}
              <Link href="/tp-insurance" className="text-emerald-700 font-semibold hover:underline">
                Get an instant TP policy in 5 mins →
              </Link>
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
