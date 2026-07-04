// src/components/QuestionCard.tsx
// Praxis 5551 Mastery Lab — Single Question Renderer
// A VirtualVillageMom Learning Systems product

"use client";

import { useState } from "react";
import { Question } from "@/types/quiz";

interface Props {
  question: Question;
  questionNumber: number;
  totalQuestions: number;
  selectedAnswer: "A" | "B" | "C" | "D" | null;
  onSelectAnswer: (answer: "A" | "B" | "C" | "D") => void;
  isReviewing: boolean;
}

const DOMAIN_COLORS: Record<string, string> = {
  "Health Behavior Theory":        "bg-violet-100 text-violet-800 border-violet-200",
  "Health Education Planning":     "bg-blue-100 text-blue-800 border-blue-200",
  "Assessment and Evaluation":     "bg-emerald-100 text-emerald-800 border-emerald-200",
  "Advocacy and Communication":    "bg-amber-100 text-amber-800 border-amber-200",
  "Administration and Management": "bg-rose-100 text-rose-800 border-rose-200",
  "Community and Public Health":   "bg-teal-100 text-teal-800 border-teal-200",
  "Professionalism and Ethics":    "bg-indigo-100 text-indigo-800 border-indigo-200",
};

const DIFFICULTY_LABELS: Record<string, string> = {
  foundational: "Foundational",
  intermediate:  "Intermediate",
  advanced:      "Advanced",
  challenge:     "Challenge",
};

const DIFFICULTY_BADGE: Record<string, string> = {
  foundational: "bg-gray-100 text-gray-600",
  intermediate:  "bg-sky-100 text-sky-700",
  advanced:      "bg-orange-100 text-orange-700",
  challenge:     "bg-red-100 text-red-700",
};

const OPTION_KEYS: ("A" | "B" | "C" | "D")[] = ["A", "B", "C", "D"];

// ---------------------------------------------------------------------------
// Collapsible insight panel
// ---------------------------------------------------------------------------

interface InsightPanelProps {
  label: string;
  sublabel: string;
  content: string;
  colorScheme: "violet" | "amber";
  defaultOpen?: boolean;
}

function InsightPanel({ label, sublabel, content, colorScheme, defaultOpen = false }: InsightPanelProps) {
  const [open, setOpen] = useState(defaultOpen);

  const colors = colorScheme === "violet"
    ? {
        wrapper: "bg-violet-50 border-violet-200",
        header:  "text-violet-800",
        badge:   "bg-violet-100 text-violet-700 border-violet-200",
        body:    "text-violet-900",
        chevron: "text-violet-400",
        brand:   "text-violet-500",
        divider: "border-violet-100",
      }
    : {
        wrapper: "bg-amber-50 border-amber-200",
        header:  "text-amber-800",
        badge:   "bg-amber-100 text-amber-700 border-amber-200",
        body:    "text-amber-900",
        chevron: "text-amber-400",
        brand:   "text-amber-500",
        divider: "border-amber-100",
      };

  return (
    <div className={`rounded-xl border ${colors.wrapper} overflow-hidden`}>
      <button
        onClick={() => setOpen((v) => !v)}
        className="w-full flex items-center justify-between px-4 py-3 text-left"
      >
        <div className="flex items-center gap-2">
          <span className={`text-xs font-bold uppercase tracking-wide ${colors.header}`}>
            {label}
          </span>
          <span className={`text-xs font-medium px-2 py-0.5 rounded-full border ${colors.badge}`}>
            {sublabel}
          </span>
        </div>
        <span className={`text-lg font-bold leading-none ${colors.chevron} transition-transform duration-200 ${open ? "rotate-180" : ""}`}>
          v
        </span>
      </button>

      {open && (
        <div className={`px-4 pb-4 pt-1 border-t ${colors.divider}`}>
          <p className={`text-xs font-semibold ${colors.brand} mb-2`}>
            VirtualVillageMom Learning Systems
          </p>
          <p className={`text-sm leading-relaxed ${colors.body}`}>
            {content}
          </p>
        </div>
      )}
    </div>
  );
}

// ---------------------------------------------------------------------------
// Main component
// ---------------------------------------------------------------------------

export function QuestionCard({
  question,
  questionNumber,
  totalQuestions,
  selectedAnswer,
  onSelectAnswer,
  isReviewing,
}: Props) {
  const domainClass =
    DOMAIN_COLORS[question.domain] ?? "bg-gray-100 text-gray-700 border-gray-200";
  const difficultyLabel = DIFFICULTY_LABELS[question.difficulty] ?? question.difficulty;
  const difficultyClass = DIFFICULTY_BADGE[question.difficulty] ?? "bg-gray-100 text-gray-600";

  const hasInsights = Boolean(
    question.professionalInsight || question.examStrategyInsight
  );

  function getOptionClass(key: "A" | "B" | "C" | "D"): string {
    const base =
      "w-full text-left px-4 py-3 rounded-lg border-2 text-sm leading-relaxed transition-colors duration-150 ";

    if (!isReviewing) {
      if (selectedAnswer === key) {
        return base + "border-indigo-500 bg-indigo-50 text-indigo-900 font-medium";
      }
      return base + "border-gray-200 bg-white text-gray-800 hover:border-indigo-300 hover:bg-indigo-50";
    }

    const isCorrect = key === question.correctAnswer;
    const isSelected = key === selectedAnswer;

    if (isCorrect) {
      return base + "border-emerald-500 bg-emerald-50 text-emerald-900 font-medium";
    }
    if (isSelected && !isCorrect) {
      return base + "border-red-400 bg-red-50 text-red-900";
    }
    return base + "border-gray-200 bg-white text-gray-500";
  }

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">

      {/* Header */}
      <div className="px-6 pt-5 pb-4 border-b border-gray-100">
        <div className="flex flex-wrap items-center gap-2 mb-3">
          <span className={`inline-block px-3 py-1 rounded-full text-xs font-semibold border ${domainClass}`}>
            {question.domain}
          </span>
          <span className={`inline-block px-3 py-1 rounded-full text-xs font-semibold ${difficultyClass}`}>
            {difficultyLabel}
          </span>
          <span className="ml-auto text-xs text-gray-400 font-medium">
            Question {questionNumber} of {totalQuestions}
          </span>
        </div>
        <p className="text-gray-900 text-base leading-relaxed font-medium">
          {question.stem}
        </p>
      </div>

      {/* Answer choices */}
      <div className="px-6 py-5 space-y-3">
        {OPTION_KEYS.map((key) => (
          <button
            key={key}
            className={getOptionClass(key)}
            onClick={() => !isReviewing && onSelectAnswer(key)}
            disabled={isReviewing}
          >
            <span className="flex items-start gap-3">
              <span className="shrink-0 w-6 h-6 rounded-full bg-gray-100 text-gray-600 text-xs font-bold flex items-center justify-center mt-0.5">
                {key}
              </span>
              <span>{question.choices[key]}</span>
            </span>
          </button>
        ))}
      </div>

      {/* Review panel — shown only in review mode */}
      {isReviewing && (
        <div className="px-6 pb-6 space-y-3">

          {/* Explanation (always shown, always open) */}
          <div className="rounded-xl bg-emerald-50 border border-emerald-200 p-4 space-y-3">
            <p className="text-xs font-bold text-emerald-700 uppercase tracking-wide">
              Explanation
            </p>
            <p className="text-sm text-emerald-900 leading-relaxed">
              {question.rationale.correct}
            </p>

            {/* Distractor explanations */}
            {OPTION_KEYS.filter(
              (k) =>
                k !== question.correctAnswer &&
                question.rationale.distractors?.[k]
            ).map((k) => (
              <div key={k} className="pt-2 border-t border-emerald-200">
                <p className="text-xs font-semibold text-red-600 mb-1">
                  Why not {k}?
                </p>
                <p className="text-sm text-gray-700 leading-relaxed">
                  {question.rationale.distractors![k]}
                </p>
              </div>
            ))}
          </div>

          {/* Professional Insight — collapsible, violet, shown only when field exists */}
          {question.professionalInsight && (
            <InsightPanel
              label="Professional Insight"
              sublabel="How experienced health educators think"
              content={question.professionalInsight}
              colorScheme="violet"
              defaultOpen={true}
            />
          )}

          {/* Exam Strategy Insight — collapsible, amber, shown only when field exists */}
          {question.examStrategyInsight && (
            <InsightPanel
              label="Exam Strategy Insight"
              sublabel="ETS testing pattern"
              content={question.examStrategyInsight}
              colorScheme="amber"
              defaultOpen={true}
            />
          )}

          {/* Subtle indicator when this question has no extra insights */}
          {!hasInsights && (
            <p className="text-xs text-gray-400 text-center pt-1">
              This item tests direct knowledge. No additional insight on this one.
            </p>
          )}

        </div>
      )}
    </div>
  );
}
