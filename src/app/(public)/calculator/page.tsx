import React from "react";
import { getCalculatorData } from "@/lib/calculator-data";
import QuoteCalculatorClient from "@/components/calculator/QuoteCalculatorClient";
import CalculatorCashlessGarages from "@/components/calculator/CalculatorCashlessGarages";
import ModelRtoRequestCard from "@/components/calculator/ModelRtoRequestCard";

export const revalidate = 3600;

export const metadata = {
  title: "New Car Insurance Quote Calculator | TheInsuranceGuy",
  description:
    "Compare dealer quotes against real insurer breakups across major Indian cities.",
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
        <h1 className="text-4xl md:text-6xl font-serif text-emerald-900 mb-4">
          New Car Quote Calculator
        </h1>
        <p className="text-slate-500 max-w-2xl mx-auto text-base md:text-lg">
          Check what your new car&apos;s insurance should actually cost before you pay the dealership.
        </p>
      </section>

      <QuoteCalculatorClient
        data={data}
        initialModel={params.model}
        initialCity={params.city}
      />

      <CalculatorCashlessGarages initialCity={params.city} />

      <ModelRtoRequestCard />
    </main>
  );
}
