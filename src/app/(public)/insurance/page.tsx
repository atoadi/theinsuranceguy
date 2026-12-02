import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { createClient } from '@supabase/supabase-js';
import { MapPin, ShieldCheck, ArrowRight, Calculator, Bike, Car } from 'lucide-react';
import { MAJOR_CITY_META, formatCityName, toCitySlug } from '@/lib/city-seo-data';

export const metadata: Metadata = {
  title: 'Car & Bike Insurance by City | 2W TP, 4W TP & New Car Audit India',
  description:
    'Explore city-wise Third-Party (TP) rates, verified cashless garages, and new car insurance benchmarks (XEV 9S, XUV 7XO & SUVs) across India. Zero spam calls.',
  alternates: {
    canonical: 'https://www.theinsuranceguy.in/insurance',
  },
};

const getSupabase = () => {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !key) return null;
  return createClient(url, key);
};

export default async function InsuranceCitiesIndexPage() {
  const supabase = getSupabase();
  const { data } = supabase ? await supabase.from('garages').select('c') : { data: null };

  const slugSet = new Set<string>(Object.keys(MAJOR_CITY_META));
  for (const row of data || []) {
    if (row.c?.trim()) slugSet.add(toCitySlug(row.c));
  }

  const cities = Array.from(slugSet)
    .map((slug) => ({
      slug,
      name: formatCityName(slug),
      meta: MAJOR_CITY_META[slug],
    }))
    .sort((a, b) => a.name.localeCompare(b.name));

  return (
    <main className="min-h-screen bg-slate-50 pt-28 pb-20">
      <section className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="max-w-3xl mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-semibold uppercase tracking-wider mb-4">
            <ShieldCheck className="w-4 h-4 text-emerald-700" />
            City-Wise Insurance &amp; RTO Intelligence
          </div>
          <h1 className="font-serif text-4xl sm:text-5xl font-bold text-emerald-950 leading-tight">
            Car &amp; Bike Insurance Across India
          </h1>
          <p className="text-slate-600 text-lg mt-4">
            Select your city to view local RTO codes, verified cashless garages, GST-inclusive Two-Wheeler &amp; Four-Wheeler
            Third-Party tariffs, and new SUV quote benchmarks.
          </p>

          <div className="flex flex-wrap gap-3 mt-6">
            <Link
              href="/tp-insurance"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-emerald-700 text-white text-sm font-semibold hover:bg-emerald-800 transition"
            >
              <Bike className="w-4 h-4" /> Instant 2W / 4W TP
            </Link>
            <Link
              href="/new-car-audit"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white border border-slate-200 text-emerald-950 text-sm font-semibold hover:border-emerald-500 transition"
            >
              <Car className="w-4 h-4" /> New Car Quote Audit
            </Link>
            <Link
              href="/calculator"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white border border-slate-200 text-emerald-950 text-sm font-semibold hover:border-emerald-500 transition"
            >
              <Calculator className="w-4 h-4" /> Live Calculator
            </Link>
          </div>
        </div>

        <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {cities.map((c) => (
            <Link
              key={c.slug}
              href={`/insurance/${encodeURIComponent(c.slug)}`}
              className="group bg-white rounded-2xl border border-slate-200 p-5 hover:border-emerald-500 hover:shadow-md transition flex items-center justify-between"
            >
              <div>
                <div className="flex items-center gap-1.5 text-emerald-950 font-semibold group-hover:text-emerald-700">
                  <MapPin className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>{c.name}</span>
                </div>
                <p className="text-xs text-slate-500 mt-1">
                  {c.meta ? `${c.meta.state} • ${c.meta.rtos[0]}` : '2W TP • 4W TP • New Car'}
                </p>
              </div>
              <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-emerald-700 group-hover:translate-x-0.5 transition" />
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}
