// src/components/DashboardPanel.tsx
// Praxis 5551 Mastery Lab — Home Screen
// A VirtualVillageMom Learning Systems product

"use client";

import React, { useState, useEffect } from "react";
import { MasteryProfile, ContentDomain } from "@/types/quiz";
import { exams } from "@/data/exams";
import { challengeExams } from "@/data/challengeExams";
import { confidenceBuilderExams } from "@/data/confidenceBuilderExams";
import { TOTAL_QUESTIONS } from "@/data/questions";
import { IntelligentLearningState } from "@/hooks/useIntelligentLearning";
import MasteryDashboard from "@/components/MasteryDashboard";
import ReadinessDashboard from "@/components/ReadinessDashboard";
import PraxisPassport from "@/components/PraxisPassport";
import MasteryCertificate from "@/components/MasteryCertificate";
import { ReadinessSnapshot } from "@/types/quiz";
import { Badge, Streak } from "@/types/quiz";

interface DashboardPanelProps {
  masteryProfile: MasteryProfile;
  learning: IntelligentLearningState;
  readiness: ReadinessSnapshot;
  badges: Badge[];
  streaks: Streak[];
  onStart: (count: number) => void;
  onStartExam: (examId: string) => void;
  onStartChallengeExam: (examId: string) => void;
  onStartConfidenceExam: (examId: string) => void;
  onStartAdaptive: () => void;
  onStartSpacedRep: () => void;
  onStartCompetency: (domain: ContentDomain, count: number) => void;
  onClearProgress: () => void;
  onUpdateLearnerName: (name: string) => void;
}

const DOMAIN_COLORS: Record<string, string> = {
  "Health Education as a Discipline": "bg-violet-500",
  "Health Promotion and Disease Prevention": "bg-teal-500",
  "Healthy Relationships and Mental and Emotional Health": "bg-pink-500",
  "Community Health and Advocacy": "bg-emerald-500",
  "Health Education Pedagogy": "bg-blue-500",
};

const DOMAIN_LIGHT: Record<string, string> = {
  "Health Education as a Discipline": "bg-violet-100 text-violet-800",
  "Health Promotion and Disease Prevention": "bg-teal-100 text-teal-800",
  "Healthy Relationships and Mental and Emotional Health": "bg-pink-100 text-pink-800",
  "Community Health and Advocacy": "bg-emerald-100 text-emerald-800",
  "Health Education Pedagogy": "bg-blue-100 text-blue-800",
};

const SESSION_SIZES = [5, 10, 15, 25, 50];

const ALL_DOMAINS: ContentDomain[] = [
  "Health Education as a Discipline",
  "Health Promotion and Disease Prevention",
  "Healthy Relationships and Mental and Emotional Health",
  "Community Health and Advocacy",
  "Health Education Pedagogy",
];

const DOMAIN_QUESTION_COUNTS: Record<ContentDomain, number> = {
  "Health Education as a Discipline": 286,
  "Health Promotion and Disease Prevention": 300,
  "Healthy Relationships and Mental and Emotional Health": 300,
  "Community Health and Advocacy": 286,
  "Health Education Pedagogy": 429,
};

const DOMAIN_DESCRIPTIONS: Record<ContentDomain, string> = {
  "Health Education as a Discipline": "Health Belief Model, Social Cognitive Theory, Transtheoretical Model, Theory of Planned Behavior, Social Ecological Model, behavior change constructs, CHES competencies, Code of Ethics, professional boundaries, reporting obligations, and professional development.",
  "Health Promotion and Disease Prevention": "Nutrition, physical fitness and the FITT principle, communicable and chronic disease prevention, substance use and abuse effects, first aid/CPR/AED, stress management, anatomy and body systems, and personal hygiene.",
  "Healthy Relationships and Mental and Emotional Health": "Interpersonal communication, refusal skills, conflict resolution, human sexuality, abuse and violence prevention, mental and emotional health, and psychosocial development.",
  "Community Health and Advocacy": "Health literacy, communication strategies, media advocacy, coalition building, tailoring messages to diverse audiences, epidemiology, community assessment, population-level interventions, health disparities, and public health systems.",
  "Health Education Pedagogy": "Needs assessment, program planning models (PRECEDE-PROCEED, MAP-IT), goal and objective writing, logic models, program design, process vs. outcome evaluation, formative and summative methods, evaluation designs, data collection instruments, program administration, budget management, staff supervision, grant writing, and resource allocation.",
};

const COMPETENCY_SIZES = [10, 20, 30, 50, "All"] as const;
type CompetencySize = typeof COMPETENCY_SIZES[number];

interface CompetencyTabProps {
  masteryProfile: MasteryProfile;
  onStartCompetency: (domain: ContentDomain, count: number) => void;
}

function CompetencyTab({ masteryProfile, onStartCompetency }: CompetencyTabProps) {
  const [selectedDomain, setSelectedDomain] = useState<ContentDomain | null>(null);
  const [selectedSize, setSelectedSize] = useState<CompetencySize>(20);

  function getDomainStats(domain: ContentDomain) {
    const dp = masteryProfile.domainPerformance.find((d) => d.domain === domain);
    return dp ?? { attempted: 0, correct: 0, percentage: 0 };
  }

  function getMasteryColor(pct: number, attempted: number): string {
    if (attempted === 0) return "text-gray-400";
    if (pct >= 80) return "text-emerald-600";
    if (pct >= 65) return "text-blue-600";
    if (pct >= 50) return "text-amber-600";
    return "text-rose-500";
  }

  function getBarColor(pct: number): string {
    if (pct >= 80) return "bg-emerald-500";
    if (pct >= 65) return "bg-blue-500";
    if (pct >= 50) return "bg-amber-400";
    return "bg-rose-400";
  }

  function getMasteryLabel(pct: number, attempted: number): string {
    if (attempted === 0) return "Not started";
    if (pct >= 80) return "Mastered";
    if (pct >= 65) return "Strong";
    if (pct >= 50) return "Developing";
    return "Focus area";
  }

  function handleStart() {
    if (!selectedDomain) return;
    const total = DOMAIN_QUESTION_COUNTS[selectedDomain];
    const count = selectedSize === "All" ? total : Math.min(selectedSize as number, total);
    onStartCompetency(selectedDomain, count);
  }

  return (
    <div className="space-y-5">
      <div>
        <h2 className="text-base font-semibold text-gray-800 mb-1">Competency Practice</h2>
        <p className="text-sm text-gray-500">
          Focus your practice on a single competency. All 143 questions per domain are available. Questions are shuffled each session.
        </p>
      </div>

      {/* Domain selector grid */}
      <div className="grid gap-3">
        {ALL_DOMAINS.map((domain) => {
          const stats = getDomainStats(domain);
          const isSelected = selectedDomain === domain;
          return (
            <button
              key={domain}
              onClick={() => setSelectedDomain(domain)}
              className={`w-full text-left rounded-xl border-2 p-4 transition-colors ${
                isSelected
                  ? `${DOMAIN_COLORS[domain].replace("bg-", "border-").split(" ")[0]} bg-white shadow-sm`
                  : "border-gray-200 bg-white hover:border-gray-300"
              }`}
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${DOMAIN_LIGHT[domain]}`}>
                      {domain}
                    </span>
                    {isSelected && (
                      <span className="text-xs font-semibold text-indigo-600">Selected</span>
                    )}
                  </div>
                  <p className="text-xs text-gray-500 leading-relaxed">
                    {DOMAIN_DESCRIPTIONS[domain]}
                  </p>
                </div>
                <div className="text-right shrink-0">
                  <p className={`text-lg font-bold tabular-nums ${getMasteryColor(stats.percentage, stats.attempted)}`}>
                    {stats.attempted > 0 ? `${stats.percentage}%` : "--"}
                  </p>
                  <p className="text-xs text-gray-400">{getMasteryLabel(stats.percentage, stats.attempted)}</p>
                </div>
              </div>
              {stats.attempted > 0 && (
                <div className="mt-3 h-1.5 w-full rounded-full bg-gray-100">
                  <div
                    className={`h-full rounded-full transition-all ${getBarColor(stats.percentage)}`}
                    style={{ width: `${stats.percentage}%` }}
                  />
                </div>
              )}
            </button>
          );
        })}
      </div>

      {/* Session size + launch — shown after domain selection */}
      {selectedDomain && (
        <div className="bg-indigo-50 border border-indigo-200 rounded-xl p-5 space-y-4">
          <div>
            <p className="text-sm font-bold text-indigo-800 mb-0.5">
              {selectedDomain}
            </p>
            <p className="text-xs text-indigo-600">
              {DOMAIN_QUESTION_COUNTS[selectedDomain]} questions available. Choose how many to practice.
            </p>
          </div>

          {/* Size selector */}
          <div className="flex flex-wrap gap-2">
            {COMPETENCY_SIZES.map((size) => (
              <button
                key={size}
                onClick={() => setSelectedSize(size)}
                className={`px-4 py-2 rounded-lg text-sm font-semibold border transition-colors ${
                  selectedSize === size
                    ? "bg-indigo-600 text-white border-indigo-600"
                    : "bg-white text-gray-700 border-gray-200 hover:border-indigo-300"
                }`}
              >
                {size === "All" ? `All ${DOMAIN_QUESTION_COUNTS[selectedDomain]}` : `${size} Questions`}
              </button>
            ))}
          </div>

          <button
            onClick={handleStart}
            className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-xl py-3 px-6 transition-colors shadow-sm"
          >
            Begin {selectedSize === "All" ? "Full" : selectedSize + "-Question"} {selectedDomain} Session
          </button>
        </div>
      )}
    </div>
  );
}

// ---------------------------------------------------------------------------
// Milestone prompt
// ---------------------------------------------------------------------------

const MILESTONE_THRESHOLDS = [100, 250, 500, 750, 1601] as const;
type MilestoneThreshold = typeof MILESTONE_THRESHOLDS[number];
const MILESTONE_KEY = "praxis5551_milestone_seen";

const MILESTONE_MESSAGES: Record<MilestoneThreshold, { headline: string; body: string; cta: string }> = {
  100: {
    headline: "100 Questions Answered",
    body: "You have completed your first major milestone. Review your domain performance to see where your preparation is strongest.",
    cta: "Review My Progress",
  },
  250: {
    headline: "250 Questions Answered",
    body: "A quarter of the full bank is behind you. Your readiness score is now meaningful. Check your weakest domains and consider a Competency session.",
    cta: "Review My Progress",
  },
  500: {
    headline: "500 Questions Answered",
    body: "Halfway through. This is the point where consistent effort begins to show in your readiness score. Review your domain trends and consider your first simulated exam.",
    cta: "View Readiness Dashboard",
  },
  750: {
    headline: "750 Questions Answered",
    body: "Three-quarters of the full bank completed. If you have not yet taken a simulated exam, now is the time. Your pass probability is based on real performance data.",
    cta: "View Readiness Dashboard",
  },
  1601: {
    headline: "Full Bank Completed",
    body: "You have answered every question in the Mastery Lab. Review your weakest domains and focus your remaining time on targeted Competency sessions before your exam.",
    cta: "Review My Progress",
  },
};

function getActiveMilestone(totalAttempted: number): MilestoneThreshold | null {
  // Return the highest threshold the learner has crossed
  const crossed = MILESTONE_THRESHOLDS.filter((t) => totalAttempted >= t);
  if (crossed.length === 0) return null;
  return crossed[crossed.length - 1];
}

function useMilestonePrompt(totalAttempted: number): {
  milestone: MilestoneThreshold | null;
  dismissed: boolean;
  dismiss: () => void;
} {
  const milestone = getActiveMilestone(totalAttempted);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    // If already seen this milestone, start dismissed
    try {
      const raw = localStorage.getItem(MILESTONE_KEY);
      const seen: number[] = raw ? JSON.parse(raw) : [];
      if (milestone && seen.includes(milestone)) {
        setDismissed(true);
      } else {
        setDismissed(false);
      }
    } catch {
      setDismissed(false);
    }
  }, [milestone]);

  const dismiss = () => {
    setDismissed(true);
    if (milestone) {
      try {
        const raw = localStorage.getItem(MILESTONE_KEY);
        const seen: number[] = raw ? JSON.parse(raw) : [];
        if (!seen.includes(milestone)) {
          seen.push(milestone);
          localStorage.setItem(MILESTONE_KEY, JSON.stringify(seen));
        }
      } catch {
        // Silently continue
      }
    }
  };

  return { milestone, dismissed, dismiss };
}

// ---------------------------------------------------------------------------
// Return visit helpers
// ---------------------------------------------------------------------------

function formatTimeAway(ms: number): string {
  const hours = Math.floor(ms / (1000 * 60 * 60));
  const days = Math.floor(hours / 24);
  if (days >= 2) return `${days} days`;
  if (days === 1) return "1 day";
  if (hours >= 2) return `${hours} hours`;
  return "a little while";
}

type Tab = "home" | "competency" | "confidence" | "simulated" | "challenge" | "mastery";
type ProgressSubTab = "readiness" | "intelligent" | "passport" | "certificates";

export default function DashboardPanel({
  masteryProfile,
  learning,
  readiness,
  badges,
  streaks,
  onStart,
  onStartExam,
  onStartChallengeExam,
  onStartConfidenceExam,
  onStartAdaptive,
  onStartSpacedRep,
  onStartCompetency,
  onClearProgress,
  onUpdateLearnerName,
}: DashboardPanelProps) {
  const [activeTab, setActiveTab] = useState<Tab>("home");
  const [progressSubTab, setProgressSubTab] = useState<ProgressSubTab>("readiness");
  const hasActivity = masteryProfile.totalAttempted > 0;

  // Milestone review prompt
  const { milestone, dismissed: milestoneDismissed, dismiss: dismissMilestone } =
    useMilestonePrompt(masteryProfile.totalAttempted);
  const showMilestonePrompt = hasActivity && milestone !== null && !milestoneDismissed;

  // Return visit flow
  const [returnVisitDismissed, setReturnVisitDismissed] = useState(false);
  const returnVisit = (() => {
    if (!hasActivity || !masteryProfile.lastStudied) return null;
    const awayMs = Date.now() - masteryProfile.lastStudied;
    const minAwayMs = 4 * 60 * 60 * 1000; // 4 hours
    if (awayMs < minAwayMs) return null;
    const lastSession = masteryProfile.sessions[masteryProfile.sessions.length - 1];
    const lastPct = lastSession && lastSession.totalQuestions > 0
      ? Math.round((lastSession.score / lastSession.totalQuestions) * 100)
      : null;
    const dueCount = learning.dueForReview.length;
    const timeAway = formatTimeAway(awayMs);
    // Pick the best suggested action
    let action: "spaced" | "adaptive" | "practice" = "practice";
    if (dueCount > 0) action = "spaced";
    else if (masteryProfile.weakDomains.length > 0) action = "adaptive";
    return { timeAway, lastPct, dueCount, action };
  })();
  const showReturnVisit = returnVisit !== null && !returnVisitDismissed && !showMilestonePrompt;

  const recentSessionPct = (() => {
    const last = masteryProfile.sessions[masteryProfile.sessions.length - 1];
    if (!last || last.totalQuestions === 0) return null;
    return Math.round((last.score / last.totalQuestions) * 100);
  })();

  // Recommend Confidence Builder if recent session < 65%
  const recommendConfidence = recentSessionPct !== null && recentSessionPct < 65;

  // ---- Exam date countdown ------------------------------------
  const examCountdown = (() => {
    const examDate = masteryProfile.examDate;
    if (!examDate) return null;
    const examMs = new Date(examDate + "T12:00:00").getTime();
    const now = Date.now();
    const days = Math.ceil((examMs - now) / (1000 * 60 * 60 * 24));
    if (days <= 0) return null;
    const remaining = Math.max(0, 1601 - masteryProfile.totalAttempted);
    const dailyTarget = Math.max(10, Math.ceil(remaining / days));
    return { days, dailyTarget, examDate };
  })();

  const tabs: { key: Tab; label: string; badge?: number }[] = [
    { key: "home", label: "Practice" },
    { key: "competency", label: "Competency" },
    { key: "confidence", label: "Confidence Builder" },
    { key: "simulated", label: "Simulated Exams" },
    { key: "challenge", label: "Challenge Exams" },
    { key: "mastery", label: "My Progress", badge: learning.dueForReview.length || undefined },
  ];

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 space-y-6">

      {/* Header */}
      <div className="text-center space-y-2">
        <div className="flex justify-center mb-3">
          <img
            src="/mastery-labs-logo.jpg"
            alt="Mastery Labs by VirtualVillageMom Learning Systems"
            className="h-14 w-auto object-contain"
          />
        </div>
        <h1 className="text-3xl font-bold text-gray-900">Praxis 5551 Mastery Lab</h1>
        <p className="text-gray-500 text-sm max-w-lg mx-auto">
          Health Education (5551) exam preparation at commercial-quality ETS standards.
        </p>
        {masteryProfile.learnerName && (
          <p className="text-indigo-600 font-semibold text-sm">
            Welcome back, {masteryProfile.learnerName}.
          </p>
        )}
      </div>

      {/* Readiness hero strip (shown when data exists) */}
      {hasActivity && (
        <div className="bg-gradient-to-r from-indigo-600 to-violet-700 rounded-2xl px-6 py-4 text-white shadow-md space-y-3">
          <div className="flex flex-col sm:flex-row sm:items-center gap-4">
            <div className="flex-1">
              <p className="text-xs font-semibold text-indigo-200 uppercase tracking-widest mb-0.5">
                Praxis Readiness
              </p>
              <p className="text-3xl font-extrabold">{readiness.overallReadiness}%</p>
              <p className="text-indigo-200 text-sm">{readiness.readinessLabel}</p>
            </div>
            <div className="flex gap-4 text-center">
              <div>
                <p className="text-xl font-bold">{masteryProfile.totalAttempted}</p>
                <p className="text-xs text-indigo-200">Questions</p>
              </div>
              <div>
                <p className="text-xl font-bold">{masteryProfile.masteredDomains?.length ?? 0}</p>
                <p className="text-xs text-indigo-200">Mastered</p>
              </div>
              <div>
                <p className="text-xl font-bold">{readiness.masteryLevel}</p>
                <p className="text-xs text-indigo-200">Level</p>
              </div>
            </div>
          </div>

          {/* Exam date countdown row — inside hero strip */}
          {examCountdown && (
            <div className="border-t border-white/20 pt-3 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
              <div className="flex items-center gap-3">
                <div className="text-center">
                  <p className="text-2xl font-extrabold tabular-nums leading-none">{examCountdown.days}</p>
                  <p className="text-xs text-indigo-200">{examCountdown.days === 1 ? "day" : "days"} to exam</p>
                </div>
                <div className="w-px h-8 bg-white/20" />
                <div className="text-center">
                  <p className="text-2xl font-extrabold tabular-nums leading-none">{examCountdown.dailyTarget}</p>
                  <p className="text-xs text-indigo-200">questions/day to finish</p>
                </div>
              </div>
              <p className="text-xs text-indigo-300">
                Exam: {new Date(examCountdown.examDate + "T12:00:00").toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })}
              </p>
            </div>
          )}
        </div>
      )}

      {/* Countdown-only strip — shown when no activity yet but exam date is set */}
      {!hasActivity && examCountdown && (
        <div className="bg-gradient-to-r from-indigo-600 to-violet-700 rounded-2xl px-6 py-4 text-white shadow-md">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
            <div>
              <p className="text-xs font-semibold text-indigo-200 uppercase tracking-widest mb-1">Exam Countdown</p>
              <div className="flex items-center gap-3">
                <div className="text-center">
                  <p className="text-3xl font-extrabold tabular-nums leading-none">{examCountdown.days}</p>
                  <p className="text-xs text-indigo-200">{examCountdown.days === 1 ? "day" : "days"} remaining</p>
                </div>
                <div className="w-px h-10 bg-white/20" />
                <div className="text-center">
                  <p className="text-3xl font-extrabold tabular-nums leading-none">{examCountdown.dailyTarget}</p>
                  <p className="text-xs text-indigo-200">questions/day recommended</p>
                </div>
              </div>
            </div>
            <div className="text-right">
              <p className="text-xs text-indigo-300">
                {new Date(examCountdown.examDate + "T12:00:00").toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })}
              </p>
              <p className="text-xs text-indigo-200 mt-0.5">Start a practice session below to begin.</p>
            </div>
          </div>
        </div>
      )}

      {/* Confidence Builder recommendation */}
      {recommendConfidence && activeTab !== "confidence" && (
        <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-4 flex flex-col sm:flex-row sm:items-center gap-3">
          <div className="flex-1">
            <p className="text-sm font-bold text-emerald-800">Confidence Builder Recommended</p>
            <p className="text-xs text-emerald-600 mt-0.5">
              Your last session was {recentSessionPct}%. A focused confidence session will help you rebuild momentum before your next challenge.
            </p>
          </div>
          <button
            onClick={() => setActiveTab("confidence")}
            className="shrink-0 bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold px-4 py-2 rounded-lg transition-colors"
          >
            Go to Confidence Builder
          </button>
        </div>
      )}

      {/* Return visit banner */}
      {showReturnVisit && returnVisit && (() => {
        const { timeAway, lastPct, dueCount, action } = returnVisit;
        const actionLabel =
          action === "spaced" ? `Review ${dueCount} Due Question${dueCount === 1 ? "" : "s"}` :
          action === "adaptive" ? "Start Adaptive Session" :
          "Start Practice Session";
        const actionHandler =
          action === "spaced" ? onStartSpacedRep :
          action === "adaptive" ? onStartAdaptive :
          () => onStart(25);
        return (
          <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 flex flex-col sm:flex-row sm:items-start gap-3">
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-1">
                <span className="text-slate-500 text-sm leading-none">&#8634;</span>
                <p className="text-sm font-bold text-slate-800">
                  Welcome back{masteryProfile.learnerName ? `, ${masteryProfile.learnerName}` : ""}.
                </p>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                {`You have been away for ${timeAway}.`}
                {lastPct !== null && ` Your last session score was ${lastPct}%.`}
                {dueCount > 0
                  ? ` ${dueCount} question${dueCount === 1 ? " is" : "s are"} due for spaced review.`
                  : " Pick up where you left off."}
              </p>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <button
                onClick={() => { setReturnVisitDismissed(true); actionHandler(); }}
                className="bg-slate-700 hover:bg-slate-800 text-white text-xs font-semibold px-3 py-2 rounded-lg transition-colors whitespace-nowrap"
              >
                {actionLabel}
              </button>
              <button
                onClick={() => setReturnVisitDismissed(true)}
                aria-label="Dismiss return visit prompt"
                className="text-slate-400 hover:text-slate-600 transition-colors p-1"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </svg>
              </button>
            </div>
          </div>
        );
      })()}

      {/* Milestone review prompt */}
      {showMilestonePrompt && milestone && (() => {
        const msg = MILESTONE_MESSAGES[milestone];
        const isProgress = milestone >= 500;
        return (
          <div className="bg-violet-50 border border-violet-200 rounded-xl p-4 flex flex-col sm:flex-row sm:items-start gap-3">
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-1">
                <span className="text-violet-600 text-base leading-none">&#9650;</span>
                <p className="text-sm font-bold text-violet-900">{msg.headline}</p>
              </div>
              <p className="text-xs text-violet-700 leading-relaxed">{msg.body}</p>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <button
                onClick={() => {
                  setProgressSubTab(isProgress ? "readiness" : "readiness");
                  setActiveTab("mastery");
                  dismissMilestone();
                }}
                className="bg-violet-600 hover:bg-violet-700 text-white text-xs font-semibold px-3 py-2 rounded-lg transition-colors whitespace-nowrap"
              >
                {msg.cta}
              </button>
              <button
                onClick={dismissMilestone}
                aria-label="Dismiss milestone prompt"
                className="text-violet-400 hover:text-violet-700 transition-colors p-1"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </svg>
              </button>
            </div>
          </div>
        );
      })()}

      {/* Tabs */}
      <div className="flex border-b border-gray-200 gap-0 overflow-x-auto">
        {tabs.map((tab) => (
          <button
            key={tab.key}
            onClick={() => setActiveTab(tab.key)}
            className={`px-3 py-2.5 text-xs sm:text-sm font-medium transition-colors relative whitespace-nowrap ${
              activeTab === tab.key
                ? "text-indigo-600 border-b-2 border-indigo-600"
                : "text-gray-500 hover:text-gray-800"
            }`}
          >
            {tab.label}
            {tab.badge ? (
              <span className="ml-1.5 bg-rose-500 text-white text-xs rounded-full px-1.5 py-0.5 font-bold">
                {tab.badge}
              </span>
            ) : null}
          </button>
        ))}
      </div>

      {/* Tab: Practice */}
      {activeTab === "home" && (
        <div className="space-y-6">

          {/* Your Starting Point — diagnostic baseline */}
          {masteryProfile.diagnosticResult && (
            <section className="bg-gradient-to-br from-indigo-50 to-violet-50 border border-indigo-100 rounded-xl p-5">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-indigo-500">
                    Your Starting Point
                  </p>
                  <p className="text-sm text-gray-500 mt-0.5">
                    Diagnostic baseline · {new Date(masteryProfile.diagnosticResult.dateTaken).toLocaleDateString(undefined, { month: "short", day: "numeric", year: "numeric" })}
                  </p>
                </div>
                <button
                  onClick={() => setProgressSubTab("readiness")}
                  className="text-xs font-semibold text-indigo-600 hover:text-indigo-800 whitespace-nowrap"
                >
                  See comparison →
                </button>
              </div>
              <div className="flex items-end gap-6 mt-4">
                <div>
                  <p className="text-3xl font-extrabold tabular-nums text-indigo-700">
                    {masteryProfile.diagnosticResult.projectedReadiness}%
                  </p>
                  <p className="text-xs text-gray-500">Baseline readiness</p>
                </div>
                <div className="pb-1">
                  <p className="text-3xl font-extrabold tabular-nums text-emerald-600">
                    {readiness.overallReadiness}%
                  </p>
                  <p className="text-xs text-gray-500">Current readiness</p>
                </div>
                <div className="pb-1 ml-auto">
                  <p className={`text-lg font-bold tabular-nums ${readiness.overallReadiness >= masteryProfile.diagnosticResult.projectedReadiness ? "text-emerald-600" : "text-rose-500"}`}>
                    {readiness.overallReadiness >= masteryProfile.diagnosticResult.projectedReadiness ? "+" : ""}
                    {readiness.overallReadiness - masteryProfile.diagnosticResult.projectedReadiness} pts
                  </p>
                  <p className="text-xs text-gray-500">Growth since baseline</p>
                </div>
              </div>
            </section>
          )}

          {/* Today's Practice mode selector */}
          <section>
            <h2 className="text-base font-semibold text-gray-800 mb-1">Today's Practice</h2>
            <p className="text-sm text-gray-500 mb-4">Choose your experience.</p>
            <div className="grid grid-cols-2 gap-3">
              <button
                onClick={() => setActiveTab("confidence")}
                className="bg-emerald-50 border-2 border-emerald-200 hover:border-emerald-400 rounded-xl p-4 text-left transition-colors group"
              >
                <div className="flex items-center gap-2 mb-1">
                  <span className="w-3 h-3 rounded-full bg-emerald-500 shrink-0" />
                  <span className="text-sm font-bold text-emerald-800 group-hover:text-emerald-900">
                    Confidence Builder
                  </span>
                </div>
                <p className="text-xs text-emerald-600">32 questions, 45 min. Foundation and intermediate level.</p>
              </button>
              <button
                onClick={() => onStart(25)}
                className="bg-amber-50 border-2 border-amber-200 hover:border-amber-400 rounded-xl p-4 text-left transition-colors group"
              >
                <div className="flex items-center gap-2 mb-1">
                  <span className="w-3 h-3 rounded-full bg-amber-500 shrink-0" />
                  <span className="text-sm font-bold text-amber-800 group-hover:text-amber-900">
                    Mixed Practice
                  </span>
                </div>
                <p className="text-xs text-amber-600">25 questions, 30 min. All difficulty levels.</p>
              </button>
              <button
                onClick={() => setActiveTab("challenge")}
                className="bg-rose-50 border-2 border-rose-200 hover:border-rose-400 rounded-xl p-4 text-left transition-colors group"
              >
                <div className="flex items-center gap-2 mb-1">
                  <span className="w-3 h-3 rounded-full bg-rose-500 shrink-0" />
                  <span className="text-sm font-bold text-rose-800 group-hover:text-rose-900">
                    Challenge Session
                  </span>
                </div>
                <p className="text-xs text-rose-600">120 questions, 2 hours. Advanced and challenge level.</p>
              </button>
              <button
                onClick={() => setActiveTab("simulated")}
                className="bg-indigo-50 border-2 border-indigo-200 hover:border-indigo-400 rounded-xl p-4 text-left transition-colors group"
              >
                <div className="flex items-center gap-2 mb-1">
                  <span className="w-3 h-3 rounded-full bg-indigo-500 shrink-0" />
                  <span className="text-sm font-bold text-indigo-800 group-hover:text-indigo-900">
                    Full Praxis Simulation
                  </span>
                </div>
                <p className="text-xs text-indigo-600">120 questions, 2.5 hours. ETS-calibrated.</p>
              </button>
            </div>
          </section>

          {/* Quick Practice */}
          <section>
            <h2 className="text-base font-semibold text-gray-800 mb-1">Quick Practice</h2>
            <p className="text-sm text-gray-500 mb-4">
              Shuffled questions from the full 1,601-item bank. No time limit. Immediate feedback after each item.
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {SESSION_SIZES.map((size) => (
                <button
                  key={size}
                  onClick={() => onStart(size)}
                  className="bg-white border border-gray-200 hover:border-indigo-400 hover:bg-indigo-50 rounded-xl px-4 py-3 text-left transition-colors shadow-sm group"
                >
                  <p className="text-lg font-bold text-gray-900 group-hover:text-indigo-700">{size} Questions</p>
                  <p className="text-xs text-gray-400 mt-0.5">{Math.ceil(size * 1.25)} min est.</p>
                </button>
              ))}
              <button
                onClick={() => onStart(TOTAL_QUESTIONS)}
                className="bg-indigo-600 hover:bg-indigo-700 rounded-xl px-4 py-3 text-left transition-colors shadow-sm group col-span-2 sm:col-span-1"
              >
                <p className="text-lg font-bold text-white">Full Bank</p>
                <p className="text-xs text-indigo-200 mt-0.5">{TOTAL_QUESTIONS} questions</p>
              </button>
            </div>
          </section>

          {/* Domain Performance */}
          {hasActivity && (
            <section>
              <h2 className="text-base font-semibold text-gray-800 mb-3">Domain Performance</h2>
              <div className="space-y-3">
                {masteryProfile.domainPerformance
                  .filter((d) => d.attempted > 0)
                  .sort((a, b) => a.percentage - b.percentage)
                  .map((d) => (
                    <div key={d.domain} className="space-y-1">
                      <div className="flex justify-between items-center text-xs text-gray-600">
                        <span className={`px-2 py-0.5 rounded-full font-medium ${DOMAIN_LIGHT[d.domain]}`}>
                          {d.domain}
                        </span>
                        <span className="font-semibold text-gray-800">
                          {d.percentage}% ({d.correct}/{d.attempted})
                        </span>
                      </div>
                      <div className="w-full bg-gray-100 rounded-full h-2">
                        <div
                          className={`h-2 rounded-full transition-all ${DOMAIN_COLORS[d.domain]}`}
                          style={{ width: `${d.percentage}%` }}
                        />
                      </div>
                    </div>
                  ))}
              </div>
            </section>
          )}

          {hasActivity && (
            <div className="text-center pt-2">
              <button
                onClick={onClearProgress}
                className="text-xs text-gray-400 hover:text-red-500 transition-colors underline underline-offset-2"
              >
                Reset all progress
              </button>
            </div>
          )}
        </div>
      )}

      {/* Tab: Competency Practice */}
      {activeTab === "competency" && (
        <CompetencyTab
          masteryProfile={masteryProfile}
          onStartCompetency={onStartCompetency}
        />
      )}

      {/* Tab: Confidence Builder */}
      {activeTab === "confidence" && (
        <div className="space-y-4">
          <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-4">
            <h3 className="text-sm font-bold text-emerald-800 mb-1">About Confidence Builder</h3>
            <p className="text-xs text-emerald-700 leading-relaxed">
              Real ETS-style questions at foundation and intermediate difficulty. Shorter stems, clear competencies, and immediate positive reinforcement after every answer. These are not easier competencies. They are easier presentations of the same competencies. When you finish, you will see exactly what you strengthened.
            </p>
          </div>
          <div className="grid gap-3">
            {confidenceBuilderExams.map((exam) => (
              <div
                key={exam.id}
                className="bg-white border border-emerald-200 rounded-xl p-5 shadow-sm flex flex-col sm:flex-row sm:items-center gap-4"
              >
                <div className="flex-1 space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-semibold bg-emerald-100 text-emerald-700 px-2 py-0.5 rounded-full">
                      Set {exam.number}
                    </span>
                    <span className="text-xs text-gray-400">{exam.timeLimitMinutes} min</span>
                    <span className="text-xs text-gray-400">&bull;</span>
                    <span className="text-xs text-gray-400">{exam.questionIds.length} items</span>
                    <span className="text-xs font-semibold text-emerald-600">Foundation + Intermediate</span>
                  </div>
                  <p className="text-xs text-gray-500 leading-relaxed">{exam.description}</p>
                </div>
                <button
                  onClick={() => onStartConfidenceExam(exam.id)}
                  className="shrink-0 bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold px-5 py-2.5 rounded-lg transition-colors whitespace-nowrap"
                >
                  Begin Session
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tab: Simulated Exams */}
      {activeTab === "simulated" && (
        <div className="space-y-4">
          <p className="text-sm text-gray-500">
            Full-length 120-item exams mirroring the ETS Praxis 5551 domain blueprint. Timed at 2 hours. Scored with a scaled-score estimate. Question sets do not overlap across exams.
          </p>
          {exams.map((exam) => (
            <div
              key={exam.id}
              className="bg-white border border-gray-200 rounded-xl p-5 shadow-sm flex flex-col sm:flex-row sm:items-center gap-4"
            >
              <div className="flex-1 space-y-1">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-semibold bg-indigo-100 text-indigo-700 px-2 py-0.5 rounded-full">
                    Exam {exam.number}
                  </span>
                  <span className="text-xs text-gray-400">{exam.timeLimitMinutes} min</span>
                  <span className="text-xs text-gray-400">&bull;</span>
                  <span className="text-xs text-gray-400">{exam.questionIds.length} items</span>
                </div>
                <p className="font-semibold text-gray-900 text-sm">{exam.description}</p>
              </div>
              <button
                onClick={() => onStartExam(exam.id)}
                className="shrink-0 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold px-5 py-2.5 rounded-lg transition-colors whitespace-nowrap"
              >
                Begin Exam
              </button>
            </div>
          ))}
        </div>
      )}

      {/* Tab: Challenge Exams */}
      {activeTab === "challenge" && (
        <div className="space-y-4">
          <div className="bg-amber-50 border border-amber-200 rounded-xl p-4">
            <h3 className="text-sm font-semibold text-amber-800 mb-1">About Challenge Exams</h3>
            <p className="text-xs text-amber-700 leading-relaxed">
              Each exam contains 53 challenge-tier questions plus 67 advanced questions, all harder than what appears on the real Praxis 5551. The goal is overlearning: when the actual ETS item appears, it feels familiar and easier to answer correctly. The challenge pass bar is set at 75% correct. State passing scores vary: Indiana requires a scaled score of 155, while other states range from 142 to 164. Check your state licensure requirements for your exact cut score.
            </p>
          </div>
          {challengeExams.map((exam) => (
            <div
              key={exam.id}
              className="bg-white border border-amber-200 rounded-xl p-5 shadow-sm flex flex-col sm:flex-row sm:items-center gap-4"
            >
              <div className="flex-1 space-y-1">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-semibold bg-amber-100 text-amber-700 px-2 py-0.5 rounded-full">
                    Challenge {exam.number}
                  </span>
                  <span className="text-xs text-gray-400">{exam.timeLimitMinutes} min</span>
                  <span className="text-xs text-gray-400">&bull;</span>
                  <span className="text-xs text-gray-400">{exam.questionIds.length} items</span>
                  <span className="text-xs font-semibold text-amber-600">75% pass bar</span>
                </div>
                <p className="text-xs text-gray-500 leading-relaxed">{exam.description}</p>
              </div>
              <button
                onClick={() => onStartChallengeExam(exam.id)}
                className="shrink-0 bg-amber-600 hover:bg-amber-700 text-white text-sm font-semibold px-5 py-2.5 rounded-lg transition-colors whitespace-nowrap"
              >
                Begin Exam
              </button>
            </div>
          ))}
        </div>
      )}

      {/* Tab: My Progress */}
      {activeTab === "mastery" && (
        <div className="space-y-5">
          {/* Sub-tabs */}
          <div className="flex gap-2 flex-wrap">
            {(["readiness", "intelligent", "passport", "certificates"] as ProgressSubTab[]).map((sub) => {
              const labels: Record<ProgressSubTab, string> = {
                readiness: "Readiness",
                intelligent: "Intelligent Learning",
                passport: "Passport",
                certificates: "Certificates",
              };
              return (
                <button
                  key={sub}
                  onClick={() => setProgressSubTab(sub)}
                  className={`text-xs font-semibold px-3 py-1.5 rounded-lg border transition-colors ${
                    progressSubTab === sub
                      ? "bg-indigo-600 text-white border-indigo-600"
                      : "bg-white text-gray-600 border-gray-200 hover:border-indigo-300"
                  }`}
                >
                  {labels[sub]}
                </button>
              );
            })}
          </div>

          {progressSubTab === "readiness" && (
            <ReadinessDashboard
              readiness={readiness}
              learnerName={masteryProfile.learnerName}
              diagnosticResult={masteryProfile.diagnosticResult}
              domainReadiness={readiness.domainReadiness}
            />
          )}

          {progressSubTab === "intelligent" && (
            <MasteryDashboard
              profile={masteryProfile}
              learning={learning}
              onStartAdaptive={onStartAdaptive}
              onStartSpacedRep={onStartSpacedRep}
              onStartPractice={onStart}
            />
          )}

          {progressSubTab === "passport" && (
            <PraxisPassport
              badges={badges}
              streaks={streaks}
              masteryProfile={masteryProfile}
              masteryLevel={readiness.masteryLevel}
            />
          )}

          {progressSubTab === "certificates" && (
            <MasteryCertificate
              certificates={masteryProfile.earnedCertificates ?? []}
              learnerName={masteryProfile.learnerName}
              onUpdateName={onUpdateLearnerName}
            />
          )}
        </div>
      )}
    </div>
  );
}
