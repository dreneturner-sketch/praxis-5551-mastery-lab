// src/types/quiz.ts
// Praxis 5551 Mastery Lab — TypeScript Types
// A VirtualVillageMom Learning Systems product

export type Difficulty = "foundational" | "intermediate" | "advanced" | "challenge";

export type ContentDomain =
  | "Health Education as a Discipline"
  | "Health Promotion and Disease Prevention"
  | "Healthy Relationships and Mental and Emotional Health"
  | "Community Health and Advocacy"
  | "Health Education Pedagogy";

export type ExamMode = "standard" | "challenge" | "confidence" | "diagnostic";

// ---------------------------------------------------------------------------
// Mastery Levels
// ---------------------------------------------------------------------------

export type MasteryLevel =
  | "Novice"
  | "Developing"
  | "Proficient"
  | "Advanced"
  | "Praxis Ready"
  | "Mastery";

// ---------------------------------------------------------------------------
// Badges
// ---------------------------------------------------------------------------

export interface Badge {
  id: string;
  label: string;           // e.g. "Theory Specialist"
  description: string;     // e.g. "Answered 50+ Health Behavior Theory questions correctly"
  domain?: ContentDomain;  // domain badge, or undefined for general badges
  earnedAt?: number;       // timestamp when earned; undefined = locked
}

// ---------------------------------------------------------------------------
// Streaks
// ---------------------------------------------------------------------------

export interface Streak {
  id: string;
  label: string;           // e.g. "50 Theory Questions Correct in a Row"
  domain?: ContentDomain;
  count: number;           // current streak value
  target: number;          // target to earn the streak badge
  earnedAt?: number;
}

// ---------------------------------------------------------------------------
// Certificate tiers
// ---------------------------------------------------------------------------

export type CertificateTier =
  | "competency"   // one domain at 80%+ across 20+ questions
  | "program"      // all domains attempted, overall >= 75%
  | "distinction"; // overall >= 90% + at least one simulated exam completed

export interface EarnedCertificate {
  tier: CertificateTier;
  earnedAt: number;
  overallMastery: number;
  readinessLabel: string;
  questionsCompleted: number;
  examsCompleted: number;
  certificateId: string;
  learnerName?: string;
  domainMasteries: { domain: ContentDomain; percentage: number }[];
}

// ---------------------------------------------------------------------------
// Diagnostic Baseline
// ---------------------------------------------------------------------------

export interface DiagnosticDomainBreakdown {
  domain: ContentDomain;
  attempted: number;
  correct: number;
  percentage: number;
}

export interface DiagnosticResult {
  dateTaken: number;            // timestamp when the diagnostic was completed
  totalQuestions: number;
  correct: number;
  percentage: number;           // 0-100
  projectedReadiness: number;  // 0-100, blueprint-weighted projected Praxis readiness
  readinessLabel: string;      // e.g. "Early Stage", "Building Foundation"
  domainBreakdown: DiagnosticDomainBreakdown[];
  questionIds: string[];        // the exact questions presented
}

// ---------------------------------------------------------------------------
// Readiness
// ---------------------------------------------------------------------------

export interface DomainReadiness {
  domain: ContentDomain;
  percentage: number;
  attempted: number;
  readinessLabel: string;
  masteryLevel: MasteryLevel;
}

export interface ReadinessSnapshot {
  overallReadiness: number;       // 0-100 weighted score
  readinessLabel: string;         // "Ready to Test" | "Almost Ready" | etc.
  passProbability: "High" | "Moderate" | "Low" | "Insufficient Data";
  masteryLevel: MasteryLevel;
  domainReadiness: DomainReadiness[];
  todaysWin: string;
  todaysOpportunity: string;
}

// ---------------------------------------------------------------------------
// Question
// ---------------------------------------------------------------------------

export interface Question {
  id: string;
  domain: ContentDomain;
  difficulty: Difficulty;
  stem: string;
  choices: {
    A: string;
    B: string;
    C: string;
    D: string;
  };
  correctAnswer: "A" | "B" | "C" | "D";
  explanation: string;
  professionalInsight?: string;   // shown on challenging/application questions
  examStrategyInsight?: string;   // ETS pattern notes
  rationale: {
    correct: string;
    distractors: Partial<Record<"A" | "B" | "C" | "D", string>>;
  };
  tags?: string[];
}

// ---------------------------------------------------------------------------
// Exam
// ---------------------------------------------------------------------------

export interface Exam {
  id: string;
  number: number;
  name: string;
  description: string;
  timeLimitMinutes: number;
  mode: ExamMode;
  domainDistribution: Record<string, number>;
  questionIds: string[];
}

// ---------------------------------------------------------------------------
// Session & Attempts
// ---------------------------------------------------------------------------

export interface QuestionAttempt {
  questionId: string;
  selectedAnswer: "A" | "B" | "C" | "D";
  isCorrect: boolean;
  timestamp: number;
}

export interface SessionProgress {
  sessionId: string;
  startedAt: number;
  completedAt?: number;
  attempts: QuestionAttempt[];
  score: number;
  totalQuestions: number;
  examId?: string;
  examName?: string;
  examMode?: ExamMode;
}

// ---------------------------------------------------------------------------
// Mastery & Performance
// ---------------------------------------------------------------------------

export interface DomainPerformance {
  domain: ContentDomain;
  attempted: number;
  correct: number;
  percentage: number;
}

export interface DomainTrend {
  domain: ContentDomain;
  sessionId: string;
  timestamp: number;
  percentage: number;
  attempted: number;
}

export interface SpacedRepEntry {
  questionId: string;
  domain: ContentDomain;
  lastMissed: number;
  nextReview: number;
  intervalDays: number;
  missCount: number;
}

export interface MasteryProfile {
  totalAttempted: number;
  totalCorrect: number;
  overallPercentage: number;
  sessions: SessionProgress[];
  domainPerformance: DomainPerformance[];
  domainTrends: DomainTrend[];
  spacedRepQueue: SpacedRepEntry[];
  weakDomains: ContentDomain[];
  strongDomains: ContentDomain[];
  masteredDomains: ContentDomain[];
  badges: Badge[];
  streaks: Streak[];
  earnedCertificates: EarnedCertificate[];
  learnerName?: string;
  examDate?: string;
  state?: string;
  lastStudied?: number;
  diagnosticResult?: DiagnosticResult; // one-time baseline; does NOT feed into sessions/stats
}
