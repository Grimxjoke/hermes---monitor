"use client"

import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts"

interface HarnessData {
  harness: string
  agent_events: number
  cron_runs: number
  successes: number
  errors: number
  tokens_total_estimate: number
  cost_estimate_usd: number
  active_agents: number
}

interface HarnessPieProps {
  data: HarnessData[]
}

const COLORS = ["#bf5af2", "#0a84ff", "#30d158", "#ff9f0a", "#ff453a", "#64d2ff", "#ffd60a"]

export default function HarnessPie({ data }: HarnessPieProps) {
  if (!data || data.length === 0) {
    return (
      <div className="flex items-center justify-center h-48 text-muted text-sm">
        No harness data yet
      </div>
    )
  }

  const chartData = data.map((d) => ({
    name: d.harness,
    value: d.agent_events + d.cron_runs,
  }))

  return (
    <ResponsiveContainer width="100%" height={240}>
      <PieChart>
        <Pie
          data={chartData}
          cx="50%"
          cy="50%"
          innerRadius={55}
          outerRadius={90}
          paddingAngle={3}
          dataKey="value"
        >
          {chartData.map((_, i) => (
            <Cell key={i} fill={COLORS[i % COLORS.length]} />
          ))}
        </Pie>
        <Tooltip
          contentStyle={{
            background: "#1e293b",
            border: "1px solid #334155",
            borderRadius: "8px",
            fontSize: "12px",
            color: "#f1f5f9",
          }}
        />
        <Legend
          wrapperStyle={{ fontSize: "11px", color: "#94a3b8" }}
          iconType="circle"
          iconSize={8}
        />
      </PieChart>
    </ResponsiveContainer>
  )
}