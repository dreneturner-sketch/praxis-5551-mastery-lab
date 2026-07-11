// src/components/ChallengeExamScoreCard.tsx
// Praxis 5551 Mastery Lab — Challenge Exam Results Screen
// A VirtualVillageMom Learning Systems product

"use client";

import React, { useMemo } from "react";
import { SessionProgress, MasteryProfile, ContentDomain, Question } from "@/types/quiz";
import { getStateCutScore } from "@/data/stateCutScores";

// ETS Praxis 5551 blueprint — questions per 120-item exam (official)
const ETS_BLUEPRINT = {
  "Health Education as a Discipline": 20,
  "Health Promotion and Disease Prevention": 36,
  "Healthy Relationships and Mental and Emotional Health": 36,
  "Community Health and Advocacy": 14,
  "Health Education Pedagogy": 14,
} as const;

// Challenge exam passing bar is set at 75% correct — higher than the ETS raw
// requirement for most states. This forces overlearning: if you pass here,
// the real exam feels easier.
const CHALLENGE_PASSING_PERCENT = 75;
// ETS (state) pass is judged against the learner's state cut (qualifying)
// scaled score via estimateScaledScore. E.g. Indiana = 155 -> ~55% raw under
// our linear estimate; Connecticut = 164 -> ~64% raw. Real Praxis scaling is
// equated/nonlinear, so treat as a practice estimate.

function estimateScaledScore(rawPercent: number): number {
  return Math.round(100 + Math.max(0, Math.min(100, rawPercent)));
}

const DOMAIN_BAR = {
  "Health Education as a Discipline": "bg-violet-500",
  "Health Promotion and Disease Prevention": "bg-teal-500",
  "Healthy Relationships and Mental and Emotional Health": "bg-pink-500",
  "Community Health and Advocacy": "bg-emerald-500",
  "Health Education Pedagogy": "bg-blue-500",
};

const DOMAIN_BADGE = {
  "Health Education as a Discipline": "bg-violet-100 text-violet-800",
  "Health Promotion and Disease Prevention": "bg-teal-100 text-teal-800",
  "Healthy Relationships and Mental and Emotional Health": "bg-pink-100 text-pink-800",
  "Community Health and Advocacy": "bg-emerald-100 text-emerald-800",
  "Health Education Pedagogy": "bg-blue-100 text-blue-800",
};

interface DomainResult {
  domain: ContentDomain;
  correct: number;
  attempted: number;
  expected: number;
  percent: number;
}

interface ChallengeExamScoreCardProps {
  session: SessionProgress;
  masteryProfile: MasteryProfile;
  allQuestions: Question[];
  onRetake: () => void;
  onStudyWeakDomains: () => void;
  onReturnToDashboard: () => void;
}

export default function ChallengeExamScoreCard({
  session,
  masteryProfile,
  allQuestions,
  onRetake,
  onStudyWeakDomains,
  onReturnToDashboard,
}: ChallengeExamScoreCardProps) {
  const questionMap = useMemo(
    () => new Map<string, Question>(allQuestions.map((q) => [q.id, q])),
    [allQuestions]
  );

  const rawCorrect = session.score;
  const rawTotal = session.totalQuestions;
  const rawPercent = rawTotal > 0 ? Math.round((rawCorrect / rawTotal) * 100) : 0;
  const scaledScore = estimateScaledScore(rawPercent);
  const passedChallenge = rawPercent >= CHALLENGE_PASSING_PERCENT;
  // ETS (state) pass judged against the learner's state cut (qualifying) score.
  const stateCutScore = getStateCutScore(masteryProfile.state);
  const etsPassingPercent = stateCutScore - 100; // raw % under linear estimate
  const passedETS = scaledScore >= stateCutScore;

  const timeTakenSeconds =
    session.completedAt && session.startedAt
      ? Math.round((session.completedAt - session.startedAt) / 1000)
      : null;

  const formatTime = (s: number) => {
    const h = Math.floor(s / 3600);
    const m = Math.floor((s % 3600) / 60);
    const sec = s % 60;
    if (h > 0) return `${h}h ${m}m ${sec}s`;
    if (m > 0) return `${m}m ${sec}s`;
    return `${sec}s`;
  };

  const domainResults: DomainResult[] = useMemo(() => {
    return (Object.keys(ETS_BLUEPRINT) as ContentDomain[]).map((domain) => {
      const domainAttempts = session.attempts.filter(
        (a) => questionMap.get(a.questionId)?.domain === domain
      );
      const correct = domainAttempts.filter((a) => a.isCorrect).length;
      const attempted = domainAttempts.length;
      return {
        domain,
        correct,
        attempted,
        expected: ETS_BLUEPRINT[domain],
        percent: attempted > 0 ? Math.round((correct / attempted) * 100) : 0,
      };
    });
  }, [session.attempts, questionMap]);

  const weakDomains = domainResults
    .filter((d) => d.attempted > 0 && d.percent < 60)
    .sort((a, b) => a.percent - b.percent);

  // Readiness verdict
  const verdict = passedChallenge
    ? { label: "Exam Ready", color: "text-emerald-700", bg: "bg-emerald-600", detail: "You cleared the challenge threshold. The real ETS exam will feel easier." }
    : passedETS
    ? { label: "On Track", color: "text-amber-700", bg: "bg-amber-500", detail: "You would likely pass the real ETS exam. Keep pushing to clear the challenge threshold for full confidence." }
    : { label: "Keep Preparing", color: "text-rose-700", bg: "bg-rose-600", detail: "These questions are harder than the real Praxis. Use the domain breakdown below to focus your next sessions." };

  return (
    <div className="max-w-3xl mx-auto px-4 py-8 space-y-8">

      {/* Header */}
      <div className="text-center space-y-1">
        <div className="inline-flex items-center gap-2 bg-amber-600 text-white text-xs font-semibold tracking-widest uppercase px-3 py-1 rounded-full mb-2">
          <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
          </svg>
          Challenge Exam Results
        </div>
        <h1 className="text-2xl font-bold text-gray-900">
          {session.examName?.replace(/^Challenge Exam \d+: /, "") ?? "Challenge Exam"}
        </h1>
        <p className="text-xs text-gray-400">
          Questions on this exam exceed real Praxis 5551 difficulty. Your score here is not your ETS score.
        </p>
      </div>

      {/* Score Hero */}
      <div className="rounded-2xl border-2 border-amber-200 bg-gradient-to-br from-amber-50 to-orange-50 p-8 text-center shadow-md">
        <div className="flex justify-center items-end gap-2 mb-1">
          <span className="text-7xl font-extrabold text-amber-700">{scaledScore}</span>
          <span className="text-xl text-gray-400 font-medium mb-3">/ 200</span>
        </div>
        <p className="text-sm text-gray-500 mb-1">Estimated Scaled Score (Challenge Benchmark)</p>
        <p className="text-xs text-gray-400 mb-4">
          {masteryProfile.state
            ? `${masteryProfile.state} passing score: ${stateCutScore} · Challenge bar: ${CHALLENGE_PASSING_PERCENT}%`
            : `Passing score: ${stateCutScore} · Challenge bar: ${CHALLENGE_PASSING_PERCENT}%`} (Praxis 5551)
        </p>

        <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-full font-bold text-sm text-white ${verdict.bg}`}>
          {verdict.label}
        </div>
        <p className="text-xs text-gray-500 mt-3 max-w-sm mx-auto">{verdict.detail}</p>

        {/* Benchmark comparison */}
        <div className="mt-6 grid grid-cols-2 gap-3 text-center max-w-xs mx-auto">
          <div className="bg-white rounded-xl p-3 border border-amber-200">
            <p className="text-sm font-bold text-amber-700">{CHALLENGE_PASSING_PERCENT}%</p>
            <p className="text-xs text-gray-400 mt-0.5">Challenge Pass Bar</p>
          </div>
          <div className="bg-white rounded-xl p-3 border border-gray-200">
            <p className="text-sm font-bold text-gray-700">{etsPassingPercent}%</p>
            <p className="text-xs text-gray-400 mt-0.5">{masteryProfile.state ? `${masteryProfile.state} pass bar*` : "Approx. state pass bar*"}</p>
          </div>
        </div>
        <p className="text-xs text-gray-400 mt-2 text-center">* State passing scores vary. Indiana: 155 scaled. Range: 142-164. Verify your state requirement at ets.org/praxis.</p>

        <div className="mt-5 grid grid-cols-3 gap-4 text-center">
          <div>
            <p className="text-xl font-bold text-gray-800">{rawCorrect}/{rawTotal}</p>
            <p className="text-xs text-gray-500 mt-0.5">Raw Score</p>
          </div>
          <div>
            <p className="text-xl font-bold text-gray-800">{rawPercent}%</p>
            <p className="text-xs text-gray-500 mt-0.5">Accuracy</p>
          </div>
          <div>
            <p className="text-xl font-bold text-gray-800">
              {timeTakenSeconds !== null ? formatTime(timeTakenSeconds) : "--"}
            </p>
            <p className="text-xs text-gray-500 mt-0.5">Time Taken</p>
          </div>
        </div>
      </div>

      {/* Domain Breakdown */}
      <section>
        <h2 className="text-lg font-semibold text-gray-800 mb-1">Domain Breakdown</h2>
        <p className="text-xs text-gray-500 mb-4">
          Compared against the ETS Praxis 5551 blueprint weights. These results reflect challenge-level items only.
        </p>
        <div className="space-y-4">
          {domainResults.map((d) => (
            <div key={d.domain} className="space-y-1.5">
              <div className="flex justify-between items-center">
                <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${DOMAIN_BADGE[d.domain]}`}>
                  {d.domain}
                </span>
                <div className="text-right">
                  <span className="text-sm font-semibold text-gray-800">
                    {d.correct}/{d.attempted}
                  </span>
                  <span className="text-xs text-gray-400 ml-1">({d.percent}%)</span>
                  <span className="text-xs text-gray-300 ml-2">ETS: {d.expected} items</span>
                </div>
              </div>
              {/* Two-bar display: challenge threshold and user score */}
              <div className="relative w-full bg-gray-100 rounded-full h-2.5">
                {/* ETS (state) passing line */}
                <div
                  className="absolute top-0 bottom-0 w-0.5 bg-gray-400 z-10"
                  style={{ left: `${etsPassingPercent}%` }}
                  title={`${masteryProfile.state || "State"} passing line (${stateCutScore} scaled)`}
                />
                {/* Challenge passing line at 75% */}
                <div
                  className="absolute top-0 bottom-0 w-0.5 bg-amber-500 z-10"
                  style={{ left: `${CHALLENGE_PASSING_PERCENT}%` }}
                  title="Challenge passing line"
                />
                <div
                  className={`h-2.5 rounded-full transition-all ${DOMAIN_BAR[d.domain]}`}
                  style={{ width: `${d.percent}%` }}
                />
              </div>
            </div>
          ))}
          <div className="flex items-center gap-4 text-xs text-gray-400 pt-1">
            <span className="flex items-center gap-1"><span className="inline-block w-2 h-2 bg-gray-400 rounded-sm"></span>Approx. state pass bar (~65%)</span>
            <span className="flex items-center gap-1"><span className="inline-block w-2 h-2 bg-amber-500 rounded-sm"></span>Challenge bar (75%)</span>
          </div>
        </div>
      </section>

      {/* Weak Domain Alert */}
      {weakDomains.length > 0 && (
        <section className="bg-amber-50 border border-amber-200 rounded-xl p-5">
          <h3 className="text-sm font-semibold text-amber-800 mb-2">Priority Focus Areas</h3>
          <p className="text-xs text-amber-700 mb-3">
            Below 60% on challenge-level items. A focused practice session here will close the gap before your next challenge exam.
          </p>
          <div className="space-y-1">
            {weakDomains.map((d) => (
              <div key={d.domain} className="flex justify-between items-center text-xs">
                <span className="text-amber-800 font-medium">{d.domain}</span>
                <span className="text-amber-600">{d.percent}% ({d.correct}/{d.attempted})</span>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Actions */}
      <div className="flex flex-col sm:flex-row gap-3 pt-2">
        <button
          onClick={onRetake}
          className="flex-1 bg-amber-600 hover:bg-amber-700 text-white font-semibold text-sm py-3 rounded-xl transition-colors"
        >
          Retake This Exam
        </button>
        {weakDomains.length > 0 && (
          <button
            onClick={onStudyWeakDomains}
            className="flex-1 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-sm py-3 rounded-xl transition-colors"
          >
            Study Weak Domains
          </button>
        )}
        <button
          onClick={onReturnToDashboard}
          className="flex-1 bg-white border border-gray-300 hover:bg-gray-50 text-gray-700 font-semibold text-sm py-3 rounded-xl transition-colors"
        >
          Return to Dashboard
        </button>
      </div>
    </div>
  );
}
