/**
 * Overview Page — KPI Summary & High-Level Charts
 * Design: Strategic Forecasting Atlas
 */

import { useMemo } from "react";
import {
  AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, Legend, Cell, PieChart, Pie,
} from "recharts";
import {
  TrendingUp, TrendingDown, DollarSign, Target, Activity, Layers,
} from "lucide-react";
import {
  annualSummary, pillarsByYear, pipeline2026, pillarColors,
  formatCurrency, keyMetrics,
} from "@/lib/data";
import PageHeader from "@/components/PageHeader";
import { CustomTooltip, CustomLegend } from "@/components/ChartHelpers";

// ─── KPI CARD ─────────────────────────────────────────────────────────────────

interface KpiCardProps {
  label: string;
  value: string;
  sub?: string;
  trend?: number;
  icon: React.ReactNode;
  accentColor?: string;
  delay?: number;
}

function KpiCard({ label, value, sub, trend, icon, accentColor = "#2563EB", delay = 0 }: KpiCardProps) {
  return (
    <div
      className="kpi-card animate-fade-in-up opacity-0"
      style={{ animationDelay: `${delay}ms`, animationFillMode: "forwards" }}
    >
      <div className="flex items-start justify-between mb-3">
        <div
          className="w-9 h-9 rounded flex items-center justify-center"
          style={{ background: `${accentColor}18` }}
        >
          <div style={{ color: accentColor }}>{icon}</div>
        </div>
        {trend !== undefined && (
          <div
            className="flex items-center gap-1 text-xs font-semibold px-2 py-0.5 rounded-full"
            style={{
              background: trend >= 0 ? "#ECFDF5" : "#FEF2F2",
              color: trend >= 0 ? "#065F46" : "#991B1B",
            }}
          >
            {trend >= 0 ? <TrendingUp size={10} /> : <TrendingDown size={10} />}
            {Math.abs(trend).toFixed(1)}%
          </div>
        )}
      </div>
      <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-1">
        {label}
      </p>
      <p className="stat-number text-2xl font-bold text-foreground leading-none">{value}</p>
      {sub && <p className="text-xs text-muted-foreground mt-1.5">{sub}</p>}
    </div>
  );
}

// ─── MAIN COMPONENT ───────────────────────────────────────────────────────────

export default function Overview() {
  // Prepare area chart data (2018–2030)
  const trendData = useMemo(() =>
    annualSummary.map((y) => ({
      year: y.year.toString(),
      Actual: y.actual,
      Plan: y.plan,
      Forecast: y.forecast,
      Total: y.total,
    })),
    []
  );

  // Stacked bar for pillar breakdown (2022–2026)
  const pillarStackData = useMemo(() => {
    const years = ["2022", "2023", "2024", "2025", "2026"];
    return years.map((yr) => {
      const entry: Record<string, number | string> = { year: yr };
      pillarsByYear.forEach((p) => {
        entry[p.pillar] = Math.round((p.years[yr] || 0) / 1_000_000);
      });
      return entry;
    });
  }, []);

  // Pipeline donut data
  const pipelineData = pipeline2026.map((p) => ({
    name: p.status,
    value: p.amount,
    color: p.color,
  }));

  const topPillars = pillarsByYear.slice(0, 6);

  return (
    <div className="p-6 max-w-[1300px] mx-auto">
      <PageHeader
        title="Executive Overview"
        subtitle="Expense analytics across all pillars, teams, and years — 14,309 records from 2018 to 2030"
        badge="All Time"
      />

      {/* KPI Row */}
      <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4 mb-8">
        <KpiCard
          label="Total Recognized"
          value={formatCurrency(keyMetrics.totalRecognizedAllTime, true)}
          sub="All years combined"
          icon={<DollarSign size={16} />}
          accentColor="#2563EB"
          delay={0}
        />
        <KpiCard
          label="Total Funding"
          value={formatCurrency(keyMetrics.totalFundingAllTime, true)}
          sub="Committed pipeline"
          icon={<Target size={16} />}
          accentColor="#7C3AED"
          delay={50}
        />
        <KpiCard
          label="2025 Actuals"
          value={formatCurrency(keyMetrics.peakAmount, true)}
          sub="Peak year on record"
          trend={keyMetrics.yoyGrowth2025}
          icon={<TrendingUp size={16} />}
          accentColor="#059669"
          delay={100}
        />
        <KpiCard
          label="2026 YTD Actuals"
          value={formatCurrency(keyMetrics.ytdActuals2026, true)}
          sub={`${keyMetrics.pctComplete2026}% of full-year plan`}
          icon={<Activity size={16} />}
          accentColor="#D97706"
          delay={150}
        />
        <KpiCard
          label="Active Pillars"
          value={keyMetrics.activePillars.toString()}
          sub={`${keyMetrics.activeTeams} teams tracked`}
          icon={<Layers size={16} />}
          accentColor="#0891B2"
          delay={200}
        />
        <KpiCard
          label="2026 Full-Year Plan"
          value={formatCurrency(keyMetrics.fullYearPlan2026, true)}
          sub="Committed + pending"
          trend={keyMetrics.yoyChange2026}
          icon={<BarChart3Icon size={16} />}
          accentColor="#DC2626"
          delay={250}
        />
      </div>

      {/* Main charts row */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-5 mb-5">
        {/* Area chart — full trend */}
        <div className="xl:col-span-2 chart-card animate-fade-in-up opacity-0 animate-stagger-3" style={{ animationFillMode: "forwards" }}>
          <div className="chart-card-header">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-base font-semibold text-foreground" style={{ fontFamily: "'Source Sans 3', sans-serif" }}>
                  Recognized Spend — 2018 to 2030
                </h3>
                <p className="text-xs text-muted-foreground mt-0.5">Actuals (solid) vs Plan/Forecast (lighter)</p>
              </div>
              <div className="flex items-center gap-3">
                <span className="badge-actual">Actual</span>
                <span className="badge-plan">Plan</span>
                <span className="badge-forecast">Forecast</span>
              </div>
            </div>
          </div>
          <div className="chart-card-body" style={{ height: 280 }}>
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={trendData} margin={{ top: 5, right: 20, left: 10, bottom: 5 }}>
                <defs>
                  <linearGradient id="gradActual" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#2563EB" stopOpacity={0.15} />
                    <stop offset="95%" stopColor="#2563EB" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="gradPlan" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#F59E0B" stopOpacity={0.12} />
                    <stop offset="95%" stopColor="#F59E0B" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#F0EDE8" vertical={false} />
                <XAxis dataKey="year" tick={{ fontSize: 11, fill: "#9CA3AF" }} axisLine={false} tickLine={false} />
                <YAxis
                  tickFormatter={(v) => `$${(v / 1_000_000).toFixed(0)}M`}
                  tick={{ fontSize: 11, fill: "#9CA3AF" }}
                  axisLine={false}
                  tickLine={false}
                  width={55}
                />
                <Tooltip content={<CustomTooltip />} />
                <Area type="monotone" dataKey="Actual" stroke="#2563EB" strokeWidth={2.5} fill="url(#gradActual)" dot={false} />
                <Area type="monotone" dataKey="Plan" stroke="#F59E0B" strokeWidth={1.5} fill="url(#gradPlan)" strokeDasharray="5 3" dot={false} />
                <Area type="monotone" dataKey="Forecast" stroke="#10B981" strokeWidth={1.5} fill="none" strokeDasharray="3 3" dot={false} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Pipeline donut */}
        <div className="chart-card animate-fade-in-up opacity-0 animate-stagger-4" style={{ animationFillMode: "forwards" }}>
          <div className="chart-card-header">
            <h3 className="text-base font-semibold text-foreground" style={{ fontFamily: "'Source Sans 3', sans-serif" }}>
              2026 Pipeline Status
            </h3>
            <p className="text-xs text-muted-foreground mt-0.5">
              {formatCurrency(keyMetrics.fullYearPlan2026, true)} total
            </p>
          </div>
          <div className="chart-card-body" style={{ height: 200 }}>
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={pipelineData}
                  cx="50%"
                  cy="50%"
                  innerRadius={55}
                  outerRadius={80}
                  paddingAngle={2}
                  dataKey="value"
                >
                  {pipelineData.map((entry, i) => (
                    <Cell key={i} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip
                  formatter={(value: number) => [formatCurrency(value, true), ""]}
                  contentStyle={{ fontSize: 12, borderRadius: 6, border: "1px solid #E5E7EB" }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="px-4 pb-4 space-y-1.5">
            {pipelineData.map((p) => (
              <div key={p.name} className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-full shrink-0" style={{ background: p.color }} />
                  <span className="text-xs text-foreground">{p.name}</span>
                </div>
                <span className="text-xs font-semibold stat-number text-foreground">
                  {formatCurrency(p.value, true)}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Pillar stacked bar */}
      <div className="chart-card animate-fade-in-up opacity-0 animate-stagger-5" style={{ animationFillMode: "forwards" }}>
        <div className="chart-card-header">
          <h3 className="text-base font-semibold text-foreground" style={{ fontFamily: "'Source Sans 3', sans-serif" }}>
            Recognized Spend by Pillar — 2022 to 2026
          </h3>
          <p className="text-xs text-muted-foreground mt-0.5">In millions USD · Top 6 pillars shown</p>
        </div>
        <div className="chart-card-body" style={{ height: 280 }}>
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={pillarStackData} margin={{ top: 5, right: 20, left: 10, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#F0EDE8" vertical={false} />
              <XAxis dataKey="year" tick={{ fontSize: 11, fill: "#9CA3AF" }} axisLine={false} tickLine={false} />
              <YAxis
                tickFormatter={(v) => `$${v}M`}
                tick={{ fontSize: 11, fill: "#9CA3AF" }}
                axisLine={false}
                tickLine={false}
                width={55}
              />
              <Tooltip
                formatter={(value: number, name: string) => [`$${value.toFixed(1)}M`, name]}
                contentStyle={{ fontSize: 12, borderRadius: 6, border: "1px solid #E5E7EB" }}
              />
              <Legend
                wrapperStyle={{ fontSize: 11, paddingTop: 8 }}
                iconType="circle"
                iconSize={8}
              />
              {topPillars.map((p) => (
                <Bar
                  key={p.pillar}
                  dataKey={p.pillar}
                  stackId="a"
                  fill={pillarColors[p.pillar]}
                  radius={p.pillar === topPillars[topPillars.length - 1].pillar ? [3, 3, 0, 0] : [0, 0, 0, 0]}
                />
              ))}
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}

// Inline icon to avoid import issues
function BarChart3Icon({ size }: { size: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="18" y1="20" x2="18" y2="10" />
      <line x1="12" y1="20" x2="12" y2="4" />
      <line x1="6" y1="20" x2="6" y2="14" />
    </svg>
  );
}
