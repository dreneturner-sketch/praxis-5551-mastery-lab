// src/components/PraxisPassport.tsx
// Praxis 5551 Mastery Lab — Domain Stamps, Badges, Streaks
// A VirtualVillageMom Learning Systems product

"use client";

import { Badge, Streak, MasteryLevel, ContentDomain, MasteryProfile } from "@/types/quiz";

interface Props {
  badges: Badge[];
  streaks: Streak[];
  masteryProfile: MasteryProfile;
  masteryLevel: MasteryLevel;
}

const DOMAIN_ICONS: Record<ContentDomain, string> = {
  "Health Behavior Theory":      "HBT",
  "Health Education Planning":   "HEP",
  "Assessment and Evaluation":   "AE",
  "Advocacy and Communication":  "AC",
  "Administration and Management": "AM",
  "Community and Public Health": "CPH",
  "Professionalism and Ethics":  "PE",
  "Health Promotion and Disease Prevention": "HP",
  "Healthy Relationships and Mental and Emotional Health": "HR",
};

const DOMAINS: ContentDomain[] = [
  "Health Behavior Theory",
  "Health Education Planning",
  "Assessment and Evaluation",
  "Advocacy and Communication",
  "Administration and Management",
  "Community and Public Health",
  "Professionalism and Ethics",
  "Health Promotion and Disease Prevention",
  "Healthy Relationships and Mental and Emotional Health",
];

const MASTERY_LEVEL_COLOR: Record<MasteryLevel, string> = {
  "Novice":       "bg-gray-100 text-gray-500 border-gray-200",
  "Developing":   "bg-sky-100 text-sky-700 border-sky-200",
  "Proficient":   "bg-blue-100 text-blue-700 border-blue-200",
  "Advanced":     "bg-violet-100 text-violet-700 border-violet-200",
  "Praxis Ready": "bg-emerald-100 text-emerald-700 border-emerald-200",
  "Mastery":      "bg-amber-100 text-amber-800 border-amber-300",
};

function getDomainStatus(
  domain: ContentDomain,
  profile: MasteryProfile
): "mastered" | "strong" | "developing" | "locked" {
  const dp = profile.domainPerformance.find((d) => d.domain === domain);
  if (!dp || dp.attempted === 0) return "locked";
  if (dp.attempted >= 20 && dp.percentage >= 80) return "mastered";
  if (dp.percentage >= 65) return "strong";
  return "developing";
}

function stampStyle(status: "mastered" | "strong" | "developing" | "locked"): string {
  switch (status) {
    case "mastered":   return "bg-emerald-500 border-emerald-600 text-white shadow-md";
    case "strong":     return "bg-blue-400 border-blue-500 text-white";
    case "developing": return "bg-amber-300 border-amber-400 text-amber-900";
    case "locked":     return "bg-gray-100 border-gray-200 text-gray-400";
  }
}

function stampLabel(status: "mastered" | "strong" | "developing" | "locked"): string {
  switch (status) {
    case "mastered":   return "Mastered";
    case "strong":     return "Strong";
    case "developing": return "In Progress";
    case "locked":     return "Not Started";
  }
}

export default function PraxisPassport({ badges, streaks, masteryProfile, masteryLevel }: Props) {
  const earnedBadges = badges.filter((b) => b.earnedAt);
  const lockedBadges = badges.filter((b) => !b.earnedAt);

  return (
    <div className="space-y-6">

      {/* Passport header */}
      <div className="bg-gradient-to-br from-indigo-600 to-violet-700 rounded-2xl p-6 text-white shadow-md">
        <div className="mb-2">
          <img
            src="/mastery-labs-logo.jpg"
            alt="Mastery Labs by VirtualVillageMom Learning Systems"
            className="h-9 w-auto object-contain"
            style={{ filter: "brightness(0) invert(1)" }}
          />
        </div>
        <h2 className="text-2xl font-extrabold">Praxis Passport</h2>
        <p className="text-sm text-indigo-200 mt-1">Praxis 5551 Health Education</p>
        <div className={`inline-block mt-3 px-3 py-1 rounded-full border text-xs font-bold ${MASTERY_LEVEL_COLOR[masteryLevel]}`}>
          {masteryLevel}
        </div>
      </div>

      {/* Domain stamps */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
        <h3 className="text-sm font-bold text-gray-700 uppercase tracking-wide mb-4">
          Competency Stamps
        </h3>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {DOMAINS.map((domain) => {
            const status = getDomainStatus(domain, masteryProfile);
            const dp = masteryProfile.domainPerformance.find((d) => d.domain === domain);
            return (
              <div key={domain} className="flex flex-col items-center gap-2">
                <div className={`w-16 h-16 rounded-full border-4 flex items-center justify-center font-extrabold text-sm transition-all ${stampStyle(status)}`}>
                  {DOMAIN_ICONS[domain]}
                </div>
                <div className="text-center">
                  <p className="text-xs font-semibold text-gray-700 leading-tight text-center">
                    {domain.split(" ").slice(0, 2).join(" ")}
                  </p>
                  <p className={`text-xs mt-0.5 font-medium ${
                    status === "mastered" ? "text-emerald-600"
                    : status === "strong" ? "text-blue-600"
                    : status === "developing" ? "text-amber-600"
                    : "text-gray-400"
                  }`}>
                    {stampLabel(status)}
                  </p>
                  {dp && dp.attempted > 0 && (
                    <p className="text-xs text-gray-400">{dp.percentage}%</p>
                  )}
                </div>
              </div>
            );
          })}
        </div>
        <div className="mt-4 flex flex-wrap gap-3 text-xs text-gray-500">
          <span className="flex items-center gap-1.5">
            <span className="w-3 h-3 rounded-full bg-emerald-500 inline-block" />
            Mastered (80%+ / 20+ q)
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-3 h-3 rounded-full bg-blue-400 inline-block" />
            Strong (65%+)
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-3 h-3 rounded-full bg-amber-300 inline-block" />
            In Progress
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-3 h-3 rounded-full bg-gray-200 inline-block" />
            Not Started
          </span>
        </div>
      </div>

      {/* Streaks */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
        <h3 className="text-sm font-bold text-gray-700 uppercase tracking-wide mb-4">
          Progress Milestones
        </h3>
        <div className="space-y-3">
          {streaks.map((streak) => {
            const progress = Math.min((streak.count / streak.target) * 100, 100);
            const earned = streak.count >= streak.target;
            return (
              <div key={streak.id}>
                <div className="flex justify-between items-center mb-1">
                  <span className={`text-xs font-semibold ${earned ? "text-emerald-700" : "text-gray-600"}`}>
                    {earned ? "+" : ""} {streak.label}
                  </span>
                  <span className="text-xs text-gray-400">
                    {Math.min(streak.count, streak.target)}/{streak.target}
                  </span>
                </div>
                <div className="h-2 w-full rounded-full bg-gray-100">
                  <div
                    className={`h-full rounded-full transition-all duration-700 ${earned ? "bg-emerald-500" : "bg-indigo-400"}`}
                    style={{ width: `${progress}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Achievement badges — earned */}
      {earnedBadges.length > 0 && (
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
          <h3 className="text-sm font-bold text-gray-700 uppercase tracking-wide mb-4">
            Achievement Badges Earned ({earnedBadges.length})
          </h3>
          <div className="grid grid-cols-2 gap-3">
            {earnedBadges.map((badge) => (
              <div
                key={badge.id}
                className="flex items-start gap-3 bg-amber-50 border border-amber-100 rounded-xl p-3"
              >
                <div className="w-8 h-8 rounded-full bg-amber-400 flex items-center justify-center text-white font-bold text-xs shrink-0">
                  {badge.label.charAt(0)}
                </div>
                <div>
                  <p className="text-xs font-bold text-amber-800">{badge.label}</p>
                  <p className="text-xs text-amber-600 mt-0.5 leading-snug">
                    {badge.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Achievement badges — locked */}
      {lockedBadges.length > 0 && (
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
          <h3 className="text-sm font-bold text-gray-400 uppercase tracking-wide mb-4">
            Badges to Unlock ({lockedBadges.length})
          </h3>
          <div className="grid grid-cols-2 gap-3">
            {lockedBadges.map((badge) => (
              <div
                key={badge.id}
                className="flex items-start gap-3 bg-gray-50 border border-gray-100 rounded-xl p-3 opacity-60"
              >
                <div className="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center text-gray-400 font-bold text-xs shrink-0">
                  ?
                </div>
                <div>
                  <p className="text-xs font-bold text-gray-500">{badge.label}</p>
                  <p className="text-xs text-gray-400 mt-0.5 leading-snug">
                    {badge.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

    </div>
  );
}
