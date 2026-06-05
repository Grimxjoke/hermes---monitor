"use client"

import { type LucideIcon } from "lucide-react"

interface KpiCardProps {
  title: string
  value: string | number
  icon: LucideIcon
  subtitle?: string
  accent?: string
  trend?: { value: number; positive: boolean }
}

export default function KpiCard({
  title,
  value,
  icon: Icon,
  subtitle,
  accent = "#bf5af2",
  trend,
}: KpiCardProps) {
  return (
    <div className="rounded-xl border border-border bg-card p-5 hover:bg-card-hover transition-all animate-fade-in">
      <div className="flex items-start justify-between mb-3">
        <div
          className="w-10 h-10 rounded-lg flex items-center justify-center"
          style={{ backgroundColor: `${accent}15` }}
        >
          <Icon className="w-5 h-5" style={{ color: accent }} />
        </div>
        {trend && (
          <span
            className={`text-xs font-medium px-2 py-0.5 rounded-full ${
              trend.positive
                ? "text-green-accent bg-green-accent/10"
                : "text-red-accent bg-red-accent/10"
            }`}
          >
            {trend.positive ? "+" : ""}
            {trend.value}%
          </span>
        )}
      </div>
      <p className="text-2xl font-bold text-foreground tracking-tight">{value}</p>
      <p className="text-xs text-muted mt-1">{title}</p>
      {subtitle && <p className="text-[11px] text-muted/60 mt-0.5">{subtitle}</p>}
    </div>
  )
}