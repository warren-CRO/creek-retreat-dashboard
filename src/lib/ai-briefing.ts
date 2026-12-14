import {
  type Appointment,
  type InventoryItem,
  type Task,
  type StaffMember,
  type RoomStatus,
} from "./mock-data"

interface BriefingInsight {
  icon: string
  label: string
  detail: string
  severity: "info" | "warning" | "critical" | "positive"
}

export function generateBriefing(
  appointments: Appointment[],
  inventory: InventoryItem[],
  tasks: Task[],
  staff: StaffMember[],
  rooms: RoomStatus[]
): { summary: string; insights: BriefingInsight[] } {
  const insights: BriefingInsight[] = []

  const criticalItems = inventory.filter((i) => i.status === "critical")
  const lowItems = inventory.filter((i) => i.status === "low")
  const firstVisits = appointments.filter((a) => a.isFirstVisit)
  const vips = appointments.filter((a) => a.isVip)
  const highTasks = tasks.filter(
    (t) => t.priority === "high" && t.status !== "done"
  )
  const activeStaff = staff.filter((s) => s.status !== "off-today")
  const roomsReady = rooms.filter((r) => r.status === "ready")

  if (criticalItems.length > 0) {
    insights.push({
      icon: "🔴",
      label: "Critical Stock",
      detail: `${criticalItems.length} item${criticalItems.length > 1 ? "s" : ""} at critical levels: ${criticalItems.map((i) => i.name.split(" – ")[0]).join(", ")}. Reorder before afternoon appointments.`,
      severity: "critical",
    })
  }

  if (lowItems.length > 0) {
    insights.push({
      icon: "🟡",
      label: "Low Stock Watch",
      detail: `${lowItems.length} item${lowItems.length > 1 ? "s" : ""} running low: ${lowItems.map((i) => `${i.name.split(" – ")[0]} (${i.currentStock}/${i.parLevel} ${i.unit})`).join(", ")}.`,
      severity: "warning",
    })
  }

  if (firstVisits.length > 0) {
    insights.push({
      icon: "👋",
      label: "First Visits Today",
      detail: firstVisits
        .map(
          (a) =>
            `${a.client} at ${a.time} for ${a.service}${a.notes ? ` (${a.notes})` : ""}`
        )
        .join("; "),
      severity: "info",
    })
  }

  if (vips.length > 0) {
    insights.push({
      icon: "⭐",
      label: "VIP Clients",
      detail: vips
        .map(
          (a) =>
            `${a.client} at ${a.time}${a.notes ? ` – ${a.notes}` : ""}`
        )
        .join("; "),
      severity: "positive",
    })
  }

  if (highTasks.length > 0) {
    insights.push({
      icon: "⚡",
      label: "Priority Tasks",
      detail: `${highTasks.length} high-priority task${highTasks.length > 1 ? "s" : ""} need attention before noon.`,
      severity: "warning",
    })
  }

  const arrivingSoon = staff.filter((s) => s.status === "arriving-soon")
  if (arrivingSoon.length > 0) {
    insights.push({
      icon: "🕐",
      label: "Arriving Soon",
      detail: arrivingSoon
        .map((s) => `${s.name} (${s.role}) starts at ${s.schedule.split(" – ")[0]}`)
        .join("; "),
      severity: "info",
    })
  }

  const utilization = Math.round(
    (rooms.filter((r) => r.status === "in-use").length / rooms.length) * 100
  )
  insights.push({
    icon: utilization > 70 ? "🟢" : "🔵",
    label: "Room Utilization",
    detail: `${utilization}% occupied right now. ${roomsReady.length} room${roomsReady.length !== 1 ? "s" : ""} ready for walk-ins.`,
    severity: utilization > 80 ? "warning" : "positive",
  })

  const summary = buildSummary(
    appointments,
    criticalItems,
    firstVisits,
    vips,
    highTasks,
    activeStaff
  )

  return { summary, insights }
}

function buildSummary(
  appointments: Appointment[],
  criticalItems: InventoryItem[],
  firstVisits: Appointment[],
  vips: Appointment[],
  highTasks: Task[],
  activeStaff: StaffMember[]
): string {
  const parts: string[] = []

  parts.push(
    `Today's schedule has ${appointments.length} appointments across ${activeStaff.length} providers.`
  )

  if (vips.length > 0) {
    parts.push(
      `${vips.length} VIP client${vips.length > 1 ? "s" : ""} on the books today.`
    )
  }

  if (firstVisits.length > 0) {
    parts.push(
      `${firstVisits.length} first-time visit${firstVisits.length > 1 ? "s" : ""} — make sure welcome kits and intake forms are ready.`
    )
  }

  if (criticalItems.length > 0) {
    parts.push(
      `Heads up: ${criticalItems.length} inventory item${criticalItems.length > 1 ? "s are" : " is"} at critical stock. The ${criticalItems[0].name.split(" – ")[0]} needs an emergency reorder — only ${criticalItems[0].currentStock} ${criticalItems[0].unit} left and you have treatments booked that need them.`
    )
  }

  if (highTasks.length > 0) {
    parts.push(
      `${highTasks.length} high-priority tasks need completing before the morning rush.`
    )
  }

  parts.push("Let's have a great day, Creek Retreat. 🌿")

  return parts.join(" ")
}
