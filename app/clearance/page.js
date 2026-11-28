"use client";
import { useState } from "react";
import Link from "next/link";
import Shell from "@/components/Shell";
import { useApp } from "@/lib/AppContext";
import { pillClass } from "@/lib/departments";

const tabs = ["All departments", "Action needed", "Cleared"];

export default function Clearance() {
  const { depts, setOpenDept, clearedCount, percent, summary } = useApp();
  const [tab, setTab] = useState(tabs[0]);
  const rows = depts.filter((d) => tab === tabs[0] || d.status === tab);
  return (
    <Shell crumb="My clearance">
      <div className="head">
        <div>
          <h1>My clearance</h1>
          <p className="muted">One place to manage every department’s approval.</p>
        </div>
        <Link href="/help" className="btn light">View guidelines</Link>
      </div>
      <section className="hero">
        <div>
          <b style={{ fontSize: 18, color: "#fff" }}>{clearedCount} of 6 departments cleared</b>
          <p className="muted" style={{ color: "#cfe0d6" }}>{summary}</p>
          <div className="bar"><i style={{ width: percent + "%" }} /></div>
        </div>
        <b>{percent}%</b>
      </section>
      <section className="card">
        <div className="tabs" role="tablist">
          {tabs.map((t) => (
            <button key={t} role="tab" aria-selected={tab === t} className={"tab" + (tab === t ? " on" : "")} onClick={() => setTab(t)}>{t}</button>
          ))}
        </div>
        <table>
          <thead><tr><th>Department</th><th>Status</th><th>Last updated</th><th></th></tr></thead>
          <tbody>
            {rows.length === 0 && <tr><td colSpan={4} className="muted">You’re all caught up.</td></tr>}
            {rows.map((r) => (
              <tr key={r.name} className="clickable" onClick={() => setOpenDept(r.name)}>
                <td>{r.name}</td>
                <td><span className={"pill " + pillClass(r.status)}>{r.status}</span></td>
                <td className="muted">{r.date}</td>
                <td style={{ textAlign: "right" }}>
                  <button className="arrow" aria-label={"Open " + r.name} onClick={(e) => { e.stopPropagation(); setOpenDept(r.name); }}>→</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </Shell>
  );
}