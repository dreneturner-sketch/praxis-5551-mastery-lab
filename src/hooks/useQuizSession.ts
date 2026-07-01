// src/hooks/useQuizSession.ts
// Manages quiz session state, scoring, and localStorage persistence

"use client";

import { useState, useCallback, useEffect } from "react";
import { Question, QuestionAttempt, SessionProgress, MasteryProfile, ContentDomain, DomainPerformance } from "@/types/quiz";
import { questions, shuffleQuestions } from "@/data/questions";

const STORAGE_KEY = "praxis5551_mastery_profile";

function generateSessionId(): string {
  return `session_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
}

function loadProfile(): MasteryProfile {
  if (typeof window === "undefined") return createEmptyProfile();
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) return JSON.parse(stored) as MasteryProfile;
  } catch {
    // ignore parse errors
  }
  return createEmptyProfile();
}

function createEmptyProfile(): MasteryProfile {
  return {
    totalAttempted: 0,
    totalCorrect: 0,
    overallPercentage: 0,
    sessions: [],
    domainPerformance: [],
    weakDomains: [],
    strongDomains: [],
  };
}

function saveProfile(profile: MasteryProfile): void {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(profile));
  } catch {
    // ignore storage errors
  }
}

function computeDomainPerformance(sessions: SessionProgress[]): DomainPerformance[] {
  const allAttempts = sessions.flatMap((s) => s.attempts);
  const domainMap: Record<string, { attempted: number; correct: number }> = {};

  for (const attempt of allAttempts) {
    const question = questions.find((q) => q.id === attempt.questionId);
    if (!question) continue;
    if (!domainMap[question.domain]) {
      domainMap[question.domain] = { attempted: 0, correct: 0 };
    }
    domainMap[question.domain].attempted += 1;
    if (attempt.isCorrect) domainMap[question.domain].correct += 1;
  }

  return Object.entries(domainMap).map(([domain, stats]) => ({
    domain: domain as ContentDomain,
    attempted: stats.attempted,
    correct: stats.correct,
    percentage: stats.attempted > 0 ? Math.round((stats.correct / stats.attempted) * 100) : 0,
  }));
}

export type QuizPhase = "idle" | "active" | "reviewing" | "complete";

export function useQuizSession() {
  const [masteryProfile, setMasteryProfile] = useState<MasteryProfile>(createEmptyProfile);
  const [phase, setPhase] = useState<QuizPhase>("idle");
  const [sessionQuestions, setSessionQuestions] = useState<Question[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<"A" | "B" | "C" | "D" | null>(null);
  const [attempts, setAttempts] = useState<QuestionAttempt[]>([]);
  const [sessionId, setSessionId] = useState<string>("");
  const [sessionStartedAt, setSessionStartedAt] = useState<number>(0);

  // Hydrate from localStorage on mount
  useEffect(() => {
    setMasteryProfile(loadProfile());
  }, []);

  const currentQuestion = sessionQuestions[currentIndex] ?? null;
  const isLastQuestion = currentIndex === sessionQuestions.length - 1;
  const currentAttempt = attempts.find((a) => a.questionId === currentQuestion?.id) ?? null;

  const startSession = useCallback((count: number = 10) => {
    const pool = shuffleQuestions(questions).slice(0, count);
    const id = generateSessionId();
    setSessionId(id);
    setSessionQuestions(pool);
    setCurrentIndex(0);
    setSelectedAnswer(null);
    setAttempts([]);
    setSessionStartedAt(Date.now());
    setPhase("active");
  }, []);

  const submitAnswer = useCallback(
    (answer: "A" | "B" | "C" | "D") => {
      if (!currentQuestion || currentAttempt) return;
      const isCorrect = answer === currentQuestion.correctAnswer;
      const attempt: QuestionAttempt = {
        questionId: currentQuestion.id,
        selectedAnswer: answer,
        isCorrect,
        timestamp: Date.now(),
      };
      setSelectedAnswer(answer);
      setAttempts((prev) => [...prev, attempt]);
      setPhase("reviewing");
    },
    [currentQuestion, currentAttempt]
  );

  const advanceQuestion = useCallback(() => {
    if (isLastQuestion) {
      // Finalize session
      const allAttempts = [...attempts];
      const correct = allAttempts.filter((a) => a.isCorrect).length;
      const session: SessionProgress = {
        sessionId,
        startedAt: sessionStartedAt,
        completedAt: Date.now(),
        attempts: allAttempts,
        score: correct,
        totalQuestions: sessionQuestions.length,
      };

      setMasteryProfile((prev) => {
        const updatedSessions = [...prev.sessions, session];
        const totalAttempted = prev.totalAttempted + sessionQuestions.length;
        const totalCorrect = prev.totalCorrect + correct;
        const overallPercentage =
          totalAttempted > 0 ? Math.round((totalCorrect / totalAttempted) * 100) : 0;
        const domainPerformance = computeDomainPerformance(updatedSessions);
        const weakDomains = domainPerformance
          .filter((d) => d.percentage < 70 && d.attempted >= 2)
          .map((d) => d.domain);
        const strongDomains = domainPerformance
          .filter((d) => d.percentage >= 80 && d.attempted >= 2)
          .map((d) => d.domain);

        const updated: MasteryProfile = {
          totalAttempted,
          totalCorrect,
          overallPercentage,
          sessions: updatedSessions,
          domainPerformance,
          weakDomains,
          strongDomains,
          lastStudied: Date.now(),
        };
        saveProfile(updated);
        return updated;
      });

      setPhase("complete");
    } else {
      setCurrentIndex((i) => i + 1);
      setSelectedAnswer(null);
      setPhase("active");
    }
  }, [isLastQuestion, attempts, sessionId, sessionStartedAt, sessionQuestions.length]);

  const resetSession = useCallback(() => {
    setPhase("idle");
    setSessionQuestions([]);
    setCurrentIndex(0);
    setSelectedAnswer(null);
    setAttempts([]);
  }, []);

  const clearAllProgress = useCallback(() => {
    const empty = createEmptyProfile();
    setMasteryProfile(empty);
    saveProfile(empty);
    resetSession();
  }, [resetSession]);

  const sessionScore =
    attempts.length > 0
      ? Math.round((attempts.filter((a) => a.isCorrect).length / sessionQuestions.length) * 100)
      : 0;

  return {
    // State
    phase,
    masteryProfile,
    currentQuestion,
    currentIndex,
    sessionQuestions,
    selectedAnswer,
    attempts,
    currentAttempt,
    sessionScore,
    isLastQuestion,

    // Actions
    startSession,
    submitAnswer,
    advanceQuestion,
    resetSession,
    clearAllProgress,
  };
}
