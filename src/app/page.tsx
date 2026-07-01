// src/app/page.tsx
// Main entry point — orchestrates all quiz phases

"use client";

import { useQuizSession } from "@/hooks/useQuizSession";
import { QuestionCard } from "@/components/QuestionCard";
import { ProgressBar } from "@/components/ProgressBar";
import { ScoreCard } from "@/components/ScoreCard";
import { DashboardPanel } from "@/components/DashboardPanel";

export default function Home() {
  const {
    phase,
    masteryProfile,
    currentQuestion,
    currentIndex,
    sessionQuestions,
    selectedAnswer,
    attempts,
    sessionScore,
    isLastQuestion,
    startSession,
    submitAnswer,
    advanceQuestion,
    resetSession,
    clearAllProgress,
  } = useQuizSession();

  const correctSoFar = attempts.filter((a) => a.isCorrect).length;
  const lastSession =
    masteryProfile.sessions[masteryProfile.sessions.length - 1] ?? null;

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-50 to-indigo-50 px-4 py-10">
      {/* Site header */}
      <header className="max-w-3xl mx-auto mb-10 flex items-center justify-between">
        <div>
          <span className="text-xs font-bold uppercase tracking-widest text-indigo-500">
            Praxis 5551
          </span>
          <h1 className="text-xl font-extrabold text-slate-900 leading-none">
            Mastery Lab
          </h1>
        </div>
        {(phase === "active" || phase === "reviewing") && (
          <button
            onClick={resetSession}
            className="text-xs text-slate-400 hover:text-slate-700 underline transition-colors"
          >
            Exit Session
          </button>
        )}
      </header>

      {/* ─── IDLE: Dashboard ─────────────────────────────────────── */}
      {phase === "idle" && (
        <DashboardPanel
          masteryProfile={masteryProfile}
          onStart={startSession}
          onClearProgress={clearAllProgress}
        />
      )}

      {/* ─── ACTIVE + REVIEWING: Question view ────────────────────── */}
      {(phase === "active" || phase === "reviewing") && currentQuestion && (
        <div className="w-full max-w-3xl mx-auto">
          <ProgressBar
            current={currentIndex}
            total={sessionQuestions.length}
            correct={correctSoFar}
          />

          <QuestionCard
            question={currentQuestion}
            questionNumber={currentIndex + 1}
            totalQuestions={sessionQuestions.length}
            selectedAnswer={selectedAnswer}
            onSelectAnswer={submitAnswer}
            isReviewing={phase === "reviewing"}
          />

          {/* Continue / Finish button — shown after answer submitted */}
          {phase === "reviewing" && (
            <div className="mt-6 flex justify-end">
              <button
                onClick={advanceQuestion}
                className="bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-xl py-3 px-8 transition-colors shadow-sm"
              >
                {isLastQuestion ? "See Results →" : "Next Question →"}
              </button>
            </div>
          )}
        </div>
      )}

      {/* ─── COMPLETE: Score card ──────────────────────────────────── */}
      {phase === "complete" && (
        <ScoreCard
          session={lastSession}
          masteryProfile={masteryProfile}
          onStudyAgain={() => startSession(10)}
          onReviewMistakes={() => startSession(5)}
        />
      )}

      {/* Footer */}
      <footer className="max-w-3xl mx-auto mt-16 text-center text-xs text-slate-400">
        Original ETS-style content · Praxis 5551 Mastery Lab · Phase One
      </footer>
    </main>
  );
}
