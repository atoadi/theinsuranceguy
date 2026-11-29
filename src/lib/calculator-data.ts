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
  source: "google_sheets" | "fallback";
}

const V_XEV = "PACK THREE ABOVE 79KWH 11.2 KW CHARGER 6 STR";
const V_7XO = "AX7 DIESEL 2.2L TURBO AT 7 STR";
const V_SEL = "GTX A SMARTSTREAM G1.5 TGDI 7DCT";

const FALLBACK_QUOTES: QuoteRow[] = [
  { insurer: "TATA AIG", make: "MAHINDRA & MAHINDRA", model: "XEV 9S", variant: V_XEV, city: "Ahmedabad", base_1_3: 67403, top_1_3: 99509, base_3_3: 102309, top_3_3: 183984, top_1_3_no_ded: null, top_3_3_no_ded: null, notes: "CIBIL in Special_Cases; 1+3 Top had 8 add-ons" },
  { insurer: "TATA AIG", make: "MAHINDRA & MAHINDRA", model: "XEV 9S", variant: V_XEV, city: "Bangalore", base_1_3: 50846, top_1_3: 83878, base_3_3: 55992, top_3_3: 137666, top_1_3_no_ded: null, top_3_3_no_ded: null, notes: "" },
  { insurer: "TATA AIG", make: "MAHINDRA & MAHINDRA", model: "XEV 9S", variant: V_XEV, city: "Chennai", base_1_3: 50846, top_1_3: 82952, base_3_3: 55992, top_3_3: 137666, top_1_3_no_ded: null, top_3_3_no_ded: null, notes: "1+3 Top had 8 add-ons" },
  { insurer: "TATA AIG", make: "MAHINDRA & MAHINDRA", model: "XEV 9S", variant: V_XEV, city: "Delhi NCR", base_1_3: 50846, top_1_3: 83878, base_3_3: 55992, top_3_3: 137666, top_1_3_no_ded: null, top_3_3_no_ded: null, notes: "Covers Delhi + Gurgaon (HR-26/HR-55) + NCR" },
  { insurer: "TATA AIG", make: "MAHINDRA & MAHINDRA", model: "XEV 9S", variant: V_XEV, city: "Hyderabad", base_1_3: 50846, top_1_3: 83878, base_3_3: 55992, top_3_3: 137666, top_1_3_no_ded: null, top_3_3_no_ded: null, notes: "" },
  { insurer: "TATA AIG", make: "MAHINDRA & MAHINDRA", model: "XEV 9S", variant: V_XEV, city: "Kolkata", base_1_3: 50846, top_1_3: 83878, base_3_3: 55992, top_3_3: 137666, top_1_3_no_ded: null, top_3_3_no_ded: null, notes: "" },
  { insurer: "TATA AIG", make: "MAHINDRA & MAHINDRA", model: "XEV 9S", variant: V_XEV, city: "Mumbai", base_1_3: 50846, top_1_3: 83878, base_3_3: 55992, top_3_3: 137666, top_1_3_no_ded: null, top_3_3_no_ded: null, notes: "" },
  { insurer: "TATA AIG", make: "MAHINDRA & MAHINDRA", model: "XEV 9S", variant: V_XEV, city: "Pune", base_1_3: 50846, top_1_3: 83878, base_3_3: 55992, top_3_3: 137666, top_1_3_no_ded: null, top_3_3_no_ded: null, notes: "" },
  { insurer: "TATA AIG", make: "MAHINDRA & MAHINDRA", model: "XEV 9S", variant: V_XEV, city: "Thiruvananthapuram", base_1_3: 50224, top_1_3: 83256, base_3_3: 55517, top_3_3: 135183, top_1_3_no_ded: null, top_3_3_no_ded: null, notes: "3+3 Top had 8 add-ons" },
  { insurer: "TATA AIG", make: "MAHINDRA & MAHINDRA", model: "XUV 7XO", variant: V_7XO, city: "Ahmedabad", base_1_3: 93228, top_1_3: 103093, base_3_3: 90755, top_3_3: 107856, top_1_3_no_ded: null, top_3_3_no_ded: null, notes: "" },
  { insurer: "TATA AIG", make: "MAHINDRA & MAHINDRA", model: "XUV 7XO", variant: V_7XO, city: "Bangalore", base_1_3: 74372, top_1_3: null, base_3_3: 108840, top_3_3: 125941, top_1_3_no_ded: 84238, top_3_3_no_ded: null, notes: "" },
  { insurer: "TATA AIG", make: "MAHINDRA & MAHINDRA", model: "XUV 7XO", variant: V_7XO, city: "Chennai", base_1_3: 74372, top_1_3: null, base_3_3: 90755, top_3_3: 107857, top_1_3_no_ded: 84238, top_3_3_no_ded: null, notes: "" },
  { insurer: "TATA AIG", make: "MAHINDRA & MAHINDRA", model: "XUV 7XO", variant: V_7XO, city: "Delhi NCR", base_1_3: 74372, top_1_3: null, base_3_3: 90755, top_3_3: 107857, top_1_3_no_ded: 84238, top_3_3_no_ded: null, notes: "" },
  { insurer: "TATA AIG", make: "MAHINDRA & MAHINDRA", model: "XUV 7XO", variant: V_7XO, city: "Hyderabad", base_1_3: 74372, top_1_3: null, base_3_3: 90755, top_3_3: 107857, top_1_3_no_ded: 84238, top_3_3_no_ded: null, notes: "" },
  { insurer: "TATA AIG", make: "MAHINDRA & MAHINDRA", model: "XUV 7XO", variant: V_7XO, city: "Kolkata", base_1_3: 74372, top_1_3: null, base_3_3: 90755, top_3_3: 107857, top_1_3_no_ded: 84238, top_3_3_no_ded: null, notes: "" },
  { insurer: "TATA AIG", make: "MAHINDRA & MAHINDRA", model: "XUV 7XO", variant: V_7XO, city: "Mumbai", base_1_3: 72398, top_1_3: null, base_3_3: 90755, top_3_3: null, top_1_3_no_ded: 84238, top_3_3_no_ded: 107857, notes: "Mumbai: No Eng Ded overall" },
  { insurer: "TATA AIG", make: "MAHINDRA & MAHINDRA", model: "XUV 7XO", variant: V_7XO, city: "Pune", base_1_3: 72398, top_1_3: null, base_3_3: 90755, top_3_3: null, top_1_3_no_ded: 84238, top_3_3_no_ded: 107857, notes: "Pune: No Eng Ded overall" },
  { insurer: "TATA AIG", make: "MAHINDRA & MAHINDRA", model: "XUV 7XO", variant: V_7XO, city: "Thiruvananthapuram", base_1_3: 73627, top_1_3: null, base_3_3: 90267, top_3_3: 107368, top_1_3_no_ded: 83493, top_3_3_no_ded: null, notes: "" },
  { insurer: "TATA AIG", make: "KIA", model: "SELTOS", variant: V_SEL, city: "Ahmedabad", base_1_3: null, top_1_3: 47421, base_3_3: null, top_3_3: 82959, top_1_3_no_ded: 47635, top_3_3_no_ded: 83476, notes: "1+3 = 99 Zero-Dep claims; 3+3 = 6 claims" },
];

const FALLBACK_SPECIAL_CASES: SpecialCaseRow[] = [
  { insurer: "TATA AIG", make: "MAHINDRA & MAHINDRA", model: "XEV 9S", variant: V_XEV, city: "Ahmedabad", case_type: "No CIBIL", idv_inr: 2719200, base_1_3: 67403, top_1_3: 100434, base_3_3: 122159, top_3_3: 203834, notes: "Default IDV without CIBIL" },
  { insurer: "TATA AIG", make: "MAHINDRA & MAHINDRA", model: "XEV 9S", variant: V_XEV, city: "Ahmedabad", case_type: "Min IDV (No CIBIL)", idv_inr: 2447280, base_1_3: null, top_1_3: 92436, base_3_3: null, top_3_3: 184605, notes: "" },
  { insurer: "TATA AIG", make: "MAHINDRA & MAHINDRA", model: "XEV 9S", variant: V_XEV, city: "Ahmedabad", case_type: "Max IDV (No CIBIL)", idv_inr: 3399000, base_1_3: null, top_1_3: 117188, base_3_3: null, top_3_3: 244877, notes: "" },
  { insurer: "TATA AIG", make: "MAHINDRA & MAHINDRA", model: "XUV 7XO", variant: V_7XO, city: "Ahmedabad", case_type: "Min IDV", idv_inr: 1672229, base_1_3: null, top_1_3: 96113, base_3_3: null, top_3_3: 100627, notes: "" },
  { insurer: "TATA AIG", make: "MAHINDRA & MAHINDRA", model: "XUV 7XO", variant: V_7XO, city: "Ahmedabad", case_type: "Max IDV", idv_inr: 2322540, base_1_3: null, top_1_3: 121549, base_3_3: null, top_3_3: 126932, notes: "" },
  { insurer: "TATA AIG", make: "KIA", model: "SELTOS", variant: V_SEL, city: "Ahmedabad", case_type: "Min IDV (No Ded)", idv_inr: 1638620, base_1_3: null, top_1_3: 44553, base_3_3: null, top_3_3: 77050, notes: "" },
  { insurer: "TATA AIG", make: "KIA", model: "SELTOS", variant: V_SEL, city: "Ahmedabad", case_type: "Max IDV (No Ded)", idv_inr: 2275862, base_1_3: null, top_1_3: 56343, base_3_3: null, top_3_3: 100545, notes: "" },
];

const FALLBACK_VEHICLES: VehicleRow[] = [
  { make: "MAHINDRA & MAHINDRA", model: "XEV 9S", variant: V_XEV, ex_showroom: 3090000, min_idv: 2447280, default_idv: 2719200, max_idv: 3399000, ew_12m: null, ew_24m: null, ew_36m: null, claims_1_3: "Standard", claims_3_3: "Standard", specs: "BATTERY | 210CC | 6 Seater | SUV" },
  { make: "MAHINDRA & MAHINDRA", model: "XUV 7XO", variant: V_7XO, ex_showroom: 2111400, min_idv: 1672229, default_idv: 1858032, max_idv: 2322540, ew_12m: null, ew_24m: null, ew_36m: 33006, claims_1_3: "Standard", claims_3_3: "Standard", specs: "DIESEL | 2184CC | 7 Seater | MPV SUV" },
  { make: "KIA", model: "SELTOS", variant: V_SEL, ex_showroom: null, min_idv: 1638620, default_idv: 1820689, max_idv: 2275862, ew_12m: null, ew_24m: null, ew_36m: null, claims_1_3: "99 Zero-Dep Claims", claims_3_3: "6 Zero-Dep Claims", specs: "PETROL | 1482CC | 5 Seater | SUV" },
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
  { city_cluster: "Thiruvananthapuram", covered_rto_codes: "KL-01 (and Kerala cluster)" },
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
      source: "fallback",
    };
  }

  const quotes: QuoteRow[] = quotesCsv
    .slice(1)
    .filter((r) => r[0] && r[2] && r[4])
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

  const vehicles: VehicleRow[] = vehiclesCsv
    .slice(1)
    .filter((r) => r[0] && r[1])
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
        .filter((r) => r[0] && r[2] && r[4])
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
    vehicles: vehicles.length ? vehicles : FALLBACK_VEHICLES,
    rtoClusters: rtoClusters.length ? rtoClusters : FALLBACK_RTO_CLUSTERS,
    source: "google_sheets",
  };
}
