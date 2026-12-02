export interface OnRoadCarModel {
  slug: string;
  brand: string;
  name: string;
  fuel: 'EV' | 'Petrol / Diesel' | 'Petrol / Hybrid';
  anchorVariant: string;
  exShowroom: number; // INR starting / anchor ex-showroom
  exShowroomRange: string;
  insuranceBenchmark?: {
    topPlan: number;
    basePlan: number;
    threePlusThree: number;
    note: string;
  };
}

export const ON_ROAD_MODELS: OnRoadCarModel[] = [
  {
    slug: 'mahindra-xev-9s',
    brand: 'Mahindra',
    name: 'XEV 9S',
    fuel: 'EV',
    anchorVariant: 'Pack Three Above 79kWh (6 STR)',
    exShowroom: 3090000,
    exShowroomRange: '₹21.90L – ₹30.90L',
    insuranceBenchmark: {
      topPlan: 83878,
      basePlan: 50846,
      threePlusThree: 137666,
      note: 'Indicative 1+3 Top Plan benchmark (includes RTI, Zero Dep, Consumables & EV Battery Protect). Finalise exact quote today.',
    },
  },
  {
    slug: 'mahindra-xuv-7xo',
    brand: 'Mahindra',
    name: 'XUV 7XO',
    fuel: 'Petrol / Diesel',
    anchorVariant: 'AX7 Diesel 2.2L Turbo AT (7 STR)',
    exShowroom: 2111400,
    exShowroomRange: '₹14.49L – ₹25.49L',
    insuranceBenchmark: {
      topPlan: 84238,
      basePlan: 72398,
      threePlusThree: 107857,
      note: 'Indicative 1+3 Top No-Deductible benchmark (includes RTI, Zero Dep, Engine & Consumables). Finalise exact quote today.',
    },
  },
  {
    slug: 'mahindra-be-6',
    brand: 'Mahindra',
    name: 'BE 6',
    fuel: 'EV',
    anchorVariant: 'Pack Three 79kWh',
    exShowroom: 2690000,
    exShowroomRange: '₹18.90L – ₹26.90L',
  },
  {
    slug: 'mahindra-xuv700',
    brand: 'Mahindra',
    name: 'XUV700',
    fuel: 'Petrol / Diesel',
    anchorVariant: 'AX7 Luxury Pack Diesel AT',
    exShowroom: 2499000,
    exShowroomRange: '₹13.99L – ₹25.74L',
  },
  {
    slug: 'mahindra-scorpio-n',
    brand: 'Mahindra',
    name: 'Scorpio-N',
    fuel: 'Petrol / Diesel',
    anchorVariant: 'Z8L Diesel AT 4WD',
    exShowroom: 2454000,
    exShowroomRange: '₹13.85L – ₹24.54L',
  },
  {
    slug: 'mahindra-thar-roxx',
    brand: 'Mahindra',
    name: 'Thar Roxx',
    fuel: 'Petrol / Diesel',
    anchorVariant: 'AX7L Diesel AT 4WD',
    exShowroom: 2249000,
    exShowroomRange: '₹12.99L – ₹23.09L',
  },
  {
    slug: 'kia-seltos',
    brand: 'Kia',
    name: 'Seltos',
    fuel: 'Petrol / Diesel',
    anchorVariant: 'GTX+ / X-Line',
    exShowroom: 1999000,
    exShowroomRange: '₹10.90L – ₹20.45L',
  },
  {
    slug: 'kia-syros',
    brand: 'Kia',
    name: 'Syros',
    fuel: 'Petrol / Diesel',
    anchorVariant: 'HTX+ (O) Turbo DCT',
    exShowroom: 1699000,
    exShowroomRange: '₹9.00L – ₹17.80L',
  },
  {
    slug: 'kia-sonet',
    brand: 'Kia',
    name: 'Sonet',
    fuel: 'Petrol / Diesel',
    anchorVariant: 'GTX+ Diesel AT',
    exShowroom: 1569000,
    exShowroomRange: '₹8.00L – ₹15.77L',
  },
  {
    slug: 'hyundai-creta',
    brand: 'Hyundai',
    name: 'Creta',
    fuel: 'Petrol / Diesel',
    anchorVariant: 'SX(O) IVT / Diesel AT',
    exShowroom: 2015000,
    exShowroomRange: '₹11.00L – ₹20.42L',
  },
  {
    slug: 'tata-nexon-ev',
    brand: 'Tata',
    name: 'Nexon EV',
    fuel: 'EV',
    anchorVariant: 'Empowered+ 45kWh',
    exShowroom: 1699000,
    exShowroomRange: '₹12.49L – ₹17.19L',
  },
  {
    slug: 'tata-harrier',
    brand: 'Tata',
    name: 'Harrier',
    fuel: 'Petrol / Diesel',
    anchorVariant: 'Fearless+ Dark AT',
    exShowroom: 2589000,
    exShowroomRange: '₹14.99L – ₹26.44L',
  },
  {
    slug: 'tata-safari',
    brand: 'Tata',
    name: 'Safari',
    fuel: 'Petrol / Diesel',
    anchorVariant: 'Accomplished+ Dark AT',
    exShowroom: 2699000,
    exShowroomRange: '₹15.49L – ₹27.34L',
  },
  {
    slug: 'maruti-grand-vitara',
    brand: 'Maruti Suzuki',
    name: 'Grand Vitara',
    fuel: 'Petrol / Hybrid',
    anchorVariant: 'Alpha+ Strong Hybrid',
    exShowroom: 1993000,
    exShowroomRange: '₹10.99L – ₹20.09L',
  },
  {
    slug: 'honda-elevate',
    brand: 'Honda',
    name: 'Elevate',
    fuel: 'Petrol / Hybrid',
    anchorVariant: 'ZX CVT',
    exShowroom: 1643000,
    exShowroomRange: '₹11.69L – ₹16.73L',
  },
  {
    slug: 'toyota-innova-hycross',
    brand: 'Toyota',
    name: 'Innova Hycross',
    fuel: 'Petrol / Hybrid',
    anchorVariant: 'ZX(O) Hybrid',
    exShowroom: 3098000,
    exShowroomRange: '₹19.77L – ₹30.98L',
  },
  {
    slug: 'toyota-fortuner',
    brand: 'Toyota',
    name: 'Fortuner',
    fuel: 'Petrol / Diesel',
    anchorVariant: '4x2 / 4x4 Diesel AT',
    exShowroom: 4232000,
    exShowroomRange: '₹33.43L – ₹51.44L',
  },
  {
    slug: 'bmw-x5',
    brand: 'BMW',
    name: 'X5',
    fuel: 'Petrol / Diesel',
    anchorVariant: 'xDrive40i / 30d M Sport',
    exShowroom: 9700000,
    exShowroomRange: '₹97.00L – ₹1.11Cr',
  },
];

export const ON_ROAD_CITIES = [
  { slug: 'mumbai', name: 'Mumbai', state: 'Maharashtra', iceRtoRate: 0.13, evRtoRate: 0.0, rtoCode: 'MH01–MH48' },
  { slug: 'pune', name: 'Pune', state: 'Maharashtra', iceRtoRate: 0.13, evRtoRate: 0.0, rtoCode: 'MH12 / MH14' },
  { slug: 'nagpur', name: 'Nagpur', state: 'Maharashtra', iceRtoRate: 0.13, evRtoRate: 0.0, rtoCode: 'MH31 / MH40' },
  { slug: 'delhi', name: 'Delhi', state: 'Delhi NCR', iceRtoRate: 0.10, evRtoRate: 0.0, rtoCode: 'DL01–DL14' },
  { slug: 'noida', name: 'Noida', state: 'Uttar Pradesh', iceRtoRate: 0.10, evRtoRate: 0.0, rtoCode: 'UP16' },
  { slug: 'ghaziabad', name: 'Ghaziabad', state: 'Uttar Pradesh', iceRtoRate: 0.10, evRtoRate: 0.0, rtoCode: 'UP14' },
  { slug: 'lucknow', name: 'Lucknow', state: 'Uttar Pradesh', iceRtoRate: 0.10, evRtoRate: 0.0, rtoCode: 'UP32' },
  { slug: 'ahmedabad', name: 'Ahmedabad', state: 'Gujarat', iceRtoRate: 0.06, evRtoRate: 0.06, rtoCode: 'GJ01 / GJ27' },
  { slug: 'surat', name: 'Surat', state: 'Gujarat', iceRtoRate: 0.06, evRtoRate: 0.06, rtoCode: 'GJ05 / GJ28' },
  { slug: 'rajkot', name: 'Rajkot', state: 'Gujarat', iceRtoRate: 0.06, evRtoRate: 0.06, rtoCode: 'GJ03' },
  { slug: 'vadodara', name: 'Vadodara', state: 'Gujarat', iceRtoRate: 0.06, evRtoRate: 0.06, rtoCode: 'GJ06' },
  { slug: 'bangalore', name: 'Bangalore', state: 'Karnataka', iceRtoRate: 0.18, evRtoRate: 0.10, rtoCode: 'KA01–KA53' },
  { slug: 'hyderabad', name: 'Hyderabad', state: 'Telangana', iceRtoRate: 0.17, evRtoRate: 0.0, rtoCode: 'TS09–TS13' },
  { slug: 'chennai', name: 'Chennai', state: 'Tamil Nadu', iceRtoRate: 0.18, evRtoRate: 0.0, rtoCode: 'TN01–TN14' },
  { slug: 'coimbatore', name: 'Coimbatore', state: 'Tamil Nadu', iceRtoRate: 0.18, evRtoRate: 0.0, rtoCode: 'TN37 / TN38' },
  { slug: 'kolkata', name: 'Kolkata', state: 'West Bengal', iceRtoRate: 0.10, evRtoRate: 0.0, rtoCode: 'WB01–WB08' },
  { slug: 'chandigarh', name: 'Chandigarh', state: 'Chandigarh', iceRtoRate: 0.08, evRtoRate: 0.0, rtoCode: 'CH01' },
  { slug: 'bhubaneswar', name: 'Bhubaneswar', state: 'Odisha', iceRtoRate: 0.10, evRtoRate: 0.0, rtoCode: 'OD02' },
  { slug: 'visakhapatnam', name: 'Visakhapatnam', state: 'Andhra Pradesh', iceRtoRate: 0.14, evRtoRate: 0.0, rtoCode: 'AP39' },
  { slug: 'vijayawada', name: 'Vijayawada', state: 'Andhra Pradesh', iceRtoRate: 0.14, evRtoRate: 0.0, rtoCode: 'AP16' },
  { slug: 'patna', name: 'Patna', state: 'Bihar', iceRtoRate: 0.10, evRtoRate: 0.05, rtoCode: 'BR01' },
  { slug: 'ranchi', name: 'Ranchi', state: 'Jharkhand', iceRtoRate: 0.09, evRtoRate: 0.04, rtoCode: 'JH01' },
  { slug: 'kochi', name: 'Kochi', state: 'Kerala', iceRtoRate: 0.21, evRtoRate: 0.05, rtoCode: 'KL07' },
  { slug: 'goa', name: 'Goa', state: 'Goa', iceRtoRate: 0.13, evRtoRate: 0.0, rtoCode: 'GA01–GA08' },
  { slug: 'kanpur', name: 'Kanpur', state: 'Uttar Pradesh', iceRtoRate: 0.10, evRtoRate: 0.0, rtoCode: 'UP78' },
];

export function estimateOnRoadComponents(model: OnRoadCarModel, city: (typeof ON_ROAD_CITIES)[number]) {
  const rtoRate = model.fuel === 'EV' ? city.evRtoRate : city.iceRtoRate;
  const rtoTax = Math.round(model.exShowroom * rtoRate);
  const tcs = model.exShowroom > 1000000 ? Math.round(model.exShowroom * 0.01) : 0;
  const fastagAndReg = 2500;
  const subtotalBeforeInsurance = model.exShowroom + rtoTax + tcs + fastagAndReg;

  return {
    rtoRatePct: Math.round(rtoRate * 100),
    rtoTax,
    tcs,
    fastagAndReg,
    subtotalBeforeInsurance,
  };
}

export function formatInr(val: number): string {
  return `₹${val.toLocaleString('en-IN')}`;
}
