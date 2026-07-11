// src/hooks/useQuizSession.ts
// Praxis 5551 Mastery Lab — Quiz + Exam Session Engine
// A VirtualVillageMom Learning Systems product

"use client";

import { useState, useCallback, useEffect } from "react";
import {
  Question,
  QuestionAttempt,
  SessionProgress,
  MasteryProfile,
  DomainPerformance,
  ContentDomain,
  DomainTrend,
  SpacedRepEntry,
  ExamMode,
  DiagnosticResult,
  DiagnosticDomainBreakdown,
} from "@/types/quiz";
import { questions } from "@/data/questions";
import { exams } from "@/data/exams";
import { challengeExams } from "@/data/challengeExams";
import { confidenceBuilderExams } from "@/data/confidenceBuilderExams";
import { diagnosticQuestionIds } from "@/data/diagnosticExam";
import { updateSpacedRep, computeDomainTrends } from "@/hooks/useIntelligentLearning";

export type QuizPhase = "idle" | "active" | "reviewing" | "complete";

const STORAGE_KEY = "praxis5551_mastery_profile";

// Blueprint weights for the diagnostic projected-readiness calculation
const DIAGNOSTIC_WEIGHTS: Record<ContentDomain, number> = {
  "Health Education as a Discipline": 0.16,
  "Health Promotion and Disease Prevention": 0.30,
  "Healthy Relationships and Mental and Emotional Health": 0.30,
  "Community Health and Advocacy": 0.12,
  "Health Education Pedagogy": 0.12,
};

function getDiagnosticReadinessLabel(score: number): string {
  if (score >= 88) return "Projected Ready to Test";
  if (score >= 78) return "Projected Almost Ready";
  if (score >= 65) return "Projected Making Progress";
  if (score >= 50) return "Projected Building Foundation";
  return "Projected Early Stage";
}

function buildDiagnosticResult(
  attempts: QuestionAttempt[],
  questionIds: string[],
  dateTaken: number
): DiagnosticResult {
  const qMap = new Map<string, Question>(questions.map((q) => [q.id, q]));
  const breakdown = DOMAINS.map((domain) => {
    const domainQs = new Set(questions.filter((q) => q.domain === domain).map((q) => q.id));
    const domainAttempts = attempts.filter((a) => domainQs.has(a.questionId));
    const correct = domainAttempts.filter((a) => a.isCorrect).length;
    const attempted = domainAttempts.length;
    return {
      domain,
      attempted,
      correct,
      percentage: attempted > 0 ? Math.round((correct / attempted) * 100) : 0,
    } as DiagnosticDomainBreakdown;
  });
  const correct = attempts.filter((a) => a.isCorrect).length;
  const percentage = attempts.length > 0 ? Math.round((correct / attempts.length) * 100) : 0;
  // Projected readiness = blueprint-weighted domain performance (only domains attempted)
  let weighted = 0;
  let weightSum = 0;
  for (const b of breakdown) {
    if (b.attempted > 0) {
      weighted += b.percentage * DIAGNOSTIC_WEIGHTS[b.domain];
      weightSum += DIAGNOSTIC_WEIGHTS[b.domain];
    }
  }
  const projectedReadiness = weightSum > 0 ? Math.round(weighted / weightSum) : percentage;
  return {
    dateTaken,
    totalQuestions: attempts.length,
    correct,
    percentage,
    projectedReadiness,
    readinessLabel: getDiagnosticReadinessLabel(projectedReadiness),
    domainBreakdown: breakdown,
    questionIds,
  };
}

const DOMAINS: ContentDomain[] = [
  "Health Education as a Discipline",
  "Health Promotion and Disease Prevention",
  "Healthy Relationships and Mental and Emotional Health",
  "Community Health and Advocacy",
  "Health Education Pedagogy",
];

function buildEmptyProfile(): MasteryProfile {
  return {
    totalAttempted: 0,
    totalCorrect: 0,
    overallPercentage: 0,
    sessions: [],
    domainPerformance: DOMAINS.map((domain) => ({
      domain,
      attempted: 0,
      correct: 0,
      percentage: 0,
    })),
    domainTrends: [],
    spacedRepQueue: [],
    weakDomains: [],
    strongDomains: [],
    masteredDomains: [],
    badges: [],
    streaks: [],
    earnedCertificates: [],
  };
}

function loadProfile(): MasteryProfile {
  if (typeof window === "undefined") return buildEmptyProfile();
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return buildEmptyProfile();
    const parsed = JSON.parse(raw) as MasteryProfile;
    // Ensure new fields exist for older profiles
    return {
      ...buildEmptyProfile(),
      ...parsed,
      domainTrends: parsed.domainTrends ?? [],
      spacedRepQueue: parsed.spacedRepQueue ?? [],
      masteredDomains: parsed.masteredDomains ?? [],
      badges: parsed.badges ?? [],
      streaks: parsed.streaks ?? [],
      earnedCertificates: parsed.earnedCertificates ?? [],
    };
  } catch {
    return buildEmptyProfile();
  }
}

function recalculateProfile(profile: MasteryProfile): MasteryProfile {
  const allAttempts = profile.sessions.flatMap((s) => s.attempts);
  const totalAttempted = allAttempts.length;
  const totalCorrect = allAttempts.filter((a) => a.isCorrect).length;

  const domainPerformance: DomainPerformance[] = DOMAINS.map((domain) => {
    const domainQs = questions.filter((q) => q.domain === domain);
    const domainIds = new Set(domainQs.map((q) => q.id));
    const domainAttempts = allAttempts.filter((a) => domainIds.has(a.questionId));
    const correct = domainAttempts.filter((a) => a.isCorrect).length;
    const attempted = domainAttempts.length;
    return {
      domain,
      attempted,
      correct,
      percentage: attempted > 0 ? Math.round((correct / attempted) * 100) : 0,
    };
  });

  const MASTERY_THRESHOLD = 80;
  const MASTERY_MIN = 20;

  const attempted = domainPerformance.filter((d) => d.attempted > 0);
  const weakDomains = attempted
    .filter((d) => d.percentage < 60)
    .sort((a, b) => a.percentage - b.percentage)
    .map((d) => d.domain);
  const strongDomains = attempted
    .filter((d) => d.percentage >= 80)
    .sort((a, b) => b.percentage - a.percentage)
    .map((d) => d.domain);
  const masteredDomains = attempted
    .filter((d) => d.attempted >= MASTERY_MIN && d.percentage >= MASTERY_THRESHOLD)
    .map((d) => d.domain);

  const domainTrends: DomainTrend[] = computeDomainTrends(profile.sessions, questions);

  return {
    ...profile,
    totalAttempted,
    totalCorrect,
    overallPercentage:
      totalAttempted > 0 ? Math.round((totalCorrect / totalAttempted) * 100) : 0,
    domainPerformance,
    domainTrends,
    weakDomains,
    strongDomains,
    masteredDomains,
  };
}

function saveProfile(profile: MasteryProfile): void {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(profile));
  } catch {
    // Storage quota exceeded — silently continue
  }
}

function shuffleArray<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

// ---------------------------------------------------------------------------

export function useQuizSession() {
  const [phase, setPhase] = useState<QuizPhase>("idle");
  const [sessionQuestions, setSessionQuestions] = useState<Question[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<"A" | "B" | "C" | "D" | null>(null);
  const [attempts, setAttempts] = useState<QuestionAttempt[]>([]);
  const [lastSession, setLastSession] = useState<SessionProgress | null>(null);
  const [masteryProfile, setMasteryProfile] = useState<MasteryProfile>(buildEmptyProfile());
  const [sessionStartTime, setSessionStartTime] = useState<number>(0);
  const [currentExamId, setCurrentExamId] = useState<string | null>(null);
  const [currentExamName, setCurrentExamName] = useState<string | null>(null);
  const [currentExamMode, setCurrentExamMode] = useState<ExamMode | null>(null);
  const [currentSessionDomain, setCurrentSessionDomain] = useState<ContentDomain | null>(null);
  const [isDiagnosticSession, setIsDiagnosticSession] = useState(false);

  useEffect(() => {
    setMasteryProfile(loadProfile());
  }, []);

  // ---- Practice session -----------------------------------------------

  const startSession = useCallback((count: number, questionOverride?: Question[]) => {
    const pool = questionOverride ?? shuffleArray(questions);
    const selected = questionOverride ?? pool.slice(0, Math.min(count, pool.length));
    setSessionQuestions(selected);
    setCurrentIndex(0);
    setSelectedAnswer(null);
    setAttempts([]);
    setLastSession(null);
    setCurrentExamId(null);
    setCurrentExamName(null);
    setCurrentExamMode(null);
    setCurrentSessionDomain(null);
    setIsDiagnosticSession(false);
    setSessionStartTime(Date.now());
    setPhase("active");
  }, []);

  // ---- Competency (domain-filtered) session -------------------------

  const startCompetencySession = useCallback(
    (domain: ContentDomain, count: number) => {
      const pool = shuffleArray(questions.filter((q) => q.domain === domain));
      const selected = pool.slice(0, Math.min(count, pool.length));
      // Call startSession first (it clears domain to null), then set domain so it wins
      startSession(selected.length, selected);
      setCurrentSessionDomain(domain);
    },
    [startSession]
  );

  // ---- Start adaptive session (uses intelligent learning question set) --

  const startAdaptiveSession = useCallback((adaptiveQuestionIds: string[]) => {
    const qMap = new Map<string, Question>(questions.map((q) => [q.id, q]));
    const selected = adaptiveQuestionIds
      .map((id) => qMap.get(id))
      .filter((q): q is Question => q !== undefined);
    startSession(selected.length, selected);
  }, [startSession]);

  // ---- Start spaced rep review session --------------------------------

  const startSpacedRepSession = useCallback((reviewIds: string[]) => {
    const qMap = new Map<string, Question>(questions.map((q) => [q.id, q]));
    const selected = shuffleArray(
      reviewIds.map((id) => qMap.get(id)).filter((q): q is Question => q !== undefined)
    );
    startSession(selected.length, selected);
  }, [startSession]);

  // ---- Simulated exam --------------------------------------------------

  const startExam = useCallback((examId: string) => {
    const exam = exams.find((e) => e.id === examId);
    if (!exam) {
      console.error(`Exam not found: ${examId}`);
      return;
    }
    const qMap = new Map<string, Question>(questions.map((q) => [q.id, q]));
    const resolved: Question[] = [];
    for (const id of exam.questionIds) {
      const q = qMap.get(id);
      if (q) resolved.push(q);
    }
    setSessionQuestions(shuffleArray(resolved));
    setCurrentIndex(0);
    setSelectedAnswer(null);
    setAttempts([]);
    setLastSession(null);
    setCurrentExamId(exam.id);
    setCurrentExamName(exam.name);
    setCurrentExamMode("standard");
    setIsDiagnosticSession(false);
    setSessionStartTime(Date.now());
    setPhase("active");
  }, []);

  // ---- Confidence Builder session ------------------------------------

  const startConfidenceExam = useCallback((examId: string) => {
    const exam = confidenceBuilderExams.find((e) => e.id === examId);
    if (!exam) {
      console.error(`Confidence Builder not found: ${examId}`);
      return;
    }
    const qMap = new Map<string, Question>(questions.map((q) => [q.id, q]));
    const resolved: Question[] = [];
    for (const id of exam.questionIds) {
      const q = qMap.get(id);
      if (q) resolved.push(q);
    }
    setSessionQuestions(shuffleArray(resolved));
    setCurrentIndex(0);
    setSelectedAnswer(null);
    setAttempts([]);
    setLastSession(null);
    setCurrentExamId(exam.id);
    setCurrentExamName(exam.name);
    setCurrentExamMode("confidence");
    setIsDiagnosticSession(false);
    setSessionStartTime(Date.now());
    setPhase("active");
  }, []);

  // ---- Challenge exam --------------------------------------------------

  const startChallengeExam = useCallback((examId: string) => {
    const exam = challengeExams.find((e) => e.id === examId);
    if (!exam) {
      console.error(`Challenge exam not found: ${examId}`);
      return;
    }
    const qMap = new Map<string, Question>(questions.map((q) => [q.id, q]));
    const resolved: Question[] = [];
    for (const id of exam.questionIds) {
      const q = qMap.get(id);
      if (q) resolved.push(q);
    }
    setSessionQuestions(shuffleArray(resolved));
    setCurrentIndex(0);
    setSelectedAnswer(null);
    setAttempts([]);
    setLastSession(null);
    setCurrentExamId(exam.id);
    setCurrentExamName(exam.name);
    setCurrentExamMode("challenge");
    setIsDiagnosticSession(false);
    setSessionStartTime(Date.now());
    setPhase("active");
  }, []);

  // ---- Diagnostic baseline session ----------------------------------
  // 50 of the toughest questions, taken exactly once. Results are stored
  // separately as a pure baseline (they do NOT feed into sessions/stats).

  const startDiagnostic = useCallback(() => {
    const qMap = new Map<string, Question>(questions.map((q) => [q.id, q]));
    const resolved = diagnosticQuestionIds
      .map((id) => qMap.get(id))
      .filter((q): q is Question => q !== undefined);
    setSessionQuestions(shuffleArray(resolved));
    setCurrentIndex(0);
    setSelectedAnswer(null);
    setAttempts([]);
    setLastSession(null);
    setCurrentExamId("diagnostic");
    setCurrentExamName("Diagnostic Baseline");
    setCurrentExamMode("diagnostic");
    setCurrentSessionDomain(null);
    setIsDiagnosticSession(true);
    setSessionStartTime(Date.now());
    setPhase("active");
  }, []);

  // ---- Answer submission -----------------------------------------------

  const submitAnswer = useCallback(
    (answer: "A" | "B" | "C" | "D") => {
      const question = sessionQuestions[currentIndex];
      if (!question) return;
      const isCorrect = answer === question.correctAnswer;
      const attempt: QuestionAttempt = {
        questionId: question.id,
        selectedAnswer: answer,
        isCorrect,
        timestamp: Date.now(),
      };
      setSelectedAnswer(answer);
      setAttempts((prev) => [...prev, attempt]);
      setPhase("reviewing");
    },
    [sessionQuestions, currentIndex]
  );

  // ---- Advance ---------------------------------------------------------

  const advanceQuestion = useCallback(() => {
    const nextIndex = currentIndex + 1;

    if (nextIndex >= sessionQuestions.length) {
      const completedAttempts = [...attempts];
      const score = completedAttempts.filter((a) => a.isCorrect).length;

      // ---- Diagnostic branch: save as a pure baseline, NOT into sessions/stats ----
      if (isDiagnosticSession) {
        const diagnostic = buildDiagnosticResult(
          completedAttempts,
          sessionQuestions.map((q) => q.id),
          Date.now()
        );
        const profileWithDiagnostic: MasteryProfile = {
          ...masteryProfile,
          diagnosticResult: diagnostic,
          lastStudied: Date.now(),
        };
        saveProfile(profileWithDiagnostic);
        setMasteryProfile(profileWithDiagnostic);
        const diagSession: SessionProgress = {
          sessionId: `diagnostic-${Date.now()}`,
          startedAt: sessionStartTime,
          completedAt: Date.now(),
          attempts: completedAttempts,
          score,
          totalQuestions: sessionQuestions.length,
          examId: "diagnostic",
          examName: "Diagnostic Baseline",
          examMode: "diagnostic",
        };
        setLastSession(diagSession);
        setPhase("complete");
        return;
      }

      const session: SessionProgress = {
        sessionId: `session-${Date.now()}`,
        startedAt: sessionStartTime,
        completedAt: Date.now(),
        attempts: completedAttempts,
        score,
        totalQuestions: sessionQuestions.length,
        ...(currentExamId ? { examId: currentExamId } : {}),
        ...(currentExamName ? { examName: currentExamName } : {}),
        ...(currentExamMode ? { examMode: currentExamMode } : {}),
      };

      // Update spaced rep queue
      const qMap = new Map<string, { domain: ContentDomain }>(
        questions.map((q) => [q.id, { domain: q.domain }])
      );
      const newMissed = completedAttempts
        .filter((a) => !a.isCorrect)
        .map((a) => ({ questionId: a.questionId, domain: (qMap.get(a.questionId)?.domain ?? "Health Education as a Discipline") as ContentDomain }));
      const newCorrect = completedAttempts.filter((a) => a.isCorrect).map((a) => a.questionId);
      const updatedSpacedRep = updateSpacedRep(masteryProfile.spacedRepQueue, newMissed, newCorrect);

      const profileWithSession: MasteryProfile = {
        ...masteryProfile,
        sessions: [...masteryProfile.sessions, session],
        spacedRepQueue: updatedSpacedRep,
        lastStudied: Date.now(),
      };
      const updatedProfile = recalculateProfile(profileWithSession);
      saveProfile(updatedProfile);
      setMasteryProfile(updatedProfile);
      setLastSession(session);
      setPhase("complete");
    } else {
      setCurrentIndex(nextIndex);
      setSelectedAnswer(null);
      setPhase("active");
    }
  }, [currentIndex, sessionQuestions, attempts, sessionStartTime, currentExamId, currentExamName, currentExamMode, masteryProfile, isDiagnosticSession]);

  // ---- Reset -----------------------------------------------------------

  const resetSession = useCallback(() => {
    setPhase("idle");
    setSessionQuestions([]);
    setCurrentIndex(0);
    setSelectedAnswer(null);
    setAttempts([]);
    setLastSession(null);
    setCurrentExamId(null);
    setCurrentExamName(null);
    setCurrentExamMode(null);
    setCurrentSessionDomain(null);
    setIsDiagnosticSession(false);
  }, []);

  const clearProgress = useCallback(() => {
    const fresh = buildEmptyProfile();
    saveProfile(fresh);
    setMasteryProfile(fresh);
    resetSession();
  }, [resetSession]);

  return {
    phase,
    sessionQuestions,
    currentIndex,
    selectedAnswer,
    attempts,
    lastSession,
    masteryProfile,
    currentExamId,
    currentExamName,
    currentExamMode,
    currentQuestion: sessionQuestions[currentIndex] ?? null,
    sessionLength: sessionQuestions.length,
    isExamSession: currentExamId !== null,
    isChallengeExam: currentExamMode === "challenge",
    isConfidenceSession: currentExamMode === "confidence",
    isDiagnosticSession,
    isCompetencySession: currentSessionDomain !== null,
    currentSessionDomain,
    startSession,
    startAdaptiveSession,
    startSpacedRepSession,
    startExam,
    startChallengeExam,
    startConfidenceExam,
    startCompetencySession,
    startDiagnostic,
    submitAnswer,
    advanceQuestion,
    resetSession,
    clearProgress,
  };
}
