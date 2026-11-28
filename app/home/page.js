"use client";
import Link from "next/link";
import Shell from "@/components/Shell";
import { useApp } from "@/lib/AppContext";
import { pillClass } from "@/lib/departments";

const actions = [
  { name: "Finance office", title: "Let’s clear your finances.", text: "Upload your final fee receipt so the Finance office can verify your payment.", btn: "Upload receipt", target: true },
  { name: "Student affairs", title: "Complete your student affairs form.", text: "Upload your signed clearance form so Student affairs can review it.", btn: "Upload form", target: "Student affairs" },
];

export default function Home() {
  const { user, depts, clearedCount, percent, summary, latest, setModal, setOpenDept } = useApp();
  const done = percent === 100;
  const status = (n) => depts.find((d) => d.name === n).status;

  return (
    <Shell crumb="Home">
      <div>
        <h1>A clear path to your next chapter.</h1>
        <p className="muted">Welcome back, {user.name.split(" ")[0]}. Here’s where your clearance stands.</p>
      </div>
      <div className="grid">
        <section className="hero">
          <div>
            <p>{done ? "Clearance complete!" : "You’re making great progress."}</p>
            <p className="muted" style={{ color: "#cfe0d6" }}>{clearedCount} of 6 departments have cleared you.</p>
            <div className="bar"><i style={{ width: percent + "%" }} /></div>
          </div>
          <b>{percent}%</b>
        </section>
        <section className="card" style={{ background: "var(--mint)" }}>
          <p className="muted">Clearance deadline</p>
          <h1>30 November 2026</h1>
          <Link href="/help"><b>View clearance guidelines</b></Link>
        </section>
      </div>
      <div className="grid">
        <section className="card">
          <div className="head" style={{ alignItems: "center", marginBottom: 8 }}>
            <div>
              <h2 style={{ fontSize: 16 }}>Department clearance</h2>
              <p className="muted">Track approvals across your university.</p>
            </div>
            <Link href="/clearance"><b>View all →</b></Link>
          </div>
          <table>
            <thead><tr><th>Department</th><th>Status</th><th>Last updated</th><th></th></tr></thead>
            <tbody>
              {depts.map((d) => (
                <tr key={d.name} className="clickable" onClick={() => setOpenDept(d.name)}>
                  <td>{d.name}</td>
                  <td><span className={"pill " + pillClass(d.status)}>{d.status}</span></td>
                  <td className="muted">{d.date}</td>
                  <td style={{ textAlign: "right" }}>
                    <button className="arrow" aria-label={"Open " + d.name} onClick={(e) => { e.stopPropagation(); setOpenDept(d.name); }}>→</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>

        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          {actions.map((a) => {
            const s = status(a.name);
            return (
              <section key={a.name} className="card" style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                <span className={"pill " + pillClass(s)} style={{ alignSelf: "flex-start" }}>{s}</span>
                {s === "Action needed" && (
                  <>
                    <h2 style={{ fontSize: 16 }}>{a.title}</h2>
                    <p className="muted">{a.text}</p>
                    <button className="btn" onClick={() => setModal(a.target)}>{a.btn}</button>
                    <p className="muted">Usually reviewed within 2 working days.</p>
                  </>
                )}
                {s === "In review" && (
                  <>
                    <h2 style={{ fontSize: 16 }}>{a.name} is reviewing your upload.</h2>
                    <p className="muted">This updates automatically once the review is done.</p>
                    <Link href="/documents" className="btn light">View uploaded document</Link>
                  </>
                )}
                {s === "Cleared" && (
                  <>
                    <h2 style={{ fontSize: 16 }}>{a.name} cleared you.</h2>
                    <p className="muted">Your submission was verified.</p>
                    <Link href="/documents" className="btn light">View document</Link>
                  </>
                )}
              </section>
            );
          })}

          <section className="card">
            <h2 style={{ fontSize: 16 }}>Latest update</h2>
            <div className="latest-row">
              <span className={"tick" + (latest.review ? " review" : "")}>{latest.review ? "…" : "✓"}</span>
              <div>
                <b>{latest.title}</b>
                <p className="muted">{latest.when}</p>
              </div>
            </div>
            <Link href="/notifications"><b>View all notifications →</b></Link>
          </section>
        </div>
      </div>
      <p className="muted">{done ? "🎉 " + summary : "Your clearance certificate will be available once all departments approve."}</p>
    </Shell>
  );
}