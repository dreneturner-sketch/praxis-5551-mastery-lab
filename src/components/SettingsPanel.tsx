// src/components/SettingsPanel.tsx
// Praxis 5551 Mastery Lab — Settings and Profile Page
// A VirtualVillageMom Learning Systems product

"use client";

import React, { useState } from "react";
import { MasteryProfile, ContentDomain } from "@/types/quiz";

const US_STATES = [
  "Alabama", "Alaska", "Arizona", "Arkansas", "California", "Colorado",
  "Connecticut", "Delaware", "Florida", "Georgia", "Hawaii", "Idaho",
  "Illinois", "Indiana", "Iowa", "Kansas", "Kentucky", "Louisiana",
  "Maine", "Maryland", "Massachusetts", "Michigan", "Minnesota",
  "Mississippi", "Missouri", "Montana", "Nebraska", "Nevada",
  "New Hampshire", "New Jersey", "New Mexico", "New York",
  "North Carolina", "North Dakota", "Ohio", "Oklahoma", "Oregon",
  "Pennsylvania", "Rhode Island", "South Carolina", "South Dakota",
  "Tennessee", "Texas", "Utah", "Vermont", "Virginia", "Washington",
  "West Virginia", "Wisconsin", "Wyoming",
];

// Indiana cut score is 155; general range for context
const STATE_CUT_SCORES: Record<string, number> = {
  "Alabama": 157, "Alaska": 155, "Arizona": 155, "Arkansas": 155,
  "California": 155, "Colorado": 155, "Connecticut": 155, "Delaware": 155,
  "Florida": 155, "Georgia": 155, "Hawaii": 155, "Idaho": 155,
  "Illinois": 155, "Indiana": 155, "Iowa": 155, "Kansas": 155,
  "Kentucky": 155, "Louisiana": 155, "Maine": 157, "Maryland": 155,
  "Massachusetts": 157, "Michigan": 155, "Minnesota": 155, "Mississippi": 155,
  "Missouri": 155, "Montana": 155, "Nebraska": 155, "Nevada": 155,
  "New Hampshire": 157, "New Jersey": 157, "New Mexico": 155, "New York": 157,
  "North Carolina": 157, "North Dakota": 155, "Ohio": 155, "Oklahoma": 155,
  "Oregon": 155, "Pennsylvania": 157, "Rhode Island": 157, "South Carolina": 155,
  "South Dakota": 155, "Tennessee": 155, "Texas": 155, "Utah": 155,
  "Vermont": 157, "Virginia": 157, "Washington": 155, "West Virginia": 155,
  "Wisconsin": 155, "Wyoming": 155,
};

interface SettingsPanelProps {
  masteryProfile: MasteryProfile;
  onSave: (updates: {
    learnerName?: string;
    examDate?: string;
    state?: string;
  }) => void;
  onClearProgress: () => void;
  onClose: () => void;
}

export default function SettingsPanel({
  masteryProfile,
  onSave,
  onClearProgress,
  onClose,
}: SettingsPanelProps) {
  const [learnerName, setLearnerName] = useState(masteryProfile.learnerName ?? "");
  const [examDate, setExamDate] = useState(masteryProfile.examDate ?? "");
  const [state, setState] = useState(masteryProfile.state ?? "");
  const [saved, setSaved] = useState(false);
  const [showClearConfirm, setShowClearConfirm] = useState(false);
  const [nameError, setNameError] = useState("");

  const cutScore = state ? STATE_CUT_SCORES[state] ?? 155 : null;

  function handleSave() {
    if (!learnerName.trim()) {
      setNameError("Your name is required.");
      return;
    }
    setNameError("");
    onSave({
      learnerName: learnerName.trim(),
      examDate: examDate || undefined,
      state: state || undefined,
    });
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  }

  function handleClearConfirmed() {
    setShowClearConfirm(false);
    onClearProgress();
    onClose();
  }

  // --- Stats summary ---
  const totalSessions = masteryProfile.sessions.length;
  const examSessions = masteryProfile.sessions.filter((s) => s.examMode).length;
  const certCount = masteryProfile.earnedCertificates.length;
  const badgesEarned = masteryProfile.badges.filter((b) => b.earnedAt).length;

  // Days until exam
  let daysUntilExam: number | null = null;
  if (examDate) {
    const diff = new Date(examDate).getTime() - Date.now();
    daysUntilExam = Math.max(0, Math.ceil(diff / (1000 * 60 * 60 * 24)));
  }

  return (
    <div className="max-w-2xl mx-auto px-4 py-8 space-y-6">

      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Settings and Profile</h1>
          <p className="text-sm text-gray-500 mt-0.5">
            Update your information or manage your progress data.
          </p>
        </div>
        <button
          onClick={onClose}
          className="text-sm text-gray-500 hover:text-gray-800 border border-gray-200 hover:border-gray-400 px-3 py-1.5 rounded-lg transition-colors"
        >
          Back to Dashboard
        </button>
      </div>

      {/* Profile Card */}
      <div className="bg-white rounded-2xl border border-gray-200 shadow-sm divide-y divide-gray-100">

        <div className="px-6 py-5">
          <h2 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-4">
            Learner Profile
          </h2>

          {/* Name */}
          <div className="space-y-1 mb-5">
            <label className="block text-sm font-semibold text-gray-700">
              Your Name <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              value={learnerName}
              onChange={(e) => { setLearnerName(e.target.value); setNameError(""); }}
              placeholder="First name or preferred name"
              className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
            />
            {nameError && (
              <p className="text-xs text-red-500 mt-1">{nameError}</p>
            )}
          </div>

          {/* State */}
          <div className="space-y-1 mb-5">
            <label className="block text-sm font-semibold text-gray-700">
              State Seeking Licensure <span className="text-gray-400 font-normal">(optional)</span>
            </label>
            <select
              value={state}
              onChange={(e) => setState(e.target.value)}
              className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent bg-white"
            >
              <option value="">Select your state</option>
              {US_STATES.map((s) => (
                <option key={s} value={s}>{s}</option>
              ))}
            </select>
            {cutScore !== null && (
              <p className="text-xs text-indigo-600 mt-1">
                Your target passing score: {cutScore} scaled (Praxis 5551)
              </p>
            )}
          </div>

          {/* Exam Date */}
          <div className="space-y-1">
            <label className="block text-sm font-semibold text-gray-700">
              Exam Date <span className="text-gray-400 font-normal">(optional)</span>
            </label>
            <input
              type="date"
              value={examDate}
              onChange={(e) => setExamDate(e.target.value)}
              className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
            />
            {daysUntilExam !== null && (
              <p className="text-xs text-indigo-600 mt-1">
                {daysUntilExam === 0
                  ? "Your exam is today. You are ready."
                  : `${daysUntilExam} day${daysUntilExam === 1 ? "" : "s"} until your exam.`}
              </p>
            )}
          </div>
        </div>

        {/* Save button */}
        <div className="px-6 py-4 flex items-center gap-3">
          <button
            onClick={handleSave}
            className="bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold px-5 py-2.5 rounded-lg transition-colors"
          >
            Save Changes
          </button>
          {saved && (
            <span className="text-sm text-emerald-600 font-medium">
              Saved.
            </span>
          )}
        </div>
      </div>

      {/* Progress Summary Card */}
      <div className="bg-white rounded-2xl border border-gray-200 shadow-sm px-6 py-5">
        <h2 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-4">
          Progress Summary
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          <div className="text-center">
            <p className="text-2xl font-extrabold text-indigo-600 tabular-nums">
              {masteryProfile.totalAttempted}
            </p>
            <p className="text-xs text-gray-500 mt-0.5">Questions Answered</p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-extrabold text-indigo-600 tabular-nums">
              {masteryProfile.totalAttempted > 0
                ? Math.round(masteryProfile.overallPercentage)
                : 0}%
            </p>
            <p className="text-xs text-gray-500 mt-0.5">Overall Accuracy</p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-extrabold text-indigo-600 tabular-nums">
              {totalSessions}
            </p>
            <p className="text-xs text-gray-500 mt-0.5">Sessions Completed</p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-extrabold text-indigo-600 tabular-nums">
              {certCount}
            </p>
            <p className="text-xs text-gray-500 mt-0.5">Certificates Earned</p>
          </div>
        </div>

        {badgesEarned > 0 && (
          <p className="text-xs text-gray-500 text-center mt-4">
            {badgesEarned} badge{badgesEarned === 1 ? "" : "s"} earned
            {examSessions > 0 ? ` and ${examSessions} simulated exam${examSessions === 1 ? "" : "s"} completed` : ""}.
          </p>
        )}
      </div>

      {/* Domain Performance Card */}
      {masteryProfile.domainPerformance.some((d) => d.attempted > 0) && (
        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm px-6 py-5">
          <h2 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-4">
            Domain Performance
          </h2>
          <div className="space-y-3">
            {masteryProfile.domainPerformance.map((dp) => {
              if (dp.attempted === 0) return null;
              const pct = Math.round(dp.percentage);
              const barColor =
                pct >= 80 ? "bg-emerald-500" :
                pct >= 65 ? "bg-indigo-500" :
                pct >= 50 ? "bg-amber-500" : "bg-rose-400";
              return (
                <div key={dp.domain}>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-gray-700 font-medium">{dp.domain}</span>
                    <span className="text-gray-500 tabular-nums">
                      {pct}% ({dp.attempted} answered)
                    </span>
                  </div>
                  <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full ${barColor} transition-all`}
                      style={{ width: `${Math.min(100, pct)}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Danger Zone */}
      <div className="bg-white rounded-2xl border border-red-100 shadow-sm px-6 py-5">
        <h2 className="text-xs font-bold text-red-400 uppercase tracking-widest mb-1">
          Danger Zone
        </h2>
        <p className="text-xs text-gray-500 mb-4">
          Resetting your progress permanently deletes all questions answered, sessions, certificates, and badges. This cannot be undone.
        </p>

        {!showClearConfirm ? (
          <button
            onClick={() => setShowClearConfirm(true)}
            className="text-sm font-semibold text-red-600 hover:text-red-700 border border-red-200 hover:border-red-400 px-4 py-2 rounded-lg transition-colors"
          >
            Reset All Progress
          </button>
        ) : (
          <div className="bg-red-50 border border-red-200 rounded-xl p-4 space-y-3">
            <p className="text-sm font-semibold text-red-700">
              Are you sure? All progress will be permanently deleted.
            </p>
            <div className="flex gap-3">
              <button
                onClick={handleClearConfirmed}
                className="bg-red-600 hover:bg-red-700 text-white text-sm font-semibold px-4 py-2 rounded-lg transition-colors"
              >
                Yes, Reset Everything
              </button>
              <button
                onClick={() => setShowClearConfirm(false)}
                className="text-sm text-gray-600 hover:text-gray-800 border border-gray-200 hover:border-gray-400 px-4 py-2 rounded-lg transition-colors"
              >
                Cancel
          </button>
            </div>
          </div>
        )}
      </div>

      {/* Footer brand */}
      <p className="text-center text-xs text-gray-300 pb-4">
        Praxis 5551 Mastery Lab by VirtualVillageMom Learning Systems
      </p>

    </div>
  );
}
