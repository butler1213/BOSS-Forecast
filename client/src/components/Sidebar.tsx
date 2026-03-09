/**
 * Sidebar Navigation
 * Design: Strategic Forecasting Atlas — dark navy sidebar
 */

import { useLocation } from "wouter";
import {
  LayoutDashboard,
  TrendingUp,
  Calendar,
  BarChart3,
  PieChart,
  Users,
  ChevronRight,
} from "lucide-react";
import { formatCurrency, keyMetrics } from "@/lib/data";

const navItems = [
  { href: "/", label: "Overview", icon: LayoutDashboard, description: "KPIs & summary" },
  { href: "/historical", label: "Historical Trends", icon: TrendingUp, description: "2018–2025 actuals" },
  { href: "/2026", label: "2026 Current Year", icon: Calendar, description: "Actuals vs plan" },
  { href: "/forecast", label: "Multi-Year Forecast", icon: BarChart3, description: "2026–2030 pipeline" },
  { href: "/pillars", label: "Pillar Analysis", icon: PieChart, description: "By business pillar" },
  { href: "/teams", label: "Team Rankings", icon: Users, description: "Top 15 teams" },
];

export default function Sidebar() {
  const [location] = useLocation();

  return (
    <aside
      className="w-[220px] shrink-0 flex flex-col"
      style={{
        background: "oklch(0.18 0.025 255)",
        borderRight: "1px solid oklch(0.28 0.03 255)",
        minHeight: "100vh",
        position: "sticky",
        top: 0,
        height: "100vh",
        overflowY: "auto",
      }}
    >
      {/* Logo / Brand */}
      <div
        className="px-5 py-5"
        style={{ borderBottom: "1px solid oklch(0.28 0.03 255)" }}
      >
        <div className="flex items-center gap-2.5 mb-1">
          <div
            className="w-7 h-7 rounded flex items-center justify-center shrink-0"
            style={{ background: "oklch(0.55 0.18 255)" }}
          >
            <BarChart3 size={14} color="white" />
          </div>
          <span
            className="font-bold text-sm leading-tight"
            style={{
              fontFamily: "'Source Sans 3', system-ui, sans-serif",
              color: "oklch(0.95 0.005 80)",
              letterSpacing: "-0.01em",
            }}
          >
            Expense Analytics
          </span>
        </div>
        <p
          className="text-xs mt-1.5"
          style={{
            color: "oklch(0.55 0.02 255)",
            fontFamily: "'Source Sans 3', system-ui, sans-serif",
          }}
        >
          {keyMetrics.totalRecords.toLocaleString()} records · 2018–2030
        </p>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-3 py-4">
        <p
          className="px-2 mb-2 text-xs font-semibold uppercase tracking-widest"
          style={{ color: "oklch(0.45 0.02 255)" }}
        >
          Analytics
        </p>
        <div className="flex flex-col gap-0.5">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = location === item.href;
            return (
              <a
                key={item.href}
                href={item.href}
                className={`nav-item group ${isActive ? "active" : ""}`}
                onClick={(e) => {
                  e.preventDefault();
                  window.history.pushState(null, "", item.href);
                  window.dispatchEvent(new PopStateEvent("popstate"));
                }}
              >
                <Icon size={15} className="shrink-0" />
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-medium leading-tight truncate">{item.label}</div>
                  <div
                    className="text-xs truncate mt-0.5"
                    style={{ color: isActive ? "oklch(0.8 0.05 255)" : "oklch(0.5 0.02 255)" }}
                  >
                    {item.description}
                  </div>
                </div>
                {isActive && <ChevronRight size={12} className="shrink-0 opacity-60" />}
              </a>
            );
          })}
        </div>
      </nav>

      {/* Footer stats */}
      <div
        className="px-4 py-4"
        style={{ borderTop: "1px solid oklch(0.28 0.03 255)" }}
      >
        <div className="space-y-2">
          <div>
            <p className="text-xs" style={{ color: "oklch(0.5 0.02 255)" }}>
              Total Recognized
            </p>
            <p
              className="text-sm font-bold stat-number"
              style={{ color: "oklch(0.85 0.005 80)" }}
            >
              {formatCurrency(keyMetrics.totalRecognizedAllTime, true)}
            </p>
          </div>
          <div>
            <p className="text-xs" style={{ color: "oklch(0.5 0.02 255)" }}>
              Total Funding
            </p>
            <p
              className="text-sm font-bold stat-number"
              style={{ color: "oklch(0.85 0.005 80)" }}
            >
              {formatCurrency(keyMetrics.totalFundingAllTime, true)}
            </p>
          </div>
        </div>
        <div
          className="mt-3 pt-3"
          style={{ borderTop: "1px solid oklch(0.28 0.03 255)" }}
        >
          <p className="text-xs" style={{ color: "oklch(0.4 0.02 255)" }}>
            Data as of Mar 2026
          </p>
          <p className="text-xs" style={{ color: "oklch(0.4 0.02 255)" }}>
            Source: SF Main Expense Data
          </p>
        </div>
      </div>
    </aside>
  );
}
