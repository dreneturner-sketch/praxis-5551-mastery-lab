// src/components/DiagnosticResultsScreen.tsx
// Praxis 5551 Mastery Lab — Diagnostic Baseline Results
// Shows where the learner would stand today + upgrade call-to-action.
// No retake: the diagnostic is a one-time baseline.
// A VirtualVillageMom Learning Systems product

"use client";

import { DiagnosticResult } from "@/types/quiz";

interface Props {
  result: DiagnosticResult;
  onContinue: () => void;
  onUpgrade?: () => void;
}

function getScoreColor(pct: number): string {
  if (pct >= 80) return "text-emerald-600";
  if (pct >= 65) return "text-amber-500";
  return "text-rose-500";
}

function getVerdict(pct: number): { headline: string; body: string } {
  if (pct >= 88)
    return {
      headline: "You are projected ready to test.",
      body: "An exceptional starting point. With targeted practice on your lowest domain, you can walk into the Praxis 5551 with confidence.",
    };
  if (pct >= 78)
    return {
      headline: "You are projected almost ready.",
      body: "You are close. A focused study plan closing the gaps below would likely put you at passing-level performance.",
    };
  if (pct >= 65)
    return {
      headline: "You are making progress.",
      body: "There is a solid foundation here, but several domains need strengthening before test day.",
    };
  if (pct >= 50)
    return {
      headline: "You are building your foundation.",
      body: "This is exactly where the Mastery Lab is designed to help. The gap to passing is closeable with consistent practice.",
    };
  return {
    headline: "You are at the early stage.",
    body: "Do not be discouraged — a diagnostic this tough is meant to show you the full terrain. With a structured plan, you can reach passing-level performance.",
  };
}

export default function DiagnosticResultsScreen({ result, onContinue, onUpgrade }: Props) {
  const verdict = getVerdict(result.projectedReadiness);
  const dateStr = new Date(result.dateTaken).toLocaleDateString(undefined, {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-950 via-indigo-900 to-violet-900 py-10 px-4">
      <div className="max-w-2xl mx-auto space-y-6">

        {/* Score hero */}
        <div className="bg-white rounded-2xl shadow-2xl p-8 text-center">
          <p className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-2">
            Diagnostic Baseline · {dateStr}
          </p>
          <p className="text-sm font-semibold text-indigo-600 mb-3">
            Projected Praxis 5551 Readiness
          </p>
          <p className={`text-7xl font-extrabold tabular-nums ${getScoreColor(result.projectedReadiness)}`}>
            {result.projectedReadiness}%
          </p>
          <p className="text-slate-600 mt-2 text-sm">
            {result.correct} / {result.totalQuestions} correct · {result.percentage}% raw
          </p>
          <p className="text-indigo-700 font-semibold mt-3">{result.readinessLabel}</p>
          <div className="mt-5 pt-5 border-t border-slate-100">
            <p className="text-slate-800 font-bold text-base">{verdict.headline}</p>
            <p className="text-slate-500 text-sm mt-2 leading-relaxed">{verdict.body}</p>
          </div>
        </div>

        {/* Domain breakdown */}
        <div className="bg-white rounded-2xl shadow-sm p-6 space-y-4">
          <h3 className="text-base font-bold text-gray-900">Domain Breakdown</h3>
          <p className="text-xs text-gray-500 -mt-2">
            Blueprint-weighted. Your lowest domains are your highest-leverage study targets.
          </p>
          <div className="space-y-3">
            {result.domainBreakdown
              .slice()
              .sort((a, b) => a.percentage - b.percentage)
              .map((d) => (
                <div key={d.domain} className="space-y-1">
                  <div className="flex justify-between items-center text-xs text-gray-600">
                    <span className="font-medium pr-2">{d.domain}</span>
                    <span className="font-semibold text-gray-800 whitespace-nowrap">
                      {d.percentage}% ({d.correct}/{d.attempted})
                    </span>
                  </div>
                  <div className="w-full bg-gray-100 rounded-full h-2 overflow-hidden">
                    <div
                      className={`h-full rounded-full ${
                        d.percentage >= 80
                          ? "bg-emerald-500"
                          : d.percentage >= 65
                          ? "bg-amber-500"
                          : "bg-rose-500"
                      }`}
                      style={{ width: `${d.percentage}%` }}
                    />
                  </div>
                </div>
              ))}
          </div>
        </div>

        {/* Upgrade CTA */}
        <div className="bg-gradient-to-br from-amber-50 to-orange-50 border-2 border-amber-200 rounded-2xl p-6 text-center space-y-3">
          <div className="flex justify-center">
            <span className="inline-flex items-center gap-1.5 bg-amber-500 text-white text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full">
              Unlock Full Preparation
            </span>
          </div>
          <h3 className="text-lg font-extrabold text-gray-900">
            You have taken the diagnostic. Now close the gap to passing.
          </h3>
          <p className="text-sm text-gray-600 leading-relaxed">
            Upgrade to the full Mastery Lab for all 1,601 ETS-style questions, simulated exams,
            challenge sessions, intelligent adaptive practice, and a personalized study path that
            targets your weakest domains first.
          </p>
          <ul className="text-xs text-gray-600 text-left space-y-1 max-w-md mx-auto">
            <li>• Full simulated Praxis exams (120 questions, timed)</li>
            <li>• Adaptive practice that focuses on what you miss</li>
            <li>• Spaced-repetition review of missed questions</li>
            <li>• Detailed explanations and ETS strategy insights on every item</li>
          </ul>
          {onUpgrade && (
            <button
              onClick={onUpgrade}
              className="w-full bg-amber-500 hover:bg-amber-600 text-white font-bold text-base py-3.5 rounded-xl transition-colors shadow-sm"
            >
              Upgrade to Full Mastery Lab
            </button>
          )}
        </div>

        {/* Continue */}
        <div className="text-center pb-4">
          <button
            onClick={onContinue}
            className="text-indigo-200 hover:text-white font-semibold text-sm underline underline-offset-4"
          >
            Continue to Dashboard
          </button>
        </div>
      </div>
    </div>
  );
}
