"use client";

import React, { useMemo, useState, useEffect } from "react";
import { ShieldCheck, AlertCircle, MessageCircle, SlidersHorizontal, CheckCircle2, MapPin, Copy, Check } from "lucide-react";
import { ANCHOR_VARIANTS, IDV_SLOPES, type CalculatorData } from "@/lib/calculator-data";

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

const PLAN_ADDONS: Record<string, { label: string; addons: string[] }> = {
  "XEV 9S|base": {
    label: "SILVER",
    addons: [
      "Repair of Glass, Plastic, Fiber & Rubber Parts",
      "Daily Allowance Plus",
      "Legal Liability to Paid Driver (IMT 28)",
      "Emergency Medical Expenses (in 3+3)",
    ],
  },
  "XEV 9S|top": {
    label: "E-SAPPHIRE++",
    addons: [
      "Zero Depreciation (Nil Dep)",
      "Return to Invoice (RTI)",
      "Electrical Surge / Battery Secure",
      "Tyre Secure",
      "Consumable Expenses",
      "Daily Allowance Plus",
      "Emergency Transport & Hotel Expenses",
      "Key Replacement",
      "Loss of Personal Belongings",
      "Repair of Glass, Plastic, Fiber & Rubber",
      "Emergency Medical Expenses",
      "Road Side Assistance (24x7 RSA)",
      "Legal Liability to Paid Driver (IMT 28)",
    ],
  },
  "XUV 7XO|base": {
    label: "PEARL +",
    addons: [
      "Zero Depreciation (Nil Dep)",
      "Engine Secure",
      "Consumable Expenses",
      "Daily Allowance Plus",
      "Emergency Transport & Hotel Expenses",
      "Key Replacement",
      "Loss of Personal Belongings",
      "Repair of Glass, Plastic, Fiber & Rubber",
      "Emergency Medical Expenses",
      "Misfuelling Cover",
      "Road Side Assistance (24x7 RSA)",
      "Legal Liability to Paid Driver (IMT 28)",
    ],
  },
  "XUV 7XO|top": {
    label: "SAPPHIRE ++",
    addons: [
      "Zero Depreciation (Nil Dep)",
      "Return to Invoice (RTI)",
      "Engine Secure",
      "Tyre Secure",
      "Consumable Expenses",
      "Daily Allowance Plus",
      "Emergency Transport & Hotel Expenses",
      "Key Replacement",
      "Loss of Personal Belongings",
      "Repair of Glass, Plastic, Fiber & Rubber",
      "Emergency Medical Expenses",
      "Misfuelling Cover",
      "Road Side Assistance (24x7 RSA)",
      "Legal Liability to Paid Driver (IMT 28)",
    ],
  },
};

function resolveRtoInput(raw: string): string | null {
  const code = raw.toUpperCase().replace(/[^A-Z0-9]/g, "");
  if (!code) return null;
  if (code.startsWith("DL")) return "Delhi NCR";
  if (RTO_PREFIX_MAP[code]) return RTO_PREFIX_MAP[code];
  const prefix4 = code.slice(0, 4);
  if (RTO_PREFIX_MAP[prefix4]) return RTO_PREFIX_MAP[prefix4];
  if (code.length >= 4) return "UNLISTED";
  return null;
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
  const [copied, setCopied] = useState(false);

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

  const anchorVehicle = useMemo(
    () => data.vehicles.find((v) => v.model === model && v.variant === ANCHOR_VARIANTS[model]) || activeVehicle,
    [data.vehicles, model, activeVehicle]
  );

  const [customIdv, setCustomIdv] = useState<number>(activeVehicle?.default_idv || 0);
  const [idvInput, setIdvInput] = useState<string>(String(activeVehicle?.default_idv || ""));

  useEffect(() => {
    if (activeVehicle?.default_idv) {
      setCustomIdv(activeVehicle.default_idv);
      setIdvInput(String(activeVehicle.default_idv));
    }
  }, [activeVehicle]);

  // Sync RTO text -> City dropdown directly so there is never a mismatch
  const handleRtoChange = (val: string) => {
    setRtoText(val);
    const resolved = resolveRtoInput(val);
    if (resolved) {
      setCity(resolved);
    }
  };

  const handleCityChange = (val: string) => {
    setCity(val);
    setRtoText("");
  };

  const isUnlistedCity = city === "UNLISTED";

  // Match exact variant first, otherwise fall back to model anchor row and scale by IDV
  const quoteRow = useMemo(() => {
    if (isUnlistedCity) return null;
    const exact = data.quotes.find(
      (q) => q.make === make && q.model === model && q.variant === variant && q.city === city
    );
    if (exact) return exact;
    return (
      data.quotes.find(
        (q) => q.make === make && q.model === model && q.variant === ANCHOR_VARIANTS[model] && q.city === city
      ) || null
    );
  }, [data.quotes, make, model, variant, city, isUnlistedCity]);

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

  const anchorPrice = useMemo(() => {
    if (!quoteRow) return null;
    if (engineDeductible === "without" && noDedPrice) return noDedPrice;
    return withDedPrice || noDedPrice;
  }, [quoteRow, engineDeductible, noDedPrice, withDedPrice]);

  // Compute quote for ANY RTO & ANY variant using verified cluster-specific OD% + Add-on% slopes
  const finalQuote = useMemo(() => {
    if (!anchorPrice || !anchorVehicle?.default_idv || !activeVehicle) return null;
    const modelSlopes = IDV_SLOPES[model];
    if (!modelSlopes) return anchorPrice;
    const slopeObj = modelSlopes[city] || modelSlopes.DEFAULT;
    if (!slopeObj) return anchorPrice;

    const effectiveSlope =
      tenure === "1+3"
        ? plan === "top"
          ? slopeObj.top_1_3
          : slopeObj.base_1_3
        : plan === "top"
          ? slopeObj.top_3_3
          : slopeObj.base_3_3;

    const deltaIdv = customIdv - anchorVehicle.default_idv;
    // XUV 7XO TA20 Daily Allowance Plus jumps from ₹1,150 to ₹2,000 (+₹1,003 incl. GST) above ₹20L IDV
    let ta20Step = 0;
    if (model === "XUV 7XO") {
      const anchorAbove20L = anchorVehicle.default_idv > 2000000;
      const customAbove20L = customIdv > 2000000;
      if (customAbove20L && !anchorAbove20L) ta20Step = 1003;
      else if (!customAbove20L && anchorAbove20L) ta20Step = -1003;
    }

    return Math.max(1000, Math.round(anchorPrice + deltaIdv * effectiveSlope + ta20Step));
  }, [anchorPrice, anchorVehicle, activeVehicle, model, city, tenure, plan, customIdv]);

  const handleIdvSlider = (val: number) => {
    setCustomIdv(val);
    setIdvInput(String(val));
  };

  const handleIdvInput = (raw: string) => {
    setIdvInput(raw);
    const num = Number(raw.replace(/[^0-9]/g, ""));
    if (Number.isFinite(num) && activeVehicle?.min_idv && activeVehicle?.max_idv) {
      const clamped = Math.min(activeVehicle.max_idv, Math.max(activeVehicle.min_idv, num));
      setCustomIdv(clamped);
    }
  };

  const handleIdvBlur = () => {
    if (activeVehicle?.min_idv && activeVehicle?.max_idv) {
      const num = Number(idvInput.replace(/[^0-9]/g, "")) || activeVehicle.default_idv || activeVehicle.min_idv;
      const clamped = Math.min(activeVehicle.max_idv, Math.max(activeVehicle.min_idv, num));
      setCustomIdv(clamped);
      setIdvInput(String(clamped));
    }
  };

  const planDetails = PLAN_ADDONS[`${model}|${plan}`];

  const summaryText =
    `Car: ${make} ${model} (${variant})\n` +
    `City / RTO: ${rtoText ? `${rtoText.toUpperCase()} (${city === "UNLISTED" ? "Unlisted" : city})` : city}\n` +
    `Plan: ${tenure === "1+3" ? "1 Yr OD + 3 Yrs TP" : "3 Yrs OD + 3 Yrs TP"} | ${planDetails?.label || plan}\n` +
    `IDV: ${formatINR(customIdv)}\n` +
    `Estimated Quote: ${finalQuote ? formatINR(finalQuote) : "Custom quote needed"}`;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(summaryText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // ignore
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-6 py-12">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* LEFT: INPUTS */}
        <div className="lg:col-span-7 bg-white rounded-3xl border border-slate-200 p-6 md:p-8 shadow-sm space-y-6">
          <div className="border-b border-slate-100 pb-4">
            <h2 className="text-2xl font-serif text-emerald-900">Configure Your Car</h2>
            <p className="text-sm text-slate-500">Pick your model, variant, and city to see a real breakup.</p>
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
              <p className="text-xs text-slate-500 mt-1.5">
                {activeVehicle.specs}
                {activeVehicle.ex_showroom ? ` • Ex-Showroom: ${formatINR(activeVehicle.ex_showroom)}` : ""}
              </p>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1.5">City</label>
              <select
                value={city}
                onChange={(e) => handleCityChange(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-semibold text-slate-800 focus:border-emerald-600 focus:outline-none"
              >
                {cities.map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
                <option value="UNLISTED">Other City / RTO</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1.5">Or Type RTO Code</label>
              <div className="relative">
                <MapPin className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
                <input
                  type="text"
                  value={rtoText}
                  onChange={(e) => handleRtoChange(e.target.value)}
                  placeholder="e.g. GJ-01, KA-04, HR-26"
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 pl-10 pr-4 py-3 text-sm font-semibold text-slate-800 uppercase placeholder:normal-case focus:border-emerald-600 focus:outline-none"
                />
              </div>
            </div>
          </div>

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
                  {model === "XEV 9S" ? "Silver" : "Pearl +"}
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
                  {model === "XEV 9S" ? "E-Sapphire++" : "Sapphire ++"}
                </button>
              </div>
            </div>
          </div>

          {/* ENGINE PROTECT TOGGLE (ONLY WHEN BOTH OPTIONS EXIST) */}
          {hasBothDeductibles && (
            <div className="pt-2 border-t border-slate-100">
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">Engine Protect Option</label>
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

          {/* IDV SLIDER + DIRECT NUMBER INPUT */}
          {activeVehicle?.min_idv && activeVehicle?.default_idv && activeVehicle?.max_idv && (
            <div className="pt-2 border-t border-slate-100 space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <label className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-500">
                  <SlidersHorizontal className="w-3.5 h-3.5" />
                  Insured Declared Value (IDV)
                </label>
                <div className="flex items-center gap-2">
                  <span className="text-xs text-slate-400 font-semibold">₹</span>
                  <input
                    type="text"
                    inputMode="numeric"
                    value={idvInput}
                    onChange={(e) => handleIdvInput(e.target.value)}
                    onBlur={handleIdvBlur}
                    className="w-32 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-sm font-bold text-emerald-900 text-right focus:border-emerald-600 focus:outline-none"
                  />
                </div>
              </div>
              <input
                type="range"
                min={activeVehicle.min_idv}
                max={activeVehicle.max_idv}
                step={1}
                value={customIdv}
                onChange={(e) => handleIdvSlider(Number(e.target.value))}
                className="w-full accent-emerald-700"
              />
              <div className="flex justify-between text-[11px] text-slate-400">
                <span>Min: {formatINR(activeVehicle.min_idv)}</span>
                <button
                  type="button"
                  onClick={() => handleIdvSlider(activeVehicle.default_idv!)}
                  className="text-emerald-700 font-semibold hover:underline"
                >
                  Reset Default ({formatINR(activeVehicle.default_idv)})
                </button>
                <span>Max: {formatINR(activeVehicle.max_idv)}</span>
              </div>
            </div>
          )}
        </div>

        {/* RIGHT: RESULT CARD */}
        <div className="lg:col-span-5 bg-emerald-950 text-white rounded-3xl p-6 md:p-8 shadow-xl sticky top-28 space-y-6">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-widest text-emerald-300">
              {planDetails?.label || "Estimated Quote"}
            </span>
          </div>

          {isUnlistedCity || !finalQuote ? (
            <div className="bg-emerald-900/60 border border-emerald-700/60 rounded-2xl p-5 space-y-2">
              <div className="flex items-start gap-3">
                <AlertCircle className="w-5 h-5 text-amber-300 shrink-0 mt-0.5" />
                <div>
                  <p className="font-bold text-base">Let&apos;s pull your exact RTO quote</p>
                  <p className="text-sm text-emerald-200 mt-1">
                    We&apos;re still adding instant online pricing for this RTO. Drop us a message on WhatsApp and we&apos;ll send your exact breakup in a couple of minutes.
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

          {/* INCLUDED ADD-ONS LIST */}
          {planDetails && (
            <div className="border-t border-emerald-800/80 pt-4 space-y-2">
              <p className="text-xs font-bold uppercase tracking-wider text-emerald-300">
                Included Add-Ons ({planDetails.addons.length})
              </p>
              <div className="grid grid-cols-1 gap-1.5 max-h-56 overflow-y-auto pr-1 text-xs">
                {planDetails.addons.map((addon) => (
                  <div key={addon} className="flex items-center gap-2 text-emerald-100">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                    <span>{addon}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="space-y-2.5">
            <a
              href="https://wa.me/message/STEVTRHZLMTPJ1"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full flex items-center justify-center gap-2 bg-emerald-500 hover:bg-emerald-400 text-emerald-950 font-bold py-3.5 px-6 rounded-2xl transition shadow-lg"
            >
              <MessageCircle className="w-5 h-5" />
              Get Official Breakup on WhatsApp
            </a>

            <button
              type="button"
              onClick={handleCopy}
              className="w-full flex items-center justify-center gap-2 bg-emerald-900/70 hover:bg-emerald-900 text-emerald-100 text-xs font-semibold py-2.5 px-4 rounded-xl border border-emerald-800 transition"
            >
              {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
              {copied ? "Copied Quote Summary!" : "Copy Quote Summary to Paste in WhatsApp"}
            </button>
          </div>

          <div className="flex items-start gap-2 text-[11px] text-emerald-300/80 leading-relaxed">
            <ShieldCheck className="w-4 h-4 shrink-0 mt-0.5" />
            <span>
              Estimated figure based on current insurer rates. Final payable premium is confirmed on the official policy PDF before you pay.
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
