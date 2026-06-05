"use client"

import { useEffect, useState } from "react"
import Nav from "@/components/nav"
import { fetchBrainData } from "@/lib/brain"
import type { BrainData } from "@/lib/types"

export default function LessonsPage() {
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
          <h1 className="text-2xl font-bold text-foreground mb-1">Lessons</h1>
          <p className="text-sm text-muted mb-8">
            Graduated lessons and candidate review queue
          </p>

          {loading ? (
            <div className="flex items-center justify-center h-64">
              <div className="animate-pulse text-muted text-sm">Loading...</div>
            </div>
          ) : !data ? (
            <p className="text-muted">No lesson data available</p>
          ) : (
            <>
              {/* Stats */}
              <div className="grid grid-cols-4 gap-4 mb-8">
                <div className="rounded-xl border border-border bg-card p-5">
                  <p className="text-2xl font-bold text-foreground">{data.lessons.count}</p>
                  <p className="text-xs text-muted">Total</p>
                </div>
                <div className="rounded-xl border border-border bg-card p-5">
                  <p className="text-2xl font-bold text-blue-accent">{data.lessons.accepted.length}</p>
                  <p className="text-xs text-muted">Accepted</p>
                </div>
                <div className="rounded-xl border border-border bg-card p-5">
                  <p className="text-2xl font-bold text-orange-accent">{data.lessons.provisional}</p>
                  <p className="text-xs text-muted">Provisional</p>
                </div>
                <div className="rounded-xl border border-border bg-card p-5">
                  <p className="text-2xl font-bold text-green-accent">{data.candidates.graduated}</p>
                  <p className="text-xs text-muted">Graduated</p>
                </div>
              </div>

              {/* Candidates */}
              <div className="rounded-xl border border-border bg-card p-6 mb-6">
                <h2 className="text-sm font-semibold text-foreground mb-4">Review Queue</h2>
                <div className="flex gap-4">
                  <div className="flex-1 p-4 rounded-lg bg-card-hover text-center">
                    <p className="text-lg font-bold text-orange-accent">{data.candidates.staged}</p>
                    <p className="text-xs text-muted">Staged</p>
                  </div>
                  <div className="flex-1 p-4 rounded-lg bg-card-hover text-center">
                    <p className="text-lg font-bold text-green-accent">{data.candidates.graduated}</p>
                    <p className="text-xs text-muted">Graduated</p>
                  </div>
                  <div className="flex-1 p-4 rounded-lg bg-card-hover text-center">
                    <p className="text-lg font-bold text-red-accent">{data.candidates.rejected}</p>
                    <p className="text-xs text-muted">Rejected</p>
                  </div>
                </div>
              </div>

              {/* Accepted lessons */}
              <div className="rounded-xl border border-border bg-card p-6">
                <h2 className="text-sm font-semibold text-foreground mb-4">Accepted Lessons</h2>
                {data.lessons.accepted.length > 0 ? (
                  <div className="space-y-1">
                    {data.lessons.accepted.map((l, i) => (
                      <div
                        key={i}
                        className="flex items-start gap-3 py-3 px-4 rounded-lg hover:bg-card-hover transition-colors"
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-accent mt-1.5 shrink-0" />
                        <div className="flex-1 min-w-0">
                          <p className="text-sm text-foreground">{l.claim}</p>
                          {l.rationale && (
                            <p className="text-xs text-muted mt-1">{l.rationale}</p>
                          )}
                        </div>
                        {l.accepted_at && (
                          <span className="text-xs text-muted shrink-0">
                            {new Date(l.accepted_at).toLocaleDateString()}
                          </span>
                        )}
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-sm text-muted">No accepted lessons yet</p>
                )}
              </div>
            </>
          )}
        </div>
      </main>
    </div>
  )
}