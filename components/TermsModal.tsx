"use client";

import { useEffect, useRef, useState } from "react";

const TERMS = [
  "All information submitted must be accurate and truthful.",
  "Your institute email will be recorded with your response.",
  "Only one application per student will be considered.",
  "Selection decisions are final and non-negotiable.",
  "By continuing, you agree to abide by all hostel and institute rules.",
];

export default function TermsModal({
  email,
  onAgree,
  onClose,
}: {
  email: string;
  onAgree: () => void;
  onClose: () => void;
}) {
  const [checked, setChecked] = useState(false);
  const dialogRef = useRef<HTMLDivElement>(null);

  // Close on Escape, keep focus trapped loosely inside the dialog
  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
    }
    document.addEventListener("keydown", onKeyDown);
    dialogRef.current?.focus();
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="terms-title"
    >
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-navy-900/60 backdrop-blur-sm animate-fade-in"
        onClick={onClose}
      />

      {/* Popup card — intentionally NOT full screen */}
      <div
        ref={dialogRef}
        tabIndex={-1}
        className="relative w-full max-w-md sm:max-w-lg bg-cream-50 rounded-2xl shadow-modal
                   border border-navy-900/5 animate-fade-in-scale outline-none
                   max-h-[85vh] flex flex-col overflow-hidden"
      >
        <div className="px-6 sm:px-8 pt-6 sm:pt-7 pb-5 border-b border-navy-900/10">
          <h2
            id="terms-title"
            className="font-serif text-2xl sm:text-[28px] font-semibold text-navy-900"
          >
            Terms &amp; Conditions
          </h2>
          <p className="mt-1.5 text-sm text-slate-450">
            Signed in as{" "}
            <span className="font-medium text-navy-700">{email}</span>
          </p>
        </div>

        <div className="px-6 sm:px-8 py-5 overflow-y-auto">
          <p className="text-[15px] text-navy-700 leading-relaxed">
            Please read the following terms carefully before applying to the
            Hostel Committee.
          </p>
          <ol className="mt-4 space-y-3">
            {TERMS.map((term, i) => (
              <li key={i} className="flex gap-3 text-[15px] text-navy-700 leading-relaxed">
                <span className="shrink-0 font-serif font-semibold text-amber-500">
                  {i + 1}.
                </span>
                <span>{term}</span>
              </li>
            ))}
          </ol>
          <p className="mt-4 text-sm italic text-slate-450">
            Full terms &amp; conditions will be provided by the committee.
          </p>
        </div>

        <div className="px-6 sm:px-8 py-5 border-t border-navy-900/10 bg-cream-100/60 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
          <label className="flex items-center gap-2.5 text-sm text-navy-800 cursor-pointer select-none">
            <input
              type="checkbox"
              checked={checked}
              onChange={(e) => setChecked(e.target.checked)}
              className="h-4 w-4 rounded border-navy-700/30 text-navy-700 focus-ring accent-navy-700"
            />
            I agree to the terms
          </label>
          <button
            type="button"
            disabled={!checked}
            onClick={onAgree}
            className="focus-ring rounded-full px-6 py-2.5 text-sm font-semibold text-white
                       bg-navy-700 enabled:hover:bg-navy-800 transition-colors
                       disabled:bg-navy-700/40 disabled:cursor-not-allowed whitespace-nowrap"
          >
            I Agree — Continue
          </button>
        </div>
      </div>
    </div>
  );
}
