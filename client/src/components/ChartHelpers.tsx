/**
 * ChartHelpers — Shared chart components
 * Design: Strategic Forecasting Atlas
 */

import { formatCurrency } from "@/lib/data";

interface TooltipPayloadItem {
  name: string;
  value: number;
  color?: string;
}

interface CustomTooltipProps {
  active?: boolean;
  payload?: TooltipPayloadItem[];
  label?: string;
}

export function CustomTooltip({ active, payload, label }: CustomTooltipProps) {
  if (!active || !payload || !payload.length) return null;

  return (
    <div
      className="bg-white border border-border rounded-lg shadow-lg p-3 min-w-[160px]"
      style={{ fontSize: 12 }}
    >
      <p className="font-bold text-foreground mb-2 text-sm">{label}</p>
      {payload.map((entry, i) => (
        entry.value > 0 && (
          <div key={i} className="flex items-center justify-between gap-4 mb-1">
            <div className="flex items-center gap-1.5">
              <div
                className="w-2 h-2 rounded-full"
                style={{ background: entry.color || "#2563EB" }}
              />
              <span className="text-muted-foreground">{entry.name}</span>
            </div>
            <span className="font-semibold stat-number text-foreground">
              {formatCurrency(entry.value, true)}
            </span>
          </div>
        )
      ))}
    </div>
  );
}

interface LegendItem {
  label: string;
  color: string;
  dashed?: boolean;
}

interface CustomLegendProps {
  items: LegendItem[];
}

export function CustomLegend({ items }: CustomLegendProps) {
  return (
    <div className="flex items-center gap-4 flex-wrap">
      {items.map((item) => (
        <div key={item.label} className="flex items-center gap-1.5">
          <svg width="20" height="8">
            <line
              x1="0" y1="4" x2="20" y2="4"
              stroke={item.color}
              strokeWidth="2"
              strokeDasharray={item.dashed ? "4 2" : "none"}
            />
          </svg>
          <span className="text-xs text-muted-foreground">{item.label}</span>
        </div>
      ))}
    </div>
  );
}
