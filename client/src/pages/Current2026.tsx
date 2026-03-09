/**
 * Current Year 2026 — Actuals vs Plan vs Forecast
 * Design: Strategic Forecasting Atlas
 */

import { useMemo } from "react";
import {
  ComposedChart, Bar, Line, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, Legend, ReferenceLine,
} from "recharts";
import { monthly2026, quarterly2026, pillar2026, pillarColors, formatCurrency } from "@/lib/data";
import PageHeader from "@/components/PageHeader";
import { CustomTooltip } from "@/components/ChartHelpers";

export default function Current2026() {
  const monthlyChartData = useMemo(() =>
    monthly2026.map((m) => ({
      month: m.month,
      Actual: m.actual,
      Plan: m.plan,
      Forecast: m.forecast,
      total: m.actual + m.plan + m.forecast,
    })),
    []
  );

  const ytdActual = monthly2026.reduce((s, m) => s + m.actual, 0);
  const ytdPlan = monthly2026.reduce((s, m) => s + m.plan, 0);
  const ytdForecast = monthly2026.reduce((s, m) => s + m.forecast, 0);
  const totalYear = ytdActual + ytdPlan + ytdForecast;
  const pctActual = (ytdActual / totalYear) * 100;

  // Cumulative actuals vs plan
  const cumulativeData = useMemo(() => {
    let cumActual = 0;
    let cumPlan = 0;
    return monthly2026.map((m) => {
      cumActual += m.actual;
      cumPlan += m.actual + m.plan + m.forecast;
      return {
        month: m.month,
        "Cumulative Actual": cumActual,
        "Cumulative Plan": cumPlan,
      };
    });
  }, []);

  return (
    <div className="p-6 max-w-[1300px] mx-auto">
      <PageHeader
        title="2026 Current Year"
        subtitle="Month-by-month breakdown of actuals confirmed, planned spend, and forecast amounts for fiscal year 2026"
        badge="Current Year"
      />

      {/* KPI row */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        {[
          { label: "YTD Actuals", value: formatCurrency(ytdActual, true), color: "#2563EB", bg: "#EFF6FF", sub: `${pctActual.toFixed(1)}% of full year` },
          { label: "Remaining Plan", value: formatCurrency(ytdPlan, true), color: "#B45309", bg: "#FFFBEB", sub: "Planned spend" },
          { label: "Forecast", value: formatCurrency(ytdForecast, true), color: "#065F46", bg: "#ECFDF5", sub: "Projected additions" },
          { label: "Full Year Total", value: formatCurrency(totalYear, true), color: "#1E293B", bg: "#F8F7F4", sub: "All categories" },
        ].map((stat, i) => (
          <div
            key={stat.label}
            className="kpi-card animate-fade-in-up opacity-0"
            style={{ animationDelay: `${i * 60}ms`, animationFillMode: "forwards", borderLeft: `3px solid ${stat.color}` }}
          >
            <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-1">{stat.label}</p>
            <p className="stat-number text-2xl font-bold" style={{ color: stat.color }}>{stat.value}</p>
            <p className="text-xs text-muted-foreground mt-1">{stat.sub}</p>
          </div>
        ))}
      </div>

      {/* Progress bar */}
      <div className="chart-card mb-5 p-5 animate-fade-in-up opacity-0 animate-stagger-2" style={{ animationFillMode: "forwards" }}>
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-sm font-semibold" style={{ fontFamily: "'Source Sans 3', sans-serif" }}>
            2026 Budget Utilization
          </h3>
          <span className="text-xs text-muted-foreground">{formatCurrency(ytdActual, true)} of {formatCurrency(totalYear, true)}</span>
        </div>
        <div className="h-3 bg-gray-100 rounded-full overflow-hidden">
          <div
            className="h-full rounded-full transition-all duration-1000"
            style={{
              width: `${pctActual}%`,
              background: "linear-gradient(90deg, #2563EB, #3B82F6)",
            }}
          />
        </div>
        <div className="flex items-center justify-between mt-2">
          <span className="text-xs text-blue-600 font-semibold">{pctActual.toFixed(1)}% Actual</span>
          <span className="text-xs text-muted-foreground">{(100 - pctActual).toFixed(1)}% Remaining</span>
        </div>
      </div>

      {/* Monthly bar chart */}
      <div className="chart-card mb-5 animate-fade-in-up opacity-0 animate-stagger-3" style={{ animationFillMode: "forwards" }}>
        <div className="chart-card-header">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-base font-semibold" style={{ fontFamily: "'Source Sans 3', sans-serif" }}>
                Monthly Spend — 2026
              </h3>
              <p className="text-xs text-muted-foreground mt-0.5">Actuals confirmed vs planned vs forecast</p>
            </div>
            <div className="flex items-center gap-3">
              <span className="badge-actual">Actual</span>
              <span className="badge-plan">Plan</span>
              <span className="badge-forecast">Forecast</span>
            </div>
          </div>
        </div>
        <div className="chart-card-body" style={{ height: 300 }}>
          <ResponsiveContainer width="100%" height="100%">
            <ComposedChart data={monthlyChartData} margin={{ top: 5, right: 20, left: 10, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#F0EDE8" vertical={false} />
              <XAxis dataKey="month" tick={{ fontSize: 11, fill: "#9CA3AF" }} axisLine={false} tickLine={false} />
              <YAxis
                tickFormatter={(v) => `$${(v / 1_000_000).toFixed(0)}M`}
                tick={{ fontSize: 11, fill: "#9CA3AF" }}
                axisLine={false}
                tickLine={false}
                width={55}
              />
              <Tooltip content={<CustomTooltip />} />
              <Legend wrapperStyle={{ fontSize: 11 }} iconType="circle" iconSize={8} />
              <Bar dataKey="Actual" fill="#2563EB" radius={[2, 2, 0, 0]} />
              <Bar dataKey="Plan" fill="#F59E0B" radius={[2, 2, 0, 0]} opacity={0.75} />
              <Bar dataKey="Forecast" fill="#10B981" radius={[2, 2, 0, 0]} opacity={0.75} />
            </ComposedChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 mb-5">
        {/* Cumulative line chart */}
        <div className="chart-card animate-fade-in-up opacity-0 animate-stagger-4" style={{ animationFillMode: "forwards" }}>
          <div className="chart-card-header">
            <h3 className="text-base font-semibold" style={{ fontFamily: "'Source Sans 3', sans-serif" }}>
              Cumulative Spend Trajectory
            </h3>
            <p className="text-xs text-muted-foreground mt-0.5">Running total through the year</p>
          </div>
          <div className="chart-card-body" style={{ height: 250 }}>
            <ResponsiveContainer width="100%" height="100%">
              <ComposedChart data={cumulativeData} margin={{ top: 5, right: 20, left: 10, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#F0EDE8" vertical={false} />
                <XAxis dataKey="month" tick={{ fontSize: 11, fill: "#9CA3AF" }} axisLine={false} tickLine={false} />
                <YAxis
                  tickFormatter={(v) => `$${(v / 1_000_000).toFixed(0)}M`}
                  tick={{ fontSize: 11, fill: "#9CA3AF" }}
                  axisLine={false}
                  tickLine={false}
                  width={55}
                />
                <Tooltip content={<CustomTooltip />} />
                <Legend wrapperStyle={{ fontSize: 11 }} iconType="circle" iconSize={8} />
                <Line
                  type="monotone"
                  dataKey="Cumulative Actual"
                  stroke="#2563EB"
                  strokeWidth={2.5}
                  dot={{ r: 3, fill: "#2563EB" }}
                />
                <Line
                  type="monotone"
                  dataKey="Cumulative Plan"
                  stroke="#F59E0B"
                  strokeWidth={1.5}
                  strokeDasharray="5 3"
                  dot={false}
                />
              </ComposedChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Quarterly breakdown */}
        <div className="chart-card animate-fade-in-up opacity-0 animate-stagger-5" style={{ animationFillMode: "forwards" }}>
          <div className="chart-card-header">
            <h3 className="text-base font-semibold" style={{ fontFamily: "'Source Sans 3', sans-serif" }}>
              Quarterly Breakdown — 2026
            </h3>
            <p className="text-xs text-muted-foreground mt-0.5">Actual vs plan by quarter</p>
          </div>
          <div className="chart-card-body" style={{ height: 250 }}>
            <ResponsiveContainer width="100%" height="100%">
              <ComposedChart data={quarterly2026} margin={{ top: 5, right: 20, left: 10, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#F0EDE8" vertical={false} />
                <XAxis dataKey="quarter" tick={{ fontSize: 12, fill: "#9CA3AF" }} axisLine={false} tickLine={false} />
                <YAxis
                  tickFormatter={(v) => `$${(v / 1_000_000).toFixed(0)}M`}
                  tick={{ fontSize: 11, fill: "#9CA3AF" }}
                  axisLine={false}
                  tickLine={false}
                  width={55}
                />
                <Tooltip content={<CustomTooltip />} />
                <Legend wrapperStyle={{ fontSize: 11 }} iconType="circle" iconSize={8} />
                <Bar dataKey="actual" name="Actual" fill="#2563EB" radius={[2, 2, 0, 0]} />
                <Bar dataKey="plan" name="Plan" fill="#F59E0B" radius={[2, 2, 0, 0]} opacity={0.75} />
                <Bar dataKey="forecast" name="Forecast" fill="#10B981" radius={[2, 2, 0, 0]} opacity={0.75} />
              </ComposedChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Pillar breakdown table */}
      <div className="chart-card animate-fade-in-up opacity-0" style={{ animationDelay: "350ms", animationFillMode: "forwards" }}>
        <div className="chart-card-header">
          <h3 className="text-base font-semibold" style={{ fontFamily: "'Source Sans 3', sans-serif" }}>
            2026 Recognized Spend by Pillar
          </h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr style={{ background: "#F8F7F4", borderBottom: "1px solid #E8E4DC" }}>
                {["Pillar", "Amount", "% of Total", "Bar"].map((h) => (
                  <th key={h} className="text-left px-4 py-3 text-xs font-bold uppercase tracking-wider text-muted-foreground">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {pillar2026.map((row, i) => {
                const pct = (row.amount / 446807810) * 100;
                const color = pillarColors[row.pillar] || pillarColors["Entertainment"];
                return (
                  <tr
                    key={row.pillar}
                    style={{ borderBottom: "1px solid #F0EDE8", background: i % 2 === 0 ? "white" : "#FAFAF8" }}
                    className="hover:bg-blue-50/30 transition-colors"
                  >
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        <div className="w-2.5 h-2.5 rounded-full" style={{ background: color }} />
                        <span className="font-medium text-foreground">{row.pillar}</span>
                      </div>
                    </td>
                    <td className="px-4 py-3 stat-number font-bold text-foreground">{formatCurrency(row.amount, true)}</td>
                    <td className="px-4 py-3 text-muted-foreground">{pct.toFixed(1)}%</td>
                    <td className="px-4 py-3 w-48">
                      <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                        <div
                          className="h-full rounded-full"
                          style={{ width: `${pct}%`, background: color }}
                        />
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
