"use client";
import { useState } from "react";
import Shell from "@/components/Shell";
import { useApp } from "@/lib/AppContext";

export default function Notifications() {
  const { notes, markAllRead, markRead, setOpenDept } = useApp();
  const [tab, setTab] = useState("All");
  const list = tab === "All" ? notes : notes.filter((n) => n.unread);
  const open = (n) => { markRead(n.id); setOpenDept(n.dept); };
  return (
    <Shell crumb="Notifications">
      <div className="head">
        <div>
          <h1>Notifications</h1>
          <p className="muted">Updates, approvals, and reminders in one place.</p>
        </div>
        <button className="btn light" onClick={markAllRead}>Mark all as read</button>
      </div>
      <section className="card">
        <div className="tabs" role="tablist">
          {["All", "Unread"].map((t) => (
            <button key={t} role="tab" aria-selected={tab === t} className={"tab" + (tab === t ? " on" : "")} onClick={() => setTab(t)}>{t}</button>
          ))}
        </div>
        {list.length === 0 && (
          <div style={{ padding: "24px 0" }}>
            <b>You’re all caught up.</b>
            <p className="muted">New updates will appear here.</p>
          </div>
        )}
        {list.map((n) => (
          <div key={n.id} className="item click" onClick={() => open(n)}>
            <div>
              <b className={n.unread ? "dot" : ""}>{n.title}</b>
              <p className="muted">{n.text}</p>
              <p className="muted">{n.date}</p>
            </div>
            <button className="arrow" aria-label={"Open " + n.dept} onClick={(e) => { e.stopPropagation(); open(n); }}>→</button>
          </div>
        ))}
      </section>
    </Shell>
  );
}