'use client';

import React, { useState, useEffect } from 'react';
import { Wrench, MapPin, Phone, Search } from 'lucide-react';
import { getGarages } from '@/app/actions';

interface GarageRow {
  id: number;
  n: string;
  b: string;
  c: string;
  p: string;
  a?: string;
}

export default function CalculatorCashlessGarages({ initialCity }: { initialCity?: string }) {
  const [cityInput, setCityInput] = useState(initialCity || 'Mumbai');
  const [brandInput, setBrandInput] = useState('MAHINDRA');
  const [garages, setGarages] = useState<GarageRow[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const qCity = cityInput.trim();
    if (qCity.length < 2) {
      setGarages([]);
      return;
    }

    const timer = setTimeout(async () => {
      setLoading(true);
      const rows = await getGarages(qCity, brandInput, '', 'tata_aig');
      setGarages(rows.slice(0, 6));
      setLoading(false);
    }, 400);

    return () => clearTimeout(timer);
  }, [cityInput, brandInput]);

  return (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 pt-4 pb-6">
      <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-6 sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
          <div>
            <h2 className="font-serif text-2xl font-bold text-emerald-950 flex items-center gap-2">
              <Wrench className="w-5 h-5 text-emerald-700" />
              Nearby Authorized Cashless Service Centers
            </h2>
            <p className="text-sm text-slate-600 mt-1">
              Even if your RTO isn&apos;t in the price calculator yet, check live manufacturer workshops in your city.
            </p>
          </div>
          <span className="text-xs font-bold uppercase tracking-wider px-3 py-1.5 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200">
            Tata AIG ASC Network
          </span>
        </div>

        <div className="grid sm:grid-cols-2 gap-3 mb-6">
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
            <input
              type="text"
              placeholder="Enter City (e.g. Mumbai, Ahmedabad, Pune, Surat)"
              value={cityInput}
              onChange={(e) => setCityInput(e.target.value)}
              className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-200 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-600"
            />
          </div>

          <select
            value={brandInput}
            onChange={(e) => setBrandInput(e.target.value)}
            className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm text-slate-900 bg-white focus:outline-none focus:ring-2 focus:ring-emerald-600"
          >
            <option value="">All Car Brands</option>
            <option value="MAHINDRA">Mahindra</option>
            <option value="KIA">Kia</option>
            <option value="HYUNDAI">Hyundai</option>
            <option value="TATA">Tata</option>
            <option value="MARUTI">Maruti Suzuki</option>
            <option value="TOYOTA">Toyota</option>
            <option value="BMW">BMW</option>
            <option value="MERCEDES">Mercedes-Benz</option>
            <option value="LAND ROVER">Land Rover</option>
          </select>
        </div>

        {loading ? (
          <p className="text-sm text-slate-400 py-4">Checking cashless authorized workshops...</p>
        ) : garages.length > 0 ? (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
            {garages.map((g) => (
              <div key={g.id} className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 flex flex-col justify-between">
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-700 bg-emerald-100/70 px-2.5 py-0.5 rounded-full">
                    {g.b} ASC
                  </span>
                  <h3 className="font-semibold text-sm text-slate-900 mt-2">{g.n}</h3>
                  {g.a && (
                    <p className="text-xs text-slate-500 mt-1 flex items-start gap-1">
                      <MapPin className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                      <span className="line-clamp-2">{g.a}</span>
                    </p>
                  )}
                </div>
                {g.p && (
                  <a
                    href={`tel:${g.p}`}
                    className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700 hover:underline"
                  >
                    <Phone className="w-3.5 h-3.5" /> {g.p}
                  </a>
                )}
              </div>
            ))}
          </div>
        ) : (
          <p className="text-sm text-slate-500 py-2">
            No exact match found for &ldquo;{cityInput}&rdquo;. Try typing the main metro/district name or select &ldquo;All Car Brands&rdquo;.
          </p>
        )}
      </div>
    </section>
  );
}
