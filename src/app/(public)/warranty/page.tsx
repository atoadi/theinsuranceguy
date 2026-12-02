"use client";
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  CheckCircle2,
  XCircle,
  Star,
  ShieldCheck,
  ChevronRight,
  Cpu,
  Gauge,
  Zap,
  MessageCircle,
  ChevronDown,
} from 'lucide-react';
import Link from 'next/link';

interface CoverageSystem {
  id: string;
  system: string;
  covered: string[];
  excluded: string[];
}

const COVERAGE_MATRIX: CoverageSystem[] = [
  {
    id: 'tech',
    system: 'Interior Tech, Displays & Electronic Sensors',
    covered: [
      'Digital instrument clusters, infotainment displays & cabin control modules',
      'All electronic safety & driving-dynamics sensors (ABS wheel speed, airbag & tensioner units)',
      'ECU, fuel-system sensors, air mass flow meter & electromechanical controllers',
    ],
    excluded: [
      'Physical screen cracks from external impact or liquid spills',
      'Aftermarket non-OEM wiring modifications',
    ],
  },
  {
    id: 'engine',
    system: 'Engine & Turbocharger Internals',
    covered: [
      'Cylinder head, head gasket, oil pump, crankshaft, camshaft, pistons & connecting rods',
      'Timing gears, belts/chains, inlet & exhaust manifolds, internal oil seals',
      'Factory-fitted turbocharger, intercooler units, EGR valve & actuator',
    ],
    excluded: [
      'Failures caused by starvation of lubrication or running low on engine oil',
      'Auxiliary drive belts & burnt/pitted valves',
    ],
  },
  {
    id: 'gearbox',
    system: 'Gearbox (Manual & Automatic) & Differential',
    covered: [
      'Manual: Gears, shafts, synchromesh hubs & rings, selectors, transfer gears',
      'Automatic: Shafts, gears, brake bands, oil pump bushes, valve body, drive plate',
      'Differential units, crown wheel & pinion, constant velocity (CV) joints & propeller shaft',
    ],
    excluded: [
      'Worn or burnt-out clutch plates & frictional plates (normal wear & tear)',
      'Failures due to lubrication starvation or overloading/abuse',
    ],
  },
  {
    id: 'brakes',
    system: 'Braking, Steering, Cooling & HVAC',
    covered: [
      'ABS pump, hydraulic modulator, master cylinder, brake booster & vacuum pump',
      'Steering rack & pinion, steering box, column, power steering pump & pressure pipes',
      'Radiator, water pump, thermostat, engine oil cooler & all internal HVAC components',
    ],
    excluded: [
      'Wear items: brake pads, brake discs, brake drums, shoes & liners',
      'Overheating, corrosion, or external accidental impact to AC condenser',
    ],
  },
  {
    id: 'suspension',
    system: 'Suspension & Wear Exclusions (Full Transparency)',
    covered: [
      'Self-leveling suspension unit, displacer unit, regulator valve & shock absorbers (mechanical failure)',
      'Strut assembly, springs & ball/swivel joints (covered against sudden breakdown)',
    ],
    excluded: [
      'Upper & lower wishbones, control arms & wheel bearings',
      'Normal age-related wear & tear, alignment/bushes & rubber mounts',
    ],
  },
];

export default function WarrantyPage() {
  const [plan, setPlan] = useState<'std' | 'lux'>('std');
  const [openSystem, setOpenSystem] = useState<string>('tech');

  return (
    <main className="pt-20 min-h-screen bg-slate-50">
      {/* HERO */}
      <section className="text-center pt-20 pb-14 px-6 bg-white border-b border-slate-100">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-semibold uppercase tracking-wider mb-5">
          <ShieldCheck className="w-4 h-4 text-emerald-700" />
          Curated Mechanical &amp; Electronic Breakdown Shield
        </div>
        <h1 className="text-4xl md:text-7xl font-serif text-emerald-950 mb-6 tracking-tight">
          Protect your machine.
        </h1>
        <p className="text-lg text-slate-600 max-w-2xl mx-auto mb-10 leading-relaxed">
          Modern cars are rolling computers. One failed infotainment unit, sensor array, or turbocharger out of OEM
          warranty costs ₹80,000–₹4,00,000+. We cover what actually fails—including luxury SUVs like Land Rover, BMW, and
          EVs.
        </p>

        {/* TOGGLE SWITCH */}
        <div className="inline-flex bg-slate-100 p-1.5 rounded-full relative shadow-inner">
          <button
            onClick={() => setPlan('std')}
            className={`relative z-10 px-8 py-3 rounded-full font-bold text-sm transition-all duration-300 ${
              plan === 'std' ? 'text-emerald-900 shadow-sm' : 'text-slate-400 hover:text-slate-600'
            }`}
          >
            {plan === 'std' && <motion.div layoutId="toggle-bg" className="absolute inset-0 bg-white rounded-full" />}
            <span className="relative z-20">Standard (&lt; ₹50L)</span>
          </button>

          <button
            onClick={() => setPlan('lux')}
            className={`relative z-10 px-8 py-3 rounded-full font-bold text-sm transition-all duration-300 ${
              plan === 'lux' ? 'text-amber-700 shadow-sm' : 'text-slate-400 hover:text-slate-600'
            }`}
          >
            {plan === 'lux' && <motion.div layoutId="toggle-bg" className="absolute inset-0 bg-white rounded-full" />}
            <span className="relative z-20">Luxury (&gt; ₹50L)</span>
          </button>
        </div>
      </section>

      {/* TIER CARD */}
      <section className="py-14 px-6">
        <div className="max-w-5xl mx-auto">
          <AnimatePresence mode="wait">
            {plan === 'std' ? (
              <motion.div
                key="std"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -16 }}
                className="bg-white rounded-[32px] border border-slate-200 p-8 md:p-12 shadow-sm"
              >
                <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
                  <div className="flex items-center gap-4">
                    <div className="p-3.5 bg-emerald-50 rounded-2xl text-emerald-700">
                      <ShieldCheck size={32} />
                    </div>
                    <div>
                      <h2 className="text-3xl font-serif text-slate-900">The Standard Shield</h2>
                      <p className="text-sm text-slate-500">SUVs, sedans &amp; EVs under ₹50L ex-showroom</p>
                    </div>
                  </div>
                  <span className="text-xs font-bold uppercase tracking-wider px-3.5 py-1.5 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200">
                    1, 2 &amp; 3 Year Extensions
                  </span>
                </div>

                <div className="grid md:grid-cols-3 gap-6 mb-10">
                  <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200/70">
                    <Cpu className="w-5 h-5 text-emerald-700 mb-2" />
                    <h3 className="font-bold text-slate-900 text-sm mb-1.5">Displays &amp; All Sensors</h3>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      Covers interior touchscreens, digital clusters, ADAS/ABS sensors, and control modules beyond basic
                      mechanical lists.
                    </p>
                  </div>
                  <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200/70">
                    <Gauge className="w-5 h-5 text-emerald-700 mb-2" />
                    <h3 className="font-bold text-slate-900 text-sm mb-1.5">Engine, Gearbox &amp; Turbo</h3>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      Full internal mechanical &amp; electrical breakdown for MT/AT gearboxes, injectors, ECU, and turbo
                      units.
                    </p>
                  </div>
                  <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200/70">
                    <Zap className="w-5 h-5 text-emerald-700 mb-2" />
                    <h3 className="font-bold text-slate-900 text-sm mb-1.5">EV Systems Ready</h3>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      High-voltage battery carries OEM manufacturer warranty; our shield covers onboard EV electronics,
                      sensors &amp; cabin hardware.
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap gap-3">
                  <Link
                    href="/diamond-wizard?mode=warranty"
                    className="flex-1 min-w-[220px] py-4 px-6 text-center bg-emerald-700 text-white font-bold rounded-xl hover:bg-emerald-800 transition-colors flex justify-center items-center gap-2 shadow-lg shadow-emerald-900/10"
                  >
                    Check Eligibility &amp; Quote <ChevronRight size={18} />
                  </Link>
                  <a
                    href="https://wa.me/message/STEVTRHZLMTPJ1"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="py-4 px-6 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-800 font-semibold text-sm flex items-center gap-2 transition"
                  >
                    <MessageCircle size={18} className="text-emerald-700" /> Ask on WhatsApp
                  </a>
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="lux"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -16 }}
                className="bg-emerald-950 text-white rounded-[32px] border border-emerald-900 p-8 md:p-12 shadow-xl"
              >
                <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
                  <div className="flex items-center gap-4">
                    <div className="p-3.5 bg-amber-500/20 rounded-2xl text-amber-300">
                      <Star size={32} />
                    </div>
                    <div>
                      <h2 className="text-3xl font-serif">The Luxury &amp; Flagship Shield</h2>
                      <p className="text-sm text-emerald-200/80">
                        Built for Land Rover, BMW, Mercedes-Benz, Audi &amp; flagship SUVs (&gt; ₹50L)
                      </p>
                    </div>
                  </div>
                  <span className="text-xs font-bold uppercase tracking-wider px-3.5 py-1.5 rounded-full bg-amber-500/20 text-amber-300 border border-amber-400/30">
                    Real Client Proof: Land Rover Covered
                  </span>
                </div>

                <div className="grid md:grid-cols-2 gap-6 mb-10 text-sm text-emerald-100/90">
                  <div className="space-y-3">
                    <div className="flex gap-3">
                      <CheckCircle2 className="text-emerald-400 shrink-0" size={18} />
                      <span>Air suspension compressors, self-leveling units &amp; electronic modules</span>
                    </div>
                    <div className="flex gap-3">
                      <CheckCircle2 className="text-emerald-400 shrink-0" size={18} />
                      <span>Dual-screen cockpits, ADAS sensors, matrix control units &amp; HVAC</span>
                    </div>
                  </div>
                  <div className="space-y-3">
                    <div className="flex gap-3">
                      <CheckCircle2 className="text-emerald-400 shrink-0" size={18} />
                      <span>Authorized OEM workshop repairs with zero aftermarket compromises</span>
                    </div>
                    <div className="flex gap-3">
                      <CheckCircle2 className="text-emerald-400 shrink-0" size={18} />
                      <span>Transferable on resale (intimation within 30 days) — boosts resale value</span>
                    </div>
                  </div>
                </div>

                <Link
                  href="/diamond-wizard?mode=warranty"
                  className="w-full py-4 text-center bg-amber-400 text-emerald-950 font-bold rounded-xl hover:bg-amber-300 transition-colors flex justify-center items-center gap-2"
                >
                  Request Luxury Extended Warranty Quote <ChevronRight size={18} />
                </Link>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>

      {/* INTERACTIVE POLICY WORDING BREAKDOWN */}
      <section className="pb-20 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-10">
            <p className="text-xs font-bold uppercase tracking-widest text-emerald-700 mb-2">
              Official Policy Wording Breakdown
            </p>
            <h2 className="font-serif text-3xl md:text-4xl text-emerald-950 font-bold">
              What&apos;s Covered vs. What&apos;s Excluded
            </h2>
            <p className="text-slate-600 text-sm mt-2 max-w-xl mx-auto">
              Tap any system below to inspect real covered components and transparent exclusions before you buy.
            </p>
          </div>

          <div className="space-y-3">
            {COVERAGE_MATRIX.map((item) => {
              const isOpen = openSystem === item.id;
              return (
                <div
                  key={item.id}
                  className="bg-white rounded-2xl border border-slate-200 overflow-hidden transition"
                >
                  <button
                    type="button"
                    onClick={() => setOpenSystem(isOpen ? '' : item.id)}
                    className="w-full px-6 py-5 flex items-center justify-between text-left hover:bg-slate-50/70 transition"
                  >
                    <span className="font-serif text-lg font-bold text-emerald-950">{item.system}</span>
                    <ChevronDown
                      className={`w-5 h-5 text-slate-400 transition-transform ${isOpen ? 'rotate-180 text-emerald-700' : ''}`}
                    />
                  </button>

                  {isOpen && (
                    <div className="px-6 pb-6 pt-2 border-t border-slate-100 grid md:grid-cols-2 gap-6">
                      <div>
                        <p className="text-xs font-bold uppercase tracking-wider text-emerald-700 mb-3">
                          Covered Under Breakdown
                        </p>
                        <ul className="space-y-2.5 text-sm text-slate-700">
                          {item.covered.map((c) => (
                            <li key={c} className="flex items-start gap-2">
                              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                              <span>{c}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <p className="text-xs font-bold uppercase tracking-wider text-rose-700 mb-3">
                          Not Covered (Exclusions)
                        </p>
                        <ul className="space-y-2.5 text-sm text-slate-600">
                          {item.excluded.map((e) => (
                            <li key={e} className="flex items-start gap-2">
                              <XCircle className="w-4 h-4 text-rose-500 shrink-0 mt-0.5" />
                              <span>{e}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </main>
  );
}
