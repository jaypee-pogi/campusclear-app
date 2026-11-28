"use client";
import { useState } from "react";
import Link from "next/link";
import Shell from "@/components/Shell";

const topics = [
  ["Getting cleared", "Understand what each department needs from you."],
  ["Uploading documents", "Prepare your files so they upload on the first try."],
  ["Account and access", "Sign in, reset your password, and keep your account safe."],
];
const steps = [
  ["Check every department", "Review the status of all 6 departments on My clearance."],
  ["Complete outstanding requirements", "Open any item marked Action needed and finish it."],
  ["Wait for department review", "Reviews usually take 2 working days. Watch Notifications for updates."],
  ["Receive your clearance certificate", "Your certificate is issued once all 6 departments approve."],
];

export default function Help() {
  const [sent, setSent] = useState(false);
  return (
    <Shell crumb="Help center">
      <div>
        <h1>Help center</h1>
        <p className="muted">A little guidance for a smoother clearance journey.</p>
      </div>
      <div className="cards3">
        {topics.map(([t, d]) => (
          <section key={t} className="card"><b>{t}</b><p className="muted">{d}</p></section>
        ))}
      </div>
      <section className="card">
        <h2 style={{ fontSize: 16, marginBottom: 6 }}>Your clearance, step by step</h2>
        {steps.map(([t, d], i) => (
          <div key={t} className="item"><div><b>{i + 1}. {t}</b><p className="muted">{d}</p></div></div>
        ))}
        <Link href="/clearance" className="btn" style={{ marginTop: 10 }}>View my clearance</Link>
      </section>
      <section className="card">
        <h2 style={{ fontSize: 16, marginBottom: 10 }}>Contact support</h2>
        {sent ? (
          <div className="banner"><div><b>Your request is with us.</b><p className="muted">Reference number: CC-2026-1048. We reply within 1 working day.</p></div></div>
        ) : (
          <form style={{ display: "flex", flexDirection: "column", gap: 12 }} onSubmit={(e) => { e.preventDefault(); setSent(true); }}>
            <label className="field">Subject<input required placeholder="Help with my clearance requirement" /></label>
            <label className="field">Message<textarea required placeholder="Tell us what you need help with." /></label>
            <button className="btn" type="submit" style={{ alignSelf: "flex-start" }}>Send request</button>
          </form>
        )}
      </section>
    </Shell>
  );
}