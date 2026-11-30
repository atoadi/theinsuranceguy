export interface QuoteRow {
  insurer: string;
  make: string;
  model: string;
  variant: string;
  city: string;
  base_1_3: number | null;
  top_1_3: number | null;
  base_3_3: number | null;
  top_3_3: number | null;
  top_1_3_no_ded: number | null;
  top_3_3_no_ded: number | null;
  notes: string;
}

export interface SpecialCaseRow {
  insurer: string;
  make: string;
  model: string;
  variant: string;
  city: string;
  case_type: string;
  idv_inr: number | null;
  base_1_3: number | null;
  top_1_3: number | null;
  base_3_3: number | null;
  top_3_3: number | null;
  notes: string;
}

export interface VehicleRow {
  make: string;
  model: string;
  variant: string;
  ex_showroom: number | null;
  min_idv: number | null;
  default_idv: number | null;
  max_idv: number | null;
  ew_12m: number | null;
  ew_24m: number | null;
  ew_36m: number | null;
  claims_1_3: string;
  claims_3_3: string;
  specs: string;
}

export interface RtoClusterRow {
  city_cluster: string;
  covered_rto_codes: string;
}

export interface CalculatorData {
  quotes: QuoteRow[];
  specialCases: SpecialCaseRow[];
  vehicles: VehicleRow[];
  rtoClusters: RtoClusterRow[];
}

export const ANCHOR_VARIANTS: Record<string, string> = {
  "XEV 9S": "PACK THREE ABOVE 79KWH 11.2 KW CHARGER 6 STR",
  "XUV 7XO": "AX7 DIESEL 2.2L TURBO AT 7 STR",
};

// Verified IDV slopes (₹ change per ₹1 IDV, incl. 18% GST) by Model, Cluster, Tenure & Plan
export const IDV_SLOPES: Record<
  string,
  Record<string, { base_1_3: number; top_1_3: number; base_3_3: number; top_3_3: number }>
> = {
  "XEV 9S": {
    Ahmedabad: { base_1_3: 0.0169, top_1_3: 0.026008, base_3_3: 0.0412, top_3_3: 0.06333 },
    DEFAULT: { base_1_3: 0.0129, top_1_3: 0.0199184, base_3_3: 0.0253, top_3_3: 0.0389972 },
  },
  "XUV 7XO": {
    Ahmedabad: { base_1_3: 0.0317892, top_1_3: 0.0375712, base_3_3: 0.0297038, top_3_3: 0.0389078 },
    Bangalore: { base_1_3: 0.0221132, top_1_3: 0.0274232, base_3_3: 0.039437, top_3_3: 0.048641 },
    DEFAULT: { base_1_3: 0.0221132, top_1_3: 0.0274232, base_3_3: 0.0297038, top_3_3: 0.0389078 },
  },
};

const V_XEV_ANCHOR = ANCHOR_VARIANTS["XEV 9S"];
const V_7XO_ANCHOR = ANCHOR_VARIANTS["XUV 7XO"];

function makeVehicle(
  model: string,
  variant: string,
  exShowroom: number,
  specs: string
): VehicleRow {
  return {
    make: "MAHINDRA & MAHINDRA",
    model,
    variant,
    ex_showroom: exShowroom,
    min_idv: Math.round(exShowroom * 0.792),
    default_idv: Math.round(exShowroom * 0.88),
    max_idv: Math.round(exShowroom * 1.1),
    ew_12m: null,
    ew_24m: null,
    ew_36m: model === "XUV 7XO" ? 33006 : null,
    claims_1_3: "Standard",
    claims_3_3: "Standard",
    specs,
  };
}

const FALLBACK_VEHICLES: VehicleRow[] = [
  // XEV 9S All Variants
  makeVehicle("XEV 9S", "PACK ONE ABOVE 59KWH 7 STR", 1995000, "BATTERY | 59 kWh | 7 Seater | SUV"),
  makeVehicle("XEV 9S", "PACK ONE ABOVE 79KWH 7 STR", 2195000, "BATTERY | 79 kWh | 7 Seater | SUV"),
  {
    make: "MAHINDRA & MAHINDRA",
    model: "XEV 9S",
    variant: "PACK TWO ABOVE 70KWH NCH 7 STR",
    ex_showroom: null,
    min_idv: 2004215,
    default_idv: 2379750,
    max_idv: 2783633,
    ew_12m: null,
    ew_24m: null,
    ew_36m: null,
    claims_1_3: "Standard",
    claims_3_3: "Standard",
    specs: "BATTERY | 70 kWh (No Charger) | 7 Seater | SUV",
  },
  makeVehicle("XEV 9S", "PACK TWO ABOVE 79KWH 7 STR", 2545000, "BATTERY | 79 kWh | 7 Seater | SUV"),
  makeVehicle("XEV 9S", "PACK THREE 79KWH 7 STR", 2735000, "BATTERY | 79 kWh | 7 Seater | SUV"),
  makeVehicle("XEV 9S", "PACK THREE ABOVE 79KWH 7 STR", 2945000, "BATTERY | 79 kWh | 7 Seater | SUV"),
  makeVehicle("XEV 9S", V_XEV_ANCHOR, 3090000, "BATTERY | 79 kWh (11.2 kW Charger) | 6 Seater | SUV"),

  // XUV 7XO All Variants
  makeVehicle("XUV 7XO", "AX PETROL MT 7 STR", 1366000, "PETROL | 1997CC | 7 Seater | SUV"),
  makeVehicle("XUV 7XO", "AX DIESEL MT 7 STR", 1496000, "DIESEL | 2184CC | 7 Seater | SUV"),
  makeVehicle("XUV 7XO", "AX3 PETROL MT 7 STR", 1602000, "PETROL | 1997CC | 7 Seater | SUV"),
  makeVehicle("XUV 7XO", "AX3 DIESEL MT 7 STR", 1649000, "DIESEL | 2184CC | 7 Seater | SUV"),
  makeVehicle("XUV 7XO", "AX5 PETROL MT 7 STR", 1752000, "PETROL | 1997CC | 7 Seater | SUV"),
  makeVehicle("XUV 7XO", "AX5 DIESEL MT 7 STR", 1799000, "DIESEL | 2184CC | 7 Seater | SUV"),
  makeVehicle("XUV 7XO", "AX7 PETROL MT 7 STR", 1848000, "PETROL | 1997CC | 7 Seater | SUV"),
  makeVehicle("XUV 7XO", "AX7 DIESEL MT 7 STR", 1895000, "DIESEL | 2184CC | 7 Seater | SUV"),
  makeVehicle("XUV 7XO", "AX7 PETROL AT 7 STR", 1993000, "PETROL | 1997CC | 7 Seater | SUV"),
  makeVehicle("XUV 7XO", V_7XO_ANCHOR, 2111400, "DIESEL | 2184CC | 7 Seater | SUV"),
  makeVehicle("XUV 7XO", "AX7T DIESEL MT 7 STR", 2099000, "DIESEL | 2184CC | 7 Seater | SUV"),
  makeVehicle("XUV 7XO", "AX7T DIESEL MT 6 STR", 2139000, "DIESEL | 2184CC | 6 Seater | SUV"),
  makeVehicle("XUV 7XO", "AX7T PETROL AT 7 STR", 2197000, "PETROL | 1997CC | 7 Seater | SUV"),
  makeVehicle("XUV 7XO", "AX7T PETROL AT 6 STR", 2216000, "PETROL | 1997CC | 6 Seater | SUV"),
  makeVehicle("XUV 7XO", "AX7T DIESEL AT 7 STR", 2244000, "DIESEL | 2184CC | 7 Seater | SUV"),
  makeVehicle("XUV 7XO", "AX7T DIESEL AT 6 STR", 2344000, "DIESEL | 2184CC | 6 Seater | SUV"),
  makeVehicle("XUV 7XO", "AX7L DIESEL MT 7 STR", 2247000, "DIESEL | 2184CC | 7 Seater | SUV"),
  makeVehicle("XUV 7XO", "AX7L PETROL AT 7 STR", 2345000, "PETROL | 1997CC | 7 Seater | SUV"),
  makeVehicle("XUV 7XO", "AX7L PETROL AT 6 STR", 2364000, "PETROL | 1997CC | 6 Seater | SUV"),
  makeVehicle("XUV 7XO", "AX7L DIESEL AT 6 STR", 2411000, "DIESEL | 2184CC | 6 Seater | SUV"),
  makeVehicle("XUV 7XO", "AX7L DIESEL AT 7 STR", 2492000, "DIESEL | 2184CC | 7 Seater | SUV"),
];

const FALLBACK_QUOTES: QuoteRow[] = [
  { insurer: "TATA AIG", make: "MAHINDRA & MAHINDRA", model: "XEV 9S", variant: V_XEV_ANCHOR, city: "Ahmedabad", base_1_3: 67403, top_1_3: 100434, base_3_3: 122159, top_3_3: 203834, top_1_3_no_ded: null, top_3_3_no_ded: null, notes: "Defaulted to Without-CIBIL safe quote" },
  { insurer: "TATA AIG", make: "MAHINDRA & MAHINDRA", model: "XEV 9S", variant: V_XEV_ANCHOR, city: "Bangalore", base_1_3: 50846, top_1_3: 83878, base_3_3: 55992, top_3_3: 137666, top_1_3_no_ded: null, top_3_3_no_ded: null, notes: "" },
  { insurer: "TATA AIG", make: "MAHINDRA & MAHINDRA", model: "XEV 9S", variant: V_XEV_ANCHOR, city: "Chennai", base_1_3: 50846, top_1_3: 82952, base_3_3: 55992, top_3_3: 137666, top_1_3_no_ded: null, top_3_3_no_ded: null, notes: "" },
  { insurer: "TATA AIG", make: "MAHINDRA & MAHINDRA", model: "XEV 9S", variant: V_XEV_ANCHOR, city: "Delhi NCR", base_1_3: 50846, top_1_3: 83878, base_3_3: 55992, top_3_3: 137666, top_1_3_no_ded: null, top_3_3_no_ded: null, notes: "" },
  { insurer: "TATA AIG", make: "MAHINDRA & MAHINDRA", model: "XEV 9S", variant: V_XEV_ANCHOR, city: "Hyderabad", base_1_3: 50846, top_1_3: 83878, base_3_3: 55992, top_3_3: 137666, top_1_3_no_ded: null, top_3_3_no_ded: null, notes: "" },
  { insurer: "TATA AIG", make: "MAHINDRA & MAHINDRA", model: "XEV 9S", variant: V_XEV_ANCHOR, city: "Kolkata", base_1_3: 50846, top_1_3: 83878, base_3_3: 55992, top_3_3: 137666, top_1_3_no_ded: null, top_3_3_no_ded: null, notes: "" },
  { insurer: "TATA AIG", make: "MAHINDRA & MAHINDRA", model: "XEV 9S", variant: V_XEV_ANCHOR, city: "Mumbai", base_1_3: 50846, top_1_3: 83878, base_3_3: 55992, top_3_3: 137666, top_1_3_no_ded: null, top_3_3_no_ded: null, notes: "" },
  { insurer: "TATA AIG", make: "MAHINDRA & MAHINDRA", model: "XEV 9S", variant: V_XEV_ANCHOR, city: "Pune", base_1_3: 50846, top_1_3: 83878, base_3_3: 55992, top_3_3: 137666, top_1_3_no_ded: null, top_3_3_no_ded: null, notes: "" },
  { insurer: "TATA AIG", make: "MAHINDRA & MAHINDRA", model: "XEV 9S", variant: V_XEV_ANCHOR, city: "Thiruvananthapuram", base_1_3: 50224, top_1_3: 83256, base_3_3: 55517, top_3_3: 135183, top_1_3_no_ded: null, top_3_3_no_ded: null, notes: "" },
  { insurer: "TATA AIG", make: "MAHINDRA & MAHINDRA", model: "XUV 7XO", variant: V_7XO_ANCHOR, city: "Ahmedabad", base_1_3: 93228, top_1_3: 103093, base_3_3: 90755, top_3_3: 107856, top_1_3_no_ded: null, top_3_3_no_ded: null, notes: "" },
  { insurer: "TATA AIG", make: "MAHINDRA & MAHINDRA", model: "XUV 7XO", variant: V_7XO_ANCHOR, city: "Bangalore", base_1_3: 74372, top_1_3: null, base_3_3: 108840, top_3_3: 125941, top_1_3_no_ded: 84238, top_3_3_no_ded: null, notes: "" },
  { insurer: "TATA AIG", make: "MAHINDRA & MAHINDRA", model: "XUV 7XO", variant: V_7XO_ANCHOR, city: "Chennai", base_1_3: 74372, top_1_3: null, base_3_3: 90755, top_3_3: 107857, top_1_3_no_ded: 84238, top_3_3_no_ded: null, notes: "" },
  { insurer: "TATA AIG", make: "MAHINDRA & MAHINDRA", model: "XUV 7XO", variant: V_7XO_ANCHOR, city: "Delhi NCR", base_1_3: 74372, top_1_3: null, base_3_3: 90755, top_3_3: 107857, top_1_3_no_ded: 84238, top_3_3_no_ded: null, notes: "" },
  { insurer: "TATA AIG", make: "MAHINDRA & MAHINDRA", model: "XUV 7XO", variant: V_7XO_ANCHOR, city: "Hyderabad", base_1_3: 74372, top_1_3: null, base_3_3: 90755, top_3_3: 107857, top_1_3_no_ded: 84238, top_3_3_no_ded: null, notes: "" },
  { insurer: "TATA AIG", make: "MAHINDRA & MAHINDRA", model: "XUV 7XO", variant: V_7XO_ANCHOR, city: "Kolkata", base_1_3: 74372, top_1_3: null, base_3_3: 90755, top_3_3: 107857, top_1_3_no_ded: 84238, top_3_3_no_ded: null, notes: "" },
  { insurer: "TATA AIG", make: "MAHINDRA & MAHINDRA", model: "XUV 7XO", variant: V_7XO_ANCHOR, city: "Mumbai", base_1_3: 72398, top_1_3: null, base_3_3: 90755, top_3_3: null, top_1_3_no_ded: 84238, top_3_3_no_ded: 107857, notes: "" },
  { insurer: "TATA AIG", make: "MAHINDRA & MAHINDRA", model: "XUV 7XO", variant: V_7XO_ANCHOR, city: "Pune", base_1_3: 72398, top_1_3: null, base_3_3: 90755, top_3_3: null, top_1_3_no_ded: 84238, top_3_3_no_ded: 107857, notes: "" },
  { insurer: "TATA AIG", make: "MAHINDRA & MAHINDRA", model: "XUV 7XO", variant: V_7XO_ANCHOR, city: "Thiruvananthapuram", base_1_3: 73627, top_1_3: null, base_3_3: 90267, top_3_3: 107368, top_1_3_no_ded: 83493, top_3_3_no_ded: null, notes: "" },
];

const FALLBACK_SPECIAL_CASES: SpecialCaseRow[] = [
  { insurer: "TATA AIG", make: "MAHINDRA & MAHINDRA", model: "XEV 9S", variant: V_XEV_ANCHOR, city: "Ahmedabad", case_type: "Min IDV (No CIBIL)", idv_inr: 2447280, base_1_3: null, top_1_3: 92436, base_3_3: null, top_3_3: 184605, notes: "" },
  { insurer: "TATA AIG", make: "MAHINDRA & MAHINDRA", model: "XEV 9S", variant: V_XEV_ANCHOR, city: "Ahmedabad", case_type: "Max IDV (No CIBIL)", idv_inr: 3399000, base_1_3: null, top_1_3: 117188, base_3_3: null, top_3_3: 244877, notes: "" },
  { insurer: "TATA AIG", make: "MAHINDRA & MAHINDRA", model: "XUV 7XO", variant: V_7XO_ANCHOR, city: "Ahmedabad", case_type: "Min IDV", idv_inr: 1672229, base_1_3: null, top_1_3: 96113, base_3_3: null, top_3_3: 100627, notes: "" },
  { insurer: "TATA AIG", make: "MAHINDRA & MAHINDRA", model: "XUV 7XO", variant: V_7XO_ANCHOR, city: "Ahmedabad", case_type: "Max IDV", idv_inr: 2322540, base_1_3: null, top_1_3: 121549, base_3_3: null, top_3_3: 126932, notes: "" },
];

const FALLBACK_RTO_CLUSTERS: RtoClusterRow[] = [
  { city_cluster: "Ahmedabad", covered_rto_codes: "GJ-01, GJ-27, GJ-38" },
  { city_cluster: "Bangalore", covered_rto_codes: "KA-01 to KA-05, KA-41, KA-43, KA-50 to KA-59" },
  { city_cluster: "Chennai", covered_rto_codes: "TN-01 to TN-14, TN-18, TN-19, TN-22" },
  { city_cluster: "Delhi NCR", covered_rto_codes: "DL-01 to DL-14, HR-26 (Gurgaon), HR-55, NCR codes" },
  { city_cluster: "Hyderabad", covered_rto_codes: "AP-09 to AP-13, TG-07, TG-08, TS-07 to TS-15" },
  { city_cluster: "Kolkata", covered_rto_codes: "WB-01 to WB-10, WB-19, WB-20" },
  { city_cluster: "Mumbai", covered_rto_codes: "MH-01 to MH-05, MH-43, MH-46, MH-47, MH-48" },
  { city_cluster: "Pune", covered_rto_codes: "MH-12, MH-14, MH-42, MH-53, MH-54" },
  { city_cluster: "Thiruvananthapuram", covered_rto_codes: "KL-01" },
];

function parseCsvLine(line: string): string[] {
  const result: string[] = [];
  let current = "";
  let inQuotes = false;
  for (let i = 0; i < line.length; i++) {
    const ch = line[i];
    if (ch === '"') {
      if (inQuotes && line[i + 1] === '"') {
        current += '"';
        i++;
      } else {
        inQuotes = !inQuotes;
      }
    } else if (ch === "," && !inQuotes) {
      result.push(current.trim());
      current = "";
    } else {
      current += ch;
    }
  }
  result.push(current.trim());
  return result;
}

function parseCsv(text: string): string[][] {
  return text
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter(Boolean)
    .map(parseCsvLine);
}

function toNum(val: string | undefined): number | null {
  if (!val) return null;
  const cleaned = val.replace(/[₹,\s]/g, "");
  if (!cleaned) return null;
  const n = Number(cleaned);
  return Number.isFinite(n) && n > 0 ? n : null;
}

async function fetchCsv(url: string | undefined): Promise<string[][] | null> {
  if (!url) return null;
  try {
    const res = await fetch(url, { next: { revalidate: 3600 } });
    if (!res.ok) return null;
    const text = await res.text();
    const rows = parseCsv(text);
    return rows.length > 1 ? rows : null;
  } catch {
    return null;
  }
}

export async function getCalculatorData(): Promise<CalculatorData> {
  const [quotesCsv, vehiclesCsv, clustersCsv, specialCsv] = await Promise.all([
    fetchCsv(process.env.GOOGLE_SHEET_QUOTES_CSV),
    fetchCsv(process.env.GOOGLE_SHEET_VEHICLES_CSV),
    fetchCsv(process.env.GOOGLE_SHEET_CLUSTERS_CSV),
    fetchCsv(process.env.GOOGLE_SHEET_SPECIAL_CSV),
  ]);

  if (!quotesCsv || !vehiclesCsv || !clustersCsv) {
    return {
      quotes: FALLBACK_QUOTES,
      specialCases: FALLBACK_SPECIAL_CASES,
      vehicles: FALLBACK_VEHICLES,
      rtoClusters: FALLBACK_RTO_CLUSTERS,
    };
  }

  // Only include XEV 9S & XUV 7XO for now (Seltos held back until all RTOs are ready)
  const allowedModels = new Set(["XEV 9S", "XUV 7XO"]);

  const quotes: QuoteRow[] = quotesCsv
    .slice(1)
    .filter((r) => r[0] && allowedModels.has(r[2]) && r[4])
    .map((r) => ({
      insurer: r[0],
      make: r[1],
      model: r[2],
      variant: r[3],
      city: r[4],
      base_1_3: toNum(r[5]),
      top_1_3: toNum(r[6]),
      base_3_3: toNum(r[7]),
      top_3_3: toNum(r[8]),
      top_1_3_no_ded: toNum(r[9]),
      top_3_3_no_ded: toNum(r[10]),
      notes: r[11] || "",
    }));

  // Merge sheet vehicles with all official variants fallback so all 9S & 7XO variants are always available
  const sheetVehicles: VehicleRow[] = vehiclesCsv
    .slice(1)
    .filter((r) => r[0] && allowedModels.has(r[1]))
    .map((r) => ({
      make: r[0],
      model: r[1],
      variant: r[2],
      ex_showroom: toNum(r[3]),
      min_idv: toNum(r[4]),
      default_idv: toNum(r[5]),
      max_idv: toNum(r[6]),
      ew_12m: toNum(r[7]),
      ew_24m: toNum(r[8]),
      ew_36m: toNum(r[9]),
      claims_1_3: r[10] || "Standard",
      claims_3_3: r[11] || "Standard",
      specs: r[12] || "",
    }));

  const mergedVehicles = [...sheetVehicles];
  for (const fv of FALLBACK_VEHICLES) {
    if (!mergedVehicles.some((sv) => sv.model === fv.model && sv.variant === fv.variant)) {
      mergedVehicles.push(fv);
    }
  }

  const rtoClusters: RtoClusterRow[] = clustersCsv
    .slice(1)
    .filter((r) => r[0])
    .map((r) => ({
      city_cluster: r[0],
      covered_rto_codes: r[1] || "",
    }));

  const specialCases: SpecialCaseRow[] = specialCsv
    ? specialCsv
        .slice(1)
        .filter((r) => r[0] && allowedModels.has(r[2]) && r[4])
        .map((r) => ({
          insurer: r[0],
          make: r[1],
          model: r[2],
          variant: r[3],
          city: r[4],
          case_type: r[5] || "",
          idv_inr: toNum(r[6]),
          base_1_3: toNum(r[7]),
          top_1_3: toNum(r[8]),
          base_3_3: toNum(r[9]),
          top_3_3: toNum(r[10]),
          notes: r[11] || "",
        }))
    : FALLBACK_SPECIAL_CASES;

  return {
    quotes: quotes.length ? quotes : FALLBACK_QUOTES,
    specialCases,
    vehicles: mergedVehicles,
    rtoClusters: rtoClusters.length ? rtoClusters : FALLBACK_RTO_CLUSTERS,
  };
}
