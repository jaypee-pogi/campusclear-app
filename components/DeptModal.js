"use client";
import Link from "next/link";
import { useApp } from "@/lib/AppContext";
import { pillClass } from "@/lib/departments";

const done3 = (a, b, c) => [[a, true], [b, true], [c, true]];

export default function DeptModal() {
  const { depts, setModal, openDept, setOpenDept } = useApp();
  const d = depts.find((x) => x.name === openDept);
  if (!d) return null;
  const close = () => setOpenDept(null);
  const cleared = d.status === "Cleared";
  const need = d.status === "Action needed";
  const sent = !need;
  const isFin = d.name === "Finance office";

  const reqs = {
    "Academic department": done3("Student records verified", "Course requirements completed", "Department approval recorded"),
    "University library": done3("Borrowed books returned", "Library obligations verified", "Library approval recorded"),
    "Finance office": [
      ["Student account identified", true],
      [sent ? "Final fee receipt submitted" : "Final fee receipt required", sent],
      ["Finance approval " + (cleared ? "recorded" : "pending"), cleared],
    ],
    "Student housing": done3("Housing account settled", "Room inspection completed", "Housing approval recorded"),
    "Student affairs": [
      ["Student record reviewed", true],
      [sent ? "Signed clearance form submitted" : "Signed clearance form required", sent],
      ["Student affairs approval " + (cleared ? "recorded" : "pending"), cleared],
    ],
    "Health center": done3("Health record checked", "Clinic obligations cleared", "Health clearance recorded"),
  };

  const note = cleared
    ? "This department has approved your clearance. No further action is needed."
    : d.status === "In review"
    ? "Your submission is in review. This will update automatically."
    : isFin
    ? "Upload your final fee receipt. The Finance office will verify your payment and update your status."
    : "Upload your signed clearance form. " + d.name + " will review it and update your status.";

  return (
    <div className="overlay" onClick={close}>
      <div className="modal" role="dialog" aria-modal="true" onClick={(e) => e.stopPropagation()}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
          <div>
            <p className="muted">Department details</p>
            <h2 style={{ fontSize: 24 }}>{d.name}</h2>
          </div>
          <button className="xbtn" aria-label="Close" onClick={close}>×</button>
        </div>
        <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
          <span className={"pill " + pillClass(d.status)}>{d.status}</span>
          <span className="muted">{d.date}</span>
        </div>
        <h3 style={{ fontSize: 16 }}>Requirements</h3>
        <div>
          {reqs[d.name].map(([label, ok]) => (
            <div key={label} className={"req" + (ok ? " done" : "")}>
              <i>{ok ? "✓" : "○"}</i>{label}
            </div>
          ))}
        </div>
        <p className="note">{note}</p>
        <div className="row">
          {need ? (
            <button className="btn grow" onClick={() => { close(); setModal(isFin ? true : d.name); }}>
              {isFin ? "Upload receipt ↑" : "Upload form ↑"}
            </button>
          ) : (
            <button className="btn grow" onClick={close}>Done</button>
          )}
          <Link href="/support" onClick={close} className="btn light grow">Contact support</Link>
        </div>
        <p className="muted">Review time: usually 2 working days</p>
      </div>
    </div>
  );
}