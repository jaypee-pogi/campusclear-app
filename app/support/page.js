"use client";
import Shell from "@/components/Shell";
import SupportForm from "@/components/SupportForm";

export default function Support() {
  return (
    <Shell crumb="Contact support">
      <SupportForm showHelp />
    </Shell>
  );
}