"use client";
import { useState } from "react";
import Shell from "@/components/Shell";
import { useApp } from "@/lib/AppContext";

export default function Documents() {
  const { user, uploads, depts, setModal } = useApp();
  const [view, setView] = useState(null);
  const close = () => setView(null);
  const st = (n) => depts.find((d) => d.name === n).status;
  const pending = ["Finance office", "Student affairs"].filter((n) => st(n) === "Action needed");
  const docs = [
    { key: "Finance office", title: "Final fee receipt", file: uploads["Finance office"] },
    { key: "Student affairs", title: "Signed clearance form", file: uploads["Student affairs"] },
  ].filter((x) => x.file);
  const upload = () => setModal(pending[0] === "Finance office" ? true : pending[0]);
  const open = docs.find((x) => x.key === view);

  return (
    <Shell crumb="Documents">
      <div className="head">
        <div>
          <h1>Documents</h1>
          <p className="muted">Keep your clearance documents together, safely.</p>
        </div>
        {pending.length > 0 && <button className="btn" onClick={upload}>Upload document ↑</button>}
      </div>

      <div className="banner">
        <div>
          <b>
            {pending.length > 0
              ? pending.length + (pending.length === 1 ? " document needs" : " documents need") + " your attention."
              : "All your documents are submitted."}
          </b>
          <p className="muted">
            {pending.length > 0
              ? "Still needed: " + pending.map((n) => (n === "Finance office" ? "final fee receipt" : "signed clearance form")).join(" and ") + "."
              : "The departments will update your status automatically."}
          </p>
        </div>
        {pending.length > 0 && <button className="btn" onClick={upload}>Upload now</button>}
      </div>

      <section className="card">
        <h2 style={{ fontSize: 16 }}>Your documents</h2>
        <p className="muted">Select a document to view details.</p>

        <div className="docrow" onClick={() => setView("id")}>
          <span className="doctag">PDF</span>
          <div className="info"><b>Student ID card</b><p className="muted">Identity verification, PDF, 420 KB</p></div>
          <span className="muted">Verified</span>
          <button className="arrow" aria-label="Open Student ID card" onClick={(e) => { e.stopPropagation(); setView("id"); }}>→</button>
        </div>

        {docs.map((x) => (
          <div key={x.key} className="docrow" onClick={() => setView(x.key)}>
            <span className="doctag">PDF</span>
            <div className="info"><b>{x.file}</b><p className="muted">{x.title}</p></div>
            <span className="muted">{st(x.key) === "Cleared" ? "Verified" : "In review"}</span>
            <button className="arrow" aria-label={"Open " + x.title} onClick={(e) => { e.stopPropagation(); setView(x.key); }}>→</button>
          </div>
        ))}
      </section>

      <p className="muted">Accepted formats: PDF, JPG, PNG. Maximum 5 MB per document.</p>

      {view && (
        <div className="overlay" onClick={close}>
          <div className="modal" role="dialog" aria-modal="true" onClick={(e) => e.stopPropagation()}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
              <div>
                <h2 style={{ fontSize: 24 }}>{view === "id" ? "Student ID card" : open?.title}</h2>
                <p className="muted">{view === "id" ? "Identity verification, PDF, 420 KB" : open?.file}</p>
              </div>
              <button className="xbtn" aria-label="Close" onClick={close}>×</button>
            </div>
            {view === "id" ? (
              <div className="idcard">
                <p className="muted">HOLY CROSS OF DAVAO COLLEGE</p>
                <h2 style={{ fontSize: 26, marginTop: 14 }}>{user.name.toUpperCase()}</h2>
                <p className="muted">{user.id}</p>
                <p style={{ color: "var(--ok-ink)", marginTop: 14, fontWeight: 600 }}>✓ Verified for clearance</p>
              </div>
            ) : (
              <div className="idcard">
                <p className="muted">{view.toUpperCase()}</p>
                <h2 style={{ fontSize: 22, marginTop: 10 }}>{open?.title}</h2>
                <p className="muted">Student: {user.name.toUpperCase()}</p>
                <p className="muted">Student ID: {user.id}</p>
                <p style={{ color: st(view) === "Cleared" ? "var(--ok-ink)" : "var(--amber-ink)", marginTop: 12, fontWeight: 600 }}>
                  {st(view) === "Cleared" ? "✓ Verified" : "Under review"}
                </p>
              </div>
            )}
            <p className="muted">Sample record for the prototype.</p>
            <button className="btn" onClick={close}>Close preview</button>
          </div>
        </div>
      )}
    </Shell>
  );
}