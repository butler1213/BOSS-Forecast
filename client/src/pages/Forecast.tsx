/**
 * Multi-Year Forecast Page — 2026–2030
 * Design: Strategic Forecasting Atlas
 */

import { useMemo } from "react";
import {
  BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, Legend, Cell, ReferenceLine,
} from "recharts";
import { forecastByYear, annualSummary, formatCurrency } from "@/lib/data";
import PageHeader from "@/components/PageHeader";
import { CustomTooltip } from "@/components/ChartHelpers";

const PIPELINE_COLORS: Record<string, string> = {
  committed: "#2563EB",
  pendingContract: "#F59E0B",
  pendingAmendment: "#7C3AED",
  forecast: "#10B981",
  closed: "#20B2AA",
};

export default function Forecast() {
  // Combined historical + forecast for trend line
  const fullTrendData = useMemo(() => {
    const historical = annualSummary
      .filter((y) => y.year >= 2022 && y.year <= 2025)
      .map((y) => ({
        year: y.year.toString(),
        "Historical Actual": y.actual + y.plan,
        "Forecast Total": 0,
        type: "historical",
      }));

    const forecast = forecastByYear.map((f) => ({
      year: f.year.toString(),
      "Historical Actual": 0,
      "Forecast Total": f.total,
      type: "forecast",
    }));

    return [...historical, ...forecast];
  }, []);

  // Stacked pipeline chart
  const stackedData = useMemo(() =>
    forecastByYear.map((f) => ({
      year: f.year.toString(),
      Committed: Math.round(f.committed / 1_000_000),
      "Pending Contract": Math.round(f.pendingContract / 1_000_000),
      "Pending Amendment": Math.round(f.pendingAmendment / 1_000_000),
      Forecast: Math.round(f.forecast / 1_000_000),
      Closed: Math.round(f.closed / 1_000_000),
    })),
    []
  );

  // Confidence analysis
  const confidenceData = useMemo(() =>
    forecastByYear.map((f) => {
      const highConfidence = f.committed + f.closed;
      const medConfidence = f.pendingAmendment;
      const lowConfidence = f.pendingContract + f.forecast;
      return {
        year: f.year.toString(),
        "High Confidence": Math.round(highConfidence / 1_000_000),
        "Medium Confidence": Math.round(medConfidence / 1_000_000),
        "Low Confidence": Math.round(lowConfidence / 1_000_000),
        total: f.total,
      };
    }),
    []
  );

  return (
    <div className="p-6 max-w-[1300px] mx-auto">
      <PageHeader
        title="Multi-Year Forecast"
        subtitle="Pipeline analysis and spend projections from 2026 through 2030 — broken down by commitment status and confidence level"
        badge="2026–2030"
      />

      {/* Forecast summary cards */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-8">
        {forecastByYear.map((f, i) => {
          const prev = i > 0 ? forecastByYear[i - 1] : null;
          const change = prev ? ((f.total - prev.total) / prev.total) * 100 : null;
          const committedPct = (f.committed / f.total) * 100;
          return (
            <div
              key={f.year}
              className="kpi-card animate-fade-in-up opacity-0"
              style={{ animationDelay: `${i * 60}ms`, animationFillMode: "forwards" }}
            >
              <p className="text-xs font-bold uppercase tracking-wider text-muted-foreground mb-1">{f.year}</p>
              <p className="stat-number text-xl font-bold text-foreground">{formatCurrency(f.total, true)}</p>
              <div className="mt-2 space-y-1">
                <div className="flex justify-between text-xs">
                  <span className="text-blue-600 font-semibold">{committedPct.toFixed(0)}% committed</span>
                  {change !== null && (
                    <span style={{ color: change >= 0 ? "#059669" : "#DC2626" }} className="font-semibold">
                      {change >= 0 ? "+" : ""}{change.toFixed(0)}%
                    </span>
                  )}
                </div>
                <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden">
                  <div
                    className="h-full rounded-full"
                    style={{ width: `${committedPct}%`, background: "#2563EB" }}
                  />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Historical + forecast trend */}
      <div className="chart-card mb-5 animate-fade-in-up opacity-0 animate-stagger-2" style={{ animationFillMode: "forwards" }}>
        <div className="chart-card-header">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-base font-semibold" style={{ fontFamily: "'Source Sans 3', sans-serif" }}>
                Spend Trajectory — Historical vs Forecast
              </h3>
              <p className="text-xs text-muted-foreground mt-0.5">
                Solid bars = confirmed actuals · Dashed bars = forecast pipeline
              </p>
            </div>
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-1.5">
                <div className="w-3 h-3 rounded-sm bg-blue-600" />
                <span className="text-xs text-muted-foreground">Historical</span>
              </div>
              <div className="flex items-center gap-1.5">
                <div className="w-3 h-3 rounded-sm bg-amber-400" />
                <span className="text-xs text-muted-foreground">Forecast</span>
              </div>
            </div>
          </div>
        </div>
        <div className="chart-card-body" style={{ height: 280 }}>
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={fullTrendData} margin={{ top: 5, right: 20, left: 10, bottom: 5 }}>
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
              <ReferenceLine x="2026" stroke="#E5E7EB" strokeDasharray="4 2" label={{ value: "Now", position: "top", fontSize: 10, fill: "#9CA3AF" }} />
              <Bar dataKey="Historical Actual" fill="#2563EB" radius={[3, 3, 0, 0]} />
              <Bar dataKey="Forecast Total" fill="#F59E0B" radius={[3, 3, 0, 0]} opacity={0.8} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 mb-5">
        {/* Stacked pipeline status */}
        <div className="chart-card animate-fade-in-up opacity-0 animate-stagger-3" style={{ animationFillMode: "forwards" }}>
          <div className="chart-card-header">
            <h3 className="text-base font-semibold" style={{ fontFamily: "'Source Sans 3', sans-serif" }}>
              Pipeline by Status
            </h3>
            <p className="text-xs text-muted-foreground mt-0.5">Stacked by commitment stage ($M)</p>
          </div>
          <div className="chart-card-body" style={{ height: 260 }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={stackedData} margin={{ top: 5, right: 20, left: 10, bottom: 5 }}>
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
                <Bar dataKey="Committed" stackId="a" fill={PIPELINE_COLORS.committed} />
                <Bar dataKey="Pending Contract" stackId="a" fill={PIPELINE_COLORS.pendingContract} />
                <Bar dataKey="Pending Amendment" stackId="a" fill={PIPELINE_COLORS.pendingAmendment} />
                <Bar dataKey="Forecast" stackId="a" fill={PIPELINE_COLORS.forecast} />
                <Bar dataKey="Closed" stackId="a" fill={PIPELINE_COLORS.closed} radius={[3, 3, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Confidence level chart */}
        <div className="chart-card animate-fade-in-up opacity-0 animate-stagger-4" style={{ animationFillMode: "forwards" }}>
          <div className="chart-card-header">
            <h3 className="text-base font-semibold" style={{ fontFamily: "'Source Sans 3', sans-serif" }}>
              Forecast Confidence Tiers
            </h3>
            <p className="text-xs text-muted-foreground mt-0.5">
              High = Committed+Closed · Med = Pending Amendment · Low = Pending Contract+Forecast
            </p>
          </div>
          <div className="chart-card-body" style={{ height: 260 }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={confidenceData} margin={{ top: 5, right: 20, left: 10, bottom: 5 }}>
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
                <Bar dataKey="High Confidence" stackId="a" fill="#059669" />
                <Bar dataKey="Medium Confidence" stackId="a" fill="#D97706" />
                <Bar dataKey="Low Confidence" stackId="a" fill="#DC2626" radius={[3, 3, 0, 0]} opacity={0.7} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Detailed forecast table */}
      <div className="chart-card animate-fade-in-up opacity-0" style={{ animationDelay: "350ms", animationFillMode: "forwards" }}>
        <div className="chart-card-header">
          <h3 className="text-base font-semibold" style={{ fontFamily: "'Source Sans 3', sans-serif" }}>
            Detailed Forecast by Pipeline Status
          </h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr style={{ background: "#F8F7F4", borderBottom: "1px solid #E8E4DC" }}>
                {["Year", "Committed", "Pending Contract", "Pending Amendment", "Forecast", "Closed", "Total", "Committed %"].map((h) => (
                  <th key={h} className="text-left px-4 py-3 text-xs font-bold uppercase tracking-wider text-muted-foreground whitespace-nowrap">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {forecastByYear.map((row, i) => {
                const committedPct = (row.committed / row.total) * 100;
                return (
                  <tr
                    key={row.year}
                    style={{ borderBottom: "1px solid #F0EDE8", background: i % 2 === 0 ? "white" : "#FAFAF8" }}
                    className="hover:bg-blue-50/30 transition-colors"
                  >
                    <td className="px-4 py-3 font-bold text-foreground">{row.year}</td>
                    <td className="px-4 py-3 stat-number text-blue-700">{formatCurrency(row.committed, true)}</td>
                    <td className="px-4 py-3 stat-number text-amber-700">{formatCurrency(row.pendingContract, true)}</td>
                    <td className="px-4 py-3 stat-number text-purple-700">{formatCurrency(row.pendingAmendment, true)}</td>
                    <td className="px-4 py-3 stat-number text-emerald-700">{formatCurrency(row.forecast, true)}</td>
                    <td className="px-4 py-3 stat-number text-teal-700">{formatCurrency(row.closed, true)}</td>
                    <td className="px-4 py-3 stat-number font-bold text-foreground">{formatCurrency(row.total, true)}</td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        <div className="w-16 h-1.5 bg-gray-100 rounded-full overflow-hidden">
                          <div
                            className="h-full rounded-full bg-blue-600"
                            style={{ width: `${committedPct}%` }}
                          />
                        </div>
                        <span className="text-xs font-semibold text-blue-700">{committedPct.toFixed(0)}%</span>
                      </div>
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
