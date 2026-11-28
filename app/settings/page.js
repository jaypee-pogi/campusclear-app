"use client";
import { useEffect, useState } from "react";
import Shell from "@/components/Shell";
import { useApp } from "@/lib/AppContext";

export default function Settings() {
  const { user, updateProfile, emailOn, setEmailOn } = useApp();
  const [name, setName] = useState("");
  const [saved, setSaved] = useState(false);

  useEffect(() => { setName(user.custom || ""); }, [user.id]);

  const save = () => {
    updateProfile({ name: name.trim() });
    setSaved(true);
  };

  return (
    <Shell crumb="Settings">
      <div>
        <h1>Settings</h1>
        <p className="muted">Manage your profile, security, and preferences.</p>
      </div>
      <section className="card" style={{ display: "flex", flexDirection: "column", gap: 14 }}>
        <h2 style={{ fontSize: 16 }}>Student profile</h2>
        <p className="muted">Your name shows at the top of every page, with your ID number below it. By default it is made from your email.</p>
        <div className="two">
          <label className="field">
            Display name
            <input value={name} onChange={(e) => { setName(e.target.value); setSaved(false); }} placeholder={user.name} autoComplete="name" />
          </label>
          <label className="field">ID number<input readOnly value={user.id} /></label>
          <label className="field">Email<input readOnly value={user.email} /></label>
          <label className="field">Academic session<input readOnly value="2025 / 2026" /></label>
        </div>
      </section>
      <section className="card">
        <div className="item" style={{ borderTop: 0 }}>
          <div>
            <b>Email updates</b>
            <p className="muted">Receive emails when clearance status changes.</p>
          </div>
          <button className={"toggle" + (emailOn ? " on" : "")} role="switch" aria-checked={emailOn} aria-label="Email updates" onClick={() => { setEmailOn(!emailOn); setSaved(false); }}><i /></button>
        </div>
      </section>
      <div className="row" style={{ justifyContent: "flex-start", alignItems: "center" }}>
        <button className="btn" onClick={save}>Save preferences</button>
        {saved && <span className="muted">Preferences saved.</span>}
      </div>
    </Shell>
  );
}