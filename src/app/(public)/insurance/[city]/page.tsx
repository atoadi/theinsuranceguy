import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { createClient } from '@supabase/supabase-js';
import {
  ShieldCheck,
  MapPin,
  Bike,
  Car,
  Calculator,
  ArrowRight,
  Wrench,
  CheckCircle2,
  Sparkles,
} from 'lucide-react';
import { MAJOR_CITY_META, formatCityName, toCitySlug } from '@/lib/city-seo-data';

interface Props {
  params: Promise<{ city: string }>;
}

const getSupabase = () => {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !key) return null;
  return createClient(url, key);
};

export async function generateStaticParams() {
  const slugSet = new Set<string>(Object.keys(MAJOR_CITY_META));
  const supabase = getSupabase();
  if (supabase) {
    const { data } = await supabase.from('garages').select('c');
    for (const row of data || []) {
      if (row.c?.trim()) slugSet.add(toCitySlug(row.c));
    }
  }
  return Array.from(slugSet).map((city) => ({ city: encodeURIComponent(city) }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { city: rawCity } = await params;
  const slug = toCitySlug(decodeURIComponent(rawCity));
  const cityName = formatCityName(rawCity);
  const meta = MAJOR_CITY_META[slug];
  const rtoSnippet = meta ? ` (${meta.rtos.slice(0, 3).join(', ')})` : '';

  return {
    title: `Car & Bike Insurance in ${cityName}${rtoSnippet} | 2W TP, 4W TP & New Car Quote`,
    description: `Instant Two-Wheeler TP (from ₹635 incl. GST), Car TP (from ₹2,471 incl. GST), new car dealer quote audit (XEV 9S, XUV 7XO) & verified cashless garages in ${cityName}. Zero spam calls.`,
    alternates: {
      canonical: `https://www.theinsuranceguy.in/insurance/${encodeURIComponent(slug)}`,
    },
    openGraph: {
      title: `Car & Bike Insurance in ${cityName} | TheInsuranceGuy`,
      description: `Compare IRDAI Third-Party rates, new SUV dealer quotes, live calculator & cashless garages in ${cityName}.`,
      type: 'website',
    },
  };
}

export default async function CityInsurancePage({ params }: Props) {
  const { city: rawCity } = await params;
  const decoded = decodeURIComponent(rawCity);
  const slug = toCitySlug(decoded);
  const cityName = formatCityName(rawCity);
  const meta = MAJOR_CITY_META[slug];
  const dbCityQuery = decoded.replace(/-/g, ' ');

  const supabase = getSupabase();
  const garages = supabase
    ? (await supabase.from('garages').select('n, b, a').ilike('c', dbCityQuery).limit(6)).data ?? []
    : [];

  const garageCountRes = supabase
    ? await supabase.from('garages').select('id', { count: 'exact', head: true }).ilike('c', dbCityQuery)
    : null;
  const totalGarages = garageCountRes?.count ?? garages.length;
  const brands = Array.from(new Set(garages.map((g) => g.b).filter(Boolean))).slice(0, 5);

  const faqs = [
    {
      q: `What is the Two-Wheeler Third-Party (TP) insurance price in ${cityName}?`,
      a: `IRDAI Third-Party bike & scooter rates are fixed across India: ₹635 (up to 75cc), ₹843 (75cc–150cc like Activa/Access), ₹1,612 (150cc–350cc), and ₹3,309 (above 350cc), all inclusive of 18% GST.`,
    },
    {
      q: `What is the Four-Wheeler Third-Party car insurance rate in ${cityName}?`,
      a: `Private car Third-Party rates (inclusive of 18% GST) are ₹2,471 (up to 1000cc), ₹4,031 (1000cc–1500cc), and ₹9,318 (above 1500cc).`,
    },
    {
      q: `Can I buy new car insurance outside the ${cityName} dealership for an XEV 9S or XUV 7XO?`,
      a: `Yes. Under IRDAI rules, showroom insurance is optional. Direct Tata AIG / IndusInd quotes typically save ₹15,000–₹25,000 over inflated dealership quotes while keeping full Return to Invoice (RTI), Engine Secure, and cashless claim support in ${cityName}.`,
    },
    {
      q: `Are cashless garages available in ${cityName} for outside policies?`,
      a: `Yes. Cashless repairs depend on the insurer's tie-up with ${cityName} workshops—not whether you bought from the dealer. You can verify active garages in ${cityName} directly on our garage network page.`,
    },
  ];

  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'InsuranceAgency',
      name: `TheInsuranceGuy — ${cityName}`,
      url: `https://www.theinsuranceguy.in/insurance/${encodeURIComponent(slug)}`,
      areaServed: {
        '@type': 'City',
        name: cityName,
      },
      description: `Two-wheeler TP, four-wheeler TP, and new car insurance advisory in ${cityName}.`,
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.theinsuranceguy.in' },
        { '@type': 'ListItem', position: 2, name: 'Cities', item: 'https://www.theinsuranceguy.in/insurance' },
        {
          '@type': 'ListItem',
          position: 3,
          name: cityName,
          item: `https://www.theinsuranceguy.in/insurance/${encodeURIComponent(slug)}`,
        },
      ],
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: faqs.map((item) => ({
        '@type': 'Question',
        name: item.q,
        acceptedAnswer: { '@type': 'Answer', text: item.a },
      })),
    },
  ];

  return (
    <main className="min-h-screen bg-slate-50 pt-28 pb-20">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-12">
        {/* HERO */}
        <section className="bg-white rounded-3xl border border-slate-200 p-8 sm:p-10 shadow-sm">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-semibold uppercase tracking-wider mb-4">
            <MapPin className="w-4 h-4 text-emerald-700" />
            {cityName} {meta ? `• ${meta.state}` : ''} • Zero Spam Advisory
          </div>

          <h1 className="font-serif text-3xl sm:text-5xl font-bold text-emerald-950 leading-tight">
            Car &amp; Bike Insurance in {cityName}
          </h1>

          <p className="text-slate-600 text-lg mt-4 max-w-3xl">
            Get instant IRDAI-fixed <strong>Two-Wheeler &amp; Four-Wheeler Third-Party (TP)</strong> policy PDFs in 5
            minutes, audit inflated new-car dealership quotes (<strong>XEV 9S, XUV 7XO &amp; SUVs</strong>), or run numbers
            on our live calculator—with zero telemarketer spam.
          </p>

          {meta && (
            <div className="flex flex-wrap gap-2 mt-5">
              {meta.rtos.map((rto) => (
                <span
                  key={rto}
                  className="px-3 py-1 rounded-full bg-slate-100 text-slate-700 text-xs font-semibold"
                >
                  {rto}
                </span>
              ))}
            </div>
          )}

          <div className="grid sm:grid-cols-3 gap-4 mt-8">
            <Link
              href="/tp-insurance"
              className="p-5 rounded-2xl bg-emerald-950 text-white hover:bg-emerald-900 transition flex flex-col justify-between"
            >
              <div>
                <Bike className="w-5 h-5 text-emerald-300 mb-2" />
                <h2 className="font-serif text-xl font-bold">2W Third-Party</h2>
                <p className="text-xs text-emerald-200 mt-1">From ₹635 incl. GST • Official PDF in 5 mins</p>
              </div>
              <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-300 mt-4">
                Issue 2W TP Now <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </Link>

            <Link
              href="/tp-insurance?type=4w"
              className="p-5 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-950 hover:border-emerald-500 transition flex flex-col justify-between"
            >
              <div>
                <Car className="w-5 h-5 text-emerald-700 mb-2" />
                <h2 className="font-serif text-xl font-bold">4W Car TP</h2>
                <p className="text-xs text-slate-600 mt-1">From ₹2,471 incl. GST • Direct insurer link</p>
              </div>
              <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-700 mt-4">
                Issue Car TP Now <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </Link>

            <Link
              href="/new-car-audit"
              className="p-5 rounded-2xl bg-white border border-slate-200 text-emerald-950 hover:border-emerald-500 transition flex flex-col justify-between"
            >
              <div>
                <Sparkles className="w-5 h-5 text-amber-600 mb-2" />
                <h2 className="font-serif text-xl font-bold">New Car Quote Audit</h2>
                <p className="text-xs text-slate-600 mt-1">Beat {cityName} dealer quotes on XEV 9S, XUV 7XO &amp; SUVs</p>
              </div>
              <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-700 mt-4">
                Audit Dealer Quote <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </Link>
          </div>
        </section>

        {/* TP RATES + NEW CAR BENCHMARKS */}
        <section className="grid lg:grid-cols-2 gap-6">
          <div className="bg-white rounded-3xl border border-slate-200 p-7">
            <h2 className="font-serif text-2xl font-bold text-emerald-950 mb-2">
              Third-Party (TP) Rates in {cityName} (Incl. 18% GST)
            </h2>
            <p className="text-sm text-slate-600 mb-5">
              IRDAI Third-Party premiums are identical across every insurer in {cityName}. Pay the official Tata AIG /
              IndusInd link directly and get your Vahan-synced PDF in minutes.
            </p>
            <div className="space-y-3 text-sm">
              <div className="flex justify-between py-2 border-b border-slate-100">
                <span className="text-slate-700">Scooter / Bike (75cc – 150cc, e.g. Activa)</span>
                <strong className="text-emerald-950">₹843</strong>
              </div>
              <div className="flex justify-between py-2 border-b border-slate-100">
                <span className="text-slate-700">Bike / Scooter (150cc – 350cc, e.g. Classic 350)</span>
                <strong className="text-emerald-950">₹1,612</strong>
              </div>
              <div className="flex justify-between py-2 border-b border-slate-100">
                <span className="text-slate-700">Private Car (Up to 1000cc)</span>
                <strong className="text-emerald-950">₹2,471</strong>
              </div>
              <div className="flex justify-between py-2 border-b border-slate-100">
                <span className="text-slate-700">Private Car (1000cc – 1500cc)</span>
                <strong className="text-emerald-950">₹4,031</strong>
              </div>
              <div className="flex justify-between py-2">
                <span className="text-slate-700">SUV / Car (Above 1500cc)</span>
                <strong className="text-emerald-950">₹9,318</strong>
              </div>
            </div>
          </div>

          <div className="bg-emerald-950 text-white rounded-3xl p-7 flex flex-col justify-between">
            <div>
              <h2 className="font-serif text-2xl font-bold mb-2">
                New Car Insurance &amp; Live Calculator ({cityName})
              </h2>
              <p className="text-sm text-emerald-100/85 mb-5">
                Buying an <strong>XEV 9S</strong>, <strong>XUV 7XO</strong>, or new SUV in {cityName}? Don&apos;t pay
                showroom markups without checking real Tata AIG benchmarks first:
              </p>
              <ul className="space-y-2.5 text-sm text-emerald-100">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span><strong>Mahindra XEV 9S (Pack 3 Above):</strong> 1+3 Top Plan benchmark ₹83,878 (Base from ₹50,846)</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span><strong>Mahindra XUV 7XO (AX7 Diesel AT):</strong> 1+3 Top Plan benchmark ₹84,238 (Base from ₹72,398)</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span>Includes Return to Invoice (RTI), Engine/Battery Protect &amp; Zero Dep checks</span>
                </li>
              </ul>
            </div>

            <div className="flex flex-wrap gap-3 mt-6">
              <Link
                href="/calculator"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white text-emerald-950 text-sm font-bold hover:bg-emerald-50 transition"
              >
                <Calculator className="w-4 h-4" /> Open Live Calculator
              </Link>
              <Link
                href="/new-car-audit"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-emerald-800 text-white text-sm font-semibold hover:bg-emerald-700 transition"
              >
                Audit My Dealer Quote →
              </Link>
            </div>
          </div>
        </section>

        {/* LOCAL CASHLESS GARAGES */}
        <section className="bg-white rounded-3xl border border-slate-200 p-7">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-5">
            <div>
              <h2 className="font-serif text-2xl font-bold text-emerald-950 flex items-center gap-2">
                <Wrench className="w-5 h-5 text-emerald-700" />
                Cashless Garages in {cityName} {totalGarages > 0 ? `(${totalGarages} Verified)` : ''}
              </h2>
              <p className="text-sm text-slate-600 mt-1">
                {brands.length > 0
                  ? `Covers leading workshops including ${brands.join(', ')}.`
                  : `Verify active cashless workshops in ${cityName} before buying any policy.`}
              </p>
            </div>
            <Link
              href={`/garages/${encodeURIComponent(dbCityQuery.toLowerCase())}`}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-emerald-50 text-emerald-800 text-xs font-bold hover:bg-emerald-100 transition"
            >
              View All {cityName} Garages <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {garages.length > 0 && (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {garages.map((g, idx) => (
                <div key={idx} className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80">
                  <p className="font-semibold text-sm text-slate-900">{g.n}</p>
                  <p className="text-xs text-emerald-700 font-medium mt-1">{g.b}</p>
                  {g.a && <p className="text-xs text-slate-500 mt-1 line-clamp-1">{g.a}</p>}
                </div>
              ))}
            </div>
          )}
        </section>

        {/* FAQS */}
        <section className="bg-white rounded-3xl border border-slate-200 p-7">
          <h2 className="font-serif text-2xl font-bold text-emerald-950 mb-5">
            Frequently Asked Questions — {cityName} Insurance
          </h2>
          <div className="grid md:grid-cols-2 gap-5">
            {faqs.map((faq) => (
              <div key={faq.q} className="p-5 rounded-2xl bg-slate-50 border border-slate-200/70">
                <h3 className="font-semibold text-slate-900 text-sm mb-2">{faq.q}</h3>
                <p className="text-xs text-slate-600 leading-relaxed">{faq.a}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
