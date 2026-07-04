// src/components/ScoreCard.tsx
// End-of-session summary with score, domain breakdown, and mastery status

"use client";

import { SessionProgress, MasteryProfile } from "@/types/quiz";
import { questions } from "@/data/questions";

interface Props {
  session: SessionProgress | null;
  masteryProfile: MasteryProfile;
  onStudyAgain: () => void;
  onReviewMistakes: () => void;
}

function getScoreColor(pct: number): string {
  if (pct >= 80) return "text-emerald-600";
  if (pct >= 60) return "text-amber-500";
  return "text-rose-500";
}

function getScoreMessage(pct: number): string {
  if (pct >= 90) return "Outstanding! You are mastery-level on this content.";
  if (pct >= 80) return "Great work! You are approaching passing-level performance.";
  if (pct >= 70) return "Good progress. Review explanations to close the gap.";
  if (pct >= 60) return "Keep studying. Focus on your weak domains below.";
  return "More review needed. Read each explanation carefully before your next session.";
}

export function ScoreCard({ session, masteryProfile, onStudyAgain, onReviewMistakes }: Props) {
  if (!session) return null;

  const sessionPct =
    session.totalQuestions > 0
      ? Math.round((session.score / session.totalQuestions) * 100)
      : 0;

  const missedQuestions = session.attempts
    .filter((a) => !a.isCorrect)
    .map((a) => questions.find((q) => q.id === a.questionId))
    .filter(Boolean);

  return (
    <div className="w-full max-w-3xl mx-auto space-y-6">
      {/* Score hero */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-8 text-center">
        <p className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-2">
          Session Score
        </p>
        <p className={`text-7xl font-extrabold tabular-nums ${getScoreColor(sessionPct)}`}>
          {sessionPct}%
        </p>
        <p className="text-slate-600 mt-2 text-sm">
          {session.score} / {session.totalQuestions} correct
        </p>
        <p className="text-slate-500 mt-3 text-sm italic">{getScoreMessage(sessionPct)}</p>
      </div>

      {/* Cumulative stats */}
      <div className="grid grid-cols-3 gap-4">
        {[
          { label: "Total Questions", value: masteryProfile.totalAttempted },
          { label: "Total Correct", value: masteryProfile.totalCorrect },
          {
            label: "Overall Accuracy",
            value: `${masteryProfile.overallPercentage}%`,
          },
        ].map((stat) => (
          <div
            key={stat.label}
            className="bg-white rounded-xl border border-slate-200 p-4 text-center shadow-sm"
          >
            <p className="text-2xl font-bold text-slate-800">{stat.value}</p>
            <p className="text-xs text-slate-500 mt-1">{stat.label}</p>
          </div>
        ))}
      </div>

      {/* Domain performance */}
      {masteryProfile.domainPerformance.length > 0 && (
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6">
          <h3 className="text-sm font-bold text-slate-700 mb-4 uppercase tracking-wide">
            Domain Performance
          </h3>
          <div className="space-y-3">
            {masteryProfile.domainPerformance
              .sort((a, b) => b.percentage - a.percentage)
              .map((d) => (
                <div key={d.domain}>
                  <div className="flex justify-between text-xs font-medium text-slate-600 mb-1">
                    <span>{d.domain}</span>
                    <span>
                      {d.correct}/{d.attempted} · {d.percentage}%
                    </span>
                  </div>
                  <div className="h-2 w-full rounded-full bg-slate-100">
                    <div
                      className={`h-full rounded-full transition-all duration-700 ${
                        d.percentage >= 80
                          ? "bg-emerald-500"
                          : d.percentage >= 60
                          ? "bg-amber-400"
                          : "bg-rose-400"
                      }`}
                      style={{ width: `${d.percentage}%` }}
                    />
                  </div>
                </div>
              ))}
          </div>
        </div>
      )}

      {/* Missed questions review */}
      {missedQuestions.length > 0 && (
        <div className="bg-rose-50 rounded-2xl border border-rose-100 p-5">
          <h3 className="text-sm font-bold text-rose-700 mb-3 uppercase tracking-wide">
            Questions to Review ({missedQuestions.length})
          </h3>
          <ul className="space-y-2">
            {missedQuestions.map((q) => (
              <li key={q!.id} className="text-sm text-rose-800">
                <span className="font-semibold">{q!.domain}:</span> {q!.stem.slice(0, 80)}...
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Action buttons */}
      <div className="flex gap-3 flex-wrap">
        <button
          onClick={onStudyAgain}
          className="flex-1 min-w-[160px] bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-xl py-3 px-6 transition-colors shadow-sm"
        >
          Study Again
        </button>
        {missedQuestions.length > 0 && (
          <button
            onClick={onReviewMistakes}
            className="flex-1 min-w-[160px] bg-white hover:bg-rose-50 text-rose-700 font-semibold rounded-xl py-3 px-6 border border-rose-200 transition-colors shadow-sm"
          >
            Review Mistakes
          </button>
        )}
      </div>
    </div>
  );
}
