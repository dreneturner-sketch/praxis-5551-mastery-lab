// src/hooks/useReadiness.ts
// Praxis 5551 Mastery Lab — Readiness Score Engine
// A VirtualVillageMom Learning Systems product

"use client";

import { useMemo } from "react";
import {
  MasteryProfile,
  ContentDomain,
  MasteryLevel,
  DomainReadiness,
  ReadinessSnapshot,
} from "@/types/quiz";

// Domain weights on the actual Praxis 5551 blueprint
const DOMAIN_WEIGHTS: Record<ContentDomain, number> = {
  "Health Behavior Theory":      0.14,
  "Health Education Planning":   0.16,
  "Assessment and Evaluation":   0.14,
  "Advocacy and Communication":  0.13,
  "Administration and Management": 0.14,
  "Community and Public Health": 0.16,
  "Professionalism and Ethics":  0.13,
  "Health Promotion and Disease Prevention": 0.30,
  "Healthy Relationships and Mental and Emotional Health": 0.30,
};

// Minimum questions attempted per domain to count as meaningful data
const MIN_DOMAIN_ATTEMPTS = 10;

function getMasteryLevel(pct: number, attempted: number): MasteryLevel {
  if (attempted < 5)  return "Novice";
  if (pct < 50)       return "Novice";
  if (pct < 62)       return "Developing";
  if (pct < 72)       return "Proficient";
  if (pct < 82)       return "Advanced";
  if (pct < 90)       return "Praxis Ready";
  return "Mastery";
}

function getReadinessLabel(score: number, attempted: number): string {
  if (attempted < 20) return "Gathering Data";
  if (score >= 88)    return "Ready to Test";
  if (score >= 78)    return "Almost Ready";
  if (score >= 65)    return "Making Progress";
  if (score >= 50)    return "Building Foundation";
  return "Early Stage";
}

function getDomainReadinessLabel(pct: number, attempted: number): string {
  if (attempted < MIN_DOMAIN_ATTEMPTS) return "More practice needed";
  if (pct >= 88) return "Mastered";
  if (pct >= 78) return "Strong";
  if (pct >= 65) return "Developing";
  if (pct >= 50) return "Needs Work";
  return "Focus Area";
}

function getPassProbability(
  score: number,
  attempted: number
): "High" | "Moderate" | "Low" | "Insufficient Data" {
  if (attempted < 30) return "Insufficient Data";
  if (score >= 82)    return "High";
  if (score >= 68)    return "Moderate";
  return "Low";
}

function buildTodaysWin(profile: MasteryProfile): string {
  const last = profile.sessions[profile.sessions.length - 1];
  if (!last || last.attempts.length === 0) {
    return "Complete your first practice session to see your wins here.";
  }

  const pct = last.totalQuestions > 0
    ? Math.round((last.score / last.totalQuestions) * 100)
    : 0;

  // Find domain with most correct in last session
  const domainCorrect: Partial<Record<ContentDomain, number>> = {};
  const domainTotal: Partial<Record<ContentDomain, number>> = {};
  for (const attempt of last.attempts) {
    const dp = profile.domainPerformance.find(
      (d) => d.domain && attempt.questionId
    );
    if (!dp) continue;
    if (attempt.isCorrect) {
      domainCorrect[dp.domain] = (domainCorrect[dp.domain] ?? 0) + 1;
    }
    domainTotal[dp.domain] = (domainTotal[dp.domain] ?? 0) + 1;
  }

  // Perfect score
  if (pct === 100) {
    return `You answered every question correctly in this session. That is the standard of the Praxis-ready professional.`;
  }

  // High score
  if (pct >= 80) {
    return `You scored ${pct}% in this session, which exceeds the threshold for most state licensure requirements. Your preparation is showing.`;
  }

  // Improved over last two sessions
  if (profile.sessions.length >= 2) {
    const prev = profile.sessions[profile.sessions.length - 2];
    const prevPct = prev.totalQuestions > 0
      ? Math.round((prev.score / prev.totalQuestions) * 100)
      : 0;
    if (pct > prevPct) {
      return `Your score improved ${pct - prevPct} percentage points from your last session. Consistent improvement is how professionals prepare.`;
    }
  }

  return `You completed ${last.totalQuestions} questions and answered ${last.score} correctly. Every session adds to your professional readiness.`;
}

function buildTodaysOpportunity(profile: MasteryProfile): string {
  // Find weakest domain with enough attempts to be meaningful
  const meaningful = profile.domainPerformance
    .filter((d) => d.attempted >= 5)
    .sort((a, b) => a.percentage - b.percentage);

  if (meaningful.length === 0) {
    return "Practice across all seven domains to identify your growth opportunities.";
  }

  const weakest = meaningful[0];

  if (weakest.percentage < 60) {
    return `${weakest.domain} is your current growth opportunity at ${weakest.percentage}%. Focus here first. Review explanations carefully, and note the ETS patterns in that domain.`;
  }

  if (weakest.percentage < 75) {
    return `${weakest.domain} is your next area to strengthen at ${weakest.percentage}%. You are close to passing-level performance in this domain.`;
  }

  // All domains strong
  return `Your domain performance is consistently strong. Simulate the full exam under timed conditions to build confidence for test day.`;
}

export function useReadiness(profile: MasteryProfile): ReadinessSnapshot {
  return useMemo(() => {
    const domainReadiness: DomainReadiness[] = profile.domainPerformance.map((dp) => ({
      domain: dp.domain,
      percentage: dp.percentage,
      attempted: dp.attempted,
      readinessLabel: getDomainReadinessLabel(dp.percentage, dp.attempted),
      masteryLevel: getMasteryLevel(dp.percentage, dp.attempted),
    }));

    // Weighted overall readiness — only count domains with meaningful data
    const domainsWithData = domainReadiness.filter(
      (d) => d.attempted >= MIN_DOMAIN_ATTEMPTS
    );

    let overallReadiness = 0;
    if (domainsWithData.length === 0) {
      // Fall back to raw overall percentage
      overallReadiness = profile.overallPercentage;
    } else {
      let totalWeight = 0;
      for (const d of domainsWithData) {
        const w = DOMAIN_WEIGHTS[d.domain] ?? 0.14;
        overallReadiness += d.percentage * w;
        totalWeight += w;
      }
      overallReadiness = totalWeight > 0
        ? Math.round(overallReadiness / totalWeight)
        : profile.overallPercentage;
    }

    const masteryLevel = getMasteryLevel(overallReadiness, profile.totalAttempted);
    const readinessLabel = getReadinessLabel(overallReadiness, profile.totalAttempted);
    const passProbability = getPassProbability(overallReadiness, profile.totalAttempted);

    return {
      overallReadiness,
      readinessLabel,
      passProbability,
      masteryLevel,
      domainReadiness,
      todaysWin: buildTodaysWin(profile),
      todaysOpportunity: buildTodaysOpportunity(profile),
    };
  }, [profile]);
}
