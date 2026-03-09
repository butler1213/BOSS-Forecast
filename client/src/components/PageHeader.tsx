/**
 * PageHeader — Reusable section header with editorial typography
 * Design: Strategic Forecasting Atlas
 */

interface PageHeaderProps {
  title: string;
  subtitle?: string;
  badge?: string;
  children?: React.ReactNode;
}

export default function PageHeader({ title, subtitle, badge, children }: PageHeaderProps) {
  return (
    <div className="mb-7">
      <div className="section-rule mb-4">
        {badge && (
          <span
            className="inline-block text-xs font-bold uppercase tracking-widest mb-2"
            style={{ color: "#2563EB" }}
          >
            {badge}
          </span>
        )}
        <div className="flex items-end justify-between gap-4">
          <div>
            <h1
              className="text-3xl font-bold text-foreground leading-tight"
              style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
            >
              {title}
            </h1>
            {subtitle && (
              <p className="text-sm text-muted-foreground mt-1.5 max-w-2xl leading-relaxed">
                {subtitle}
              </p>
            )}
          </div>
          {children && <div className="shrink-0">{children}</div>}
        </div>
      </div>
    </div>
  );
}
