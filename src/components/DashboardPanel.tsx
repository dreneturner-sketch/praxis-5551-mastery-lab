// src/components/DashboardPanel.tsx
// Landing/home screen shown before a session starts

"use client";

import { MasteryProfile } from "@/types/quiz";
import { TOTAL_QUESTIONS } from "@/data/questions";

interface Props {
  masteryProfile: MasteryProfile;
  onStart: (count: number) => void;
  onClearProgress: () => void;
}

const SESSION_OPTIONS = [5, 10, 15, questions_count()] as const;

function questions_count() {
  return TOTAL_QUESTIONS;
}

export function DashboardPanel({ masteryProfile, onStart, onClearProgress }: Props) {
  const hasHistory = masteryProfile.totalAttempted > 0;

  return (
    <div className="w-full max-w-3xl mx-auto space-y-8">
      {/* Hero */}
      <div className="text-center space-y-3">
        <div className="inline-flex items-center gap-2 bg-indigo-50 text-indigo-700 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest">
          Praxis 5551 · Health Education
        </div>
        <h1 className="text-4xl font-extrabold text-slate-900 leading-tight">
          Mastery Lab
        </h1>
        <p className="text-slate-500 max-w-md mx-auto text-sm leading-relaxed">
          Original ETS-style practice questions with full explanations and
          intelligent progress tracking.
        </p>
      </div>

      {/* Mastery summary — shown after first session */}
      {hasHistory && (
        <div className="grid grid-cols-3 gap-4">
          {[
            {
              label: "Questions Attempted",
              value: masteryProfile.totalAttempted,
            },
            { label: "Correct Answers", value: masteryProfile.totalCorrect },
            {
              label: "Overall Accuracy",
              value: `${masteryProfile.overallPercentage}%`,
              highlight: true,
            },
          ].map((stat) => (
            <div
              key={stat.label}
              className="bg-white rounded-xl border border-slate-200 p-4 text-center shadow-sm"
            >
              <p
                className={`text-2xl font-bold ${
                  stat.highlight
                    ? masteryProfile.overallPercentage >= 80
                      ? "text-emerald-600"
                      : masteryProfile.overallPercentage >= 60
                      ? "text-amber-500"
                      : "text-rose-500"
                    : "text-slate-800"
                }`}
              >
                {stat.value}
              </p>
              <p className="text-xs text-slate-500 mt-1">{stat.label}</p>
            </div>
          ))}
        </div>
      )}

      {/* Weak domains warning */}
      {masteryProfile.weakDomains.length > 0 && (
        <div className="bg-amber-50 border border-amber-200 rounded-xl p-4">
          <p className="text-xs font-bold text-amber-700 uppercase tracking-wide mb-2">
            Focus Areas
          </p>
          <ul className="space-y-1">
            {masteryProfile.weakDomains.map((d) => (
              <li key={d} className="text-sm text-amber-800">
                · {d}
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Start session options */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 space-y-4">
        <h2 className="text-sm font-bold text-slate-700 uppercase tracking-wide">
          Start a Practice Session
        </h2>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {[5, 10, 15, TOTAL_QUESTIONS].map((count) => (
            <button
              key={count}
              onClick={() => onStart(count)}
              className="flex flex-col items-center justify-center bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl py-4 px-3 font-semibold transition-colors shadow-sm"
            >
              <span className="text-2xl font-extrabold">{count}</span>
              <span className="text-xs mt-1 opacity-80">
                {count === TOTAL_QUESTIONS ? "Full Set" : "Questions"}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Domains covered */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6">
        <h2 className="text-sm font-bold text-slate-700 uppercase tracking-wide mb-3">
          Content Domains Covered
        </h2>
        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          {[
            "Health Behavior Theory",
            "Health Education Planning",
            "Assessment & Evaluation",
            "Advocacy & Communication",
            "Administration & Management",
            "Community & Public Health",
            "Professionalism & Ethics",
          ].map((domain) => {
            const perf = masteryProfile.domainPerformance.find(
              (d) => d.domain === domain
            );
            return (
              <li
                key={domain}
                className="flex items-center justify-between text-sm text-slate-700 py-1.5 border-b border-slate-100 last:border-0"
              >
                <span>{domain}</span>
                {perf && (
                  <span
                    className={`text-xs font-bold ${
                      perf.percentage >= 80
                        ? "text-emerald-600"
                        : perf.percentage >= 60
                        ? "text-amber-500"
                        : "text-rose-500"
                    }`}
                  >
                    {perf.percentage}%
                  </span>
                )}
              </li>
            );
          })}
        </ul>
      </div>

      {/* Clear progress */}
      {hasHistory && (
        <div className="text-center">
          <button
            onClick={onClearProgress}
            className="text-xs text-slate-400 hover:text-rose-500 underline transition-colors"
          >
            Reset all progress
          </button>
        </div>
      )}
    </div>
  );
}
