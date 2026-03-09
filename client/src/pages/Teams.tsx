/**
 * Team Rankings Page
 * Design: Strategic Forecasting Atlas
 */

import { useMemo, useState, useRef, useEffect } from "react";
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid,
  Tooltip, Cell,
} from "recharts";
import { topTeams, pillarColors, formatCurrency } from "@/lib/data";
import PageHeader from "@/components/PageHeader";

export default function Teams() {
  const [filter, setFilter] = useState<string>("All");
  const chartContainerRef = useRef<HTMLDivElement>(null);
  const [chartWidth, setChartWidth] = useState(600);

  useEffect(() => {
    const measure = () => {
      if (chartContainerRef.current) {
        setChartWidth(chartContainerRef.current.offsetWidth || 600);
      }
    };
    measure();
    const ro = new ResizeObserver(measure);
    if (chartContainerRef.current) ro.observe(chartContainerRef.current);
    return () => ro.disconnect();
  }, []);

  const pillarsInTeams = useMemo(() => {
    const set = new Set(topTeams.map((t) => t.pillar));
    return ["All", ...Array.from(set).sort()];
  }, []);

  const filteredTeams = useMemo(() =>
    filter === "All" ? topTeams : topTeams.filter((t) => t.pillar === filter),
    [filter]
  );

  const maxAmount = Math.max(...filteredTeams.map((t) => t.total));

  return (
    <div className="p-6 max-w-[1300px] mx-auto">
      <PageHeader
        title="Team Rankings"
        subtitle="Top 15 teams by total recognized spend across all years — with pillar affiliation and relative contribution"
        badge="All Time"
      />

      {/* Filter pills */}
      <div className="flex items-center gap-2 flex-wrap mb-6 animate-fade-in-up opacity-0 animate-stagger-1" style={{ animationFillMode: "forwards" }}>
        <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mr-1">Filter by Pillar:</span>
        {pillarsInTeams.map((p) => (
          <button
            key={p}
            onClick={() => setFilter(p)}
            className="px-3 py-1 rounded-full text-xs font-semibold transition-all duration-150"
            style={{
              background: filter === p ? (p === "All" ? "#1E293B" : pillarColors[p] || "#1E293B") : "#F1EFE9",
              color: filter === p ? "white" : "#6B7280",
              border: "1px solid transparent",
            }}
          >
            {p}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 mb-5">
        {/* Horizontal bar chart */}
        <div className="chart-card animate-fade-in-up opacity-0 animate-stagger-2" style={{ animationFillMode: "forwards" }}>
          <div className="chart-card-header">
            <h3 className="text-base font-semibold" style={{ fontFamily: "'Source Sans 3', sans-serif" }}>
              Top Teams by Recognized Spend
            </h3>
            <p className="text-xs text-muted-foreground mt-0.5">All-time totals</p>
          </div>
          <div ref={chartContainerRef} style={{ padding: "1rem 0.5rem" }}>
            <BarChart
              width={chartWidth - 16}
              height={440}
              data={filteredTeams}
              layout="vertical"
              margin={{ top: 5, right: 20, left: 10, bottom: 5 }}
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
                dataKey="team"
                tick={{ fontSize: 10, fill: "#374151" }}
                axisLine={false}
                tickLine={false}
                width={165}
              />
              <Tooltip
                formatter={(v: number) => [formatCurrency(v, true), "Total Recognized"]}
                contentStyle={{ fontSize: 12, borderRadius: 6, border: "1px solid #E5E7EB" }}
              />
              <Bar dataKey="total" radius={[0, 3, 3, 0]}>
                {filteredTeams.map((entry) => (
                  <Cell
                    key={entry.team}
                    fill={pillarColors[entry.pillar] || "#4A90D9"}
                  />
                ))}
              </Bar>
            </BarChart>
          </div>
        </div>

        {/* Team cards */}
        <div className="animate-fade-in-up opacity-0 animate-stagger-3" style={{ animationFillMode: "forwards" }}>
          <div className="space-y-2 max-h-[520px] overflow-y-auto pr-1">
            {filteredTeams.map((team, i) => {
              const pct = (team.total / maxAmount) * 100;
              const color = pillarColors[team.pillar] || "#4A90D9";
              return (
                <div
                  key={team.team}
                  className="bg-white border border-border rounded-lg p-3.5 hover:shadow-sm transition-shadow"
                >
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex items-center gap-2.5">
                      <span
                        className="w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold text-white shrink-0"
                        style={{ background: color }}
                      >
                        {i + 1}
                      </span>
                      <div>
                        <p className="text-sm font-semibold text-foreground leading-tight">{team.team}</p>
                        <p className="text-xs text-muted-foreground mt-0.5">{team.pillar}</p>
                      </div>
                    </div>
                    <span className="stat-number text-sm font-bold text-foreground">
                      {formatCurrency(team.total, true)}
                    </span>
                  </div>
                  <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all duration-700"
                      style={{ width: `${pct}%`, background: color }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Full table */}
      <div className="chart-card animate-fade-in-up opacity-0 animate-stagger-4" style={{ animationFillMode: "forwards" }}>
        <div className="chart-card-header">
          <h3 className="text-base font-semibold" style={{ fontFamily: "'Source Sans 3', sans-serif" }}>
            Team Detail Table
          </h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr style={{ background: "#F8F7F4", borderBottom: "1px solid #E8E4DC" }}>
                {["Rank", "Team", "Pillar", "Total Recognized", "% of Top 15", "Relative Bar"].map((h) => (
                  <th key={h} className="text-left px-4 py-3 text-xs font-bold uppercase tracking-wider text-muted-foreground">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filteredTeams.map((team, i) => {
                const top15Total = topTeams.reduce((s, t) => s + t.total, 0);
                const pct = (team.total / top15Total) * 100;
                const relPct = (team.total / maxAmount) * 100;
                const color = pillarColors[team.pillar] || "#4A90D9";
                return (
                  <tr
                    key={team.team}
                    style={{ borderBottom: "1px solid #F0EDE8", background: i % 2 === 0 ? "white" : "#FAFAF8" }}
                    className="hover:bg-blue-50/30 transition-colors"
                  >
                    <td className="px-4 py-3">
                      <span
                        className="w-6 h-6 rounded-full inline-flex items-center justify-center text-xs font-bold text-white"
                        style={{ background: color }}
                      >
                        {i + 1}
                      </span>
                    </td>
                    <td className="px-4 py-3 font-semibold text-foreground">{team.team}</td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-1.5">
                        <div className="w-2 h-2 rounded-full" style={{ background: color }} />
                        <span className="text-muted-foreground text-xs">{team.pillar}</span>
                      </div>
                    </td>
                    <td className="px-4 py-3 stat-number font-bold text-foreground">{formatCurrency(team.total, true)}</td>
                    <td className="px-4 py-3 text-muted-foreground">{pct.toFixed(1)}%</td>
                    <td className="px-4 py-3 w-40">
                      <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                        <div
                          className="h-full rounded-full"
                          style={{ width: `${relPct}%`, background: color }}
                        />
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
            <tfoot>
              <tr style={{ background: "#F8F7F4", borderTop: "2px solid #E8E4DC" }}>
                <td colSpan={3} className="px-4 py-3 text-xs font-bold uppercase tracking-wider text-muted-foreground">
                  Top 15 Total
                </td>
                <td className="px-4 py-3 stat-number font-bold text-foreground">
                  {formatCurrency(topTeams.reduce((s, t) => s + t.total, 0), true)}
                </td>
                <td colSpan={2} />
              </tr>
            </tfoot>
          </table>
        </div>
      </div>
    </div>
  );
}
