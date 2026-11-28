"use client";
import { createContext, useContext, useEffect, useRef, useState } from "react";
import { departments } from "./departments";

const REVIEW_SECONDS = 20; // review time after you upload something (use 180 for 3 minutes)
const AUTO_SECONDS = 40;   // departments that already start as "In review"

const Ctx = createContext(null);
export const useApp = () => useContext(Ctx);
const today = () => new Date().toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });

// "patrick.star@student.hcdc.edu.ph" -> "Patrick Star"
const nameFromEmail = (email) =>
  (email || "").split("@")[0].replace(/[._-]+/g, " ").replace(/\d+/g, "").trim().replace(/\b\w/g, (c) => c.toUpperCase());

export function AppProvider({ children }) {
  const [profile, setProfile] = useState({ id: "", email: "", name: "" });
  const [status, setStatus] = useState(() =>
    Object.fromEntries(departments.map((d) => [d.name, { status: d.status, date: d.date }]))
  );
  const [uploads, setUploads] = useState({});
  const [modal, setModal] = useState(false);
  const [openDept, setOpenDept] = useState(null);
  const [emailOn, setEmailOn] = useState(true);
  const [latest, setLatest] = useState({ title: "Library clearance approved", when: "18 Nov 2026 · 10:42 AM", review: false });
  const [notes, setNotes] = useState([
    { id: 1, dept: "Finance office", title: "Finance office needs your receipt", text: "Upload your final fee receipt to continue your clearance.", date: "20 Nov 2026", unread: true },
    { id: 2, dept: "Student affairs", title: "Student affairs needs your document", text: "Upload your signed clearance form to continue your clearance.", date: "19 Nov 2026", unread: true },
    { id: 3, dept: "University library", title: "Library clearance approved", text: "Your library obligations are verified.", date: "18 Nov 2026", unread: false },
    { id: 4, dept: "Academic department", title: "Academic clearance approved", text: "Your academic department has approved your clearance.", date: "19 Nov 2026", unread: false },
  ]);

  // The signed-in user: name comes from the email (or a name set in Settings), plus the ID number.
  const user = {
    id: profile.id,
    email: profile.email,
    custom: profile.name,
    name: profile.name || nameFromEmail(profile.email) || "Student",
  };

  // Keep the signed-in user after a page refresh (this tab only).
  useEffect(() => {
    try {
      const saved = sessionStorage.getItem("cc-session");
      if (saved) setProfile(JSON.parse(saved));
    } catch {}
  }, []);

  const signIn = (id, email, remember) => {
    let saved = {};
    try { saved = JSON.parse(localStorage.getItem("cc-profile-" + id) || "{}"); } catch {}
    const p = { id, email, name: saved.name || "" };
    setProfile(p);
    try {
      sessionStorage.setItem("cc-session", JSON.stringify(p));
      localStorage.setItem("cc-profile-" + id, JSON.stringify({ name: p.name }));
      if (remember) localStorage.setItem("cc-remember", JSON.stringify({ id, email }));
      else localStorage.removeItem("cc-remember");
    } catch {}
  };

  const updateProfile = (patch) => {
    const next = { ...profile, ...patch };
    setProfile(next);
    try {
      sessionStorage.setItem("cc-session", JSON.stringify(next));
      localStorage.setItem("cc-profile-" + next.id, JSON.stringify({ name: next.name }));
    } catch {}
  };

  const scheduled = useRef(new Set());
  const uploadsRef = useRef({});
  uploadsRef.current = uploads;

  const touch = (name, title, text) =>
    setNotes((n) => n.map((x) => (x.dept === name ? { ...x, title, text, date: today(), unread: true } : x)));

  const clear = (name) => {
    setStatus((s) => ({ ...s, [name]: { status: "Cleared", date: today() } }));
    touch(name, name + " clearance approved", "Your requirements for this department are verified.");
    setLatest({ title: name + " clearance approved", when: today(), review: false });
  };

  // Every department that is "In review" clears by itself after its review time.
  useEffect(() => {
    Object.entries(status).forEach(([name, s]) => {
      if (s.status !== "In review" || scheduled.current.has(name)) return;
      scheduled.current.add(name);
      const secs = uploadsRef.current[name] ? REVIEW_SECONDS : AUTO_SECONDS;
      setTimeout(() => clear(name), secs * 1000);
    });
  }, [status]);

  // The user takes action: upload something for a department that needs it.
  const submitDocument = (name, file) => {
    setUploads((u) => ({ ...u, [name]: file }));
    if (status[name].status !== "Action needed") return;
    setStatus((s) => ({ ...s, [name]: { status: "In review", date: today() } }));
    const title = name === "Finance office" ? "Finance office is reviewing your receipt" : name + " is reviewing your document";
    touch(name, title, "Your submission was received. No further action is needed.");
    setLatest({ title, when: today(), review: true });
  };
  const target = modal === true ? "Finance office" : modal;
  const submitReceipt = (file) => submitDocument(target, file);

  const markRead = (id) => setNotes((n) => n.map((x) => (x.id === id ? { ...x, unread: false } : x)));
  const markAllRead = () => setNotes((n) => n.map((x) => ({ ...x, unread: false })));

  const depts = departments.map((d) => ({ ...d, ...status[d.name] }));
  const clearedCount = depts.filter((d) => d.status === "Cleared").length;
  const percent = Math.round((clearedCount / depts.length) * 100);
  const receipt = uploads["Finance office"] || null;
  const financeCleared = status["Finance office"].status === "Cleared";
  const need = depts.filter((d) => d.status === "Action needed").map((d) => d.name);
  const waiting = depts.filter((d) => d.status === "In review").map((d) => d.name);
  const summary =
    clearedCount === depts.length ? "All departments have cleared you. Your clearance certificate is ready." :
    need.length ? "Action needed: " + need.join(", ") + "." :
    "Waiting for " + waiting.join(" and ") + " to finish review.";

  const value = {
    // data
    user, depts, notes, uploads, receipt, latest, summary,
    clearedCount, percent, financeCleared,
    modal, openDept, emailOn,
    // actions
    signIn, updateProfile, setModal, setOpenDept, setEmailOn,
    submitReceipt, submitDocument,
    markRead, markAllRead,
  };

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}