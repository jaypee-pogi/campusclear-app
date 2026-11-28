"use client";
import { useState } from "react";
import Link from "next/link";
import AuthHero from "@/components/AuthHero";
import PasswordField from "@/components/PasswordField";

// "juan.delacruz@gmail.com" -> "Juan"
const firstName = (email) => {
  const word = (email || "").split("@")[0].split(/[._\-\d]+/).find(Boolean) || "";
  return word.charAt(0).toUpperCase() + word.slice(1).toLowerCase();
};

export default function Activate() {
  const [done, setDone] = useState(false);
  const [email, setEmail] = useState("");
  const name = firstName(email);

  return (
    <div className="login">
      <AuthHero />
      <div className="login-form">
        <div className="toprow">
          <Link href="/">← Back to sign in</Link>
          <Link href="/contact">Contact support ↗</Link>
        </div>
        {done ? (
          <>
            <h1>Your account is ready.</h1>
            <p className="muted">You can now sign in and start your clearance journey.</p>
            <div className="okbox">
              <b>✓ {name ? "Welcome, " + name + "." : "Welcome!"}</b>
              <p className="muted">All your clearance requirements are waiting in one place.</p>
            </div>
            <Link href="/" className="btn" style={{ textAlign: "center" }}>Continue to sign in →</Link>
          </>
        ) : (
          <form style={{ display: "flex", flexDirection: "column", gap: 14 }} onSubmit={(e) => { e.preventDefault(); setDone(true); }}>
            <p className="eyebrow">Your journey starts here</p>
            <h1>Activate your account.</h1>
            <p className="muted">Use the activation details provided by your registrar.</p>
            <label className="field">
              ID number
              <input required placeholder="Enter your ID number" autoComplete="off" />
            </label>
            <label className="field">
              Email
              <input required type="email" placeholder="Enter your email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} />
            </label>
            <label className="field">
              Activation code
              <input required placeholder="Enter your activation code" autoComplete="off" />
            </label>
            <PasswordField label="Create password" placeholder="Create a password" autoComplete="new-password" required />
            <button className="btn" type="submit">Activate account →</button>
          </form>
        )}
      </div>
    </div>
  );
}