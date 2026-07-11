// src/components/ReadinessDashboard.tsx
// Praxis 5551 Mastery Lab — Professional Readiness Panel
// A VirtualVillageMom Learning Systems product

"use client";

import { ReadinessSnapshot, MasteryLevel, DiagnosticResult, ContentDomain } from "@/types/quiz";

interface Props {
  readiness: ReadinessSnapshot;
  learnerName?: string;
  diagnosticResult?: DiagnosticResult;
  domainReadiness?: { domain: ContentDomain; percentage: number }[];
}

const MASTERY_LEVEL_ORDER: MasteryLevel[] = [
  "Novice", "Developing", "Proficient", "Advanced", "Praxis Ready", "Mastery",
];

function masteryColor(level: MasteryLevel): string {
  const colors: Record<MasteryLevel, string> = {
    "Novice":       "bg-gray-100 text-gray-600 border-gray-200",
    "Developing":   "bg-sky-100 text-sky-700 border-sky-200",
    "Proficient":   "bg-blue-100 text-blue-700 border-blue-200",
    "Advanced":     "bg-violet-100 text-violet-700 border-violet-200",
    "Praxis Ready": "bg-emerald-100 text-emerald-700 border-emerald-200",
    "Mastery":      "bg-amber-100 text-amber-700 border-amber-200",
  };
  return colors[level];
}

function readinessBg(score: number): string {
  if (score >= 85) return "from-emerald-500 to-emerald-600";
  if (score >= 72) return "from-blue-500 to-blue-600";
  if (score >= 58) return "from-amber-500 to-amber-600";
  return "from-rose-500 to-rose-600";
}

function probColor(prob: string): string {
  if (prob === "High")     return "text-emerald-600 bg-emerald-50 border-emerald-200";
  if (prob === "Moderate") return "text-amber-600 bg-amber-50 border-amber-200";
  if (prob === "Low")      return "text-rose-600 bg-rose-50 border-rose-200";
  return "text-gray-500 bg-gray-50 border-gray-200";
}

function domainBarColor(pct: number): string {
  if (pct >= 85) return "bg-emerald-500";
  if (pct >= 72) return "bg-blue-500";
  if (pct >= 58) return "bg-amber-400";
  return "bg-rose-400";
}

export default function ReadinessDashboard({ readiness, learnerName, diagnosticResult, domainReadiness }: Props) {
  const greeting = learnerName ? `${learnerName}'s ` : "";
  const levelIndex = MASTERY_LEVEL_ORDER.indexOf(readiness.masteryLevel);

  return (
    <div className="space-y-5">

      {/* Hero readiness card */}
      <div className={`bg-gradient-to-br ${readinessBg(readiness.overallReadiness)} rounded-2xl p-6 text-white shadow-md`}>
        <p className="text-sm font-semibold text-white/80 uppercase tracking-widest mb-1">
          {greeting}Praxis Readiness
        </p>
        <div className="flex items-end gap-4">
          <p className="text-7xl font-extrabold tabular-nums leading-none">
            {readiness.overallReadiness}%
          </p>
          <div className="pb-2">
            <p className="text-xl font-bold">{readiness.readinessLabel}</p>
            <p className="text-sm text-white/75 mt-0.5">Overall readiness score</p>
          </div>
        </div>

        {/* Mastery level progress */}
        <div className="mt-5">
          <div className="flex justify-between mb-2">
            {MASTERY_LEVEL_ORDER.map((level, i) => (
              <div key={level} className="flex flex-col items-center gap-1">
                <div className={`w-3 h-3 rounded-full border-2 ${
                  i <= levelIndex
                    ? "bg-white border-white"
                    : "bg-transparent border-white/40"
                }`} />
                <span className={`text-xs hidden sm:block ${
                  i <= levelIndex ? "text-white font-semibold" : "text-white/40"
                }`}>
                  {level}
                </span>
              </div>
            ))}
          </div>
          <div className="relative h-1.5 bg-white/20 rounded-full overflow-hidden">
            <div
              className="absolute inset-y-0 left-0 bg-white rounded-full transition-all duration-700"
              style={{ width: `${((levelIndex + 1) / MASTERY_LEVEL_ORDER.length) * 100}%` }}
            />
          </div>
          <p className="text-center text-xs text-white/70 mt-2">
            Current level: <span className="font-bold text-white">{readiness.masteryLevel}</span>
          </p>
        </div>
      </div>

      {/* Baseline vs. now comparison */}
      {diagnosticResult && (
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5">
          <div className="flex items-center justify-between mb-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-indigo-500">
                Baseline vs. Now
              </p>
              <p className="text-sm text-gray-500 mt-0.5">
                Since your diagnostic on{" "}
                {new Date(diagnosticResult.dateTaken).toLocaleDateString(undefined, { month: "short", day: "numeric", year: "numeric" })}
              </p>
            </div>
          </div>

          {/* Overall comparison bar */}
          <div className="space-y-3 mb-5">
            <div className="flex justify-between text-xs text-gray-600 font-medium">
              <span>Overall readiness</span>
              <span>
                <span className="text-indigo-600">{diagnosticResult.projectedReadiness}%</span>
                <span className="text-gray-400 mx-1">→</span>
                <span className="text-emerald-600 font-bold">{readiness.overallReadiness}%</span>
                <span className={`ml-2 font-bold ${readiness.overallReadiness >= diagnosticResult.projectedReadiness ? "text-emerald-600" : "text-rose-500"}`}>
                  ({readiness.overallReadiness >= diagnosticResult.projectedReadiness ? "+" : ""}{readiness.overallReadiness - diagnosticResult.projectedReadiness} pts)
                </span>
              </span>
            </div>
            <div className="relative h-3 bg-gray-100 rounded-full overflow-hidden">
              <div className="absolute inset-y-0 left-0 bg-indigo-300 rounded-full" style={{ width: `${Math.min(diagnosticResult.projectedReadiness, 100)}%` }} />
              <div className="absolute inset-y-0 left-0 bg-emerald-500 rounded-full" style={{ width: `${Math.min(readiness.overallReadiness, 100)}%` }} />
            </div>
          </div>

          {/* Per-domain comparison */}
          {domainReadiness && domainReadiness.length > 0 && (
            <div className="space-y-2.5 pt-4 border-t border-slate-100">
              <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1">By category</p>
              {diagnosticResult.domainBreakdown.map((d) => {
                const current = domainReadiness.find((x) => x.domain === d.domain);
                const currPct = current ? current.percentage : 0;
                const delta = currPct - d.percentage;
                return (
                  <div key={d.domain} className="space-y-1">
                    <div className="flex justify-between items-center text-xs text-gray-600">
                      <span className="font-medium pr-2">{d.domain}</span>
                      <span className="whitespace-nowrap">
                        <span className="text-indigo-500">{d.percentage}%</span>
                        <span className="text-gray-400 mx-1">→</span>
                        <span className="text-gray-800 font-semibold">{currPct}%</span>
                        {delta !== 0 && (
                          <span className={`ml-2 font-bold ${delta > 0 ? "text-emerald-600" : "text-rose-500"}`}>
                            {delta > 0 ? "+" : ""}{delta}
                          </span>
                        )}
                      </span>
                    </div>
                    <div className="w-full bg-gray-100 rounded-full h-1.5 overflow-hidden">
                      <div className="h-full rounded-full bg-emerald-500" style={{ width: `${Math.min(currPct, 100)}%` }} />
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* Pass probability + mastery level badges */}
      <div className="grid grid-cols-2 gap-3">
        <div className={`rounded-xl border p-4 text-center ${probColor(readiness.passProbability)}`}>
          <p className="text-xs font-semibold uppercase tracking-wide opacity-70 mb-1">
            Pass Probability
          </p>
          <p className="text-lg font-bold">{readiness.passProbability}</p>
        </div>
        <div className={`rounded-xl border p-4 text-center ${masteryColor(readiness.masteryLevel)}`}>
          <p className="text-xs font-semibold uppercase tracking-wide opacity-70 mb-1">
            Mastery Level
          </p>
          <p className="text-lg font-bold">{readiness.masteryLevel}</p>
        </div>
      </div>

      {/* Domain readiness bars */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
        <h3 className="text-sm font-bold text-gray-700 uppercase tracking-wide mb-4">
          Professional Readiness by Domain
        </h3>
        <div className="space-y-4">
          {readiness.domainReadiness
            .slice()
            .sort((a, b) => b.percentage - a.percentage)
            .map((d) => (
              <div key={d.domain}>
                <div className="flex justify-between items-center mb-1">
                  <span className="text-xs font-medium text-gray-700 truncate max-w-[60%]">
                    {d.domain}
                  </span>
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-gray-400">{d.attempted} q</span>
                    <span className={`text-xs font-semibold px-2 py-0.5 rounded-full border ${masteryColor(d.masteryLevel)}`}>
                      {d.readinessLabel}
                    </span>
                    <span className="text-xs font-bold text-gray-700 w-10 text-right">
                      {d.percentage}%
                    </span>
                  </div>
                </div>
                <div className="h-2.5 w-full rounded-full bg-gray-100">
                  <div
                    className={`h-full rounded-full transition-all duration-700 ${domainBarColor(d.percentage)}`}
                    style={{ width: `${d.percentage}%` }}
                  />
                </div>
              </div>
            ))}
        </div>
      </div>

      {/* Today's Win + Opportunity */}
      <div className="grid gap-3 sm:grid-cols-2">
        <div className="bg-emerald-50 border border-emerald-100 rounded-2xl p-5">
          <p className="text-xs font-bold text-emerald-700 uppercase tracking-wide mb-2">
            Today's Biggest Win
          </p>
          <p className="text-sm text-emerald-900 leading-relaxed">
            {readiness.todaysWin}
          </p>
        </div>
        <div className="bg-amber-50 border border-amber-100 rounded-2xl p-5">
          <p className="text-xs font-bold text-amber-700 uppercase tracking-wide mb-2">
            Today's Biggest Opportunity
          </p>
          <p className="text-sm text-amber-900 leading-relaxed">
            {readiness.todaysOpportunity}
          </p>
        </div>
      </div>

    </div>
  );
}
