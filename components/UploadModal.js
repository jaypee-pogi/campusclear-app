"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { useApp } from "@/lib/AppContext";

export default function UploadModal() {
  const { modal, setModal, submitReceipt } = useApp();
  const router = useRouter();
  const [file, setFile] = useState(null);
  const [done, setDone] = useState(false);
  if (!modal) return null;
  const finance = modal === true;
  const dept = finance ? "Finance office" : modal;
  const what = finance ? "fee receipt" : "clearance form";
  const close = () => { setModal(false); setFile(null); setDone(false); };
  return (
    <div className="overlay" onClick={close}>
      <div className="modal" role="dialog" aria-modal="true" onClick={(e) => e.stopPropagation()}>
        {done ? (
          <>
            <h2>{finance ? "Receipt submitted." : "Form submitted."}</h2>
            <p className="muted">{dept} is now reviewing it. Your status updates automatically.</p>
            <button className="btn" onClick={() => { close(); router.push("/documents"); }}>View my documents</button>
          </>
        ) : (
          <>
            <h2>Upload your {what}</h2>
            <p className="muted">For: {dept}. Accepted files: PDF, JPG or PNG, up to 5 MB.</p>
            <input type="file" accept=".pdf,.jpg,.jpeg,.png" onChange={(e) => setFile(e.target.files[0] || null)} />
            {file && <p className="muted">Selected: {file.name}</p>}
            <div className="row">
              <button className="btn light" onClick={close}>Cancel</button>
              <button className="btn" disabled={!file} onClick={() => { submitReceipt(file.name); setDone(true); }}>Submit for review</button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}