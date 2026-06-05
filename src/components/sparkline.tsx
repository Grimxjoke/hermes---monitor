"use client"

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts"

interface SparklineProps {
  data: { date: string; count: number }[]
  accent?: string
  height?: number
}

export default function Sparkline({
  data,
  accent = "#bf5af2",
  height = 120,
}: SparklineProps) {
  if (!data || data.length === 0) {
    return (
      <div className="flex items-center justify-center h-full text-muted text-sm">
        No activity data yet
      </div>
    )
  }

  const formatDate = (val: string) => {
    const d = new Date(val)
    return `${d.getMonth() + 1}/${d.getDate()}`
  }

  return (
    <ResponsiveContainer width="100%" height={height}>
      <BarChart data={data} margin={{ top: 8, right: 8, bottom: 0, left: -16 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
        <XAxis
          dataKey="date"
          tickFormatter={formatDate}
          stroke="#64748b"
          tick={{ fontSize: 11 }}
          tickLine={false}
          axisLine={false}
          interval="preserveStartEnd"
        />
        <YAxis
          stroke="#64748b"
          tick={{ fontSize: 11 }}
          tickLine={false}
          axisLine={false}
          allowDecimals={false}
        />
        <Tooltip
          contentStyle={{
            background: "#1e293b",
            border: "1px solid #334155",
            borderRadius: "8px",
            fontSize: "12px",
            color: "#f1f5f9",
          }}
          labelFormatter={(val: any) => new Date(val).toLocaleDateString()}
          formatter={(value: any) => [value, "events"] as any}
        />
        <Bar
          dataKey="count"
          fill={accent}
          radius={[3, 3, 0, 0]}
          opacity={0.8}
        />
      </BarChart>
    </ResponsiveContainer>
  )
}