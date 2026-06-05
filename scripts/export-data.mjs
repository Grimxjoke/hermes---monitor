/**
 * Export brain data to public/data/ for Vercel static deployment.
 * Run: node scripts/export-data.mjs
 */
import { execSync } from "child_process"
import { writeFileSync, existsSync } from "fs"
import { join, dirname } from "path"
import { fileURLToPath } from "url"

const __dirname = dirname(fileURLToPath(import.meta.url))
const root = join(__dirname, "..")
const agentRoot = process.env.AGENT_ROOT || join(root, "..")

const outDir = join(root, "public", "data")

try {
  console.log(`Reading brain data from ${agentRoot}/.agent/ ...`)
  const raw = execSync(
    `python3 "${join(agentRoot, ".agent/tools/show.py")}" --json 2>/dev/null`,
    { encoding: "utf-8", timeout: 10000, cwd: agentRoot }
  ).trim()

  const data = JSON.parse(raw)
  writeFileSync(join(outDir, "brain.json"), JSON.stringify(data, null, 2))
  console.log("✅ Exported brain.json")
} catch (err) {
  console.error("Failed to export brain data:", err.message)
  console.log("Creating placeholder...")
  writeFileSync(
    join(outDir, "brain.json"),
    JSON.stringify({
      episodic: { count: 0, size: 0, failures_14d: 0, latest: null, daily: [] },
      candidates: { staged: 0, graduated: 0, rejected: 0 },
      lessons: { count: 0, provisional: 0, accepted: [], from_md_fallback: false },
      skills: { count: 0, names: [] },
      last_dream_cycle: null,
      failing_skills: [],
      version: "",
    }, null, 2)
  )
  console.log("✅ Created placeholder brain.json")
}

console.log("Done. Run 'npm run build' to deploy.")