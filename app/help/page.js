import Link from "next/link";
import Shell from "@/components/Shell";

const topics = [
  { title: "Getting cleared", text: "Understand the 6 departments, statuses, and your next steps.", label: "Read clearance guidelines →", href: "#guidelines" },
  { title: "Uploading documents", text: "Prepare your files, then upload them so departments can review.", label: "Open my documents →", href: "/documents" },
  { title: "Account and access", text: "Activate your account or recover your password securely.", label: "Recover account →", href: "/forgot" },
];
const steps = [
  ["Check every department", "Review the status of all 6 departments on My clearance."],
  ["Complete outstanding requirements", "Open any item marked Action needed and finish it."],
  ["Wait for department review", "Reviews usually take 2 working days. Watch Notifications for updates."],
  ["Receive your clearance certificate", "Your certificate is issued once all 6 departments approve."],
];

export default function Help() {
  return (
    <Shell crumb="Help center">
      <div>
        <h1>Help center</h1>
        <p className="muted">A little guidance for a smoother clearance journey.</p>
      </div>

      <section className="hero">
        <div>
          <h2 style={{ fontSize: 24 }}>Let’s keep you moving.</h2>
          <p style={{ color: "#cfe0d6", marginTop: 6 }}>Find quick answers, understand your requirements, or get help from the clearance team.</p>
        </div>
        <Link href="/support" className="btn light">Contact support ↗</Link>
      </section>

      <div className="cards3">
        {topics.map((t, i) => (
          <section key={t.title} className="card" style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            <p className="muted">0{i + 1}</p>
            <h2 style={{ fontSize: 18 }}>{t.title}</h2>
            <p className="muted">{t.text}</p>
            <Link href={t.href}><b>{t.label}</b></Link>
          </section>
        ))}
      </div>

      <section className="card" style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        <h2 style={{ fontSize: 18 }}>How long does department review take?</h2>
        <p className="muted">Reviews usually take 2 working days after you submit a complete requirement. If a department needs more information, you’ll receive a notification with the next step.</p>
        <Link href="/notifications"><b>Check your notifications →</b></Link>
      </section>

      <section className="card" id="guidelines">
        <h2 style={{ fontSize: 18, marginBottom: 6 }}>Your clearance, step by step</h2>
        {steps.map(([t, d], i) => (
          <div key={t} className="item"><div><b>{i + 1}. {t}</b><p className="muted">{d}</p></div></div>
        ))}
        <Link href="/clearance" className="btn" style={{ marginTop: 10 }}>View my clearance</Link>
      </section>
    </Shell>
  );
}