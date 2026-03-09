/**
 * Expense Analytics Dashboard — Data Layer
 * Design: Strategic Forecasting Atlas
 * Source: SF Main Expense Data (Google Sheets), 14,309 records, 2018–2030
 * All amounts in USD
 */

// ─── TYPES ────────────────────────────────────────────────────────────────────

export interface YearSummary {
  year: number;
  actual: number;
  plan: number;
  forecast: number;
  total: number;
  funding: number;
  records: number;
}

export interface PillarData {
  pillar: string;
  years: Record<string, number>;
  total: number;
}

export interface TeamData {
  team: string;
  total: number;
  pillar: string;
}

export interface MonthlyData {
  month: string;
  monthNum: number;
  actual: number;
  plan: number;
  forecast: number;
}

export interface PipelineData {
  status: string;
  amount: number;
  year: number;
}

export interface ForecastYear {
  year: number;
  committed: number;
  pendingContract: number;
  pendingAmendment: number;
  forecast: number;
  closed: number;
  total: number;
}

// ─── HISTORICAL ANNUAL SUMMARY (2018–2030) ────────────────────────────────────

export const annualSummary: YearSummary[] = [
  { year: 2018, actual: 0, plan: 510000, forecast: 0, total: 510000, funding: 1020000, records: 2 },
  { year: 2019, actual: 0, plan: 3678125, forecast: 0, total: 3678125, funding: 38856250, records: 12 },
  { year: 2020, actual: 1285000, plan: 11679875, forecast: 0, total: 12964875, funding: 138997750, records: 37 },
  { year: 2021, actual: 19933000, plan: 8214000, forecast: 0, total: 28147000, funding: 217967416, records: 63 },
  { year: 2022, actual: 42575633, plan: 11244000, forecast: 0, total: 53819633, funding: 988120647, records: 216 },
  { year: 2023, actual: 140484588, plan: 39576458, forecast: 0, total: 180061046, funding: 2765553760, records: 755 },
  { year: 2024, actual: 406802450, plan: 63544102, forecast: 0, total: 470346552, funding: 5853715302, records: 4272 },
  { year: 2025, actual: 653967546, plan: 321579, forecast: 0, total: 654289125, funding: 8214301627, records: 5746 },
  { year: 2026, actual: 109416005, plan: 324262880, forecast: 13128925, total: 446807810, funding: 5959926276, records: 2838 },
  { year: 2027, actual: 28404783, plan: 203994166, forecast: 0, total: 232398949, funding: 2095452117, records: 246 },
  { year: 2028, actual: 5311664, plan: 101053749, forecast: 0, total: 106365413, funding: 624900255, records: 61 },
  { year: 2029, actual: 383329, plan: 9842733, forecast: 0, total: 10226062, funding: 190194500, records: 41 },
  { year: 2030, actual: 33332, plan: 0, forecast: 0, total: 33332, funding: 10400000, records: 4 },
];

// ─── PILLAR DATA BY YEAR ──────────────────────────────────────────────────────

export const pillarColors: Record<string, string> = {
  "Entertainment": "#E85D4A",
  "Games": "#4A90D9",
  "Developer Ecosystem Success": "#7B68EE",
  "1P Studios": "#F5A623",
  "Horizon": "#50C878",
  "Emerging Experiences": "#FF6B9D",
  "BOSS": "#20B2AA",
  "Business Operations and Strategy": "#DDA0DD",
  "Studios": "#87CEEB",
  "Executive": "#D2B48C",
};

export const pillarsByYear: PillarData[] = [
  {
    pillar: "Entertainment",
    total: 897451296,
    years: {
      "2018": 0, "2019": 0, "2020": 0, "2021": 770000,
      "2022": 10130000, "2023": 45282182, "2024": 80169420,
      "2025": 189466771, "2026": 249844313, "2027": 205127529,
      "2028": 99000000, "2029": 8000000, "2030": 0,
    },
  },
  {
    pillar: "Games",
    total: 778526457,
    years: {
      "2018": 510000, "2019": 3678125, "2020": 12764875, "2021": 26974000,
      "2022": 35902000, "2023": 116622974, "2024": 237733544,
      "2025": 257793420, "2026": 69884422, "2027": 15616430,
      "2028": 1500000, "2029": 0, "2030": 0,
    },
  },
  {
    pillar: "Developer Ecosystem Success",
    total: 198989253,
    years: {
      "2018": 0, "2019": 0, "2020": 200000, "2021": 38000,
      "2022": 1165205, "2023": 5904801, "2024": 62587628,
      "2025": 123253991, "2026": 1951, "2027": 6000000,
      "2028": 0, "2029": 0, "2030": 0,
    },
  },
  {
    pillar: "1P Studios",
    total: 105992870,
    years: {
      "2018": 0, "2019": 0, "2020": 0, "2021": 0,
      "2022": 413443, "2023": 1252277, "2024": 59890731,
      "2025": 44090661, "2026": 202504, "2027": 0,
      "2028": 0, "2029": 0, "2030": 0,
    },
  },
  {
    pillar: "Horizon",
    total: 87377059,
    years: {
      "2018": 0, "2019": 0, "2020": 0, "2021": 0,
      "2022": 0, "2023": 120000, "2024": 0,
      "2025": 30000, "2026": 84180472, "2027": 3046587,
      "2028": 0, "2029": 0, "2030": 0,
    },
  },
  {
    pillar: "Emerging Experiences",
    total: 64365296,
    years: {
      "2018": 0, "2019": 0, "2020": 0, "2021": 365000,
      "2022": 6208985, "2023": 10878812, "2024": 22731819,
      "2025": 23980680, "2026": 0, "2027": 0,
      "2028": 0, "2029": 0, "2030": 0,
    },
  },
  {
    pillar: "BOSS",
    total: 35746915,
    years: {
      "2018": 0, "2019": 0, "2020": 0, "2021": 0,
      "2022": 0, "2023": 0, "2024": 0,
      "2025": 0, "2026": 32647266, "2027": 2599649,
      "2028": 500000, "2029": 0, "2030": 0,
    },
  },
  {
    pillar: "Business Operations and Strategy",
    total: 23923745,
    years: {
      "2018": 0, "2019": 0, "2020": 0, "2021": 0,
      "2022": 0, "2023": 0, "2024": 7233410,
      "2025": 15673602, "2026": 766733, "2027": 0,
      "2028": 0, "2029": 0, "2030": 0,
    },
  },
  {
    pillar: "Studios",
    total: 7060738,
    years: {
      "2018": 0, "2019": 0, "2020": 0, "2021": 0,
      "2022": 0, "2023": 0, "2024": 0,
      "2025": 0, "2026": 7039834, "2027": 8754,
      "2028": 0, "2029": 0, "2030": 0,
    },
  },
  {
    pillar: "Executive",
    total: 2240315,
    years: {
      "2018": 0, "2019": 0, "2020": 0, "2021": 0,
      "2022": 0, "2023": 0, "2024": 0,
      "2025": 0, "2026": 2240315, "2027": 0,
      "2028": 0, "2029": 0, "2030": 0,
    },
  },
];

// ─── TOP TEAMS BY RECOGNIZED AMOUNT ──────────────────────────────────────────

export const topTeams: TeamData[] = [
  { team: "2D Completeness", total: 384408394, pillar: "Games" },
  { team: "2P Publishing", total: 244945633, pillar: "Games" },
  { team: "2P Horizon", total: 218150156, pillar: "Horizon" },
  { team: "3P Publishing", total: 216014949, pillar: "Games" },
  { team: "Studios & Streamers", total: 118723930, pillar: "Entertainment" },
  { team: "Differentiated Experiences", total: 113537980, pillar: "Entertainment" },
  { team: "Developer Trusted Experiences", total: 104742584, pillar: "Developer Ecosystem Success" },
  { team: "3P Games", total: 90433183, pillar: "Games" },
  { team: "Music", total: 83309306, pillar: "Entertainment" },
  { team: "Developer Growth & Programs", total: 82335267, pillar: "Developer Ecosystem Success" },
  { team: "Sports", total: 67750820, pillar: "Entertainment" },
  { team: "Entertainment - Central", total: 63135749, pillar: "Entertainment" },
  { team: "Stereoscopic Production", total: 55518733, pillar: "1P Studios" },
  { team: "Core Partners", total: 37043200, pillar: "Horizon" },
  { team: "MHCP Scaled Partnerships", total: 35787665, pillar: "Developer Ecosystem Success" },
];

// ─── 2025 MONTHLY BREAKDOWN ───────────────────────────────────────────────────

export const monthly2025: MonthlyData[] = [
  { month: "Jan", monthNum: 1, actual: 18851685, plan: 0, forecast: 0 },
  { month: "Feb", monthNum: 2, actual: 29367505, plan: 0, forecast: 0 },
  { month: "Mar", monthNum: 3, actual: 48059873, plan: 0, forecast: 0 },
  { month: "Apr", monthNum: 4, actual: 30504540, plan: 0, forecast: 0 },
  { month: "May", monthNum: 5, actual: 35545623, plan: 0, forecast: 0 },
  { month: "Jun", monthNum: 6, actual: 36678344, plan: 0, forecast: 0 },
  { month: "Jul", monthNum: 7, actual: 44323900, plan: 0, forecast: 0 },
  { month: "Aug", monthNum: 8, actual: 49943836, plan: 0, forecast: 0 },
  { month: "Sep", monthNum: 9, actual: 79286100, plan: 0, forecast: 0 },
  { month: "Oct", monthNum: 10, actual: 84745775, plan: 0, forecast: 0 },
  { month: "Nov", monthNum: 11, actual: 60317630, plan: 0, forecast: 0 },
  { month: "Dec", monthNum: 12, actual: 136342735, plan: 321579, forecast: 0 },
];

// ─── 2026 MONTHLY BREAKDOWN ───────────────────────────────────────────────────

export const monthly2026: MonthlyData[] = [
  { month: "Jan", monthNum: 1, actual: 16416101, plan: 201779, forecast: 0 },
  { month: "Feb", monthNum: 2, actual: 21274182, plan: 696592, forecast: 0 },
  { month: "Mar", monthNum: 3, actual: 14443803, plan: 32848910, forecast: 0 },
  { month: "Apr", monthNum: 4, actual: 11293857, plan: 37858903, forecast: 1583925 },
  { month: "May", monthNum: 5, actual: 21750, plan: 21174193, forecast: 243000 },
  { month: "Jun", monthNum: 6, actual: 15425038, plan: 29227318, forecast: 853000 },
  { month: "Jul", monthNum: 7, actual: 21750, plan: 15433522, forecast: 2065500 },
  { month: "Aug", monthNum: 8, actual: 5234250, plan: 17106633, forecast: 568000 },
  { month: "Sep", monthNum: 9, actual: 595890, plan: 15729390, forecast: 2965500 },
  { month: "Oct", monthNum: 10, actual: 0, plan: 31518581, forecast: 2745000 },
  { month: "Nov", monthNum: 11, actual: 2812500, plan: 82216215, forecast: 2055000 },
  { month: "Dec", monthNum: 12, actual: 21876884, plan: 40250844, forecast: 50000 },
];

// ─── MULTI-YEAR FORECAST BY PIPELINE STATUS ───────────────────────────────────

export const forecastByYear: ForecastYear[] = [
  {
    year: 2026,
    committed: 231185249,
    pendingContract: 158410898,
    pendingAmendment: 32927444,
    forecast: 13432205,
    closed: 10852014,
    total: 446807810,
  },
  {
    year: 2027,
    committed: 61347116,
    pendingContract: 139166217,
    pendingAmendment: 30050000,
    forecast: 0,
    closed: 1835616,
    total: 232398949,
  },
  {
    year: 2028,
    committed: 5854280,
    pendingContract: 93461133,
    pendingAmendment: 7050000,
    forecast: 0,
    closed: 0,
    total: 106365413,
  },
  {
    year: 2029,
    committed: 583329,
    pendingContract: 9642733,
    pendingAmendment: 0,
    forecast: 0,
    closed: 0,
    total: 10226062,
  },
  {
    year: 2030,
    committed: 33332,
    pendingContract: 0,
    pendingAmendment: 0,
    forecast: 0,
    closed: 0,
    total: 33332,
  },
];

// ─── 2026 PIPELINE STATUS BREAKDOWN ──────────────────────────────────────────

export const pipeline2026 = [
  { status: "Committed", amount: 231185249, color: "#4A90D9" },
  { status: "Pending Contract", amount: 158410898, color: "#F5A623" },
  { status: "Pending Amendment", amount: 32927444, color: "#7B68EE" },
  { status: "Forecast", amount: 13432205, color: "#50C878" },
  { status: "Closed", amount: 10852014, color: "#20B2AA" },
];

// ─── ACCOUNTING TREATMENT BREAKDOWN ──────────────────────────────────────────

export const accountingTreatment = [
  { treatment: "Opex", amount: 1474215363, color: "#4A90D9" },
  { treatment: "COR", amount: 162270931, color: "#E85D4A" },
  { treatment: "Prepaid COR", amount: 136566557, color: "#F5A623" },
];

// ─── VERTICAL BREAKDOWN ───────────────────────────────────────────────────────

export const verticalBreakdown = [
  { vertical: "Entertainment", amount: 839486961, color: "#E85D4A" },
  { vertical: "Enthusiast", amount: 554483184, color: "#4A90D9" },
  { vertical: "Core", amount: 277957115, color: "#7B68EE" },
  { vertical: "Lifestyle", amount: 36510289, color: "#50C878" },
  { vertical: "Business Productivity", amount: 12744565, color: "#F5A623" },
  { vertical: "Education", amount: 775000, color: "#20B2AA" },
  { vertical: "Personal Productivity", amount: 720000, color: "#DDA0DD" },
];

// ─── 2026 PILLAR BREAKDOWN ────────────────────────────────────────────────────

export const pillar2026 = [
  { pillar: "Entertainment", amount: 249844313 },
  { pillar: "Horizon", amount: 84180472 },
  { pillar: "Games", amount: 69884422 },
  { pillar: "BOSS", amount: 32647266 },
  { pillar: "Studios", amount: 7039834 },
  { pillar: "Executive", amount: 2240315 },
  { pillar: "Business Operations", amount: 766733 },
  { pillar: "1P Studios", amount: 202504 },
  { pillar: "Developer Ecosystem", amount: 1951 },
];

// ─── QUARTERLY BREAKDOWN 2026 ─────────────────────────────────────────────────

export const quarterly2026 = [
  { quarter: "Q1", actual: 52134086, plan: 33747281, forecast: 0 },
  { quarter: "Q2", actual: 26740645, plan: 88260414, forecast: 2679925 },
  { quarter: "Q3", actual: 5851890, plan: 48269545, forecast: 5599000 },
  { quarter: "Q4", actual: 24689384, plan: 154085640, forecast: 4850000 },
];

// ─── KEY METRICS ──────────────────────────────────────────────────────────────

export const keyMetrics = {
  totalRecognizedAllTime: 2201673944,
  totalFundingAllTime: 27129951315,
  totalRecords: 14309,
  activePillars: 10,
  activeTeams: 51,
  ytdActuals2026: 109416005,
  fullYearPlan2026: 446807810,
  pctComplete2026: 24.5,
  yoyGrowth2025: 39.1,
  yoyChange2026: -31.7,
  peakYear: 2025,
  peakAmount: 654289125,
};

// ─── HELPER FUNCTIONS ─────────────────────────────────────────────────────────

export function formatCurrency(value: number, compact = false): string {
  if (compact) {
    if (value >= 1_000_000_000) return `$${(value / 1_000_000_000).toFixed(1)}B`;
    if (value >= 1_000_000) return `$${(value / 1_000_000).toFixed(1)}M`;
    if (value >= 1_000) return `$${(value / 1_000).toFixed(0)}K`;
    return `$${value.toFixed(0)}`;
  }
  return new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(value);
}

export function formatPercent(value: number): string {
  return `${value >= 0 ? "+" : ""}${value.toFixed(1)}%`;
}

export const CHART_YEARS = ["2018", "2019", "2020", "2021", "2022", "2023", "2024", "2025", "2026", "2027", "2028", "2029", "2030"];
export const HISTORICAL_YEARS = ["2018", "2019", "2020", "2021", "2022", "2023", "2024", "2025"];
export const FORECAST_YEARS = ["2026", "2027", "2028", "2029", "2030"];
export const TOP_PILLARS = ["Entertainment", "Games", "Developer Ecosystem Success", "1P Studios", "Horizon", "Emerging Experiences", "BOSS"];
