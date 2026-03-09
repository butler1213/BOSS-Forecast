/**
 * Pillar Analysis Page
 * Design: Strategic Forecasting Atlas
 */

import { useMemo, useState } from "react";
import {
  BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, Legend, Cell, RadarChart,
  PolarGrid, PolarAngleAxis, Radar,
} from "recharts";
import { pillarsByYear, pillarColors, accountingTreatment, verticalBreakdown, formatCurrency, CHART_YEARS } from "@/lib/data";
import PageHeader from "@/components/PageHeader";
import { CustomTooltip } from "@/components/ChartHelpers";

export default function Pillars() {
  const [selectedPillar, setSelectedPillar] = useState<string | null>(null);

  const pillarTotals = useMemo(() =>
    pillarsByYear
      .map((p) => ({ pillar: p.pillar, total: p.total, color: pillarColors[p.pillar] }))
      .sort((a, b) => b.total - a.total),
    []
  );

  const pillarTrend = useMemo(() => {
    const years = ["2022", "2023", "2024", "2025", "2026", "2027"];
    return years.map((yr) => {
      const entry: Record<string, number | string> = { year: yr };
      pillarsByYear.forEach((p) => {
        entry[p.pillar] = Math.round((p.years[yr] || 0) / 1_000_000);
      });
      return entry;
    });
  }, []);

  const selectedData = useMemo(() => {
    if (!selectedPillar) return null;
    const p = pillarsByYear.find((x) => x.pillar === selectedPillar);
    if (!p) return null;
    return CHART_YEARS
      .filter((yr) => (p.years[yr] || 0) > 0)
      .map((yr) => ({
        year: yr,
        amount: p.years[yr] || 0,
      }));
  }, [selectedPillar]);

  return (
    <div className="p-6 max-w-[1300px] mx-auto">
      <PageHeader
        title="Pillar Analysis"
        subtitle="Recognized spend breakdown across all 10 business pillars — historical performance and current year positioning"
        badge="All Pillars"
      />

      {/* Pillar total ranking */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 mb-5">
        <div className="chart-card animate-fade-in-up opacity-0 animate-stagger-1" style={{ animationFillMode: "forwards" }}>
          <div className="chart-card-header">
            <h3 className="text-base font-semibold" style={{ fontFamily: "'Source Sans 3', sans-serif" }}>
              Total Recognized by Pillar — All Time
            </h3>
            <p className="text-xs text-muted-foreground mt-0.5">Click a bar to see year-by-year detail</p>
          </div>
          <div className="chart-card-body" style={{ height: 340 }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={pillarTotals}
                layout="vertical"
                margin={{ top: 5, right: 20, left: 10, bottom: 5 }}
                onClick={(d) => d?.activePayload && setSelectedPillar(d.activePayload[0]?.payload?.pillar)}
              >
                <CartesianGrid strokeDasharray="3 3" stroke="#F0EDE8" horizontal={false} />
                <XAxis
                  type="number"
                  tickFormatter={(v) => `$${(v / 1_000_000).toFixed(0)}M`}
                  tick={{ fontSize: 10, fill: "#9CA3AF" }}
                  axisLine={false}
                  tickLine={false}
                />
                <YAxis
                  type="category"
                  dataKey="pillar"
                  tick={{ fontSize: 11, fill: "#374151" }}
                  axisLine={false}
                  tickLine={false}
                  width={175}
                />
                <Tooltip
                  formatter={(v: number) => [formatCurrency(v, true), "Total Recognized"]}
                  contentStyle={{ fontSize: 12, borderRadius: 6, border: "1px solid #E5E7EB" }}
                />
                <Bar dataKey="total" radius={[0, 3, 3, 0]} cursor="pointer">
                  {pillarTotals.map((entry) => (
                    <Cell
                      key={entry.pillar}
                      fill={entry.color}
                      opacity={selectedPillar && selectedPillar !== entry.pillar ? 0.4 : 1}
                    />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Selected pillar detail or accounting treatment */}
        {selectedPillar && selectedData ? (
          <div className="chart-card animate-fade-in-up opacity-0" style={{ animationFillMode: "forwards" }}>
            <div className="chart-card-header">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-base font-semibold" style={{ fontFamily: "'Source Sans 3', sans-serif" }}>
                    {selectedPillar} — Year by Year
                  </h3>
                  <p className="text-xs text-muted-foreground mt-0.5">
                    Total: {formatCurrency(pillarsByYear.find((p) => p.pillar === selectedPillar)?.total || 0, true)}
                  </p>
                </div>
                <button
                  onClick={() => setSelectedPillar(null)}
                  className="text-xs text-muted-foreground hover:text-foreground transition-colors px-2 py-1 rounded border border-border"
                >
                  Clear
                </button>
              </div>
            </div>
            <div className="chart-card-body" style={{ height: 280 }}>
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={selectedData} margin={{ top: 5, right: 20, left: 10, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#F0EDE8" vertical={false} />
                  <XAxis dataKey="year" tick={{ fontSize: 11, fill: "#9CA3AF" }} axisLine={false} tickLine={false} />
                  <YAxis
                    tickFormatter={(v) => `$${(v / 1_000_000).toFixed(0)}M`}
                    tick={{ fontSize: 11, fill: "#9CA3AF" }}
                    axisLine={false}
                    tickLine={false}
                    width={55}
                  />
                  <Tooltip
                    formatter={(v: number) => [formatCurrency(v, true), selectedPillar]}
                    contentStyle={{ fontSize: 12, borderRadius: 6, border: "1px solid #E5E7EB" }}
                  />
                  <Bar dataKey="amount" fill={pillarColors[selectedPillar]} radius={[3, 3, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        ) : (
          <div className="chart-card animate-fade-in-up opacity-0 animate-stagger-2" style={{ animationFillMode: "forwards" }}>
            <div className="chart-card-header">
              <h3 className="text-base font-semibold" style={{ fontFamily: "'Source Sans 3', sans-serif" }}>
                Accounting Treatment Split
              </h3>
              <p className="text-xs text-muted-foreground mt-0.5">All-time recognized by treatment type</p>
            </div>
            <div className="chart-card-body" style={{ height: 220 }}>
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={accountingTreatment}
                  layout="vertical"
                  margin={{ top: 5, right: 20, left: 10, bottom: 5 }}
                >
                  <CartesianGrid strokeDasharray="3 3" stroke="#F0EDE8" horizontal={false} />
                  <XAxis
                    type="number"
                    tickFormatter={(v) => `$${(v / 1_000_000_000).toFixed(1)}B`}
                    tick={{ fontSize: 10, fill: "#9CA3AF" }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <YAxis
                    type="category"
                    dataKey="treatment"
                    tick={{ fontSize: 12, fill: "#374151" }}
                    axisLine={false}
                    tickLine={false}
                    width={90}
                  />
                  <Tooltip
                    formatter={(v: number) => [formatCurrency(v, true), "Amount"]}
                    contentStyle={{ fontSize: 12, borderRadius: 6, border: "1px solid #E5E7EB" }}
                  />
                  <Bar dataKey="amount" radius={[0, 3, 3, 0]}>
                    {accountingTreatment.map((entry) => (
                      <Cell key={entry.treatment} fill={entry.color} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
            <div className="px-5 pb-4">
              <p className="text-xs text-muted-foreground mb-2 font-semibold uppercase tracking-wider">Vertical Breakdown</p>
              <div className="space-y-2">
                {verticalBreakdown.slice(0, 4).map((v) => {
                  const pct = (v.amount / 1773052944) * 100;
                  return (
                    <div key={v.vertical} className="flex items-center gap-3">
                      <div className="w-2 h-2 rounded-full shrink-0" style={{ background: v.color }} />
                      <span className="text-xs text-foreground w-36 truncate">{v.vertical}</span>
                      <div className="flex-1 h-1.5 bg-gray-100 rounded-full overflow-hidden">
                        <div className="h-full rounded-full" style={{ width: `${pct}%`, background: v.color }} />
                      </div>
                      <span className="text-xs font-semibold stat-number text-foreground w-16 text-right">
                        {formatCurrency(v.amount, true)}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Pillar trend lines */}
      <div className="chart-card mb-5 animate-fade-in-up opacity-0 animate-stagger-3" style={{ animationFillMode: "forwards" }}>
        <div className="chart-card-header">
          <h3 className="text-base font-semibold" style={{ fontFamily: "'Source Sans 3', sans-serif" }}>
            Pillar Trends — 2022 to 2027
          </h3>
          <p className="text-xs text-muted-foreground mt-0.5">Top 5 pillars by total recognized spend ($M)</p>
        </div>
        <div className="chart-card-body" style={{ height: 300 }}>
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={pillarTrend} margin={{ top: 5, right: 30, left: 10, bottom: 5 }}>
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
              <Legend wrapperStyle={{ fontSize: 11 }} iconType="circle" iconSize={8} />
              {pillarsByYear.slice(0, 5).map((p) => (
                <Line
                  key={p.pillar}
                  type="monotone"
                  dataKey={p.pillar}
                  stroke={pillarColors[p.pillar]}
                  strokeWidth={2}
                  dot={{ r: 3, strokeWidth: 0 }}
                  activeDot={{ r: 5 }}
                />
              ))}
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Pillar detail table */}
      <div className="chart-card animate-fade-in-up opacity-0 animate-stagger-4" style={{ animationFillMode: "forwards" }}>
        <div className="chart-card-header">
          <h3 className="text-base font-semibold" style={{ fontFamily: "'Source Sans 3', sans-serif" }}>
            Pillar Summary Table
          </h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr style={{ background: "#F8F7F4", borderBottom: "1px solid #E8E4DC" }}>
                {["Pillar", "2023", "2024", "2025", "2026", "2027", "All-Time Total", "% of Total"].map((h) => (
                  <th key={h} className="text-left px-4 py-3 text-xs font-bold uppercase tracking-wider text-muted-foreground whitespace-nowrap">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {pillarsByYear.map((p, i) => {
                const pct = (p.total / 2201673944) * 100;
                return (
                  <tr
                    key={p.pillar}
                    style={{ borderBottom: "1px solid #F0EDE8", background: i % 2 === 0 ? "white" : "#FAFAF8" }}
                    className="hover:bg-blue-50/30 transition-colors cursor-pointer"
                    onClick={() => setSelectedPillar(p.pillar)}
                  >
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        <div className="w-2.5 h-2.5 rounded-full" style={{ background: pillarColors[p.pillar] }} />
                        <span className="font-medium text-foreground">{p.pillar}</span>
                      </div>
                    </td>
                    {["2023", "2024", "2025", "2026", "2027"].map((yr) => (
                      <td key={yr} className="px-4 py-3 stat-number text-muted-foreground">
                        {p.years[yr] ? formatCurrency(p.years[yr], true) : "—"}
                      </td>
                    ))}
                    <td className="px-4 py-3 stat-number font-bold text-foreground">{formatCurrency(p.total, true)}</td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        <div className="w-16 h-1.5 bg-gray-100 rounded-full overflow-hidden">
                          <div
                            className="h-full rounded-full"
                            style={{ width: `${pct}%`, background: pillarColors[p.pillar] }}
                          />
                        </div>
                        <span className="text-xs text-muted-foreground">{pct.toFixed(1)}%</span>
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
