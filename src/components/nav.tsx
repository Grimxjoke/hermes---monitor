"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import {
  LayoutDashboard,
  Activity,
  BookOpen,
  Cpu,
  Puzzle,
  GitBranch,
} from "lucide-react"
import type { LucideIcon } from "lucide-react"

const navItems: { label: string; href: string; icon: LucideIcon }[] = [
  { label: "Overview", href: "/", icon: LayoutDashboard },
  { label: "Activity", href: "/activity", icon: Activity },
  { label: "Harnesses", href: "/harnesses", icon: Cpu },
  { label: "Lessons", href: "/lessons", icon: BookOpen },
  { label: "Skills", href: "/skills", icon: Puzzle },
]

export default function Nav() {
  const pathname = usePathname()

  return (
    <aside className="fixed left-0 top-0 z-40 h-screen w-56 border-r border-border bg-sidebar flex flex-col">
      <div className="flex items-center gap-3 px-5 h-16 border-b border-border">
        <div className="w-8 h-8 rounded-lg bg-accent flex items-center justify-center">
          <Cpu className="w-4 h-4 text-white" />
        </div>
        <div>
          <h1 className="text-sm font-semibold text-foreground">Hermes Monitor</h1>
          <p className="text-[11px] text-muted">agentic-stack</p>
        </div>
      </div>

      <nav className="flex-1 py-4 px-3 space-y-1">
        {navItems.map((item) => {
          const active = pathname === item.href
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all ${
                active
                  ? "bg-accent/10 text-accent"
                  : "text-muted hover:text-foreground hover:bg-card"
              }`}
            >
              <item.icon className="w-4 h-4" />
              {item.label}
            </Link>
          )
        })}
      </nav>

      <div className="p-4 border-t border-border">
        <a
          href="https://github.com/bjesuiter/hermes-monitor"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 text-xs text-muted hover:text-foreground transition-colors"
        >
          <GitBranch className="w-3.5 h-3.5" />
          hermes-monitor
        </a>
      </div>
    </aside>
  )
}