import type {
  AttendancePeriod,
  AttendanceSummary,
  CheckInRecord,
  EducationMetric,
  GradeAttendance,
  PickupActivity,
  PickupRequest,
} from "../types/education.types";

/**
 * Static Education workspace samples.
 *
 * Kept outside components so a real student information system can replace
 * this module later without rewriting the dashboard UI.
 */
export const educationMetrics: EducationMetric[] = [
  {
    id: "students",
    label: "Total students",
    value: "1,284",
    change: "+24 this term",
  },
  {
    id: "present",
    label: "Present today",
    value: "1,176",
    change: "91.6% attendance rate",
  },
  {
    id: "late",
    label: "Late arrivals",
    value: "42",
    change: "+6 vs yesterday",
  },
  {
    id: "pickups",
    label: "Pending pickups",
    value: "3",
    change: "2 need verification",
  },
];

const todayByGrade: GradeAttendance[] = [
  { grade: "Lower Primary", present: 310, late: 14, absent: 20 },
  { grade: "Upper Primary", present: 298, late: 11, absent: 16 },
  { grade: "Junior High", present: 292, late: 10, absent: 18 },
  { grade: "Senior High", present: 276, late: 7, absent: 12 },
];

function scaleAttendance(
  rows: GradeAttendance[],
  multiplier: number,
): GradeAttendance[] {
  return rows.map((row) => ({
    grade: row.grade,
    present: Math.round(row.present * multiplier),
    late: Math.round(row.late * multiplier),
    absent: Math.round(row.absent * multiplier),
  }));
}

export const attendanceByGrade: Record<AttendancePeriod, GradeAttendance[]> = {
  today: todayByGrade,
  week: scaleAttendance(todayByGrade, 5),
  month: scaleAttendance(todayByGrade, 20),
};

export const attendanceSummary: Record<AttendancePeriod, AttendanceSummary> = {
  today: {
    label: "Today",
    total: 1_284,
    present: 1_176,
    late: 42,
    absent: 66,
    rate: 91.6,
  },
  week: {
    label: "This week",
    total: 6_420,
    present: 5_880,
    late: 210,
    absent: 330,
    rate: 91.6,
  },
  month: {
    label: "This month",
    total: 25_680,
    present: 23_520,
    late: 840,
    absent: 1_320,
    rate: 91.6,
  },
};

export const recentCheckIns: CheckInRecord[] = [
  {
    id: "chk-1042",
    student: "Amara Okafor",
    grade: "Lower Primary",
    timeLabel: "7:42 AM",
    method: "QR code",
    gate: "Gate A",
    status: "On time",
  },
  {
    id: "chk-1041",
    student: "Kwame Mensah",
    grade: "Junior High",
    timeLabel: "7:58 AM",
    method: "ID card",
    gate: "Gate B",
    status: "On time",
  },
  {
    id: "chk-1040",
    student: "Zainab Rahman",
    grade: "Upper Primary",
    timeLabel: "8:07 AM",
    method: "QR code",
    gate: "Gate A",
    status: "Late",
  },
  {
    id: "chk-1039",
    student: "Elias Boateng",
    grade: "Senior High",
    timeLabel: "8:12 AM",
    method: "Manual",
    gate: "Gate C",
    status: "Late",
  },
  {
    id: "chk-1038",
    student: "Nia Adjei",
    grade: "Lower Primary",
    timeLabel: "7:36 AM",
    method: "QR code",
    gate: "Gate A",
    status: "On time",
  },
  {
    id: "chk-1037",
    student: "Joshua Ansah",
    grade: "Junior High",
    timeLabel: "7:51 AM",
    method: "ID card",
    gate: "Gate B",
    status: "On time",
  },
];

export const pendingPickups: PickupRequest[] = [
  {
    id: "req-301",
    guardian: "Patricia Okafor",
    student: "Amara Okafor",
    relationship: "Mother",
    requestedAt: "2:45 PM",
    note: "ID expires today",
    status: "Awaiting verification",
  },
  {
    id: "req-302",
    guardian: "Samuel Mensah",
    student: "Kwame Mensah",
    relationship: "Father",
    requestedAt: "2:52 PM",
    note: "First pickup request",
    status: "Awaiting verification",
  },
  {
    id: "req-303",
    guardian: "Grace Ansah",
    student: "Joshua Ansah",
    relationship: "Aunt",
    requestedAt: "3:05 PM",
    note: "Guardian on file, code shared",
    status: "Ready for pickup",
  },
];

export const pickupActivity: PickupActivity[] = [
  {
    id: "act-802",
    guardian: "Patricia Okafor",
    student: "Amara Okafor",
    timeLabel: "2:20 PM",
    verifiedBy: "Miss Rebecca",
    status: "Completed",
  },
  {
    id: "act-801",
    guardian: "Samuel Mensah",
    student: "Kwame Mensah",
    timeLabel: "2:08 PM",
    verifiedBy: "Mr. Daniel",
    status: "In progress",
  },
  {
    id: "act-800",
    guardian: "Ruth Boateng",
    student: "Elias Boateng",
    timeLabel: "1:54 PM",
    verifiedBy: "Miss Ada",
    status: "Completed",
  },
  {
    id: "act-799",
    guardian: "Michael Rahman",
    student: "Zainab Rahman",
    timeLabel: "1:32 PM",
    verifiedBy: "Code did not match",
    status: "Denied",
  },
  {
    id: "act-798",
    guardian: "Grace Ansah",
    student: "Joshua Ansah",
    timeLabel: "11:41 AM",
    verifiedBy: "Miss Rebecca",
    status: "Completed",
  },
];
