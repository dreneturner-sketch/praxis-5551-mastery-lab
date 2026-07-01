// src/types/quiz.ts
// Core TypeScript types for the Praxis 5551 Mastery Lab

export type ContentDomain =
  | "Health Behavior Theory"
  | "Health Education Planning"
  | "Assessment & Evaluation"
  | "Advocacy & Communication"
  | "Administration & Management"
  | "Community & Public Health"
  | "Professionalism & Ethics";

export type Difficulty = "foundational" | "intermediate" | "advanced";

export interface AnswerChoice {
  id: "A" | "B" | "C" | "D";
  text: string;
}

export interface Question {
  id: string;
  domain: ContentDomain;
  difficulty: Difficulty;
  stem: string;
  choices: AnswerChoice[];
  correctAnswer: "A" | "B" | "C" | "D";
  explanation: string;
  rationale: {
    correct: string;
    distractors: Record<"A" | "B" | "C" | "D", string>;
  };
  tags: string[];
}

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
}

export interface DomainPerformance {
  domain: ContentDomain;
  attempted: number;
  correct: number;
  percentage: number;
}

export interface MasteryProfile {
  totalAttempted: number;
  totalCorrect: number;
  overallPercentage: number;
  sessions: SessionProgress[];
  domainPerformance: DomainPerformance[];
  weakDomains: ContentDomain[];
  strongDomains: ContentDomain[];
  lastStudied?: number;
}