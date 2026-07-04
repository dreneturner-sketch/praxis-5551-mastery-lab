// src/components/OnboardingScreen.tsx
// Praxis 5551 Mastery Lab — First Launch Onboarding
// A VirtualVillageMom Learning Systems product

"use client";

import React, { useState } from "react";

interface OnboardingScreenProps {
  onComplete: (data: {
    learnerName: string;
    examDate: string | null;
    state: string | null;
  }) => void;
}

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
  "District of Columbia",
];

// Indiana cut score is 155 scaled. Other states shown for context.
const STATE_CUT_SCORES: Record<string, string> = {
  Indiana: "155",
  Alabama: "157",
  Alaska: "155",
  Arizona: "155",
  Arkansas: "157",
  California: "155",
  Colorado: "155",
  Connecticut: "155",
  Delaware: "155",
  Florida: "157",
  Georgia: "157",
  Hawaii: "155",
  Idaho: "155",
  Illinois: "155",
  Iowa: "155",
  Kansas: "155",
  Kentucky: "157",
  Louisiana: "157",
  Maine: "155",
  Maryland: "155",
  Massachusetts: "155",
  Michigan: "155",
  Minnesota: "155",
  Mississippi: "157",
  Missouri: "155",
  Montana: "155",
  Nebraska: "155",
  Nevada: "155",
  "New Hampshire": "155",
  "New Jersey": "155",
  "New Mexico": "155",
  "New York": "155",
  "North Carolina": "157",
  "North Dakota": "155",
  Ohio: "155",
  Oklahoma: "157",
  Oregon: "155",
  Pennsylvania: "155",
  "Rhode Island": "155",
  "South Carolina": "157",
  "South Dakota": "155",
  Tennessee: "157",
  Texas: "157",
  Utah: "155",
  Vermont: "155",
  Virginia: "157",
  Washington: "155",
  "West Virginia": "157",
  Wisconsin: "155",
  Wyoming: "155",
  "District of Columbia": "155",
};

export default function OnboardingScreen({ onComplete }: OnboardingScreenProps) {
  const [learnerName, setLearnerName] = useState("");
  const [examDate, setExamDate] = useState("");
  const [selectedState, setSelectedState] = useState("");
  const [nameError, setNameError] = useState(false);

  const cutScore = selectedState ? STATE_CUT_SCORES[selectedState] : null;

  // Compute today's date string for min attribute
  const today = new Date().toISOString().split("T")[0];

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const trimmedName = learnerName.trim();
    if (!trimmedName) {
      setNameError(true);
      return;
    }
    onComplete({
      learnerName: trimmedName,
      examDate: examDate || null,
      state: selectedState || null,
    });
  }

  return (
    <div className="fixed inset-0 z-50 bg-gradient-to-br from-indigo-950 via-indigo-900 to-violet-900 flex items-center justify-center px-4 py-8 overflow-y-auto">
      <div className="w-full max-w-lg">

        {/* Brand badge */}
        <div className="text-center mb-8">
          <div className="flex justify-center mb-4">
            <img
              src="/mastery-labs-logo.jpg"
              alt="Mastery Labs by VirtualVillageMom Learning Systems"
              className="h-12 w-auto object-contain"
              style={{ filter: "brightness(0) invert(1)" }}
            />
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-white mb-2 leading-tight">
            Praxis 5551 Mastery Lab
          </h1>
          <p className="text-indigo-200 text-sm sm:text-base max-w-sm mx-auto leading-relaxed">
            1,001 questions written to ETS quality standards. Real explanations. Real preparation.
          </p>
        </div>

        {/* Card */}
        <div className="bg-white rounded-2xl shadow-2xl p-6 sm:p-8 space-y-6">

          <div>
            <h2 className="text-lg font-bold text-gray-900 mb-1">Let's get you set up.</h2>
            <p className="text-sm text-gray-500">
              This takes less than a minute. You can update anything later in Settings.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5" noValidate>

            {/* Learner name */}
            <div>
              <label htmlFor="learner-name" className="block text-sm font-semibold text-gray-700 mb-1.5">
                What should we call you? <span className="text-rose-500">*</span>
              </label>
              <input
                id="learner-name"
                type="text"
                value={learnerName}
                onChange={(e) => {
                  setLearnerName(e.target.value);
                  if (nameError) setNameError(false);
                }}
                placeholder="First name or preferred name"
                className={`w-full rounded-xl border px-4 py-3 text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-colors ${
                  nameError ? "border-rose-400 bg-rose-50" : "border-gray-200 bg-white"
                }`}
                autoFocus
                maxLength={50}
              />
              {nameError && (
                <p className="text-xs text-rose-600 mt-1">Please enter your name to continue.</p>
              )}
            </div>

            {/* State */}
            <div>
              <label htmlFor="state-select" className="block text-sm font-semibold text-gray-700 mb-1.5">
                Which state are you seeking licensure in?
                <span className="text-gray-400 font-normal ml-1">(optional)</span>
              </label>
              <select
                id="state-select"
                value={selectedState}
                onChange={(e) => setSelectedState(e.target.value)}
                className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-colors appearance-none"
              >
                <option value="">Select your state</option>
                {US_STATES.map((s) => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
              {cutScore && (
                <p className="text-xs text-indigo-700 bg-indigo-50 border border-indigo-100 rounded-lg px-3 py-2 mt-2">
                  {selectedState} passing score: <strong>{cutScore} scaled</strong> on the Praxis 5551.
                  Your progress dashboard will reflect this target.
                </p>
              )}
            </div>

            {/* Exam date */}
            <div>
              <label htmlFor="exam-date" className="block text-sm font-semibold text-gray-700 mb-1.5">
                When is your exam?
                <span className="text-gray-400 font-normal ml-1">(optional)</span>
              </label>
              <input
                id="exam-date"
                type="date"
                value={examDate}
                min={today}
                onChange={(e) => setExamDate(e.target.value)}
                className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-colors"
              />
              {examDate && (() => {
                const days = Math.ceil(
                  (new Date(examDate + "T12:00:00").getTime() - Date.now()) / (1000 * 60 * 60 * 24)
                );
                if (days <= 0) return null;
                const daily = Math.max(10, Math.ceil(1001 / days));
                return (
                  <p className="text-xs text-indigo-700 bg-indigo-50 border border-indigo-100 rounded-lg px-3 py-2 mt-2">
                    {days} days until your exam. To cover the full question bank, aim for about{" "}
                    <strong>{daily} questions per day</strong>.
                  </p>
                );
              })()}
            </div>

            {/* Submit */}
            <button
              type="submit"
              className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-base py-3.5 rounded-xl transition-colors shadow-sm"
            >
              {learnerName.trim() ? `Start studying, ${learnerName.trim().split(" ")[0]}.` : "Start Studying"}
            </button>

          </form>

          <p className="text-xs text-center text-gray-400">
            Your progress is saved locally on this device. No account required.
          </p>
        </div>

        {/* Footer note */}
        <p className="text-center text-indigo-300 text-xs mt-6">
          Questions built to ETS Praxis 5551 Health Education specifications.
        </p>
      </div>
    </div>
  );
}
