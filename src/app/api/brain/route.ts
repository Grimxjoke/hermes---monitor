import { NextResponse } from "next/server"
import { execSync } from "child_process"

export const dynamic = "force-dynamic"

export async function GET() {
  try {
    const agentRoot = process.env.AGENT_ROOT || process.cwd().replace(/\/hermes-monitor\/?$/, "")
    const raw = execSync(
      `python3 "${agentRoot}/.agent/tools/show.py" --json 2>/dev/null`,
      { encoding: "utf-8", timeout: 10000, cwd: agentRoot }
    ).trim()
    const data = JSON.parse(raw)
    return NextResponse.json(data)
  } catch {
    try {
      const data = JSON.parse(
        require("fs").readFileSync(
          require("path").join(process.cwd(), "public", "data", "brain.json"),
          "utf-8"
        )
      )
      return NextResponse.json(data)
    } catch {
      return NextResponse.json({ error: "No brain data available" }, { status: 503 })
    }
  }
}