// src/hooks/useIntelligentLearning.ts
// Praxis 5551 Mastery Lab — Intelligent Learning Engine
// A VirtualVillageMom Learning Systems product
//
// Features:
//   1. Adaptive question selection — weak domains weighted higher
//   2. Spaced repetition — missed questions resurface on a growing interval
//   3. Mastery gating — domain marked mastered at >= 80% across >= 20 attempts
//   4. Study recommendations — post-session next-step guidance
//   5. Performance trends — per-domain accuracy tracked per session

"use client";

import { useMemo } from "react";
import {
  MasteryProfile,
  ContentDomain,
  SpacedRepEntry,
  DomainTrend,
  SessionProgress,
  Question,
} from "@/types/quiz";

// ---------------------------------------------------------------------------
// Constants
// ---------------------------------------------------------------------------

const MASTERY_THRESHOLD = 80;   // percent correct to consider a domain mastered
const MASTERY_MIN_ATTEMPTS = 20; // minimum questions answered in domain to qualify

// Spaced repetition intervals in days: 1 -> 3 -> 7 -> 14 -> 30
const SR_INTERVALS = [1, 3, 7, 14, 30];

// Domain weight multipliers for adaptive selection
// If domain accuracy is below threshold, weight is amplified
const BASE_WEIGHT = 1;
const WEAK_WEIGHT_MULTIPLIER = 3;   // 3x more likely to be chosen
const STRONG_WEIGHT_MULTIPLIER = 0.5; // half as likely

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

export interface StudyRecommendation {
  type: "review_domain" | "spaced_rep" | "challenge" | "full_exam" | "maintain";
  priority: "high" | "medium" | "low";
  domain?: ContentDomain;
  message: string;
  actionLabel: string;
  questionCount?: number;
}

export interface IntelligentLearningState {
  // Mastery gating
  masteredDomains: ContentDomain[];
  nearMasteryDomains: ContentDomain[];  // 70-79%
  weakDomains: ContentDomain[];         // < 60%

  // Spaced repetition
  dueForReview: SpacedRepEntry[];
  reviewQuestionIds: string[];

  // Recommendations
  recommendations: StudyRecommendation[];

  // Adaptive next session
  adaptiveQuestionIds: string[];        // ordered by learning priority

  // Trends
  domainTrends: DomainTrend[];
  overallTrend: "improving" | "declining" | "stable" | "insufficient_data";
}

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

function getDaysSince(timestamp: number): number {
  return (Date.now() - timestamp) / (1000 * 60 * 60 * 24);
}

function getNextInterval(current: number): number {
  const idx = SR_INTERVALS.indexOf(current);
  return idx === -1 || idx === SR_INTERVALS.length - 1
    ? SR_INTERVALS[SR_INTERVALS.length - 1]
    : SR_INTERVALS[idx + 1];
}

// ---------------------------------------------------------------------------
// Spaced Repetition
// ---------------------------------------------------------------------------

export function updateSpacedRep(
  existing: SpacedRepEntry[],
  newMissed: Array<{ questionId: string; domain: ContentDomain }>,
  newCorrect: string[]
): SpacedRepEntry[] {
  const now = Date.now();
  const entryMap = new Map<string, SpacedRepEntry>(existing.map((e) => [e.questionId, e]));
  const correctSet = new Set(newCorrect);

  // Remove questions answered correctly (they graduate out of the queue)
  for (const id of correctSet) {
    entryMap.delete(id);
  }

  // Add or update missed questions
  for (const { questionId, domain } of newMissed) {
    if (correctSet.has(questionId)) continue; // answered correctly elsewhere — skip
    const existing = entryMap.get(questionId);
    if (existing) {
      // Push interval out further
      const nextInterval = getNextInterval(existing.intervalDays);
      entryMap.set(questionId, {
        ...existing,
        lastMissed: now,
        nextReview: now + nextInterval * 24 * 60 * 60 * 1000,
        intervalDays: nextInterval,
        missCount: existing.missCount + 1,
      });
    } else {
      entryMap.set(questionId, {
        questionId,
        domain,
        lastMissed: now,
        nextReview: now + SR_INTERVALS[0] * 24 * 60 * 60 * 1000,
        intervalDays: SR_INTERVALS[0],
        missCount: 1,
      });
    }
  }

  return Array.from(entryMap.values());
}

// ---------------------------------------------------------------------------
// Adaptive Question Selection
// ---------------------------------------------------------------------------

export function selectAdaptiveQuestions(
  allQuestions: Question[],
  profile: MasteryProfile,
  count: number
): Question[] {
  const domainWeights: Record<string, number> = {};

  for (const dp of profile.domainPerformance) {
    if (dp.attempted === 0) {
      domainWeights[dp.domain] = BASE_WEIGHT * 2; // unexplored — moderate priority
    } else if (dp.percentage < 60) {
      domainWeights[dp.domain] = BASE_WEIGHT * WEAK_WEIGHT_MULTIPLIER;
    } else if (dp.percentage >= 80 && dp.attempted >= MASTERY_MIN_ATTEMPTS) {
      domainWeights[dp.domain] = BASE_WEIGHT * STRONG_WEIGHT_MULTIPLIER;
    } else {
      domainWeights[dp.domain] = BASE_WEIGHT;
    }
  }

  // Spaced rep queue IDs get top priority — pull them first
  const srIds = new Set(
    profile.spacedRepQueue
      .filter((e) => e.nextReview <= Date.now())
      .map((e) => e.questionId)
  );

  const srQuestions = allQuestions.filter((q) => srIds.has(q.id));
  const remainingPool = allQuestions.filter((q) => !srIds.has(q.id));

  // Weighted shuffle of remaining pool
  const weighted: Array<{ q: Question; weight: number }> = remainingPool.map((q) => ({
    q,
    weight: domainWeights[q.domain] ?? BASE_WEIGHT,
  }));

  // Reservoir sampling with weights
  const selected: Question[] = [...srQuestions.slice(0, count)];
  const remaining = count - selected.length;

  if (remaining > 0) {
    // Weighted random sampling without replacement
    const pool = [...weighted];
    for (let i = 0; i < remaining && pool.length > 0; i++) {
      const totalWeight = pool.reduce((sum, item) => sum + item.weight, 0);
      let rand = Math.random() * totalWeight;
      let chosenIdx = 0;
      for (let j = 0; j < pool.length; j++) {
        rand -= pool[j].weight;
        if (rand <= 0) {
          chosenIdx = j;
          break;
        }
      }
      selected.push(pool[chosenIdx].q);
      pool.splice(chosenIdx, 1);
    }
  }

  return selected;
}

// ---------------------------------------------------------------------------
// Domain Trends
// ---------------------------------------------------------------------------

export function computeDomainTrends(sessions: SessionProgress[], allQuestions: Question[]): DomainTrend[] {
  const questionDomainMap = new Map<string, ContentDomain>(
    allQuestions.map((q) => [q.id, q.domain])
  );

  const trends: DomainTrend[] = [];

  for (const session of sessions) {
    const domainStats: Partial<Record<ContentDomain, { correct: number; attempted: number }>> = {};

    for (const attempt of session.attempts) {
      const domain = questionDomainMap.get(attempt.questionId);
      if (!domain) continue;
      if (!domainStats[domain]) domainStats[domain] = { correct: 0, attempted: 0 };
      domainStats[domain]!.attempted++;
      if (attempt.isCorrect) domainStats[domain]!.correct++;
    }

    for (const [domain, stats] of Object.entries(domainStats) as [ContentDomain, { correct: number; attempted: number }][]) {
      if (stats.attempted < 3) continue; // not enough data from this session
      trends.push({
        domain,
        sessionId: session.sessionId,
        timestamp: session.completedAt ?? session.startedAt,
        percentage: Math.round((stats.correct / stats.attempted) * 100),
        attempted: stats.attempted,
      });
    }
  }

  return trends.sort((a, b) => a.timestamp - b.timestamp);
}

// ---------------------------------------------------------------------------
// Study Recommendations
// ---------------------------------------------------------------------------

export function generateRecommendations(
  profile: MasteryProfile,
  dueForReview: SpacedRepEntry[]
): StudyRecommendation[] {
  const recs: StudyRecommendation[] = [];

  // 1. Spaced rep queue — always highest priority
  if (dueForReview.length > 0) {
    recs.push({
      type: "spaced_rep",
      priority: "high",
      message: `${dueForReview.length} previously missed question${dueForReview.length === 1 ? "" : "s"} ${dueForReview.length === 1 ? "is" : "are"} due for review. Completing these now accelerates retention.`,
      actionLabel: "Review Missed Questions",
      questionCount: dueForReview.length,
    });
  }

  // 2. Weak domains
  const weakDomains = profile.domainPerformance
    .filter((d) => d.attempted >= 5 && d.percentage < 60)
    .sort((a, b) => a.percentage - b.percentage);

  for (const d of weakDomains.slice(0, 2)) {
    recs.push({
      type: "review_domain",
      priority: "high",
      domain: d.domain,
      message: `${d.domain} is at ${d.percentage}% accuracy. Targeted practice here will move your scaled score the most.`,
      actionLabel: `Practice ${d.domain}`,
      questionCount: 15,
    });
  }

  // 3. Near-mastery domains (70-79%) — a nudge to cross the threshold
  const nearMastery = profile.domainPerformance
    .filter((d) => d.attempted >= 10 && d.percentage >= 70 && d.percentage < 80)
    .sort((a, b) => b.percentage - a.percentage);

  for (const d of nearMastery.slice(0, 1)) {
    recs.push({
      type: "review_domain",
      priority: "medium",
      domain: d.domain,
      message: `${d.domain} is at ${d.percentage}% — just ${80 - d.percentage} points from mastery. A focused session could push you over.`,
      actionLabel: `Push to Mastery`,
      questionCount: 10,
    });
  }

  // 4. Challenge exam recommendation — if overall is strong
  if (profile.overallPercentage >= 72 && profile.totalAttempted >= 50) {
    recs.push({
      type: "challenge",
      priority: "medium",
      message: `Your overall accuracy is ${profile.overallPercentage}%. Challenge exams will expose you to harder-than-real items so the actual ETS exam feels easier.`,
      actionLabel: "Take a Challenge Exam",
    });
  }

  // 5. Full simulated exam — if overall is moderate
  if (profile.overallPercentage >= 60 && profile.overallPercentage < 72 && profile.totalAttempted >= 30) {
    recs.push({
      type: "full_exam",
      priority: "medium",
      message: `Your accuracy is ${profile.overallPercentage}%. A full 120-item simulated exam will show you how your score holds up under exam conditions.`,
      actionLabel: "Take a Simulated Exam",
    });
  }

  // 6. Maintain — all domains strong
  if (weakDomains.length === 0 && profile.totalAttempted >= 60 && profile.overallPercentage >= 80) {
    recs.push({
      type: "maintain",
      priority: "low",
      message: `All studied domains are above 80%. Continue with challenge exams to build overlearning and ensure exam-day confidence.`,
      actionLabel: "Take a Challenge Exam",
    });
  }

  return recs;
}

// ---------------------------------------------------------------------------
// Main hook
// ---------------------------------------------------------------------------

export function useIntelligentLearning(
  profile: MasteryProfile,
  allQuestions: Question[]
): IntelligentLearningState {
  return useMemo(() => {
    const now = Date.now();

    // Mastery gating
    const masteredDomains = profile.domainPerformance
      .filter((d) => d.attempted >= MASTERY_MIN_ATTEMPTS && d.percentage >= MASTERY_THRESHOLD)
      .map((d) => d.domain);

    const nearMasteryDomains = profile.domainPerformance
      .filter((d) => d.attempted >= 10 && d.percentage >= 70 && d.percentage < 80)
      .map((d) => d.domain);

    const weakDomains = profile.domainPerformance
      .filter((d) => d.attempted >= 5 && d.percentage < 60)
      .sort((a, b) => a.percentage - b.percentage)
      .map((d) => d.domain);

    // Spaced rep — items due now
    const dueForReview = profile.spacedRepQueue.filter((e) => e.nextReview <= now);
    const reviewQuestionIds = dueForReview.map((e) => e.questionId);

    // Adaptive question selection (25 questions default)
    const adaptiveQuestions = selectAdaptiveQuestions(allQuestions, profile, 25);
    const adaptiveQuestionIds = adaptiveQuestions.map((q) => q.id);

    // Trends
    const domainTrends = computeDomainTrends(profile.sessions, allQuestions);

    // Overall trend — compare last 3 sessions vs previous 3
    let overallTrend: IntelligentLearningState["overallTrend"] = "insufficient_data";
    if (profile.sessions.length >= 6) {
      const recent = profile.sessions.slice(-3);
      const earlier = profile.sessions.slice(-6, -3);
      const avg = (sessions: SessionProgress[]) => {
        const total = sessions.reduce((sum, s) => sum + s.score, 0);
        const questions = sessions.reduce((sum, s) => sum + s.totalQuestions, 0);
        return questions > 0 ? (total / questions) * 100 : 0;
      };
      const recentAvg = avg(recent);
      const earlierAvg = avg(earlier);
      const delta = recentAvg - earlierAvg;
      if (delta > 3) overallTrend = "improving";
      else if (delta < -3) overallTrend = "declining";
      else overallTrend = "stable";
    } else if (profile.sessions.length >= 2) {
      overallTrend = "stable";
    }

    // Recommendations
    const recommendations = generateRecommendations(profile, dueForReview);

    return {
      masteredDomains,
      nearMasteryDomains,
      weakDomains,
      dueForReview,
      reviewQuestionIds,
      recommendations,
      adaptiveQuestionIds,
      domainTrends,
      overallTrend,
    };
  }, [profile, allQuestions]);
}
