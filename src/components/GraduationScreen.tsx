// src/components/GraduationScreen.tsx
// Praxis 5551 Mastery Lab — Post-Completion Graduation Screen
// A VirtualVillageMom Learning Systems product

"use client";

import React, { useState } from "react";
import { MasteryProfile, EarnedCertificate, CertificateTier } from "@/types/quiz";
import { ReadinessSnapshot } from "@/types/quiz";

interface GraduationScreenProps {
  masteryProfile: MasteryProfile;
  readiness: ReadinessSnapshot;
  earnedCertificates: EarnedCertificate[];
  onContinueStudying: () => void;
  onViewCertificates: () => void;
}

const TIER_LABELS: Record<CertificateTier, string> = {
  distinction: "Distinction Certificate",
  program: "Program Mastery Certificate",
  competency: "Domain Competency Certificate",
};

const TIER_COLORS: Record<CertificateTier, string> = {
  distinction: "bg-amber-50 border-amber-200 text-amber-800",
  program: "bg-indigo-50 border-indigo-200 text-indigo-800",
  competency: "bg-blue-50 border-blue-200 text-blue-700",
};

const TIER_ICONS: Record<CertificateTier, string> = {
  distinction: "★",
  program: "◆",
  competency: "●",
};

function formatDate(ts: number): string {
  return new Date(ts).toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });
}

function getMilestoneMessage(readiness: ReadinessSnapshot, total: number): string {
  if (readiness.masteryLevel === "Mastery" || readiness.masteryLevel === "Praxis Ready") {
    return "You have reached the highest level of preparation in the Mastery Lab. Your performance across all seven domains reflects the professional competency expected of a Certified Health Education Specialist.";
  }
  if (total >= 1001) {
    return "You have worked through every question in the Mastery Lab bank. That is a significant commitment to your preparation and your future students.";
  }
  return "You have achieved a meaningful milestone in your preparation for the Praxis 5551 Health Education examination.";
}

export default function GraduationScreen({
  masteryProfile,
  readiness,
  earnedCertificates,
  onContinueStudying,
  onViewCertificates,
}: GraduationScreenProps) {
  const [dismissed, setDismissed] = useState(false);

  if (dismissed) return null;

  const name = masteryProfile.learnerName ?? "Learner";
  const pct = Math.round(masteryProfile.overallPercentage);
  const total = masteryProfile.totalAttempted;
  const correct = masteryProfile.totalCorrect;
  const examCount = masteryProfile.sessions.filter(
    (s) => s.examMode === "standard" || s.examMode === "challenge"
  ).length;
  const highestCert = earnedCertificates.find((c) => c.tier === "distinction")
    ?? earnedCertificates.find((c) => c.tier === "program")
    ?? earnedCertificates.find((c) => c.tier === "competency")
    ?? null;

  const milestoneMessage = getMilestoneMessage(readiness, total);

  // Domain performance — top 3 by percentage (attempted > 0)
  const topDomains = [...masteryProfile.domainPerformance]
    .filter((d) => d.attempted > 0)
    .sort((a, b) => b.percentage - a.percentage)
    .slice(0, 3);

  // Readiness color
  const readinessColor =
    readiness.overallReadiness >= 88 ? "text-emerald-600" :
    readiness.overallReadiness >= 78 ? "text-indigo-600" :
    readiness.overallReadiness >= 65 ? "text-amber-600" : "text-rose-500";

  return (
    <div className="fixed inset-0 z-50 bg-gradient-to-br from-indigo-950 via-indigo-900 to-violet-900 overflow-y-auto">
      <div className="min-h-full flex flex-col items-center justify-start px-4 py-12">
        <div className="w-full max-w-2xl space-y-6">

          {/* Hero */}
          <div className="text-center space-y-3">
            <div className="flex justify-center mb-2">
              <span className="text-6xl" role="img" aria-label="graduation cap">
                🎓
              </span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-white leading-tight">
              Congratulations, {name}.
            </h1>
            <p className="text-indigo-200 text-sm sm:text-base max-w-lg mx-auto leading-relaxed">
              {milestoneMessage}
            </p>
          </div>

          {/* Readiness badge */}
          <div className="flex justify-center">
            <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 rounded-full px-5 py-2">
              <span className="text-white font-bold text-sm">{readiness.readinessLabel}</span>
              <span className="text-indigo-300 text-xs">|</span>
              <span className="text-indigo-200 text-xs">{readiness.masteryLevel}</span>
            </div>
          </div>

          {/* Stats card */}
          <div className="bg-white rounded-2xl shadow-xl p-6">
            <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-4">
              Your Achievement Summary
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6">
              <div className="text-center">
                <p className="text-3xl font-extrabold text-indigo-600 tabular-nums">{total}</p>
                <p className="text-xs text-gray-500 mt-0.5">Questions Answered</p>
              </div>
              <div className="text-center">
                <p className="text-3xl font-extrabold text-indigo-600 tabular-nums">{pct}%</p>
                <p className="text-xs text-gray-500 mt-0.5">Overall Accuracy</p>
              </div>
              <div className="text-center">
                <p className="text-3xl font-extrabold text-indigo-600 tabular-nums">{correct}</p>
                <p className="text-xs text-gray-500 mt-0.5">Correct Answers</p>
              </div>
              <div className="text-center">
                <p className="text-3xl font-extrabold text-indigo-600 tabular-nums">{examCount}</p>
                <p className="text-xs text-gray-500 mt-0.5">Exams Completed</p>
              </div>
            </div>

            {/* Pass probability */}
            <div className={`rounded-xl px-4 py-3 mb-5 ${
              readiness.passProbability === "High"
                ? "bg-emerald-50 border border-emerald-200"
                : readiness.passProbability === "Moderate"
                ? "bg-indigo-50 border border-indigo-200"
                : "bg-amber-50 border border-amber-200"
            }`}>
              <p className="text-xs font-bold uppercase tracking-widest text-gray-500 mb-0.5">
                Estimated Pass Probability
              </p>
              <p className={`text-lg font-extrabold ${readinessColor}`}>
                {readiness.passProbability}
                {readiness.passProbability === "High" && " — You are ready to test."}
                {readiness.passProbability === "Moderate" && " — You are close."}
                {readiness.passProbability === "Low" && " — Keep reviewing weak domains."}
                {readiness.passProbability === "Insufficient Data" && " — More practice recommended."}
              </p>
            </div>

            {/* Top domains */}
            {topDomains.length > 0 && (
              <div>
                <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-3">
                  Strongest Domains
                </p>
                <div className="space-y-2">
                  {topDomains.map((d) => {
                    const p = Math.round(d.percentage);
                    const barColor =
                      p >= 80 ? "bg-emerald-500" :
                      p >= 65 ? "bg-indigo-500" :
                      p >= 50 ? "bg-amber-500" : "bg-rose-400";
                    return (
                      <div key={d.domain}>
                        <div className="flex justify-between text-xs mb-1">
                          <span className="text-gray-700 font-medium">{d.domain}</span>
                          <span className="text-gray-500 tabular-nums">{p}%</span>
                        </div>
                        <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                          <div
                            className={`h-full rounded-full ${barColor}`}
                            style={{ width: `${Math.min(100, p)}%` }}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          {/* Certificates earned */}
          {earnedCertificates.length > 0 && (
            <div className="bg-white rounded-2xl shadow-xl p-6">
              <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-4">
                Certificates Earned
              </p>
              <div className="space-y-3">
                {earnedCertificates.map((cert) => (
                  <div
                    key={cert.certificateId}
                    className={`flex items-center justify-between rounded-xl border px-4 py-3 ${TIER_COLORS[cert.tier]}`}
                  >
                    <div className="flex items-center gap-3">
                      <span className="text-xl leading-none">{TIER_ICONS[cert.tier]}</span>
                      <div>
                        <p className="text-sm font-bold">{TIER_LABELS[cert.tier]}</p>
                        <p className="text-xs opacity-70 mt-0.5">
                          Earned {formatDate(cert.earnedAt)} | ID: {cert.certificateId}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Exam date reminder */}
          {masteryProfile.examDate && (() => {
            const diff = new Date(masteryProfile.examDate).getTime() - Date.now();
            const days = Math.max(0, Math.ceil(diff / (1000 * 60 * 60 * 24)));
            if (days === 0) return null;
            return (
              <div className="bg-white/10 border border-white/20 rounded-2xl px-6 py-4 text-center">
                <p className="text-indigo-200 text-xs uppercase tracking-widest font-bold mb-1">
                  Exam Countdown
                </p>
                <p className="text-white text-2xl font-extrabold tabular-nums">{days} day{days === 1 ? "" : "s"}</p>
                <p className="text-indigo-300 text-xs mt-1">
                  {new Date(masteryProfile.examDate).toLocaleDateString("en-US", {
                    month: "long", day: "numeric", year: "numeric"
                  })}
                </p>
              </div>
            );
          })()}

          {/* Closing message */}
          <div className="bg-white/10 border border-white/20 rounded-2xl px-6 py-5 text-center">
            <p className="text-white text-sm leading-relaxed max-w-md mx-auto">
              The students you will serve deserve a teacher who prepared this thoroughly. Go pass your exam.
            </p>
            <p className="text-indigo-300 text-xs mt-2">
              VirtualVillageMom Learning Systems
            </p>
          </div>

          {/* Action buttons */}
          <div className="flex flex-col sm:flex-row gap-3 pb-4">
            {earnedCertificates.length > 0 && (
              <button
                onClick={() => { setDismissed(true); onViewCertificates(); }}
                className="flex-1 bg-white text-indigo-700 font-bold text-sm px-5 py-3 rounded-xl hover:bg-indigo-50 transition-colors shadow-sm"
              >
                View My Certificates
              </button>
            )}
            <button
              onClick={() => { setDismissed(true); onContinueStudying(); }}
              className="flex-1 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-sm px-5 py-3 rounded-xl transition-colors shadow-sm"
            >
              Continue Studying
            </button>
          </div>

        </div>
      </div>
    </div>
  );
}
