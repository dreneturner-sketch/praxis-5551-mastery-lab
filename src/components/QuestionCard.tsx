// src/components/QuestionCard.tsx
// Renders a single question with answer choices and explanation

"use client";

import { Question } from "@/types/quiz";

interface Props {
  question: Question;
  questionNumber: number;
  totalQuestions: number;
  selectedAnswer: "A" | "B" | "C" | "D" | null;
  onSelectAnswer: (answer: "A" | "B" | "C" | "D") => void;
  isReviewing: boolean;
}

const CHOICE_COLORS = {
  correct:
    "border-emerald-500 bg-emerald-50 text-emerald-900 ring-2 ring-emerald-400",
  wrong: "border-rose-400 bg-rose-50 text-rose-900 ring-2 ring-rose-300",
  neutral:
    "border-slate-200 bg-white text-slate-800 hover:border-indigo-400 hover:bg-indigo-50 cursor-pointer transition-colors",
  dimmed: "border-slate-200 bg-slate-50 text-slate-400 opacity-60",
};

const DOMAIN_COLORS: Record<string, string> = {
  "Health Behavior Theory": "bg-violet-100 text-violet-800",
  "Health Education Planning": "bg-blue-100 text-blue-800",
  "Assessment & Evaluation": "bg-amber-100 text-amber-800",
  "Advocacy & Communication": "bg-teal-100 text-teal-800",
  "Administration & Management": "bg-orange-100 text-orange-800",
  "Community & Public Health": "bg-green-100 text-green-800",
  "Professionalism & Ethics": "bg-rose-100 text-rose-800",
};

const DIFFICULTY_LABELS: Record<string, string> = {
  foundational: "Foundational",
  intermediate: "Intermediate",
  advanced: "Advanced",
};

export function QuestionCard({
  question,
  questionNumber,
  totalQuestions,
  selectedAnswer,
  onSelectAnswer,
  isReviewing,
}: Props) {
  function getChoiceStyle(choiceId: "A" | "B" | "C" | "D"): string {
    if (!isReviewing) return CHOICE_COLORS.neutral;
    if (choiceId === question.correctAnswer) return CHOICE_COLORS.correct;
    if (choiceId === selectedAnswer && choiceId !== question.correctAnswer)
      return CHOICE_COLORS.wrong;
    return CHOICE_COLORS.dimmed;
  }

  const domainBadge = DOMAIN_COLORS[question.domain] ?? "bg-slate-100 text-slate-700";

  return (
    <div className="w-full max-w-3xl mx-auto">
      {/* Header bar */}
      <div className="flex items-center justify-between mb-4 flex-wrap gap-2">
        <span className="text-sm font-semibold text-slate-500">
          Question {questionNumber} of {totalQuestions}
        </span>
        <div className="flex items-center gap-2 flex-wrap">
          <span
            className={`inline-block px-3 py-1 rounded-full text-xs font-semibold ${domainBadge}`}
          >
            {question.domain}
          </span>
          <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-slate-100 text-slate-600 capitalize">
            {DIFFICULTY_LABELS[question.difficulty]}
          </span>
        </div>
      </div>

      {/* Question stem */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 mb-4">
        <p className="text-slate-900 text-base leading-relaxed font-medium">
          {question.stem}
        </p>
      </div>

      {/* Answer choices */}
      <div className="flex flex-col gap-3 mb-4">
        {question.choices.map((choice) => (
          <button
            key={choice.id}
            onClick={() => !isReviewing && onSelectAnswer(choice.id)}
            disabled={isReviewing}
            className={`flex items-start gap-4 w-full text-left rounded-xl border-2 px-5 py-4 font-medium text-sm transition-all ${getChoiceStyle(
              choice.id
            )}`}
          >
            <span className="shrink-0 w-7 h-7 flex items-center justify-center rounded-full border-2 border-current font-bold text-xs">
              {choice.id}
            </span>
            <span className="leading-relaxed">{choice.text}</span>
          </button>
        ))}
      </div>

      {/* Explanation panel — shown after answer submitted */}
      {isReviewing && (
        <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5 space-y-3 animate-fadeIn">
          <h3 className="text-sm font-bold text-slate-700 uppercase tracking-wide">
            Explanation
          </h3>
          <p className="text-slate-800 text-sm leading-relaxed">
            {question.explanation}
          </p>

          <div className="pt-2 border-t border-slate-200">
            <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wide mb-2">
              Why the other choices are incorrect
            </h4>
            <ul className="space-y-2">
              {question.choices
                .filter((c) => c.id !== question.correctAnswer)
                .map((c) => (
                  <li key={c.id} className="text-sm text-slate-600">
                    <span className="font-bold">{c.id}.</span>{" "}
                    {question.rationale.distractors[c.id]}
                  </li>
                ))}
            </ul>
          </div>
        </div>
      )}
    </div>
  );
}
