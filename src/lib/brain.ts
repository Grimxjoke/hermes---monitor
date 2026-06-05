import type { BrainData } from "./types"

const BASE = typeof window !== "undefined" ? "" : "http://localhost:3000"

export async function fetchBrainData(): Promise<BrainData | null> {
  try {
    const res = await fetch(`${BASE}/api/brain`, { cache: "no-store" })
    if (!res.ok) return null
    return res.json()
  } catch {
    return null
  }
}