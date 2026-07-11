// src/components/ProgressBar.tsx
// Animated progress bar for quiz session

"use client";

interface Props {
  current: number;   // 1-based question number currently being viewed
  total: number;
  correct: number;
  answered: number; // questions actually submitted so far (attempts.length)
}

export function ProgressBar({ current, total, correct, answered }: Props) {
  // Bar fill reflects position in the test (how far along you are)
  const progressPercent =
    total > 0 ? Math.round((Math.min(current, total) / total) * 100) : 0;
  // Accuracy reflects only questions actually answered — never the current unsubmitted one
  const accuracy =
    answered > 0 ? Math.round((correct / answered) * 100) : 0;

  return (
    <div className="w-full max-w-3xl mx-auto mb-6">
      <div className="flex justify-between items-center mb-2 text-xs font-semibold text-slate-500">
        <span>Progress</span>
        <span>
          {correct}/{answered} correct
          {answered > 0 ? ` · ${accuracy}% accuracy` : ""}
        </span>
      </div>
      <div className="h-2 w-full rounded-full bg-slate-200 overflow-hidden">
        <div
          className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-violet-500 transition-all duration-500"
          style={{ width: `${progressPercent}%` }}
        />
      </div>
    </div>
  );
}