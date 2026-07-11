// src/app/page.tsx
// Praxis 5551 Mastery Lab — Main Orchestrator
// A VirtualVillageMom Learning Systems product

"use client";

import React, { useCallback, useState, useEffect } from "react";
import { useQuizSession } from "@/hooks/useQuizSession";
import { useIntelligentLearning } from "@/hooks/useIntelligentLearning";
import { useReadiness } from "@/hooks/useReadiness";
import { useAchievements } from "@/hooks/useAchievements";
import DashboardPanel from "@/components/DashboardPanel";
import OnboardingScreen from "@/components/OnboardingScreen";
import DiagnosticIntroScreen from "@/components/DiagnosticIntroScreen";
import DiagnosticResultsScreen from "@/components/DiagnosticResultsScreen";
import { QuestionCard } from "@/components/QuestionCard";
import { ProgressBar } from "@/components/ProgressBar";
import { ScoreCard } from "@/components/ScoreCard";
import ExamScoreCard from "@/components/ExamScoreCard";
import ChallengeExamScoreCard from "@/components/ChallengeExamScoreCard";
import ProfessionalGrowthSummary from "@/components/ProfessionalGrowthSummary";
import SettingsPanel from "@/components/SettingsPanel";
import GraduationScreen from "@/components/GraduationScreen";
import { questions } from "@/data/questions";

const ONBOARDING_KEY = "praxis5551_onboarding_complete";
const STORAGE_KEY = "praxis5551_mastery_profile";

export default function Home() {
  // ---- Onboarding state ----------------------------------------
  // showOnboarding starts as false (SSR-safe), then checks localStorage on mount
  const [showOnboarding, setShowOnboarding] = useState(false);
  const [showDiagnosticIntro, setShowDiagnosticIntro] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [graduationDismissed, setGraduationDismissed] = useState(false);

  useEffect(() => {
    try {
      const done = localStorage.getItem(ONBOARDING_KEY);
      if (!done) {
        setShowOnboarding(true);
        return;
      }
      // Onboarding complete — check whether the one-time diagnostic has been taken
      const raw = localStorage.getItem(STORAGE_KEY);
      const profile = raw ? JSON.parse(raw) : {};
      if (!profile.diagnosticResult) {
        setShowDiagnosticIntro(true);
      }
    } catch {
      // localStorage unavailable — skip onboarding
    }
  }, []);

  const handleOnboardingComplete = useCallback(
    (data: { learnerName: string; examDate: string | null; state: string | null }) => {
      try {
        // Persist onboarding data into the mastery profile
        const raw = localStorage.getItem(STORAGE_KEY);
        const profile = raw ? JSON.parse(raw) : {};
        profile.learnerName = data.learnerName;
        if (data.examDate) profile.examDate = data.examDate;
        if (data.state) profile.state = data.state;
        localStorage.setItem(STORAGE_KEY, JSON.stringify(profile));
        // Mark onboarding done
        localStorage.setItem(ONBOARDING_KEY, "true");
      } catch {
        // Storage unavailable — continue without persisting
      }
      setShowOnboarding(false);
      // Reload so useQuizSession picks up the freshly saved profile (name/date/state)
      // and the mount effect surfaces the diagnostic intro.
      window.location.reload();
    },
    []
  );

  const {
    phase,
    currentQuestion,
    currentIndex,
    sessionLength,
    selectedAnswer,
    attempts,
    lastSession,
    masteryProfile,
    isExamSession,
    isChallengeExam,
    isConfidenceSession,
    currentExamId,
    currentExamMode,
    startSession,
    startExam,
    startChallengeExam,
    startConfidenceExam,
    startCompetencySession,
    isCompetencySession,
    isDiagnosticSession,
    startDiagnostic,
    startAdaptiveSession,
    startSpacedRepSession,
    submitAnswer,
    advanceQuestion,
    resetSession,
    clearProgress,
  } = useQuizSession();

  const learning = useIntelligentLearning(masteryProfile, questions);
  const readiness = useReadiness(masteryProfile);
  const { badges, streaks, earnedCertificates } = useAchievements(masteryProfile, readiness.overallReadiness);

  // Graduation screen triggers: full bank completed OR top mastery level with at least one exam
  const examsDone = masteryProfile.sessions.filter((s) => s.examMode === "standard" || s.examMode === "challenge").length;
  const showGraduation =
    !graduationDismissed &&
    !showSettings &&
    phase === "idle" &&
    masteryProfile.totalAttempted > 0 &&
    (
      masteryProfile.totalAttempted >= 1601 ||
      ((readiness.masteryLevel === "Mastery" || readiness.masteryLevel === "Praxis Ready") && examsDone >= 1)
    );

  const isInSession = phase === "active" || phase === "reviewing";

  // Re-prompt the diagnostic intro if the learner exits mid-diagnostic without completing
  useEffect(() => {
    if (showOnboarding || showDiagnosticIntro || isInSession || phase !== "idle") return;
    try {
      const done = localStorage.getItem(ONBOARDING_KEY);
      const raw = localStorage.getItem(STORAGE_KEY);
      const profile = raw ? JSON.parse(raw) : {};
      if (done && !profile.diagnosticResult) {
        setShowDiagnosticIntro(true);
      }
    } catch {
      // ignore
    }
  }, [phase, showOnboarding, showDiagnosticIntro, isInSession]);

  // Show Professional Growth Summary after exams (not quick practice)
  const showGrowthSummary = phase === "complete" && lastSession && isExamSession;

  // ---- Handlers ------------------------------------------------

  const handleRetake = () => {
    if (!currentExamId) { resetSession(); return; }
    if (isChallengeExam) {
      startChallengeExam(currentExamId);
    } else if (isConfidenceSession) {
      startConfidenceExam(currentExamId);
    } else {
      startExam(currentExamId);
    }
  };

  const handleStudyWeakDomains = () => {
    startAdaptiveSession(learning.adaptiveQuestionIds);
  };

  const handleStartAdaptive = () => {
    startAdaptiveSession(learning.adaptiveQuestionIds);
  };

  const handleStartSpacedRep = () => {
    if (learning.reviewQuestionIds.length > 0) {
      startSpacedRepSession(learning.reviewQuestionIds);
    }
  };

  const handleUpdateLearnerName = useCallback((name: string) => {
    if (typeof window !== "undefined") {
      try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (raw) {
          const parsed = JSON.parse(raw);
          parsed.learnerName = name;
          localStorage.setItem(STORAGE_KEY, JSON.stringify(parsed));
          window.location.reload();
        }
      } catch {
        // Silently continue
      }
    }
  }, []);

  const handleSaveSettings = useCallback(
    (updates: { learnerName?: string; examDate?: string; state?: string }) => {
      if (typeof window !== "undefined") {
        try {
          const raw = localStorage.getItem(STORAGE_KEY);
          const parsed = raw ? JSON.parse(raw) : {};
          if (updates.learnerName) parsed.learnerName = updates.learnerName;
          if (updates.examDate !== undefined) parsed.examDate = updates.examDate || null;
          if (updates.state !== undefined) parsed.state = updates.state || null;
          localStorage.setItem(STORAGE_KEY, JSON.stringify(parsed));
          window.location.reload();
        } catch {
          // Silently continue
        }
      }
    },
    []
  );

  // ---- Render --------------------------------------------------
  return (
    <div className="min-h-screen bg-gray-50">

      {/* Onboarding — full-screen, first launch only */}
      {showOnboarding && (
        <OnboardingScreen onComplete={handleOnboardingComplete} />
      )}

      {/* Diagnostic intro — shown after onboarding (and re-prompted if exited early) */}
      {showDiagnosticIntro && !isInSession && phase !== "complete" && (
        <DiagnosticIntroScreen
          learnerName={masteryProfile.learnerName}
          onStart={() => {
            setShowDiagnosticIntro(false);
            startDiagnostic();
          }}
        />
      )}

      {/* Diagnostic results — one-time, no retake */}
      {phase === "complete" && isDiagnosticSession && masteryProfile.diagnosticResult && (
        <DiagnosticResultsScreen
          result={masteryProfile.diagnosticResult}
          onContinue={resetSession}
        />
      )}

      {/* Top navigation bar */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-10">
        <div className="max-w-4xl mx-auto px-4 py-3 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <img
              src="/mastery-labs-logo.jpg"
              alt="Mastery Labs by VirtualVillageMom Learning Systems"
              className="h-8 w-auto object-contain"
            />
            {isChallengeExam && (
              <span className="text-xs font-semibold bg-amber-100 text-amber-700 px-2 py-0.5 rounded-full">
                Challenge
              </span>
            )}
            {isConfidenceSession && (
              <span className="text-xs font-semibold bg-emerald-100 text-emerald-700 px-2 py-0.5 rounded-full">
                Confidence Builder
              </span>
            )}
            {isCompetencySession && (
              <span className="text-xs font-semibold bg-violet-100 text-violet-700 px-2 py-0.5 rounded-full">
                Competency Practice
              </span>
            )}
            {isDiagnosticSession && (
              <span className="text-xs font-semibold bg-indigo-100 text-indigo-700 px-2 py-0.5 rounded-full">
                Diagnostic
              </span>
            )}
          </div>

          <div className="flex items-center gap-3">
            {isInSession && (
              <>
                <span className="text-xs text-gray-500 hidden sm:inline">
                  {currentIndex + 1} of {sessionLength}
                </span>
                <button
                  onClick={resetSession}
                  className="text-xs border border-gray-300 text-gray-600 hover:bg-gray-100 px-3 py-1.5 rounded-lg transition-colors"
                >
                  Exit Session
                </button>
              </>
            )}

            {phase === "complete" && (
              <button
                onClick={resetSession}
                className="text-xs border border-gray-300 text-gray-600 hover:bg-gray-100 px-3 py-1.5 rounded-lg transition-colors"
              >
                Back to Dashboard
              </button>
            )}

            {/* Settings gear — always visible when not in active session */}
            {!isInSession && (
              <button
                onClick={() => setShowSettings((prev) => !prev)}
                title="Settings and Profile"
                aria-label="Settings and Profile"
                className={`p-1.5 rounded-lg transition-colors ${
                  showSettings
                    ? "bg-indigo-100 text-indigo-700"
                    : "text-gray-400 hover:text-gray-700 hover:bg-gray-100"
                }`}
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="3" />
                  <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
                </svg>
              </button>
            )}
          </div>
        </div>
      </header>

      {/* Main content */}
      <main className="pb-16">

        {/* Graduation Screen */}
        {showGraduation && (
          <GraduationScreen
            masteryProfile={masteryProfile}
            readiness={readiness}
            earnedCertificates={earnedCertificates}
            onContinueStudying={() => setGraduationDismissed(true)}
            onViewCertificates={() => {
              setGraduationDismissed(true);
              // No-op: user will see certificates in My Progress > Certificates tab
            }}
          />
        )}

        {/* Settings Panel */}
        {showSettings && phase === "idle" && (
          <SettingsPanel
            masteryProfile={masteryProfile}
            onSave={handleSaveSettings}
            onClearProgress={clearProgress}
            onClose={() => setShowSettings(false)}
          />
        )}

        {/* Dashboard */}
        {phase === "idle" && !showSettings && (
          <DashboardPanel
            masteryProfile={masteryProfile}
            learning={learning}
            readiness={readiness}
            badges={badges}
            streaks={streaks}
            onStart={startSession}
            onStartExam={startExam}
            onStartChallengeExam={startChallengeExam}
            onStartConfidenceExam={startConfidenceExam}
            onStartCompetency={startCompetencySession}
            onStartAdaptive={handleStartAdaptive}
            onStartSpacedRep={handleStartSpacedRep}
            onClearProgress={clearProgress}
            onUpdateLearnerName={handleUpdateLearnerName}
          />
        )}

        {/* Active / Reviewing session */}
        {isInSession && currentQuestion && (
          <div className="max-w-3xl mx-auto px-4 py-6 space-y-4">
                        <ProgressBar
              current={currentIndex + 1}
              total={sessionLength}
              correct={attempts.filter((a) => a.isCorrect).length}
              answered={attempts.length}
            />
            <QuestionCard
              question={currentQuestion}
              questionNumber={currentIndex + 1}
              totalQuestions={sessionLength}
              selectedAnswer={selectedAnswer}
              onSelectAnswer={submitAnswer}
              isReviewing={phase === "reviewing"}
            />
            {phase === "reviewing" && (
              <div className="flex justify-end">
                <button
                  onClick={advanceQuestion}
                  className="bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-sm px-6 py-2.5 rounded-xl transition-colors"
                >
                  {currentIndex + 1 < sessionLength ? "Next Question" : "See Results"}
                </button>
              </div>
            )}
          </div>
        )}

        {/* Results: Challenge Exam */}
        {phase === "complete" && lastSession && isExamSession && isChallengeExam && (
          <div className="max-w-3xl mx-auto px-4 py-6 space-y-6">
            <ChallengeExamScoreCard
              session={lastSession}
              masteryProfile={masteryProfile}
              allQuestions={questions}
              onRetake={handleRetake}
              onStudyWeakDomains={handleStudyWeakDomains}
              onReturnToDashboard={resetSession}
            />
            <ProfessionalGrowthSummary
              session={lastSession}
              masteryProfile={masteryProfile}
              onContinue={resetSession}
            />
          </div>
        )}

        {/* Results: Simulated Exam */}
        {phase === "complete" && lastSession && isExamSession && !isChallengeExam && !isConfidenceSession && !isDiagnosticSession && (
          <div className="max-w-3xl mx-auto px-4 py-6 space-y-6">
            <ExamScoreCard
              session={lastSession}
              masteryProfile={masteryProfile}
              allQuestions={questions}
              onRetake={handleRetake}
              onStudyWeakDomains={handleStudyWeakDomains}
              onReturnToDashboard={resetSession}
            />
            <ProfessionalGrowthSummary
              session={lastSession}
              masteryProfile={masteryProfile}
              onContinue={resetSession}
            />
          </div>
        )}

        {/* Results: Confidence Builder */}
        {phase === "complete" && lastSession && isConfidenceSession && (
          <div className="max-w-3xl mx-auto px-4 py-6 space-y-6">
            <ScoreCard
              session={lastSession}
              masteryProfile={masteryProfile}
              onStudyAgain={() => resetSession()}
              onReviewMistakes={() => {
                const missedIds = new Set(
                  lastSession.attempts.filter((a) => !a.isCorrect).map((a) => a.questionId)
                );
                const missedQuestions = questions.filter((q) => missedIds.has(q.id));
                if (missedQuestions.length > 0) {
                  startSession(missedQuestions.length, missedQuestions);
                } else {
                  resetSession();
                }
              }}
            />
            <ProfessionalGrowthSummary
              session={lastSession}
              masteryProfile={masteryProfile}
              onContinue={resetSession}
            />
          </div>
        )}

        {/* Results: Practice Session */}
        {phase === "complete" && lastSession && !isExamSession && !isConfidenceSession && (
          <div className="max-w-3xl mx-auto px-4 py-6">
            <ScoreCard
              session={lastSession}
              masteryProfile={masteryProfile}
              onStudyAgain={() => startSession(lastSession.totalQuestions)}
              onReviewMistakes={() => {
                const missedIds = new Set(
                  lastSession.attempts.filter((a) => !a.isCorrect).map((a) => a.questionId)
                );
                const missedQuestions = questions.filter((q) => missedIds.has(q.id));
                if (missedQuestions.length > 0) {
                  startSession(missedQuestions.length, missedQuestions);
                } else {
                  startSession(lastSession.totalQuestions);
                }
              }}
            />
          </div>
        )}

      </main>
    </div>
  );
}


