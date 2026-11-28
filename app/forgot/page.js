"use client";
import { useState } from "react";
import Link from "next/link";
import AuthHero from "@/components/AuthHero";
import PasswordField from "@/components/PasswordField";

const mask = (email) => {
  const [local = "", domain = ""] = email.split("@");
  return local.slice(0, 1) + "•••••••" + local.slice(-5) + "@" + domain;
};

export default function Forgot() {
  const [step, setStep] = useState("ask");
  const [email, setEmail] = useState("");
  const [resent, setResent] = useState(false);
  const [err, setErr] = useState("");

  const create = (e) => {
    e.preventDefault();
    const f = new FormData(e.target);
    const a = f.get("new");
    const b = f.get("confirm");
    if (a !== b) return setErr("Passwords don’t match.");
    if (a.length < 12 || !/\d/.test(a) || !/[^A-Za-z0-9]/.test(a))
      return setErr("Use at least 12 characters, including a number and a symbol.");
    setErr("");
    setStep("done");
  };

  return (
    <div className="login">
      <AuthHero />
      <div className="login-form">
        <div className="toprow">
          <Link href="/">← Back to sign in</Link>
          <Link href="/contact">Contact support ↗</Link>
        </div>

        {step === "ask" && (
          <form style={{ display: "flex", flexDirection: "column", gap: 14 }} onSubmit={(e) => { e.preventDefault(); setStep("sent"); }}>
            <p className="eyebrow">Account recovery</p>
            <h1>Forgot your password?</h1>
            <p className="muted">No worries. We’ll help you get back on track.</p>
            <label className="field">
              Student ID
              <input required placeholder="Enter your student ID" autoComplete="username" />
            </label>
            <label className="field">
              University email
              <input required type="email" placeholder="Enter your university email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} />
            </label>
            <button className="btn" type="submit">Send reset link →</button>
            <p className="muted">Only your registered university email can receive a reset link.</p>
          </form>
        )}

        {step === "sent" && (
          <>
            <p className="eyebrow">Check your inbox</p>
            <h1>Your reset link is ready.</h1>
            <p className="muted">Follow the secure link sent to your university email.</p>
            <div className="okbox">
              <p className="eyebrow">Reset link sent to</p>
              <p style={{ marginTop: 6 }}>{mask(email)}</p>
            </div>
            <button className="btn" onClick={() => setStep("create")}>Preview password reset →</button>
            <button className="btn light" onClick={() => setResent(true)}>Resend reset email</button>
            <p className="muted">Prototype preview: no email is actually sent.</p>
          </>
        )}

        {step === "create" && (
          <form style={{ display: "flex", flexDirection: "column", gap: 14 }} onSubmit={create}>
            <p className="eyebrow">Account security</p>
            <h1>Create a new password.</h1>
            <p className="muted">Choose a strong password to protect your account.</p>
            <PasswordField label="New password" name="new" placeholder="Create a new password" autoComplete="new-password" required />
            <PasswordField label="Confirm password" name="confirm" placeholder="Re-enter your new password" autoComplete="new-password" required />
            {err ? <p className="err" role="alert">{err}</p> : <p className="muted">Use at least 12 characters, including a number and a symbol.</p>}
            <button className="btn" type="submit">Update password →</button>
          </form>
        )}

        {step === "done" && (
          <>
            <p className="eyebrow">You’re all set</p>
            <h1>Password updated.</h1>
            <p className="muted">Your password has been changed. Sign in again to continue.</p>
            <div className="okbox">
              <b>✓ Your account is secure.</b>
              <p className="muted">Sign in with your new password to continue.</p>
            </div>
            <Link href="/" className="btn" style={{ textAlign: "center" }}>Continue to sign in →</Link>
          </>
        )}
      </div>

      {resent && (
        <div className="overlay" onClick={() => setResent(false)}>
          <div className="modal" role="dialog" aria-modal="true" onClick={(e) => e.stopPropagation()}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
              <h2>Reset link sent again.</h2>
              <button className="xbtn" aria-label="Close" onClick={() => setResent(false)}>×</button>
            </div>
            <p className="muted">Check your university inbox and spam folder. Only the most recent reset link should be used.</p>
            <p className="muted">Prototype preview: no email is actually sent.</p>
            <button className="btn" onClick={() => setResent(false)}>Got it</button>
          </div>
        </div>
      )}
    </div>
  );
}