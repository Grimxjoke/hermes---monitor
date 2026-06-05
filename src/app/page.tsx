"use client"

// hermes-monitor: agentic-stack dashboard

import { useEffect, useState } from "react"
import Nav from "@/components/nav"
import KpiCard from "@/components/kpi-card"
import Sparkline from "@/components/sparkline"
import HarnessPie from "@/components/harness-pie"
import {
  Brain,
  BookOpen,
  AlertTriangle,
  Puzzle,
  Zap,
  DollarSign,
  Activity,
  ArrowRight,
} from "lucide-react"
import type { BrainData, DailyCount, HarnessData } from "@/lib/types"
import { fetchBrainData } from "@/lib/brain"

function toDailyCounts(data: [string, number][]): DailyCount[] {
  return data.map(([date, count]) => ({ date, count }))
}

function humanSize(bytes: number): string {
  if (bytes < 1024) return `${bytes}B`
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)}KB`
  return `${(bytes / (1024 * 1024)).toFixed(1)}MB`
}

function compactNum(n: number): string {
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1)}M`
  if (n >= 1_000) return `${(n / 1_000).toFixed(1)}k`
  return String(n)
}

export default function OverviewPage() {
  const [data, setData] = useState<BrainData | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchBrainData().then((d) => {
      setData(d)
      setLoading(false)
    })
  }, [])

  if (loading) {
    return (
      <div className="flex h-screen">
        <Nav />
        <main className="flex-1 ml-56 p-8">
          <div className="flex items-center justify-center h-full">
            <div className="animate-pulse text-muted text-sm">Loading brain state...</div>
          </div>
        </main>
      </div>
    )
  }

  if (!data) {
    return (
      <div className="flex h-screen">
        <Nav />
        <main className="flex-1 ml-56 p-8">
          <div className="flex items-center justify-center h-full">
            <div className="text-center">
              <Brain className="w-12 h-12 text-muted mx-auto mb-4" />
              <h2 className="text-lg font-semibold mb-2">No Data Available</h2>
              <p className="text-muted text-sm max-w-md">
                Run the dashboard from within an agentic-stack project with a populated .agent/ directory.
              </p>
            </div>
          </div>
        </main>
      </div>
    )
  }

  const { episodic, candidates, lessons, skills, failing_skills, last_dream_cycle } = data
  const daily = toDailyCounts(episodic.daily)

  const harnessData: HarnessData[] = [
    {
      harness: "opencode",
      agent_events: episodic.count,
      cron_runs: 0,
      successes: episodic.count - episodic.failures_14d,
      errors: episodic.failures_14d,
      tokens_total_estimate: 0,
      cost_estimate_usd: 0,
      active_agents: 1,
    },
  ]

  return (
    <div className="flex h-screen">
      <Nav />
      <main className="flex-1 ml-56 overflow-y-auto">
        <div className="px-8 py-8 max-w-7xl mx-auto">
          {/* Header */}
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-2xl font-bold text-foreground">Overview</h1>
              <p className="text-sm text-muted mt-1">
                Brain state snapshot — {new Date().toLocaleString()}
                {data.version && <span className="ml-2">v{data.version}</span>}
              </p>
            </div>
            <div className="flex items-center gap-2 text-xs text-muted">
              <span className="w-2 h-2 rounded-full bg-green-accent animate-pulse-glow" />
              {last_dream_cycle
                ? `Dream cycle: ${new Date(last_dream_cycle).toLocaleDateString()}`
                : "No dream cycle yet"}
            </div>
          </div>

          {/* KPI Cards */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-8">
            <KpiCard
              title="Episodes"
              value={episodic.count}
              icon={Brain}
              subtitle={humanSize(episodic.size)}
              accent="#bf5af2"
            />
            <KpiCard
              title="Lessons"
              value={lessons.count}
              icon={BookOpen}
              subtitle={`${lessons.provisional} provisional`}
              accent="#0a84ff"
            />
            <KpiCard
              title="Failures (14d)"
              value={episodic.failures_14d}
              icon={AlertTriangle}
              accent="#ff453a"
              trend={
                episodic.failures_14d > 0
                  ? { value: episodic.failures_14d, positive: false }
                  : undefined
              }
            />
            <KpiCard
              title="Skills"
              value={skills.count}
              icon={Puzzle}
              subtitle={`${failing_skills.length} failing`}
              accent="#30d158"
            />
            <KpiCard
              title="Candidates"
              value={candidates.staged}
              icon={Zap}
              subtitle={`${candidates.graduated} graduated`}
              accent="#ff9f0a"
            />
            <KpiCard
              title="Events/Day"
              value={episodic.count > 0 ? (episodic.count / 14).toFixed(1) : 0}
              icon={Activity}
              accent="#64d2ff"
            />
          </div>

          {/* Main grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Activity sparkline */}
            <div className="lg:col-span-2 rounded-xl border border-border bg-card p-6 animate-fade-in stagger-3">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-sm font-semibold text-foreground">Activity (14 days)</h2>
                <a
                  href="/activity"
                  className="text-xs text-accent hover:text-accent-hover flex items-center gap-1"
                >
                  Details <ArrowRight className="w-3 h-3" />
                </a>
              </div>
              <Sparkline data={daily} />
            </div>

            {/* Harness pie */}
            <div className="rounded-xl border border-border bg-card p-6 animate-fade-in stagger-4">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-sm font-semibold text-foreground">Harness Mix</h2>
                <a
                  href="/harnesses"
                  className="text-xs text-accent hover:text-accent-hover flex items-center gap-1"
                >
                  Details <ArrowRight className="w-3 h-3" />
                </a>
              </div>
              <HarnessPie data={harnessData} />
            </div>
          </div>

          {/* Bottom section */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-6">
            {/* Recent lessons */}
            <div className="rounded-xl border border-border bg-card p-6 animate-fade-in stagger-5">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-sm font-semibold text-foreground">Recent Lessons</h2>
                <a
                  href="/lessons"
                  className="text-xs text-accent hover:text-accent-hover flex items-center gap-1"
                >
                  All lessons <ArrowRight className="w-3 h-3" />
                </a>
              </div>
              {lessons.accepted.length > 0 ? (
                <div className="space-y-2">
                  {lessons.accepted.slice(0, 5).map((l, i) => (
                    <div key={i} className="text-xs text-foreground/80 py-1.5 border-b border-border/50 last:border-0">
                      <span className="text-accent mr-2">•</span>
                      {l.claim.length > 80 ? l.claim.slice(0, 80) + "…" : l.claim}
                      {l.accepted_at && (
                        <span className="text-muted ml-2 text-[10px]">
                          {new Date(l.accepted_at).toLocaleDateString()}
                        </span>
                      )}
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-sm text-muted">No graduated lessons yet</p>
              )}
            </div>

            {/* Skills summary */}
            <div className="rounded-xl border border-border bg-card p-6 animate-fade-in stagger-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-sm font-semibold text-foreground">Skills</h2>
                <a
                  href="/skills"
                  className="text-xs text-accent hover:text-accent-hover flex items-center gap-1"
                >
                  All skills <ArrowRight className="w-3 h-3" />
                </a>
              </div>
              {skills.names.length > 0 ? (
                <div className="flex flex-wrap gap-2">
                  {skills.names.map((name, i) => {
                    const failing = failing_skills.some(([s]) => s === name)
                    return (
                      <span
                        key={i}
                        className={`text-xs px-2.5 py-1 rounded-full border ${
                          failing
                            ? "border-red-accent/30 text-red-accent bg-red-accent/5"
                            : "border-border text-muted bg-card-hover"
                        }`}
                      >
                        {name}
                        {failing && (
                          <span className="ml-1.5 text-red-accent">⚠</span>
                        )}
                      </span>
                    )
                  })}
                </div>
              ) : (
                <p className="text-sm text-muted">No skills loaded</p>
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}