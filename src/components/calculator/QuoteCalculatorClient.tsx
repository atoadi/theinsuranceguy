"use client";

import React, { useMemo, useState, useEffect } from "react";
import { ShieldCheck, AlertCircle, MessageCircle, SlidersHorizontal, CheckCircle2, MapPin } from "lucide-react";
import type { CalculatorData } from "@/lib/calculator-data";

interface Props {
  data: CalculatorData;
  initialModel?: string;
  initialCity?: string;
}

const RTO_PREFIX_MAP: Record<string, string> = {
  GJ01: "Ahmedabad",
  GJ27: "Ahmedabad",
  GJ38: "Ahmedabad",
  KA01: "Bangalore",
  KA02: "Bangalore",
  KA03: "Bangalore",
  KA04: "Bangalore",
  KA05: "Bangalore",
  KA41: "Bangalore",
  KA43: "Bangalore",
  KA50: "Bangalore",
  KA51: "Bangalore",
  KA53: "Bangalore",
  TN01: "Chennai",
  TN02: "Chennai",
  TN03: "Chennai",
  TN04: "Chennai",
  TN05: "Chennai",
  TN06: "Chennai",
  TN07: "Chennai",
  TN09: "Chennai",
  TN10: "Chennai",
  TN11: "Chennai",
  TN12: "Chennai",
  TN13: "Chennai",
  TN14: "Chennai",
  DL: "Delhi NCR",
  HR26: "Delhi NCR",
  HR55: "Delhi NCR",
  TS07: "Hyderabad",
  TS08: "Hyderabad",
  TS09: "Hyderabad",
  TG07: "Hyderabad",
  TG08: "Hyderabad",
  AP09: "Hyderabad",
  WB01: "Kolkata",
  WB02: "Kolkata",
  WB03: "Kolkata",
  WB04: "Kolkata",
  WB05: "Kolkata",
  WB06: "Kolkata",
  WB07: "Kolkata",
  WB08: "Kolkata",
  WB09: "Kolkata",
  WB10: "Kolkata",
  MH01: "Mumbai",
  MH02: "Mumbai",
  MH03: "Mumbai",
  MH04: "Mumbai",
  MH05: "Mumbai",
  MH43: "Mumbai",
  MH46: "Mumbai",
  MH47: "Mumbai",
  MH48: "Mumbai",
  MH12: "Pune",
  MH14: "Pune",
  MH42: "Pune",
  MH53: "Pune",
  MH54: "Pune",
  KL01: "Thiruvananthapuram",
};

function resolveRtoInput(raw: string): string | null {
  const code = raw.toUpperCase().replace(/[^A-Z0-9]/g, "");
  if (!code) return null;
  if (code.startsWith("DL")) return "Delhi NCR";
  if (RTO_PREFIX_MAP[code]) return RTO_PREFIX_MAP[code];
  const prefix4 = code.slice(0, 4);
  if (RTO_PREFIX_MAP[prefix4]) return RTO_PREFIX_MAP[prefix4];
  return "UNLISTED";
}

function formatINR(n: number): string {
  return new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(Math.round(n));
}

export default function QuoteCalculatorClient({ data, initialModel, initialCity }: Props) {
  const makes = useMemo(() => Array.from(new Set(data.vehicles.map((v) => v.make))), [data.vehicles]);

  const initialVehicle = useMemo(() => {
    if (initialModel) {
      const found = data.vehicles.find((v) => v.model.toLowerCase() === initialModel.toLowerCase());
      if (found) return found;
    }
    return data.vehicles[0];
  }, [data.vehicles, initialModel]);

  const [make, setMake] = useState(initialVehicle?.make || makes[0] || "");
  const models = useMemo(
    () => Array.from(new Set(data.vehicles.filter((v) => v.make === make).map((v) => v.model))),
    [data.vehicles, make]
  );

  const [model, setModel] = useState(initialVehicle?.model || models[0] || "");
  const variants = useMemo(
    () => data.vehicles.filter((v) => v.make === make && v.model === model),
    [data.vehicles, make, model]
  );

  const [variant, setVariant] = useState(initialVehicle?.variant || variants[0]?.variant || "");

  const cities = useMemo(() => data.rtoClusters.map((c) => c.city_cluster), [data.rtoClusters]);
  const [city, setCity] = useState(
    initialCity && cities.includes(initialCity) ? initialCity : cities[0] || "Ahmedabad"
  );
  const [rtoText, setRtoText] = useState("");
  const [tenure, setTenure] = useState<"1+3" | "3+3">("3+3");
  const [plan, setPlan] = useState<"base" | "top">("top");
  const [engineDeductible, setEngineDeductible] = useState<"with" | "without">("with");
  const [cibil, setCibil] = useState<"with" | "without">("with");

  // Keep dependent dropdowns valid
  useEffect(() => {
    if (!models.includes(model)) {
      setModel(models[0] || "");
    }
  }, [models, model]);

  useEffect(() => {
    if (!variants.some((v) => v.variant === variant)) {
      setVariant(variants[0]?.variant || "");
    }
  }, [variants, variant]);

  const activeVehicle = useMemo(
    () => data.vehicles.find((v) => v.make === make && v.model === model && v.variant === variant) || variants[0],
    [data.vehicles, make, model, variant, variants]
  );

  const [customIdv, setCustomIdv] = useState<number>(activeVehicle?.default_idv || 0);
  useEffect(() => {
    if (activeVehicle?.default_idv) {
      setCustomIdv(activeVehicle.default_idv);
    }
  }, [activeVehicle]);

  const resolvedCityFromText = useMemo(() => resolveRtoInput(rtoText), [rtoText]);
  const effectiveCity = resolvedCityFromText || city;
  const isUnlistedCity = effectiveCity === "UNLISTED";

  const quoteRow = useMemo(() => {
    if (isUnlistedCity) return null;
    return (
      data.quotes.find(
        (q) => q.make === make && q.model === model && q.variant === variant && q.city === effectiveCity
      ) || null
    );
  }, [data.quotes, make, model, variant, effectiveCity, isUnlistedCity]);

  const cibilCase = useMemo(() => {
    if (isUnlistedCity) return null;
    return (
      data.specialCases.find(
        (s) =>
          s.make === make &&
          s.model === model &&
          s.variant === variant &&
          s.city === effectiveCity &&
          s.case_type.toLowerCase() === "no cibil"
      ) || null
    );
  }, [data.specialCases, make, model, variant, effectiveCity, isUnlistedCity]);

  const hasCibilOption = Boolean(cibilCase);

  // Check if Without Engine Deductible exists for current tenure & plan
  const noDedPrice = useMemo(() => {
    if (!quoteRow || plan !== "top") return null;
    return tenure === "1+3" ? quoteRow.top_1_3_no_ded : quoteRow.top_3_3_no_ded;
  }, [quoteRow, tenure, plan]);

  const withDedPrice = useMemo(() => {
    if (!quoteRow) return null;
    if (tenure === "1+3") return plan === "base" ? quoteRow.base_1_3 : quoteRow.top_1_3;
    return plan === "base" ? quoteRow.base_3_3 : quoteRow.top_3_3;
  }, [quoteRow, tenure, plan]);

  const hasBothDeductibles = Boolean(withDedPrice && noDedPrice);

  // Auto-select valid plan/deductible when switching model or city
  useEffect(() => {
    if (!quoteRow) return;
    const baseAvail = tenure === "1+3" ? quoteRow.base_1_3 : quoteRow.base_3_3;
    const topAvail = tenure === "1+3" ? quoteRow.top_1_3 || quoteRow.top_1_3_no_ded : quoteRow.top_3_3 || quoteRow.top_3_3_no_ded;
    if (plan === "base" && !baseAvail && topAvail) setPlan("top");
    if (plan === "top" && !topAvail && baseAvail) setPlan("base");
  }, [quoteRow, tenure, plan]);

  useEffect(() => {
    if (!withDedPrice && noDedPrice) setEngineDeductible("without");
    else if (withDedPrice && !noDedPrice) setEngineDeductible("with");
  }, [withDedPrice, noDedPrice]);

  // Base price at Default IDV
  const defaultIdvPrice = useMemo(() => {
    if (!quoteRow) return null;
    if (hasCibilOption && cibil === "without" && cibilCase) {
      if (tenure === "1+3") return plan === "base" ? cibilCase.base_1_3 : cibilCase.top_1_3;
      return plan === "base" ? cibilCase.base_3_3 : cibilCase.top_3_3;
    }
    if (engineDeductible === "without" && noDedPrice) return noDedPrice;
    return withDedPrice || noDedPrice;
  }, [quoteRow, hasCibilOption, cibil, cibilCase, tenure, plan, engineDeductible, noDedPrice, withDedPrice]);

  // Piecewise linear IDV scaling if Min & Max IDV points exist for this Model + City + Plan
  const minIdvCase = useMemo(
    () =>
      data.specialCases.find(
        (s) =>
          s.make === make &&
          s.model === model &&
          s.variant === variant &&
          s.city === effectiveCity &&
          s.case_type.toLowerCase().startsWith("min idv")
      ) || null,
    [data.specialCases, make, model, variant, effectiveCity]
  );

  const maxIdvCase = useMemo(
    () =>
      data.specialCases.find(
        (s) =>
          s.make === make &&
          s.model === model &&
          s.variant === variant &&
          s.city === effectiveCity &&
          s.case_type.toLowerCase().startsWith("max idv")
      ) || null,
    [data.specialCases, make, model, variant, effectiveCity]
  );

  const canAdjustIdv = Boolean(
    activeVehicle?.min_idv &&
      activeVehicle?.default_idv &&
      activeVehicle?.max_idv &&
      minIdvCase &&
      maxIdvCase &&
      plan === "top" &&
      defaultIdvPrice
  );

  const finalQuote = useMemo(() => {
    if (!defaultIdvPrice) return null;
    if (!canAdjustIdv || !activeVehicle?.min_idv || !activeVehicle?.default_idv || !activeVehicle?.max_idv) {
      return defaultIdvPrice;
    }
    const minP = tenure === "1+3" ? minIdvCase?.top_1_3 : minIdvCase?.top_3_3;
    const maxP = tenure === "1+3" ? maxIdvCase?.top_1_3 : maxIdvCase?.top_3_3;
    if (!minP || !maxP) return defaultIdvPrice;

    const minIdv = activeVehicle.min_idv;
    const defIdv = activeVehicle.default_idv;
    const maxIdv = activeVehicle.max_idv;

    if (customIdv <= defIdv) {
      const ratio = (customIdv - minIdv) / (defIdv - minIdv);
      return minP + ratio * (defaultIdvPrice - minP);
    } else {
      const ratio = (customIdv - defIdv) / (maxIdv - defIdv);
      return defaultIdvPrice + ratio * (maxP - defaultIdvPrice);
    }
  }, [defaultIdvPrice, canAdjustIdv, activeVehicle, minIdvCase, maxIdvCase, tenure, customIdv]);

  const claimsBadge = tenure === "1+3" ? activeVehicle?.claims_1_3 : activeVehicle?.claims_3_3;
  const clusterInfo = data.rtoClusters.find((c) => c.city_cluster === effectiveCity);

  const whatsappText = encodeURIComponent(
    `Hi TheInsuranceGuy, I checked the quote calculator for:\n` +
      `Car: ${make} ${model} (${variant})\n` +
      `RTO / City: ${rtoText ? `${rtoText.toUpperCase()} (${effectiveCity})` : effectiveCity}\n` +
      `Plan: ${tenure} | ${plan === "top" ? "Top (Sapphire++ / E-Sapphire++)" : "Base"}\n` +
      `IDV: ${formatINR(customIdv)}\n` +
      `Estimated Quote: ${finalQuote ? formatINR(finalQuote) : "Requesting custom quote"}\n` +
      `Please share the official PDF breakup.`
  );

  return (
    <div className="max-w-6xl mx-auto px-6 py-12">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* LEFT: INPUTS */}
        <div className="lg:col-span-7 bg-white rounded-3xl border border-slate-200 p-6 md:p-8 shadow-sm space-y-6">
          <div className="flex items-center justify-between border-b border-slate-100 pb-4">
            <div>
              <h2 className="text-2xl font-serif text-emerald-900">Configure Your Car</h2>
              <p className="text-sm text-slate-500">TATA AIG New Car Indicative Quote • No phone number required</p>
            </div>
            <span className="text-xs font-semibold uppercase tracking-wider px-3 py-1 rounded-full bg-emerald-50 text-emerald-700">
              {data.source === "google_sheets" ? "Live Sheet Sync" : "Verified Rates"}
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1.5">Manufacturer</label>
              <select
                value={make}
                onChange={(e) => setMake(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-semibold text-slate-800 focus:border-emerald-600 focus:outline-none"
              >
                {makes.map((m) => (
                  <option key={m} value={m}>{m}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1.5">Model</label>
              <select
                value={model}
                onChange={(e) => setModel(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-semibold text-slate-800 focus:border-emerald-600 focus:outline-none"
              >
                {models.map((m) => (
                  <option key={m} value={m}>{m}</option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1.5">Variant</label>
            <select
              value={variant}
              onChange={(e) => setVariant(e.target.value)}
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-semibold text-slate-800 focus:border-emerald-600 focus:outline-none"
            >
              {variants.map((v) => (
                <option key={v.variant} value={v.variant}>{v.variant}</option>
              ))}
            </select>
            {activeVehicle?.specs && (
              <p className="text-xs text-slate-500 mt-1.5">{activeVehicle.specs}</p>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1.5">City / RTO Cluster</label>
              <select
                value={city}
                onChange={(e) => {
                  setCity(e.target.value);
                  setRtoText("");
                }}
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-semibold text-slate-800 focus:border-emerald-600 focus:outline-none"
              >
                {cities.map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
                <option value="UNLISTED">Other City / RTO</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1.5">Or Type RTO Code (e.g. GJ01, HR26)</label>
              <div className="relative">
                <MapPin className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
                <input
                  type="text"
                  value={rtoText}
                  onChange={(e) => setRtoText(e.target.value)}
                  placeholder="Optional: GJ-01, KA-04, HR-26"
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 pl-10 pr-4 py-3 text-sm font-semibold text-slate-800 uppercase placeholder:normal-case focus:border-emerald-600 focus:outline-none"
                />
              </div>
            </div>
          </div>

          {!isUnlistedCity && clusterInfo && (
            <p className="text-xs text-emerald-700 bg-emerald-50 rounded-xl px-4 py-2.5">
              <strong>{effectiveCity} Cluster</strong> covers: {clusterInfo.covered_rto_codes}
            </p>
          )}

          {/* TENURE & PLAN */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">Policy Tenure</label>
              <div className="grid grid-cols-2 gap-2">
                {(["1+3", "3+3"] as const).map((t) => (
                  <button
                    key={t}
                    type="button"
                    onClick={() => setTenure(t)}
                    className={`py-2.5 px-3 rounded-xl text-sm font-bold border transition ${
                      tenure === t
                        ? "bg-emerald-700 text-white border-emerald-700 shadow-sm"
                        : "bg-white text-slate-600 border-slate-200 hover:border-emerald-400"
                    }`}
                  >
                    {t === "1+3" ? "1 Yr OD + 3 Yrs TP" : "3 Yrs OD + 3 Yrs TP"}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">Plan Tier</label>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  disabled={!quoteRow || !(tenure === "1+3" ? quoteRow.base_1_3 : quoteRow.base_3_3)}
                  onClick={() => setPlan("base")}
                  className={`py-2.5 px-3 rounded-xl text-sm font-bold border transition disabled:opacity-40 disabled:cursor-not-allowed ${
                    plan === "base"
                      ? "bg-emerald-700 text-white border-emerald-700 shadow-sm"
                      : "bg-white text-slate-600 border-slate-200 hover:border-emerald-400"
                  }`}
                >
                  Base (Silver / Pearl+)
                </button>
                <button
                  type="button"
                  disabled={
                    !quoteRow ||
                    !(tenure === "1+3"
                      ? quoteRow.top_1_3 || quoteRow.top_1_3_no_ded
                      : quoteRow.top_3_3 || quoteRow.top_3_3_no_ded)
                  }
                  onClick={() => setPlan("top")}
                  className={`py-2.5 px-3 rounded-xl text-sm font-bold border transition disabled:opacity-40 disabled:cursor-not-allowed ${
                    plan === "top"
                      ? "bg-emerald-700 text-white border-emerald-700 shadow-sm"
                      : "bg-white text-slate-600 border-slate-200 hover:border-emerald-400"
                  }`}
                >
                  Top (Sapphire++)
                </button>
              </div>
            </div>
          </div>

          {/* CONDITIONAL TOGGLES */}
          {(hasBothDeductibles || hasCibilOption) && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2 border-t border-slate-100">
              {hasBothDeductibles && (
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">Engine Protect</label>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => setEngineDeductible("with")}
                      className={`py-2 px-3 rounded-xl text-xs font-bold border ${
                        engineDeductible === "with"
                          ? "bg-slate-900 text-white border-slate-900"
                          : "bg-white text-slate-600 border-slate-200"
                      }`}
                    >
                      With Deductible
                    </button>
                    <button
                      type="button"
                      onClick={() => setEngineDeductible("without")}
                      className={`py-2 px-3 rounded-xl text-xs font-bold border ${
                        engineDeductible === "without"
                          ? "bg-slate-900 text-white border-slate-900"
                          : "bg-white text-slate-600 border-slate-200"
                      }`}
                    >
                      Without Deductible
                    </button>
                  </div>
                </div>
              )}

              {hasCibilOption && (
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">CIBIL Score Status</label>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => setCibil("with")}
                      className={`py-2 px-3 rounded-xl text-xs font-bold border ${
                        cibil === "with"
                          ? "bg-slate-900 text-white border-slate-900"
                          : "bg-white text-slate-600 border-slate-200"
                      }`}
                    >
                      With CIBIL
                    </button>
                    <button
                      type="button"
                      onClick={() => setCibil("without")}
                      className={`py-2 px-3 rounded-xl text-xs font-bold border ${
                        cibil === "without"
                          ? "bg-slate-900 text-white border-slate-900"
                          : "bg-white text-slate-600 border-slate-200"
                      }`}
                    >
                      Without CIBIL
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* IDV SLIDER */}
          {activeVehicle?.default_idv && (
            <div className="pt-2 border-t border-slate-100">
              <div className="flex items-center justify-between mb-2">
                <label className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-500">
                  <SlidersHorizontal className="w-3.5 h-3.5" />
                  Insured Declared Value (IDV)
                </label>
                <span className="text-sm font-bold text-emerald-800">{formatINR(customIdv)}</span>
              </div>
              {canAdjustIdv && activeVehicle.min_idv && activeVehicle.max_idv ? (
                <>
                  <input
                    type="range"
                    min={activeVehicle.min_idv}
                    max={activeVehicle.max_idv}
                    step={1000}
                    value={customIdv}
                    onChange={(e) => setCustomIdv(Number(e.target.value))}
                    className="w-full accent-emerald-700"
                  />
                  <div className="flex justify-between text-[11px] text-slate-400 mt-1">
                    <span>Min: {formatINR(activeVehicle.min_idv)}</span>
                    <button
                      type="button"
                      onClick={() => setCustomIdv(activeVehicle.default_idv!)}
                      className="text-emerald-700 font-semibold hover:underline"
                    >
                      Reset Default ({formatINR(activeVehicle.default_idv)})
                    </button>
                    <span>Max: {formatINR(activeVehicle.max_idv)}</span>
                  </div>
                </>
              ) : (
                <p className="text-xs text-slate-500">
                  Quoted at standard Default IDV ({formatINR(activeVehicle.default_idv)}). Need a custom IDV? Message us on WhatsApp.
                </p>
              )}
            </div>
          )}
        </div>

        {/* RIGHT: RESULT CARD */}
        <div className="lg:col-span-5 bg-emerald-950 text-white rounded-3xl p-6 md:p-8 shadow-xl sticky top-28 space-y-6">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-widest text-emerald-300">TATA AIG Indicative Quote</span>
            {claimsBadge && claimsBadge !== "Standard" && (
              <span className="text-xs font-bold px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-200 border border-emerald-400/30">
                {claimsBadge}
              </span>
            )}
          </div>

          {isUnlistedCity || !finalQuote ? (
            <div className="bg-emerald-900/60 border border-emerald-700/60 rounded-2xl p-5 space-y-3">
              <div className="flex items-start gap-3">
                <AlertCircle className="w-5 h-5 text-amber-300 shrink-0 mt-0.5" />
                <div>
                  <p className="font-bold text-base">Custom Quote Required for This RTO</p>
                  <p className="text-sm text-emerald-200 mt-1">
                    We haven&apos;t pre-loaded verified rates for this exact RTO/selection yet. Tap below to get an exact quote in 2 minutes—no guesswork.
                  </p>
                </div>
              </div>
            </div>
          ) : (
            <div>
              <div className="text-4xl md:text-5xl font-serif font-bold tracking-tight">
                {formatINR(finalQuote)}
              </div>
              <p className="text-xs text-emerald-300 mt-2">
                Includes 18% GST • 0% NCB (New Car) • 3-Yr CPA Included
              </p>
            </div>
          )}

          <div className="space-y-2.5 text-sm border-t border-emerald-800/80 pt-4">
            <div className="flex items-center gap-2 text-emerald-100">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>Zero Depreciation + Return to Invoice (RTI)</span>
            </div>
            <div className="flex items-center gap-2 text-emerald-100">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>Consumables, Tyre Secure &amp; Key Replacement</span>
            </div>
            <div className="flex items-center gap-2 text-emerald-100">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>
                {model === "XEV 9S" ? "Electrical Surge / Battery Secure" : `Engine Secure (${engineDeductible === "without" ? "Without Deductible" : "With Deductible"})`}
              </span>
            </div>
          </div>

          <a
            href={`https://wa.me/?text=${whatsappText}`}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full flex items-center justify-center gap-2 bg-emerald-500 hover:bg-emerald-400 text-emerald-950 font-bold py-3.5 px-6 rounded-2xl transition shadow-lg"
          >
            <MessageCircle className="w-5 h-5" />
            Get Official PDF Breakup on WhatsApp
          </a>

          <div className="flex items-start gap-2 text-[11px] text-emerald-300/80 leading-relaxed">
            <ShieldCheck className="w-4 h-4 shrink-0 mt-0.5" />
            <span>
              Indicative estimate based on latest verified insurer tariff. Final payable premium is subject to exact RTO/pincode, CIBIL (where applicable), and underwriting.
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
