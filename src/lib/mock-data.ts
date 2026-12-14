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

export interface YesterdayNote {
  type:
    | "client-visit"
    | "package-sold"
    | "gift-card"
    | "stockout"
    | "phone-call"
    | "service-note"
    | "maintenance"
    | "equipment-alert"
    | "expiring-product"
    | "follow-up"
    | "product-request"
  time?: string
  detail: string
  flagged?: boolean
}

export const yesterdayNotes: YesterdayNote[] = [
  {
    type: "client-visit",
    time: "10:15 AM",
    detail: "Sarah Mitchell came in for her monthly HydraFacial. Mentioned her daughter's wedding is in March — interested in a bridal party package (6 people). Greg has the details.",
    flagged: true,
  },
  {
    type: "client-visit",
    time: "11:00 AM",
    detail: "New walk-in: Karen Lowe. Did a Cryo session, loved it. Asked about membership options. Jordan took her email.",
  },
  {
    type: "client-visit",
    time: "2:30 PM",
    detail: "Tom Bradley — regular Cryo client. Mentioned lower back has been tight. Suggested he book a chiropractic session with Dr. Perry.",
  },
  {
    type: "package-sold",
    time: "1:30 PM",
    detail: "David Chen purchased the Longevity Package (10x HbOT sessions) — $2,400. Paid in full. First session was yesterday, 9 remaining.",
  },
  {
    type: "package-sold",
    time: "3:00 PM",
    detail: "Lisa Park bought the Glow Series (4x HydraFacial + 2x PCA Peel) — $1,100. Scheduled first session for next Tuesday.",
  },
  {
    type: "gift-card",
    time: "2:15 PM",
    detail: "$250 gift card sold to Michael Torres for his wife. Physical card — she'll be calling to book. Name: Elena Torres.",
    flagged: true,
  },
  {
    type: "gift-card",
    time: "4:00 PM",
    detail: "$100 e-gift card purchased online. Recipient: Jennifer Walsh (jennifer.walsh@gmail.com). Auto-delivered.",
  },
  {
    type: "stockout",
    detail: "Ran out of CR Vitamin C Serum mid-afternoon. Had to substitute with the HA Booster for Rachel Nguyen's post-peel routine. She was fine with it but prefers the Vitamin C. Reorder is urgent.",
    flagged: true,
  },
  {
    type: "stockout",
    detail: "Down to last 2 HydraFacial Activ4 vials. Greg used one for Sarah Mitchell's session. One left for today — need that reorder ASAP.",
    flagged: true,
  },
  {
    type: "phone-call",
    time: "9:45 AM",
    detail: "Call from Serenbe community office — they're planning a wellness fair in January. Want Creek Retreat to have a booth. Need to respond by Dec 20.",
    flagged: true,
  },
  {
    type: "phone-call",
    time: "11:30 AM",
    detail: "PCA rep called back re: Sensi Peel backorder. Shipping next Wednesday. 10 units incoming.",
  },
  {
    type: "phone-call",
    time: "2:00 PM",
    detail: "Anita Desai's husband called to book a couples Wellness Circuit for their anniversary. Wants Dec 28, late morning. Check availability with Britni.",
  },
  {
    type: "maintenance",
    detail: "Treatment Room 2 sink has a slow drain. Jordan put in a maintenance request with Serenbe facilities. Follow up if not fixed by EOD today.",
    flagged: true,
  },
  {
    type: "maintenance",
    detail: "Wellness Circuit Room — left treadmill belt is squeaking. Not urgent but should schedule maintenance this week.",
  },
  {
    type: "equipment-alert",
    detail: "Front door smart lock battery is low — showing 12%. Replace CR2 batteries today before it dies. Spare set is in the supply closet.",
    flagged: true,
  },
  {
    type: "equipment-alert",
    detail: "Cryo Chamber nitrogen at 65 liters (par is 40, so we're fine), but usage was heavier than usual yesterday. Worth monitoring through the week.",
  },
  {
    type: "equipment-alert",
    detail: "HbOT chamber pressure gauge was reading slightly low at end of day. Britni recalibrated and it's normal now — watch it during the first session today.",
    flagged: true,
  },
  {
    type: "expiring-product",
    detail: "CR Retinol Night Complex — 3 units expire Jan 15. Put on a 20% holiday sale or bundle with the Vitamin C Serum to move them.",
    flagged: true,
  },
  {
    type: "expiring-product",
    detail: "PCA Sensi Peel Solution — 2 applications expire Jan 31. Use for today's bookings first (Rachel Nguyen's appointment is a PCA peel).",
  },
  {
    type: "expiring-product",
    detail: "Nootropic Stack Focus Blend — 5 bottles expire Feb 10. Consider a January bundle promo.",
  },
  {
    type: "follow-up",
    detail: "Sarah Mitchell (HydraFacial) — VIP, came in yesterday. Check in on how her skin is feeling. Mention the bridal party package idea.",
    flagged: true,
  },
  {
    type: "follow-up",
    detail: "Karen Lowe (first-time Cryo walk-in) — Send welcome email with Cryo aftercare tips and a 15% off next visit code.",
    flagged: true,
  },
  {
    type: "follow-up",
    detail: "David Chen (first HbOT session) — Quick text to see how he felt after his first session. Remind him of the ear equalization tips.",
  },
  {
    type: "follow-up",
    detail: "Rachel Nguyen (PCA Peel) — Sensitive skin protocol was used. Check if any redness or irritation today.",
    flagged: true,
  },
  {
    type: "follow-up",
    detail: "Tom Bradley (Cryo) — Mentioned lower back tightness. Send a note suggesting a chiropractic add-on with Dr. Perry.",
  },
  {
    type: "product-request",
    time: "11:45 AM",
    detail: "Client: Maria Gonzalez (📱 470-555-0193) — Asked for SkinCeuticals C E Ferulic serum. We don't carry it. Closest alternative: CR Vitamin C Serum (currently out of stock). Recommend ordering 6 units of CR Vitamin C and texting her when it's back.",
    flagged: true,
  },
  {
    type: "product-request",
    time: "3:15 PM",
    detail: "Client: James Whitfield (📱 404-555-0287, VIP) — Wants the iS Clinical Active Serum. Not in our product line. High-margin item — consider adding to inventory. Order decision: YES, order 4 units trial. Text James when it arrives.",
    flagged: true,
  },
  {
    type: "product-request",
    time: "4:30 PM",
    detail: "Client: walk-in, didn't leave name — Asked for CBD recovery balm for post-cryo. We don't carry topical CBD. Worth exploring? Jordan noted the request.",
  },
]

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

export interface Promotion {
  title: string
  description: string
  discount: string
  validThrough: string
  services: string[]
  ghlAutomation: string
  talkingPoint: string
}

export interface UpcomingClass {
  title: string
  date: string
  time: string
  instructor: string
  spotsLeft: number
  totalSpots: number
  description: string
  idealFor: string[]
  ghlAutomation: string
  talkingPoint: string
}

export const promotions: Promotion[] = [
  {
    title: "Holiday Glow Package",
    description: "HydraFacial Signature + PCA Peel Combo at a bundled rate. Perfect holiday gift or pre-event prep.",
    discount: "20% off ($180 → $144)",
    validThrough: "Dec 31, 2026",
    services: ["HydraFacial Signature", "PCA Medical-Grade Peel"],
    ghlAutomation: "holiday-glow-promo",
    talkingPoint: "Great for anyone booking a HydraFacial or peel today — mention the holiday bundle and save them 20%. If interested, we can text them the booking link.",
  },
  {
    title: "New Year Longevity Kickstart",
    description: "5-session HbOT package for clients who want to start January with a wellness commitment.",
    discount: "Buy 5, get 1 free ($1,200 → saves $240)",
    validThrough: "Jan 15, 2027",
    services: ["HbOT Session (60 min)", "HbOT Session (90 min)"],
    ghlAutomation: "ny-longevity-kickstart",
    talkingPoint: "Anyone doing HbOT today — mention the January kickstart deal. Buy 5 sessions now, get a 6th free. Auto-text goes out if they want to think about it.",
  },
  {
    title: "Cryo + Chiro Recovery Bundle",
    description: "Combine Cryotherapy with a Chiropractic Adjustment in the same visit. Ideal for pain relief and recovery clients.",
    discount: "15% off combo ($95 → $81)",
    validThrough: "Ongoing",
    services: ["Cryotherapy", "Chiropractic Adjustment"],
    ghlAutomation: "cryo-chiro-bundle",
    talkingPoint: "For Cryo or Chiro clients: ask if they've tried combining both in one visit. 15% off when booked together. Text the offer if they want to try it next time.",
  },
  {
    title: "Retinol Closeout – 20% Off",
    description: "CR Retinol Night Complex — 3 units expiring Jan 15. Clearance pricing to move inventory.",
    discount: "20% off ($68 → $54)",
    validThrough: "Until sold out",
    services: [],
    ghlAutomation: "retinol-closeout",
    talkingPoint: "Mention to anyone buying skincare today — we have Retinol Night Complex at 20% off, limited stock. Good stocking stuffer or add-on to their order.",
  },
]

export const upcomingClasses: UpcomingClass[] = [
  {
    title: "Introduction to Biohacking",
    date: "Wed, Dec 18",
    time: "6:00 PM – 7:30 PM",
    instructor: "Britni Denney",
    spotsLeft: 6,
    totalSpots: 12,
    description: "Overview of Cryo, HbOT, and Wellness Circuit — what they do, who they're for, and how to build a personal protocol.",
    idealFor: ["First-time visitors", "Cryo clients", "HbOT clients", "Walk-ins"],
    ghlAutomation: "biohacking-intro-invite",
    talkingPoint: "Great for anyone curious about our longevity services. Free intro class this Wednesday — mention it to first-timers and walk-ins. Text invite goes out on interest.",
  },
  {
    title: "Skincare Masterclass: Winter Routine",
    date: "Sat, Dec 21",
    time: "10:00 AM – 11:30 AM",
    instructor: "Greg Kasparian",
    spotsLeft: 3,
    totalSpots: 8,
    description: "Greg walks through building a winter skincare routine with Creek Retreat's product line. Includes product samples and 10% off retail purchases that day.",
    idealFor: ["HydraFacial clients", "Skincare buyers", "PCA Peel clients"],
    ghlAutomation: "skincare-masterclass-invite",
    talkingPoint: "Only 3 spots left — mention to anyone getting a facial or buying skincare. Greg is teaching it. They get 10% off retail that day too. Almost full.",
  },
  {
    title: "Couples Wellness Night",
    date: "Sat, Dec 28",
    time: "5:00 PM – 7:00 PM",
    instructor: "Britni Denney & Greg Kasparian",
    spotsLeft: 4,
    totalSpots: 6,
    description: "Guided couples experience: Cryo circuit, partner stretching, HydraFacial minis. Wine and light bites included. $150/couple.",
    idealFor: ["Couples", "Gift card holders", "Anniversary/date night"],
    ghlAutomation: "couples-wellness-invite",
    talkingPoint: "Perfect for anyone mentioning date night, anniversaries, or holiday plans with their partner. 4 couples spots left. Text them the signup link if interested.",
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
