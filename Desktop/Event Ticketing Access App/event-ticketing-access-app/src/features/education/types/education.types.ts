/** Mock data contracts for the Education workspace overview. */

export type AttendancePeriod = "today" | "week" | "month";

export type CheckInFilter = "all" | "On time" | "Late";

export type GradeAttendance = {
  grade: string;
  present: number;
  late: number;
  absent: number;
};

export type AttendanceSummary = {
  label: string;
  total: number;
  present: number;
  late: number;
  absent: number;
  rate: number;
};

export type CheckInRecord = {
  id: string;
  student: string;
  grade: string;
  timeLabel: string;
  method: "QR code" | "ID card" | "Manual";
  gate: string;
  status: "On time" | "Late";
};

export type PickupRequest = {
  id: string;
  guardian: string;
  student: string;
  relationship: string;
  requestedAt: string;
  note: string;
  status: "Awaiting verification" | "Ready for pickup";
};

export type PickupActivityStatus = "Completed" | "In progress" | "Denied";

export type PickupActivity = {
  id: string;
  guardian: string;
  student: string;
  timeLabel: string;
  verifiedBy: string;
  status: PickupActivityStatus;
};

export type EducationMetric = {
  id: string;
  label: string;
  value: string;
  change: string;
};
