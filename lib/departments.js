export const departments = [
  { name: "Academic department", status: "Cleared", date: "19 Nov 2026" },
  { name: "University library", status: "Cleared", date: "18 Nov 2026" },
  { name: "Finance office", status: "Action needed", date: "16 Nov 2026" },
  { name: "Student housing", status: "Cleared", date: "17 Nov 2026" },
  { name: "Student affairs", status: "Action needed", date: "15 Nov 2026" },
  { name: "Health center", status: "Cleared", date: "14 Nov 2026" },
];

export const pillClass = (s) =>
  s === "Cleared" ? "cleared" : s === "Action needed" ? "action" : "review";