/**
 * Historical Trends Page — 2018–2025 Actuals
 * Design: Strategic Forecasting Atlas
 */

import { useMemo } from "react";
import {
  LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, Legend, Cell, ReferenceLine,
} from "recharts";
import { annualSummary, pillarsByYear, pillarColors, formatCurrency, HISTORICAL_YEARS } from "@/lib/data";
import PageHeader from "@/components/PageHeader";
import { CustomTooltip } from "@/components/ChartHelpers";

export default function Historical() {
  const historicalData = useMemo(() =>
    annualSummary
      .filter((y) => y.year <= 2025)
      .map((y) => ({
        year: y.year.toString(),
        Actual: y.actual,
        Plan: y.plan,
        Total: y.total,
        yoy: y.year > 2018
          ? ((y.total - (annualSummary.find((p) => p.year === y.year - 1)?.total || 0)) /
            (annualSummary.find((p) => p.year === y.year - 1)?.total || 1)) * 100
          : 0,
      })),
    []
  );

  const pillarHistorical = useMemo(() => {
    return HISTORICAL_YEARS.map((yr) => {
      const entry: Record<string, number | string> = { year: yr };
      pillarsByYear.forEach((p) => {
        entry[p.pillar] = Math.round((p.years[yr] || 0) / 1_000_000);
      });
      return entry;
    });
  }, []);

  const yoyData = useMemo(() =>
    historicalData.filter((d) => d.year !== "2018").map((d) => ({
      year: d.year,
      growth: parseFloat(d.yoy.toFixed(1)),
    })),
    [historicalData]
  );

  return (
    <div className="p-6 max-w-[1300px] mx-auto">
      <PageHeader
        title="Historical Trends"
        subtitle="Recognized spend actuals from 2018 through 2025 — tracking the growth trajectory across all pillars and teams"
        badge="2018–2025"
      />

      {/* Summary stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        {[
          { label: "2022 Total", value: formatCurrency(53819633, true), sub: "+91.2% YoY" },
          { label: "2023 Total", value: formatCurrency(180061046, true), sub: "+234.6% YoY" },
          { label: "2024 Total", value: formatCurrency(470346552, true), sub: "+161.2% YoY" },
          { label: "2025 Total", value: formatCurrency(654289125, true), sub: "+39.1% YoY" },
        ].map((stat, i) => (
          <div
            key={stat.label}
            className="kpi-card animate-fade-in-up opacity-0"
            style={{ animationDelay: `${i * 60}ms`, animationFillMode: "forwards" }}
          >
            <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-1">{stat.label}</p>
            <p className="stat-number text-2xl font-bold text-foreground">{stat.value}</p>
            <p className="text-xs text-emerald-600 font-semibold mt-1">{stat.sub}</p>
          </div>
        ))}
      </div>

      {/* Line chart — actuals over time */}
      <div className="chart-card mb-5 animate-fade-in-up opacity-0 animate-stagger-2" style={{ animationFillMode: "forwards" }}>
        <div className="chart-card-header">
          <h3 className="text-base font-semibold" style={{ fontFamily: "'Source Sans 3', sans-serif" }}>
            Annual Recognized Spend — Actuals vs Plan
          </h3>
          <p className="text-xs text-muted-foreground mt-0.5">
            Solid line = Actuals · Dashed line = Plan amounts
          </p>
        </div>
        <div className="chart-card-body" style={{ height: 300 }}>
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={historicalData} margin={{ top: 10, right: 30, left: 10, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#F0EDE8" vertical={false} />
              <XAxis dataKey="year" tick={{ fontSize: 11, fill: "#9CA3AF" }} axisLine={false} tickLine={false} />
              <YAxis
                tickFormatter={(v) => `$${(v / 1_000_000).toFixed(0)}M`}
                tick={{ fontSize: 11, fill: "#9CA3AF" }}
                axisLine={false}
                tickLine={false}
                width={60}
              />
              <Tooltip content={<CustomTooltip />} />
              <Legend wrapperStyle={{ fontSize: 11 }} iconType="circle" iconSize={8} />
              <Line
                type="monotone"
                dataKey="Actual"
                stroke="#2563EB"
                strokeWidth={2.5}
                dot={{ r: 4, fill: "#2563EB", strokeWidth: 0 }}
                activeDot={{ r: 6 }}
              />
              <Line
                type="monotone"
                dataKey="Plan"
                stroke="#F59E0B"
                strokeWidth={1.5}
                strokeDasharray="6 3"
                dot={{ r: 3, fill: "#F59E0B", strokeWidth: 0 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 mb-5">
        {/* YoY Growth bar chart */}
        <div className="chart-card animate-fade-in-up opacity-0 animate-stagger-3" style={{ animationFillMode: "forwards" }}>
          <div className="chart-card-header">
            <h3 className="text-base font-semibold" style={{ fontFamily: "'Source Sans 3', sans-serif" }}>
              Year-over-Year Growth Rate
            </h3>
            <p className="text-xs text-muted-foreground mt-0.5">Percentage change in total recognized spend</p>
          </div>
          <div className="chart-card-body" style={{ height: 260 }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={yoyData} margin={{ top: 5, right: 20, left: 10, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#F0EDE8" vertical={false} />
                <XAxis dataKey="year" tick={{ fontSize: 11, fill: "#9CA3AF" }} axisLine={false} tickLine={false} />
                <YAxis
                  tickFormatter={(v) => `${v}%`}
                  tick={{ fontSize: 11, fill: "#9CA3AF" }}
                  axisLine={false}
                  tickLine={false}
                  width={45}
                />
                <Tooltip
                  formatter={(v: number) => [`${v.toFixed(1)}%`, "YoY Growth"]}
                  contentStyle={{ fontSize: 12, borderRadius: 6, border: "1px solid #E5E7EB" }}
                />
                <ReferenceLine y={0} stroke="#E5E7EB" />
                <Bar dataKey="growth" radius={[3, 3, 0, 0]}>
                  {yoyData.map((entry, i) => (
                    <Cell key={i} fill={entry.growth >= 0 ? "#2563EB" : "#EF4444"} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Pillar historical stacked */}
        <div className="chart-card animate-fade-in-up opacity-0 animate-stagger-4" style={{ animationFillMode: "forwards" }}>
          <div className="chart-card-header">
            <h3 className="text-base font-semibold" style={{ fontFamily: "'Source Sans 3', sans-serif" }}>
              Pillar Mix — Historical
            </h3>
            <p className="text-xs text-muted-foreground mt-0.5">Stacked by pillar in $M</p>
          </div>
          <div className="chart-card-body" style={{ height: 260 }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={pillarHistorical} margin={{ top: 5, right: 20, left: 10, bottom: 5 }}>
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
                  formatter={(v: number, name: string) => [`$${v.toFixed(1)}M`, name]}
                  contentStyle={{ fontSize: 11, borderRadius: 6, border: "1px solid #E5E7EB" }}
                />
                <Legend wrapperStyle={{ fontSize: 10 }} iconType="circle" iconSize={7} />
                {pillarsByYear.slice(0, 5).map((p) => (
                  <Bar key={p.pillar} dataKey={p.pillar} stackId="a" fill={pillarColors[p.pillar]} />
                ))}
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Historical table */}
      <div className="chart-card animate-fade-in-up opacity-0 animate-stagger-5" style={{ animationFillMode: "forwards" }}>
        <div className="chart-card-header">
          <h3 className="text-base font-semibold" style={{ fontFamily: "'Source Sans 3', sans-serif" }}>
            Annual Summary Table
          </h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr style={{ background: "#F8F7F4", borderBottom: "1px solid #E8E4DC" }}>
                {["Year", "Actuals", "Plan", "Total Recognized", "Total Funding", "Records", "YoY Change"].map((h) => (
                  <th key={h} className="text-left px-4 py-3 text-xs font-bold uppercase tracking-wider text-muted-foreground">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {annualSummary.filter((y) => y.year <= 2025).map((row, i) => {
                const prev = annualSummary.find((y) => y.year === row.year - 1);
                const yoy = prev ? ((row.total - prev.total) / prev.total) * 100 : null;
                return (
                  <tr
                    key={row.year}
                    style={{ borderBottom: "1px solid #F0EDE8", background: i % 2 === 0 ? "white" : "#FAFAF8" }}
                    className="hover:bg-blue-50/30 transition-colors"
                  >
                    <td className="px-4 py-3 font-bold text-foreground">{row.year}</td>
                    <td className="px-4 py-3 stat-number text-blue-700">{formatCurrency(row.actual, true)}</td>
                    <td className="px-4 py-3 stat-number text-amber-700">{formatCurrency(row.plan, true)}</td>
                    <td className="px-4 py-3 stat-number font-bold text-foreground">{formatCurrency(row.total, true)}</td>
                    <td className="px-4 py-3 stat-number text-muted-foreground">{formatCurrency(row.funding, true)}</td>
                    <td className="px-4 py-3 text-muted-foreground">{row.records.toLocaleString()}</td>
                    <td className="px-4 py-3">
                      {yoy !== null ? (
                        <span
                          className="font-semibold stat-number"
                          style={{ color: yoy >= 0 ? "#059669" : "#DC2626" }}
                        >
                          {yoy >= 0 ? "+" : ""}{yoy.toFixed(1)}%
                        </span>
                      ) : (
                        <span className="text-muted-foreground">—</span>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
