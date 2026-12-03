import type {
  EventOrder,
  EventsMetric,
  EventSummary,
  SalesPoint,
  SalesPeriod,
} from "../types/events.types";

/**
 * Static Events workspace samples.
 *
 * Kept outside components so a real API can replace this module later without
 * rewriting the dashboard UI.
 */
export const eventsMetrics: EventsMetric[] = [
  {
    id: "events",
    label: "Total events",
    value: "48",
    change: "+6 this month",
  },
  {
    id: "tickets",
    label: "Tickets sold",
    value: "12,480",
    change: "+12.4% vs last month",
  },
  {
    id: "revenue",
    label: "Total revenue",
    value: "$186,400",
    change: "+8.2% vs last month",
  },
  {
    id: "upcoming",
    label: "Upcoming events",
    value: "6",
    change: "Next on Dec 12, 2026",
  },
];

export const ticketCredits = {
  plan: "Growth plan",
  renewsOn: "Jan 1, 2027",
  total: 50_000,
  used: 32_450,
  remaining: 17_550,
  percentUsed: 65,
};

export const upcomingEvents: EventSummary[] = [
  {
    id: "evt-aurora-live",
    name: "Aurora Live 2026",
    dateLabel: "Dec 12, 2026",
    timeLabel: "7:00 PM",
    location: "Accra Sports Arena",
    ticketsSold: 1_240,
    capacity: 1_500,
    revenue: 43_400,
    status: "Published",
  },
  {
    id: "evt-founders-gala",
    name: "Founder's Gala Night",
    dateLabel: "Dec 18, 2026",
    timeLabel: "6:30 PM",
    location: "The Grand Ballroom",
    ticketsSold: 320,
    capacity: 400,
    revenue: 28_800,
    status: "Published",
  },
  {
    id: "evt-campus-music",
    name: "Campus Music Fest",
    dateLabel: "Dec 21, 2026",
    timeLabel: "4:00 PM",
    location: "University Quad",
    ticketsSold: 860,
    capacity: 1_200,
    revenue: 17_200,
    status: "Draft",
  },
  {
    id: "evt-new-year",
    name: "New Year Countdown",
    dateLabel: "Dec 31, 2026",
    timeLabel: "8:00 PM",
    location: "Independence Square",
    ticketsSold: 2_100,
    capacity: 3_000,
    revenue: 84_000,
    status: "Published",
  },
  {
    id: "evt-creative-arts",
    name: "Creative Arts Expo",
    dateLabel: "Jan 9, 2027",
    timeLabel: "10:00 AM",
    location: "Design Hub",
    ticketsSold: 0,
    capacity: 600,
    revenue: 0,
    status: "Draft",
  },
  {
    id: "evt-gospel-praise",
    name: "Gospel Praise Night",
    dateLabel: "Jan 16, 2027",
    timeLabel: "6:00 PM",
    location: "Grace Cathedral",
    ticketsSold: 540,
    capacity: 800,
    revenue: 10_800,
    status: "Cancelled",
  },
  {
    id: "evt-design-week",
    name: "Design Week Closing Party",
    dateLabel: "Nov 29, 2026",
    timeLabel: "7:30 PM",
    location: "Riverside Pavilion",
    ticketsSold: 410,
    capacity: 450,
    revenue: 12_300,
    status: "Completed",
  },
];

export const recentOrders: EventOrder[] = [
  {
    id: "ORD-10482",
    customer: "Ama Mensah",
    email: "ama.mensah@example.com",
    event: "Aurora Live 2026",
    amount: 240,
    status: "Paid",
    dateLabel: "Dec 2, 2026 · 2:32 PM",
  },
  {
    id: "ORD-10481",
    customer: "Kwame Boateng",
    email: "kwame.boateng@example.com",
    event: "Founder's Gala Night",
    amount: 450,
    status: "Paid",
    dateLabel: "Dec 2, 2026 · 1:18 PM",
  },
  {
    id: "ORD-10480",
    customer: "Sarah Owusu",
    email: "sarah.owusu@example.com",
    event: "New Year Countdown",
    amount: 120,
    status: "Pending",
    dateLabel: "Dec 2, 2026 · 11:05 AM",
  },
  {
    id: "ORD-10479",
    customer: "Daniel Addo",
    email: "daniel.addo@example.com",
    event: "Campus Music Fest",
    amount: 80,
    status: "Refunded",
    dateLabel: "Dec 2, 2026 · 9:47 AM",
  },
  {
    id: "ORD-10478",
    customer: "Nana Yaa",
    email: "nana.yaa@example.com",
    event: "Gospel Praise Night",
    amount: 60,
    status: "Paid",
    dateLabel: "Dec 1, 2026 · 6:12 PM",
  },
];

const MONTHS = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];
const WEEKDAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const DAY_MS = 86_400_000;
const END_DATE = Date.UTC(2026, 11, 3);

function buildSeries(days: number, base: number, growth: number): SalesPoint[] {
  return Array.from({ length: days }, (_, index) => {
    const date = new Date(END_DATE - (days - 1 - index) * DAY_MS);
    const label =
      days <= 7
        ? `${WEEKDAYS[date.getUTCDay()]} ${date.getUTCDate()}`
        : `${MONTHS[date.getUTCMonth()]} ${date.getUTCDate()}`;

    const trend = base * growth * (index / Math.max(days - 1, 1));
    const seasonal =
      base * (0.16 * Math.sin(index / 2.3) + 0.07 * Math.cos(index / 5.7));
    const revenue = Math.max(0, Math.round((base + trend + seasonal) / 10) * 10);
    const tickets = Math.max(5, Math.round(revenue / 17));

    return { label, revenue, tickets };
  });
}

export const salesSeries: Record<SalesPeriod, SalesPoint[]> = {
  "7": buildSeries(7, 2_100, 0.22),
  "30": buildSeries(30, 1_900, 0.36),
  "90": buildSeries(90, 1_800, 0.58),
};
