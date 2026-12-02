"use client";
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  CheckCircle2,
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
    title: 'New Car Insurance',
    desc: 'Dealerships hand you a single lump-sum figure and skip key riders. Get a clean policy breakup where every rupee and add-on is clear before delivery.',
    features: [
      { bold: 'Return to Invoice (RTI)', text: 'Covers your full on-road invoice value (including road tax and GST) in theft or total loss.' },
      { bold: 'Zero Depreciation + Consumables', text: 'Full payout on metal, fiber, glass, engine oil, coolant and fasteners.' },
      { bold: 'Engine & EV Battery Protect', text: 'Covers flood hydrostatic lock and EV battery water ingress.' },
    ],
    cta: 'Compare New Car Quotes',
    href: '/calculator',
  },
  used: {
    title: 'Used Car Insurance',
    desc: 'Never rely on the previous owner’s leftover policy. Hidden deductibles or mismatched NCB can stall a claim right when you need it.',
    features: [
      { bold: 'Name & RC Endorsement', text: 'We handle the ownership transfer on your policy cleanly.' },
      { bold: 'Guided Inspection', text: 'Simple inspection process so pre-existing marks are documented properly.' },
      { bold: 'Zero Dep Eligibility', text: 'Available for eligible pre-owned cars up to 7 years old.' },
    ],
    cta: 'Get Used Car Quote',
    href: '/diamond-wizard?mode=used',
  },
  rollover: {
    title: 'Rollover & Renewal',
    desc: 'Renewing online often slashes your IDV just to make the price look lower. We calibrate your real market IDV and strip duplicate covers.',
    features: [
      { bold: 'True Market IDV & NCB', text: 'Protect your 20% to 50% No Claim Bonus and keep your insured value accurate.' },
      { bold: 'No Duplicate Riders', text: 'Remove redundant RSA or duplicate ₹15L Personal Accident cover if you already hold one.' },
      { bold: 'Single Point of Contact', text: 'One advisor on WhatsApp for renewals and claims—no call-center spam.' },
    ],
    cta: 'Check Renewal Options',
    href: '/diamond-wizard?mode=renewal',
  },
};

const MISSED_COVERS = [
  {
    icon: Car,
    title: 'Daily Allowance Plus',
    desc: 'Pays a daily cab or rental allowance while your car is in the workshop for an approved repair.',
  },
  {
    icon: Fuel,
    title: 'Misfuelling Cover',
    desc: 'Accidentally filled petrol in a diesel car or vice versa? Covers fuel tank flushing and pump repairs.',
  },
  {
    icon: Droplets,
    title: 'Engine & Hydrostatic Lock',
    desc: 'Base policies exclude flood-seized engines. Engine Secure covers pistons, connecting rods and crankshaft.',
  },
  {
    icon: Zap,
    title: 'EV Battery & Charger Cover',
    desc: 'Covers water ingress, short-circuits and accidental damage to EV battery packs and home chargers.',
  },
  {
    icon: KeyRound,
    title: 'Key, Lock & Tyre Secure',
    desc: 'Smart key fobs and alloy/run-flat tyres can cost ₹25,000–₹75,000+. Covered without losing base NCB.',
  },
  {
    icon: Wrench,
    title: 'Consumables + NCB Protect',
    desc: 'Covers oils, coolants and AC gas during repairs, and keeps your 20%–50% NCB intact after an eligible claim.',
  },
];

export default function PrivateCarPage() {
  const [activeTab, setActiveTab] = useState<TabId>('new');
  const current = CONTENT[activeTab];

  return (
    <main className="pt-20 min-h-screen bg-slate-50">
      {/* HERO */}
      <section className="text-center pt-20 pb-14 px-6 bg-white border-b border-slate-100">
        <p className="text-xs font-bold uppercase tracking-widest text-emerald-700 mb-4">
          Private Car Insurance
        </p>
        <h1 className="text-4xl md:text-7xl font-serif text-emerald-950 mb-6 tracking-tight">
          Car Insurance That Pays.
        </h1>
        <p className="text-lg text-slate-600 max-w-2xl mx-auto mb-10 leading-relaxed">
          New car, pre-owned buy, or annual renewal. Clear coverage without dealer markups or call-center spam.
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
              Optional Add-Ons Worth Knowing
            </p>
            <h2 className="font-serif text-3xl md:text-4xl text-emerald-950 font-bold">
              Coverages Most Buyers Miss
            </h2>
            <p className="text-slate-600 text-sm mt-2 max-w-xl mx-auto">
              Standard quotes stop at Zero Dep. These add-ons protect you from the unexpected workshop bills that catch
              most owners off guard.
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
              Only need mandatory Third-Party cover?{' '}
              <Link href="/tp-insurance" className="text-emerald-700 font-semibold hover:underline">
                Get an instant TP policy →
              </Link>
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
