"use client";
import { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useApp } from "@/lib/AppContext";
import UploadModal from "./UploadModal";
import DeptModal from "./DeptModal";

export default function Shell({ crumb, children }) {
  const path = usePathname();
  const router = useRouter();
  const { notes, user } = useApp();
  const [menu, setMenu] = useState(false);
  const [confirmOut, setConfirmOut] = useState(false);
  const unread = notes.filter((n) => n.unread).length;
  const links = [
    { href: "/home", label: "Home" },
    { href: "/clearance", label: "My clearance" },
    { href: "/documents", label: "Documents" },
    { href: "/notifications", label: "Notifications", badge: unread },
  ];
  const cls = (h) => "nav" + (path === h ? " active" : "");
  return (
    <div className="shell">
      <aside className="side">
        <div className="logo">campusclear</div>
        {links.map((l) => (
          <Link key={l.label} href={l.href} className={cls(l.href)}>
            {l.label}{l.badge > 0 && <span className="badge">{l.badge}</span>}
          </Link>
        ))}
        <div className="help">
          <b>A little help?</b>
          <p className="muted">Find answers and keep your clearance moving.</p>
          <Link href="/help"><b>Visit help center</b></Link>
        </div>
      </aside>
      <div>
        <header className="top">
          <span className="muted">Workspace / {crumb}</span>
          <span style={{ display: "flex", gap: 14, alignItems: "center" }}>
            <span className="session">2025 / 2026 session</span>
            <Link
              href="/notifications"
              className={"bell" + (path === "/notifications" ? " on" : "")}
              aria-label={unread > 0 ? `Notifications, ${unread} unread` : "Notifications"}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9" />
                <path d="M10.3 21a1.94 1.94 0 0 0 3.4 0" />
              </svg>
              {unread > 0 && <i className="belldot" />}
            </Link>
            <div className="user">
              <button className="userbtn" aria-expanded={menu} onClick={() => setMenu(!menu)}>
                <span><b>{user.name.toUpperCase()}</b><br /><span className="muted">{user.id}</span></span>
                <span aria-hidden="true">{menu ? "⌃" : "⌄"}</span>
              </button>
              {menu && (
                <>
                  <div className="backdrop" onClick={() => setMenu(false)} />
                  <div className="menu">
                    <b>{user.name.toUpperCase()}</b>
                    <p className="muted">{user.id}</p>
                    <hr />
                    <Link href="/settings" onClick={() => setMenu(false)}>Profile & settings <span>→</span></Link>
                    <button onClick={() => { setMenu(false); setConfirmOut(true); }}>Sign out <span>→</span></button>
                    <button onClick={() => setMenu(false)}>Close menu <span>×</span></button>
                  </div>
                </>
              )}
            </div>
          </span>
        </header>
        <main>{children}</main>
      </div>

      <DeptModal />
      <UploadModal />

      {confirmOut && (
        <div className="overlay" onClick={() => setConfirmOut(false)}>
          <div className="modal" role="dialog" aria-modal="true" aria-labelledby="out-title" onClick={(e) => e.stopPropagation()}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
              <h2 id="out-title" style={{ fontSize: 24 }}>Ready to sign out?</h2>
              <button className="xbtn" aria-label="Close" onClick={() => setConfirmOut(false)}>×</button>
            </div>
            <p className="muted">Your submitted requirements and clearance progress will stay saved.</p>
            <div className="row" style={{ marginTop: 24 }}>
              <button className="btn light grow" onClick={() => setConfirmOut(false)}>Stay signed in</button>
              <button className="btn grow" onClick={() => { setConfirmOut(false); router.push("/"); }}>Sign out →</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}