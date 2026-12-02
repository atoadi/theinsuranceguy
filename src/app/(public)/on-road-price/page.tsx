import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { Car, MapPin, ArrowRight, ShieldCheck } from 'lucide-react';
import { ON_ROAD_MODELS, ON_ROAD_CITIES } from '@/lib/on-road-data';

export const metadata: Metadata = {
  title: 'On-Road Car Prices & Real Insurance Breakup by City | TheInsuranceGuy',
  description:
    'Check Ex-Showroom, State RTO tax, TCS & real insurance breakups across 25+ Indian cities for Mahindra XEV 9S, XUV 7XO, BE 6, Kia Seltos, Creta, Fortuner & more.',
  alternates: {
    canonical: 'https://www.theinsuranceguy.in/on-road-price',
  },
};

export default function OnRoadPriceIndexPage() {
  return (
    <main className="min-h-screen bg-slate-50 pt-28 pb-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="max-w-3xl mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-semibold uppercase tracking-wider mb-4">
            <ShieldCheck className="w-4 h-4 text-emerald-700" />
            On-Road Price + Real Insurance Engine
          </div>
          <h1 className="font-serif text-4xl sm:text-5xl font-bold text-emerald-950 leading-tight">
            Check Real On-Road Prices Across India
          </h1>
          <p className="text-slate-600 text-lg mt-4">
            Other portals guess or pad the insurance figure on your on-road sheet. Pick your car and city below to see
            official Ex-Showroom, RTO road tax, TCS, and how to finalise a clean insurance quote without dealer markup.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {ON_ROAD_MODELS.map((model) => (
            <div key={model.slug} className="bg-white rounded-3xl border border-slate-200 p-6 shadow-sm flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="text-xs font-bold uppercase tracking-wider text-emerald-700">
                    {model.brand} • {model.fuel}
                  </span>
                  {model.insuranceBenchmark && (
                    <span className="text-[10px] font-bold px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200">
                      Live Insurance Data
                    </span>
                  )}
                </div>
                <h2 className="font-serif text-2xl font-bold text-emerald-950 flex items-center gap-2">
                  <Car className="w-5 h-5 text-emerald-700 shrink-0" />
                  {model.brand} {model.name}
                </h2>
                <p className="text-xs text-slate-500 mt-1">Ex-Showroom: {model.exShowroomRange}</p>
              </div>

              <div className="mt-5 pt-4 border-t border-slate-100">
                <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-2">Top Cities</p>
                <div className="flex flex-wrap gap-1.5">
                  {ON_ROAD_CITIES.slice(0, 6).map((city) => (
                    <Link
                      key={city.slug}
                      href={`/on-road-price/${model.slug}/${city.slug}`}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-emerald-50 hover:text-emerald-800 text-xs font-medium text-slate-700 transition"
                    >
                      <MapPin className="w-3 h-3" /> {city.name}
                    </Link>
                  ))}
                  <Link
                    href={`/on-road-price/${model.slug}/mumbai`}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-semibold text-emerald-700 hover:underline"
                  >
                    All 25 Cities <ArrowRight className="w-3 h-3" />
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
