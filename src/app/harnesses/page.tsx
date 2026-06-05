"use client"

import { useEffect, useState } from "react"
import Nav from "@/components/nav"
import HarnessPie from "@/components/harness-pie"
import { fetchBrainData } from "@/lib/brain"
import type { BrainData, HarnessData } from "@/lib/types"

export default function HarnessesPage() {
  const [data, setData] = useState<BrainData | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchBrainData().then((d) => {
      setData(d)
      setLoading(false)
    })
  }, [])

  return (
    <div className="flex h-screen">
      <Nav />
      <main className="flex-1 ml-56 overflow-y-auto">
        <div className="px-8 py-8 max-w-5xl mx-auto">
          <h1 className="text-2xl font-bold text-foreground mb-1">Harnesses</h1>
          <p className="text-sm text-muted mb-8">Agent harness distribution and activity</p>

          {loading ? (
            <div className="flex items-center justify-center h-64">
              <div className="animate-pulse text-muted text-sm">Loading...</div>
            </div>
          ) : !data ? (
            <p className="text-muted">No harness data available</p>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="rounded-xl border border-border bg-card p-6">
                <h2 className="text-sm font-semibold text-foreground mb-4">Distribution</h2>
                <HarnessPie
                  data={[
                    {
                      harness: "opencode",
                      agent_events: data.episodic.count,
                      cron_runs: 0,
                      successes: data.episodic.count - data.episodic.failures_14d,
                      errors: data.episodic.failures_14d,
                      tokens_total_estimate: 0,
                      cost_estimate_usd: 0,
                      active_agents: 1,
                    },
                    {
                      harness: "hermes",
                      agent_events: 0,
                      cron_runs: 0,
                      successes: 0,
                      errors: 0,
                      tokens_total_estimate: 0,
                      cost_estimate_usd: 0,
                      active_agents: 0,
                    },
                  ]}
                />
              </div>

              <div className="rounded-xl border border-border bg-card p-6">
                <h2 className="text-sm font-semibold text-foreground mb-4">Activity by Harness</h2>
                <p className="text-muted text-sm">Connected via ACP</p>
                <div className="mt-4 space-y-3">
                  <div className="flex items-center justify-between py-2 px-3 rounded-lg bg-card-hover">
                    <div className="flex items-center gap-2">
                      <span className="w-2.5 h-2.5 rounded-full bg-accent" />
                      <span className="text-sm text-foreground">opencode</span>
                    </div>
                    <span className="text-sm font-medium text-foreground">
                      {data.episodic.count} events
                    </span>
                  </div>
                  <div className="flex items-center justify-between py-2 px-3 rounded-lg bg-card-hover opacity-60">
                    <div className="flex items-center gap-2">
                      <span className="w-2.5 h-2.5 rounded-full bg-blue-accent" />
                      <span className="text-sm text-foreground">hermes</span>
                    </div>
                    <span className="text-sm text-muted">Waiting for connection...</span>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  )
}