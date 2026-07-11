// src/components/DiagnosticIntroScreen.tsx
// Praxis 5551 Mastery Lab — Diagnostic introduction (first launch, post-onboarding)
// A VirtualVillageMom Learning Systems product

"use client";

import { DIAGNOSTIC_QUESTION_COUNT, DIAGNOSTIC_TIME_LIMIT_MINUTES } from "@/data/diagnosticExam";

interface Props {
  learnerName?: string;
  onStart: () => void;
}

export default function DiagnosticIntroScreen({ learnerName, onStart }: Props) {
  const firstName = learnerName?.trim().split(" ")[0];

  return (
    <div className="fixed inset-0 z-50 bg-gradient-to-br from-indigo-950 via-indigo-900 to-violet-900 flex items-center justify-center px-4 py-8 overflow-y-auto">
      <div className="w-full max-w-lg">

        {/* Brand badge */}
        <div className="text-center mb-6">
          <h1 className="text-3xl sm:text-4xl font-extrabold text-white mb-2 leading-tight">
            Diagnostic Baseline
          </h1>
          <p className="text-indigo-200 text-sm sm:text-base max-w-sm mx-auto leading-relaxed">
            Let's see where you stand today.
          </p>
        </div>

        {/* Card */}
        <div className="bg-white rounded-2xl shadow-2xl p-6 sm:p-8 space-y-6">

          <div>
            <h2 className="text-lg font-bold text-gray-900 mb-1">
              {firstName ? `${firstName}, this is your starting line.` : "This is your starting line."}
            </h2>
            <p className="text-sm text-gray-500">
              A {DIAGNOSTIC_QUESTION_COUNT}-question assessment drawn from some of the toughest
              ETS-style items in the bank. It is meant to be challenging.
            </p>
          </div>

          {/* What it does */}
          <div className="bg-indigo-50 border border-indigo-100 rounded-xl p-4 space-y-2">
            <p className="text-xs font-bold uppercase tracking-wider text-indigo-700">What you get</p>
            <ul className="text-sm text-gray-700 space-y-1.5">
              <li>• Your projected Praxis 5551 readiness score</li>
              <li>• A domain-by-domain breakdown of strengths and gaps</li>
              <li>• A permanent baseline on your dashboard to measure progress against</li>
            </ul>
          </div>

          {/* Important notes */}
          <div className="space-y-2">
            <div className="flex gap-2 text-sm text-gray-600">
              <span className="text-amber-500 font-bold">●</span>
              <span>
                <strong>About {DIAGNOSTIC_TIME_LIMIT_MINUTES} minutes.</strong> Find a quiet moment
                where you can focus uninterrupted.
              </span>
            </div>
            <div className="flex gap-2 text-sm text-gray-600">
              <span className="text-amber-500 font-bold">●</span>
              <span>
                <strong>One time only.</strong> You cannot retake the diagnostic — you will see your
                results on your dashboard going forward.
              </span>
            </div>
            <div className="flex gap-2 text-sm text-gray-600">
              <span className="text-amber-500 font-bold">●</span>
              <span>
                <strong>Answer honestly.</strong> Guessing inflates your baseline. Treat it like the
                real exam.
              </span>
            </div>
          </div>

          {/* Start */}
          <button
            onClick={onStart}
            className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-base py-3.5 rounded-xl transition-colors shadow-sm"
          >
            Start the Diagnostic
          </button>

          <p className="text-xs text-center text-gray-400">
            Your results are saved locally on this device.
          </p>
        </div>
      </div>
    </div>
  );
}
