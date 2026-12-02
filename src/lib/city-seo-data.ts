export interface CitySeoMeta {
  slug: string;
  name: string;
  state: string;
  rtos: string[];
}

export const MAJOR_CITY_META: Record<string, CitySeoMeta> = {
  mumbai: {
    slug: 'mumbai',
    name: 'Mumbai',
    state: 'Maharashtra',
    rtos: ['MH01', 'MH02', 'MH03', 'MH04 (Thane)', 'MH05 (Kalyan)', 'MH43 (Navi Mumbai)', 'MH46 (Panvel)', 'MH47', 'MH48 (Vasai)'],
  },
  pune: {
    slug: 'pune',
    name: 'Pune',
    state: 'Maharashtra',
    rtos: ['MH12', 'MH14 (Pimpri-Chinchwad)', 'MH42 (Baramati)', 'MH53', 'MH54'],
  },
  delhi: {
    slug: 'delhi',
    name: 'Delhi',
    state: 'Delhi NCR',
    rtos: ['DL01', 'DL02', 'DL03', 'DL04', 'DL05', 'DL06', 'DL07', 'DL08', 'DL09', 'DL10', 'DL11', 'DL12', 'DL13', 'DL14'],
  },
  noida: {
    slug: 'noida',
    name: 'Noida',
    state: 'Uttar Pradesh',
    rtos: ['UP16 (Gautam Buddha Nagar)', 'DL17'],
  },
  ghaziabad: {
    slug: 'ghaziabad',
    name: 'Ghaziabad',
    state: 'Uttar Pradesh',
    rtos: ['UP14', 'DL18'],
  },
  ahmedabad: {
    slug: 'ahmedabad',
    name: 'Ahmedabad',
    state: 'Gujarat',
    rtos: ['GJ01', 'GJ27 (Ahmedabad East)'],
  },
  surat: {
    slug: 'surat',
    name: 'Surat',
    state: 'Gujarat',
    rtos: ['GJ05', 'GJ28'],
  },
  rajkot: {
    slug: 'rajkot',
    name: 'Rajkot',
    state: 'Gujarat',
    rtos: ['GJ03'],
  },
  vadodara: {
    slug: 'vadodara',
    name: 'Vadodara',
    state: 'Gujarat',
    rtos: ['GJ06'],
  },
  nagpur: {
    slug: 'nagpur',
    name: 'Nagpur',
    state: 'Maharashtra',
    rtos: ['MH31', 'MH40', 'MH49'],
  },
  bangalore: {
    slug: 'bangalore',
    name: 'Bangalore',
    state: 'Karnataka',
    rtos: ['KA01', 'KA02', 'KA03', 'KA04', 'KA05', 'KA41', 'KA50', 'KA51', 'KA53'],
  },
  bengaluru: {
    slug: 'bengaluru',
    name: 'Bengaluru',
    state: 'Karnataka',
    rtos: ['KA01', 'KA02', 'KA03', 'KA04', 'KA05', 'KA50', 'KA51', 'KA53'],
  },
  hyderabad: {
    slug: 'hyderabad',
    name: 'Hyderabad',
    state: 'Telangana',
    rtos: ['TS09', 'TS10', 'TS11', 'TS12', 'TS13', 'TG09'],
  },
  kolkata: {
    slug: 'kolkata',
    name: 'Kolkata',
    state: 'West Bengal',
    rtos: ['WB01', 'WB02', 'WB03', 'WB04', 'WB05', 'WB06', 'WB07', 'WB08'],
  },
  chennai: {
    slug: 'chennai',
    name: 'Chennai',
    state: 'Tamil Nadu',
    rtos: ['TN01', 'TN02', 'TN03', 'TN04', 'TN05', 'TN06', 'TN07', 'TN09', 'TN10', 'TN11', 'TN14'],
  },
  coimbatore: {
    slug: 'coimbatore',
    name: 'Coimbatore',
    state: 'Tamil Nadu',
    rtos: ['TN37', 'TN38', 'TN66', 'TN99'],
  },
  chandigarh: {
    slug: 'chandigarh',
    name: 'Chandigarh',
    state: 'Chandigarh',
    rtos: ['CH01', 'CH02', 'CH03', 'CH04'],
  },
  bhubaneswar: {
    slug: 'bhubaneswar',
    name: 'Bhubaneswar',
    state: 'Odisha',
    rtos: ['OD02'],
  },
  visakhapatnam: {
    slug: 'visakhapatnam',
    name: 'Visakhapatnam',
    state: 'Andhra Pradesh',
    rtos: ['AP39', 'AP31'],
  },
  vijayawada: {
    slug: 'vijayawada',
    name: 'Vijayawada',
    state: 'Andhra Pradesh',
    rtos: ['AP39', 'AP16'],
  },
  patna: {
    slug: 'patna',
    name: 'Patna',
    state: 'Bihar',
    rtos: ['BR01'],
  },
  ranchi: {
    slug: 'ranchi',
    name: 'Ranchi',
    state: 'Jharkhand',
    rtos: ['JH01'],
  },
  lucknow: {
    slug: 'lucknow',
    name: 'Lucknow',
    state: 'Uttar Pradesh',
    rtos: ['UP32'],
  },
  kanpur: {
    slug: 'kanpur',
    name: 'Kanpur',
    state: 'Uttar Pradesh',
    rtos: ['UP78'],
  },
  kochi: {
    slug: 'kochi',
    name: 'Kochi',
    state: 'Kerala',
    rtos: ['KL07', 'KL39'],
  },
  goa: {
    slug: 'goa',
    name: 'Goa',
    state: 'Goa',
    rtos: ['GA01', 'GA03', 'GA05', 'GA07', 'GA08'],
  },
};

export function toCitySlug(raw: string): string {
  return raw.trim().toLowerCase().replace(/\s+/g, '-');
}

export function formatCityName(slugOrName: string): string {
  const cleaned = decodeURIComponent(slugOrName).replace(/-/g, ' ').trim();
  const key = toCitySlug(cleaned);
  if (MAJOR_CITY_META[key]) return MAJOR_CITY_META[key].name;
  return cleaned
    .split(/\s+/)
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase())
    .join(' ');
}
