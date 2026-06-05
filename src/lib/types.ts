export interface BrainData {
  episodic: EpisodicStats
  candidates: CandidateStats
  lessons: LessonStats
  skills: SkillStats
  last_dream_cycle: string | null
  failing_skills: [string, number][]
  version: string
}

export interface EpisodicStats {
  count: number
  size: number
  failures_14d: number
  latest: string | null
  daily: [string, number][]
}

export interface CandidateStats {
  staged: number
  graduated: number
  rejected: number
}

export interface LessonEntry {
  claim: string
  status: string
  accepted_at?: string
  rationale?: string
  id?: string
}

export interface LessonStats {
  count: number
  provisional: number
  accepted: LessonEntry[]
  from_md_fallback: boolean
}

export interface SkillStats {
  count: number
  names: string[]
}

export interface DailyCount {
  date: string
  count: number
}

export interface ActivitySummary {
  events_per_day: number
  failures_14d: number
  success_rate: number
}

export interface HarnessData {
  harness: string
  agent_events: number
  cron_runs: number
  successes: number
  errors: number
  tokens_total_estimate: number
  cost_estimate_usd: number
  active_agents: number
}

export interface NavItem {
  label: string
  href: string
  icon: string
}