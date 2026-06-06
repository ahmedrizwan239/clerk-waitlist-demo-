import { currentUser } from "@clerk/nextjs/server";
import {
  Activity,
  ArrowUpRight,
  Bell,
  FileText,
  GitPullRequest,
  LayoutDashboard,
  MessageSquare,
  Sparkles,
  TrendingUp,
  Users,
  Zap,
} from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Dashboard — Relaymind",
};

const stats = [
  {
    label: "Living briefs",
    value: "12",
    change: "+3 this week",
    trend: "up" as const,
    icon: FileText,
    color: "violet",
  },
  {
    label: "Risk signals",
    value: "3",
    change: "2 resolved today",
    trend: "down" as const,
    icon: Sparkles,
    color: "amber",
  },
  {
    label: "Draft queue",
    value: "5",
    change: "2 ready to ship",
    trend: "up" as const,
    icon: LayoutDashboard,
    color: "emerald",
  },
  {
    label: "Team syncs",
    value: "98%",
    change: "Alignment score",
    trend: "up" as const,
    icon: Users,
    color: "sky",
  },
];

const activity = [
  {
    user: "Ava M.",
    action: "updated the Q2 product brief",
    time: "4m ago",
    icon: FileText,
    dot: "bg-violet-400",
  },
  {
    user: "Relaymind AI",
    action: "flagged scope drift in Payments v3",
    time: "12m ago",
    icon: Sparkles,
    dot: "bg-amber-400",
  },
  {
    user: "James T.",
    action: "merged RFC: Auth token rotation",
    time: "28m ago",
    icon: GitPullRequest,
    dot: "bg-emerald-400",
  },
  {
    user: "Relaymind AI",
    action: "drafted release notes for v2.4.1",
    time: "1h ago",
    icon: Zap,
    dot: "bg-sky-400",
  },
  {
    user: "Sara K.",
    action: "commented on Risk radar: API latency",
    time: "2h ago",
    icon: MessageSquare,
    dot: "bg-pink-400",
  },
];

const quickActions = [
  { label: "New brief", icon: FileText, kbd: "B" },
  { label: "Run sync", icon: Activity, kbd: "S" },
  { label: "View risks", icon: Bell, kbd: "R" },
];

const sparklinePath =
  "M0,32 L8,28 L16,30 L24,22 L32,25 L40,18 L48,20 L56,14 L64,16 L72,10 L80,12 L88,6 L96,8 L104,4 L112,6 L120,2";

const colorMap: Record<string, { bg: string; text: string; ring: string }> = {
  violet: {
    bg: "bg-violet-500/10",
    text: "text-violet-400",
    ring: "ring-violet-500/20",
  },
  amber: {
    bg: "bg-amber-500/10",
    text: "text-amber-400",
    ring: "ring-amber-500/20",
  },
  emerald: {
    bg: "bg-emerald-500/10",
    text: "text-emerald-400",
    ring: "ring-emerald-500/20",
  },
  sky: {
    bg: "bg-sky-500/10",
    text: "text-sky-400",
    ring: "ring-sky-500/20",
  },
};

export default async function DashboardPage() {
  const user = await currentUser();
  const name =
    user?.firstName ??
    user?.username ??
    user?.emailAddresses[0]?.emailAddress ??
    "there";

  const hour = new Date().getHours();
  const greeting =
    hour < 12 ? "Good morning" : hour < 18 ? "Good afternoon" : "Good evening";

  return (
    <div className="mx-auto w-full max-w-6xl px-5 py-10 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="fade-up mb-10 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="mb-1 text-xs font-medium uppercase tracking-widest text-zinc-500">
            {greeting}
          </p>
          <h1 className="text-2xl font-semibold tracking-tight text-zinc-100 sm:text-3xl">
            {name}
          </h1>
          <p className="mt-2 max-w-md text-sm leading-relaxed text-zinc-500">
            Your workspace is 98% aligned. 2 risks need attention.
          </p>
        </div>
        <div className="flex gap-2">
          {quickActions.map((a) => (
            <button
              key={a.label}
              className="group flex items-center gap-2 rounded-lg border border-zinc-800/60 bg-zinc-900/60 px-3.5 py-2 text-xs font-medium text-zinc-400 transition-all hover:border-zinc-700 hover:bg-zinc-800/80 hover:text-zinc-200"
            >
              <a.icon className="h-3.5 w-3.5" />
              {a.label}
              <kbd className="ml-1 hidden rounded border border-zinc-700/50 bg-zinc-800/60 px-1.5 py-0.5 font-mono text-[10px] text-zinc-600 group-hover:text-zinc-500 sm:inline">
                {a.kbd}
              </kbd>
            </button>
          ))}
        </div>
      </div>

      {/* Stats row */}
      <div
        className="fade-up mb-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4"
        style={{ animationDelay: "100ms" }}
      >
        {stats.map((s) => {
          const c = colorMap[s.color];
          return (
            <div
              key={s.label}
              className="group relative overflow-hidden rounded-xl border border-zinc-800/60 bg-zinc-900/40 p-5 transition-colors hover:border-zinc-700/60"
            >
              <div className="flex items-start justify-between">
                <div
                  className={`flex h-9 w-9 items-center justify-center rounded-lg ring-1 ${c.bg} ${c.text} ${c.ring}`}
                >
                  <s.icon className="h-4 w-4" />
                </div>
                <ArrowUpRight className="h-4 w-4 text-zinc-700 transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-zinc-500" />
              </div>
              <p className="mt-4 text-2xl font-semibold tracking-tight text-zinc-100">
                {s.value}
              </p>
              <p className="mt-0.5 text-xs text-zinc-500">{s.label}</p>
              <p
                className={`mt-2 text-[11px] font-medium ${s.trend === "up" ? "text-emerald-400/80" : "text-amber-400/80"}`}
              >
                {s.change}
              </p>
            </div>
          );
        })}
      </div>

      {/* Main content grid */}
      <div
        className="fade-up grid gap-6 lg:grid-cols-5"
        style={{ animationDelay: "200ms" }}
      >
        {/* Activity chart area */}
        <div className="rounded-xl border border-zinc-800/60 bg-zinc-900/40 p-6 lg:col-span-3">
          <div className="mb-5 flex items-center justify-between">
            <div>
              <h2 className="text-sm font-semibold text-zinc-200">
                Alignment trend
              </h2>
              <p className="mt-0.5 text-xs text-zinc-500">
                Cross-team sync score, last 14 days
              </p>
            </div>
            <div className="flex items-center gap-1.5 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-2.5 py-1">
              <TrendingUp className="h-3 w-3 text-emerald-400" />
              <span className="text-[11px] font-medium text-emerald-400">
                +12%
              </span>
            </div>
          </div>

          {/* Sparkline SVG */}
          <div className="relative h-32 w-full overflow-hidden rounded-lg bg-zinc-950/50 p-4">
            <svg
              viewBox="0 0 120 36"
              fill="none"
              className="h-full w-full"
              preserveAspectRatio="none"
            >
              <defs>
                <linearGradient id="spark-grad" x1="0" y1="0" x2="0" y2="1">
                  <stop
                    offset="0%"
                    stopColor="rgb(139,92,246)"
                    stopOpacity="0.3"
                  />
                  <stop
                    offset="100%"
                    stopColor="rgb(139,92,246)"
                    stopOpacity="0"
                  />
                </linearGradient>
              </defs>
              <path
                d={sparklinePath + " L120,2 L120,36 L0,36 Z"}
                fill="url(#spark-grad)"
              />
              <path
                d={sparklinePath}
                stroke="rgb(139,92,246)"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <circle cx="120" cy="2" r="2.5" fill="rgb(139,92,246)" />
              <circle
                cx="120"
                cy="2"
                r="5"
                fill="rgb(139,92,246)"
                opacity="0.2"
              />
            </svg>

            {/* Subtle grid lines */}
            <div className="pointer-events-none absolute inset-4 flex flex-col justify-between">
              {[...Array(4)].map((_, i) => (
                <div key={i} className="h-px w-full bg-zinc-800/40" />
              ))}
            </div>
          </div>

          {/* Mini metric row */}
          <div className="mt-4 grid grid-cols-3 gap-4">
            {[
              { label: "Avg. sync time", value: "1.2s" },
              { label: "Docs processed", value: "847" },
              { label: "Conflicts auto-resolved", value: "23" },
            ].map((m) => (
              <div
                key={m.label}
                className="rounded-lg bg-zinc-950/50 px-3 py-2.5"
              >
                <p className="text-lg font-semibold text-zinc-200">{m.value}</p>
                <p className="text-[11px] text-zinc-600">{m.label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Activity feed */}
        <div className="rounded-xl border border-zinc-800/60 bg-zinc-900/40 p-6 lg:col-span-2">
          <div className="mb-5 flex items-center justify-between">
            <h2 className="text-sm font-semibold text-zinc-200">
              Recent activity
            </h2>
            <button className="text-[11px] font-medium text-zinc-500 transition-colors hover:text-zinc-300">
              View all
            </button>
          </div>

          <div className="space-y-0">
            {activity.map((item, i) => (
              <div key={i} className="group relative flex gap-3 py-3">
                {/* Timeline connector */}
                {i < activity.length - 1 && (
                  <div className="absolute left-[11px] top-10 h-[calc(100%-16px)] w-px bg-zinc-800/60" />
                )}
                <div className="relative z-10 mt-0.5 shrink-0">
                  <div
                    className={`h-[9px] w-[9px] rounded-full ${item.dot} ring-2 ring-zinc-900`}
                  />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-xs leading-relaxed text-zinc-400">
                    <span className="font-medium text-zinc-200">
                      {item.user}
                    </span>{" "}
                    {item.action}
                  </p>
                  <p className="mt-0.5 text-[11px] text-zinc-600">
                    {item.time}
                  </p>
                </div>
                <item.icon className="mt-0.5 h-3.5 w-3.5 shrink-0 text-zinc-700 transition-colors group-hover:text-zinc-500" />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom row: connected integrations */}
      <div
        className="fade-up mt-6 rounded-xl border border-zinc-800/60 bg-zinc-900/40 p-6"
        style={{ animationDelay: "300ms" }}
      >
        <div className="mb-4 flex items-center justify-between">
          <div>
            <h2 className="text-sm font-semibold text-zinc-200">
              Connected sources
            </h2>
            <p className="mt-0.5 text-xs text-zinc-500">
              Relaymind pulls context from these integrations
            </p>
          </div>
          <button className="rounded-lg border border-zinc-800/60 bg-zinc-900/60 px-3 py-1.5 text-xs font-medium text-zinc-400 transition-all hover:border-zinc-700 hover:text-zinc-200">
            + Add source
          </button>
        </div>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {[
            {
              name: "GitHub",
              status: "Synced",
              detail: "14 repos",
              active: true,
            },
            {
              name: "Notion",
              status: "Synced",
              detail: "3 workspaces",
              active: true,
            },
            {
              name: "Jira",
              status: "Synced",
              detail: "2 projects",
              active: true,
            },
            {
              name: "Slack",
              status: "Pending",
              detail: "Connect to enable",
              active: false,
            },
          ].map((src) => (
            <div
              key={src.name}
              className={`flex items-center gap-3 rounded-lg border px-4 py-3 ${
                src.active
                  ? "border-zinc-800/60 bg-zinc-950/40"
                  : "border-dashed border-zinc-800/40 bg-transparent"
              }`}
            >
              <div
                className={`h-2 w-2 rounded-full ${src.active ? "bg-emerald-400" : "bg-zinc-700"}`}
              />
              <div className="min-w-0 flex-1">
                <p
                  className={`text-xs font-medium ${src.active ? "text-zinc-200" : "text-zinc-500"}`}
                >
                  {src.name}
                </p>
                <p className="text-[11px] text-zinc-600">{src.detail}</p>
              </div>
              <span
                className={`text-[10px] font-medium ${src.active ? "text-emerald-400/70" : "text-zinc-600"}`}
              >
                {src.status}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
