import React from "react";
import { getCalculatorData } from "@/lib/calculator-data";
import QuoteCalculatorClient from "@/components/calculator/QuoteCalculatorClient";

export const revalidate = 3600;

export const metadata = {
  title: "New Car Insurance Quote Calculator | TheInsuranceGuy",
  description:
    "Check transparent, no-spam TATA AIG new car insurance estimates across major Indian cities without entering your phone number.",
};

export default async function CalculatorPage({
  searchParams,
}: {
  searchParams: Promise<{ model?: string; city?: string }>;
}) {
  const params = await searchParams;
  const data = await getCalculatorData();

  return (
    <main className="pt-20 min-h-screen bg-slate-50">
      <section className="bg-white border-b border-slate-100 pt-16 pb-10 px-6 text-center">
        <span className="inline-block text-xs font-bold uppercase tracking-widest text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full mb-4">
          No Spam • Instant Estimate
        </span>
        <h1 className="text-4xl md:text-6xl font-serif text-emerald-900 mb-4">
          New Car Quote Calculator
        </h1>
        <p className="text-slate-500 max-w-2xl mx-auto text-base md:text-lg">
          Compare dealer quotes against real insurer breakups in seconds. No phone number required to check prices.
        </p>
      </section>

      <QuoteCalculatorClient
        data={data}
        initialModel={params.model}
        initialCity={params.city}
      />
    </main>
  );
}
