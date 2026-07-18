"use client";

import { useEffect, useState } from "react";

type StatusModalProps = {
  open: boolean;
  title: string;
  message: string;
};

export default function StatusModal({
  open,
  title,
  message,
}: StatusModalProps) {
  const [countdown, setCountdown] = useState(5);

  useEffect(() => {
    if (!open) {
      setCountdown(5);
      return;
    }

    setCountdown(5);

    const timer = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [open]);

  if (!open) return null;

  const isSuccess = title === "Application Submitted";

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm animate-fade-in">
      <div className="w-[92%] max-w-md rounded-3xl bg-cream-50 border border-navy-900/10 shadow-2xl p-8 animate-slide-up">

        {/* Icon */}
        <div className="flex justify-center">
          <div
            className={`h-16 w-16 rounded-full flex items-center justify-center text-3xl ${
              isSuccess
                ? "bg-green-100 text-green-600"
                : "bg-amber-100 text-amber-600"
            }`}
          >
            {isSuccess ? "✓" : "!"}
          </div>
        </div>

        {/* Title */}
        <h2 className="mt-6 text-center font-serif text-3xl font-semibold text-navy-900">
          {title}
        </h2>

        {/* Message */}
        <p className="mt-4 text-center text-[15px] leading-7 text-slate-600">
          {message}
        </p>

        {/* Countdown */}
        <div className="mt-8 rounded-xl bg-navy-900/5 border border-navy-900/10 px-4 py-3">
          <p className="text-center text-sm text-slate-600">
            Signing you out in{" "}
            <span className="font-bold text-navy-900">
              {countdown}
            </span>{" "}
            second{countdown === 1 ? "" : "s"}...
          </p>
        </div>

        {/* Footer */}
        <div className="mt-6 flex justify-center">
          <div className="h-1.5 w-16 rounded-full bg-amber-400"></div>
        </div>

      </div>
    </div>
  );
}