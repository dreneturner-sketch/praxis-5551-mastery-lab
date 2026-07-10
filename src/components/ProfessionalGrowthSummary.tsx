// src/components/ProfessionalGrowthSummary.tsx
// Praxis 5551 Mastery Lab — Post-Exam Mentor-Style Narrative Feedback
// A VirtualVillageMom Learning Systems product

"use client";

import { SessionProgress, MasteryProfile, ContentDomain } from "@/types/quiz";
import { questions } from "@/data/questions";

interface Props {
  session: SessionProgress;
  masteryProfile: MasteryProfile;
  onContinue: () => void;
}

// Per-domain mentor voice templates
const DOMAIN_STRENGTH_PHRASES: Record<ContentDomain, string[]> = {
  "Health Behavior Theory": [
    "consistently selected theory-aligned explanations for behavior change",
    "demonstrated fluency in applying behavioral frameworks to practice settings",
    "recognized the distinction between theory constructs with precision",
  ],
  "Health Education Planning": [
    "selected appropriate planning models and sequenced program steps correctly",
    "identified appropriate needs assessment strategies for varied contexts",
    "matched program goals to appropriate planning frameworks",
  ],
  "Assessment and Evaluation": [
    "correctly distinguished between process and outcome evaluation approaches",
    "identified appropriate evaluation designs for program contexts",
    "applied sound measurement principles to assessment scenarios",
  ],
  "Advocacy and Communication": [
    "selected communication strategies appropriate to diverse audiences",
    "recognized effective advocacy approaches within professional boundaries",
    "distinguished between health literacy levels and matched messaging accordingly",
  ],
  "Administration and Management": [
    "applied sound management principles to program administration scenarios",
    "correctly identified appropriate supervisory and organizational responses",
    "recognized budget and resource allocation priorities in complex scenarios",
  ],
  "Community and Public Health": [
    "identified appropriate community engagement and coalition-building strategies",
    "applied epidemiological reasoning to public health scenarios",
    "correctly prioritized population-level interventions",
  ],
  "Professionalism and Ethics": [
    "consistently applied professional ethics frameworks to challenging scenarios",
    "recognized appropriate professional boundaries and reporting obligations",
    "selected responses that reflect the CHES Code of Ethics",
  ],
  "Health Promotion and Disease Prevention": [
    "consistently selected appropriate disease prevention strategies across varied contexts",
    "demonstrated fluency in applying the FITT principle and nutrition guidelines to health scenarios",
    "recognized the effects of substance use and abuse with precision",
  ],
  "Healthy Relationships and Mental and Emotional Health": [
    "consistently selected appropriate interpersonal communication and refusal skill strategies",
    "demonstrated fluency in applying conflict resolution and mental health principles to scenarios",
    "recognized appropriate responses to abuse and violence prevention situations",
  ],
};

const DOMAIN_OPPORTUNITY_PHRASES: Record<ContentDomain, string> = {
  "Health Behavior Theory":
    "Continue strengthening your ability to distinguish between overlapping theoretical constructs, particularly in scenario-based applications.",
  "Health Education Planning":
    "Focus on the distinctions between planning models and when each is most appropriate for a given community context.",
  "Assessment and Evaluation":
    "Pay close attention to the difference between process and outcome evaluation. This is a high-frequency distinction on the Praxis.",
  "Advocacy and Communication":
    "Practice matching communication strategies to specific audience characteristics and readiness levels.",
  "Administration and Management":
    "Review the distinctions between program management, staff supervision, and organizational policy in complex workplace scenarios.",
  "Community and Public Health":
    "Strengthen your application of epidemiological concepts, particularly rates, risk factors, and community health assessment.",
  "Professionalism and Ethics":
    "Continue reviewing the CHES competencies and Code of Ethics. Scenario-based ethics questions reward careful reasoning over quick pattern-matching.",
  "Health Promotion and Disease Prevention":
    "Review the distinctions between communicable and chronic disease prevention strategies, and practice applying the FITT principle and nutrition guidelines across varied health scenarios.",
  "Healthy Relationships and Mental and Emotional Health":
    "Practice distinguishing between interpersonal communication strategies and refusal skills, and review the signs of abuse and violence along with appropriate prevention responses.",
};

function getDomainPct(domain: ContentDomain, session: SessionProgress): number {
  const domainQIds = new Set(
    questions.filter((q) => q.domain === domain).map((q) => q.id)
  );
  const attempts = session.attempts.filter((a) => domainQIds.has(a.questionId));
  if (attempts.length === 0) return -1;
  return Math.round((attempts.filter((a) => a.isCorrect).length / attempts.length) * 100);
}

function buildNarrative(session: SessionProgress, profile: MasteryProfile): string {
  const pct = session.totalQuestions > 0
    ? Math.round((session.score / session.totalQuestions) * 100)
    : 0;

  const domainResults = (
    [
      "Health Behavior Theory",
      "Health Education Planning",
      "Assessment and Evaluation",
      "Advocacy and Communication",
      "Administration and Management",
      "Community and Public Health",
      "Professionalism and Ethics",
      "Health Promotion and Disease Prevention",
      "Healthy Relationships and Mental and Emotional Health",
    ] as ContentDomain[]
  )
    .map((d) => ({ domain: d, pct: getDomainPct(d, session) }))
    .filter((d) => d.pct >= 0)
    .sort((a, b) => b.pct - a.pct);

  const strongDomains = domainResults.filter((d) => d.pct >= 80);
  const weakDomains = domainResults.filter((d) => d.pct < 65);

  const parts: string[] = [];

  // Opening
  if (pct >= 90) {
    parts.push(
      `This was an exceptional performance. A score of ${pct}% reflects the precision and professional judgment that defines Praxis-ready health educators.`
    );
  } else if (pct >= 78) {
    parts.push(
      `This session reflects solid professional preparation. A score of ${pct}% places you within or above the range required for state licensure in most jurisdictions.`
    );
  } else if (pct >= 65) {
    parts.push(
      `This session shows real progress. A score of ${pct}% indicates a developing command of health education practice. Continued focused study will move you into the passing range.`
    );
  } else {
    parts.push(
      `This session identified important areas for growth. A score of ${pct}% is an honest signal that targeted review, particularly in the domains below, will strengthen your readiness.`
    );
  }

  // Strengths
  if (strongDomains.length > 0) {
    const top = strongDomains[0];
    const phrases = DOMAIN_STRENGTH_PHRASES[top.domain];
    const phrase = phrases[Math.floor(Math.random() * phrases.length)];
    parts.push(
      `You ${phrase}. This level of domain-specific accuracy reflects professional-level thinking.`
    );
    if (strongDomains.length > 1) {
      const others = strongDomains
        .slice(1, 3)
        .map((d) => d.domain)
        .join(" and ");
      parts.push(
        `Your performance in ${others} also demonstrated strong command of the material.`
      );
    }
  }

  // Growth area
  if (weakDomains.length > 0) {
    const weakest = weakDomains[weakDomains.length - 1];
    parts.push(
      `Continue strengthening your work in ${weakest.domain}. ${DOMAIN_OPPORTUNITY_PHRASES[weakest.domain]}`
    );
  }

  // Readiness projection
  const overallDp = profile.domainPerformance;
  const domainsWithData = overallDp.filter((d) => d.attempted >= 10);
  if (domainsWithData.length >= 4 && profile.overallPercentage >= 78) {
    parts.push(
      `Based on your recent performance, you appear well prepared for the Health Behavior Theory and ${strongDomains[0]?.domain ?? "Planning"} portions of the Praxis 5551.`
    );
  }

  return parts.join(" ");
}

function buildExamStrategySummary(session: SessionProgress): string | null {
  const pct = session.totalQuestions > 0
    ? Math.round((session.score / session.totalQuestions) * 100)
    : 0;

  const patterns: string[] = [];

  // Pull exam strategy insights from the specific questions missed
  const missedIds = session.attempts
    .filter((a) => !a.isCorrect)
    .map((a) => a.questionId);
  const missedQs = questions.filter((q) => missedIds.includes(q.id));
  const insightsFromMissed = missedQs
    .filter((q) => q.examStrategyInsight)
    .map((q) => q.examStrategyInsight!)
    .slice(0, 2);

  patterns.push(...insightsFromMissed);

  // Add a general pattern observation based on performance level
  if (pct < 70) {
    patterns.push(
      "ETS scenario questions often describe a situation and ask what the health educator should do FIRST or NEXT. Read each option as a sequence step, not just a correct fact."
    );
  }
  if (pct >= 70 && pct < 85) {
    patterns.push(
      "When two answer choices both seem correct, ask which one addresses the root cause rather than the surface symptom. ETS rewards systemic professional judgment."
    );
  }

  if (patterns.length === 0) return null;
  return patterns.slice(0, 3).join(" ");
}

export default function ProfessionalGrowthSummary({ session, masteryProfile, onContinue }: Props) {
  const narrative = buildNarrative(session, masteryProfile);
  const examStrategy = buildExamStrategySummary(session);
  const pct = session.totalQuestions > 0
    ? Math.round((session.score / session.totalQuestions) * 100)
    : 0;

  // Domains covered in this session with scores
  const domainResults = (
    [
      "Health Behavior Theory",
      "Health Education Planning",
      "Assessment and Evaluation",
      "Advocacy and Communication",
      "Administration and Management",
      "Community and Public Health",
      "Professionalism and Ethics",
      "Health Promotion and Disease Prevention",
      "Healthy Relationships and Mental and Emotional Health",
    ] as ContentDomain[]
  )
    .map((d) => ({ domain: d, pct: getDomainPct(d, session) }))
    .filter((d) => d.pct >= 0)
    .sort((a, b) => b.pct - a.pct);

  // What you strengthened today
  const strengthened = domainResults
    .filter((d) => d.pct >= 70)
    .map((d) => d.domain);

  return (
    <div className="w-full max-w-3xl mx-auto space-y-5">

      {/* Header */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6">
        <div className="mb-2">
          <img
            src="/mastery-labs-logo.jpg"
            alt="Mastery Labs by VirtualVillageMom Learning Systems"
            className="h-10 w-auto object-contain"
          />
        </div>
        <h2 className="text-xl font-bold text-slate-800">Professional Growth Summary</h2>
        <p className="text-sm text-slate-500 mt-1">
          {session.score} / {session.totalQuestions} correct ({pct}%)
          {session.examName ? ` on ${session.examName}` : " in this session"}
        </p>
      </div>

      {/* Narrative */}
      <div className="bg-indigo-50 border border-indigo-100 rounded-2xl p-6">
        <p className="text-xs font-bold text-indigo-600 uppercase tracking-wide mb-3">
          Your Performance Narrative
        </p>
        <p className="text-sm text-indigo-900 leading-relaxed">{narrative}</p>
      </div>

      {/* Domain readiness grid */}
      {domainResults.length > 0 && (
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5">
          <p className="text-xs font-bold text-slate-500 uppercase tracking-wide mb-4">
            Session Readiness by Domain
          </p>
          <div className="space-y-3">
            {domainResults.map((d) => (
              <div key={d.domain}>
                <div className="flex justify-between text-xs font-medium text-slate-600 mb-1">
                  <span className="truncate max-w-[70%]">{d.domain}</span>
                  <span
                    className={`font-bold ${
                      d.pct >= 80
                        ? "text-emerald-600"
                        : d.pct >= 65
                        ? "text-amber-600"
                        : "text-rose-500"
                    }`}
                  >
                    {d.pct}%
                  </span>
                </div>
                <div className="h-2 w-full rounded-full bg-slate-100">
                  <div
                    className={`h-full rounded-full transition-all duration-700 ${
                      d.pct >= 80
                        ? "bg-emerald-500"
                        : d.pct >= 65
                        ? "bg-amber-400"
                        : "bg-rose-400"
                    }`}
                    style={{ width: `${d.pct}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Exam Strategy Summary */}
      {examStrategy && (
        <div className="bg-violet-50 border border-violet-100 rounded-2xl p-5">
          <p className="text-xs font-bold text-violet-700 uppercase tracking-wide mb-2">
            Exam Strategy Insight
          </p>
          <p className="text-sm text-violet-900 leading-relaxed">{examStrategy}</p>
        </div>
      )}

      {/* Today You Strengthened */}
      {strengthened.length > 0 && (
        <div className="bg-emerald-50 border border-emerald-100 rounded-2xl p-5">
          <p className="text-xs font-bold text-emerald-700 uppercase tracking-wide mb-3">
            Today You Strengthened
          </p>
          <ul className="space-y-1.5">
            {strengthened.map((domain) => (
              <li key={domain} className="flex items-center gap-2 text-sm text-emerald-900">
                <span className="text-emerald-500 font-bold">+</span>
                {domain}
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Continue button */}
      <button
        onClick={onContinue}
        className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-xl py-3.5 px-6 transition-colors shadow-sm"
      >
        Return to Dashboard
      </button>
    </div>
  );
}
