// src/hooks/useAchievements.ts
// Praxis 5551 Mastery Lab — Badges, Streaks, Certificates, Passport Stamps
// A VirtualVillageMom Learning Systems product

"use client";

import { useMemo } from "react";
import {
  MasteryProfile,
  Badge,
  Streak,
  EarnedCertificate,
  CertificateTier,
  ContentDomain,
} from "@/types/quiz";

// ---------------------------------------------------------------------------
// Badge definitions
// ---------------------------------------------------------------------------

const BADGE_DEFINITIONS: Omit<Badge, "earnedAt">[] = [
  // Domain specialist badges
  {
    id: "theory-specialist",
    label: "Theory Specialist",
    description: "Answered 30+ Health Behavior Theory questions correctly",
    domain: "Health Behavior Theory",
  },
  {
    id: "planning-professional",
    label: "Planning Professional",
    description: "Answered 30+ Health Education Planning questions correctly",
    domain: "Health Education Planning",
  },
  {
    id: "data-detective",
    label: "Data Detective",
    description: "Answered 30+ Assessment and Evaluation questions correctly",
    domain: "Assessment and Evaluation",
  },
  {
    id: "advocacy-voice",
    label: "Advocacy Voice",
    description: "Answered 30+ Advocacy and Communication questions correctly",
    domain: "Advocacy and Communication",
  },
  {
    id: "program-director",
    label: "Program Director",
    description: "Answered 30+ Administration and Management questions correctly",
    domain: "Administration and Management",
  },
  {
    id: "community-champion",
    label: "Community Champion",
    description: "Answered 30+ Community and Public Health questions correctly",
    domain: "Community and Public Health",
  },
  {
    id: "ethics-exemplar",
    label: "Ethics Exemplar",
    description: "Answered 30+ Professionalism and Ethics questions correctly",
    domain: "Professionalism and Ethics",
  },
  // General milestone badges
  {
    id: "first-session",
    label: "First Step",
    description: "Completed your first practice session",
  },
  {
    id: "century",
    label: "Century Mark",
    description: "Answered 100 questions total",
  },
  {
    id: "five-hundred",
    label: "500 Strong",
    description: "Answered 500 questions total",
  },
  {
    id: "full-bank",
    label: "Full Bank",
    description: "Answered all 1,001 questions at least once",
  },
  {
    id: "first-exam",
    label: "Exam Taker",
    description: "Completed your first simulated exam",
  },
  {
    id: "exam-passer",
    label: "Exam Passer",
    description: "Scored 75% or higher on a simulated exam",
  },
  {
    id: "challenge-accepted",
    label: "Challenge Accepted",
    description: "Completed your first challenge exam",
  },
  {
    id: "challenge-champion",
    label: "Challenge Champion",
    description: "Scored 75% or higher on a challenge exam",
  },
  {
    id: "perfect-session",
    label: "Flawless",
    description: "Scored 100% on a practice session of 10 or more questions",
  },
  {
    id: "intervention-strategist",
    label: "Intervention Strategist",
    description: "Achieved 80%+ in both Health Behavior Theory and Health Education Planning",
  },
  {
    id: "school-health-leader",
    label: "School Health Leader",
    description: "Achieved 80%+ in Administration and Management",
  },
  {
    id: "evaluation-expert",
    label: "Evaluation Expert",
    description: "Achieved 80%+ in Assessment and Evaluation",
  },
];

// ---------------------------------------------------------------------------
// Badge evaluation
// ---------------------------------------------------------------------------

function evaluateBadges(
  profile: MasteryProfile,
  existingBadges: Badge[]
): Badge[] {
  const now = Date.now();
  const earned = new Map<string, Badge>(
    existingBadges.filter((b) => b.earnedAt).map((b) => [b.id, b])
  );

  const allAttempts = profile.sessions.flatMap((s) => s.attempts);
  const totalAttempted = allAttempts.length;
  const totalCorrect = allAttempts.filter((a) => a.isCorrect).length;

  // Domain correct counts — we need to cross-reference question domains
  // We use domainPerformance since it's already computed
  const domainCorrect: Partial<Record<ContentDomain, number>> = {};
  for (const dp of profile.domainPerformance) {
    domainCorrect[dp.domain] = dp.correct;
  }

  const domainPct: Partial<Record<ContentDomain, number>> = {};
  for (const dp of profile.domainPerformance) {
    domainPct[dp.domain] = dp.percentage;
  }

  function earn(id: string) {
    if (!earned.has(id)) {
      earned.set(id, { ...BADGE_DEFINITIONS.find((b) => b.id === id)!, earnedAt: now });
    }
  }

  // First session
  if (profile.sessions.length >= 1) earn("first-session");

  // Question count milestones
  if (totalAttempted >= 100) earn("century");
  if (totalAttempted >= 500) earn("five-hundred");
  if (totalAttempted >= 1001) earn("full-bank");

  // Domain specialist (30+ correct per domain)
  const domainBadgeMap: Record<string, ContentDomain> = {
    "theory-specialist": "Health Behavior Theory",
    "planning-professional": "Health Education Planning",
    "data-detective": "Assessment and Evaluation",
    "advocacy-voice": "Advocacy and Communication",
    "program-director": "Administration and Management",
    "community-champion": "Community and Public Health",
    "ethics-exemplar": "Professionalism and Ethics",
  };
  for (const [badgeId, domain] of Object.entries(domainBadgeMap)) {
    if ((domainCorrect[domain] ?? 0) >= 30) earn(badgeId);
  }

  // Exam badges
  const examSessions = profile.sessions.filter((s) => s.examId && s.examMode === "standard");
  const challengeSessions = profile.sessions.filter((s) => s.examId && s.examMode === "challenge");
  if (examSessions.length >= 1) earn("first-exam");
  if (examSessions.some((s) => s.totalQuestions > 0 && (s.score / s.totalQuestions) >= 0.75)) earn("exam-passer");
  if (challengeSessions.length >= 1) earn("challenge-accepted");
  if (challengeSessions.some((s) => s.totalQuestions > 0 && (s.score / s.totalQuestions) >= 0.75)) earn("challenge-champion");

  // Perfect session (10+ questions)
  if (profile.sessions.some((s) => s.totalQuestions >= 10 && s.score === s.totalQuestions)) {
    earn("perfect-session");
  }

  // Multi-domain achievement badges
  const hbt = domainPct["Health Behavior Theory"] ?? 0;
  const hep = domainPct["Health Education Planning"] ?? 0;
  const ae  = domainPct["Assessment and Evaluation"] ?? 0;
  const am  = domainPct["Administration and Management"] ?? 0;

  if (hbt >= 80 && hep >= 80) earn("intervention-strategist");
  if (am >= 80) earn("school-health-leader");
  if (ae >= 80) earn("evaluation-expert");

  // Build full list: earned + locked
  return BADGE_DEFINITIONS.map((def) => ({
    ...def,
    earnedAt: earned.get(def.id)?.earnedAt,
  }));
}

// ---------------------------------------------------------------------------
// Streak evaluation
// ---------------------------------------------------------------------------

function evaluateStreaks(profile: MasteryProfile): Streak[] {
  const allAttempts = profile.sessions.flatMap((s) => s.attempts);
  const totalCorrect = allAttempts.filter((a) => a.isCorrect).length;

  return [
    {
      id: "correct-10",
      label: "10 Correct in a Row",
      count: Math.min(totalCorrect, 10),
      target: 10,
      earnedAt: totalCorrect >= 10 ? profile.sessions[0]?.startedAt : undefined,
    },
    {
      id: "correct-50",
      label: "50 Questions Correct",
      count: Math.min(totalCorrect, 50),
      target: 50,
      earnedAt: totalCorrect >= 50 ? profile.sessions[0]?.startedAt : undefined,
    },
    {
      id: "correct-100",
      label: "100 Questions Correct",
      count: Math.min(totalCorrect, 100),
      target: 100,
      earnedAt: totalCorrect >= 100 ? profile.sessions[0]?.startedAt : undefined,
    },
    {
      id: "correct-250",
      label: "250 Questions Correct",
      count: Math.min(totalCorrect, 250),
      target: 250,
      earnedAt: totalCorrect >= 250 ? profile.sessions[0]?.startedAt : undefined,
    },
    {
      id: "sessions-5",
      label: "Five Study Sessions",
      count: Math.min(profile.sessions.length, 5),
      target: 5,
      earnedAt: profile.sessions.length >= 5 ? profile.sessions[4]?.completedAt : undefined,
    },
    {
      id: "sessions-10",
      label: "Ten Study Sessions",
      count: Math.min(profile.sessions.length, 10),
      target: 10,
      earnedAt: profile.sessions.length >= 10 ? profile.sessions[9]?.completedAt : undefined,
    },
  ];
}

// ---------------------------------------------------------------------------
// Certificate evaluation
// ---------------------------------------------------------------------------

function generateCertificateId(tier: CertificateTier, timestamp: number): string {
  const prefix = tier === "distinction" ? "DST" : tier === "program" ? "PGM" : "CMP";
  const hash = (timestamp % 900000 + 100000).toString();
  return `VVM-${prefix}-${hash}`;
}

function evaluateCertificates(
  profile: MasteryProfile,
  existing: EarnedCertificate[],
  overallReadiness: number
): EarnedCertificate[] {
  const now = Date.now();
  const result: EarnedCertificate[] = [...existing];
  const earnedTiers = new Set(existing.map((c) => c.tier));

  const examCount = profile.sessions.filter(
    (s) => s.examId && s.examMode === "standard"
  ).length;

  const domainMasteries = profile.domainPerformance.map((dp) => ({
    domain: dp.domain,
    percentage: dp.percentage,
  }));

  const readinessLabel =
    overallReadiness >= 88 ? "Ready to Test"
    : overallReadiness >= 78 ? "Almost Ready"
    : overallReadiness >= 65 ? "Making Progress"
    : "Building Foundation";

  // Competency certificate: any domain >= 80% with >= 20 questions
  if (!earnedTiers.has("competency")) {
    const qualifies = profile.domainPerformance.some(
      (dp) => dp.attempted >= 20 && dp.percentage >= 80
    );
    if (qualifies) {
      result.push({
        tier: "competency",
        earnedAt: now,
        overallMastery: profile.overallPercentage,
        readinessLabel,
        questionsCompleted: profile.totalAttempted,
        examsCompleted: examCount,
        certificateId: generateCertificateId("competency", now),
        learnerName: profile.learnerName,
        domainMasteries,
      });
    }
  }

  // Program certificate: all 7 domains attempted + overall >= 75%
  if (!earnedTiers.has("program")) {
    const allAttempted = profile.domainPerformance.every((dp) => dp.attempted > 0);
    if (allAttempted && profile.overallPercentage >= 75) {
      result.push({
        tier: "program",
        earnedAt: now,
        overallMastery: profile.overallPercentage,
        readinessLabel,
        questionsCompleted: profile.totalAttempted,
        examsCompleted: examCount,
        certificateId: generateCertificateId("program", now),
        learnerName: profile.learnerName,
        domainMasteries,
      });
    }
  }

  // Distinction certificate: overall >= 90% + at least one exam
  if (!earnedTiers.has("distinction")) {
    if (profile.overallPercentage >= 90 && examCount >= 1) {
      result.push({
        tier: "distinction",
        earnedAt: now,
        overallMastery: profile.overallPercentage,
        readinessLabel: "Ready to Test",
        questionsCompleted: profile.totalAttempted,
        examsCompleted: examCount,
        certificateId: generateCertificateId("distinction", now),
        learnerName: profile.learnerName,
        domainMasteries,
      });
    }
  }

  return result;
}

// ---------------------------------------------------------------------------
// Hook
// ---------------------------------------------------------------------------

export interface AchievementsState {
  badges: Badge[];
  streaks: Streak[];
  earnedCertificates: EarnedCertificate[];
  newBadgeCount: number;
  highestCertificate: CertificateTier | null;
}

export function useAchievements(
  profile: MasteryProfile,
  overallReadiness: number
): AchievementsState {
  return useMemo(() => {
    const badges = evaluateBadges(profile, profile.badges ?? []);
    const streaks = evaluateStreaks(profile);
    const earnedCertificates = evaluateCertificates(
      profile,
      profile.earnedCertificates ?? [],
      overallReadiness
    );

    const prevEarnedCount = (profile.badges ?? []).filter((b) => b.earnedAt).length;
    const newEarnedCount = badges.filter((b) => b.earnedAt).length;
    const newBadgeCount = Math.max(0, newEarnedCount - prevEarnedCount);

    const tierOrder: CertificateTier[] = ["distinction", "program", "competency"];
    const highestCertificate =
      tierOrder.find((t) => earnedCertificates.some((c) => c.tier === t)) ?? null;

    return { badges, streaks, earnedCertificates, newBadgeCount, highestCertificate };
  }, [profile, overallReadiness]);
}
