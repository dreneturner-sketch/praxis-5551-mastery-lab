// src/components/ExamScoreCard.tsx
// Praxis 5551 Mastery Lab — Simulated Exam Results Screen
// A VirtualVillageMom Learning Systems product

"use client";

import React, { useMemo } from "react";
import { SessionProgress, MasteryProfile, ContentDomain, Question } from "@/types/quiz";
import { getStateCutScore } from "@/data/stateCutScores";

// ---------------------------------------------------------------------------
// ETS Praxis 5551 blueprint — questions per 120-item exam (official)
//   I.   Health Education as a Discipline                       20  (16%)
//   II.  Health Promotion and Prevention of Injury and Disease  36  (30%)
//   III. Healthy Relationships and Mental/Emotional Health      36  (30%)
//   IV.  Community Health and Advocacy                          14  (12%)
//   V.   Health Education Pedagogy                             14  (12%)
// ---------------------------------------------------------------------------
const ETS_BLUEPRINT = {
  "Health Education as a Discipline": 20,
  "Health Promotion and Disease Prevention": 36,
  "Healthy Relationships and Mental and Emotional Health": 36,
  "Community Health and Advocacy": 14,
  "Health Education Pedagogy": 14,
};

// ---------------------------------------------------------------------------
// Scaled score estimation
// ETS reports Praxis 5551 scaled scores from 100 to 200. We map raw %
// linearly (0% -> 100, 100% -> 200) as a practice-only approximation; the
// real exam uses equated scaling, so treat this as an estimate.
// Passing is determined by the learner's STATE cut (qualifying) score, not
// a single national number — e.g. Indiana = 155, Connecticut = 164.
// ---------------------------------------------------------------------------
function estimateScaledScore(rawPercent: number): number {
  const clamped = Math.max(0, Math.min(100, rawPercent));
  return Math.round(100 + clamped);
}

// ---------------------------------------------------------------------------
// Domain color palette
// ---------------------------------------------------------------------------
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

// ---------------------------------------------------------------------------

interface DomainResult {
  domain: ContentDomain;
  correct: number;
  attempted: number;
  expected: number;
  percent: number;
}

interface ExamScoreCardProps {
  session: SessionProgress;
  masteryProfile: MasteryProfile;
  allQuestions: Question[];
  onRetake: () => void;
  onStudyWeakDomains: () => void;
  onReturnToDashboard: () => void;
}

export default function ExamScoreCard({
  session,
  masteryProfile,
  allQuestions,
  onRetake,
  onStudyWeakDomains,
  onReturnToDashboard,
}: ExamScoreCardProps) {
  // Build lookup
  const questionMap = useMemo(
    () => new Map<string, Question>(allQuestions.map((q) => [q.id, q])),
    [allQuestions]
  );

  // Raw score
  const rawCorrect = session.score;
  const rawTotal = session.totalQuestions;
  const rawPercent = rawTotal > 0 ? Math.round((rawCorrect / rawTotal) * 100) : 0;
  const scaledScore = estimateScaledScore(rawPercent);
  // Pass/fail is judged against the learner's state cut (qualifying) score.
  const stateCutScore = getStateCutScore(masteryProfile.state);
  const passed = scaledScore >= stateCutScore;

  // Time taken
  const timeTakenSeconds =
    session.completedAt && session.startedAt
      ? Math.round((session.completedAt - session.startedAt) / 1000)
      : null;
  const formatTime = (seconds: number): string => {
    const h = Math.floor(seconds / 3600);
    const m = Math.floor((seconds % 3600) / 60);
    const s = seconds % 60;
    if (h > 0) return `${h}h ${m}m ${s}s`;
    if (m > 0) return `${m}m ${s}s`;
    return `${s}s`;
  };

  // Domain breakdown
  const domainResults: DomainResult[] = useMemo(() => {
    const domains = Object.keys(ETS_BLUEPRINT) as ContentDomain[];
    return domains.map((domain) => {
      const domainAttempts = session.attempts.filter((a) => {
        const q = questionMap.get(a.questionId);
        return q?.domain === domain;
      });
      const correct = domainAttempts.filter((a) => a.isCorrect).length;
      const attempted = domainAttempts.length;
      const percent = attempted > 0 ? Math.round((correct / attempted) * 100) : 0;
      return {
        domain,
        correct,
        attempted,
        expected: ETS_BLUEPRINT[domain],
        percent,
      };
    });
  }, [session.attempts, questionMap]);

  const weakDomains = domainResults
    .filter((d) => d.attempted > 0 && d.percent < 60)
    .sort((a, b) => a.percent - b.percent);

  return (
    <div className="max-w-3xl mx-auto px-4 py-8 space-y-8">

      {/* ---- Header -------------------------------------------- */}
      <div className="text-center space-y-1">
        <div className="inline-block bg-indigo-600 text-white text-xs font-semibold tracking-widest uppercase px-3 py-1 rounded-full mb-2">
          VirtualVillageMom Learning Systems
        </div>
        <h1 className="text-2xl font-bold text-gray-900">Exam Results</h1>
        {session.examName && (
          <p className="text-sm text-gray-500">{session.examName}</p>
        )}
      </div>

      {/* ---- Score Hero ---------------------------------------- */}
      <div
        className={`rounded-2xl p-8 text-center shadow-md ${
          passed
            ? "bg-gradient-to-br from-emerald-50 to-emerald-100 border border-emerald-200"
            : "bg-gradient-to-br from-rose-50 to-rose-100 border border-rose-200"
        }`}
      >
        <div className="flex justify-center items-end gap-2 mb-1">
          <span className={`text-7xl font-extrabold ${passed ? "text-emerald-600" : "text-rose-600"}`}>
            {scaledScore}
          </span>
          <span className="text-xl text-gray-400 font-medium mb-3">/ 200</span>
        </div>
        <p className="text-sm text-gray-600 mb-1">Estimated Scaled Score</p>
        <p className="text-xs text-gray-400 mb-4">
          {masteryProfile.state
            ? `${masteryProfile.state} passing score: ${stateCutScore}`
            : `Passing score: ${stateCutScore}`} (scaled, Praxis 5551)
        </p>

        <div
          className={`inline-flex items-center gap-2 px-4 py-2 rounded-full font-bold text-sm ${
            passed
              ? "bg-emerald-600 text-white"
              : "bg-rose-600 text-white"
          }`}
        >
          {passed ? (
            <>
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
              </svg>
              Projected Pass
            </>
          ) : (
            <>
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
              Projected Not Pass
            </>
          )}
        </div>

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

        <p className="mt-4 text-xs text-gray-400">
          ETS passing score: 163/200. Scaled score is an approximation for practice purposes only.
        </p>
      </div>

      {/* ---- Domain Breakdown ---------------------------------- */}
      <section>
        <h2 className="text-lg font-semibold text-gray-800 mb-1">Domain Breakdown</h2>
        <p className="text-xs text-gray-500 mb-4">
          Compared against the ETS Praxis 5551 blueprint weights for a 120-item exam.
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
              <div className="w-full bg-gray-100 rounded-full h-2.5">
                <div
                  className={`h-2.5 rounded-full transition-all ${DOMAIN_BAR[d.domain]}`}
                  style={{ width: `${d.percent}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ---- Weak Domain Alert --------------------------------- */}
      {weakDomains.length > 0 && (
        <section className="bg-amber-50 border border-amber-200 rounded-xl p-5">
          <h3 className="text-sm font-semibold text-amber-800 mb-2">Domains Needing Attention</h3>
          <p className="text-xs text-amber-700 mb-3">
            These areas fell below 60% on this exam. Targeted practice here will move your scaled score.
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

      {/* ---- Actions ------------------------------------------- */}
      <div className="flex flex-col sm:flex-row gap-3 pt-2">
        <button
          onClick={onRetake}
          className="flex-1 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-sm py-3 rounded-xl transition-colors"
        >
          Retake This Exam
        </button>
        {weakDomains.length > 0 && (
          <button
            onClick={onStudyWeakDomains}
            className="flex-1 bg-amber-500 hover:bg-amber-600 text-white font-semibold text-sm py-3 rounded-xl transition-colors"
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
