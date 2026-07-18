"use client";

export default function SuccessScreen({ email }: { email: string }) {
  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md bg-cream-50 rounded-2xl shadow-card border border-navy-900/5 p-8 sm:p-10 text-center animate-fade-in-scale">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-amber-400/15">
          <svg width="26" height="26" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path
              d="M5 13l4 4L19 7"
              stroke="#D89440"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
        <h1 className="mt-5 font-serif text-2xl sm:text-[28px] font-semibold text-navy-900">
          Application Submitted
        </h1>
        <p className="mt-3 text-[15px] text-slate-450 leading-relaxed">
          Thanks — your response has been recorded against{" "}
          <span className="font-medium text-navy-800">{email}</span>. The committee will
          review applications and reach out with next steps.
        </p>
      </div>
    </div>
  );
}
