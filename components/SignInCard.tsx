"use client";

import { signIn } from "next-auth/react";
import { ALLOWED_EMAIL_DOMAIN } from "@/lib/formConfig";

export default function SignInCard({ authError }: { authError: boolean }) {
  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md bg-cream-50 rounded-2xl shadow-card border border-navy-900/5 p-7 sm:p-9 animate-slide-up">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-400/15 px-3 py-1 text-[11px] font-semibold tracking-[0.12em] text-amber-500 uppercase">
          <span className="h-1.5 w-1.5 rounded-full bg-amber-500" />
          Verified Access Only
        </span>
        <div className="mt-4 flex items-center gap-3">
          <img src="/logo.jpeg" alt="Student Gymkhana logo" className="h-14 w-14 sm:h-16 sm:w-16 rounded-full object-cover" />
          <span className="text-lg sm:text-xl font-semibold tracking-[0.1em] text-navy-700 uppercase">
            Student Gymkhana
          </span>
        </div>
        <h1 className="mt-5 font-serif text-[34px] sm:text-[38px] leading-[1.1] font-semibold text-navy-900">
          Cultural Committee
          <br />
          <span className="italic text-navy-600">Applications</span>
        </h1>

        <p className="mt-4 text-[15px] text-slate-450 leading-relaxed">
          Sign in with your{" "}
          <span className="font-medium text-navy-800">
            @{ALLOWED_EMAIL_DOMAIN}
          </span>{" "}
          Google account to verify your identity before filling the form.
        </p>

        {authError && (
          <div className="mt-5 rounded-lg bg-red-50 border border-red-200 px-4 py-3 text-sm text-red-700">
            That account isn&apos;t recognized as a verified{" "}
            <span className="font-medium">@{ALLOWED_EMAIL_DOMAIN}</span> email.
            Please sign in with your institute account.
          </div>
        )}

        <button
          type="button"
          onClick={() => signIn("google")}
          className="focus-ring mt-7 w-full flex items-center justify-center gap-3 rounded-full
                     bg-navy-800 hover:bg-navy-900 transition-colors py-3.5 text-[15px] font-semibold text-white"
        >
          <GoogleGlyph />
          Sign in with Google
        </button>

        <p className="mt-4 text-center text-xs text-slate-450">
          Only verified institute emails can submit an application.
        </p>
      </div>
    </div>
  );
}

function GoogleGlyph() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
      <path
        fill="#4285F4"
        d="M17.64 9.2c0-.64-.06-1.25-.16-1.84H9v3.48h4.84a4.14 4.14 0 0 1-1.8 2.72v2.26h2.9c1.7-1.57 2.7-3.88 2.7-6.62z"
      />
      <path
        fill="#34A853"
        d="M9 18c2.43 0 4.47-.8 5.96-2.18l-2.9-2.26c-.8.54-1.84.86-3.06.86-2.35 0-4.34-1.59-5.05-3.72H.9v2.33A9 9 0 0 0 9 18z"
      />
      <path
        fill="#FBBC05"
        d="M3.95 10.7A5.4 5.4 0 0 1 3.66 9c0-.59.1-1.17.29-1.7V4.97H.9A9 9 0 0 0 0 9c0 1.45.35 2.83.9 4.03l3.05-2.33z"
      />
      <path
        fill="#EA4335"
        d="M9 3.58c1.32 0 2.51.46 3.44 1.35l2.58-2.58C13.46.89 11.43 0 9 0A9 9 0 0 0 .9 4.97l3.05 2.33C4.66 5.17 6.65 3.58 9 3.58z"
      />
    </svg>
  );
}
