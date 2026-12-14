export interface StaffMember {
  name: string
  role: string
  schedule: string
  status: "on-floor" | "break" | "off-today" | "arriving-soon"
  avatar: string
}

export interface InventoryItem {
  name: string
  category: "skincare" | "injectables" | "consumables" | "equipment"
  currentStock: number
  parLevel: number
  unit: string
  status: "ok" | "low" | "critical" | "reorder-placed"
  lastOrdered?: string
}

export interface Task {
  id: string
  title: string
  assignee: string
  priority: "high" | "medium" | "low"
  status: "pending" | "in-progress" | "done"
  dueBy?: string
  category: "follow-up" | "prep" | "admin" | "inventory" | "cleaning"
}

export interface Appointment {
  time: string
  client: string
  service: string
  provider: string
  duration: number
  notes?: string
  isFirstVisit?: boolean
  isVip?: boolean
}

export interface RoomStatus {
  name: string
  status: "ready" | "in-use" | "turnover" | "maintenance"
  nextAvailable?: string
  currentService?: string
}

export const staff: StaffMember[] = [
  {
    name: "Greg Kasparian",
    role: "Lead Aesthetician",
    schedule: "10:00 AM – 5:00 PM",
    status: "on-floor",
    avatar: "GK",
  },
  {
    name: "Britni Denney",
    role: "Wellness Specialist",
    schedule: "10:00 AM – 5:00 PM",
    status: "on-floor",
    avatar: "BD",
  },
  {
    name: "Dr. Melanie Perry",
    role: "Chiropractor",
    schedule: "11:00 AM – 4:00 PM",
    status: "arriving-soon",
    avatar: "MP",
  },
  {
    name: "Jordan",
    role: "Front Desk Concierge",
    schedule: "9:30 AM – 5:30 PM",
    status: "on-floor",
    avatar: "JR",
  },
]

export const appointments: Appointment[] = [
  {
    time: "10:00 AM",
    client: "Sarah Mitchell",
    service: "HydraFacial Signature",
    provider: "Greg Kasparian",
    duration: 60,
    isVip: true,
  },
  {
    time: "10:30 AM",
    client: "David Chen",
    service: "HbOT Session (60 min)",
    provider: "Britni Denney",
    duration: 60,
  },
  {
    time: "11:00 AM",
    client: "Rachel Nguyen",
    service: "PCA Medical-Grade Peel",
    provider: "Greg Kasparian",
    duration: 45,
    notes: "Sensitive skin – use gentle protocol",
  },
  {
    time: "11:00 AM",
    client: "Marcus Webb",
    service: "Chiropractic Adjustment",
    provider: "Dr. Melanie Perry",
    duration: 30,
    isFirstVisit: true,
  },
  {
    time: "12:00 PM",
    client: "Lisa Park",
    service: "Body Contouring",
    provider: "Britni Denney",
    duration: 75,
  },
  {
    time: "1:00 PM",
    client: "James Whitfield",
    service: "HydraFacial Deluxe + LED",
    provider: "Greg Kasparian",
    duration: 90,
    isVip: true,
    notes: "Monthly standing appointment",
  },
  {
    time: "1:30 PM",
    client: "Anita Desai",
    service: "Wellness Circuit",
    provider: "Britni Denney",
    duration: 90,
  },
  {
    time: "2:00 PM",
    client: "Tom Bradley",
    service: "Cryotherapy",
    provider: "Britni Denney",
    duration: 15,
  },
  {
    time: "3:00 PM",
    client: "Emma Sullivan",
    service: "HydraFacial + PCA Peel Combo",
    provider: "Greg Kasparian",
    duration: 90,
    isFirstVisit: true,
    notes: "Referred by Sarah Mitchell",
  },
  {
    time: "3:30 PM",
    client: "Michael Torres",
    service: "HbOT Session (90 min)",
    provider: "Britni Denney",
    duration: 90,
  },
]

export const inventory: InventoryItem[] = [
  {
    name: "HydraFacial Serum – Activ4",
    category: "consumables",
    currentStock: 3,
    parLevel: 8,
    unit: "vials",
    status: "critical",
    lastOrdered: "Nov 28",
  },
  {
    name: "HydraFacial Tips (single-use)",
    category: "consumables",
    currentStock: 12,
    parLevel: 25,
    unit: "tips",
    status: "low",
  },
  {
    name: "PCA Peel Solution – Sensi",
    category: "consumables",
    currentStock: 6,
    parLevel: 10,
    unit: "applications",
    status: "low",
  },
  {
    name: "CR Daily Moisturizer SPF 30",
    category: "skincare",
    currentStock: 22,
    parLevel: 15,
    unit: "units",
    status: "ok",
  },
  {
    name: "CR Vitamin C Serum",
    category: "skincare",
    currentStock: 4,
    parLevel: 12,
    unit: "units",
    status: "critical",
  },
  {
    name: "CR Hyaluronic Acid Booster",
    category: "skincare",
    currentStock: 18,
    parLevel: 12,
    unit: "units",
    status: "ok",
  },
  {
    name: "Cryo Chamber Nitrogen",
    category: "equipment",
    currentStock: 65,
    parLevel: 40,
    unit: "liters",
    status: "ok",
  },
  {
    name: "Disposable Gowns",
    category: "consumables",
    currentStock: 8,
    parLevel: 30,
    unit: "gowns",
    status: "critical",
  },
  {
    name: "LED Therapy Sanitizing Wipes",
    category: "consumables",
    currentStock: 45,
    parLevel: 50,
    unit: "sheets",
    status: "low",
  },
  {
    name: "Nootropic Stack – Focus Blend",
    category: "skincare",
    currentStock: 31,
    parLevel: 20,
    unit: "bottles",
    status: "ok",
  },
  {
    name: "HbOT Ear Equalization Kits",
    category: "consumables",
    currentStock: 5,
    parLevel: 15,
    unit: "kits",
    status: "critical",
  },
  {
    name: "CR Retinol Night Complex",
    category: "skincare",
    currentStock: 9,
    parLevel: 12,
    unit: "units",
    status: "low",
  },
]

export const tasks: Task[] = [
  {
    id: "T1",
    title: "Call Sarah Mitchell – confirm VIP preferences for today",
    assignee: "Jordan",
    priority: "high",
    status: "pending",
    dueBy: "9:45 AM",
    category: "follow-up",
  },
  {
    id: "T2",
    title: "Restock treatment room 2 – HydraFacial supplies",
    assignee: "Jordan",
    priority: "high",
    status: "pending",
    dueBy: "10:00 AM",
    category: "prep",
  },
  {
    id: "T3",
    title: "Place emergency reorder – disposable gowns (critical low)",
    assignee: "Jordan",
    priority: "high",
    status: "pending",
    dueBy: "11:00 AM",
    category: "inventory",
  },
  {
    id: "T4",
    title: "Prepare new client intake forms for Marcus Webb (11 AM)",
    assignee: "Jordan",
    priority: "medium",
    status: "in-progress",
    dueBy: "10:45 AM",
    category: "prep",
  },
  {
    id: "T5",
    title: "Follow up with PCA rep on Sensi Peel backorder status",
    assignee: "Greg Kasparian",
    priority: "medium",
    status: "pending",
    category: "inventory",
  },
  {
    id: "T6",
    title: "Deep clean HbOT chamber between morning sessions",
    assignee: "Britni Denney",
    priority: "medium",
    status: "pending",
    dueBy: "12:30 PM",
    category: "cleaning",
  },
  {
    id: "T7",
    title: "Process end-of-week retail inventory count",
    assignee: "Jordan",
    priority: "low",
    status: "pending",
    dueBy: "4:30 PM",
    category: "admin",
  },
  {
    id: "T8",
    title: "Emma Sullivan – first visit: prepare welcome kit + consultation form",
    assignee: "Jordan",
    priority: "medium",
    status: "pending",
    dueBy: "2:45 PM",
    category: "prep",
  },
  {
    id: "T9",
    title: "Reorder CR Vitamin C Serum – 24 units",
    assignee: "Jordan",
    priority: "high",
    status: "pending",
    category: "inventory",
  },
  {
    id: "T10",
    title: "Reorder HbOT Ear Equalization Kits – 20 units",
    assignee: "Jordan",
    priority: "high",
    status: "pending",
    category: "inventory",
  },
]

export const rooms: RoomStatus[] = [
  {
    name: "Treatment Room 1",
    status: "in-use",
    currentService: "HydraFacial Signature",
    nextAvailable: "11:00 AM",
  },
  {
    name: "Treatment Room 2",
    status: "turnover",
    nextAvailable: "10:30 AM",
  },
  {
    name: "HbOT Chamber",
    status: "in-use",
    currentService: "HbOT Session",
    nextAvailable: "11:30 AM",
  },
  {
    name: "Cryo Suite",
    status: "ready",
    nextAvailable: "2:00 PM",
  },
  {
    name: "Chiropractic Room",
    status: "ready",
    nextAvailable: "11:00 AM",
  },
  {
    name: "Wellness Circuit Room",
    status: "ready",
    nextAvailable: "1:30 PM",
  },
]
