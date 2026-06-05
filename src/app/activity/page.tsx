"use client"

import { useEffect, useState } from "react"
import Nav from "@/components/nav"
import Sparkline from "@/components/sparkline"
import { fetchBrainData } from "@/lib/brain"
import type { BrainData, DailyCount } from "@/lib/types"

function toDailyCounts(data: [string, number][]): DailyCount[] {
  return data.map(([date, count]) => ({ date, count }))
}

export default function ActivityPage() {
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
          <h1 className="text-2xl font-bold text-foreground mb-1">Activity</h1>
          <p className="text-sm text-muted mb-8">Agent event timeline over the last 14 days</p>

          {loading ? (
            <div className="flex items-center justify-center h-64">
              <div className="animate-pulse text-muted text-sm">Loading...</div>
            </div>
          ) : !data ? (
            <p className="text-muted">No activity data available</p>
          ) : (
            <>
              {/* Stats */}
              <div className="grid grid-cols-3 gap-4 mb-8">
                <div className="rounded-xl border border-border bg-card p-5">
                  <p className="text-2xl font-bold text-foreground">{data.episodic.count}</p>
                  <p className="text-xs text-muted">Total Episodes</p>
                </div>
                <div className="rounded-xl border border-border bg-card p-5">
                  <p className="text-2xl font-bold text-foreground">
                    {data.episodic.failures_14d}
                  </p>
                  <p className="text-xs text-muted">Failures (14d)</p>
                </div>
                <div className="rounded-xl border border-border bg-card p-5">
                  <p className="text-2xl font-bold text-foreground">
                    {data.episodic.count > 0
                      ? `${((data.episodic.count - data.episodic.failures_14d) / data.episodic.count * 100).toFixed(0)}%`
                      : "—"}
                  </p>
                  <p className="text-xs text-muted">Success Rate</p>
                </div>
              </div>

              {/* Chart */}
              <div className="rounded-xl border border-border bg-card p-6">
                <h2 className="text-sm font-semibold text-foreground mb-4">
                  Events per Day
                </h2>
                <Sparkline
                  data={toDailyCounts(data.episodic.daily)}
                  height={300}
                />
              </div>
            </>
          )}
        </div>
      </main>
    </div>
  )
}