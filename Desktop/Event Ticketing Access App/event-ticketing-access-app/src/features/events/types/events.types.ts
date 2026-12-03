/** Mock data contracts for the Events workspace overview. */

export type EventStatus = "Draft" | "Published" | "Completed" | "Cancelled";

export type PaymentStatus = "Paid" | "Pending" | "Refunded" | "Failed";

export type EventSummary = {
  id: string;
  name: string;
  dateLabel: string;
  timeLabel: string;
  location: string;
  ticketsSold: number;
  capacity: number;
  revenue: number;
  status: EventStatus;
};

export type EventOrder = {
  id: string;
  customer: string;
  email: string;
  event: string;
  amount: number;
  status: PaymentStatus;
  dateLabel: string;
};

export type SalesPoint = {
  label: string;
  revenue: number;
  tickets: number;
};

export type SalesPeriod = "7" | "30" | "90";

export type SalesMetric = "revenue" | "tickets";

export type EventStatusFilter = "all" | EventStatus;

export type EventsMetric = {
  id: string;
  label: string;
  value: string;
  change: string;
};
