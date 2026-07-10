// src/components/MasteryDashboard.tsx
// Praxis 5551 Mastery Lab — Intelligent Learning Dashboard
// A VirtualVillageMom Learning Systems product

"use client";

import React from "react";
import { MasteryProfile, ContentDomain } from "@/types/quiz";
import { IntelligentLearningState, StudyRecommendation } from "@/hooks/useIntelligentLearning";

interface MasteryDashboardProps {
  profile: MasteryProfile;
  learning: IntelligentLearningState;
  onStartAdaptive: () => void;
  onStartSpacedRep: () => void;
  onStartPractice: (count: number) => void;
}

const DOMAIN_COLORS = {
  "Health Behavior Theory": "bg-violet-500",
  "Health Education Planning": "bg-blue-500",
  "Assessment and Evaluation": "bg-cyan-500",
  "Advocacy and Communication": "bg-emerald-500",
  "Administration and Management": "bg-amber-500",
  "Community and Public Health": "bg-orange-500",
  "Professionalism and Ethics": "bg-rose-500",
  "Health Promotion and Disease Prevention": "bg-teal-500",
  "Healthy Relationships and Mental and Emotional Health": "bg-pink-500",
};

const DOMAIN_BADGE = {
  "Health Behavior Theory": "bg-violet-100 text-violet-800 border-violet-200",
  "Health Education Planning": "bg-blue-100 text-blue-800 border-blue-200",
  "Assessment and Evaluation": "bg-cyan-100 text-cyan-800 border-cyan-200",
  "Advocacy and Communication": "bg-emerald-100 text-emerald-800 border-emerald-200",
  "Administration and Management": "bg-amber-100 text-amber-800 border-amber-200",
  "Community and Public Health": "bg-orange-100 text-orange-800 border-orange-200",
  "Professionalism and Ethics": "bg-rose-100 text-rose-800 border-rose-200",
  "Health Promotion and Disease Prevention": "bg-teal-100 text-teal-800 border-teal-200",
  "Healthy Relationships and Mental and Emotional Health": "bg-pink-100 text-pink-800 border-pink-200",
};

function TrendBadge({ trend }: { trend: IntelligentLearningState["overallTrend"] }) {
  if (trend === "insufficient_data") return null;
  const configs = {
    improving: { label: "Improving", color: "bg-emerald-100 text-emerald-700", icon: "up" },
    declining: { label: "Needs Attention", color: "bg-rose-100 text-rose-700", icon: "down" },
    stable: { label: "Stable", color: "bg-gray-100 text-gray-600", icon: "flat" },
  };
  const cfg = configs[trend];
  return (
    <span className={`inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-1 rounded-full ${cfg.color}`}>
      {cfg.icon === "up" && (
        <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M5 15l7-7 7 7" />
        </svg>
      )}
      {cfg.icon === "down" && (
        <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
        </svg>
      )}
      {cfg.label}
    </span>
  );
}

function RecCard({
  rec,
  onStartAdaptive,
  onStartSpacedRep,
  onStartPractice,
}: {
  rec: StudyRecommendation;
  onStartAdaptive: () => void;
  onStartSpacedRep: () => void;
  onStartPractice: (count: number) => void;
}) {
  const priorityColors = {
    high: "border-l-rose-400 bg-rose-50",
    medium: "border-l-amber-400 bg-amber-50",
    low: "border-l-emerald-400 bg-emerald-50",
  };
  const buttonColors = {
    high: "bg-rose-600 hover:bg-rose-700",
    medium: "bg-amber-600 hover:bg-amber-700",
    low: "bg-emerald-600 hover:bg-emerald-700",
  };

  const handleAction = () => {
    if (rec.type === "spaced_rep") return onStartSpacedRep();
    if (rec.type === "review_domain" || rec.type === "maintain" || rec.type === "full_exam") return onStartAdaptive();
    if (rec.type === "challenge") return onStartAdaptive();
    onStartPractice(rec.questionCount ?? 15);
  };

  return (
    <div className={`border-l-4 rounded-r-xl p-4 ${priorityColors[rec.priority]}`}>
      {rec.domain && (
        <span className={`text-xs font-medium px-2 py-0.5 rounded-full border ${DOMAIN_BADGE[rec.domain]} mb-2 inline-block`}>
          {rec.domain}
        </span>
      )}
      <p className="text-sm text-gray-700 mb-3 leading-relaxed">{rec.message}</p>
      <button
        onClick={handleAction}
        className={`text-xs font-semibold text-white px-4 py-1.5 rounded-lg transition-colors ${buttonColors[rec.priority]}`}
      >
        {rec.actionLabel}
      </button>
    </div>
  );
}

export default function MasteryDashboard({
  profile,
  learning,
  onStartAdaptive,
  onStartSpacedRep,
  onStartPractice,
}: MasteryDashboardProps) {
  const hasData = profile.totalAttempted > 0;

  if (!hasData) {
    return (
      <div className="text-center py-12 text-gray-400 text-sm">
        Complete a session to unlock your Intelligent Learning Dashboard.
      </div>
    );
  }

  return (
    <div className="space-y-8">

      {/* ---- Header + Trend ------------------------------------------ */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-lg font-semibold text-gray-800">Intelligent Learning</h2>
          <p className="text-xs text-gray-500 mt-0.5">Personalized study path based on your performance</p>
        </div>
        <TrendBadge trend={learning.overallTrend} />
      </div>

      {/* ---- Mastery Status ------------------------------------------ */}
      <section>
        <h3 className="text-sm font-semibold text-gray-700 mb-3">Domain Mastery Status</h3>
        <div className="space-y-3">
          {profile.domainPerformance.map((d) => {
            const isMastered = learning.masteredDomains.includes(d.domain);
            const isNearMastery = learning.nearMasteryDomains.includes(d.domain);
            const isWeak = learning.weakDomains.includes(d.domain);
            const pct = d.percentage;
            const statusLabel = isMastered
              ? "Mastered"
              : isNearMastery
              ? "Near Mastery"
              : isWeak
              ? "Needs Work"
              : d.attempted > 0
              ? "In Progress"
              : "Not Started";
            const statusColor = isMastered
              ? "text-emerald-600"
              : isNearMastery
              ? "text-amber-600"
              : isWeak
              ? "text-rose-600"
              : "text-gray-400";

            return (
              <div key={d.domain} className="space-y-1">
                <div className="flex justify-between items-center text-xs">
                  <div className="flex items-center gap-2">
                    <span className={`font-medium ${DOMAIN_BADGE[d.domain]} px-2 py-0.5 rounded-full border text-xs`}>
                      {d.domain}
                    </span>
                    {isMastered && (
                      <svg className="w-3.5 h-3.5 text-emerald-500" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414L9 14.414l-4.707-4.707a1 1 0 011.414-1.414L9 11.586l6.293-6.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                    )}
                  </div>
                  <div className="flex items-center gap-3">
                    <span className={`font-semibold ${statusColor}`}>{statusLabel}</span>
                    <span className="text-gray-600 font-semibold">
                      {d.attempted > 0 ? `${pct}% (${d.correct}/${d.attempted})` : "--"}
                    </span>
                  </div>
                </div>
                <div className="w-full bg-gray-100 rounded-full h-2 relative">
                  {/* Mastery threshold line at 80% */}
                  <div className="absolute top-0 bottom-0 w-px bg-emerald-400 z-10" style={{ left: "80%" }} />
                  <div
                    className={`h-2 rounded-full transition-all ${DOMAIN_COLORS[d.domain]}`}
                    style={{ width: `${pct}%` }}
                  />
                </div>
                {d.attempted > 0 && d.attempted < 20 && (
                  <p className="text-xs text-gray-400">
                    {20 - d.attempted} more {20 - d.attempted === 1 ? "question" : "questions"} needed to qualify for mastery
                  </p>
                )}
              </div>
            );
          })}
          <p className="text-xs text-gray-400 pt-1 flex items-center gap-1">
            <span className="inline-block w-px h-3 bg-emerald-400"></span>
            Mastery threshold (80% across 20+ questions)
          </p>
        </div>
      </section>

      {/* ---- Spaced Repetition Queue --------------------------------- */}
      {learning.dueForReview.length > 0 && (
        <section className="bg-indigo-50 border border-indigo-200 rounded-xl p-5">
          <div className="flex justify-between items-start mb-3">
            <div>
              <h3 className="text-sm font-semibold text-indigo-800">Spaced Repetition Review</h3>
              <p className="text-xs text-indigo-600 mt-0.5">
                {learning.dueForReview.length} previously missed {learning.dueForReview.length === 1 ? "question" : "questions"} due for review
              </p>
            </div>
            <button
              onClick={onStartSpacedRep}
              className="bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold px-4 py-2 rounded-lg transition-colors shrink-0"
            >
              Review Now
            </button>
          </div>
          <div className="space-y-1">
            {Object.entries(
              learning.dueForReview.reduce<Record<string, number>>((acc, e) => {
                acc[e.domain] = (acc[e.domain] ?? 0) + 1;
                return acc;
              }, {})
            ).map(([domain, count]) => (
              <div key={domain} className="flex justify-between text-xs text-indigo-700">
                <span>{domain}</span>
                <span>{count} {count === 1 ? "question" : "questions"}</span>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* ---- Adaptive Session ---------------------------------------- */}
      <section className="bg-white border border-gray-200 rounded-xl p-5 shadow-sm">
        <div className="flex justify-between items-center mb-2">
          <div>
            <h3 className="text-sm font-semibold text-gray-800">Adaptive Practice Session</h3>
            <p className="text-xs text-gray-500 mt-0.5">
              25 questions weighted toward your weakest areas. Spaced-rep items go first.
            </p>
          </div>
          <button
            onClick={onStartAdaptive}
            className="bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold px-4 py-2 rounded-lg transition-colors shrink-0"
          >
            Start
          </button>
        </div>
        {learning.weakDomains.length > 0 && (
          <div className="flex flex-wrap gap-1.5 mt-3">
            <span className="text-xs text-gray-400">Prioritizing:</span>
            {learning.weakDomains.slice(0, 3).map((d) => (
              <span
                key={d}
                className={`text-xs px-2 py-0.5 rounded-full border font-medium ${DOMAIN_BADGE[d]}`}
              >
                {d}
              </span>
            ))}
          </div>
        )}
      </section>

      {/* ---- Performance Trends -------------------------------------- */}
      {learning.domainTrends.length > 0 && (
        <section>
          <h3 className="text-sm font-semibold text-gray-700 mb-3">Recent Trend (Last 5 Sessions)</h3>
          <div className="space-y-3">
            {(Object.keys(DOMAIN_COLORS) as ContentDomain[]).map((domain) => {
              const domainTrends = learning.domainTrends
                .filter((t) => t.domain === domain)
                .slice(-5);
              if (domainTrends.length < 2) return null;
              const first = domainTrends[0].percentage;
              const last = domainTrends[domainTrends.length - 1].percentage;
              const delta = last - first;
              return (
                <div key={domain} className="flex items-center gap-3">
                  <span className={`text-xs px-2 py-0.5 rounded-full border font-medium shrink-0 ${DOMAIN_BADGE[domain]}`}>
                    {domain}
                  </span>
                  <div className="flex items-center gap-1 flex-1">
                    {domainTrends.map((t, i) => (
                      <div
                        key={i}
                        className={`h-6 rounded flex-1 ${DOMAIN_COLORS[domain]} opacity-${Math.round((t.percentage / 100) * 9) * 10 || 10}`}
                        style={{ opacity: t.percentage / 100 }}
                        title={`${t.percentage}%`}
                      />
                    ))}
                  </div>
                  <span className={`text-xs font-semibold shrink-0 ${delta > 0 ? "text-emerald-600" : delta < 0 ? "text-rose-600" : "text-gray-400"}`}>
                    {delta > 0 ? "+" : ""}{delta}%
                  </span>
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* ---- Recommendations ----------------------------------------- */}
      {learning.recommendations.length > 0 && (
        <section>
          <h3 className="text-sm font-semibold text-gray-700 mb-3">Study Recommendations</h3>
          <div className="space-y-3">
            {learning.recommendations.map((rec, i) => (
              <RecCard
                key={i}
                rec={rec}
                onStartAdaptive={onStartAdaptive}
                onStartSpacedRep={onStartSpacedRep}
                onStartPractice={onStartPractice}
              />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
