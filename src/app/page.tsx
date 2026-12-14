"use client"

import { useState, useEffect } from "react"
import {
  staff,
  appointments,
  inventory,
  tasks,
  rooms,
} from "@/lib/mock-data"
import { generateBriefing } from "@/lib/ai-briefing"

const statusColors = {
  "on-floor": "bg-emerald-500",
  break: "bg-amber-500",
  "off-today": "bg-zinc-400",
  "arriving-soon": "bg-sky-500",
} as const

const priorityColors = {
  high: "text-red-400 bg-red-950/50 border-red-900/50",
  medium: "text-amber-400 bg-amber-950/50 border-amber-900/50",
  low: "text-zinc-400 bg-zinc-800/50 border-zinc-700/50",
} as const

const severityStyles = {
  critical: "bg-red-950/60 border-red-800/40 text-red-200",
  warning: "bg-amber-950/60 border-amber-800/40 text-amber-200",
  info: "bg-sky-950/60 border-sky-800/40 text-sky-200",
  positive: "bg-emerald-950/60 border-emerald-800/40 text-emerald-200",
} as const

const roomStatusStyles = {
  ready: "bg-emerald-500/20 text-emerald-400 border-emerald-700/30",
  "in-use": "bg-sky-500/20 text-sky-400 border-sky-700/30",
  turnover: "bg-amber-500/20 text-amber-400 border-amber-700/30",
  maintenance: "bg-red-500/20 text-red-400 border-red-700/30",
} as const

export default function Dashboard() {
  const [todayDate, setTodayDate] = useState("")
  useEffect(() => {
    setTodayDate(
      new Date().toLocaleDateString("en-US", {
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric",
      })
    )
  }, [])

  const { summary, insights } = generateBriefing(
    appointments,
    inventory,
    tasks,
    staff,
    rooms
  )
  const [taskList, setTaskList] = useState(tasks)
  const [activeTab, setActiveTab] = useState<
    "tasks" | "inventory" | "rooms"
  >("tasks")

  function toggleTask(id: string) {
    setTaskList((prev) =>
      prev.map((t) =>
        t.id === id
          ? { ...t, status: t.status === "done" ? "pending" : "done" }
          : t
      )
    )
  }

  const pendingTasks = taskList.filter((t) => t.status !== "done")
  const doneTasks = taskList.filter((t) => t.status === "done")

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100">
      {/* Header */}
      <header className="border-b border-zinc-800 bg-zinc-950/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-600 to-teal-700 flex items-center justify-center text-lg font-bold">
              CR
            </div>
            <div>
              <h1 className="text-lg font-semibold tracking-tight">
                Creek Retreat
              </h1>
              <p className="text-xs text-zinc-500">
                Serenbe, GA · Front Desk Dashboard
              </p>
            </div>
          </div>
          <div className="text-right">
            <p className="text-sm font-medium text-zinc-300">
              {todayDate}
            </p>
            <p className="text-xs text-zinc-500">
              {appointments.length} appointments · {staff.filter((s) => s.status !== "off-today").length} staff on
            </p>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-6 space-y-6">
        {/* AI Briefing Panel */}
        <section className="rounded-2xl border border-zinc-800 bg-gradient-to-br from-zinc-900 to-zinc-950 overflow-hidden">
          <div className="px-6 py-4 border-b border-zinc-800/60 flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-violet-600/20 flex items-center justify-center">
              <span className="text-violet-400 text-sm">✦</span>
            </div>
            <div>
              <h2 className="text-sm font-semibold text-zinc-200">
                Morning Briefing
              </h2>
              <p className="text-xs text-zinc-500">
                AI-generated daily summary
              </p>
            </div>
          </div>
          <div className="px-6 py-5">
            <p className="text-sm text-zinc-300 leading-relaxed mb-5">
              {summary}
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {insights.map((insight, i) => (
                <div
                  key={i}
                  className={`rounded-xl border px-4 py-3 ${severityStyles[insight.severity]}`}
                >
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-base">{insight.icon}</span>
                    <span className="text-xs font-semibold uppercase tracking-wider opacity-80">
                      {insight.label}
                    </span>
                  </div>
                  <p className="text-xs leading-relaxed opacity-90">
                    {insight.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Staff Strip */}
        <section>
          <h2 className="text-xs font-semibold uppercase tracking-wider text-zinc-500 mb-3">
            Staff Today
          </h2>
          <div className="flex gap-3 overflow-x-auto pb-1">
            {staff.map((s) => (
              <div
                key={s.name}
                className="flex-shrink-0 rounded-xl border border-zinc-800 bg-zinc-900/60 px-4 py-3 min-w-[180px]"
              >
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-9 h-9 rounded-full bg-zinc-800 flex items-center justify-center text-xs font-bold text-zinc-400">
                    {s.avatar}
                  </div>
                  <div>
                    <p className="text-sm font-medium text-zinc-200">
                      {s.name}
                    </p>
                    <p className="text-xs text-zinc-500">{s.role}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <div
                    className={`w-2 h-2 rounded-full ${statusColors[s.status]}`}
                  />
                  <span className="text-xs text-zinc-400">
                    {s.status.replace(/-/g, " ")} · {s.schedule}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Appointments Timeline */}
        <section>
          <h2 className="text-xs font-semibold uppercase tracking-wider text-zinc-500 mb-3">
            Today&apos;s Appointments
          </h2>
          <div className="rounded-2xl border border-zinc-800 bg-zinc-900/40 overflow-hidden">
            <div className="divide-y divide-zinc-800/60">
              {appointments.map((appt, i) => (
                <div
                  key={i}
                  className="px-5 py-3.5 flex items-center gap-4 hover:bg-zinc-800/30 transition-colors"
                >
                  <div className="w-16 text-right flex-shrink-0">
                    <span className="text-sm font-mono text-zinc-400">
                      {appt.time}
                    </span>
                  </div>
                  <div className="w-px h-8 bg-zinc-700/50" />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-medium text-zinc-200 truncate">
                        {appt.client}
                      </span>
                      {appt.isVip && (
                        <span className="text-[10px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded bg-amber-500/20 text-amber-400 border border-amber-700/30">
                          VIP
                        </span>
                      )}
                      {appt.isFirstVisit && (
                        <span className="text-[10px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded bg-sky-500/20 text-sky-400 border border-sky-700/30">
                          New
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-zinc-500 truncate">
                      {appt.service} · {appt.duration} min · {appt.provider}
                    </p>
                    {appt.notes && (
                      <p className="text-xs text-amber-400/80 mt-0.5">
                        📝 {appt.notes}
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Tabbed Section: Tasks / Inventory / Rooms */}
        <section>
          <div className="flex gap-1 mb-4 bg-zinc-900/60 rounded-xl p-1 w-fit border border-zinc-800">
            {(["tasks", "inventory", "rooms"] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-4 py-2 rounded-lg text-xs font-semibold uppercase tracking-wider transition-all ${
                  activeTab === tab
                    ? "bg-zinc-700/60 text-zinc-100"
                    : "text-zinc-500 hover:text-zinc-300"
                }`}
              >
                {tab === "tasks"
                  ? `Tasks (${pendingTasks.length})`
                  : tab === "inventory"
                    ? `Inventory (${inventory.filter((i) => i.status !== "ok").length} alerts)`
                    : `Rooms (${rooms.length})`}
              </button>
            ))}
          </div>

          {activeTab === "tasks" && (
            <div className="space-y-2">
              {pendingTasks
                .sort((a, b) => {
                  const order = { high: 0, medium: 1, low: 2 }
                  return order[a.priority] - order[b.priority]
                })
                .map((task) => (
                  <div
                    key={task.id}
                    className="rounded-xl border border-zinc-800 bg-zinc-900/40 px-5 py-3.5 flex items-center gap-4 hover:bg-zinc-800/30 transition-colors"
                  >
                    <button
                      onClick={() => toggleTask(task.id)}
                      className="w-5 h-5 rounded-md border-2 border-zinc-600 hover:border-emerald-500 transition-colors flex-shrink-0"
                    />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm text-zinc-200">{task.title}</p>
                      <div className="flex items-center gap-3 mt-1">
                        <span className="text-xs text-zinc-500">
                          {task.assignee}
                        </span>
                        {task.dueBy && (
                          <span className="text-xs text-zinc-500">
                            Due {task.dueBy}
                          </span>
                        )}
                      </div>
                    </div>
                    <span
                      className={`text-[10px] font-bold uppercase tracking-wider px-2 py-1 rounded-lg border ${priorityColors[task.priority]}`}
                    >
                      {task.priority}
                    </span>
                  </div>
                ))}
              {doneTasks.length > 0 && (
                <div className="pt-3">
                  <p className="text-xs text-zinc-600 uppercase tracking-wider mb-2">
                    Completed ({doneTasks.length})
                  </p>
                  {doneTasks.map((task) => (
                    <div
                      key={task.id}
                      className="rounded-xl border border-zinc-800/40 bg-zinc-900/20 px-5 py-3 flex items-center gap-4 opacity-50"
                    >
                      <button
                        onClick={() => toggleTask(task.id)}
                        className="w-5 h-5 rounded-md border-2 border-emerald-600 bg-emerald-600 flex items-center justify-center flex-shrink-0"
                      >
                        <svg
                          className="w-3 h-3 text-white"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                          strokeWidth={3}
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M5 13l4 4L19 7"
                          />
                        </svg>
                      </button>
                      <p className="text-sm text-zinc-500 line-through">
                        {task.title}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {activeTab === "inventory" && (
            <div className="rounded-2xl border border-zinc-800 bg-zinc-900/40 overflow-hidden">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-zinc-800/60">
                    <th className="text-left px-5 py-3 text-xs font-semibold uppercase tracking-wider text-zinc-500">
                      Item
                    </th>
                    <th className="text-left px-5 py-3 text-xs font-semibold uppercase tracking-wider text-zinc-500">
                      Category
                    </th>
                    <th className="text-center px-5 py-3 text-xs font-semibold uppercase tracking-wider text-zinc-500">
                      Stock
                    </th>
                    <th className="text-center px-5 py-3 text-xs font-semibold uppercase tracking-wider text-zinc-500">
                      Par
                    </th>
                    <th className="text-center px-5 py-3 text-xs font-semibold uppercase tracking-wider text-zinc-500">
                      Status
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-800/40">
                  {[...inventory]
                    .sort((a, b) => {
                      const order = {
                        critical: 0,
                        low: 1,
                        "reorder-placed": 2,
                        ok: 3,
                      }
                      return order[a.status] - order[b.status]
                    })
                    .map((item, i) => (
                      <tr
                        key={i}
                        className="hover:bg-zinc-800/30 transition-colors"
                      >
                        <td className="px-5 py-3">
                          <span className="text-zinc-200">{item.name}</span>
                        </td>
                        <td className="px-5 py-3">
                          <span className="text-xs text-zinc-500 capitalize">
                            {item.category}
                          </span>
                        </td>
                        <td className="px-5 py-3 text-center">
                          <span
                            className={
                              item.status === "critical"
                                ? "text-red-400 font-semibold"
                                : item.status === "low"
                                  ? "text-amber-400"
                                  : "text-zinc-300"
                            }
                          >
                            {item.currentStock}
                          </span>
                          <span className="text-zinc-600 ml-1 text-xs">
                            {item.unit}
                          </span>
                        </td>
                        <td className="px-5 py-3 text-center text-zinc-500">
                          {item.parLevel}
                        </td>
                        <td className="px-5 py-3 text-center">
                          <span
                            className={`text-[10px] font-bold uppercase tracking-wider px-2 py-1 rounded-lg ${
                              item.status === "critical"
                                ? "bg-red-950/50 text-red-400"
                                : item.status === "low"
                                  ? "bg-amber-950/50 text-amber-400"
                                  : item.status === "reorder-placed"
                                    ? "bg-sky-950/50 text-sky-400"
                                    : "bg-emerald-950/50 text-emerald-400"
                            }`}
                          >
                            {item.status.replace("-", " ")}
                          </span>
                        </td>
                      </tr>
                    ))}
                </tbody>
              </table>
            </div>
          )}

          {activeTab === "rooms" && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
              {rooms.map((room, i) => (
                <div
                  key={i}
                  className={`rounded-xl border px-5 py-4 ${roomStatusStyles[room.status]}`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="text-sm font-semibold">{room.name}</h3>
                    <span className="text-[10px] font-bold uppercase tracking-wider">
                      {room.status.replace("-", " ")}
                    </span>
                  </div>
                  {room.currentService && (
                    <p className="text-xs opacity-80 mb-1">
                      Current: {room.currentService}
                    </p>
                  )}
                  {room.nextAvailable && (
                    <p className="text-xs opacity-60">
                      Next available: {room.nextAvailable}
                    </p>
                  )}
                </div>
              ))}
            </div>
          )}
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-zinc-800 mt-12">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <p className="text-xs text-zinc-600">
            Creek Retreat at Serenbe · 11134 Serenbe Ln Suite 100,
            Chattahoochee Hills, GA
          </p>
          <p className="text-xs text-zinc-600">
            Dashboard prototype · Mock data
          </p>
        </div>
      </footer>
    </div>
  )
}
