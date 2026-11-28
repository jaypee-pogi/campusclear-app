"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { useApp } from "@/lib/AppContext";

export default function SupportForm({ showHelp = false }) {
  const { user } = useApp();
  const [id, setId] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [ref, setRef] = useState(null);

  useEffect(() => {
    setId(user.id || "");
    setEmail(user.email || "");
  }, [user.id, user.email]);

  const send = (e) => {
    e.preventDefault();
    const digits = id.replace(/\D/g, "").slice(-4);
    setRef("CC-2026-" + (digits || Math.floor(1000 + Math.random() * 9000)));
  };
  const back = () => { setRef(null); setSubject(""); setMessage(""); };

  return (
    <>
      <div>
        <h1>Contact support</h1>
        <p className="muted">Tell the clearance team what you need help with.</p>
      </div>

      <div className="grid">
        <section className="card">
          <h2 style={{ fontSize: 18, marginBottom: 14 }}>How can I help?</h2>
          <form style={{ display: "flex", flexDirection: "column", gap: 14 }} onSubmit={send}>
            <label className="field">
              Student ID
              <input value={id} onChange={(e) => setId(e.target.value)} placeholder="Enter your student ID" required />
            </label>
            <label className="field">
              Email address
              <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Enter your email" required />
            </label>
            <label className="field">
              Subject
              <input value={subject} onChange={(e) => setSubject(e.target.value)} placeholder="Help with my clearance requirement" required />
            </label>
            <label className="field">
              Message
              <textarea value={message} onChange={(e) => setMessage(e.target.value)} placeholder="Hello, I’d like some help understanding the next steps for my clearance. Thank you." required />
            </label>
            <button className="btn" type="submit">Send request</button>
          </form>
        </section>

        <section className="card" style={{ background: "var(--mint)", alignSelf: "flex-start", display: "flex", flexDirection: "column", gap: 12 }}>
          <h2 style={{ fontSize: 18 }}>Clearance support</h2>
          <p className="muted">Monday to Friday<br />8:00 AM to 5:00 PM</p>
          <p className="muted">The team typically replies within 1 working day.</p>
          {showHelp && <Link href="/help"><b>Browse the help center →</b></Link>}
        </section>
      </div>

      {ref && (
        <div className="overlay" onClick={back}>
          <div className="modal" role="dialog" aria-modal="true" aria-labelledby="sent-title" onClick={(e) => e.stopPropagation()}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
              <h2 id="sent-title" style={{ fontSize: 24 }}>Your request is with us.</h2>
              <button className="xbtn" aria-label="Close" onClick={back}>×</button>
            </div>
            <p className="muted">The clearance team usually responds within 1 working day.</p>
            <div className="okbox" style={{ marginTop: 12 }}>
              <p className="eyebrow">Sample request reference</p>
              <p style={{ fontSize: 22, fontWeight: 600, marginTop: 6 }}>{ref}</p>
            </div>
            <button className="btn" style={{ marginTop: 12 }} onClick={back}>Back to support</button>
          </div>
        </div>
      )}
    </>
  );
}