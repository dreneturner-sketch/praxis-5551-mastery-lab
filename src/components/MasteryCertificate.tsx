// src/components/MasteryCertificate.tsx
// Praxis 5551 Mastery Lab — Printable Mastery Certificate
// A VirtualVillageMom Learning Systems product

"use client";

import { useState } from "react";
import { EarnedCertificate, CertificateTier } from "@/types/quiz";

interface Props {
  certificates: EarnedCertificate[];
  learnerName?: string;
  onUpdateName?: (name: string) => void;
}

const TIER_CONFIG: Record<CertificateTier, {
  title: string;
  subtitle: string;
  bodyText: string;
  accent: string;
  headerBg: string;
}> = {
  competency: {
    title: "Praxis 5551 Competency Certificate",
    subtitle: "Domain Mastery Achievement",
    bodyText: "has demonstrated domain-level mastery of the competencies assessed on the Praxis 5551 Health Education examination through successful completion of the Mastery Lab learning system.",
    accent: "border-blue-300",
    headerBg: "from-blue-600 to-indigo-700",
  },
  program: {
    title: "Praxis 5551 Mastery Certificate",
    subtitle: "Program Completion",
    bodyText: "has demonstrated mastery of the competencies assessed on the Praxis 5551 Health Education examination through successful completion of the Mastery Lab learning system.",
    accent: "border-indigo-300",
    headerBg: "from-indigo-600 to-violet-700",
  },
  distinction: {
    title: "Praxis 5551 Distinction Certificate",
    subtitle: "Awarded for Exceptional Performance",
    bodyText: "has demonstrated exceptional mastery of the competencies assessed on the Praxis 5551 Health Education examination, achieving outstanding performance across all domains and successfully completing simulated examinations.",
    accent: "border-amber-300",
    headerBg: "from-amber-500 to-amber-700",
  },
};

function formatDate(timestamp: number): string {
  return new Date(timestamp).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

interface CertificateViewProps {
  cert: EarnedCertificate;
  displayName: string;
}

function CertificateView({ cert, displayName }: CertificateViewProps) {
  const config = TIER_CONFIG[cert.tier];
  const topDomains = cert.domainMasteries
    .filter((d) => d.percentage >= 70)
    .sort((a, b) => b.percentage - a.percentage)
    .slice(0, 5);

  function barWidth(pct: number): string {
    return `${Math.round(pct)}%`;
  }

  function barColor(pct: number): string {
    if (pct >= 85) return "#10b981"; // emerald
    if (pct >= 72) return "#3b82f6"; // blue
    if (pct >= 58) return "#f59e0b"; // amber
    return "#f87171";                // rose
  }

  return (
    <div
      className={`certificate-print bg-white border-4 ${config.accent} rounded-2xl overflow-hidden shadow-xl print:shadow-none`}
      style={{ fontFamily: "Georgia, 'Times New Roman', serif" }}
    >
      {/* Header */}
      <div className={`bg-gradient-to-r ${config.headerBg} px-8 py-6 text-center text-white`}>
        <div className="flex justify-center mb-2">
          <img
            src="/mastery-labs-logo.jpg"
            alt="Mastery Labs by VirtualVillageMom Learning Systems"
            className="h-10 w-auto object-contain"
            style={{ filter: "brightness(0) invert(1)" }}
          />
        </div>
        <h1 className="text-2xl font-bold tracking-wide">{config.title}</h1>
        <p className="text-sm text-white/75 mt-1">{config.subtitle}</p>
      </div>

      {/* Body */}
      <div className="px-10 py-8 text-center">
        <p className="text-sm text-gray-500 uppercase tracking-widest font-sans mb-2">
          This certifies that
        </p>
        <p className="certificate-learner-name text-4xl font-bold text-gray-900 mb-4" style={{ fontFamily: "Georgia, serif" }}>
          {displayName || "Praxis 5551 Candidate"}
        </p>
        <p className="text-base text-gray-600 leading-relaxed max-w-xl mx-auto">
          {config.bodyText}
        </p>
      </div>

      {/* Stats row */}
      <div className="grid grid-cols-3 gap-px bg-gray-200 mx-8 rounded-xl overflow-hidden">
        {[
          { label: "Overall Mastery", value: `${cert.overallMastery}%` },
          { label: "Praxis Readiness", value: cert.readinessLabel },
          { label: "Questions Completed", value: cert.questionsCompleted.toLocaleString() },
        ].map((stat) => (
          <div key={stat.label} className="bg-white px-4 py-4 text-center">
            <p className="text-lg font-bold text-gray-800">{stat.value}</p>
            <p className="text-xs text-gray-500 font-sans mt-0.5">{stat.label}</p>
          </div>
        ))}
      </div>

      {/* Domain mastery bars */}
      {topDomains.length > 0 && (
        <div className="mx-8 mt-5 space-y-2">
          <p className="text-xs font-sans font-semibold text-gray-400 uppercase tracking-widest mb-3">
            Domain Mastery
          </p>
          {topDomains.map((d) => (
            <div key={d.domain} className="flex items-center gap-3">
              <span className="text-xs text-gray-600 font-sans w-48 shrink-0 text-right truncate">
                {d.domain}
              </span>
              <div className="flex-1 h-2.5 bg-gray-100 rounded-full overflow-hidden">
                <div
                  className="h-full rounded-full"
                  style={{
                    width: barWidth(d.percentage),
                    backgroundColor: barColor(d.percentage),
                  }}
                />
              </div>
              <span className="text-xs font-bold text-gray-700 font-sans w-8">
                {d.percentage}%
              </span>
            </div>
          ))}
        </div>
      )}

      {/* Footer */}
      <div className="mx-8 mt-6 mb-6 pt-5 border-t border-gray-200 grid grid-cols-2 gap-4 text-xs text-gray-400 font-sans">
        <div>
          <p className="font-semibold text-gray-500">Date Earned</p>
          <p>{formatDate(cert.earnedAt)}</p>
        </div>
        <div className="text-right">
          <p className="font-semibold text-gray-500">Certificate ID</p>
          <p className="font-mono">{cert.certificateId}</p>
        </div>
        <div>
          <p className="font-semibold text-gray-500">Exams Completed</p>
          <p>{cert.examsCompleted}</p>
        </div>
        <div className="text-right">
          <p className="font-semibold text-gray-500">Issuing System</p>
          <p>Praxis 5551 Mastery Lab</p>
        </div>
      </div>
    </div>
  );
}

export default function MasteryCertificate({ certificates, learnerName, onUpdateName }: Props) {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [editingName, setEditingName] = useState(false);
  const [nameInput, setNameInput] = useState(learnerName ?? "");
  const [showNamePrompt, setShowNamePrompt] = useState(!learnerName && certificates.length > 0);

  if (certificates.length === 0) {
    return (
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-8 text-center">
        <p className="text-4xl mb-3">🎓</p>
        <p className="text-lg font-bold text-gray-700 mb-2">No Certificates Earned Yet</p>
        <p className="text-sm text-gray-500 max-w-sm mx-auto leading-relaxed">
          Earn your first Competency Certificate by answering 20+ questions in any domain
          with 80% or higher accuracy. Keep practicing.
        </p>
        <div className="mt-6 bg-gray-50 rounded-xl p-4 text-left">
          <p className="text-xs font-bold text-gray-600 uppercase tracking-wide mb-2">
            Certificate Path
          </p>
          {[
            { tier: "Competency", desc: "80%+ on any domain (20+ questions)" },
            { tier: "Program", desc: "All domains practiced, 75%+ overall" },
            { tier: "Distinction", desc: "90%+ overall + 1 simulated exam" },
          ].map((item) => (
            <div key={item.tier} className="flex items-start gap-2 mb-2">
              <span className="w-2 h-2 rounded-full bg-gray-300 mt-1.5 shrink-0" />
              <div>
                <span className="text-xs font-semibold text-gray-600">{item.tier} Certificate: </span>
                <span className="text-xs text-gray-500">{item.desc}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  const displayName = nameInput.trim() || learnerName || "";
  const selected = certificates[selectedIndex];

  return (
    <div className="space-y-5">

      {/* Name prompt */}
      {showNamePrompt && (
        <div className="no-print bg-indigo-50 border border-indigo-200 rounded-2xl p-5">
          <p className="text-sm font-bold text-indigo-800 mb-1">
            Congratulations! You have earned a Mastery Certificate.
          </p>
          <p className="text-xs text-indigo-600 mb-3">
            Would you like your certificate personalized? Enter your name below. This is optional
            and stored only on your device.
          </p>
          <div className="flex gap-2">
            <input
              type="text"
              value={nameInput}
              onChange={(e) => setNameInput(e.target.value)}
              placeholder="First Name (optional)"
              className="flex-1 text-sm border border-indigo-300 rounded-lg px-3 py-2 bg-white text-gray-800 focus:outline-none focus:ring-2 focus:ring-indigo-400"
            />
            <button
              onClick={() => {
                onUpdateName?.(nameInput.trim());
                setShowNamePrompt(false);
              }}
              className="bg-indigo-600 text-white text-sm font-semibold px-4 py-2 rounded-lg hover:bg-indigo-700 transition-colors"
            >
              Continue
            </button>
            <button
              onClick={() => setShowNamePrompt(false)}
              className="text-sm text-indigo-400 px-3 py-2 hover:text-indigo-600"
            >
              Maybe Later
            </button>
          </div>
        </div>
      )}

      {/* Certificate selector */}
      {certificates.length > 1 && (
        <div className="no-print flex gap-2 flex-wrap">
          {certificates.map((cert, i) => (
            <button
              key={cert.certificateId}
              onClick={() => setSelectedIndex(i)}
              className={`text-xs font-semibold px-3 py-1.5 rounded-lg border transition-colors ${
                i === selectedIndex
                  ? "bg-indigo-600 text-white border-indigo-600"
                  : "bg-white text-gray-600 border-gray-200 hover:border-indigo-300"
              }`}
            >
              {cert.tier.charAt(0).toUpperCase() + cert.tier.slice(1)} Certificate
            </button>
          ))}
        </div>
      )}

      {/* Print root wrapper — targeted by @media print CSS */}
      <div id="certificate-print-root">
        <CertificateView cert={selected} displayName={displayName} />
      </div>

      {/* Actions */}
      <div className="flex gap-3 flex-wrap no-print">
        <button
          onClick={() => window.print()}
          className="flex-1 min-w-[140px] bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-xl py-3 px-5 transition-colors text-sm shadow-sm"
        >
          Print Certificate
        </button>
        <button
          onClick={() => setEditingName(true)}
          className="flex-1 min-w-[140px] bg-white hover:bg-gray-50 text-gray-700 font-semibold rounded-xl py-3 px-5 border border-gray-200 transition-colors text-sm"
        >
          Edit Name
        </button>
      </div>

      {/* Inline name editor */}
      {editingName && (
        <div className="no-print bg-gray-50 border border-gray-200 rounded-xl p-4 flex gap-2">
          <input
            type="text"
            value={nameInput}
            onChange={(e) => setNameInput(e.target.value)}
            placeholder="Enter your name for the certificate"
            className="flex-1 text-sm border border-gray-300 rounded-lg px-3 py-2 bg-white text-gray-800 focus:outline-none focus:ring-2 focus:ring-indigo-400"
          />
          <button
            onClick={() => {
              onUpdateName?.(nameInput.trim());
              setEditingName(false);
            }}
            className="bg-indigo-600 text-white text-sm font-semibold px-4 py-2 rounded-lg hover:bg-indigo-700"
          >
            Save
          </button>
        </div>
      )}
    </div>
  );
}
