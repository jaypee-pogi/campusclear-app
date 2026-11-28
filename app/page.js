"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import AuthHero from "@/components/AuthHero";
import PasswordField from "@/components/PasswordField";
import { useApp } from "@/lib/AppContext";

export default function Login() {
  const router = useRouter();
  const { signIn } = useApp();
  const [id, setId] = useState("");
  const [email, setEmail] = useState("");
  const [remember, setRemember] = useState(false);

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem("cc-remember") || "null");
      if (saved) { setId(saved.id); setEmail(saved.email); setRemember(true); }
    } catch {}
  }, []);

  const submit = (e) => {
    e.preventDefault();
    signIn(id.trim(), email.trim(), remember);
    router.push("/home");
  };

  return (
    <div className="login">
      <AuthHero />
      <form className="login-form" onSubmit={submit}>
        <div className="toprow">
          <span />
          <span className="muted">Need a hand? <Link href="/contact"><b>Contact support ↗</b></Link></span>
        </div>
        <p className="eyebrow">Welcome back</p>
        <h1>Your next chapter awaits.</h1>
        <p className="muted">Sign in to manage and track your student clearance.</p>
        <label className="field">
          ID number
          <input value={id} onChange={(e) => setId(e.target.value)} placeholder="Enter your ID number" autoComplete="off" required />
        </label>
        <label className="field">
          Email
          <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Enter your email" autoComplete="email" required />
        </label>
        <PasswordField label="Password" placeholder="Enter your password" autoComplete="current-password" required />
        <div className="checkrow">
          <label><input type="checkbox" checked={remember} onChange={(e) => setRemember(e.target.checked)} /> Remember me</label>
          <Link href="/forgot"><b>Forgot password?</b></Link>
        </div>
        <button className="btn" type="submit">Sign in →</button>
        <p className="muted" style={{ textAlign: "center" }}>First time here? <Link href="/activate"><b>Activate your account</b></Link></p>
        <p className="muted">Use the credentials provided by your university.</p>
      </form>
    </div>
  );
}