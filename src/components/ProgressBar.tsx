// src/components/ProgressBar.tsx
// Animated progress bar for quiz session

"use client";

interface Props {
  current: number;
  total: number;
  correct: number;
}

export function ProgressBar({ current, total, correct }: Props) {
  const answered = Math.min(current + 1, total);

  const progressPercent =
    total > 0 ? Math.round((answered / total) * 100) : 0;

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