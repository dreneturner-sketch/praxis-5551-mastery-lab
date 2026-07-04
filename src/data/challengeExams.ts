// src/data/challengeExams.ts
// Praxis 5551 Mastery Lab — Challenge Exam Definitions
// A VirtualVillageMom Learning Systems product
//
// Each exam: 120 questions (53 challenge-tier + 67 advanced-tier per exam)
// Domain distribution mirrors the official ETS Praxis 5551 blueprint.
// Questions are non-overlapping across all 5 exams.
// Goal: overlearning — when the real ETS item appears, it feels easier by comparison.

import { Exam } from "@/types/quiz";

const CHALLENGE_EXAM_1: string[] = [
  "HBT-068","HBT-025","HBT-071","HBT-138","HBT-118","HBT-116","HBT-127","HBT-075","HBT-134","HBT-106","HBT-010","HBT-040","HBT-067","HBT-113","HBT-065","HBT-024","HBT-088",
  "HEP-084","HEP-010","HEP-102","HEP-068","HEP-130","HEP-142","HEP-141","HEP-139","HEP-035","HEP-140","HEP-062","HEP-091","HEP-078","HEP-113","HEP-125","HEP-061","HEP-133","HEP-103","HEP-081",
  "AE-009","AE-111","AE-109","AE-038","AE-126","AE-104","AE-131","AE-049","AE-132","AE-031","AE-136","AE-035","AE-118","AE-134","AE-083","AE-062","AE-048",
  "AC-055","AC-048","AC-066","AC-075","AC-119","AC-124","AC-099","AC-101","AC-086","AC-098","AC-012","AC-109","AC-018","AC-058","AC-084","AC-095",
  "AM-050","AM-110","AM-020","AM-115","AM-054","AM-079","AM-127","AM-040","AM-135","AM-140","AM-126","AM-006","AM-028","AM-121","AM-024","AM-101","AM-058",
  "CPH-140","CPH-065","CPH-023","CPH-114","CPH-112","CPH-108","CPH-043","CPH-111","CPH-126","CPH-048","CPH-087","CPH-076","CPH-015","CPH-083","CPH-103","CPH-095","CPH-045","CPH-137","CPH-121",
  "PE-079","PE-016","PE-138","PE-141","PE-100","PE-124","PE-101","PE-057","PE-065","PE-069","PE-050","PE-081","PE-137","PE-010","PE-120",
];

const CHALLENGE_EXAM_2: string[] = [
  "HBT-033","HBT-131","HBT-109","HBT-124","HBT-114","HBT-102","HBT-081","HBT-135","HBT-139","HBT-122","HBT-101","HBT-029","HBT-038","HBT-099","HBT-006","HBT-060","HBT-128",
  "HEP-104","HEP-045","HEP-126","HEP-038","HEP-122","HEP-116","HEP-136","HEP-005","HEP-111","HEP-079","HEP-083","HEP-018","HEP-048","HEP-086","HEP-009","HEP-053","HEP-055","HEP-075","HEP-004",
  "AE-096","AE-142","AE-122","AE-029","AE-044","AE-084","AE-075","AE-037","AE-099","AE-081","AE-064","AE-060","AE-105","AE-058","AE-129","AE-123","AE-028",
  "AC-134","AC-136","AC-096","AC-123","AC-070","AC-016","AC-108","AC-118","AC-045","AC-033","AC-072","AC-015","AC-132","AC-103","AC-077","AC-120",
  "AM-084","AM-102","AM-089","AM-025","AM-112","AM-131","AM-014","AM-032","AM-042","AM-075","AM-011","AM-077","AM-142","AM-128","AM-080","AM-138","AM-027",
  "CPH-131","CPH-143","CPH-013","CPH-050","CPH-102","CPH-133","CPH-036","CPH-067","CPH-021","CPH-089","CPH-032","CPH-054","CPH-056","CPH-141","CPH-124","CPH-101","CPH-040","CPH-053","CPH-132",
  "PE-070","PE-095","PE-118","PE-046","PE-106","PE-112","PE-133","PE-107","PE-024","PE-022","PE-012","PE-108","PE-114","PE-035","PE-072",
];

const CHALLENGE_EXAM_3: string[] = [
  "HBT-137","HBT-120","HBT-087","HBT-111","HBT-107","HBT-129","HBT-140","HBT-126","HBT-132","HBT-142","HBT-119","HBT-070","HBT-058","HBT-079","HBT-073","HBT-110","HBT-032",
  "HEP-100","HEP-120","HEP-124","HEP-064","HEP-015","HEP-128","HEP-050","HEP-115","HEP-066","HEP-031","HEP-040","HEP-028","HEP-093","HEP-058","HEP-023","HEP-127","HEP-105","HEP-121","HEP-117",
  "AE-100","AE-053","AE-020","AE-137","AE-135","AE-120","AE-128","AE-006","AE-095","AE-013","AE-071","AE-090","AE-101","AE-088","AE-072","AE-114","AE-056",
  "AC-093","AC-130","AC-131","AC-100","AC-079","AC-126","AC-102","AC-122","AC-052","AC-063","AC-129","AC-112","AC-111","AC-028","AC-115","AC-105",
  "AM-118","AM-094","AM-066","AM-007","AM-120","AM-100","AM-038","AM-082","AM-093","AM-016","AM-111","AM-125","AM-132","AM-106","AM-036","AM-018","AM-119",
  "CPH-017","CPH-125","CPH-142","CPH-100","CPH-086","CPH-092","CPH-075","CPH-107","CPH-078","CPH-009","CPH-080","CPH-019","CPH-042","CPH-134","CPH-105","CPH-135","CPH-123","CPH-064","CPH-016",
  "PE-143","PE-102","PE-105","PE-074","PE-115","PE-139","PE-116","PE-033","PE-052","PE-085","PE-099","PE-117","PE-059","PE-127","PE-125",
];

const CHALLENGE_EXAM_4: string[] = [
  "HBT-105","HBT-098","HBT-143","HBT-133","HBT-020","HBT-007","HBT-141","HBT-121","HBT-048","HBT-112","HBT-108","HBT-092","HBT-055","HBT-125","HBT-123","HBT-080","HBT-117",
  "HEP-110","HEP-090","HEP-112","HEP-114","HEP-073","HEP-134","HEP-138","HEP-036","HEP-044","HEP-057","HEP-088","HEP-123","HEP-119","HEP-108","HEP-072","HEP-014","HEP-101","HEP-008","HEP-135",
  "AE-124","AE-015","AE-140","AE-115","AE-059","AE-107","AE-117","AE-121","AE-067","AE-026","AE-112","AE-022","AE-116","AE-004","AE-008","AE-125","AE-066",
  "AC-082","AC-106","AC-043","AC-104","AC-035","AC-030","AC-140","AC-114","AC-125","AC-005","AC-026","AC-107","AC-061","AC-068","AC-090","AC-041",
  "AM-139","AM-029","AM-134","AM-105","AM-143","AM-129","AM-122","AM-047","AM-049","AM-068","AM-104","AM-070","AM-098","AM-086","AM-052","AM-022","AM-053",
  "CPH-127","CPH-116","CPH-119","CPH-122","CPH-106","CPH-060","CPH-096","CPH-003","CPH-118","CPH-113","CPH-059","CPH-073","CPH-058","CPH-120","CPH-139","CPH-093","CPH-063","CPH-069","CPH-011",
  "PE-130","PE-136","PE-132","PE-110","PE-135","PE-119","PE-061","PE-128","PE-083","PE-123","PE-004","PE-129","PE-040","PE-078","PE-020",
];

const CHALLENGE_EXAM_5: string[] = [
  "HBT-042","HBT-046","HBT-061","HBT-093","HBT-096","HBT-100","HBT-016","HBT-050","HBT-130","HBT-084","HBT-044","HBT-095","HBT-097","HBT-085","HBT-035","HBT-053","HBT-018",
  "HEP-096","HEP-024","HEP-107","HEP-132","HEP-019","HEP-106","HEP-143","HEP-098","HEP-129","HEP-095","HEP-021","HEP-070","HEP-042","HEP-109","HEP-137","HEP-099","HEP-013","HEP-032","HEP-131",
  "AE-113","AE-070","AE-092","AE-133","AE-143","AE-102","AE-080","AE-130","AE-014","AE-010","AE-108","AE-077","AE-079","AE-138","AE-098","AE-103","AE-119",
  "AC-020","AC-113","AC-024","AC-128","AC-059","AC-088","AC-110","AC-047","AC-092","AC-009","AC-074","AC-022","AC-139","AC-054","AC-143","AC-117",
  "AM-060","AM-107","AM-124","AM-045","AM-141","AM-071","AM-137","AM-103","AM-056","AM-013","AM-130","AM-062","AM-136","AM-108","AM-117","AM-116","AM-114",
  "CPH-110","CPH-129","CPH-138","CPH-104","CPH-081","CPH-136","CPH-070","CPH-090","CPH-072","CPH-128","CPH-007","CPH-005","CPH-025","CPH-030","CPH-115","CPH-034","CPH-046","CPH-099","CPH-038",
  "PE-121","PE-098","PE-091","PE-122","PE-142","PE-103","PE-028","PE-038","PE-087","PE-007","PE-093","PE-111","PE-126","PE-031","PE-096",
];

export const challengeExams: Exam[] = [
  {
    id: "challenge-exam-1",
    number: 1,
    name: "Challenge Exam 1: Advanced Foundations",
    description:
      "53 challenge-tier items plus 67 advanced items. Questions exceed real Praxis difficulty so that the actual exam feels manageable by comparison. Domain distribution mirrors the official ETS blueprint.",
    timeLimitMinutes: 120,
    mode: "challenge",
    domainDistribution: {
      "Health Behavior Theory": 17,
      "Health Education Planning": 19,
      "Assessment and Evaluation": 17,
      "Advocacy and Communication": 16,
      "Administration and Management": 17,
      "Community and Public Health": 19,
      "Professionalism and Ethics": 15,
    },
    questionIds: CHALLENGE_EXAM_1,
  },
  {
    id: "challenge-exam-2",
    number: 2,
    name: "Challenge Exam 2: Applied Rigor",
    description:
      "53 challenge-tier items plus 67 advanced items. Scenario-heavy, professional judgment focus. Every question requires application — not recall. Blueprint-aligned.",
    timeLimitMinutes: 120,
    mode: "challenge",
    domainDistribution: {
      "Health Behavior Theory": 17,
      "Health Education Planning": 19,
      "Assessment and Evaluation": 17,
      "Advocacy and Communication": 16,
      "Administration and Management": 17,
      "Community and Public Health": 19,
      "Professionalism and Ethics": 15,
    },
    questionIds: CHALLENGE_EXAM_2,
  },
  {
    id: "challenge-exam-3",
    number: 3,
    name: "Challenge Exam 3: Integrated Mastery",
    description:
      "53 challenge-tier items plus 67 advanced items. Cross-domain integration and nuanced distractors demand expert-level discrimination. Blueprint-aligned.",
    timeLimitMinutes: 120,
    mode: "challenge",
    domainDistribution: {
      "Health Behavior Theory": 17,
      "Health Education Planning": 19,
      "Assessment and Evaluation": 17,
      "Advocacy and Communication": 16,
      "Administration and Management": 17,
      "Community and Public Health": 19,
      "Professionalism and Ethics": 15,
    },
    questionIds: CHALLENGE_EXAM_3,
  },
  {
    id: "challenge-exam-4",
    number: 4,
    name: "Challenge Exam 4: Expert Judgment",
    description:
      "53 challenge-tier items plus 67 advanced items. Emphasizes ethics, policy interpretation, and program evaluation under ambiguous conditions. Blueprint-aligned.",
    timeLimitMinutes: 120,
    mode: "challenge",
    domainDistribution: {
      "Health Behavior Theory": 17,
      "Health Education Planning": 19,
      "Assessment and Evaluation": 17,
      "Advocacy and Communication": 16,
      "Administration and Management": 17,
      "Community and Public Health": 19,
      "Professionalism and Ethics": 15,
    },
    questionIds: CHALLENGE_EXAM_4,
  },
  {
    id: "challenge-exam-5",
    number: 5,
    name: "Challenge Exam 5: Peak Performance",
    description:
      "53 challenge-tier items plus 67 advanced items. The final and most demanding challenge exam. Completing this at passing-level signals full exam readiness. Blueprint-aligned.",
    timeLimitMinutes: 120,
    mode: "challenge",
    domainDistribution: {
      "Health Behavior Theory": 17,
      "Health Education Planning": 19,
      "Assessment and Evaluation": 17,
      "Advocacy and Communication": 16,
      "Administration and Management": 17,
      "Community and Public Health": 19,
      "Professionalism and Ethics": 15,
    },
    questionIds: CHALLENGE_EXAM_5,
  },
];
