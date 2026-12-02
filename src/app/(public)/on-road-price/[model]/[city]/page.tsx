import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import {
  ShieldCheck,
  MapPin,
  Calculator,
  MessageCircle,
  ArrowRight,
  CheckCircle2,
  AlertCircle,
} from 'lucide-react';
import {
  ON_ROAD_MODELS,
  ON_ROAD_CITIES,
  estimateOnRoadComponents,
  formatInr,
} from '@/lib/on-road-data';

interface Props {
  params: Promise<{ model: string; city: string }>;
}

export async function generateStaticParams() {
  const paths: { model: string; city: string }[] = [];
  for (const m of ON_ROAD_MODELS) {
    for (const c of ON_ROAD_CITIES) {
      paths.push({ model: m.slug, city: c.slug });
    }
  }
  return paths;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { model: modelSlug, city: citySlug } = await params;
  const model = ON_ROAD_MODELS.find((m) => m.slug === modelSlug);
  const city = ON_ROAD_CITIES.find((c) => c.slug === citySlug);
  if (!model || !city) return { title: 'On-Road Price Not Found' };

  return {
    title: `${model.brand} ${model.name} On-Road Price in ${city.name} (${city.rtoCode}) | Ex-Showroom, RTO & Insurance`,
    description: `${model.brand} ${model.name} on-road price breakup in ${city.name}, ${city.state}: Ex-showroom ${formatInr(model.exShowroom)}, RTO road tax, TCS & real insurance quote options without dealer markup.`,
    alternates: {
      canonical: `https://www.theinsuranceguy.in/on-road-price/${model.slug}/${city.slug}`,
    },
  };
}

export default async function ModelCityOnRoadPage({ params }: Props) {
  const { model: modelSlug, city: citySlug } = await params;
  const model = ON_ROAD_MODELS.find((m) => m.slug === modelSlug);
  const city = ON_ROAD_CITIES.find((c) => c.slug === citySlug);
  if (!model || !city) notFound();

  const calc = estimateOnRoadComponents(model, city);
  const totalWithBenchmark = model.insuranceBenchmark
    ? calc.subtotalBeforeInsurance + model.insuranceBenchmark.topPlan
    : null;

  const faqs = [
    {
      q: `What is the ${model.brand} ${model.name} on-road price in ${city.name}?`,
      a: `Before insurance, the ${model.anchorVariant} totals roughly ${formatInr(calc.subtotalBeforeInsurance)} in ${city.name} (${formatInr(model.exShowroom)} Ex-Showroom + ~${formatInr(calc.rtoTax)} ${city.state} RTO tax + ${formatInr(calc.tcs)} TCS + registration). Adding your real insurance quote completes the exact on-road figure.`,
    },
    {
      q: `Can I buy ${model.brand} ${model.name} insurance outside the ${city.name} showroom?`,
      a: `Yes. Under IRDAI rules, dealership insurance is optional and never affects your manufacturer warranty or cashless claims in ${city.name}.`,
    },
  ];

  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.theinsuranceguy.in' },
        { '@type': 'ListItem', position: 2, name: 'On-Road Price', item: 'https://www.theinsuranceguy.in/on-road-price' },
        {
          '@type': 'ListItem',
          position: 3,
          name: `${model.brand} ${model.name} ${city.name}`,
          item: `https://www.theinsuranceguy.in/on-road-price/${model.slug}/${city.slug}`,
        },
      ],
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: faqs.map((f) => ({
        '@type': 'Question',
        name: f.q,
        acceptedAnswer: { '@type': 'Answer', text: f.a },
      })),
    },
  ];

  return (
    <main className="min-h-screen bg-slate-50 pt-28 pb-20">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 space-y-8">
        {/* HERO */}
        <section className="bg-white rounded-3xl border border-slate-200 p-7 sm:p-10 shadow-sm">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-semibold uppercase tracking-wider mb-4">
            <MapPin className="w-4 h-4 text-emerald-700" />
            {city.name} ({city.rtoCode}) • {model.fuel}
          </div>

          <h1 className="font-serif text-3xl sm:text-5xl font-bold text-emerald-950 leading-tight">
            {model.brand} {model.name} On-Road Price in {city.name}
          </h1>
          <p className="text-slate-600 text-base sm:text-lg mt-3">
            Reference variant: <strong className="text-slate-900">{model.anchorVariant}</strong> (Range:{' '}
            {model.exShowroomRange} Ex-Showroom). Transparent breakup of Ex-Showroom, {city.state} RTO tax, and your
            real insurance options.
          </p>
        </section>

        {/* BREAKUP TABLE + LEAD CTA */}
        <section className="grid lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-7 bg-white rounded-3xl border border-slate-200 p-7 shadow-sm">
            <h2 className="font-serif text-2xl font-bold text-emerald-950 mb-5">
              On-Road Price Breakup ({city.name})
            </h2>

            <div className="space-y-3.5 text-sm">
              <div className="flex justify-between py-2.5 border-b border-slate-100">
                <span className="text-slate-600">Ex-Showroom Price ({model.anchorVariant})</span>
                <strong className="text-slate-900">{formatInr(model.exShowroom)}</strong>
              </div>
              <div className="flex justify-between py-2.5 border-b border-slate-100">
                <span className="text-slate-600">
                  Est. {city.state} RTO Road Tax (~{calc.rtoRatePct}%{model.fuel === 'EV' && calc.rtoRatePct === 0 ? ' EV Exemption' : ''})
                </span>
                <strong className="text-slate-900">{formatInr(calc.rtoTax)}</strong>
              </div>
              {calc.tcs > 0 && (
                <div className="flex justify-between py-2.5 border-b border-slate-100">
                  <span className="text-slate-600">TCS (1% above ₹10L Ex-Showroom)</span>
                  <strong className="text-slate-900">{formatInr(calc.tcs)}</strong>
                </div>
              )}
              <div className="flex justify-between py-2.5 border-b border-slate-100">
                <span className="text-slate-600">FASTag, Hypothecation &amp; Reg Charges (Est.)</span>
                <strong className="text-slate-900">{formatInr(calc.fastagAndReg)}</strong>
              </div>
              <div className="flex justify-between py-2.5 border-b border-slate-200 bg-slate-50 px-3 rounded-xl">
                <span className="font-semibold text-slate-800">Subtotal (Before Insurance)</span>
                <strong className="text-emerald-950">{formatInr(calc.subtotalBeforeInsurance)}</strong>
              </div>

              {model.insuranceBenchmark ? (
                <>
                  <div className="flex justify-between items-center py-3 px-3 rounded-xl bg-emerald-50 border border-emerald-200">
                    <div>
                      <span className="font-bold text-emerald-950 block">Indicative 1+3 Top Insurance Plan</span>
                      <span className="text-[11px] text-emerald-800">Not final until chassis &amp; RTO verified</span>
                    </div>
                    <strong className="text-emerald-800 text-base">
                      {formatInr(model.insuranceBenchmark.topPlan)}*
                    </strong>
                  </div>
                  <div className="flex justify-between py-3 px-3 rounded-xl bg-emerald-950 text-white">
                    <span className="font-bold">Estimated On-Road Price ({city.name})</span>
                    <strong className="text-lg">{formatInr(totalWithBenchmark!)}*</strong>
                  </div>
                </>
              ) : (
                <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200 flex items-start gap-3">
                  <AlertCircle className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" />
                  <div className="text-xs text-amber-950 leading-relaxed">
                    <strong>Insurance Quote on Request:</strong> We haven&apos;t published a live calculator rate for{' '}
                    {model.brand} {model.name} in {city.name} yet because insurer discounts vary by RTO &amp; variant.
                    Get your real indicative quote in 10 minutes on WhatsApp before paying the dealer.
                  </div>
                </div>
              )}
            </div>

            <p className="text-[11px] text-slate-400 mt-4 leading-relaxed">
              *Ex-showroom and state RTO slabs are indicative for reference. Final insurance premium is confirmed on the
              official insurer quote PDF—get &amp; finalise your quote today.
            </p>
          </div>

          {/* RIGHT COLUMN: CONVERSION BOX */}
          <div className="lg:col-span-5 bg-emerald-950 text-white rounded-3xl p-7 shadow-xl space-y-5">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-emerald-300">
              <ShieldCheck className="w-4 h-4" /> Zero Spam • Direct Insurer Link
            </div>

            <h2 className="font-serif text-2xl font-bold leading-snug">
              Don&apos;t Overpay {city.name} Showroom Insurance on Your {model.name}
            </h2>

            <ul className="space-y-2.5 text-xs text-emerald-100/90">
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <span>Full Return to Invoice (RTI), Zero Dep, Engine/Battery &amp; Consumables</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <span>Pay the insurer directly via official payment link — zero call-center spam</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <span>Get your indicative breakup &amp; finalise exact quote today</span>
              </li>
            </ul>

            <div className="space-y-3 pt-2">
              <a
                href={`https://wa.me/message/STEVTRHZLMTPJ1`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3.5 px-5 rounded-xl bg-[#25D366] hover:bg-[#1ebe5d] text-white font-bold text-sm flex items-center justify-center gap-2 transition"
              >
                <MessageCircle className="w-4 h-4" />
                Get {model.name} Quote on WhatsApp
              </a>

              <Link
                href={model.insuranceBenchmark ? '/calculator' : '/calculator#request-model'}
                className="w-full py-3 px-5 rounded-xl bg-emerald-900 hover:bg-emerald-800 text-emerald-100 font-semibold text-xs flex items-center justify-center gap-2 border border-emerald-700 transition"
              >
                <Calculator className="w-4 h-4" />
                {model.insuranceBenchmark ? 'Open Live Calculator' : 'Request Variant in Calculator'}
              </Link>

              <Link
                href={`/garages/${encodeURIComponent(city.name.toLowerCase())}`}
                className="w-full py-2.5 px-4 text-center text-xs text-emerald-300 hover:underline flex items-center justify-center gap-1"
              >
                Check Cashless Garages in {city.name} <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </section>

        {/* OTHER CITIES FOR THIS MODEL */}
        <section className="bg-white rounded-3xl border border-slate-200 p-7">
          <h2 className="font-serif text-xl font-bold text-emerald-950 mb-4">
            {model.brand} {model.name} On-Road Price in Other Cities
          </h2>
          <div className="flex flex-wrap gap-2">
            {ON_ROAD_CITIES.filter((c) => c.slug !== city.slug).map((c) => (
              <Link
                key={c.slug}
                href={`/on-road-price/${model.slug}/${c.slug}`}
                className="px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-emerald-50 hover:text-emerald-800 text-xs font-medium text-slate-700 transition"
              >
                {c.name}
              </Link>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
