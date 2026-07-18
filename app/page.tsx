"use client";

import { Suspense, useState } from "react";
import { useSession, signOut } from "next-auth/react";
import { useSearchParams } from "next/navigation";
import SignInCard from "@/components/SignInCard";
import TermsModal from "@/components/TermsModal";
import ApplicationForm from "@/components/ApplicationForm";
import SuccessScreen from "@/components/SuccessScreen";

type Stage = "terms" | "form" | "success";

function HomeContent() {
  const { data: session, status } = useSession();
  const searchParams = useSearchParams();
  const authError = searchParams.get("error") === "AccessDenied";

  const [stage, setStage] = useState<Stage>("terms");
  const [showTerms, setShowTerms] = useState(true);

  if (status === "loading") {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-sm text-slate-450">Loading…</p>
      </div>
    );
  }

  const email = session?.user?.email ?? "";

  if (!session) {
    return <SignInCard authError={authError} />;
  }

  return (
    <>
      {/* Base layer behind the modal */}
      {stage === "terms" && (
        <div className="min-h-screen flex items-center justify-center px-4">
          <div className="w-full max-w-2xl h-64 rounded-2xl bg-cream-50/60 border border-navy-900/5" />
        </div>
      )}
      {stage === "form" && (
        <ApplicationForm email={email} onSubmitted={() => setStage("success")} />
      )}
      {stage === "success" && <SuccessScreen email={email} />}

      {stage === "terms" && showTerms && (
        <TermsModal
          email={email}
          onAgree={() => {
            setShowTerms(false);
            setStage("form");
          }}
          onClose={() => signOut()}
        />
      )}
    </>
  );
}

export default function Home() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center">
          <p className="text-sm text-slate-450">Loading…</p>
        </div>
      }
    >
      <HomeContent />
    </Suspense>
  );
}
