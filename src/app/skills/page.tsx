"use client"

import { useEffect, useState } from "react"
import Nav from "@/components/nav"
import { fetchBrainData } from "@/lib/brain"
import type { BrainData } from "@/lib/types"
import { AlertTriangle, CheckCircle, Puzzle } from "lucide-react"

export default function SkillsPage() {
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
          <h1 className="text-2xl font-bold text-foreground mb-1">Skills</h1>
          <p className="text-sm text-muted mb-8">
            Loaded skills and failure indicators
          </p>

          {loading ? (
            <div className="flex items-center justify-center h-64">
              <div className="animate-pulse text-muted text-sm">Loading...</div>
            </div>
          ) : !data ? (
            <p className="text-muted">No skill data available</p>
          ) : (
            <>
              {/* Stats */}
              <div className="grid grid-cols-3 gap-4 mb-8">
                <div className="rounded-xl border border-border bg-card p-5">
                  <div className="flex items-center gap-2 mb-2">
                    <Puzzle className="w-4 h-4 text-accent" />
                    <p className="text-xs text-muted">Loaded</p>
                  </div>
                  <p className="text-2xl font-bold text-foreground">{data.skills.count}</p>
                </div>
                <div className="rounded-xl border border-border bg-card p-5">
                  <div className="flex items-center gap-2 mb-2">
                    <CheckCircle className="w-4 h-4 text-green-accent" />
                    <p className="text-xs text-muted">Healthy</p>
                  </div>
                  <p className="text-2xl font-bold text-green-accent">
                    {data.skills.count - data.failing_skills.length}
                  </p>
                </div>
                <div className="rounded-xl border border-border bg-card p-5">
                  <div className="flex items-center gap-2 mb-2">
                    <AlertTriangle className="w-4 h-4 text-red-accent" />
                    <p className="text-xs text-muted">Failing</p>
                  </div>
                  <p className="text-2xl font-bold text-red-accent">{data.failing_skills.length}</p>
                </div>
              </div>

              {/* Skills grid */}
              <div className="rounded-xl border border-border bg-card p-6">
                <h2 className="text-sm font-semibold text-foreground mb-4">All Skills</h2>
                {data.skills.names.length > 0 ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                    {data.skills.names.map((name, i) => {
                      const failing = data.failing_skills.find(([s]) => s === name)
                      return (
                        <div
                          key={i}
                          className={`flex items-center justify-between p-3 rounded-lg border ${
                            failing
                              ? "border-red-accent/20 bg-red-accent/5"
                              : "border-border bg-card-hover"
                          }`}
                        >
                          <span className="text-sm text-foreground">{name}</span>
                          {failing ? (
                            <span className="text-xs text-red-accent flex items-center gap-1">
                              <AlertTriangle className="w-3 h-3" />
                              {failing[1]} failures
                            </span>
                          ) : (
                            <span className="text-xs text-green-accent flex items-center gap-1">
                              <CheckCircle className="w-3 h-3" />
                              OK
                            </span>
                          )}
                        </div>
                      )
                    })}
                  </div>
                ) : (
                  <p className="text-sm text-muted">No skills registered</p>
                )}
              </div>
            </>
          )}
        </div>
      </main>
    </div>
  )
}