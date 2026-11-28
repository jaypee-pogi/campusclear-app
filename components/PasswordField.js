"use client";
import { useState } from "react";

export default function PasswordField({ label, ...props }) {
  const [show, setShow] = useState(false);
  return (
    <label className="field">
      {label}
      <span className="pwwrap">
        <input {...props} type={show ? "text" : "password"} />
        <button
          type="button"
          className="eye"
          aria-label={show ? "Hide password" : "Show password"}
          aria-pressed={show}
          onClick={() => setShow(!show)}
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z" />
            <circle cx="12" cy="12" r="3" />
            {show && <path d="M3 3l18 18" />}
          </svg>
        </button>
      </span>
    </label>
  );
}