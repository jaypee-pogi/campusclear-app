"use client";
import Link from "next/link";
import SupportForm from "@/components/SupportForm";

export default function Contact() {
  return (
    <div className="pubwrap">
      <header className="pubtop">
        <span className="logo">campusclear</span>
        <Link href="/">← Back to sign in</Link>
      </header>
      <div className="pubmain">
        <SupportForm />
      </div>
    </div>
  );
}