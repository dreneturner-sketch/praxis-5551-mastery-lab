// src/data/questions.ts
// Praxis 5551 Mastery Lab — refined 300-question foundation bank
// A VirtualVillageMom Learning Systems product

import { Question } from "@/types/quiz";

export const questions: Question[] = [
  {
    id: "HBT-001",
    domain: "Health Behavior Theory",
    difficulty: "advanced",
    stem: "community coalition educators working on diabetes prevention find that older adults understand the health risk but doubt they can perform the recommended behavior when peers or family members pressure them. Which strategy would BEST address the primary theoretical barrier?",
    choices: [
      { id: "A", text: "Skill practice with feedback to build self-efficacy" },
      { id: "B", text: "Additional statistics about disease severity" },
      { id: "C", text: "A description of national surveillance systems" },
      { id: "D", text: "A summary of program budget categories" },
    ],
    correctAnswer: "A",
    explanation:
      "The barrier is confidence in performing the behavior under pressure; practice with feedback builds self-efficacy.",
    rationale: {
      correct:
        "The barrier is confidence in performing the behavior under pressure; practice with feedback builds self-efficacy.",
      distractors: {
        A: "",
        B: "Risk statistics may address severity or knowledge, but the stem says the audience already understands the risk.",
        C: "Surveillance systems do not build confidence or skill.",
        D: "Budget categories are unrelated to the behavior-change barrier.",
      },
    },
    tags: ["self-efficacy", "Social Cognitive Theory"],
  },

  {
    id: "HBT-002",
    domain: "Health Behavior Theory",
    difficulty: "advanced",
    stem: "In a university wellness center campaign on nutrition education, participants say the recommended action is important but too expensive, embarrassing, or difficult to access. Which Health Belief Model construct should the educator address first?",
    choices: [
      { id: "A", text: "Perceived barriers" },
      { id: "B", text: "Perceived severity" },
      { id: "C", text: "Perceived susceptibility" },
      { id: "D", text: "Perceived benefits" },
    ],
    correctAnswer: "A",
    explanation:
      "The audience is blocked by obstacles to action, which are perceived barriers.",
    rationale: {
      correct:
        "The audience is blocked by obstacles to action, which are perceived barriers.",
      distractors: {
        A: "",
        B: "Severity concerns seriousness, not obstacles.",
        C: "Susceptibility concerns personal likelihood, not access or embarrassment.",
        D: "Benefits are not the main issue because the action is already valued.",
      },
    },
    tags: ["Health Belief Model", "perceived barriers"],
  },

  {
    id: "HBT-003",
    domain: "Health Behavior Theory",
    difficulty: "intermediate",
    stem: "A participant in a mental health referral program says, 'I know I should change, and I am thinking seriously about it, but I am not ready to start this month.' Which Transtheoretical Model stage is represented?",
    choices: [
      { id: "A", text: "Contemplation" },
      { id: "B", text: "Precontemplation" },
      { id: "C", text: "Action" },
      { id: "D", text: "Maintenance" },
    ],
    correctAnswer: "A",
    explanation:
      "The participant is aware of the need for change and is considering it, but has not committed to immediate action.",
    rationale: {
      correct:
        "The participant is aware of the need for change and is considering it, but has not committed to immediate action.",
      distractors: {
        A: "",
        B: "Precontemplation involves little or no intention to change.",
        C: "Action requires actual behavior change.",
        D: "Maintenance requires sustained behavior change.",
      },
    },
    tags: ["Transtheoretical Model", "contemplation"],
  },

  {
    id: "HBT-004",
    domain: "Health Behavior Theory",
    difficulty: "advanced",
    stem: "A FQHC lets staff try a new vaping prevention referral or reminder system for one month before deciding whether to adopt it permanently. Which Diffusion of Innovations attribute is being emphasized?",
    choices: [
      { id: "A", text: "Trialability" },
      { id: "B", text: "Complexity" },
      { id: "C", text: "Compatibility" },
      { id: "D", text: "Observability" },
    ],
    correctAnswer: "A",
    explanation:
      "Trying an innovation on a limited basis before full adoption reflects trialability.",
    rationale: {
      correct:
        "Trying an innovation on a limited basis before full adoption reflects trialability.",
      distractors: {
        A: "",
        B: "Complexity concerns perceived difficulty.",
        C: "Compatibility concerns fit with values and routines.",
        D: "Observability concerns visible results.",
      },
    },
    tags: ["Diffusion of Innovations", "trialability"],
  },

  {
    id: "HBT-005",
    domain: "Health Behavior Theory",
    difficulty: "advanced",
    stem: "high school students say they would participate in a opioid overdose prevention program if respected peers publicly modeled the behavior and described positive results. Which Social Cognitive Theory construct is MOST directly used by peer modeling?",
    choices: [
      { id: "A", text: "Observational learning" },
      { id: "B", text: "Perceived severity" },
      { id: "C", text: "Response bias" },
      { id: "D", text: "Budget monitoring" },
    ],
    correctAnswer: "A",
    explanation:
      "Peer modeling uses observational learning: people learn by watching credible others perform a behavior.",
    rationale: {
      correct:
        "Peer modeling uses observational learning: people learn by watching credible others perform a behavior.",
      distractors: {
        A: "",
        B: "Severity is a Health Belief Model construct.",
        C: "Response bias is an evaluation concern.",
        D: "Budget monitoring is administrative.",
      },
    },
    tags: ["observational learning", "Social Cognitive Theory"],
  },

  {
    id: "HBT-006",
    domain: "Health Behavior Theory",
    difficulty: "advanced",
    stem: "In a state health agency focused on physical activity, state health agency educators working on physical activity find that older adults understand the health risk but doubt they can perform the recommended behavior when peers or family members pressure them. Which strategy would BEST address the primary theoretical barrier?",
    choices: [
      { id: "A", text: "Skill practice with feedback to build self-efficacy" },
      { id: "B", text: "Additional statistics about disease severity" },
      { id: "C", text: "A description of national surveillance systems" },
      { id: "D", text: "A summary of program budget categories" },
    ],
    correctAnswer: "A",
    explanation:
      "The barrier is confidence in performing the behavior under pressure; practice with feedback builds self-efficacy.",
    rationale: {
      correct:
        "The barrier is confidence in performing the behavior under pressure; practice with feedback builds self-efficacy.",
      distractors: {
        A: "",
        B: "Risk statistics may address severity or knowledge, but the stem says the audience already understands the risk.",
        C: "Surveillance systems do not build confidence or skill.",
        D: "Budget categories are unrelated to the behavior-change barrier.",
      },
    },
    tags: ["self-efficacy", "Social Cognitive Theory", "physical activity", "state health agency", "older adults"],
  },

  {
    id: "HBT-007",
    domain: "Health Behavior Theory",
    difficulty: "advanced",
    stem: "In a nonprofit agency focused on HPV vaccination, in a nonprofit agency campaign on HPV vaccination, participants say the recommended action is important but too expensive, embarrassing, or difficult to access. Which Health Belief Model construct should the educator address first?",
    choices: [
      { id: "A", text: "Perceived barriers" },
      { id: "B", text: "Perceived severity" },
      { id: "C", text: "Perceived susceptibility" },
      { id: "D", text: "Perceived benefits" },
    ],
    correctAnswer: "A",
    explanation:
      "The audience is blocked by obstacles to action, which are perceived barriers.",
    rationale: {
      correct:
        "The audience is blocked by obstacles to action, which are perceived barriers.",
      distractors: {
        A: "",
        B: "Severity concerns seriousness, not obstacles.",
        C: "Susceptibility concerns personal likelihood, not access or embarrassment.",
        D: "Benefits are not the main issue because the action is already valued.",
      },
    },
    tags: ["Health Belief Model", "perceived barriers", "HPV vaccination", "nonprofit agency", "rural residents"],
  },

  {
    id: "HBT-008",
    domain: "Health Behavior Theory",
    difficulty: "intermediate",
    stem: "In a rural health partnership focused on asthma management, a participant in a asthma management program says, 'I know I should change, and I am thinking seriously about it, but I am not ready to start this month.' Which Transtheoretical Model stage is represented?",
    choices: [
      { id: "A", text: "Contemplation" },
      { id: "B", text: "Precontemplation" },
      { id: "C", text: "Action" },
      { id: "D", text: "Maintenance" },
    ],
    correctAnswer: "A",
    explanation:
      "The participant is aware of the need for change and is considering it, but has not committed to immediate action.",
    rationale: {
      correct:
        "The participant is aware of the need for change and is considering it, but has not committed to immediate action.",
      distractors: {
        A: "",
        B: "Precontemplation involves little or no intention to change.",
        C: "Action requires actual behavior change.",
        D: "Maintenance requires sustained behavior change.",
      },
    },
    tags: ["Transtheoretical Model", "contemplation", "asthma management", "rural health partnership", "employees"],
  },

  {
    id: "HBT-009",
    domain: "Health Behavior Theory",
    difficulty: "advanced",
    stem: "In a school district focused on STI screening, a school district lets staff try a new STI screening referral or reminder system for one month before deciding whether to adopt it permanently. Which Diffusion of Innovations attribute is being emphasized?",
    choices: [
      { id: "A", text: "Trialability" },
      { id: "B", text: "Complexity" },
      { id: "C", text: "Compatibility" },
      { id: "D", text: "Observability" },
    ],
    correctAnswer: "A",
    explanation:
      "Trying an innovation on a limited basis before full adoption reflects trialability.",
    rationale: {
      correct:
        "Trying an innovation on a limited basis before full adoption reflects trialability.",
      distractors: {
        A: "",
        B: "Complexity concerns perceived difficulty.",
        C: "Compatibility concerns fit with values and routines.",
        D: "Observability concerns visible results.",
      },
    },
    tags: ["Diffusion of Innovations", "trialability", "STI screening", "school district", "clinic patients"],
  },

  {
    id: "HBT-010",
    domain: "Health Behavior Theory",
    difficulty: "advanced",
    stem: "In a county health department focused on concussion reporting, high school students say they would participate in a concussion reporting program if respected peers publicly modeled the behavior and described positive results. Which Social Cognitive Theory construct is MOST directly used by peer modeling?",
    choices: [
      { id: "A", text: "Observational learning" },
      { id: "B", text: "Perceived severity" },
      { id: "C", text: "Response bias" },
      { id: "D", text: "Budget monitoring" },
    ],
    correctAnswer: "A",
    explanation:
      "Peer modeling uses observational learning: people learn by watching credible others perform a behavior.",
    rationale: {
      correct:
        "Peer modeling uses observational learning: people learn by watching credible others perform a behavior.",
      distractors: {
        A: "",
        B: "Severity is a Health Belief Model construct.",
        C: "Response bias is an evaluation concern.",
        D: "Budget monitoring is administrative.",
      },
    },
    tags: ["observational learning", "Social Cognitive Theory", "concussion reporting", "county health department", "high school students"],
  },

  {
    id: "HBT-011",
    domain: "Health Behavior Theory",
    difficulty: "advanced",
    stem: "In a community coalition focused on diabetes prevention, community coalition educators working on diabetes prevention find that older adults understand the health risk but doubt they can perform the recommended behavior when peers or family members pressure them. Which strategy would BEST address the primary theoretical barrier?",
    choices: [
      { id: "A", text: "Skill practice with feedback to build self-efficacy" },
      { id: "B", text: "Additional statistics about disease severity" },
      { id: "C", text: "A description of national surveillance systems" },
      { id: "D", text: "A summary of program budget categories" },
    ],
    correctAnswer: "A",
    explanation:
      "The barrier is confidence in performing the behavior under pressure; practice with feedback builds self-efficacy.",
    rationale: {
      correct:
        "The barrier is confidence in performing the behavior under pressure; practice with feedback builds self-efficacy.",
      distractors: {
        A: "",
        B: "Risk statistics may address severity or knowledge, but the stem says the audience already understands the risk.",
        C: "Surveillance systems do not build confidence or skill.",
        D: "Budget categories are unrelated to the behavior-change barrier.",
      },
    },
    tags: ["self-efficacy", "Social Cognitive Theory", "diabetes prevention", "community coalition", "older adults"],
  },

  {
    id: "HBT-012",
    domain: "Health Behavior Theory",
    difficulty: "advanced",
    stem: "In a university wellness center focused on nutrition education, in a university wellness center campaign on nutrition education, participants say the recommended action is important but too expensive, embarrassing, or difficult to access. Which Health Belief Model construct should the educator address first?",
    choices: [
      { id: "A", text: "Perceived barriers" },
      { id: "B", text: "Perceived severity" },
      { id: "C", text: "Perceived susceptibility" },
      { id: "D", text: "Perceived benefits" },
    ],
    correctAnswer: "A",
    explanation:
      "The audience is blocked by obstacles to action, which are perceived barriers.",
    rationale: {
      correct:
        "The audience is blocked by obstacles to action, which are perceived barriers.",
      distractors: {
        A: "",
        B: "Severity concerns seriousness, not obstacles.",
        C: "Susceptibility concerns personal likelihood, not access or embarrassment.",
        D: "Benefits are not the main issue because the action is already valued.",
      },
    },
    tags: ["Health Belief Model", "perceived barriers", "nutrition education", "university wellness center", "rural residents"],
  },

  {
    id: "HBT-013",
    domain: "Health Behavior Theory",
    difficulty: "intermediate",
    stem: "In a worksite wellness program focused on mental health referral, a participant in a mental health referral program says, 'I know I should change, and I am thinking seriously about it, but I am not ready to start this month.' Which Transtheoretical Model stage is represented?",
    choices: [
      { id: "A", text: "Contemplation" },
      { id: "B", text: "Precontemplation" },
      { id: "C", text: "Action" },
      { id: "D", text: "Maintenance" },
    ],
    correctAnswer: "A",
    explanation:
      "The participant is aware of the need for change and is considering it, but has not committed to immediate action.",
    rationale: {
      correct:
        "The participant is aware of the need for change and is considering it, but has not committed to immediate action.",
      distractors: {
        A: "",
        B: "Precontemplation involves little or no intention to change.",
        C: "Action requires actual behavior change.",
        D: "Maintenance requires sustained behavior change.",
      },
    },
    tags: ["Transtheoretical Model", "contemplation", "mental health referral", "worksite wellness program", "employees"],
  },

  {
    id: "HBT-014",
    domain: "Health Behavior Theory",
    difficulty: "advanced",
    stem: "In a FQHC focused on vaping prevention, a FQHC lets staff try a new vaping prevention referral or reminder system for one month before deciding whether to adopt it permanently. Which Diffusion of Innovations attribute is being emphasized?",
    choices: [
      { id: "A", text: "Trialability" },
      { id: "B", text: "Complexity" },
      { id: "C", text: "Compatibility" },
      { id: "D", text: "Observability" },
    ],
    correctAnswer: "A",
    explanation:
      "Trying an innovation on a limited basis before full adoption reflects trialability.",
    rationale: {
      correct:
        "Trying an innovation on a limited basis before full adoption reflects trialability.",
      distractors: {
        A: "",
        B: "Complexity concerns perceived difficulty.",
        C: "Compatibility concerns fit with values and routines.",
        D: "Observability concerns visible results.",
      },
    },
    tags: ["Diffusion of Innovations", "trialability", "vaping prevention", "FQHC", "clinic patients"],
  },

  {
    id: "HBT-015",
    domain: "Health Behavior Theory",
    difficulty: "advanced",
    stem: "In a senior center focused on opioid overdose prevention, high school students say they would participate in a opioid overdose prevention program if respected peers publicly modeled the behavior and described positive results. Which Social Cognitive Theory construct is MOST directly used by peer modeling?",
    choices: [
      { id: "A", text: "Observational learning" },
      { id: "B", text: "Perceived severity" },
      { id: "C", text: "Response bias" },
      { id: "D", text: "Budget monitoring" },
    ],
    correctAnswer: "A",
    explanation:
      "Peer modeling uses observational learning: people learn by watching credible others perform a behavior.",
    rationale: {
      correct:
        "Peer modeling uses observational learning: people learn by watching credible others perform a behavior.",
      distractors: {
        A: "",
        B: "Severity is a Health Belief Model construct.",
        C: "Response bias is an evaluation concern.",
        D: "Budget monitoring is administrative.",
      },
    },
    tags: ["observational learning", "Social Cognitive Theory", "opioid overdose prevention", "senior center", "high school students"],
  },

  {
    id: "HBT-016",
    domain: "Health Behavior Theory",
    difficulty: "advanced",
    stem: "In a state health agency focused on physical activity, state health agency educators working on physical activity find that older adults understand the health risk but doubt they can perform the recommended behavior when peers or family members pressure them. Which strategy would BEST address the primary theoretical barrier?",
    choices: [
      { id: "A", text: "Skill practice with feedback to build self-efficacy" },
      { id: "B", text: "Additional statistics about disease severity" },
      { id: "C", text: "A description of national surveillance systems" },
      { id: "D", text: "A summary of program budget categories" },
    ],
    correctAnswer: "A",
    explanation:
      "The barrier is confidence in performing the behavior under pressure; practice with feedback builds self-efficacy.",
    rationale: {
      correct:
        "The barrier is confidence in performing the behavior under pressure; practice with feedback builds self-efficacy.",
      distractors: {
        A: "",
        B: "Risk statistics may address severity or knowledge, but the stem says the audience already understands the risk.",
        C: "Surveillance systems do not build confidence or skill.",
        D: "Budget categories are unrelated to the behavior-change barrier.",
      },
    },
    tags: ["self-efficacy", "Social Cognitive Theory", "physical activity", "state health agency", "older adults"],
  },

  {
    id: "HBT-017",
    domain: "Health Behavior Theory",
    difficulty: "advanced",
    stem: "In a nonprofit agency focused on HPV vaccination, in a nonprofit agency campaign on HPV vaccination, participants say the recommended action is important but too expensive, embarrassing, or difficult to access. Which Health Belief Model construct should the educator address first?",
    choices: [
      { id: "A", text: "Perceived barriers" },
      { id: "B", text: "Perceived severity" },
      { id: "C", text: "Perceived susceptibility" },
      { id: "D", text: "Perceived benefits" },
    ],
    correctAnswer: "A",
    explanation:
      "The audience is blocked by obstacles to action, which are perceived barriers.",
    rationale: {
      correct:
        "The audience is blocked by obstacles to action, which are perceived barriers.",
      distractors: {
        A: "",
        B: "Severity concerns seriousness, not obstacles.",
        C: "Susceptibility concerns personal likelihood, not access or embarrassment.",
        D: "Benefits are not the main issue because the action is already valued.",
      },
    },
    tags: ["Health Belief Model", "perceived barriers", "HPV vaccination", "nonprofit agency", "rural residents"],
  },

  {
    id: "HBT-018",
    domain: "Health Behavior Theory",
    difficulty: "intermediate",
    stem: "In a rural health partnership focused on asthma management, a participant in a asthma management program says, 'I know I should change, and I am thinking seriously about it, but I am not ready to start this month.' Which Transtheoretical Model stage is represented?",
    choices: [
      { id: "A", text: "Contemplation" },
      { id: "B", text: "Precontemplation" },
      { id: "C", text: "Action" },
      { id: "D", text: "Maintenance" },
    ],
    correctAnswer: "A",
    explanation:
      "The participant is aware of the need for change and is considering it, but has not committed to immediate action.",
    rationale: {
      correct:
        "The participant is aware of the need for change and is considering it, but has not committed to immediate action.",
      distractors: {
        A: "",
        B: "Precontemplation involves little or no intention to change.",
        C: "Action requires actual behavior change.",
        D: "Maintenance requires sustained behavior change.",
      },
    },
    tags: ["Transtheoretical Model", "contemplation", "asthma management", "rural health partnership", "employees"],
  },

  {
    id: "HBT-019",
    domain: "Health Behavior Theory",
    difficulty: "advanced",
    stem: "In a school district focused on STI screening, a school district lets staff try a new STI screening referral or reminder system for one month before deciding whether to adopt it permanently. Which Diffusion of Innovations attribute is being emphasized?",
    choices: [
      { id: "A", text: "Trialability" },
      { id: "B", text: "Complexity" },
      { id: "C", text: "Compatibility" },
      { id: "D", text: "Observability" },
    ],
    correctAnswer: "A",
    explanation:
      "Trying an innovation on a limited basis before full adoption reflects trialability.",
    rationale: {
      correct:
        "Trying an innovation on a limited basis before full adoption reflects trialability.",
      distractors: {
        A: "",
        B: "Complexity concerns perceived difficulty.",
        C: "Compatibility concerns fit with values and routines.",
        D: "Observability concerns visible results.",
      },
    },
    tags: ["Diffusion of Innovations", "trialability", "STI screening", "school district", "clinic patients"],
  },

  {
    id: "HBT-020",
    domain: "Health Behavior Theory",
    difficulty: "advanced",
    stem: "In a county health department focused on concussion reporting, high school students say they would participate in a concussion reporting program if respected peers publicly modeled the behavior and described positive results. Which Social Cognitive Theory construct is MOST directly used by peer modeling?",
    choices: [
      { id: "A", text: "Observational learning" },
      { id: "B", text: "Perceived severity" },
      { id: "C", text: "Response bias" },
      { id: "D", text: "Budget monitoring" },
    ],
    correctAnswer: "A",
    explanation:
      "Peer modeling uses observational learning: people learn by watching credible others perform a behavior.",
    rationale: {
      correct:
        "Peer modeling uses observational learning: people learn by watching credible others perform a behavior.",
      distractors: {
        A: "",
        B: "Severity is a Health Belief Model construct.",
        C: "Response bias is an evaluation concern.",
        D: "Budget monitoring is administrative.",
      },
    },
    tags: ["observational learning", "Social Cognitive Theory", "concussion reporting", "county health department", "high school students"],
  },

  {
    id: "HBT-021",
    domain: "Health Behavior Theory",
    difficulty: "advanced",
    stem: "In a community coalition focused on diabetes prevention, community coalition educators working on diabetes prevention find that older adults understand the health risk but doubt they can perform the recommended behavior when peers or family members pressure them. Which strategy would BEST address the primary theoretical barrier?",
    choices: [
      { id: "A", text: "Skill practice with feedback to build self-efficacy" },
      { id: "B", text: "Additional statistics about disease severity" },
      { id: "C", text: "A description of national surveillance systems" },
      { id: "D", text: "A summary of program budget categories" },
    ],
    correctAnswer: "A",
    explanation:
      "The barrier is confidence in performing the behavior under pressure; practice with feedback builds self-efficacy.",
    rationale: {
      correct:
        "The barrier is confidence in performing the behavior under pressure; practice with feedback builds self-efficacy.",
      distractors: {
        A: "",
        B: "Risk statistics may address severity or knowledge, but the stem says the audience already understands the risk.",
        C: "Surveillance systems do not build confidence or skill.",
        D: "Budget categories are unrelated to the behavior-change barrier.",
      },
    },
    tags: ["self-efficacy", "Social Cognitive Theory", "diabetes prevention", "community coalition", "older adults"],
  },

  {
    id: "HBT-022",
    domain: "Health Behavior Theory",
    difficulty: "advanced",
    stem: "In a university wellness center focused on nutrition education, in a university wellness center campaign on nutrition education, participants say the recommended action is important but too expensive, embarrassing, or difficult to access. Which Health Belief Model construct should the educator address first?",
    choices: [
      { id: "A", text: "Perceived barriers" },
      { id: "B", text: "Perceived severity" },
      { id: "C", text: "Perceived susceptibility" },
      { id: "D", text: "Perceived benefits" },
    ],
    correctAnswer: "A",
    explanation:
      "The audience is blocked by obstacles to action, which are perceived barriers.",
    rationale: {
      correct:
        "The audience is blocked by obstacles to action, which are perceived barriers.",
      distractors: {
        A: "",
        B: "Severity concerns seriousness, not obstacles.",
        C: "Susceptibility concerns personal likelihood, not access or embarrassment.",
        D: "Benefits are not the main issue because the action is already valued.",
      },
    },
    tags: ["Health Belief Model", "perceived barriers", "nutrition education", "university wellness center", "rural residents"],
  },

  {
    id: "HBT-023",
    domain: "Health Behavior Theory",
    difficulty: "intermediate",
    stem: "In a worksite wellness program focused on mental health referral, a participant in a mental health referral program says, 'I know I should change, and I am thinking seriously about it, but I am not ready to start this month.' Which Transtheoretical Model stage is represented?",
    choices: [
      { id: "A", text: "Contemplation" },
      { id: "B", text: "Precontemplation" },
      { id: "C", text: "Action" },
      { id: "D", text: "Maintenance" },
    ],
    correctAnswer: "A",
    explanation:
      "The participant is aware of the need for change and is considering it, but has not committed to immediate action.",
    rationale: {
      correct:
        "The participant is aware of the need for change and is considering it, but has not committed to immediate action.",
      distractors: {
        A: "",
        B: "Precontemplation involves little or no intention to change.",
        C: "Action requires actual behavior change.",
        D: "Maintenance requires sustained behavior change.",
      },
    },
    tags: ["Transtheoretical Model", "contemplation", "mental health referral", "worksite wellness program", "employees"],
  },

  {
    id: "HBT-024",
    domain: "Health Behavior Theory",
    difficulty: "advanced",
    stem: "In a FQHC focused on vaping prevention, a FQHC lets staff try a new vaping prevention referral or reminder system for one month before deciding whether to adopt it permanently. Which Diffusion of Innovations attribute is being emphasized?",
    choices: [
      { id: "A", text: "Trialability" },
      { id: "B", text: "Complexity" },
      { id: "C", text: "Compatibility" },
      { id: "D", text: "Observability" },
    ],
    correctAnswer: "A",
    explanation:
      "Trying an innovation on a limited basis before full adoption reflects trialability.",
    rationale: {
      correct:
        "Trying an innovation on a limited basis before full adoption reflects trialability.",
      distractors: {
        A: "",
        B: "Complexity concerns perceived difficulty.",
        C: "Compatibility concerns fit with values and routines.",
        D: "Observability concerns visible results.",
      },
    },
    tags: ["Diffusion of Innovations", "trialability", "vaping prevention", "FQHC", "clinic patients"],
  },

  {
    id: "HBT-025",
    domain: "Health Behavior Theory",
    difficulty: "advanced",
    stem: "In a senior center focused on opioid overdose prevention, high school students say they would participate in a opioid overdose prevention program if respected peers publicly modeled the behavior and described positive results. Which Social Cognitive Theory construct is MOST directly used by peer modeling?",
    choices: [
      { id: "A", text: "Observational learning" },
      { id: "B", text: "Perceived severity" },
      { id: "C", text: "Response bias" },
      { id: "D", text: "Budget monitoring" },
    ],
    correctAnswer: "A",
    explanation:
      "Peer modeling uses observational learning: people learn by watching credible others perform a behavior.",
    rationale: {
      correct:
        "Peer modeling uses observational learning: people learn by watching credible others perform a behavior.",
      distractors: {
        A: "",
        B: "Severity is a Health Belief Model construct.",
        C: "Response bias is an evaluation concern.",
        D: "Budget monitoring is administrative.",
      },
    },
    tags: ["observational learning", "Social Cognitive Theory", "opioid overdose prevention", "senior center", "high school students"],
  },

  {
    id: "HBT-026",
    domain: "Health Behavior Theory",
    difficulty: "advanced",
    stem: "In a state health agency focused on physical activity, state health agency educators working on physical activity find that older adults understand the health risk but doubt they can perform the recommended behavior when peers or family members pressure them. Which strategy would BEST address the primary theoretical barrier?",
    choices: [
      { id: "A", text: "Skill practice with feedback to build self-efficacy" },
      { id: "B", text: "Additional statistics about disease severity" },
      { id: "C", text: "A description of national surveillance systems" },
      { id: "D", text: "A summary of program budget categories" },
    ],
    correctAnswer: "A",
    explanation:
      "The barrier is confidence in performing the behavior under pressure; practice with feedback builds self-efficacy.",
    rationale: {
      correct:
        "The barrier is confidence in performing the behavior under pressure; practice with feedback builds self-efficacy.",
      distractors: {
        A: "",
        B: "Risk statistics may address severity or knowledge, but the stem says the audience already understands the risk.",
        C: "Surveillance systems do not build confidence or skill.",
        D: "Budget categories are unrelated to the behavior-change barrier.",
      },
    },
    tags: ["self-efficacy", "Social Cognitive Theory", "physical activity", "state health agency", "older adults"],
  },

  {
    id: "HBT-027",
    domain: "Health Behavior Theory",
    difficulty: "advanced",
    stem: "In a nonprofit agency focused on HPV vaccination, in a nonprofit agency campaign on HPV vaccination, participants say the recommended action is important but too expensive, embarrassing, or difficult to access. Which Health Belief Model construct should the educator address first?",
    choices: [
      { id: "A", text: "Perceived barriers" },
      { id: "B", text: "Perceived severity" },
      { id: "C", text: "Perceived susceptibility" },
      { id: "D", text: "Perceived benefits" },
    ],
    correctAnswer: "A",
    explanation:
      "The audience is blocked by obstacles to action, which are perceived barriers.",
    rationale: {
      correct:
        "The audience is blocked by obstacles to action, which are perceived barriers.",
      distractors: {
        A: "",
        B: "Severity concerns seriousness, not obstacles.",
        C: "Susceptibility concerns personal likelihood, not access or embarrassment.",
        D: "Benefits are not the main issue because the action is already valued.",
      },
    },
    tags: ["Health Belief Model", "perceived barriers", "HPV vaccination", "nonprofit agency", "rural residents"],
  },

  {
    id: "HBT-028",
    domain: "Health Behavior Theory",
    difficulty: "intermediate",
    stem: "In a rural health partnership focused on asthma management, a participant in a asthma management program says, 'I know I should change, and I am thinking seriously about it, but I am not ready to start this month.' Which Transtheoretical Model stage is represented?",
    choices: [
      { id: "A", text: "Contemplation" },
      { id: "B", text: "Precontemplation" },
      { id: "C", text: "Action" },
      { id: "D", text: "Maintenance" },
    ],
    correctAnswer: "A",
    explanation:
      "The participant is aware of the need for change and is considering it, but has not committed to immediate action.",
    rationale: {
      correct:
        "The participant is aware of the need for change and is considering it, but has not committed to immediate action.",
      distractors: {
        A: "",
        B: "Precontemplation involves little or no intention to change.",
        C: "Action requires actual behavior change.",
        D: "Maintenance requires sustained behavior change.",
      },
    },
    tags: ["Transtheoretical Model", "contemplation", "asthma management", "rural health partnership", "employees"],
  },

  {
    id: "HBT-029",
    domain: "Health Behavior Theory",
    difficulty: "advanced",
    stem: "In a school district focused on STI screening, a school district lets staff try a new STI screening referral or reminder system for one month before deciding whether to adopt it permanently. Which Diffusion of Innovations attribute is being emphasized?",
    choices: [
      { id: "A", text: "Trialability" },
      { id: "B", text: "Complexity" },
      { id: "C", text: "Compatibility" },
      { id: "D", text: "Observability" },
    ],
    correctAnswer: "A",
    explanation:
      "Trying an innovation on a limited basis before full adoption reflects trialability.",
    rationale: {
      correct:
        "Trying an innovation on a limited basis before full adoption reflects trialability.",
      distractors: {
        A: "",
        B: "Complexity concerns perceived difficulty.",
        C: "Compatibility concerns fit with values and routines.",
        D: "Observability concerns visible results.",
      },
    },
    tags: ["Diffusion of Innovations", "trialability", "STI screening", "school district", "clinic patients"],
  },

  {
    id: "HBT-030",
    domain: "Health Behavior Theory",
    difficulty: "advanced",
    stem: "In a county health department focused on concussion reporting, high school students say they would participate in a concussion reporting program if respected peers publicly modeled the behavior and described positive results. Which Social Cognitive Theory construct is MOST directly used by peer modeling?",
    choices: [
      { id: "A", text: "Observational learning" },
      { id: "B", text: "Perceived severity" },
      { id: "C", text: "Response bias" },
      { id: "D", text: "Budget monitoring" },
    ],
    correctAnswer: "A",
    explanation:
      "Peer modeling uses observational learning: people learn by watching credible others perform a behavior.",
    rationale: {
      correct:
        "Peer modeling uses observational learning: people learn by watching credible others perform a behavior.",
      distractors: {
        A: "",
        B: "Severity is a Health Belief Model construct.",
        C: "Response bias is an evaluation concern.",
        D: "Budget monitoring is administrative.",
      },
    },
    tags: ["observational learning", "Social Cognitive Theory", "concussion reporting", "county health department", "high school students"],
  },

  {
    id: "HBT-031",
    domain: "Health Behavior Theory",
    difficulty: "advanced",
    stem: "In a community coalition focused on diabetes prevention, community coalition educators working on diabetes prevention find that older adults understand the health risk but doubt they can perform the recommended behavior when peers or family members pressure them. Which strategy would BEST address the primary theoretical barrier?",
    choices: [
      { id: "A", text: "Skill practice with feedback to build self-efficacy" },
      { id: "B", text: "Additional statistics about disease severity" },
      { id: "C", text: "A description of national surveillance systems" },
      { id: "D", text: "A summary of program budget categories" },
    ],
    correctAnswer: "A",
    explanation:
      "The barrier is confidence in performing the behavior under pressure; practice with feedback builds self-efficacy.",
    rationale: {
      correct:
        "The barrier is confidence in performing the behavior under pressure; practice with feedback builds self-efficacy.",
      distractors: {
        A: "",
        B: "Risk statistics may address severity or knowledge, but the stem says the audience already understands the risk.",
        C: "Surveillance systems do not build confidence or skill.",
        D: "Budget categories are unrelated to the behavior-change barrier.",
      },
    },
    tags: ["self-efficacy", "Social Cognitive Theory", "diabetes prevention", "community coalition", "older adults"],
  },

  {
    id: "HBT-032",
    domain: "Health Behavior Theory",
    difficulty: "advanced",
    stem: "In a university wellness center focused on nutrition education, in a university wellness center campaign on nutrition education, participants say the recommended action is important but too expensive, embarrassing, or difficult to access. Which Health Belief Model construct should the educator address first?",
    choices: [
      { id: "A", text: "Perceived barriers" },
      { id: "B", text: "Perceived severity" },
      { id: "C", text: "Perceived susceptibility" },
      { id: "D", text: "Perceived benefits" },
    ],
    correctAnswer: "A",
    explanation:
      "The audience is blocked by obstacles to action, which are perceived barriers.",
    rationale: {
      correct:
        "The audience is blocked by obstacles to action, which are perceived barriers.",
      distractors: {
        A: "",
        B: "Severity concerns seriousness, not obstacles.",
        C: "Susceptibility concerns personal likelihood, not access or embarrassment.",
        D: "Benefits are not the main issue because the action is already valued.",
      },
    },
    tags: ["Health Belief Model", "perceived barriers", "nutrition education", "university wellness center", "rural residents"],
  },

  {
    id: "HBT-033",
    domain: "Health Behavior Theory",
    difficulty: "intermediate",
    stem: "In a worksite wellness program focused on mental health referral, a participant in a mental health referral program says, 'I know I should change, and I am thinking seriously about it, but I am not ready to start this month.' Which Transtheoretical Model stage is represented?",
    choices: [
      { id: "A", text: "Contemplation" },
      { id: "B", text: "Precontemplation" },
      { id: "C", text: "Action" },
      { id: "D", text: "Maintenance" },
    ],
    correctAnswer: "A",
    explanation:
      "The participant is aware of the need for change and is considering it, but has not committed to immediate action.",
    rationale: {
      correct:
        "The participant is aware of the need for change and is considering it, but has not committed to immediate action.",
      distractors: {
        A: "",
        B: "Precontemplation involves little or no intention to change.",
        C: "Action requires actual behavior change.",
        D: "Maintenance requires sustained behavior change.",
      },
    },
    tags: ["Transtheoretical Model", "contemplation", "mental health referral", "worksite wellness program", "employees"],
  },

  {
    id: "HBT-034",
    domain: "Health Behavior Theory",
    difficulty: "advanced",
    stem: "In a FQHC focused on vaping prevention, a FQHC lets staff try a new vaping prevention referral or reminder system for one month before deciding whether to adopt it permanently. Which Diffusion of Innovations attribute is being emphasized?",
    choices: [
      { id: "A", text: "Trialability" },
      { id: "B", text: "Complexity" },
      { id: "C", text: "Compatibility" },
      { id: "D", text: "Observability" },
    ],
    correctAnswer: "A",
    explanation:
      "Trying an innovation on a limited basis before full adoption reflects trialability.",
    rationale: {
      correct:
        "Trying an innovation on a limited basis before full adoption reflects trialability.",
      distractors: {
        A: "",
        B: "Complexity concerns perceived difficulty.",
        C: "Compatibility concerns fit with values and routines.",
        D: "Observability concerns visible results.",
      },
    },
    tags: ["Diffusion of Innovations", "trialability", "vaping prevention", "FQHC", "clinic patients"],
  },

  {
    id: "HBT-035",
    domain: "Health Behavior Theory",
    difficulty: "advanced",
    stem: "In a senior center focused on opioid overdose prevention, high school students say they would participate in a opioid overdose prevention program if respected peers publicly modeled the behavior and described positive results. Which Social Cognitive Theory construct is MOST directly used by peer modeling?",
    choices: [
      { id: "A", text: "Observational learning" },
      { id: "B", text: "Perceived severity" },
      { id: "C", text: "Response bias" },
      { id: "D", text: "Budget monitoring" },
    ],
    correctAnswer: "A",
    explanation:
      "Peer modeling uses observational learning: people learn by watching credible others perform a behavior.",
    rationale: {
      correct:
        "Peer modeling uses observational learning: people learn by watching credible others perform a behavior.",
      distractors: {
        A: "",
        B: "Severity is a Health Belief Model construct.",
        C: "Response bias is an evaluation concern.",
        D: "Budget monitoring is administrative.",
      },
    },
    tags: ["observational learning", "Social Cognitive Theory", "opioid overdose prevention", "senior center", "high school students"],
  },

  {
    id: "HBT-036",
    domain: "Health Behavior Theory",
    difficulty: "advanced",
    stem: "In a state health agency focused on physical activity, state health agency educators working on physical activity find that older adults understand the health risk but doubt they can perform the recommended behavior when peers or family members pressure them. Which strategy would BEST address the primary theoretical barrier?",
    choices: [
      { id: "A", text: "Skill practice with feedback to build self-efficacy" },
      { id: "B", text: "Additional statistics about disease severity" },
      { id: "C", text: "A description of national surveillance systems" },
      { id: "D", text: "A summary of program budget categories" },
    ],
    correctAnswer: "A",
    explanation:
      "The barrier is confidence in performing the behavior under pressure; practice with feedback builds self-efficacy.",
    rationale: {
      correct:
        "The barrier is confidence in performing the behavior under pressure; practice with feedback builds self-efficacy.",
      distractors: {
        A: "",
        B: "Risk statistics may address severity or knowledge, but the stem says the audience already understands the risk.",
        C: "Surveillance systems do not build confidence or skill.",
        D: "Budget categories are unrelated to the behavior-change barrier.",
      },
    },
    tags: ["self-efficacy", "Social Cognitive Theory", "physical activity", "state health agency", "older adults"],
  },

  {
    id: "HBT-037",
    domain: "Health Behavior Theory",
    difficulty: "advanced",
    stem: "In a nonprofit agency focused on HPV vaccination, in a nonprofit agency campaign on HPV vaccination, participants say the recommended action is important but too expensive, embarrassing, or difficult to access. Which Health Belief Model construct should the educator address first?",
    choices: [
      { id: "A", text: "Perceived barriers" },
      { id: "B", text: "Perceived severity" },
      { id: "C", text: "Perceived susceptibility" },
      { id: "D", text: "Perceived benefits" },
    ],
    correctAnswer: "A",
    explanation:
      "The audience is blocked by obstacles to action, which are perceived barriers.",
    rationale: {
      correct:
        "The audience is blocked by obstacles to action, which are perceived barriers.",
      distractors: {
        A: "",
        B: "Severity concerns seriousness, not obstacles.",
        C: "Susceptibility concerns personal likelihood, not access or embarrassment.",
        D: "Benefits are not the main issue because the action is already valued.",
      },
    },
    tags: ["Health Belief Model", "perceived barriers", "HPV vaccination", "nonprofit agency", "rural residents"],
  },

  {
    id: "HBT-038",
    domain: "Health Behavior Theory",
    difficulty: "intermediate",
    stem: "In a rural health partnership focused on asthma management, a participant in a asthma management program says, 'I know I should change, and I am thinking seriously about it, but I am not ready to start this month.' Which Transtheoretical Model stage is represented?",
    choices: [
      { id: "A", text: "Contemplation" },
      { id: "B", text: "Precontemplation" },
      { id: "C", text: "Action" },
      { id: "D", text: "Maintenance" },
    ],
    correctAnswer: "A",
    explanation:
      "The participant is aware of the need for change and is considering it, but has not committed to immediate action.",
    rationale: {
      correct:
        "The participant is aware of the need for change and is considering it, but has not committed to immediate action.",
      distractors: {
        A: "",
        B: "Precontemplation involves little or no intention to change.",
        C: "Action requires actual behavior change.",
        D: "Maintenance requires sustained behavior change.",
      },
    },
    tags: ["Transtheoretical Model", "contemplation", "asthma management", "rural health partnership", "employees"],
  },

  {
    id: "HBT-039",
    domain: "Health Behavior Theory",
    difficulty: "advanced",
    stem: "In a school district focused on STI screening, a school district lets staff try a new STI screening referral or reminder system for one month before deciding whether to adopt it permanently. Which Diffusion of Innovations attribute is being emphasized?",
    choices: [
      { id: "A", text: "Trialability" },
      { id: "B", text: "Complexity" },
      { id: "C", text: "Compatibility" },
      { id: "D", text: "Observability" },
    ],
    correctAnswer: "A",
    explanation:
      "Trying an innovation on a limited basis before full adoption reflects trialability.",
    rationale: {
      correct:
        "Trying an innovation on a limited basis before full adoption reflects trialability.",
      distractors: {
        A: "",
        B: "Complexity concerns perceived difficulty.",
        C: "Compatibility concerns fit with values and routines.",
        D: "Observability concerns visible results.",
      },
    },
    tags: ["Diffusion of Innovations", "trialability", "STI screening", "school district", "clinic patients"],
  },

  {
    id: "HBT-040",
    domain: "Health Behavior Theory",
    difficulty: "advanced",
    stem: "In a county health department focused on concussion reporting, high school students say they would participate in a concussion reporting program if respected peers publicly modeled the behavior and described positive results. Which Social Cognitive Theory construct is MOST directly used by peer modeling?",
    choices: [
      { id: "A", text: "Observational learning" },
      { id: "B", text: "Perceived severity" },
      { id: "C", text: "Response bias" },
      { id: "D", text: "Budget monitoring" },
    ],
    correctAnswer: "A",
    explanation:
      "Peer modeling uses observational learning: people learn by watching credible others perform a behavior.",
    rationale: {
      correct:
        "Peer modeling uses observational learning: people learn by watching credible others perform a behavior.",
      distractors: {
        A: "",
        B: "Severity is a Health Belief Model construct.",
        C: "Response bias is an evaluation concern.",
        D: "Budget monitoring is administrative.",
      },
    },
    tags: ["observational learning", "Social Cognitive Theory", "concussion reporting", "county health department", "high school students"],
  },

  {
    id: "HBT-041",
    domain: "Health Behavior Theory",
    difficulty: "advanced",
    stem: "In a community coalition focused on diabetes prevention, community coalition educators working on diabetes prevention find that older adults understand the health risk but doubt they can perform the recommended behavior when peers or family members pressure them. Which strategy would BEST address the primary theoretical barrier?",
    choices: [
      { id: "A", text: "Skill practice with feedback to build self-efficacy" },
      { id: "B", text: "Additional statistics about disease severity" },
      { id: "C", text: "A description of national surveillance systems" },
      { id: "D", text: "A summary of program budget categories" },
    ],
    correctAnswer: "A",
    explanation:
      "The barrier is confidence in performing the behavior under pressure; practice with feedback builds self-efficacy.",
    rationale: {
      correct:
        "The barrier is confidence in performing the behavior under pressure; practice with feedback builds self-efficacy.",
      distractors: {
        A: "",
        B: "Risk statistics may address severity or knowledge, but the stem says the audience already understands the risk.",
        C: "Surveillance systems do not build confidence or skill.",
        D: "Budget categories are unrelated to the behavior-change barrier.",
      },
    },
    tags: ["self-efficacy", "Social Cognitive Theory", "diabetes prevention", "community coalition", "older adults"],
  },

  {
    id: "HBT-042",
    domain: "Health Behavior Theory",
    difficulty: "advanced",
    stem: "In a university wellness center focused on nutrition education, in a university wellness center campaign on nutrition education, participants say the recommended action is important but too expensive, embarrassing, or difficult to access. Which Health Belief Model construct should the educator address first?",
    choices: [
      { id: "A", text: "Perceived barriers" },
      { id: "B", text: "Perceived severity" },
      { id: "C", text: "Perceived susceptibility" },
      { id: "D", text: "Perceived benefits" },
    ],
    correctAnswer: "A",
    explanation:
      "The audience is blocked by obstacles to action, which are perceived barriers.",
    rationale: {
      correct:
        "The audience is blocked by obstacles to action, which are perceived barriers.",
      distractors: {
        A: "",
        B: "Severity concerns seriousness, not obstacles.",
        C: "Susceptibility concerns personal likelihood, not access or embarrassment.",
        D: "Benefits are not the main issue because the action is already valued.",
      },
    },
    tags: ["Health Belief Model", "perceived barriers", "nutrition education", "university wellness center", "rural residents"],
  },

  {
    id: "HBT-043",
    domain: "Health Behavior Theory",
    difficulty: "intermediate",
    stem: "In a worksite wellness program focused on mental health referral, a participant in a mental health referral program says, 'I know I should change, and I am thinking seriously about it, but I am not ready to start this month.' Which Transtheoretical Model stage is represented?",
    choices: [
      { id: "A", text: "Contemplation" },
      { id: "B", text: "Precontemplation" },
      { id: "C", text: "Action" },
      { id: "D", text: "Maintenance" },
    ],
    correctAnswer: "A",
    explanation:
      "The participant is aware of the need for change and is considering it, but has not committed to immediate action.",
    rationale: {
      correct:
        "The participant is aware of the need for change and is considering it, but has not committed to immediate action.",
      distractors: {
        A: "",
        B: "Precontemplation involves little or no intention to change.",
        C: "Action requires actual behavior change.",
        D: "Maintenance requires sustained behavior change.",
      },
    },
    tags: ["Transtheoretical Model", "contemplation", "mental health referral", "worksite wellness program", "employees"],
  },

  {
    id: "HBT-044",
    domain: "Health Behavior Theory",
    difficulty: "advanced",
    stem: "In a FQHC focused on vaping prevention, a FQHC lets staff try a new vaping prevention referral or reminder system for one month before deciding whether to adopt it permanently. Which Diffusion of Innovations attribute is being emphasized?",
    choices: [
      { id: "A", text: "Trialability" },
      { id: "B", text: "Complexity" },
      { id: "C", text: "Compatibility" },
      { id: "D", text: "Observability" },
    ],
    correctAnswer: "A",
    explanation:
      "Trying an innovation on a limited basis before full adoption reflects trialability.",
    rationale: {
      correct:
        "Trying an innovation on a limited basis before full adoption reflects trialability.",
      distractors: {
        A: "",
        B: "Complexity concerns perceived difficulty.",
        C: "Compatibility concerns fit with values and routines.",
        D: "Observability concerns visible results.",
      },
    },
    tags: ["Diffusion of Innovations", "trialability", "vaping prevention", "FQHC", "clinic patients"],
  },

  {
    id: "HBT-045",
    domain: "Health Behavior Theory",
    difficulty: "advanced",
    stem: "In a senior center focused on opioid overdose prevention, high school students say they would participate in a opioid overdose prevention program if respected peers publicly modeled the behavior and described positive results. Which Social Cognitive Theory construct is MOST directly used by peer modeling?",
    choices: [
      { id: "A", text: "Observational learning" },
      { id: "B", text: "Perceived severity" },
      { id: "C", text: "Response bias" },
      { id: "D", text: "Budget monitoring" },
    ],
    correctAnswer: "A",
    explanation:
      "Peer modeling uses observational learning: people learn by watching credible others perform a behavior.",
    rationale: {
      correct:
        "Peer modeling uses observational learning: people learn by watching credible others perform a behavior.",
      distractors: {
        A: "",
        B: "Severity is a Health Belief Model construct.",
        C: "Response bias is an evaluation concern.",
        D: "Budget monitoring is administrative.",
      },
    },
    tags: ["observational learning", "Social Cognitive Theory", "opioid overdose prevention", "senior center", "high school students"],
  },

  {
    id: "HEP-001",
    domain: "Health Education Planning",
    difficulty: "advanced",
    stem: "Before choosing activities for a nutrition education program in a FQHC, the health educator reviews local data, interviews stakeholders, and identifies available community resources. What planning step is being conducted?",
    choices: [
      { id: "A", text: "Needs assessment" },
      { id: "B", text: "Outcome evaluation" },
      { id: "C", text: "Budget reconciliation" },
      { id: "D", text: "Random assignment" },
    ],
    correctAnswer: "A",
    explanation:
      "The educator is gathering information about needs, contributing factors, assets, and priorities before selecting strategies.",
    rationale: {
      correct:
        "The educator is gathering information about needs, contributing factors, assets, and priorities before selecting strategies.",
      distractors: {
        A: "",
        B: "Outcome evaluation occurs after implementation.",
        C: "Budget reconciliation compares planned and actual spending.",
        D: "Random assignment is a research design procedure.",
      },
    },
    tags: ["needs assessment", "program planning"],
  },

  {
    id: "HEP-002",
    domain: "Health Education Planning",
    difficulty: "intermediate",
    stem: "Which objective for a mental health referral lesson is written in the most measurable form?",
    choices: [
      { id: "A", text: "By the end of the session, 80% of participants will identify two recommended prevention actions." },
      { id: "B", text: "Participants will understand the topic." },
      { id: "C", text: "The educator will teach important information." },
      { id: "D", text: "The community will become healthier." },
    ],
    correctAnswer: "A",
    explanation:
      "The objective includes a time frame, criterion, audience, and observable behavior.",
    rationale: {
      correct:
        "The objective includes a time frame, criterion, audience, and observable behavior.",
      distractors: {
        A: "",
        B: "Understand is vague and difficult to observe.",
        C: "This describes the educator's activity, not participant performance.",
        D: "This is too broad to evaluate.",
      },
    },
    tags: ["SMART objectives", "planning"],
  },

  {
    id: "HEP-003",
    domain: "Health Education Planning",
    difficulty: "advanced",
    stem: "A state health agency program has strong enrollment, but caregivers often leave early because transportation, childcare, or scheduling barriers are unresolved. Which planning revision is MOST appropriate?",
    choices: [
      { id: "A", text: "Modify logistics to address the access barrier before expanding recruitment" },
      { id: "B", text: "Add more facts about disease severity" },
      { id: "C", text: "Remove participant feedback from planning" },
      { id: "D", text: "Wait until final outcome data before changing anything" },
    ],
    correctAnswer: "A",
    explanation:
      "The problem is an enabling/access barrier that limits dose received; logistics should be adjusted.",
    rationale: {
      correct:
        "The problem is an enabling/access barrier that limits dose received; logistics should be adjusted.",
      distractors: {
        A: "",
        B: "Severity information does not solve access barriers.",
        C: "Feedback is useful planning data.",
        D: "Waiting allows a known implementation barrier to continue.",
      },
    },
    tags: ["enabling factors", "access", "planning"],
  },

  {
    id: "HEP-004",
    domain: "Health Education Planning",
    difficulty: "advanced",
    stem: "A planning team maps resources, activities, outputs, short-term outcomes, and long-term outcomes for a opioid overdose prevention initiative. Which tool is being used?",
    choices: [
      { id: "A", text: "Logic model" },
      { id: "B", text: "Case definition" },
      { id: "C", text: "Consent form" },
      { id: "D", text: "Frequency table" },
    ],
    correctAnswer: "A",
    explanation:
      "A logic model links program resources and activities to intended outputs and outcomes.",
    rationale: {
      correct:
        "A logic model links program resources and activities to intended outputs and outcomes.",
      distractors: {
        A: "",
        B: "A case definition is used in surveillance.",
        C: "A consent form supports ethical participation.",
        D: "A frequency table summarizes data.",
      },
    },
    tags: ["logic model", "program planning"],
  },

  {
    id: "HEP-005",
    domain: "Health Education Planning",
    difficulty: "advanced",
    stem: "A coalition rates several possible health issues by size, seriousness, feasibility, and community concern before selecting the focus of a physical activity initiative. What is the coalition doing?",
    choices: [
      { id: "A", text: "Prioritizing needs" },
      { id: "B", text: "Calculating reliability" },
      { id: "C", text: "Conducting outcome evaluation" },
      { id: "D", text: "Writing a media release" },
    ],
    correctAnswer: "A",
    explanation:
      "The coalition is using criteria to decide which identified need should be addressed first.",
    rationale: {
      correct:
        "The coalition is using criteria to decide which identified need should be addressed first.",
      distractors: {
        A: "",
        B: "Reliability concerns consistency of measurement.",
        C: "Outcome evaluation happens after implementation.",
        D: "A media release communicates information; it does not prioritize needs.",
      },
    },
    tags: ["prioritization", "needs assessment"],
  },

  {
    id: "HEP-006",
    domain: "Health Education Planning",
    difficulty: "advanced",
    stem: "In a school district focused on HPV vaccination, before choosing activities for a HPV vaccination program in a school district, the health educator reviews local data, interviews stakeholders, and identifies available community resources. What planning step is being conducted?",
    choices: [
      { id: "A", text: "Needs assessment" },
      { id: "B", text: "Outcome evaluation" },
      { id: "C", text: "Budget reconciliation" },
      { id: "D", text: "Random assignment" },
    ],
    correctAnswer: "A",
    explanation:
      "The educator is gathering information about needs, contributing factors, assets, and priorities before selecting strategies.",
    rationale: {
      correct:
        "The educator is gathering information about needs, contributing factors, assets, and priorities before selecting strategies.",
      distractors: {
        A: "",
        B: "Outcome evaluation occurs after implementation.",
        C: "Budget reconciliation compares planned and actual spending.",
        D: "Random assignment is a research design procedure.",
      },
    },
    tags: ["needs assessment", "program planning", "HPV vaccination", "school district", "new mothers"],
  },

  {
    id: "HEP-007",
    domain: "Health Education Planning",
    difficulty: "intermediate",
    stem: "In a county health department focused on asthma management, which objective for a asthma management lesson is written in the most measurable form?",
    choices: [
      { id: "A", text: "By the end of the session, 80% of participants will identify two recommended prevention actions." },
      { id: "B", text: "Participants will understand the topic." },
      { id: "C", text: "The educator will teach important information." },
      { id: "D", text: "The community will become healthier." },
    ],
    correctAnswer: "A",
    explanation:
      "The objective includes a time frame, criterion, audience, and observable behavior.",
    rationale: {
      correct:
        "The objective includes a time frame, criterion, audience, and observable behavior.",
      distractors: {
        A: "",
        B: "Understand is vague and difficult to observe.",
        C: "This describes the educator's activity, not participant performance.",
        D: "This is too broad to evaluate.",
      },
    },
    tags: ["SMART objectives", "planning", "asthma management", "county health department", "middle school students"],
  },

  {
    id: "HEP-008",
    domain: "Health Education Planning",
    difficulty: "advanced",
    stem: "In a community coalition focused on STI screening, a community coalition program has strong enrollment, but caregivers often leave early because transportation, childcare, or scheduling barriers are unresolved. Which planning revision is MOST appropriate?",
    choices: [
      { id: "A", text: "Modify logistics to address the access barrier before expanding recruitment" },
      { id: "B", text: "Add more facts about disease severity" },
      { id: "C", text: "Remove participant feedback from planning" },
      { id: "D", text: "Wait until final outcome data before changing anything" },
    ],
    correctAnswer: "A",
    explanation:
      "The problem is an enabling/access barrier that limits dose received; logistics should be adjusted.",
    rationale: {
      correct:
        "The problem is an enabling/access barrier that limits dose received; logistics should be adjusted.",
      distractors: {
        A: "",
        B: "Severity information does not solve access barriers.",
        C: "Feedback is useful planning data.",
        D: "Waiting allows a known implementation barrier to continue.",
      },
    },
    tags: ["enabling factors", "access", "planning", "STI screening", "community coalition", "caregivers"],
  },

  {
    id: "HEP-009",
    domain: "Health Education Planning",
    difficulty: "advanced",
    stem: "In a university wellness center focused on concussion reporting, a planning team maps resources, activities, outputs, short-term outcomes, and long-term outcomes for a concussion reporting initiative. Which tool is being used?",
    choices: [
      { id: "A", text: "Logic model" },
      { id: "B", text: "Case definition" },
      { id: "C", text: "Consent form" },
      { id: "D", text: "Frequency table" },
    ],
    correctAnswer: "A",
    explanation:
      "A logic model links program resources and activities to intended outputs and outcomes.",
    rationale: {
      correct:
        "A logic model links program resources and activities to intended outputs and outcomes.",
      distractors: {
        A: "",
        B: "A case definition is used in surveillance.",
        C: "A consent form supports ethical participation.",
        D: "A frequency table summarizes data.",
      },
    },
    tags: ["logic model", "program planning", "concussion reporting", "university wellness center", "parents"],
  },

  {
    id: "HEP-010",
    domain: "Health Education Planning",
    difficulty: "advanced",
    stem: "In a worksite wellness program focused on diabetes prevention, a coalition rates several possible health issues by size, seriousness, feasibility, and community concern before selecting the focus of a diabetes prevention initiative. What is the coalition doing?",
    choices: [
      { id: "A", text: "Prioritizing needs" },
      { id: "B", text: "Calculating reliability" },
      { id: "C", text: "Conducting outcome evaluation" },
      { id: "D", text: "Writing a media release" },
    ],
    correctAnswer: "A",
    explanation:
      "The coalition is using criteria to decide which identified need should be addressed first.",
    rationale: {
      correct:
        "The coalition is using criteria to decide which identified need should be addressed first.",
      distractors: {
        A: "",
        B: "Reliability concerns consistency of measurement.",
        C: "Outcome evaluation happens after implementation.",
        D: "A media release communicates information; it does not prioritize needs.",
      },
    },
    tags: ["prioritization", "needs assessment", "diabetes prevention", "worksite wellness program", "college students"],
  },

  {
    id: "HEP-011",
    domain: "Health Education Planning",
    difficulty: "advanced",
    stem: "In a FQHC focused on nutrition education, before choosing activities for a nutrition education program in a FQHC, the health educator reviews local data, interviews stakeholders, and identifies available community resources. What planning step is being conducted?",
    choices: [
      { id: "A", text: "Needs assessment" },
      { id: "B", text: "Outcome evaluation" },
      { id: "C", text: "Budget reconciliation" },
      { id: "D", text: "Random assignment" },
    ],
    correctAnswer: "A",
    explanation:
      "The educator is gathering information about needs, contributing factors, assets, and priorities before selecting strategies.",
    rationale: {
      correct:
        "The educator is gathering information about needs, contributing factors, assets, and priorities before selecting strategies.",
      distractors: {
        A: "",
        B: "Outcome evaluation occurs after implementation.",
        C: "Budget reconciliation compares planned and actual spending.",
        D: "Random assignment is a research design procedure.",
      },
    },
    tags: ["needs assessment", "program planning", "nutrition education", "FQHC", "new mothers"],
  },

  {
    id: "HEP-012",
    domain: "Health Education Planning",
    difficulty: "intermediate",
    stem: "In a senior center focused on mental health referral, which objective for a mental health referral lesson is written in the most measurable form?",
    choices: [
      { id: "A", text: "By the end of the session, 80% of participants will identify two recommended prevention actions." },
      { id: "B", text: "Participants will understand the topic." },
      { id: "C", text: "The educator will teach important information." },
      { id: "D", text: "The community will become healthier." },
    ],
    correctAnswer: "A",
    explanation:
      "The objective includes a time frame, criterion, audience, and observable behavior.",
    rationale: {
      correct:
        "The objective includes a time frame, criterion, audience, and observable behavior.",
      distractors: {
        A: "",
        B: "Understand is vague and difficult to observe.",
        C: "This describes the educator's activity, not participant performance.",
        D: "This is too broad to evaluate.",
      },
    },
    tags: ["SMART objectives", "planning", "mental health referral", "senior center", "middle school students"],
  },

  {
    id: "HEP-013",
    domain: "Health Education Planning",
    difficulty: "advanced",
    stem: "In a state health agency focused on vaping prevention, a state health agency program has strong enrollment, but caregivers often leave early because transportation, childcare, or scheduling barriers are unresolved. Which planning revision is MOST appropriate?",
    choices: [
      { id: "A", text: "Modify logistics to address the access barrier before expanding recruitment" },
      { id: "B", text: "Add more facts about disease severity" },
      { id: "C", text: "Remove participant feedback from planning" },
      { id: "D", text: "Wait until final outcome data before changing anything" },
    ],
    correctAnswer: "A",
    explanation:
      "The problem is an enabling/access barrier that limits dose received; logistics should be adjusted.",
    rationale: {
      correct:
        "The problem is an enabling/access barrier that limits dose received; logistics should be adjusted.",
      distractors: {
        A: "",
        B: "Severity information does not solve access barriers.",
        C: "Feedback is useful planning data.",
        D: "Waiting allows a known implementation barrier to continue.",
      },
    },
    tags: ["enabling factors", "access", "planning", "vaping prevention", "state health agency", "caregivers"],
  },

  {
    id: "HEP-014",
    domain: "Health Education Planning",
    difficulty: "advanced",
    stem: "In a nonprofit agency focused on opioid overdose prevention, a planning team maps resources, activities, outputs, short-term outcomes, and long-term outcomes for a opioid overdose prevention initiative. Which tool is being used?",
    choices: [
      { id: "A", text: "Logic model" },
      { id: "B", text: "Case definition" },
      { id: "C", text: "Consent form" },
      { id: "D", text: "Frequency table" },
    ],
    correctAnswer: "A",
    explanation:
      "A logic model links program resources and activities to intended outputs and outcomes.",
    rationale: {
      correct:
        "A logic model links program resources and activities to intended outputs and outcomes.",
      distractors: {
        A: "",
        B: "A case definition is used in surveillance.",
        C: "A consent form supports ethical participation.",
        D: "A frequency table summarizes data.",
      },
    },
    tags: ["logic model", "program planning", "opioid overdose prevention", "nonprofit agency", "parents"],
  },

  {
    id: "HEP-015",
    domain: "Health Education Planning",
    difficulty: "advanced",
    stem: "In a rural health partnership focused on physical activity, a coalition rates several possible health issues by size, seriousness, feasibility, and community concern before selecting the focus of a physical activity initiative. What is the coalition doing?",
    choices: [
      { id: "A", text: "Prioritizing needs" },
      { id: "B", text: "Calculating reliability" },
      { id: "C", text: "Conducting outcome evaluation" },
      { id: "D", text: "Writing a media release" },
    ],
    correctAnswer: "A",
    explanation:
      "The coalition is using criteria to decide which identified need should be addressed first.",
    rationale: {
      correct:
        "The coalition is using criteria to decide which identified need should be addressed first.",
      distractors: {
        A: "",
        B: "Reliability concerns consistency of measurement.",
        C: "Outcome evaluation happens after implementation.",
        D: "A media release communicates information; it does not prioritize needs.",
      },
    },
    tags: ["prioritization", "needs assessment", "physical activity", "rural health partnership", "college students"],
  },

  {
    id: "HEP-016",
    domain: "Health Education Planning",
    difficulty: "advanced",
    stem: "In a school district focused on HPV vaccination, before choosing activities for a HPV vaccination program in a school district, the health educator reviews local data, interviews stakeholders, and identifies available community resources. What planning step is being conducted?",
    choices: [
      { id: "A", text: "Needs assessment" },
      { id: "B", text: "Outcome evaluation" },
      { id: "C", text: "Budget reconciliation" },
      { id: "D", text: "Random assignment" },
    ],
    correctAnswer: "A",
    explanation:
      "The educator is gathering information about needs, contributing factors, assets, and priorities before selecting strategies.",
    rationale: {
      correct:
        "The educator is gathering information about needs, contributing factors, assets, and priorities before selecting strategies.",
      distractors: {
        A: "",
        B: "Outcome evaluation occurs after implementation.",
        C: "Budget reconciliation compares planned and actual spending.",
        D: "Random assignment is a research design procedure.",
      },
    },
    tags: ["needs assessment", "program planning", "HPV vaccination", "school district", "new mothers"],
  },

  {
    id: "HEP-017",
    domain: "Health Education Planning",
    difficulty: "intermediate",
    stem: "In a county health department focused on asthma management, which objective for a asthma management lesson is written in the most measurable form?",
    choices: [
      { id: "A", text: "By the end of the session, 80% of participants will identify two recommended prevention actions." },
      { id: "B", text: "Participants will understand the topic." },
      { id: "C", text: "The educator will teach important information." },
      { id: "D", text: "The community will become healthier." },
    ],
    correctAnswer: "A",
    explanation:
      "The objective includes a time frame, criterion, audience, and observable behavior.",
    rationale: {
      correct:
        "The objective includes a time frame, criterion, audience, and observable behavior.",
      distractors: {
        A: "",
        B: "Understand is vague and difficult to observe.",
        C: "This describes the educator's activity, not participant performance.",
        D: "This is too broad to evaluate.",
      },
    },
    tags: ["SMART objectives", "planning", "asthma management", "county health department", "middle school students"],
  },

  {
    id: "HEP-018",
    domain: "Health Education Planning",
    difficulty: "advanced",
    stem: "In a community coalition focused on STI screening, a community coalition program has strong enrollment, but caregivers often leave early because transportation, childcare, or scheduling barriers are unresolved. Which planning revision is MOST appropriate?",
    choices: [
      { id: "A", text: "Modify logistics to address the access barrier before expanding recruitment" },
      { id: "B", text: "Add more facts about disease severity" },
      { id: "C", text: "Remove participant feedback from planning" },
      { id: "D", text: "Wait until final outcome data before changing anything" },
    ],
    correctAnswer: "A",
    explanation:
      "The problem is an enabling/access barrier that limits dose received; logistics should be adjusted.",
    rationale: {
      correct:
        "The problem is an enabling/access barrier that limits dose received; logistics should be adjusted.",
      distractors: {
        A: "",
        B: "Severity information does not solve access barriers.",
        C: "Feedback is useful planning data.",
        D: "Waiting allows a known implementation barrier to continue.",
      },
    },
    tags: ["enabling factors", "access", "planning", "STI screening", "community coalition", "caregivers"],
  },

  {
    id: "HEP-019",
    domain: "Health Education Planning",
    difficulty: "advanced",
    stem: "In a university wellness center focused on concussion reporting, a planning team maps resources, activities, outputs, short-term outcomes, and long-term outcomes for a concussion reporting initiative. Which tool is being used?",
    choices: [
      { id: "A", text: "Logic model" },
      { id: "B", text: "Case definition" },
      { id: "C", text: "Consent form" },
      { id: "D", text: "Frequency table" },
    ],
    correctAnswer: "A",
    explanation:
      "A logic model links program resources and activities to intended outputs and outcomes.",
    rationale: {
      correct:
        "A logic model links program resources and activities to intended outputs and outcomes.",
      distractors: {
        A: "",
        B: "A case definition is used in surveillance.",
        C: "A consent form supports ethical participation.",
        D: "A frequency table summarizes data.",
      },
    },
    tags: ["logic model", "program planning", "concussion reporting", "university wellness center", "parents"],
  },

  {
    id: "HEP-020",
    domain: "Health Education Planning",
    difficulty: "advanced",
    stem: "In a worksite wellness program focused on diabetes prevention, a coalition rates several possible health issues by size, seriousness, feasibility, and community concern before selecting the focus of a diabetes prevention initiative. What is the coalition doing?",
    choices: [
      { id: "A", text: "Prioritizing needs" },
      { id: "B", text: "Calculating reliability" },
      { id: "C", text: "Conducting outcome evaluation" },
      { id: "D", text: "Writing a media release" },
    ],
    correctAnswer: "A",
    explanation:
      "The coalition is using criteria to decide which identified need should be addressed first.",
    rationale: {
      correct:
        "The coalition is using criteria to decide which identified need should be addressed first.",
      distractors: {
        A: "",
        B: "Reliability concerns consistency of measurement.",
        C: "Outcome evaluation happens after implementation.",
        D: "A media release communicates information; it does not prioritize needs.",
      },
    },
    tags: ["prioritization", "needs assessment", "diabetes prevention", "worksite wellness program", "college students"],
  },

  {
    id: "HEP-021",
    domain: "Health Education Planning",
    difficulty: "advanced",
    stem: "In a FQHC focused on nutrition education, before choosing activities for a nutrition education program in a FQHC, the health educator reviews local data, interviews stakeholders, and identifies available community resources. What planning step is being conducted?",
    choices: [
      { id: "A", text: "Needs assessment" },
      { id: "B", text: "Outcome evaluation" },
      { id: "C", text: "Budget reconciliation" },
      { id: "D", text: "Random assignment" },
    ],
    correctAnswer: "A",
    explanation:
      "The educator is gathering information about needs, contributing factors, assets, and priorities before selecting strategies.",
    rationale: {
      correct:
        "The educator is gathering information about needs, contributing factors, assets, and priorities before selecting strategies.",
      distractors: {
        A: "",
        B: "Outcome evaluation occurs after implementation.",
        C: "Budget reconciliation compares planned and actual spending.",
        D: "Random assignment is a research design procedure.",
      },
    },
    tags: ["needs assessment", "program planning", "nutrition education", "FQHC", "new mothers"],
  },

  {
    id: "HEP-022",
    domain: "Health Education Planning",
    difficulty: "intermediate",
    stem: "In a senior center focused on mental health referral, which objective for a mental health referral lesson is written in the most measurable form?",
    choices: [
      { id: "A", text: "By the end of the session, 80% of participants will identify two recommended prevention actions." },
      { id: "B", text: "Participants will understand the topic." },
      { id: "C", text: "The educator will teach important information." },
      { id: "D", text: "The community will become healthier." },
    ],
    correctAnswer: "A",
    explanation:
      "The objective includes a time frame, criterion, audience, and observable behavior.",
    rationale: {
      correct:
        "The objective includes a time frame, criterion, audience, and observable behavior.",
      distractors: {
        A: "",
        B: "Understand is vague and difficult to observe.",
        C: "This describes the educator's activity, not participant performance.",
        D: "This is too broad to evaluate.",
      },
    },
    tags: ["SMART objectives", "planning", "mental health referral", "senior center", "middle school students"],
  },

  {
    id: "HEP-023",
    domain: "Health Education Planning",
    difficulty: "advanced",
    stem: "In a state health agency focused on vaping prevention, a state health agency program has strong enrollment, but caregivers often leave early because transportation, childcare, or scheduling barriers are unresolved. Which planning revision is MOST appropriate?",
    choices: [
      { id: "A", text: "Modify logistics to address the access barrier before expanding recruitment" },
      { id: "B", text: "Add more facts about disease severity" },
      { id: "C", text: "Remove participant feedback from planning" },
      { id: "D", text: "Wait until final outcome data before changing anything" },
    ],
    correctAnswer: "A",
    explanation:
      "The problem is an enabling/access barrier that limits dose received; logistics should be adjusted.",
    rationale: {
      correct:
        "The problem is an enabling/access barrier that limits dose received; logistics should be adjusted.",
      distractors: {
        A: "",
        B: "Severity information does not solve access barriers.",
        C: "Feedback is useful planning data.",
        D: "Waiting allows a known implementation barrier to continue.",
      },
    },
    tags: ["enabling factors", "access", "planning", "vaping prevention", "state health agency", "caregivers"],
  },

  {
    id: "HEP-024",
    domain: "Health Education Planning",
    difficulty: "advanced",
    stem: "In a nonprofit agency focused on opioid overdose prevention, a planning team maps resources, activities, outputs, short-term outcomes, and long-term outcomes for a opioid overdose prevention initiative. Which tool is being used?",
    choices: [
      { id: "A", text: "Logic model" },
      { id: "B", text: "Case definition" },
      { id: "C", text: "Consent form" },
      { id: "D", text: "Frequency table" },
    ],
    correctAnswer: "A",
    explanation:
      "A logic model links program resources and activities to intended outputs and outcomes.",
    rationale: {
      correct:
        "A logic model links program resources and activities to intended outputs and outcomes.",
      distractors: {
        A: "",
        B: "A case definition is used in surveillance.",
        C: "A consent form supports ethical participation.",
        D: "A frequency table summarizes data.",
      },
    },
    tags: ["logic model", "program planning", "opioid overdose prevention", "nonprofit agency", "parents"],
  },

  {
    id: "HEP-025",
    domain: "Health Education Planning",
    difficulty: "advanced",
    stem: "In a rural health partnership focused on physical activity, a coalition rates several possible health issues by size, seriousness, feasibility, and community concern before selecting the focus of a physical activity initiative. What is the coalition doing?",
    choices: [
      { id: "A", text: "Prioritizing needs" },
      { id: "B", text: "Calculating reliability" },
      { id: "C", text: "Conducting outcome evaluation" },
      { id: "D", text: "Writing a media release" },
    ],
    correctAnswer: "A",
    explanation:
      "The coalition is using criteria to decide which identified need should be addressed first.",
    rationale: {
      correct:
        "The coalition is using criteria to decide which identified need should be addressed first.",
      distractors: {
        A: "",
        B: "Reliability concerns consistency of measurement.",
        C: "Outcome evaluation happens after implementation.",
        D: "A media release communicates information; it does not prioritize needs.",
      },
    },
    tags: ["prioritization", "needs assessment", "physical activity", "rural health partnership", "college students"],
  },

  {
    id: "HEP-026",
    domain: "Health Education Planning",
    difficulty: "advanced",
    stem: "In a school district focused on HPV vaccination, before choosing activities for a HPV vaccination program in a school district, the health educator reviews local data, interviews stakeholders, and identifies available community resources. What planning step is being conducted?",
    choices: [
      { id: "A", text: "Needs assessment" },
      { id: "B", text: "Outcome evaluation" },
      { id: "C", text: "Budget reconciliation" },
      { id: "D", text: "Random assignment" },
    ],
    correctAnswer: "A",
    explanation:
      "The educator is gathering information about needs, contributing factors, assets, and priorities before selecting strategies.",
    rationale: {
      correct:
        "The educator is gathering information about needs, contributing factors, assets, and priorities before selecting strategies.",
      distractors: {
        A: "",
        B: "Outcome evaluation occurs after implementation.",
        C: "Budget reconciliation compares planned and actual spending.",
        D: "Random assignment is a research design procedure.",
      },
    },
    tags: ["needs assessment", "program planning", "HPV vaccination", "school district", "new mothers"],
  },

  {
    id: "HEP-027",
    domain: "Health Education Planning",
    difficulty: "intermediate",
    stem: "In a county health department focused on asthma management, which objective for a asthma management lesson is written in the most measurable form?",
    choices: [
      { id: "A", text: "By the end of the session, 80% of participants will identify two recommended prevention actions." },
      { id: "B", text: "Participants will understand the topic." },
      { id: "C", text: "The educator will teach important information." },
      { id: "D", text: "The community will become healthier." },
    ],
    correctAnswer: "A",
    explanation:
      "The objective includes a time frame, criterion, audience, and observable behavior.",
    rationale: {
      correct:
        "The objective includes a time frame, criterion, audience, and observable behavior.",
      distractors: {
        A: "",
        B: "Understand is vague and difficult to observe.",
        C: "This describes the educator's activity, not participant performance.",
        D: "This is too broad to evaluate.",
      },
    },
    tags: ["SMART objectives", "planning", "asthma management", "county health department", "middle school students"],
  },

  {
    id: "HEP-028",
    domain: "Health Education Planning",
    difficulty: "advanced",
    stem: "In a community coalition focused on STI screening, a community coalition program has strong enrollment, but caregivers often leave early because transportation, childcare, or scheduling barriers are unresolved. Which planning revision is MOST appropriate?",
    choices: [
      { id: "A", text: "Modify logistics to address the access barrier before expanding recruitment" },
      { id: "B", text: "Add more facts about disease severity" },
      { id: "C", text: "Remove participant feedback from planning" },
      { id: "D", text: "Wait until final outcome data before changing anything" },
    ],
    correctAnswer: "A",
    explanation:
      "The problem is an enabling/access barrier that limits dose received; logistics should be adjusted.",
    rationale: {
      correct:
        "The problem is an enabling/access barrier that limits dose received; logistics should be adjusted.",
      distractors: {
        A: "",
        B: "Severity information does not solve access barriers.",
        C: "Feedback is useful planning data.",
        D: "Waiting allows a known implementation barrier to continue.",
      },
    },
    tags: ["enabling factors", "access", "planning", "STI screening", "community coalition", "caregivers"],
  },

  {
    id: "HEP-029",
    domain: "Health Education Planning",
    difficulty: "advanced",
    stem: "In a university wellness center focused on concussion reporting, a planning team maps resources, activities, outputs, short-term outcomes, and long-term outcomes for a concussion reporting initiative. Which tool is being used?",
    choices: [
      { id: "A", text: "Logic model" },
      { id: "B", text: "Case definition" },
      { id: "C", text: "Consent form" },
      { id: "D", text: "Frequency table" },
    ],
    correctAnswer: "A",
    explanation:
      "A logic model links program resources and activities to intended outputs and outcomes.",
    rationale: {
      correct:
        "A logic model links program resources and activities to intended outputs and outcomes.",
      distractors: {
        A: "",
        B: "A case definition is used in surveillance.",
        C: "A consent form supports ethical participation.",
        D: "A frequency table summarizes data.",
      },
    },
    tags: ["logic model", "program planning", "concussion reporting", "university wellness center", "parents"],
  },

  {
    id: "HEP-030",
    domain: "Health Education Planning",
    difficulty: "advanced",
    stem: "In a worksite wellness program focused on diabetes prevention, a coalition rates several possible health issues by size, seriousness, feasibility, and community concern before selecting the focus of a diabetes prevention initiative. What is the coalition doing?",
    choices: [
      { id: "A", text: "Prioritizing needs" },
      { id: "B", text: "Calculating reliability" },
      { id: "C", text: "Conducting outcome evaluation" },
      { id: "D", text: "Writing a media release" },
    ],
    correctAnswer: "A",
    explanation:
      "The coalition is using criteria to decide which identified need should be addressed first.",
    rationale: {
      correct:
        "The coalition is using criteria to decide which identified need should be addressed first.",
      distractors: {
        A: "",
        B: "Reliability concerns consistency of measurement.",
        C: "Outcome evaluation happens after implementation.",
        D: "A media release communicates information; it does not prioritize needs.",
      },
    },
    tags: ["prioritization", "needs assessment", "diabetes prevention", "worksite wellness program", "college students"],
  },

  {
    id: "HEP-031",
    domain: "Health Education Planning",
    difficulty: "advanced",
    stem: "In a FQHC focused on nutrition education, before choosing activities for a nutrition education program in a FQHC, the health educator reviews local data, interviews stakeholders, and identifies available community resources. What planning step is being conducted?",
    choices: [
      { id: "A", text: "Needs assessment" },
      { id: "B", text: "Outcome evaluation" },
      { id: "C", text: "Budget reconciliation" },
      { id: "D", text: "Random assignment" },
    ],
    correctAnswer: "A",
    explanation:
      "The educator is gathering information about needs, contributing factors, assets, and priorities before selecting strategies.",
    rationale: {
      correct:
        "The educator is gathering information about needs, contributing factors, assets, and priorities before selecting strategies.",
      distractors: {
        A: "",
        B: "Outcome evaluation occurs after implementation.",
        C: "Budget reconciliation compares planned and actual spending.",
        D: "Random assignment is a research design procedure.",
      },
    },
    tags: ["needs assessment", "program planning", "nutrition education", "FQHC", "new mothers"],
  },

  {
    id: "HEP-032",
    domain: "Health Education Planning",
    difficulty: "intermediate",
    stem: "In a senior center focused on mental health referral, which objective for a mental health referral lesson is written in the most measurable form?",
    choices: [
      { id: "A", text: "By the end of the session, 80% of participants will identify two recommended prevention actions." },
      { id: "B", text: "Participants will understand the topic." },
      { id: "C", text: "The educator will teach important information." },
      { id: "D", text: "The community will become healthier." },
    ],
    correctAnswer: "A",
    explanation:
      "The objective includes a time frame, criterion, audience, and observable behavior.",
    rationale: {
      correct:
        "The objective includes a time frame, criterion, audience, and observable behavior.",
      distractors: {
        A: "",
        B: "Understand is vague and difficult to observe.",
        C: "This describes the educator's activity, not participant performance.",
        D: "This is too broad to evaluate.",
      },
    },
    tags: ["SMART objectives", "planning", "mental health referral", "senior center", "middle school students"],
  },

  {
    id: "HEP-033",
    domain: "Health Education Planning",
    difficulty: "advanced",
    stem: "In a state health agency focused on vaping prevention, a state health agency program has strong enrollment, but caregivers often leave early because transportation, childcare, or scheduling barriers are unresolved. Which planning revision is MOST appropriate?",
    choices: [
      { id: "A", text: "Modify logistics to address the access barrier before expanding recruitment" },
      { id: "B", text: "Add more facts about disease severity" },
      { id: "C", text: "Remove participant feedback from planning" },
      { id: "D", text: "Wait until final outcome data before changing anything" },
    ],
    correctAnswer: "A",
    explanation:
      "The problem is an enabling/access barrier that limits dose received; logistics should be adjusted.",
    rationale: {
      correct:
        "The problem is an enabling/access barrier that limits dose received; logistics should be adjusted.",
      distractors: {
        A: "",
        B: "Severity information does not solve access barriers.",
        C: "Feedback is useful planning data.",
        D: "Waiting allows a known implementation barrier to continue.",
      },
    },
    tags: ["enabling factors", "access", "planning", "vaping prevention", "state health agency", "caregivers"],
  },

  {
    id: "HEP-034",
    domain: "Health Education Planning",
    difficulty: "advanced",
    stem: "In a nonprofit agency focused on opioid overdose prevention, a planning team maps resources, activities, outputs, short-term outcomes, and long-term outcomes for a opioid overdose prevention initiative. Which tool is being used?",
    choices: [
      { id: "A", text: "Logic model" },
      { id: "B", text: "Case definition" },
      { id: "C", text: "Consent form" },
      { id: "D", text: "Frequency table" },
    ],
    correctAnswer: "A",
    explanation:
      "A logic model links program resources and activities to intended outputs and outcomes.",
    rationale: {
      correct:
        "A logic model links program resources and activities to intended outputs and outcomes.",
      distractors: {
        A: "",
        B: "A case definition is used in surveillance.",
        C: "A consent form supports ethical participation.",
        D: "A frequency table summarizes data.",
      },
    },
    tags: ["logic model", "program planning", "opioid overdose prevention", "nonprofit agency", "parents"],
  },

  {
    id: "HEP-035",
    domain: "Health Education Planning",
    difficulty: "advanced",
    stem: "In a rural health partnership focused on physical activity, a coalition rates several possible health issues by size, seriousness, feasibility, and community concern before selecting the focus of a physical activity initiative. What is the coalition doing?",
    choices: [
      { id: "A", text: "Prioritizing needs" },
      { id: "B", text: "Calculating reliability" },
      { id: "C", text: "Conducting outcome evaluation" },
      { id: "D", text: "Writing a media release" },
    ],
    correctAnswer: "A",
    explanation:
      "The coalition is using criteria to decide which identified need should be addressed first.",
    rationale: {
      correct:
        "The coalition is using criteria to decide which identified need should be addressed first.",
      distractors: {
        A: "",
        B: "Reliability concerns consistency of measurement.",
        C: "Outcome evaluation happens after implementation.",
        D: "A media release communicates information; it does not prioritize needs.",
      },
    },
    tags: ["prioritization", "needs assessment", "physical activity", "rural health partnership", "college students"],
  },

  {
    id: "HEP-036",
    domain: "Health Education Planning",
    difficulty: "advanced",
    stem: "In a school district focused on HPV vaccination, before choosing activities for a HPV vaccination program in a school district, the health educator reviews local data, interviews stakeholders, and identifies available community resources. What planning step is being conducted?",
    choices: [
      { id: "A", text: "Needs assessment" },
      { id: "B", text: "Outcome evaluation" },
      { id: "C", text: "Budget reconciliation" },
      { id: "D", text: "Random assignment" },
    ],
    correctAnswer: "A",
    explanation:
      "The educator is gathering information about needs, contributing factors, assets, and priorities before selecting strategies.",
    rationale: {
      correct:
        "The educator is gathering information about needs, contributing factors, assets, and priorities before selecting strategies.",
      distractors: {
        A: "",
        B: "Outcome evaluation occurs after implementation.",
        C: "Budget reconciliation compares planned and actual spending.",
        D: "Random assignment is a research design procedure.",
      },
    },
    tags: ["needs assessment", "program planning", "HPV vaccination", "school district", "new mothers"],
  },

  {
    id: "HEP-037",
    domain: "Health Education Planning",
    difficulty: "intermediate",
    stem: "In a county health department focused on asthma management, which objective for a asthma management lesson is written in the most measurable form?",
    choices: [
      { id: "A", text: "By the end of the session, 80% of participants will identify two recommended prevention actions." },
      { id: "B", text: "Participants will understand the topic." },
      { id: "C", text: "The educator will teach important information." },
      { id: "D", text: "The community will become healthier." },
    ],
    correctAnswer: "A",
    explanation:
      "The objective includes a time frame, criterion, audience, and observable behavior.",
    rationale: {
      correct:
        "The objective includes a time frame, criterion, audience, and observable behavior.",
      distractors: {
        A: "",
        B: "Understand is vague and difficult to observe.",
        C: "This describes the educator's activity, not participant performance.",
        D: "This is too broad to evaluate.",
      },
    },
    tags: ["SMART objectives", "planning", "asthma management", "county health department", "middle school students"],
  },

  {
    id: "HEP-038",
    domain: "Health Education Planning",
    difficulty: "advanced",
    stem: "In a community coalition focused on STI screening, a community coalition program has strong enrollment, but caregivers often leave early because transportation, childcare, or scheduling barriers are unresolved. Which planning revision is MOST appropriate?",
    choices: [
      { id: "A", text: "Modify logistics to address the access barrier before expanding recruitment" },
      { id: "B", text: "Add more facts about disease severity" },
      { id: "C", text: "Remove participant feedback from planning" },
      { id: "D", text: "Wait until final outcome data before changing anything" },
    ],
    correctAnswer: "A",
    explanation:
      "The problem is an enabling/access barrier that limits dose received; logistics should be adjusted.",
    rationale: {
      correct:
        "The problem is an enabling/access barrier that limits dose received; logistics should be adjusted.",
      distractors: {
        A: "",
        B: "Severity information does not solve access barriers.",
        C: "Feedback is useful planning data.",
        D: "Waiting allows a known implementation barrier to continue.",
      },
    },
    tags: ["enabling factors", "access", "planning", "STI screening", "community coalition", "caregivers"],
  },

  {
    id: "HEP-039",
    domain: "Health Education Planning",
    difficulty: "advanced",
    stem: "In a university wellness center focused on concussion reporting, a planning team maps resources, activities, outputs, short-term outcomes, and long-term outcomes for a concussion reporting initiative. Which tool is being used?",
    choices: [
      { id: "A", text: "Logic model" },
      { id: "B", text: "Case definition" },
      { id: "C", text: "Consent form" },
      { id: "D", text: "Frequency table" },
    ],
    correctAnswer: "A",
    explanation:
      "A logic model links program resources and activities to intended outputs and outcomes.",
    rationale: {
      correct:
        "A logic model links program resources and activities to intended outputs and outcomes.",
      distractors: {
        A: "",
        B: "A case definition is used in surveillance.",
        C: "A consent form supports ethical participation.",
        D: "A frequency table summarizes data.",
      },
    },
    tags: ["logic model", "program planning", "concussion reporting", "university wellness center", "parents"],
  },

  {
    id: "HEP-040",
    domain: "Health Education Planning",
    difficulty: "advanced",
    stem: "In a worksite wellness program focused on diabetes prevention, a coalition rates several possible health issues by size, seriousness, feasibility, and community concern before selecting the focus of a diabetes prevention initiative. What is the coalition doing?",
    choices: [
      { id: "A", text: "Prioritizing needs" },
      { id: "B", text: "Calculating reliability" },
      { id: "C", text: "Conducting outcome evaluation" },
      { id: "D", text: "Writing a media release" },
    ],
    correctAnswer: "A",
    explanation:
      "The coalition is using criteria to decide which identified need should be addressed first.",
    rationale: {
      correct:
        "The coalition is using criteria to decide which identified need should be addressed first.",
      distractors: {
        A: "",
        B: "Reliability concerns consistency of measurement.",
        C: "Outcome evaluation happens after implementation.",
        D: "A media release communicates information; it does not prioritize needs.",
      },
    },
    tags: ["prioritization", "needs assessment", "diabetes prevention", "worksite wellness program", "college students"],
  },

  {
    id: "HEP-041",
    domain: "Health Education Planning",
    difficulty: "advanced",
    stem: "In a FQHC focused on nutrition education, before choosing activities for a nutrition education program in a FQHC, the health educator reviews local data, interviews stakeholders, and identifies available community resources. What planning step is being conducted?",
    choices: [
      { id: "A", text: "Needs assessment" },
      { id: "B", text: "Outcome evaluation" },
      { id: "C", text: "Budget reconciliation" },
      { id: "D", text: "Random assignment" },
    ],
    correctAnswer: "A",
    explanation:
      "The educator is gathering information about needs, contributing factors, assets, and priorities before selecting strategies.",
    rationale: {
      correct:
        "The educator is gathering information about needs, contributing factors, assets, and priorities before selecting strategies.",
      distractors: {
        A: "",
        B: "Outcome evaluation occurs after implementation.",
        C: "Budget reconciliation compares planned and actual spending.",
        D: "Random assignment is a research design procedure.",
      },
    },
    tags: ["needs assessment", "program planning", "nutrition education", "FQHC", "new mothers"],
  },

  {
    id: "HEP-042",
    domain: "Health Education Planning",
    difficulty: "intermediate",
    stem: "In a senior center focused on mental health referral, which objective for a mental health referral lesson is written in the most measurable form?",
    choices: [
      { id: "A", text: "By the end of the session, 80% of participants will identify two recommended prevention actions." },
      { id: "B", text: "Participants will understand the topic." },
      { id: "C", text: "The educator will teach important information." },
      { id: "D", text: "The community will become healthier." },
    ],
    correctAnswer: "A",
    explanation:
      "The objective includes a time frame, criterion, audience, and observable behavior.",
    rationale: {
      correct:
        "The objective includes a time frame, criterion, audience, and observable behavior.",
      distractors: {
        A: "",
        B: "Understand is vague and difficult to observe.",
        C: "This describes the educator's activity, not participant performance.",
        D: "This is too broad to evaluate.",
      },
    },
    tags: ["SMART objectives", "planning", "mental health referral", "senior center", "middle school students"],
  },

  {
    id: "HEP-043",
    domain: "Health Education Planning",
    difficulty: "advanced",
    stem: "In a state health agency focused on vaping prevention, a state health agency program has strong enrollment, but caregivers often leave early because transportation, childcare, or scheduling barriers are unresolved. Which planning revision is MOST appropriate?",
    choices: [
      { id: "A", text: "Modify logistics to address the access barrier before expanding recruitment" },
      { id: "B", text: "Add more facts about disease severity" },
      { id: "C", text: "Remove participant feedback from planning" },
      { id: "D", text: "Wait until final outcome data before changing anything" },
    ],
    correctAnswer: "A",
    explanation:
      "The problem is an enabling/access barrier that limits dose received; logistics should be adjusted.",
    rationale: {
      correct:
        "The problem is an enabling/access barrier that limits dose received; logistics should be adjusted.",
      distractors: {
        A: "",
        B: "Severity information does not solve access barriers.",
        C: "Feedback is useful planning data.",
        D: "Waiting allows a known implementation barrier to continue.",
      },
    },
    tags: ["enabling factors", "access", "planning", "vaping prevention", "state health agency", "caregivers"],
  },

  {
    id: "AE-001",
    domain: "Assessment & Evaluation",
    difficulty: "advanced",
    stem: "A university wellness center program reports that nearly all asthma management lessons were delivered as planned, but participant behavior did not change. Which conclusion is MOST appropriate?",
    choices: [
      { id: "A", text: "Implementation fidelity was high, but the desired outcome was not achieved" },
      { id: "B", text: "The program cannot be evaluated" },
      { id: "C", text: "The process result proves long-term effectiveness" },
      { id: "D", text: "The program automatically had low reach" },
    ],
    correctAnswer: "A",
    explanation:
      "Delivery data describe fidelity, while behavior data describe impact or outcome.",
    rationale: {
      correct:
        "Delivery data describe fidelity, while behavior data describe impact or outcome.",
      distractors: {
        A: "",
        B: "Programs can be evaluated even when implemented well.",
        C: "Process success does not prove outcomes.",
        D: "Reach concerns who participated, which is not stated.",
      },
    },
    tags: ["process evaluation", "outcome evaluation", "fidelity"],
  },

  {
    id: "AE-002",
    domain: "Assessment & Evaluation",
    difficulty: "intermediate",
    stem: "A survey item for a STI screening program asks, 'How helpful was our excellent and highly successful program?' What is the main problem?",
    choices: [
      { id: "A", text: "It is leading" },
      { id: "B", text: "It is anonymous" },
      { id: "C", text: "It is too short" },
      { id: "D", text: "It uses response options" },
    ],
    correctAnswer: "A",
    explanation:
      "The wording signals that a positive answer is expected, which can bias responses.",
    rationale: {
      correct:
        "The wording signals that a positive answer is expected, which can bias responses.",
      distractors: {
        A: "",
        B: "Anonymity is not the flaw.",
        C: "Length is not the problem.",
        D: "Response options can be appropriate when wording is neutral.",
      },
    },
    tags: ["survey design", "bias"],
  },

  {
    id: "AE-003",
    domain: "Assessment & Evaluation",
    difficulty: "advanced",
    stem: "A health educator changes several items on a validated scale before using it with middle school students. What should happen before the results guide major decisions?",
    choices: [
      { id: "A", text: "Reassess reliability and validity with the intended audience" },
      { id: "B", text: "Assume the original validation fully applies" },
      { id: "C", text: "Use only favorable items" },
      { id: "D", text: "Remove all demographic questions" },
    ],
    correctAnswer: "A",
    explanation:
      "Substantial item changes can affect whether the instrument measures accurately and consistently.",
    rationale: {
      correct:
        "Substantial item changes can affect whether the instrument measures accurately and consistently.",
      distractors: {
        A: "",
        B: "Original validation may not apply after major changes.",
        C: "Selecting favorable items creates bias.",
        D: "Removing demographics does not address measurement quality.",
      },
    },
    tags: ["validity", "reliability", "instrument adaptation"],
  },

  {
    id: "AE-004",
    domain: "Assessment & Evaluation",
    difficulty: "advanced",
    stem: "A senior center compares diabetes prevention outcomes for participants with similar nonparticipants. Which feature strengthens interpretation of program effects?",
    choices: [
      { id: "A", text: "Use of a comparison group" },
      { id: "B", text: "Use of a slogan" },
      { id: "C", text: "Use of a flyer count" },
      { id: "D", text: "Use of a single testimonial" },
    ],
    correctAnswer: "A",
    explanation:
      "A comparison group helps estimate whether observed changes may be associated with the program.",
    rationale: {
      correct:
        "A comparison group helps estimate whether observed changes may be associated with the program.",
      distractors: {
        A: "",
        B: "A slogan is a communication tool.",
        C: "Flyer counts are outputs.",
        D: "A testimonial alone does not strengthen causal interpretation.",
      },
    },
    tags: ["evaluation design", "comparison group"],
  },

  {
    id: "AE-005",
    domain: "Assessment & Evaluation",
    difficulty: "advanced",
    stem: "A nutrition education evaluation shows improved knowledge immediately after instruction, but no behavior change at three months. What is the BEST interpretation?",
    choices: [
      { id: "A", text: "The program may have achieved immediate impact without sustained behavior outcome" },
      { id: "B", text: "The program definitely had no value" },
      { id: "C", text: "The survey must be invalid" },
      { id: "D", text: "The budget caused the result" },
    ],
    correctAnswer: "A",
    explanation:
      "Immediate knowledge gain and later behavior change are different evaluation outcomes.",
    rationale: {
      correct:
        "Immediate knowledge gain and later behavior change are different evaluation outcomes.",
      distractors: {
        A: "",
        B: "A lack of behavior change does not mean there was no learning.",
        C: "The stem does not prove invalid measurement.",
        D: "Budget is not presented as the cause.",
      },
    },
    tags: ["impact evaluation", "outcome evaluation"],
  },

  {
    id: "AE-006",
    domain: "Assessment & Evaluation",
    difficulty: "advanced",
    stem: "In a nonprofit agency focused on mental health referral, a nonprofit agency program reports that nearly all mental health referral lessons were delivered as planned, but participant behavior did not change. Which conclusion is MOST appropriate?",
    choices: [
      { id: "A", text: "Implementation fidelity was high, but the desired outcome was not achieved" },
      { id: "B", text: "The program cannot be evaluated" },
      { id: "C", text: "The process result proves long-term effectiveness" },
      { id: "D", text: "The program automatically had low reach" },
    ],
    correctAnswer: "A",
    explanation:
      "Delivery data describe fidelity, while behavior data describe impact or outcome.",
    rationale: {
      correct:
        "Delivery data describe fidelity, while behavior data describe impact or outcome.",
      distractors: {
        A: "",
        B: "Programs can be evaluated even when implemented well.",
        C: "Process success does not prove outcomes.",
        D: "Reach concerns who participated, which is not stated.",
      },
    },
    tags: ["process evaluation", "outcome evaluation", "fidelity", "mental health referral", "nonprofit agency", "college students"],
  },

  {
    id: "AE-007",
    domain: "Assessment & Evaluation",
    difficulty: "intermediate",
    stem: "In a rural health partnership focused on vaping prevention, a survey item for a vaping prevention program asks, 'How helpful was our excellent and highly successful program?' What is the main problem?",
    choices: [
      { id: "A", text: "It is leading" },
      { id: "B", text: "It is anonymous" },
      { id: "C", text: "It is too short" },
      { id: "D", text: "It uses response options" },
    ],
    correctAnswer: "A",
    explanation:
      "The wording signals that a positive answer is expected, which can bias responses.",
    rationale: {
      correct:
        "The wording signals that a positive answer is expected, which can bias responses.",
      distractors: {
        A: "",
        B: "Anonymity is not the flaw.",
        C: "Length is not the problem.",
        D: "Response options can be appropriate when wording is neutral.",
      },
    },
    tags: ["survey design", "bias", "vaping prevention", "rural health partnership", "new mothers"],
  },

  {
    id: "AE-008",
    domain: "Assessment & Evaluation",
    difficulty: "advanced",
    stem: "In a school district focused on opioid overdose prevention, a health educator changes several items on a validated scale before using it with middle school students. What should happen before the results guide major decisions?",
    choices: [
      { id: "A", text: "Reassess reliability and validity with the intended audience" },
      { id: "B", text: "Assume the original validation fully applies" },
      { id: "C", text: "Use only favorable items" },
      { id: "D", text: "Remove all demographic questions" },
    ],
    correctAnswer: "A",
    explanation:
      "Substantial item changes can affect whether the instrument measures accurately and consistently.",
    rationale: {
      correct:
        "Substantial item changes can affect whether the instrument measures accurately and consistently.",
      distractors: {
        A: "",
        B: "Original validation may not apply after major changes.",
        C: "Selecting favorable items creates bias.",
        D: "Removing demographics does not address measurement quality.",
      },
    },
    tags: ["validity", "reliability", "instrument adaptation", "opioid overdose prevention", "school district", "middle school students"],
  },

  {
    id: "AE-009",
    domain: "Assessment & Evaluation",
    difficulty: "advanced",
    stem: "In a county health department focused on physical activity, a county health department compares physical activity outcomes for participants with similar nonparticipants. Which feature strengthens interpretation of program effects?",
    choices: [
      { id: "A", text: "Use of a comparison group" },
      { id: "B", text: "Use of a slogan" },
      { id: "C", text: "Use of a flyer count" },
      { id: "D", text: "Use of a single testimonial" },
    ],
    correctAnswer: "A",
    explanation:
      "A comparison group helps estimate whether observed changes may be associated with the program.",
    rationale: {
      correct:
        "A comparison group helps estimate whether observed changes may be associated with the program.",
      distractors: {
        A: "",
        B: "A slogan is a communication tool.",
        C: "Flyer counts are outputs.",
        D: "A testimonial alone does not strengthen causal interpretation.",
      },
    },
    tags: ["evaluation design", "comparison group", "physical activity", "county health department", "caregivers"],
  },

  {
    id: "AE-010",
    domain: "Assessment & Evaluation",
    difficulty: "advanced",
    stem: "In a community coalition focused on HPV vaccination, a HPV vaccination evaluation shows improved knowledge immediately after instruction, but no behavior change at three months. What is the BEST interpretation?",
    choices: [
      { id: "A", text: "The program may have achieved immediate impact without sustained behavior outcome" },
      { id: "B", text: "The program definitely had no value" },
      { id: "C", text: "The survey must be invalid" },
      { id: "D", text: "The budget caused the result" },
    ],
    correctAnswer: "A",
    explanation:
      "Immediate knowledge gain and later behavior change are different evaluation outcomes.",
    rationale: {
      correct:
        "Immediate knowledge gain and later behavior change are different evaluation outcomes.",
      distractors: {
        A: "",
        B: "A lack of behavior change does not mean there was no learning.",
        C: "The stem does not prove invalid measurement.",
        D: "Budget is not presented as the cause.",
      },
    },
    tags: ["impact evaluation", "outcome evaluation", "HPV vaccination", "community coalition", "parents"],
  },

  {
    id: "AE-011",
    domain: "Assessment & Evaluation",
    difficulty: "advanced",
    stem: "In a university wellness center focused on asthma management, a university wellness center program reports that nearly all asthma management lessons were delivered as planned, but participant behavior did not change. Which conclusion is MOST appropriate?",
    choices: [
      { id: "A", text: "Implementation fidelity was high, but the desired outcome was not achieved" },
      { id: "B", text: "The program cannot be evaluated" },
      { id: "C", text: "The process result proves long-term effectiveness" },
      { id: "D", text: "The program automatically had low reach" },
    ],
    correctAnswer: "A",
    explanation:
      "Delivery data describe fidelity, while behavior data describe impact or outcome.",
    rationale: {
      correct:
        "Delivery data describe fidelity, while behavior data describe impact or outcome.",
      distractors: {
        A: "",
        B: "Programs can be evaluated even when implemented well.",
        C: "Process success does not prove outcomes.",
        D: "Reach concerns who participated, which is not stated.",
      },
    },
    tags: ["process evaluation", "outcome evaluation", "fidelity", "asthma management", "university wellness center", "college students"],
  },

  {
    id: "AE-012",
    domain: "Assessment & Evaluation",
    difficulty: "intermediate",
    stem: "In a worksite wellness program focused on STI screening, a survey item for a STI screening program asks, 'How helpful was our excellent and highly successful program?' What is the main problem?",
    choices: [
      { id: "A", text: "It is leading" },
      { id: "B", text: "It is anonymous" },
      { id: "C", text: "It is too short" },
      { id: "D", text: "It uses response options" },
    ],
    correctAnswer: "A",
    explanation:
      "The wording signals that a positive answer is expected, which can bias responses.",
    rationale: {
      correct:
        "The wording signals that a positive answer is expected, which can bias responses.",
      distractors: {
        A: "",
        B: "Anonymity is not the flaw.",
        C: "Length is not the problem.",
        D: "Response options can be appropriate when wording is neutral.",
      },
    },
    tags: ["survey design", "bias", "STI screening", "worksite wellness program", "new mothers"],
  },

  {
    id: "AE-013",
    domain: "Assessment & Evaluation",
    difficulty: "advanced",
    stem: "In a FQHC focused on concussion reporting, a health educator changes several items on a validated scale before using it with middle school students. What should happen before the results guide major decisions?",
    choices: [
      { id: "A", text: "Reassess reliability and validity with the intended audience" },
      { id: "B", text: "Assume the original validation fully applies" },
      { id: "C", text: "Use only favorable items" },
      { id: "D", text: "Remove all demographic questions" },
    ],
    correctAnswer: "A",
    explanation:
      "Substantial item changes can affect whether the instrument measures accurately and consistently.",
    rationale: {
      correct:
        "Substantial item changes can affect whether the instrument measures accurately and consistently.",
      distractors: {
        A: "",
        B: "Original validation may not apply after major changes.",
        C: "Selecting favorable items creates bias.",
        D: "Removing demographics does not address measurement quality.",
      },
    },
    tags: ["validity", "reliability", "instrument adaptation", "concussion reporting", "FQHC", "middle school students"],
  },

  {
    id: "AE-014",
    domain: "Assessment & Evaluation",
    difficulty: "advanced",
    stem: "In a senior center focused on diabetes prevention, a senior center compares diabetes prevention outcomes for participants with similar nonparticipants. Which feature strengthens interpretation of program effects?",
    choices: [
      { id: "A", text: "Use of a comparison group" },
      { id: "B", text: "Use of a slogan" },
      { id: "C", text: "Use of a flyer count" },
      { id: "D", text: "Use of a single testimonial" },
    ],
    correctAnswer: "A",
    explanation:
      "A comparison group helps estimate whether observed changes may be associated with the program.",
    rationale: {
      correct:
        "A comparison group helps estimate whether observed changes may be associated with the program.",
      distractors: {
        A: "",
        B: "A slogan is a communication tool.",
        C: "Flyer counts are outputs.",
        D: "A testimonial alone does not strengthen causal interpretation.",
      },
    },
    tags: ["evaluation design", "comparison group", "diabetes prevention", "senior center", "caregivers"],
  },

  {
    id: "AE-015",
    domain: "Assessment & Evaluation",
    difficulty: "advanced",
    stem: "In a state health agency focused on nutrition education, a nutrition education evaluation shows improved knowledge immediately after instruction, but no behavior change at three months. What is the BEST interpretation?",
    choices: [
      { id: "A", text: "The program may have achieved immediate impact without sustained behavior outcome" },
      { id: "B", text: "The program definitely had no value" },
      { id: "C", text: "The survey must be invalid" },
      { id: "D", text: "The budget caused the result" },
    ],
    correctAnswer: "A",
    explanation:
      "Immediate knowledge gain and later behavior change are different evaluation outcomes.",
    rationale: {
      correct:
        "Immediate knowledge gain and later behavior change are different evaluation outcomes.",
      distractors: {
        A: "",
        B: "A lack of behavior change does not mean there was no learning.",
        C: "The stem does not prove invalid measurement.",
        D: "Budget is not presented as the cause.",
      },
    },
    tags: ["impact evaluation", "outcome evaluation", "nutrition education", "state health agency", "parents"],
  },

  {
    id: "AE-016",
    domain: "Assessment & Evaluation",
    difficulty: "advanced",
    stem: "In a nonprofit agency focused on mental health referral, a nonprofit agency program reports that nearly all mental health referral lessons were delivered as planned, but participant behavior did not change. Which conclusion is MOST appropriate?",
    choices: [
      { id: "A", text: "Implementation fidelity was high, but the desired outcome was not achieved" },
      { id: "B", text: "The program cannot be evaluated" },
      { id: "C", text: "The process result proves long-term effectiveness" },
      { id: "D", text: "The program automatically had low reach" },
    ],
    correctAnswer: "A",
    explanation:
      "Delivery data describe fidelity, while behavior data describe impact or outcome.",
    rationale: {
      correct:
        "Delivery data describe fidelity, while behavior data describe impact or outcome.",
      distractors: {
        A: "",
        B: "Programs can be evaluated even when implemented well.",
        C: "Process success does not prove outcomes.",
        D: "Reach concerns who participated, which is not stated.",
      },
    },
    tags: ["process evaluation", "outcome evaluation", "fidelity", "mental health referral", "nonprofit agency", "college students"],
  },

  {
    id: "AE-017",
    domain: "Assessment & Evaluation",
    difficulty: "intermediate",
    stem: "In a rural health partnership focused on vaping prevention, a survey item for a vaping prevention program asks, 'How helpful was our excellent and highly successful program?' What is the main problem?",
    choices: [
      { id: "A", text: "It is leading" },
      { id: "B", text: "It is anonymous" },
      { id: "C", text: "It is too short" },
      { id: "D", text: "It uses response options" },
    ],
    correctAnswer: "A",
    explanation:
      "The wording signals that a positive answer is expected, which can bias responses.",
    rationale: {
      correct:
        "The wording signals that a positive answer is expected, which can bias responses.",
      distractors: {
        A: "",
        B: "Anonymity is not the flaw.",
        C: "Length is not the problem.",
        D: "Response options can be appropriate when wording is neutral.",
      },
    },
    tags: ["survey design", "bias", "vaping prevention", "rural health partnership", "new mothers"],
  },

  {
    id: "AE-018",
    domain: "Assessment & Evaluation",
    difficulty: "advanced",
    stem: "In a school district focused on opioid overdose prevention, a health educator changes several items on a validated scale before using it with middle school students. What should happen before the results guide major decisions?",
    choices: [
      { id: "A", text: "Reassess reliability and validity with the intended audience" },
      { id: "B", text: "Assume the original validation fully applies" },
      { id: "C", text: "Use only favorable items" },
      { id: "D", text: "Remove all demographic questions" },
    ],
    correctAnswer: "A",
    explanation:
      "Substantial item changes can affect whether the instrument measures accurately and consistently.",
    rationale: {
      correct:
        "Substantial item changes can affect whether the instrument measures accurately and consistently.",
      distractors: {
        A: "",
        B: "Original validation may not apply after major changes.",
        C: "Selecting favorable items creates bias.",
        D: "Removing demographics does not address measurement quality.",
      },
    },
    tags: ["validity", "reliability", "instrument adaptation", "opioid overdose prevention", "school district", "middle school students"],
  },

  {
    id: "AE-019",
    domain: "Assessment & Evaluation",
    difficulty: "advanced",
    stem: "In a county health department focused on physical activity, a county health department compares physical activity outcomes for participants with similar nonparticipants. Which feature strengthens interpretation of program effects?",
    choices: [
      { id: "A", text: "Use of a comparison group" },
      { id: "B", text: "Use of a slogan" },
      { id: "C", text: "Use of a flyer count" },
      { id: "D", text: "Use of a single testimonial" },
    ],
    correctAnswer: "A",
    explanation:
      "A comparison group helps estimate whether observed changes may be associated with the program.",
    rationale: {
      correct:
        "A comparison group helps estimate whether observed changes may be associated with the program.",
      distractors: {
        A: "",
        B: "A slogan is a communication tool.",
        C: "Flyer counts are outputs.",
        D: "A testimonial alone does not strengthen causal interpretation.",
      },
    },
    tags: ["evaluation design", "comparison group", "physical activity", "county health department", "caregivers"],
  },

  {
    id: "AE-020",
    domain: "Assessment & Evaluation",
    difficulty: "advanced",
    stem: "In a community coalition focused on HPV vaccination, a HPV vaccination evaluation shows improved knowledge immediately after instruction, but no behavior change at three months. What is the BEST interpretation?",
    choices: [
      { id: "A", text: "The program may have achieved immediate impact without sustained behavior outcome" },
      { id: "B", text: "The program definitely had no value" },
      { id: "C", text: "The survey must be invalid" },
      { id: "D", text: "The budget caused the result" },
    ],
    correctAnswer: "A",
    explanation:
      "Immediate knowledge gain and later behavior change are different evaluation outcomes.",
    rationale: {
      correct:
        "Immediate knowledge gain and later behavior change are different evaluation outcomes.",
      distractors: {
        A: "",
        B: "A lack of behavior change does not mean there was no learning.",
        C: "The stem does not prove invalid measurement.",
        D: "Budget is not presented as the cause.",
      },
    },
    tags: ["impact evaluation", "outcome evaluation", "HPV vaccination", "community coalition", "parents"],
  },

  {
    id: "AE-021",
    domain: "Assessment & Evaluation",
    difficulty: "advanced",
    stem: "In a university wellness center focused on asthma management, a university wellness center program reports that nearly all asthma management lessons were delivered as planned, but participant behavior did not change. Which conclusion is MOST appropriate?",
    choices: [
      { id: "A", text: "Implementation fidelity was high, but the desired outcome was not achieved" },
      { id: "B", text: "The program cannot be evaluated" },
      { id: "C", text: "The process result proves long-term effectiveness" },
      { id: "D", text: "The program automatically had low reach" },
    ],
    correctAnswer: "A",
    explanation:
      "Delivery data describe fidelity, while behavior data describe impact or outcome.",
    rationale: {
      correct:
        "Delivery data describe fidelity, while behavior data describe impact or outcome.",
      distractors: {
        A: "",
        B: "Programs can be evaluated even when implemented well.",
        C: "Process success does not prove outcomes.",
        D: "Reach concerns who participated, which is not stated.",
      },
    },
    tags: ["process evaluation", "outcome evaluation", "fidelity", "asthma management", "university wellness center", "college students"],
  },

  {
    id: "AE-022",
    domain: "Assessment & Evaluation",
    difficulty: "intermediate",
    stem: "In a worksite wellness program focused on STI screening, a survey item for a STI screening program asks, 'How helpful was our excellent and highly successful program?' What is the main problem?",
    choices: [
      { id: "A", text: "It is leading" },
      { id: "B", text: "It is anonymous" },
      { id: "C", text: "It is too short" },
      { id: "D", text: "It uses response options" },
    ],
    correctAnswer: "A",
    explanation:
      "The wording signals that a positive answer is expected, which can bias responses.",
    rationale: {
      correct:
        "The wording signals that a positive answer is expected, which can bias responses.",
      distractors: {
        A: "",
        B: "Anonymity is not the flaw.",
        C: "Length is not the problem.",
        D: "Response options can be appropriate when wording is neutral.",
      },
    },
    tags: ["survey design", "bias", "STI screening", "worksite wellness program", "new mothers"],
  },

  {
    id: "AE-023",
    domain: "Assessment & Evaluation",
    difficulty: "advanced",
    stem: "In a FQHC focused on concussion reporting, a health educator changes several items on a validated scale before using it with middle school students. What should happen before the results guide major decisions?",
    choices: [
      { id: "A", text: "Reassess reliability and validity with the intended audience" },
      { id: "B", text: "Assume the original validation fully applies" },
      { id: "C", text: "Use only favorable items" },
      { id: "D", text: "Remove all demographic questions" },
    ],
    correctAnswer: "A",
    explanation:
      "Substantial item changes can affect whether the instrument measures accurately and consistently.",
    rationale: {
      correct:
        "Substantial item changes can affect whether the instrument measures accurately and consistently.",
      distractors: {
        A: "",
        B: "Original validation may not apply after major changes.",
        C: "Selecting favorable items creates bias.",
        D: "Removing demographics does not address measurement quality.",
      },
    },
    tags: ["validity", "reliability", "instrument adaptation", "concussion reporting", "FQHC", "middle school students"],
  },

  {
    id: "AE-024",
    domain: "Assessment & Evaluation",
    difficulty: "advanced",
    stem: "In a senior center focused on diabetes prevention, a senior center compares diabetes prevention outcomes for participants with similar nonparticipants. Which feature strengthens interpretation of program effects?",
    choices: [
      { id: "A", text: "Use of a comparison group" },
      { id: "B", text: "Use of a slogan" },
      { id: "C", text: "Use of a flyer count" },
      { id: "D", text: "Use of a single testimonial" },
    ],
    correctAnswer: "A",
    explanation:
      "A comparison group helps estimate whether observed changes may be associated with the program.",
    rationale: {
      correct:
        "A comparison group helps estimate whether observed changes may be associated with the program.",
      distractors: {
        A: "",
        B: "A slogan is a communication tool.",
        C: "Flyer counts are outputs.",
        D: "A testimonial alone does not strengthen causal interpretation.",
      },
    },
    tags: ["evaluation design", "comparison group", "diabetes prevention", "senior center", "caregivers"],
  },

  {
    id: "AE-025",
    domain: "Assessment & Evaluation",
    difficulty: "advanced",
    stem: "In a state health agency focused on nutrition education, a nutrition education evaluation shows improved knowledge immediately after instruction, but no behavior change at three months. What is the BEST interpretation?",
    choices: [
      { id: "A", text: "The program may have achieved immediate impact without sustained behavior outcome" },
      { id: "B", text: "The program definitely had no value" },
      { id: "C", text: "The survey must be invalid" },
      { id: "D", text: "The budget caused the result" },
    ],
    correctAnswer: "A",
    explanation:
      "Immediate knowledge gain and later behavior change are different evaluation outcomes.",
    rationale: {
      correct:
        "Immediate knowledge gain and later behavior change are different evaluation outcomes.",
      distractors: {
        A: "",
        B: "A lack of behavior change does not mean there was no learning.",
        C: "The stem does not prove invalid measurement.",
        D: "Budget is not presented as the cause.",
      },
    },
    tags: ["impact evaluation", "outcome evaluation", "nutrition education", "state health agency", "parents"],
  },

  {
    id: "AE-026",
    domain: "Assessment & Evaluation",
    difficulty: "advanced",
    stem: "In a nonprofit agency focused on mental health referral, a nonprofit agency program reports that nearly all mental health referral lessons were delivered as planned, but participant behavior did not change. Which conclusion is MOST appropriate?",
    choices: [
      { id: "A", text: "Implementation fidelity was high, but the desired outcome was not achieved" },
      { id: "B", text: "The program cannot be evaluated" },
      { id: "C", text: "The process result proves long-term effectiveness" },
      { id: "D", text: "The program automatically had low reach" },
    ],
    correctAnswer: "A",
    explanation:
      "Delivery data describe fidelity, while behavior data describe impact or outcome.",
    rationale: {
      correct:
        "Delivery data describe fidelity, while behavior data describe impact or outcome.",
      distractors: {
        A: "",
        B: "Programs can be evaluated even when implemented well.",
        C: "Process success does not prove outcomes.",
        D: "Reach concerns who participated, which is not stated.",
      },
    },
    tags: ["process evaluation", "outcome evaluation", "fidelity", "mental health referral", "nonprofit agency", "college students"],
  },

  {
    id: "AE-027",
    domain: "Assessment & Evaluation",
    difficulty: "intermediate",
    stem: "In a rural health partnership focused on vaping prevention, a survey item for a vaping prevention program asks, 'How helpful was our excellent and highly successful program?' What is the main problem?",
    choices: [
      { id: "A", text: "It is leading" },
      { id: "B", text: "It is anonymous" },
      { id: "C", text: "It is too short" },
      { id: "D", text: "It uses response options" },
    ],
    correctAnswer: "A",
    explanation:
      "The wording signals that a positive answer is expected, which can bias responses.",
    rationale: {
      correct:
        "The wording signals that a positive answer is expected, which can bias responses.",
      distractors: {
        A: "",
        B: "Anonymity is not the flaw.",
        C: "Length is not the problem.",
        D: "Response options can be appropriate when wording is neutral.",
      },
    },
    tags: ["survey design", "bias", "vaping prevention", "rural health partnership", "new mothers"],
  },

  {
    id: "AE-028",
    domain: "Assessment & Evaluation",
    difficulty: "advanced",
    stem: "In a school district focused on opioid overdose prevention, a health educator changes several items on a validated scale before using it with middle school students. What should happen before the results guide major decisions?",
    choices: [
      { id: "A", text: "Reassess reliability and validity with the intended audience" },
      { id: "B", text: "Assume the original validation fully applies" },
      { id: "C", text: "Use only favorable items" },
      { id: "D", text: "Remove all demographic questions" },
    ],
    correctAnswer: "A",
    explanation:
      "Substantial item changes can affect whether the instrument measures accurately and consistently.",
    rationale: {
      correct:
        "Substantial item changes can affect whether the instrument measures accurately and consistently.",
      distractors: {
        A: "",
        B: "Original validation may not apply after major changes.",
        C: "Selecting favorable items creates bias.",
        D: "Removing demographics does not address measurement quality.",
      },
    },
    tags: ["validity", "reliability", "instrument adaptation", "opioid overdose prevention", "school district", "middle school students"],
  },

  {
    id: "AE-029",
    domain: "Assessment & Evaluation",
    difficulty: "advanced",
    stem: "In a county health department focused on physical activity, a county health department compares physical activity outcomes for participants with similar nonparticipants. Which feature strengthens interpretation of program effects?",
    choices: [
      { id: "A", text: "Use of a comparison group" },
      { id: "B", text: "Use of a slogan" },
      { id: "C", text: "Use of a flyer count" },
      { id: "D", text: "Use of a single testimonial" },
    ],
    correctAnswer: "A",
    explanation:
      "A comparison group helps estimate whether observed changes may be associated with the program.",
    rationale: {
      correct:
        "A comparison group helps estimate whether observed changes may be associated with the program.",
      distractors: {
        A: "",
        B: "A slogan is a communication tool.",
        C: "Flyer counts are outputs.",
        D: "A testimonial alone does not strengthen causal interpretation.",
      },
    },
    tags: ["evaluation design", "comparison group", "physical activity", "county health department", "caregivers"],
  },

  {
    id: "AE-030",
    domain: "Assessment & Evaluation",
    difficulty: "advanced",
    stem: "In a community coalition focused on HPV vaccination, a HPV vaccination evaluation shows improved knowledge immediately after instruction, but no behavior change at three months. What is the BEST interpretation?",
    choices: [
      { id: "A", text: "The program may have achieved immediate impact without sustained behavior outcome" },
      { id: "B", text: "The program definitely had no value" },
      { id: "C", text: "The survey must be invalid" },
      { id: "D", text: "The budget caused the result" },
    ],
    correctAnswer: "A",
    explanation:
      "Immediate knowledge gain and later behavior change are different evaluation outcomes.",
    rationale: {
      correct:
        "Immediate knowledge gain and later behavior change are different evaluation outcomes.",
      distractors: {
        A: "",
        B: "A lack of behavior change does not mean there was no learning.",
        C: "The stem does not prove invalid measurement.",
        D: "Budget is not presented as the cause.",
      },
    },
    tags: ["impact evaluation", "outcome evaluation", "HPV vaccination", "community coalition", "parents"],
  },

  {
    id: "AE-031",
    domain: "Assessment & Evaluation",
    difficulty: "advanced",
    stem: "In a university wellness center focused on asthma management, a university wellness center program reports that nearly all asthma management lessons were delivered as planned, but participant behavior did not change. Which conclusion is MOST appropriate?",
    choices: [
      { id: "A", text: "Implementation fidelity was high, but the desired outcome was not achieved" },
      { id: "B", text: "The program cannot be evaluated" },
      { id: "C", text: "The process result proves long-term effectiveness" },
      { id: "D", text: "The program automatically had low reach" },
    ],
    correctAnswer: "A",
    explanation:
      "Delivery data describe fidelity, while behavior data describe impact or outcome.",
    rationale: {
      correct:
        "Delivery data describe fidelity, while behavior data describe impact or outcome.",
      distractors: {
        A: "",
        B: "Programs can be evaluated even when implemented well.",
        C: "Process success does not prove outcomes.",
        D: "Reach concerns who participated, which is not stated.",
      },
    },
    tags: ["process evaluation", "outcome evaluation", "fidelity", "asthma management", "university wellness center", "college students"],
  },

  {
    id: "AE-032",
    domain: "Assessment & Evaluation",
    difficulty: "intermediate",
    stem: "In a worksite wellness program focused on STI screening, a survey item for a STI screening program asks, 'How helpful was our excellent and highly successful program?' What is the main problem?",
    choices: [
      { id: "A", text: "It is leading" },
      { id: "B", text: "It is anonymous" },
      { id: "C", text: "It is too short" },
      { id: "D", text: "It uses response options" },
    ],
    correctAnswer: "A",
    explanation:
      "The wording signals that a positive answer is expected, which can bias responses.",
    rationale: {
      correct:
        "The wording signals that a positive answer is expected, which can bias responses.",
      distractors: {
        A: "",
        B: "Anonymity is not the flaw.",
        C: "Length is not the problem.",
        D: "Response options can be appropriate when wording is neutral.",
      },
    },
    tags: ["survey design", "bias", "STI screening", "worksite wellness program", "new mothers"],
  },

  {
    id: "AE-033",
    domain: "Assessment & Evaluation",
    difficulty: "advanced",
    stem: "In a FQHC focused on concussion reporting, a health educator changes several items on a validated scale before using it with middle school students. What should happen before the results guide major decisions?",
    choices: [
      { id: "A", text: "Reassess reliability and validity with the intended audience" },
      { id: "B", text: "Assume the original validation fully applies" },
      { id: "C", text: "Use only favorable items" },
      { id: "D", text: "Remove all demographic questions" },
    ],
    correctAnswer: "A",
    explanation:
      "Substantial item changes can affect whether the instrument measures accurately and consistently.",
    rationale: {
      correct:
        "Substantial item changes can affect whether the instrument measures accurately and consistently.",
      distractors: {
        A: "",
        B: "Original validation may not apply after major changes.",
        C: "Selecting favorable items creates bias.",
        D: "Removing demographics does not address measurement quality.",
      },
    },
    tags: ["validity", "reliability", "instrument adaptation", "concussion reporting", "FQHC", "middle school students"],
  },

  {
    id: "AE-034",
    domain: "Assessment & Evaluation",
    difficulty: "advanced",
    stem: "In a senior center focused on diabetes prevention, a senior center compares diabetes prevention outcomes for participants with similar nonparticipants. Which feature strengthens interpretation of program effects?",
    choices: [
      { id: "A", text: "Use of a comparison group" },
      { id: "B", text: "Use of a slogan" },
      { id: "C", text: "Use of a flyer count" },
      { id: "D", text: "Use of a single testimonial" },
    ],
    correctAnswer: "A",
    explanation:
      "A comparison group helps estimate whether observed changes may be associated with the program.",
    rationale: {
      correct:
        "A comparison group helps estimate whether observed changes may be associated with the program.",
      distractors: {
        A: "",
        B: "A slogan is a communication tool.",
        C: "Flyer counts are outputs.",
        D: "A testimonial alone does not strengthen causal interpretation.",
      },
    },
    tags: ["evaluation design", "comparison group", "diabetes prevention", "senior center", "caregivers"],
  },

  {
    id: "AE-035",
    domain: "Assessment & Evaluation",
    difficulty: "advanced",
    stem: "In a state health agency focused on nutrition education, a nutrition education evaluation shows improved knowledge immediately after instruction, but no behavior change at three months. What is the BEST interpretation?",
    choices: [
      { id: "A", text: "The program may have achieved immediate impact without sustained behavior outcome" },
      { id: "B", text: "The program definitely had no value" },
      { id: "C", text: "The survey must be invalid" },
      { id: "D", text: "The budget caused the result" },
    ],
    correctAnswer: "A",
    explanation:
      "Immediate knowledge gain and later behavior change are different evaluation outcomes.",
    rationale: {
      correct:
        "Immediate knowledge gain and later behavior change are different evaluation outcomes.",
      distractors: {
        A: "",
        B: "A lack of behavior change does not mean there was no learning.",
        C: "The stem does not prove invalid measurement.",
        D: "Budget is not presented as the cause.",
      },
    },
    tags: ["impact evaluation", "outcome evaluation", "nutrition education", "state health agency", "parents"],
  },

  {
    id: "AE-036",
    domain: "Assessment & Evaluation",
    difficulty: "advanced",
    stem: "In a nonprofit agency focused on mental health referral, a nonprofit agency program reports that nearly all mental health referral lessons were delivered as planned, but participant behavior did not change. Which conclusion is MOST appropriate?",
    choices: [
      { id: "A", text: "Implementation fidelity was high, but the desired outcome was not achieved" },
      { id: "B", text: "The program cannot be evaluated" },
      { id: "C", text: "The process result proves long-term effectiveness" },
      { id: "D", text: "The program automatically had low reach" },
    ],
    correctAnswer: "A",
    explanation:
      "Delivery data describe fidelity, while behavior data describe impact or outcome.",
    rationale: {
      correct:
        "Delivery data describe fidelity, while behavior data describe impact or outcome.",
      distractors: {
        A: "",
        B: "Programs can be evaluated even when implemented well.",
        C: "Process success does not prove outcomes.",
        D: "Reach concerns who participated, which is not stated.",
      },
    },
    tags: ["process evaluation", "outcome evaluation", "fidelity", "mental health referral", "nonprofit agency", "college students"],
  },

  {
    id: "AE-037",
    domain: "Assessment & Evaluation",
    difficulty: "intermediate",
    stem: "In a rural health partnership focused on vaping prevention, a survey item for a vaping prevention program asks, 'How helpful was our excellent and highly successful program?' What is the main problem?",
    choices: [
      { id: "A", text: "It is leading" },
      { id: "B", text: "It is anonymous" },
      { id: "C", text: "It is too short" },
      { id: "D", text: "It uses response options" },
    ],
    correctAnswer: "A",
    explanation:
      "The wording signals that a positive answer is expected, which can bias responses.",
    rationale: {
      correct:
        "The wording signals that a positive answer is expected, which can bias responses.",
      distractors: {
        A: "",
        B: "Anonymity is not the flaw.",
        C: "Length is not the problem.",
        D: "Response options can be appropriate when wording is neutral.",
      },
    },
    tags: ["survey design", "bias", "vaping prevention", "rural health partnership", "new mothers"],
  },

  {
    id: "AE-038",
    domain: "Assessment & Evaluation",
    difficulty: "advanced",
    stem: "In a school district focused on opioid overdose prevention, a health educator changes several items on a validated scale before using it with middle school students. What should happen before the results guide major decisions?",
    choices: [
      { id: "A", text: "Reassess reliability and validity with the intended audience" },
      { id: "B", text: "Assume the original validation fully applies" },
      { id: "C", text: "Use only favorable items" },
      { id: "D", text: "Remove all demographic questions" },
    ],
    correctAnswer: "A",
    explanation:
      "Substantial item changes can affect whether the instrument measures accurately and consistently.",
    rationale: {
      correct:
        "Substantial item changes can affect whether the instrument measures accurately and consistently.",
      distractors: {
        A: "",
        B: "Original validation may not apply after major changes.",
        C: "Selecting favorable items creates bias.",
        D: "Removing demographics does not address measurement quality.",
      },
    },
    tags: ["validity", "reliability", "instrument adaptation", "opioid overdose prevention", "school district", "middle school students"],
  },

  {
    id: "AE-039",
    domain: "Assessment & Evaluation",
    difficulty: "advanced",
    stem: "In a county health department focused on physical activity, a county health department compares physical activity outcomes for participants with similar nonparticipants. Which feature strengthens interpretation of program effects?",
    choices: [
      { id: "A", text: "Use of a comparison group" },
      { id: "B", text: "Use of a slogan" },
      { id: "C", text: "Use of a flyer count" },
      { id: "D", text: "Use of a single testimonial" },
    ],
    correctAnswer: "A",
    explanation:
      "A comparison group helps estimate whether observed changes may be associated with the program.",
    rationale: {
      correct:
        "A comparison group helps estimate whether observed changes may be associated with the program.",
      distractors: {
        A: "",
        B: "A slogan is a communication tool.",
        C: "Flyer counts are outputs.",
        D: "A testimonial alone does not strengthen causal interpretation.",
      },
    },
    tags: ["evaluation design", "comparison group", "physical activity", "county health department", "caregivers"],
  },

  {
    id: "AE-040",
    domain: "Assessment & Evaluation",
    difficulty: "advanced",
    stem: "In a community coalition focused on HPV vaccination, a HPV vaccination evaluation shows improved knowledge immediately after instruction, but no behavior change at three months. What is the BEST interpretation?",
    choices: [
      { id: "A", text: "The program may have achieved immediate impact without sustained behavior outcome" },
      { id: "B", text: "The program definitely had no value" },
      { id: "C", text: "The survey must be invalid" },
      { id: "D", text: "The budget caused the result" },
    ],
    correctAnswer: "A",
    explanation:
      "Immediate knowledge gain and later behavior change are different evaluation outcomes.",
    rationale: {
      correct:
        "Immediate knowledge gain and later behavior change are different evaluation outcomes.",
      distractors: {
        A: "",
        B: "A lack of behavior change does not mean there was no learning.",
        C: "The stem does not prove invalid measurement.",
        D: "Budget is not presented as the cause.",
      },
    },
    tags: ["impact evaluation", "outcome evaluation", "HPV vaccination", "community coalition", "parents"],
  },

  {
    id: "AE-041",
    domain: "Assessment & Evaluation",
    difficulty: "advanced",
    stem: "In a university wellness center focused on asthma management, a university wellness center program reports that nearly all asthma management lessons were delivered as planned, but participant behavior did not change. Which conclusion is MOST appropriate?",
    choices: [
      { id: "A", text: "Implementation fidelity was high, but the desired outcome was not achieved" },
      { id: "B", text: "The program cannot be evaluated" },
      { id: "C", text: "The process result proves long-term effectiveness" },
      { id: "D", text: "The program automatically had low reach" },
    ],
    correctAnswer: "A",
    explanation:
      "Delivery data describe fidelity, while behavior data describe impact or outcome.",
    rationale: {
      correct:
        "Delivery data describe fidelity, while behavior data describe impact or outcome.",
      distractors: {
        A: "",
        B: "Programs can be evaluated even when implemented well.",
        C: "Process success does not prove outcomes.",
        D: "Reach concerns who participated, which is not stated.",
      },
    },
    tags: ["process evaluation", "outcome evaluation", "fidelity", "asthma management", "university wellness center", "college students"],
  },

  {
    id: "AE-042",
    domain: "Assessment & Evaluation",
    difficulty: "intermediate",
    stem: "In a worksite wellness program focused on STI screening, a survey item for a STI screening program asks, 'How helpful was our excellent and highly successful program?' What is the main problem?",
    choices: [
      { id: "A", text: "It is leading" },
      { id: "B", text: "It is anonymous" },
      { id: "C", text: "It is too short" },
      { id: "D", text: "It uses response options" },
    ],
    correctAnswer: "A",
    explanation:
      "The wording signals that a positive answer is expected, which can bias responses.",
    rationale: {
      correct:
        "The wording signals that a positive answer is expected, which can bias responses.",
      distractors: {
        A: "",
        B: "Anonymity is not the flaw.",
        C: "Length is not the problem.",
        D: "Response options can be appropriate when wording is neutral.",
      },
    },
    tags: ["survey design", "bias", "STI screening", "worksite wellness program", "new mothers"],
  },

  {
    id: "AE-043",
    domain: "Assessment & Evaluation",
    difficulty: "advanced",
    stem: "In a FQHC focused on concussion reporting, a health educator changes several items on a validated scale before using it with middle school students. What should happen before the results guide major decisions?",
    choices: [
      { id: "A", text: "Reassess reliability and validity with the intended audience" },
      { id: "B", text: "Assume the original validation fully applies" },
      { id: "C", text: "Use only favorable items" },
      { id: "D", text: "Remove all demographic questions" },
    ],
    correctAnswer: "A",
    explanation:
      "Substantial item changes can affect whether the instrument measures accurately and consistently.",
    rationale: {
      correct:
        "Substantial item changes can affect whether the instrument measures accurately and consistently.",
      distractors: {
        A: "",
        B: "Original validation may not apply after major changes.",
        C: "Selecting favorable items creates bias.",
        D: "Removing demographics does not address measurement quality.",
      },
    },
    tags: ["validity", "reliability", "instrument adaptation", "concussion reporting", "FQHC", "middle school students"],
  },

  {
    id: "AC-001",
    domain: "Advocacy & Communication",
    difficulty: "advanced",
    stem: "A health educator prepares testimony for a worksite wellness program decision on opioid overdose prevention. Which approach is MOST effective?",
    choices: [
      { id: "A", text: "Present local data, a concise health rationale, and a specific policy request" },
      { id: "B", text: "Use emotional language only" },
      { id: "C", text: "Provide a long technical review without an action request" },
      { id: "D", text: "Discuss unrelated agency activities" },
    ],
    correctAnswer: "A",
    explanation:
      "Effective advocacy is locally relevant, evidence-based, concise, and action-oriented.",
    rationale: {
      correct:
        "Effective advocacy is locally relevant, evidence-based, concise, and action-oriented.",
      distractors: {
        A: "",
        B: "Emotion alone is not enough for credible advocacy.",
        C: "Technical detail without a clear ask is weak for decision makers.",
        D: "Unrelated content distracts from the policy issue.",
      },
    },
    tags: ["advocacy", "policy communication"],
  },

  {
    id: "AC-002",
    domain: "Advocacy & Communication",
    difficulty: "intermediate",
    stem: "During teach-back about physical activity, a participant explains the instructions incorrectly. What should the educator do NEXT?",
    choices: [
      { id: "A", text: "Clarify using simpler language and ask the participant to explain again" },
      { id: "B", text: "End the session to avoid embarrassment" },
      { id: "C", text: "Document noncompliance immediately" },
      { id: "D", text: "Assume understanding will improve later" },
    ],
    correctAnswer: "A",
    explanation:
      "Teach-back identifies misunderstanding so the educator can reteach and verify understanding.",
    rationale: {
      correct:
        "Teach-back identifies misunderstanding so the educator can reteach and verify understanding.",
      distractors: {
        A: "",
        B: "Ending the session leaves confusion unresolved.",
        C: "Misunderstanding is not noncompliance.",
        D: "Assuming understanding is unsafe.",
      },
    },
    tags: ["teach-back", "health literacy"],
  },

  {
    id: "AC-003",
    domain: "Advocacy & Communication",
    difficulty: "advanced",
    stem: "A public health agency must communicate about HPV vaccination while some details are still uncertain. Which message strategy is BEST?",
    choices: [
      { id: "A", text: "State what is known, acknowledge uncertainty, and give clear protective actions" },
      { id: "B", text: "Wait until every detail is certain" },
      { id: "C", text: "Speculate confidently to reduce concern" },
      { id: "D", text: "Use technical language only" },
    ],
    correctAnswer: "A",
    explanation:
      "Risk communication should be timely, transparent, accurate, and action-oriented.",
    rationale: {
      correct:
        "Risk communication should be timely, transparent, accurate, and action-oriented.",
      distractors: {
        A: "",
        B: "Delay can increase harm.",
        C: "Speculation can mislead the public.",
        D: "Technical language can reduce understanding.",
      },
    },
    tags: ["risk communication", "public messaging"],
  },

  {
    id: "AC-004",
    domain: "Advocacy & Communication",
    difficulty: "advanced",
    stem: "A handout for high school students with limited literacy must explain asthma management. Which format is MOST appropriate?",
    choices: [
      { id: "A", text: "One page with plain language, visuals, headings, and key action steps" },
      { id: "B", text: "A dense technical report" },
      { id: "C", text: "A journal article for researchers" },
      { id: "D", text: "A policy memo with unexplained acronyms" },
    ],
    correctAnswer: "A",
    explanation:
      "Plain language, visuals, and clear action steps improve usability and comprehension.",
    rationale: {
      correct:
        "Plain language, visuals, and clear action steps improve usability and comprehension.",
      distractors: {
        A: "",
        B: "Dense reports are harder to use.",
        C: "Research articles are not designed for general audiences.",
        D: "Unexplained acronyms reduce comprehension.",
      },
    },
    tags: ["plain language", "health literacy"],
  },

  {
    id: "AC-005",
    domain: "Advocacy & Communication",
    difficulty: "advanced",
    stem: "A campaign on STI screening needs credibility with an audience that distrusts government messages but trusts local clinicians. Which strategy is BEST?",
    choices: [
      { id: "A", text: "Equip trusted clinicians with clear, evidence-based talking points" },
      { id: "B", text: "Send only anonymous government mailers" },
      { id: "C", text: "Avoid the topic entirely" },
      { id: "D", text: "Use technical jargon to sound authoritative" },
    ],
    correctAnswer: "A",
    explanation:
      "Trusted messengers can improve message acceptance and credibility.",
    rationale: {
      correct:
        "Trusted messengers can improve message acceptance and credibility.",
      distractors: {
        A: "",
        B: "Mailers from a distrusted source may be ineffective.",
        C: "Avoidance does not address the health need.",
        D: "Jargon may reduce trust and comprehension.",
      },
    },
    tags: ["trusted messenger", "communication"],
  },

  {
    id: "AC-006",
    domain: "Advocacy & Communication",
    difficulty: "advanced",
    stem: "In a rural health partnership focused on concussion reporting, a health educator prepares testimony for a rural health partnership decision on concussion reporting. Which approach is MOST effective?",
    choices: [
      { id: "A", text: "Present local data, a concise health rationale, and a specific policy request" },
      { id: "B", text: "Use emotional language only" },
      { id: "C", text: "Provide a long technical review without an action request" },
      { id: "D", text: "Discuss unrelated agency activities" },
    ],
    correctAnswer: "A",
    explanation:
      "Effective advocacy is locally relevant, evidence-based, concise, and action-oriented.",
    rationale: {
      correct:
        "Effective advocacy is locally relevant, evidence-based, concise, and action-oriented.",
      distractors: {
        A: "",
        B: "Emotion alone is not enough for credible advocacy.",
        C: "Technical detail without a clear ask is weak for decision makers.",
        D: "Unrelated content distracts from the policy issue.",
      },
    },
    tags: ["advocacy", "policy communication", "concussion reporting", "rural health partnership", "rural residents"],
  },

  {
    id: "AC-007",
    domain: "Advocacy & Communication",
    difficulty: "intermediate",
    stem: "In a school district focused on diabetes prevention, during teach-back about diabetes prevention, a participant explains the instructions incorrectly. What should the educator do NEXT?",
    choices: [
      { id: "A", text: "Clarify using simpler language and ask the participant to explain again" },
      { id: "B", text: "End the session to avoid embarrassment" },
      { id: "C", text: "Document noncompliance immediately" },
      { id: "D", text: "Assume understanding will improve later" },
    ],
    correctAnswer: "A",
    explanation:
      "Teach-back identifies misunderstanding so the educator can reteach and verify understanding.",
    rationale: {
      correct:
        "Teach-back identifies misunderstanding so the educator can reteach and verify understanding.",
      distractors: {
        A: "",
        B: "Ending the session leaves confusion unresolved.",
        C: "Misunderstanding is not noncompliance.",
        D: "Assuming understanding is unsafe.",
      },
    },
    tags: ["teach-back", "health literacy", "diabetes prevention", "school district", "employees"],
  },

  {
    id: "AC-008",
    domain: "Advocacy & Communication",
    difficulty: "advanced",
    stem: "In a county health department focused on nutrition education, a public health agency must communicate about nutrition education while some details are still uncertain. Which message strategy is BEST?",
    choices: [
      { id: "A", text: "State what is known, acknowledge uncertainty, and give clear protective actions" },
      { id: "B", text: "Wait until every detail is certain" },
      { id: "C", text: "Speculate confidently to reduce concern" },
      { id: "D", text: "Use technical language only" },
    ],
    correctAnswer: "A",
    explanation:
      "Risk communication should be timely, transparent, accurate, and action-oriented.",
    rationale: {
      correct:
        "Risk communication should be timely, transparent, accurate, and action-oriented.",
      distractors: {
        A: "",
        B: "Delay can increase harm.",
        C: "Speculation can mislead the public.",
        D: "Technical language can reduce understanding.",
      },
    },
    tags: ["risk communication", "public messaging", "nutrition education", "county health department", "clinic patients"],
  },

  {
    id: "AC-009",
    domain: "Advocacy & Communication",
    difficulty: "advanced",
    stem: "In a community coalition focused on mental health referral, a handout for high school students with limited literacy must explain mental health referral. Which format is MOST appropriate?",
    choices: [
      { id: "A", text: "One page with plain language, visuals, headings, and key action steps" },
      { id: "B", text: "A dense technical report" },
      { id: "C", text: "A journal article for researchers" },
      { id: "D", text: "A policy memo with unexplained acronyms" },
    ],
    correctAnswer: "A",
    explanation:
      "Plain language, visuals, and clear action steps improve usability and comprehension.",
    rationale: {
      correct:
        "Plain language, visuals, and clear action steps improve usability and comprehension.",
      distractors: {
        A: "",
        B: "Dense reports are harder to use.",
        C: "Research articles are not designed for general audiences.",
        D: "Unexplained acronyms reduce comprehension.",
      },
    },
    tags: ["plain language", "health literacy", "mental health referral", "community coalition", "high school students"],
  },

  {
    id: "AC-010",
    domain: "Advocacy & Communication",
    difficulty: "advanced",
    stem: "In a university wellness center focused on vaping prevention, a campaign on vaping prevention needs credibility with an audience that distrusts government messages but trusts local clinicians. Which strategy is BEST?",
    choices: [
      { id: "A", text: "Equip trusted clinicians with clear, evidence-based talking points" },
      { id: "B", text: "Send only anonymous government mailers" },
      { id: "C", text: "Avoid the topic entirely" },
      { id: "D", text: "Use technical jargon to sound authoritative" },
    ],
    correctAnswer: "A",
    explanation:
      "Trusted messengers can improve message acceptance and credibility.",
    rationale: {
      correct:
        "Trusted messengers can improve message acceptance and credibility.",
      distractors: {
        A: "",
        B: "Mailers from a distrusted source may be ineffective.",
        C: "Avoidance does not address the health need.",
        D: "Jargon may reduce trust and comprehension.",
      },
    },
    tags: ["trusted messenger", "communication", "vaping prevention", "university wellness center", "older adults"],
  },

  {
    id: "AC-011",
    domain: "Advocacy & Communication",
    difficulty: "advanced",
    stem: "In a worksite wellness program focused on opioid overdose prevention, a health educator prepares testimony for a worksite wellness program decision on opioid overdose prevention. Which approach is MOST effective?",
    choices: [
      { id: "A", text: "Present local data, a concise health rationale, and a specific policy request" },
      { id: "B", text: "Use emotional language only" },
      { id: "C", text: "Provide a long technical review without an action request" },
      { id: "D", text: "Discuss unrelated agency activities" },
    ],
    correctAnswer: "A",
    explanation:
      "Effective advocacy is locally relevant, evidence-based, concise, and action-oriented.",
    rationale: {
      correct:
        "Effective advocacy is locally relevant, evidence-based, concise, and action-oriented.",
      distractors: {
        A: "",
        B: "Emotion alone is not enough for credible advocacy.",
        C: "Technical detail without a clear ask is weak for decision makers.",
        D: "Unrelated content distracts from the policy issue.",
      },
    },
    tags: ["advocacy", "policy communication", "opioid overdose prevention", "worksite wellness program", "rural residents"],
  },

  {
    id: "AC-012",
    domain: "Advocacy & Communication",
    difficulty: "intermediate",
    stem: "In a FQHC focused on physical activity, during teach-back about physical activity, a participant explains the instructions incorrectly. What should the educator do NEXT?",
    choices: [
      { id: "A", text: "Clarify using simpler language and ask the participant to explain again" },
      { id: "B", text: "End the session to avoid embarrassment" },
      { id: "C", text: "Document noncompliance immediately" },
      { id: "D", text: "Assume understanding will improve later" },
    ],
    correctAnswer: "A",
    explanation:
      "Teach-back identifies misunderstanding so the educator can reteach and verify understanding.",
    rationale: {
      correct:
        "Teach-back identifies misunderstanding so the educator can reteach and verify understanding.",
      distractors: {
        A: "",
        B: "Ending the session leaves confusion unresolved.",
        C: "Misunderstanding is not noncompliance.",
        D: "Assuming understanding is unsafe.",
      },
    },
    tags: ["teach-back", "health literacy", "physical activity", "FQHC", "employees"],
  },

  {
    id: "AC-013",
    domain: "Advocacy & Communication",
    difficulty: "advanced",
    stem: "In a senior center focused on HPV vaccination, a public health agency must communicate about HPV vaccination while some details are still uncertain. Which message strategy is BEST?",
    choices: [
      { id: "A", text: "State what is known, acknowledge uncertainty, and give clear protective actions" },
      { id: "B", text: "Wait until every detail is certain" },
      { id: "C", text: "Speculate confidently to reduce concern" },
      { id: "D", text: "Use technical language only" },
    ],
    correctAnswer: "A",
    explanation:
      "Risk communication should be timely, transparent, accurate, and action-oriented.",
    rationale: {
      correct:
        "Risk communication should be timely, transparent, accurate, and action-oriented.",
      distractors: {
        A: "",
        B: "Delay can increase harm.",
        C: "Speculation can mislead the public.",
        D: "Technical language can reduce understanding.",
      },
    },
    tags: ["risk communication", "public messaging", "HPV vaccination", "senior center", "clinic patients"],
  },

  {
    id: "AC-014",
    domain: "Advocacy & Communication",
    difficulty: "advanced",
    stem: "In a state health agency focused on asthma management, a handout for high school students with limited literacy must explain asthma management. Which format is MOST appropriate?",
    choices: [
      { id: "A", text: "One page with plain language, visuals, headings, and key action steps" },
      { id: "B", text: "A dense technical report" },
      { id: "C", text: "A journal article for researchers" },
      { id: "D", text: "A policy memo with unexplained acronyms" },
    ],
    correctAnswer: "A",
    explanation:
      "Plain language, visuals, and clear action steps improve usability and comprehension.",
    rationale: {
      correct:
        "Plain language, visuals, and clear action steps improve usability and comprehension.",
      distractors: {
        A: "",
        B: "Dense reports are harder to use.",
        C: "Research articles are not designed for general audiences.",
        D: "Unexplained acronyms reduce comprehension.",
      },
    },
    tags: ["plain language", "health literacy", "asthma management", "state health agency", "high school students"],
  },

  {
    id: "AC-015",
    domain: "Advocacy & Communication",
    difficulty: "advanced",
    stem: "In a nonprofit agency focused on STI screening, a campaign on STI screening needs credibility with an audience that distrusts government messages but trusts local clinicians. Which strategy is BEST?",
    choices: [
      { id: "A", text: "Equip trusted clinicians with clear, evidence-based talking points" },
      { id: "B", text: "Send only anonymous government mailers" },
      { id: "C", text: "Avoid the topic entirely" },
      { id: "D", text: "Use technical jargon to sound authoritative" },
    ],
    correctAnswer: "A",
    explanation:
      "Trusted messengers can improve message acceptance and credibility.",
    rationale: {
      correct:
        "Trusted messengers can improve message acceptance and credibility.",
      distractors: {
        A: "",
        B: "Mailers from a distrusted source may be ineffective.",
        C: "Avoidance does not address the health need.",
        D: "Jargon may reduce trust and comprehension.",
      },
    },
    tags: ["trusted messenger", "communication", "STI screening", "nonprofit agency", "older adults"],
  },

  {
    id: "AC-016",
    domain: "Advocacy & Communication",
    difficulty: "advanced",
    stem: "In a rural health partnership focused on concussion reporting, a health educator prepares testimony for a rural health partnership decision on concussion reporting. Which approach is MOST effective?",
    choices: [
      { id: "A", text: "Present local data, a concise health rationale, and a specific policy request" },
      { id: "B", text: "Use emotional language only" },
      { id: "C", text: "Provide a long technical review without an action request" },
      { id: "D", text: "Discuss unrelated agency activities" },
    ],
    correctAnswer: "A",
    explanation:
      "Effective advocacy is locally relevant, evidence-based, concise, and action-oriented.",
    rationale: {
      correct:
        "Effective advocacy is locally relevant, evidence-based, concise, and action-oriented.",
      distractors: {
        A: "",
        B: "Emotion alone is not enough for credible advocacy.",
        C: "Technical detail without a clear ask is weak for decision makers.",
        D: "Unrelated content distracts from the policy issue.",
      },
    },
    tags: ["advocacy", "policy communication", "concussion reporting", "rural health partnership", "rural residents"],
  },

  {
    id: "AC-017",
    domain: "Advocacy & Communication",
    difficulty: "intermediate",
    stem: "In a school district focused on diabetes prevention, during teach-back about diabetes prevention, a participant explains the instructions incorrectly. What should the educator do NEXT?",
    choices: [
      { id: "A", text: "Clarify using simpler language and ask the participant to explain again" },
      { id: "B", text: "End the session to avoid embarrassment" },
      { id: "C", text: "Document noncompliance immediately" },
      { id: "D", text: "Assume understanding will improve later" },
    ],
    correctAnswer: "A",
    explanation:
      "Teach-back identifies misunderstanding so the educator can reteach and verify understanding.",
    rationale: {
      correct:
        "Teach-back identifies misunderstanding so the educator can reteach and verify understanding.",
      distractors: {
        A: "",
        B: "Ending the session leaves confusion unresolved.",
        C: "Misunderstanding is not noncompliance.",
        D: "Assuming understanding is unsafe.",
      },
    },
    tags: ["teach-back", "health literacy", "diabetes prevention", "school district", "employees"],
  },

  {
    id: "AC-018",
    domain: "Advocacy & Communication",
    difficulty: "advanced",
    stem: "In a county health department focused on nutrition education, a public health agency must communicate about nutrition education while some details are still uncertain. Which message strategy is BEST?",
    choices: [
      { id: "A", text: "State what is known, acknowledge uncertainty, and give clear protective actions" },
      { id: "B", text: "Wait until every detail is certain" },
      { id: "C", text: "Speculate confidently to reduce concern" },
      { id: "D", text: "Use technical language only" },
    ],
    correctAnswer: "A",
    explanation:
      "Risk communication should be timely, transparent, accurate, and action-oriented.",
    rationale: {
      correct:
        "Risk communication should be timely, transparent, accurate, and action-oriented.",
      distractors: {
        A: "",
        B: "Delay can increase harm.",
        C: "Speculation can mislead the public.",
        D: "Technical language can reduce understanding.",
      },
    },
    tags: ["risk communication", "public messaging", "nutrition education", "county health department", "clinic patients"],
  },

  {
    id: "AC-019",
    domain: "Advocacy & Communication",
    difficulty: "advanced",
    stem: "In a community coalition focused on mental health referral, a handout for high school students with limited literacy must explain mental health referral. Which format is MOST appropriate?",
    choices: [
      { id: "A", text: "One page with plain language, visuals, headings, and key action steps" },
      { id: "B", text: "A dense technical report" },
      { id: "C", text: "A journal article for researchers" },
      { id: "D", text: "A policy memo with unexplained acronyms" },
    ],
    correctAnswer: "A",
    explanation:
      "Plain language, visuals, and clear action steps improve usability and comprehension.",
    rationale: {
      correct:
        "Plain language, visuals, and clear action steps improve usability and comprehension.",
      distractors: {
        A: "",
        B: "Dense reports are harder to use.",
        C: "Research articles are not designed for general audiences.",
        D: "Unexplained acronyms reduce comprehension.",
      },
    },
    tags: ["plain language", "health literacy", "mental health referral", "community coalition", "high school students"],
  },

  {
    id: "AC-020",
    domain: "Advocacy & Communication",
    difficulty: "advanced",
    stem: "In a university wellness center focused on vaping prevention, a campaign on vaping prevention needs credibility with an audience that distrusts government messages but trusts local clinicians. Which strategy is BEST?",
    choices: [
      { id: "A", text: "Equip trusted clinicians with clear, evidence-based talking points" },
      { id: "B", text: "Send only anonymous government mailers" },
      { id: "C", text: "Avoid the topic entirely" },
      { id: "D", text: "Use technical jargon to sound authoritative" },
    ],
    correctAnswer: "A",
    explanation:
      "Trusted messengers can improve message acceptance and credibility.",
    rationale: {
      correct:
        "Trusted messengers can improve message acceptance and credibility.",
      distractors: {
        A: "",
        B: "Mailers from a distrusted source may be ineffective.",
        C: "Avoidance does not address the health need.",
        D: "Jargon may reduce trust and comprehension.",
      },
    },
    tags: ["trusted messenger", "communication", "vaping prevention", "university wellness center", "older adults"],
  },

  {
    id: "AC-021",
    domain: "Advocacy & Communication",
    difficulty: "advanced",
    stem: "In a worksite wellness program focused on opioid overdose prevention, a health educator prepares testimony for a worksite wellness program decision on opioid overdose prevention. Which approach is MOST effective?",
    choices: [
      { id: "A", text: "Present local data, a concise health rationale, and a specific policy request" },
      { id: "B", text: "Use emotional language only" },
      { id: "C", text: "Provide a long technical review without an action request" },
      { id: "D", text: "Discuss unrelated agency activities" },
    ],
    correctAnswer: "A",
    explanation:
      "Effective advocacy is locally relevant, evidence-based, concise, and action-oriented.",
    rationale: {
      correct:
        "Effective advocacy is locally relevant, evidence-based, concise, and action-oriented.",
      distractors: {
        A: "",
        B: "Emotion alone is not enough for credible advocacy.",
        C: "Technical detail without a clear ask is weak for decision makers.",
        D: "Unrelated content distracts from the policy issue.",
      },
    },
    tags: ["advocacy", "policy communication", "opioid overdose prevention", "worksite wellness program", "rural residents"],
  },

  {
    id: "AC-022",
    domain: "Advocacy & Communication",
    difficulty: "intermediate",
    stem: "In a FQHC focused on physical activity, during teach-back about physical activity, a participant explains the instructions incorrectly. What should the educator do NEXT?",
    choices: [
      { id: "A", text: "Clarify using simpler language and ask the participant to explain again" },
      { id: "B", text: "End the session to avoid embarrassment" },
      { id: "C", text: "Document noncompliance immediately" },
      { id: "D", text: "Assume understanding will improve later" },
    ],
    correctAnswer: "A",
    explanation:
      "Teach-back identifies misunderstanding so the educator can reteach and verify understanding.",
    rationale: {
      correct:
        "Teach-back identifies misunderstanding so the educator can reteach and verify understanding.",
      distractors: {
        A: "",
        B: "Ending the session leaves confusion unresolved.",
        C: "Misunderstanding is not noncompliance.",
        D: "Assuming understanding is unsafe.",
      },
    },
    tags: ["teach-back", "health literacy", "physical activity", "FQHC", "employees"],
  },

  {
    id: "AC-023",
    domain: "Advocacy & Communication",
    difficulty: "advanced",
    stem: "In a senior center focused on HPV vaccination, a public health agency must communicate about HPV vaccination while some details are still uncertain. Which message strategy is BEST?",
    choices: [
      { id: "A", text: "State what is known, acknowledge uncertainty, and give clear protective actions" },
      { id: "B", text: "Wait until every detail is certain" },
      { id: "C", text: "Speculate confidently to reduce concern" },
      { id: "D", text: "Use technical language only" },
    ],
    correctAnswer: "A",
    explanation:
      "Risk communication should be timely, transparent, accurate, and action-oriented.",
    rationale: {
      correct:
        "Risk communication should be timely, transparent, accurate, and action-oriented.",
      distractors: {
        A: "",
        B: "Delay can increase harm.",
        C: "Speculation can mislead the public.",
        D: "Technical language can reduce understanding.",
      },
    },
    tags: ["risk communication", "public messaging", "HPV vaccination", "senior center", "clinic patients"],
  },

  {
    id: "AC-024",
    domain: "Advocacy & Communication",
    difficulty: "advanced",
    stem: "In a state health agency focused on asthma management, a handout for high school students with limited literacy must explain asthma management. Which format is MOST appropriate?",
    choices: [
      { id: "A", text: "One page with plain language, visuals, headings, and key action steps" },
      { id: "B", text: "A dense technical report" },
      { id: "C", text: "A journal article for researchers" },
      { id: "D", text: "A policy memo with unexplained acronyms" },
    ],
    correctAnswer: "A",
    explanation:
      "Plain language, visuals, and clear action steps improve usability and comprehension.",
    rationale: {
      correct:
        "Plain language, visuals, and clear action steps improve usability and comprehension.",
      distractors: {
        A: "",
        B: "Dense reports are harder to use.",
        C: "Research articles are not designed for general audiences.",
        D: "Unexplained acronyms reduce comprehension.",
      },
    },
    tags: ["plain language", "health literacy", "asthma management", "state health agency", "high school students"],
  },

  {
    id: "AC-025",
    domain: "Advocacy & Communication",
    difficulty: "advanced",
    stem: "In a nonprofit agency focused on STI screening, a campaign on STI screening needs credibility with an audience that distrusts government messages but trusts local clinicians. Which strategy is BEST?",
    choices: [
      { id: "A", text: "Equip trusted clinicians with clear, evidence-based talking points" },
      { id: "B", text: "Send only anonymous government mailers" },
      { id: "C", text: "Avoid the topic entirely" },
      { id: "D", text: "Use technical jargon to sound authoritative" },
    ],
    correctAnswer: "A",
    explanation:
      "Trusted messengers can improve message acceptance and credibility.",
    rationale: {
      correct:
        "Trusted messengers can improve message acceptance and credibility.",
      distractors: {
        A: "",
        B: "Mailers from a distrusted source may be ineffective.",
        C: "Avoidance does not address the health need.",
        D: "Jargon may reduce trust and comprehension.",
      },
    },
    tags: ["trusted messenger", "communication", "STI screening", "nonprofit agency", "older adults"],
  },

  {
    id: "AC-026",
    domain: "Advocacy & Communication",
    difficulty: "advanced",
    stem: "In a rural health partnership focused on concussion reporting, a health educator prepares testimony for a rural health partnership decision on concussion reporting. Which approach is MOST effective?",
    choices: [
      { id: "A", text: "Present local data, a concise health rationale, and a specific policy request" },
      { id: "B", text: "Use emotional language only" },
      { id: "C", text: "Provide a long technical review without an action request" },
      { id: "D", text: "Discuss unrelated agency activities" },
    ],
    correctAnswer: "A",
    explanation:
      "Effective advocacy is locally relevant, evidence-based, concise, and action-oriented.",
    rationale: {
      correct:
        "Effective advocacy is locally relevant, evidence-based, concise, and action-oriented.",
      distractors: {
        A: "",
        B: "Emotion alone is not enough for credible advocacy.",
        C: "Technical detail without a clear ask is weak for decision makers.",
        D: "Unrelated content distracts from the policy issue.",
      },
    },
    tags: ["advocacy", "policy communication", "concussion reporting", "rural health partnership", "rural residents"],
  },

  {
    id: "AC-027",
    domain: "Advocacy & Communication",
    difficulty: "intermediate",
    stem: "In a school district focused on diabetes prevention, during teach-back about diabetes prevention, a participant explains the instructions incorrectly. What should the educator do NEXT?",
    choices: [
      { id: "A", text: "Clarify using simpler language and ask the participant to explain again" },
      { id: "B", text: "End the session to avoid embarrassment" },
      { id: "C", text: "Document noncompliance immediately" },
      { id: "D", text: "Assume understanding will improve later" },
    ],
    correctAnswer: "A",
    explanation:
      "Teach-back identifies misunderstanding so the educator can reteach and verify understanding.",
    rationale: {
      correct:
        "Teach-back identifies misunderstanding so the educator can reteach and verify understanding.",
      distractors: {
        A: "",
        B: "Ending the session leaves confusion unresolved.",
        C: "Misunderstanding is not noncompliance.",
        D: "Assuming understanding is unsafe.",
      },
    },
    tags: ["teach-back", "health literacy", "diabetes prevention", "school district", "employees"],
  },

  {
    id: "AC-028",
    domain: "Advocacy & Communication",
    difficulty: "advanced",
    stem: "In a county health department focused on nutrition education, a public health agency must communicate about nutrition education while some details are still uncertain. Which message strategy is BEST?",
    choices: [
      { id: "A", text: "State what is known, acknowledge uncertainty, and give clear protective actions" },
      { id: "B", text: "Wait until every detail is certain" },
      { id: "C", text: "Speculate confidently to reduce concern" },
      { id: "D", text: "Use technical language only" },
    ],
    correctAnswer: "A",
    explanation:
      "Risk communication should be timely, transparent, accurate, and action-oriented.",
    rationale: {
      correct:
        "Risk communication should be timely, transparent, accurate, and action-oriented.",
      distractors: {
        A: "",
        B: "Delay can increase harm.",
        C: "Speculation can mislead the public.",
        D: "Technical language can reduce understanding.",
      },
    },
    tags: ["risk communication", "public messaging", "nutrition education", "county health department", "clinic patients"],
  },

  {
    id: "AC-029",
    domain: "Advocacy & Communication",
    difficulty: "advanced",
    stem: "In a community coalition focused on mental health referral, a handout for high school students with limited literacy must explain mental health referral. Which format is MOST appropriate?",
    choices: [
      { id: "A", text: "One page with plain language, visuals, headings, and key action steps" },
      { id: "B", text: "A dense technical report" },
      { id: "C", text: "A journal article for researchers" },
      { id: "D", text: "A policy memo with unexplained acronyms" },
    ],
    correctAnswer: "A",
    explanation:
      "Plain language, visuals, and clear action steps improve usability and comprehension.",
    rationale: {
      correct:
        "Plain language, visuals, and clear action steps improve usability and comprehension.",
      distractors: {
        A: "",
        B: "Dense reports are harder to use.",
        C: "Research articles are not designed for general audiences.",
        D: "Unexplained acronyms reduce comprehension.",
      },
    },
    tags: ["plain language", "health literacy", "mental health referral", "community coalition", "high school students"],
  },

  {
    id: "AC-030",
    domain: "Advocacy & Communication",
    difficulty: "advanced",
    stem: "In a university wellness center focused on vaping prevention, a campaign on vaping prevention needs credibility with an audience that distrusts government messages but trusts local clinicians. Which strategy is BEST?",
    choices: [
      { id: "A", text: "Equip trusted clinicians with clear, evidence-based talking points" },
      { id: "B", text: "Send only anonymous government mailers" },
      { id: "C", text: "Avoid the topic entirely" },
      { id: "D", text: "Use technical jargon to sound authoritative" },
    ],
    correctAnswer: "A",
    explanation:
      "Trusted messengers can improve message acceptance and credibility.",
    rationale: {
      correct:
        "Trusted messengers can improve message acceptance and credibility.",
      distractors: {
        A: "",
        B: "Mailers from a distrusted source may be ineffective.",
        C: "Avoidance does not address the health need.",
        D: "Jargon may reduce trust and comprehension.",
      },
    },
    tags: ["trusted messenger", "communication", "vaping prevention", "university wellness center", "older adults"],
  },

  {
    id: "AC-031",
    domain: "Advocacy & Communication",
    difficulty: "advanced",
    stem: "In a worksite wellness program focused on opioid overdose prevention, a health educator prepares testimony for a worksite wellness program decision on opioid overdose prevention. Which approach is MOST effective?",
    choices: [
      { id: "A", text: "Present local data, a concise health rationale, and a specific policy request" },
      { id: "B", text: "Use emotional language only" },
      { id: "C", text: "Provide a long technical review without an action request" },
      { id: "D", text: "Discuss unrelated agency activities" },
    ],
    correctAnswer: "A",
    explanation:
      "Effective advocacy is locally relevant, evidence-based, concise, and action-oriented.",
    rationale: {
      correct:
        "Effective advocacy is locally relevant, evidence-based, concise, and action-oriented.",
      distractors: {
        A: "",
        B: "Emotion alone is not enough for credible advocacy.",
        C: "Technical detail without a clear ask is weak for decision makers.",
        D: "Unrelated content distracts from the policy issue.",
      },
    },
    tags: ["advocacy", "policy communication", "opioid overdose prevention", "worksite wellness program", "rural residents"],
  },

  {
    id: "AC-032",
    domain: "Advocacy & Communication",
    difficulty: "intermediate",
    stem: "In a FQHC focused on physical activity, during teach-back about physical activity, a participant explains the instructions incorrectly. What should the educator do NEXT?",
    choices: [
      { id: "A", text: "Clarify using simpler language and ask the participant to explain again" },
      { id: "B", text: "End the session to avoid embarrassment" },
      { id: "C", text: "Document noncompliance immediately" },
      { id: "D", text: "Assume understanding will improve later" },
    ],
    correctAnswer: "A",
    explanation:
      "Teach-back identifies misunderstanding so the educator can reteach and verify understanding.",
    rationale: {
      correct:
        "Teach-back identifies misunderstanding so the educator can reteach and verify understanding.",
      distractors: {
        A: "",
        B: "Ending the session leaves confusion unresolved.",
        C: "Misunderstanding is not noncompliance.",
        D: "Assuming understanding is unsafe.",
      },
    },
    tags: ["teach-back", "health literacy", "physical activity", "FQHC", "employees"],
  },

  {
    id: "AC-033",
    domain: "Advocacy & Communication",
    difficulty: "advanced",
    stem: "In a senior center focused on HPV vaccination, a public health agency must communicate about HPV vaccination while some details are still uncertain. Which message strategy is BEST?",
    choices: [
      { id: "A", text: "State what is known, acknowledge uncertainty, and give clear protective actions" },
      { id: "B", text: "Wait until every detail is certain" },
      { id: "C", text: "Speculate confidently to reduce concern" },
      { id: "D", text: "Use technical language only" },
    ],
    correctAnswer: "A",
    explanation:
      "Risk communication should be timely, transparent, accurate, and action-oriented.",
    rationale: {
      correct:
        "Risk communication should be timely, transparent, accurate, and action-oriented.",
      distractors: {
        A: "",
        B: "Delay can increase harm.",
        C: "Speculation can mislead the public.",
        D: "Technical language can reduce understanding.",
      },
    },
    tags: ["risk communication", "public messaging", "HPV vaccination", "senior center", "clinic patients"],
  },

  {
    id: "AC-034",
    domain: "Advocacy & Communication",
    difficulty: "advanced",
    stem: "In a state health agency focused on asthma management, a handout for high school students with limited literacy must explain asthma management. Which format is MOST appropriate?",
    choices: [
      { id: "A", text: "One page with plain language, visuals, headings, and key action steps" },
      { id: "B", text: "A dense technical report" },
      { id: "C", text: "A journal article for researchers" },
      { id: "D", text: "A policy memo with unexplained acronyms" },
    ],
    correctAnswer: "A",
    explanation:
      "Plain language, visuals, and clear action steps improve usability and comprehension.",
    rationale: {
      correct:
        "Plain language, visuals, and clear action steps improve usability and comprehension.",
      distractors: {
        A: "",
        B: "Dense reports are harder to use.",
        C: "Research articles are not designed for general audiences.",
        D: "Unexplained acronyms reduce comprehension.",
      },
    },
    tags: ["plain language", "health literacy", "asthma management", "state health agency", "high school students"],
  },

  {
    id: "AC-035",
    domain: "Advocacy & Communication",
    difficulty: "advanced",
    stem: "In a nonprofit agency focused on STI screening, a campaign on STI screening needs credibility with an audience that distrusts government messages but trusts local clinicians. Which strategy is BEST?",
    choices: [
      { id: "A", text: "Equip trusted clinicians with clear, evidence-based talking points" },
      { id: "B", text: "Send only anonymous government mailers" },
      { id: "C", text: "Avoid the topic entirely" },
      { id: "D", text: "Use technical jargon to sound authoritative" },
    ],
    correctAnswer: "A",
    explanation:
      "Trusted messengers can improve message acceptance and credibility.",
    rationale: {
      correct:
        "Trusted messengers can improve message acceptance and credibility.",
      distractors: {
        A: "",
        B: "Mailers from a distrusted source may be ineffective.",
        C: "Avoidance does not address the health need.",
        D: "Jargon may reduce trust and comprehension.",
      },
    },
    tags: ["trusted messenger", "communication", "STI screening", "nonprofit agency", "older adults"],
  },

  {
    id: "AC-036",
    domain: "Advocacy & Communication",
    difficulty: "advanced",
    stem: "In a rural health partnership focused on concussion reporting, a health educator prepares testimony for a rural health partnership decision on concussion reporting. Which approach is MOST effective?",
    choices: [
      { id: "A", text: "Present local data, a concise health rationale, and a specific policy request" },
      { id: "B", text: "Use emotional language only" },
      { id: "C", text: "Provide a long technical review without an action request" },
      { id: "D", text: "Discuss unrelated agency activities" },
    ],
    correctAnswer: "A",
    explanation:
      "Effective advocacy is locally relevant, evidence-based, concise, and action-oriented.",
    rationale: {
      correct:
        "Effective advocacy is locally relevant, evidence-based, concise, and action-oriented.",
      distractors: {
        A: "",
        B: "Emotion alone is not enough for credible advocacy.",
        C: "Technical detail without a clear ask is weak for decision makers.",
        D: "Unrelated content distracts from the policy issue.",
      },
    },
    tags: ["advocacy", "policy communication", "concussion reporting", "rural health partnership", "rural residents"],
  },

  {
    id: "AC-037",
    domain: "Advocacy & Communication",
    difficulty: "intermediate",
    stem: "In a school district focused on diabetes prevention, during teach-back about diabetes prevention, a participant explains the instructions incorrectly. What should the educator do NEXT?",
    choices: [
      { id: "A", text: "Clarify using simpler language and ask the participant to explain again" },
      { id: "B", text: "End the session to avoid embarrassment" },
      { id: "C", text: "Document noncompliance immediately" },
      { id: "D", text: "Assume understanding will improve later" },
    ],
    correctAnswer: "A",
    explanation:
      "Teach-back identifies misunderstanding so the educator can reteach and verify understanding.",
    rationale: {
      correct:
        "Teach-back identifies misunderstanding so the educator can reteach and verify understanding.",
      distractors: {
        A: "",
        B: "Ending the session leaves confusion unresolved.",
        C: "Misunderstanding is not noncompliance.",
        D: "Assuming understanding is unsafe.",
      },
    },
    tags: ["teach-back", "health literacy", "diabetes prevention", "school district", "employees"],
  },

  {
    id: "AC-038",
    domain: "Advocacy & Communication",
    difficulty: "advanced",
    stem: "In a county health department focused on nutrition education, a public health agency must communicate about nutrition education while some details are still uncertain. Which message strategy is BEST?",
    choices: [
      { id: "A", text: "State what is known, acknowledge uncertainty, and give clear protective actions" },
      { id: "B", text: "Wait until every detail is certain" },
      { id: "C", text: "Speculate confidently to reduce concern" },
      { id: "D", text: "Use technical language only" },
    ],
    correctAnswer: "A",
    explanation:
      "Risk communication should be timely, transparent, accurate, and action-oriented.",
    rationale: {
      correct:
        "Risk communication should be timely, transparent, accurate, and action-oriented.",
      distractors: {
        A: "",
        B: "Delay can increase harm.",
        C: "Speculation can mislead the public.",
        D: "Technical language can reduce understanding.",
      },
    },
    tags: ["risk communication", "public messaging", "nutrition education", "county health department", "clinic patients"],
  },

  {
    id: "AC-039",
    domain: "Advocacy & Communication",
    difficulty: "advanced",
    stem: "In a community coalition focused on mental health referral, a handout for high school students with limited literacy must explain mental health referral. Which format is MOST appropriate?",
    choices: [
      { id: "A", text: "One page with plain language, visuals, headings, and key action steps" },
      { id: "B", text: "A dense technical report" },
      { id: "C", text: "A journal article for researchers" },
      { id: "D", text: "A policy memo with unexplained acronyms" },
    ],
    correctAnswer: "A",
    explanation:
      "Plain language, visuals, and clear action steps improve usability and comprehension.",
    rationale: {
      correct:
        "Plain language, visuals, and clear action steps improve usability and comprehension.",
      distractors: {
        A: "",
        B: "Dense reports are harder to use.",
        C: "Research articles are not designed for general audiences.",
        D: "Unexplained acronyms reduce comprehension.",
      },
    },
    tags: ["plain language", "health literacy", "mental health referral", "community coalition", "high school students"],
  },

  {
    id: "AC-040",
    domain: "Advocacy & Communication",
    difficulty: "advanced",
    stem: "In a university wellness center focused on vaping prevention, a campaign on vaping prevention needs credibility with an audience that distrusts government messages but trusts local clinicians. Which strategy is BEST?",
    choices: [
      { id: "A", text: "Equip trusted clinicians with clear, evidence-based talking points" },
      { id: "B", text: "Send only anonymous government mailers" },
      { id: "C", text: "Avoid the topic entirely" },
      { id: "D", text: "Use technical jargon to sound authoritative" },
    ],
    correctAnswer: "A",
    explanation:
      "Trusted messengers can improve message acceptance and credibility.",
    rationale: {
      correct:
        "Trusted messengers can improve message acceptance and credibility.",
      distractors: {
        A: "",
        B: "Mailers from a distrusted source may be ineffective.",
        C: "Avoidance does not address the health need.",
        D: "Jargon may reduce trust and comprehension.",
      },
    },
    tags: ["trusted messenger", "communication", "vaping prevention", "university wellness center", "older adults"],
  },

  {
    id: "AC-041",
    domain: "Advocacy & Communication",
    difficulty: "advanced",
    stem: "In a worksite wellness program focused on opioid overdose prevention, a health educator prepares testimony for a worksite wellness program decision on opioid overdose prevention. Which approach is MOST effective?",
    choices: [
      { id: "A", text: "Present local data, a concise health rationale, and a specific policy request" },
      { id: "B", text: "Use emotional language only" },
      { id: "C", text: "Provide a long technical review without an action request" },
      { id: "D", text: "Discuss unrelated agency activities" },
    ],
    correctAnswer: "A",
    explanation:
      "Effective advocacy is locally relevant, evidence-based, concise, and action-oriented.",
    rationale: {
      correct:
        "Effective advocacy is locally relevant, evidence-based, concise, and action-oriented.",
      distractors: {
        A: "",
        B: "Emotion alone is not enough for credible advocacy.",
        C: "Technical detail without a clear ask is weak for decision makers.",
        D: "Unrelated content distracts from the policy issue.",
      },
    },
    tags: ["advocacy", "policy communication", "opioid overdose prevention", "worksite wellness program", "rural residents"],
  },

  {
    id: "AC-042",
    domain: "Advocacy & Communication",
    difficulty: "intermediate",
    stem: "In a FQHC focused on physical activity, during teach-back about physical activity, a participant explains the instructions incorrectly. What should the educator do NEXT?",
    choices: [
      { id: "A", text: "Clarify using simpler language and ask the participant to explain again" },
      { id: "B", text: "End the session to avoid embarrassment" },
      { id: "C", text: "Document noncompliance immediately" },
      { id: "D", text: "Assume understanding will improve later" },
    ],
    correctAnswer: "A",
    explanation:
      "Teach-back identifies misunderstanding so the educator can reteach and verify understanding.",
    rationale: {
      correct:
        "Teach-back identifies misunderstanding so the educator can reteach and verify understanding.",
      distractors: {
        A: "",
        B: "Ending the session leaves confusion unresolved.",
        C: "Misunderstanding is not noncompliance.",
        D: "Assuming understanding is unsafe.",
      },
    },
    tags: ["teach-back", "health literacy", "physical activity", "FQHC", "employees"],
  },

  {
    id: "AM-001",
    domain: "Administration & Management",
    difficulty: "advanced",
    stem: "A health teacher receives a mini-grant for physical activity and compares spending on materials, speakers, and incentives with the approved grant budget each month. Which management activity is being performed?",
    choices: [
      { id: "A", text: "Budget monitoring" },
      { id: "B", text: "Outcome evaluation" },
      { id: "C", text: "Community diagnosis" },
      { id: "D", text: "Risk communication" },
    ],
    correctAnswer: "A",
    explanation:
      "The teacher is comparing actual spending to the approved spending plan.",
    rationale: {
      correct:
        "The teacher is comparing actual spending to the approved spending plan.",
      distractors: {
        A: "",
        B: "Outcome evaluation measures program effects.",
        C: "Community diagnosis identifies needs.",
        D: "Risk communication provides guidance during risk events.",
      },
    },
    tags: ["budget monitoring", "grant management", "school health"],
  },

  {
    id: "AM-002",
    domain: "Administration & Management",
    difficulty: "advanced",
    stem: "A program director reviews fidelity data and finds one site consistently skips the skill-practice portion of a HPV vaccination curriculum. Which response BEST supports quality improvement?",
    choices: [
      { id: "A", text: "Provide targeted coaching and monitor whether fidelity improves" },
      { id: "B", text: "Delete the component from all sites immediately" },
      { id: "C", text: "Ignore the finding because the site is busy" },
      { id: "D", text: "Stop collecting fidelity data" },
    ],
    correctAnswer: "A",
    explanation:
      "Quality improvement uses data to correct implementation problems.",
    rationale: {
      correct:
        "Quality improvement uses data to correct implementation problems.",
      distractors: {
        A: "",
        B: "Removing a core component may weaken the program.",
        C: "Ignoring fidelity problems undermines quality.",
        D: "Stopping data collection prevents improvement.",
      },
    },
    tags: ["quality improvement", "fidelity"],
  },

  {
    id: "AM-003",
    domain: "Administration & Management",
    difficulty: "intermediate",
    stem: "A grant application for asthma management asks why funds are needed for staff time, printing, and participant incentives. Which section should explain this?",
    choices: [
      { id: "A", text: "Budget justification" },
      { id: "B", text: "Outcome table" },
      { id: "C", text: "Consent form" },
      { id: "D", text: "Case definition" },
    ],
    correctAnswer: "A",
    explanation:
      "A budget justification explains requested costs and why they are necessary.",
    rationale: {
      correct:
        "A budget justification explains requested costs and why they are necessary.",
      distractors: {
        A: "",
        B: "Outcome tables summarize results.",
        C: "Consent forms explain participant rights.",
        D: "Case definitions identify cases.",
      },
    },
    tags: ["budget justification", "grant writing"],
  },

  {
    id: "AM-004",
    domain: "Administration & Management",
    difficulty: "advanced",
    stem: "A multi-site STI screening program is behind schedule because every site uses a different reporting format. What is the BEST administrative response?",
    choices: [
      { id: "A", text: "Create a standard reporting template and timeline" },
      { id: "B", text: "Tell sites to report only if they have time" },
      { id: "C", text: "Remove documentation requirements" },
      { id: "D", text: "Wait until the grant ends" },
    ],
    correctAnswer: "A",
    explanation:
      "Standardized tools and timelines improve coordination and accountability.",
    rationale: {
      correct:
        "Standardized tools and timelines improve coordination and accountability.",
      distractors: {
        A: "",
        B: "Optional reporting worsens inconsistency.",
        C: "Documentation supports management and evaluation.",
        D: "Waiting delays correction.",
      },
    },
    tags: ["multi-site program", "reporting"],
  },

  {
    id: "AM-005",
    domain: "Administration & Management",
    difficulty: "advanced",
    stem: "A supervisor observes a health educator teaching concussion reporting and provides specific feedback tied to program standards. Which management function is reflected?",
    choices: [
      { id: "A", text: "Performance management" },
      { id: "B", text: "Incidence calculation" },
      { id: "C", text: "Sample selection" },
      { id: "D", text: "Adopter classification" },
    ],
    correctAnswer: "A",
    explanation:
      "Performance management includes observation, feedback, and support for improvement.",
    rationale: {
      correct:
        "Performance management includes observation, feedback, and support for improvement.",
      distractors: {
        A: "",
        B: "Incidence measures new cases.",
        C: "Sample selection is research-related.",
        D: "Adopter classification is diffusion-related.",
      },
    },
    tags: ["performance management", "supervision"],
  },

  {
    id: "AM-006",
    domain: "Administration & Management",
    difficulty: "advanced",
    stem: "In a community coalition focused on diabetes prevention, a health teacher receives a mini-grant for diabetes prevention and compares spending on materials, speakers, and incentives with the approved grant budget each month. Which management activity is being performed?",
    choices: [
      { id: "A", text: "Budget monitoring" },
      { id: "B", text: "Outcome evaluation" },
      { id: "C", text: "Community diagnosis" },
      { id: "D", text: "Risk communication" },
    ],
    correctAnswer: "A",
    explanation:
      "The teacher is comparing actual spending to the approved spending plan.",
    rationale: {
      correct:
        "The teacher is comparing actual spending to the approved spending plan.",
      distractors: {
        A: "",
        B: "Outcome evaluation measures program effects.",
        C: "Community diagnosis identifies needs.",
        D: "Risk communication provides guidance during risk events.",
      },
    },
    tags: ["budget monitoring", "grant management", "school health", "diabetes prevention", "community coalition", "middle school students"],
  },

  {
    id: "AM-007",
    domain: "Administration & Management",
    difficulty: "advanced",
    stem: "In a university wellness center focused on nutrition education, a program director reviews fidelity data and finds one site consistently skips the skill-practice portion of a nutrition education curriculum. Which response BEST supports quality improvement?",
    choices: [
      { id: "A", text: "Provide targeted coaching and monitor whether fidelity improves" },
      { id: "B", text: "Delete the component from all sites immediately" },
      { id: "C", text: "Ignore the finding because the site is busy" },
      { id: "D", text: "Stop collecting fidelity data" },
    ],
    correctAnswer: "A",
    explanation:
      "Quality improvement uses data to correct implementation problems.",
    rationale: {
      correct:
        "Quality improvement uses data to correct implementation problems.",
      distractors: {
        A: "",
        B: "Removing a core component may weaken the program.",
        C: "Ignoring fidelity problems undermines quality.",
        D: "Stopping data collection prevents improvement.",
      },
    },
    tags: ["quality improvement", "fidelity", "nutrition education", "university wellness center", "caregivers"],
  },

  {
    id: "AM-008",
    domain: "Administration & Management",
    difficulty: "intermediate",
    stem: "In a worksite wellness program focused on mental health referral, a grant application for mental health referral asks why funds are needed for staff time, printing, and participant incentives. Which section should explain this?",
    choices: [
      { id: "A", text: "Budget justification" },
      { id: "B", text: "Outcome table" },
      { id: "C", text: "Consent form" },
      { id: "D", text: "Case definition" },
    ],
    correctAnswer: "A",
    explanation:
      "A budget justification explains requested costs and why they are necessary.",
    rationale: {
      correct:
        "A budget justification explains requested costs and why they are necessary.",
      distractors: {
        A: "",
        B: "Outcome tables summarize results.",
        C: "Consent forms explain participant rights.",
        D: "Case definitions identify cases.",
      },
    },
    tags: ["budget justification", "grant writing", "mental health referral", "worksite wellness program", "parents"],
  },

  {
    id: "AM-009",
    domain: "Administration & Management",
    difficulty: "advanced",
    stem: "In a FQHC focused on vaping prevention, a multi-site vaping prevention program is behind schedule because every site uses a different reporting format. What is the BEST administrative response?",
    choices: [
      { id: "A", text: "Create a standard reporting template and timeline" },
      { id: "B", text: "Tell sites to report only if they have time" },
      { id: "C", text: "Remove documentation requirements" },
      { id: "D", text: "Wait until the grant ends" },
    ],
    correctAnswer: "A",
    explanation:
      "Standardized tools and timelines improve coordination and accountability.",
    rationale: {
      correct:
        "Standardized tools and timelines improve coordination and accountability.",
      distractors: {
        A: "",
        B: "Optional reporting worsens inconsistency.",
        C: "Documentation supports management and evaluation.",
        D: "Waiting delays correction.",
      },
    },
    tags: ["multi-site program", "reporting", "vaping prevention", "FQHC", "college students"],
  },

  {
    id: "AM-010",
    domain: "Administration & Management",
    difficulty: "advanced",
    stem: "In a senior center focused on opioid overdose prevention, a supervisor observes a health educator teaching opioid overdose prevention and provides specific feedback tied to program standards. Which management function is reflected?",
    choices: [
      { id: "A", text: "Performance management" },
      { id: "B", text: "Incidence calculation" },
      { id: "C", text: "Sample selection" },
      { id: "D", text: "Adopter classification" },
    ],
    correctAnswer: "A",
    explanation:
      "Performance management includes observation, feedback, and support for improvement.",
    rationale: {
      correct:
        "Performance management includes observation, feedback, and support for improvement.",
      distractors: {
        A: "",
        B: "Incidence measures new cases.",
        C: "Sample selection is research-related.",
        D: "Adopter classification is diffusion-related.",
      },
    },
    tags: ["performance management", "supervision", "opioid overdose prevention", "senior center", "new mothers"],
  },

  {
    id: "AM-011",
    domain: "Administration & Management",
    difficulty: "advanced",
    stem: "In a state health agency focused on physical activity, a health teacher receives a mini-grant for physical activity and compares spending on materials, speakers, and incentives with the approved grant budget each month. Which management activity is being performed?",
    choices: [
      { id: "A", text: "Budget monitoring" },
      { id: "B", text: "Outcome evaluation" },
      { id: "C", text: "Community diagnosis" },
      { id: "D", text: "Risk communication" },
    ],
    correctAnswer: "A",
    explanation:
      "The teacher is comparing actual spending to the approved spending plan.",
    rationale: {
      correct:
        "The teacher is comparing actual spending to the approved spending plan.",
      distractors: {
        A: "",
        B: "Outcome evaluation measures program effects.",
        C: "Community diagnosis identifies needs.",
        D: "Risk communication provides guidance during risk events.",
      },
    },
    tags: ["budget monitoring", "grant management", "school health", "physical activity", "state health agency", "middle school students"],
  },

  {
    id: "AM-012",
    domain: "Administration & Management",
    difficulty: "advanced",
    stem: "In a nonprofit agency focused on HPV vaccination, a program director reviews fidelity data and finds one site consistently skips the skill-practice portion of a HPV vaccination curriculum. Which response BEST supports quality improvement?",
    choices: [
      { id: "A", text: "Provide targeted coaching and monitor whether fidelity improves" },
      { id: "B", text: "Delete the component from all sites immediately" },
      { id: "C", text: "Ignore the finding because the site is busy" },
      { id: "D", text: "Stop collecting fidelity data" },
    ],
    correctAnswer: "A",
    explanation:
      "Quality improvement uses data to correct implementation problems.",
    rationale: {
      correct:
        "Quality improvement uses data to correct implementation problems.",
      distractors: {
        A: "",
        B: "Removing a core component may weaken the program.",
        C: "Ignoring fidelity problems undermines quality.",
        D: "Stopping data collection prevents improvement.",
      },
    },
    tags: ["quality improvement", "fidelity", "HPV vaccination", "nonprofit agency", "caregivers"],
  },

  {
    id: "AM-013",
    domain: "Administration & Management",
    difficulty: "intermediate",
    stem: "In a rural health partnership focused on asthma management, a grant application for asthma management asks why funds are needed for staff time, printing, and participant incentives. Which section should explain this?",
    choices: [
      { id: "A", text: "Budget justification" },
      { id: "B", text: "Outcome table" },
      { id: "C", text: "Consent form" },
      { id: "D", text: "Case definition" },
    ],
    correctAnswer: "A",
    explanation:
      "A budget justification explains requested costs and why they are necessary.",
    rationale: {
      correct:
        "A budget justification explains requested costs and why they are necessary.",
      distractors: {
        A: "",
        B: "Outcome tables summarize results.",
        C: "Consent forms explain participant rights.",
        D: "Case definitions identify cases.",
      },
    },
    tags: ["budget justification", "grant writing", "asthma management", "rural health partnership", "parents"],
  },

  {
    id: "AM-014",
    domain: "Administration & Management",
    difficulty: "advanced",
    stem: "In a school district focused on STI screening, a multi-site STI screening program is behind schedule because every site uses a different reporting format. What is the BEST administrative response?",
    choices: [
      { id: "A", text: "Create a standard reporting template and timeline" },
      { id: "B", text: "Tell sites to report only if they have time" },
      { id: "C", text: "Remove documentation requirements" },
      { id: "D", text: "Wait until the grant ends" },
    ],
    correctAnswer: "A",
    explanation:
      "Standardized tools and timelines improve coordination and accountability.",
    rationale: {
      correct:
        "Standardized tools and timelines improve coordination and accountability.",
      distractors: {
        A: "",
        B: "Optional reporting worsens inconsistency.",
        C: "Documentation supports management and evaluation.",
        D: "Waiting delays correction.",
      },
    },
    tags: ["multi-site program", "reporting", "STI screening", "school district", "college students"],
  },

  {
    id: "AM-015",
    domain: "Administration & Management",
    difficulty: "advanced",
    stem: "In a county health department focused on concussion reporting, a supervisor observes a health educator teaching concussion reporting and provides specific feedback tied to program standards. Which management function is reflected?",
    choices: [
      { id: "A", text: "Performance management" },
      { id: "B", text: "Incidence calculation" },
      { id: "C", text: "Sample selection" },
      { id: "D", text: "Adopter classification" },
    ],
    correctAnswer: "A",
    explanation:
      "Performance management includes observation, feedback, and support for improvement.",
    rationale: {
      correct:
        "Performance management includes observation, feedback, and support for improvement.",
      distractors: {
        A: "",
        B: "Incidence measures new cases.",
        C: "Sample selection is research-related.",
        D: "Adopter classification is diffusion-related.",
      },
    },
    tags: ["performance management", "supervision", "concussion reporting", "county health department", "new mothers"],
  },

  {
    id: "AM-016",
    domain: "Administration & Management",
    difficulty: "advanced",
    stem: "In a community coalition focused on diabetes prevention, a health teacher receives a mini-grant for diabetes prevention and compares spending on materials, speakers, and incentives with the approved grant budget each month. Which management activity is being performed?",
    choices: [
      { id: "A", text: "Budget monitoring" },
      { id: "B", text: "Outcome evaluation" },
      { id: "C", text: "Community diagnosis" },
      { id: "D", text: "Risk communication" },
    ],
    correctAnswer: "A",
    explanation:
      "The teacher is comparing actual spending to the approved spending plan.",
    rationale: {
      correct:
        "The teacher is comparing actual spending to the approved spending plan.",
      distractors: {
        A: "",
        B: "Outcome evaluation measures program effects.",
        C: "Community diagnosis identifies needs.",
        D: "Risk communication provides guidance during risk events.",
      },
    },
    tags: ["budget monitoring", "grant management", "school health", "diabetes prevention", "community coalition", "middle school students"],
  },

  {
    id: "AM-017",
    domain: "Administration & Management",
    difficulty: "advanced",
    stem: "In a university wellness center focused on nutrition education, a program director reviews fidelity data and finds one site consistently skips the skill-practice portion of a nutrition education curriculum. Which response BEST supports quality improvement?",
    choices: [
      { id: "A", text: "Provide targeted coaching and monitor whether fidelity improves" },
      { id: "B", text: "Delete the component from all sites immediately" },
      { id: "C", text: "Ignore the finding because the site is busy" },
      { id: "D", text: "Stop collecting fidelity data" },
    ],
    correctAnswer: "A",
    explanation:
      "Quality improvement uses data to correct implementation problems.",
    rationale: {
      correct:
        "Quality improvement uses data to correct implementation problems.",
      distractors: {
        A: "",
        B: "Removing a core component may weaken the program.",
        C: "Ignoring fidelity problems undermines quality.",
        D: "Stopping data collection prevents improvement.",
      },
    },
    tags: ["quality improvement", "fidelity", "nutrition education", "university wellness center", "caregivers"],
  },

  {
    id: "AM-018",
    domain: "Administration & Management",
    difficulty: "intermediate",
    stem: "In a worksite wellness program focused on mental health referral, a grant application for mental health referral asks why funds are needed for staff time, printing, and participant incentives. Which section should explain this?",
    choices: [
      { id: "A", text: "Budget justification" },
      { id: "B", text: "Outcome table" },
      { id: "C", text: "Consent form" },
      { id: "D", text: "Case definition" },
    ],
    correctAnswer: "A",
    explanation:
      "A budget justification explains requested costs and why they are necessary.",
    rationale: {
      correct:
        "A budget justification explains requested costs and why they are necessary.",
      distractors: {
        A: "",
        B: "Outcome tables summarize results.",
        C: "Consent forms explain participant rights.",
        D: "Case definitions identify cases.",
      },
    },
    tags: ["budget justification", "grant writing", "mental health referral", "worksite wellness program", "parents"],
  },

  {
    id: "AM-019",
    domain: "Administration & Management",
    difficulty: "advanced",
    stem: "In a FQHC focused on vaping prevention, a multi-site vaping prevention program is behind schedule because every site uses a different reporting format. What is the BEST administrative response?",
    choices: [
      { id: "A", text: "Create a standard reporting template and timeline" },
      { id: "B", text: "Tell sites to report only if they have time" },
      { id: "C", text: "Remove documentation requirements" },
      { id: "D", text: "Wait until the grant ends" },
    ],
    correctAnswer: "A",
    explanation:
      "Standardized tools and timelines improve coordination and accountability.",
    rationale: {
      correct:
        "Standardized tools and timelines improve coordination and accountability.",
      distractors: {
        A: "",
        B: "Optional reporting worsens inconsistency.",
        C: "Documentation supports management and evaluation.",
        D: "Waiting delays correction.",
      },
    },
    tags: ["multi-site program", "reporting", "vaping prevention", "FQHC", "college students"],
  },

  {
    id: "AM-020",
    domain: "Administration & Management",
    difficulty: "advanced",
    stem: "In a senior center focused on opioid overdose prevention, a supervisor observes a health educator teaching opioid overdose prevention and provides specific feedback tied to program standards. Which management function is reflected?",
    choices: [
      { id: "A", text: "Performance management" },
      { id: "B", text: "Incidence calculation" },
      { id: "C", text: "Sample selection" },
      { id: "D", text: "Adopter classification" },
    ],
    correctAnswer: "A",
    explanation:
      "Performance management includes observation, feedback, and support for improvement.",
    rationale: {
      correct:
        "Performance management includes observation, feedback, and support for improvement.",
      distractors: {
        A: "",
        B: "Incidence measures new cases.",
        C: "Sample selection is research-related.",
        D: "Adopter classification is diffusion-related.",
      },
    },
    tags: ["performance management", "supervision", "opioid overdose prevention", "senior center", "new mothers"],
  },

  {
    id: "AM-021",
    domain: "Administration & Management",
    difficulty: "advanced",
    stem: "In a state health agency focused on physical activity, a health teacher receives a mini-grant for physical activity and compares spending on materials, speakers, and incentives with the approved grant budget each month. Which management activity is being performed?",
    choices: [
      { id: "A", text: "Budget monitoring" },
      { id: "B", text: "Outcome evaluation" },
      { id: "C", text: "Community diagnosis" },
      { id: "D", text: "Risk communication" },
    ],
    correctAnswer: "A",
    explanation:
      "The teacher is comparing actual spending to the approved spending plan.",
    rationale: {
      correct:
        "The teacher is comparing actual spending to the approved spending plan.",
      distractors: {
        A: "",
        B: "Outcome evaluation measures program effects.",
        C: "Community diagnosis identifies needs.",
        D: "Risk communication provides guidance during risk events.",
      },
    },
    tags: ["budget monitoring", "grant management", "school health", "physical activity", "state health agency", "middle school students"],
  },

  {
    id: "AM-022",
    domain: "Administration & Management",
    difficulty: "advanced",
    stem: "In a nonprofit agency focused on HPV vaccination, a program director reviews fidelity data and finds one site consistently skips the skill-practice portion of a HPV vaccination curriculum. Which response BEST supports quality improvement?",
    choices: [
      { id: "A", text: "Provide targeted coaching and monitor whether fidelity improves" },
      { id: "B", text: "Delete the component from all sites immediately" },
      { id: "C", text: "Ignore the finding because the site is busy" },
      { id: "D", text: "Stop collecting fidelity data" },
    ],
    correctAnswer: "A",
    explanation:
      "Quality improvement uses data to correct implementation problems.",
    rationale: {
      correct:
        "Quality improvement uses data to correct implementation problems.",
      distractors: {
        A: "",
        B: "Removing a core component may weaken the program.",
        C: "Ignoring fidelity problems undermines quality.",
        D: "Stopping data collection prevents improvement.",
      },
    },
    tags: ["quality improvement", "fidelity", "HPV vaccination", "nonprofit agency", "caregivers"],
  },

  {
    id: "AM-023",
    domain: "Administration & Management",
    difficulty: "intermediate",
    stem: "In a rural health partnership focused on asthma management, a grant application for asthma management asks why funds are needed for staff time, printing, and participant incentives. Which section should explain this?",
    choices: [
      { id: "A", text: "Budget justification" },
      { id: "B", text: "Outcome table" },
      { id: "C", text: "Consent form" },
      { id: "D", text: "Case definition" },
    ],
    correctAnswer: "A",
    explanation:
      "A budget justification explains requested costs and why they are necessary.",
    rationale: {
      correct:
        "A budget justification explains requested costs and why they are necessary.",
      distractors: {
        A: "",
        B: "Outcome tables summarize results.",
        C: "Consent forms explain participant rights.",
        D: "Case definitions identify cases.",
      },
    },
    tags: ["budget justification", "grant writing", "asthma management", "rural health partnership", "parents"],
  },

  {
    id: "AM-024",
    domain: "Administration & Management",
    difficulty: "advanced",
    stem: "In a school district focused on STI screening, a multi-site STI screening program is behind schedule because every site uses a different reporting format. What is the BEST administrative response?",
    choices: [
      { id: "A", text: "Create a standard reporting template and timeline" },
      { id: "B", text: "Tell sites to report only if they have time" },
      { id: "C", text: "Remove documentation requirements" },
      { id: "D", text: "Wait until the grant ends" },
    ],
    correctAnswer: "A",
    explanation:
      "Standardized tools and timelines improve coordination and accountability.",
    rationale: {
      correct:
        "Standardized tools and timelines improve coordination and accountability.",
      distractors: {
        A: "",
        B: "Optional reporting worsens inconsistency.",
        C: "Documentation supports management and evaluation.",
        D: "Waiting delays correction.",
      },
    },
    tags: ["multi-site program", "reporting", "STI screening", "school district", "college students"],
  },

  {
    id: "AM-025",
    domain: "Administration & Management",
    difficulty: "advanced",
    stem: "In a county health department focused on concussion reporting, a supervisor observes a health educator teaching concussion reporting and provides specific feedback tied to program standards. Which management function is reflected?",
    choices: [
      { id: "A", text: "Performance management" },
      { id: "B", text: "Incidence calculation" },
      { id: "C", text: "Sample selection" },
      { id: "D", text: "Adopter classification" },
    ],
    correctAnswer: "A",
    explanation:
      "Performance management includes observation, feedback, and support for improvement.",
    rationale: {
      correct:
        "Performance management includes observation, feedback, and support for improvement.",
      distractors: {
        A: "",
        B: "Incidence measures new cases.",
        C: "Sample selection is research-related.",
        D: "Adopter classification is diffusion-related.",
      },
    },
    tags: ["performance management", "supervision", "concussion reporting", "county health department", "new mothers"],
  },

  {
    id: "AM-026",
    domain: "Administration & Management",
    difficulty: "advanced",
    stem: "In a community coalition focused on diabetes prevention, a health teacher receives a mini-grant for diabetes prevention and compares spending on materials, speakers, and incentives with the approved grant budget each month. Which management activity is being performed?",
    choices: [
      { id: "A", text: "Budget monitoring" },
      { id: "B", text: "Outcome evaluation" },
      { id: "C", text: "Community diagnosis" },
      { id: "D", text: "Risk communication" },
    ],
    correctAnswer: "A",
    explanation:
      "The teacher is comparing actual spending to the approved spending plan.",
    rationale: {
      correct:
        "The teacher is comparing actual spending to the approved spending plan.",
      distractors: {
        A: "",
        B: "Outcome evaluation measures program effects.",
        C: "Community diagnosis identifies needs.",
        D: "Risk communication provides guidance during risk events.",
      },
    },
    tags: ["budget monitoring", "grant management", "school health", "diabetes prevention", "community coalition", "middle school students"],
  },

  {
    id: "AM-027",
    domain: "Administration & Management",
    difficulty: "advanced",
    stem: "In a university wellness center focused on nutrition education, a program director reviews fidelity data and finds one site consistently skips the skill-practice portion of a nutrition education curriculum. Which response BEST supports quality improvement?",
    choices: [
      { id: "A", text: "Provide targeted coaching and monitor whether fidelity improves" },
      { id: "B", text: "Delete the component from all sites immediately" },
      { id: "C", text: "Ignore the finding because the site is busy" },
      { id: "D", text: "Stop collecting fidelity data" },
    ],
    correctAnswer: "A",
    explanation:
      "Quality improvement uses data to correct implementation problems.",
    rationale: {
      correct:
        "Quality improvement uses data to correct implementation problems.",
      distractors: {
        A: "",
        B: "Removing a core component may weaken the program.",
        C: "Ignoring fidelity problems undermines quality.",
        D: "Stopping data collection prevents improvement.",
      },
    },
    tags: ["quality improvement", "fidelity", "nutrition education", "university wellness center", "caregivers"],
  },

  {
    id: "AM-028",
    domain: "Administration & Management",
    difficulty: "intermediate",
    stem: "In a worksite wellness program focused on mental health referral, a grant application for mental health referral asks why funds are needed for staff time, printing, and participant incentives. Which section should explain this?",
    choices: [
      { id: "A", text: "Budget justification" },
      { id: "B", text: "Outcome table" },
      { id: "C", text: "Consent form" },
      { id: "D", text: "Case definition" },
    ],
    correctAnswer: "A",
    explanation:
      "A budget justification explains requested costs and why they are necessary.",
    rationale: {
      correct:
        "A budget justification explains requested costs and why they are necessary.",
      distractors: {
        A: "",
        B: "Outcome tables summarize results.",
        C: "Consent forms explain participant rights.",
        D: "Case definitions identify cases.",
      },
    },
    tags: ["budget justification", "grant writing", "mental health referral", "worksite wellness program", "parents"],
  },

  {
    id: "AM-029",
    domain: "Administration & Management",
    difficulty: "advanced",
    stem: "In a FQHC focused on vaping prevention, a multi-site vaping prevention program is behind schedule because every site uses a different reporting format. What is the BEST administrative response?",
    choices: [
      { id: "A", text: "Create a standard reporting template and timeline" },
      { id: "B", text: "Tell sites to report only if they have time" },
      { id: "C", text: "Remove documentation requirements" },
      { id: "D", text: "Wait until the grant ends" },
    ],
    correctAnswer: "A",
    explanation:
      "Standardized tools and timelines improve coordination and accountability.",
    rationale: {
      correct:
        "Standardized tools and timelines improve coordination and accountability.",
      distractors: {
        A: "",
        B: "Optional reporting worsens inconsistency.",
        C: "Documentation supports management and evaluation.",
        D: "Waiting delays correction.",
      },
    },
    tags: ["multi-site program", "reporting", "vaping prevention", "FQHC", "college students"],
  },

  {
    id: "AM-030",
    domain: "Administration & Management",
    difficulty: "advanced",
    stem: "In a senior center focused on opioid overdose prevention, a supervisor observes a health educator teaching opioid overdose prevention and provides specific feedback tied to program standards. Which management function is reflected?",
    choices: [
      { id: "A", text: "Performance management" },
      { id: "B", text: "Incidence calculation" },
      { id: "C", text: "Sample selection" },
      { id: "D", text: "Adopter classification" },
    ],
    correctAnswer: "A",
    explanation:
      "Performance management includes observation, feedback, and support for improvement.",
    rationale: {
      correct:
        "Performance management includes observation, feedback, and support for improvement.",
      distractors: {
        A: "",
        B: "Incidence measures new cases.",
        C: "Sample selection is research-related.",
        D: "Adopter classification is diffusion-related.",
      },
    },
    tags: ["performance management", "supervision", "opioid overdose prevention", "senior center", "new mothers"],
  },

  {
    id: "AM-031",
    domain: "Administration & Management",
    difficulty: "advanced",
    stem: "In a state health agency focused on physical activity, a health teacher receives a mini-grant for physical activity and compares spending on materials, speakers, and incentives with the approved grant budget each month. Which management activity is being performed?",
    choices: [
      { id: "A", text: "Budget monitoring" },
      { id: "B", text: "Outcome evaluation" },
      { id: "C", text: "Community diagnosis" },
      { id: "D", text: "Risk communication" },
    ],
    correctAnswer: "A",
    explanation:
      "The teacher is comparing actual spending to the approved spending plan.",
    rationale: {
      correct:
        "The teacher is comparing actual spending to the approved spending plan.",
      distractors: {
        A: "",
        B: "Outcome evaluation measures program effects.",
        C: "Community diagnosis identifies needs.",
        D: "Risk communication provides guidance during risk events.",
      },
    },
    tags: ["budget monitoring", "grant management", "school health", "physical activity", "state health agency", "middle school students"],
  },

  {
    id: "AM-032",
    domain: "Administration & Management",
    difficulty: "advanced",
    stem: "In a nonprofit agency focused on HPV vaccination, a program director reviews fidelity data and finds one site consistently skips the skill-practice portion of a HPV vaccination curriculum. Which response BEST supports quality improvement?",
    choices: [
      { id: "A", text: "Provide targeted coaching and monitor whether fidelity improves" },
      { id: "B", text: "Delete the component from all sites immediately" },
      { id: "C", text: "Ignore the finding because the site is busy" },
      { id: "D", text: "Stop collecting fidelity data" },
    ],
    correctAnswer: "A",
    explanation:
      "Quality improvement uses data to correct implementation problems.",
    rationale: {
      correct:
        "Quality improvement uses data to correct implementation problems.",
      distractors: {
        A: "",
        B: "Removing a core component may weaken the program.",
        C: "Ignoring fidelity problems undermines quality.",
        D: "Stopping data collection prevents improvement.",
      },
    },
    tags: ["quality improvement", "fidelity", "HPV vaccination", "nonprofit agency", "caregivers"],
  },

  {
    id: "AM-033",
    domain: "Administration & Management",
    difficulty: "intermediate",
    stem: "In a rural health partnership focused on asthma management, a grant application for asthma management asks why funds are needed for staff time, printing, and participant incentives. Which section should explain this?",
    choices: [
      { id: "A", text: "Budget justification" },
      { id: "B", text: "Outcome table" },
      { id: "C", text: "Consent form" },
      { id: "D", text: "Case definition" },
    ],
    correctAnswer: "A",
    explanation:
      "A budget justification explains requested costs and why they are necessary.",
    rationale: {
      correct:
        "A budget justification explains requested costs and why they are necessary.",
      distractors: {
        A: "",
        B: "Outcome tables summarize results.",
        C: "Consent forms explain participant rights.",
        D: "Case definitions identify cases.",
      },
    },
    tags: ["budget justification", "grant writing", "asthma management", "rural health partnership", "parents"],
  },

  {
    id: "AM-034",
    domain: "Administration & Management",
    difficulty: "advanced",
    stem: "In a school district focused on STI screening, a multi-site STI screening program is behind schedule because every site uses a different reporting format. What is the BEST administrative response?",
    choices: [
      { id: "A", text: "Create a standard reporting template and timeline" },
      { id: "B", text: "Tell sites to report only if they have time" },
      { id: "C", text: "Remove documentation requirements" },
      { id: "D", text: "Wait until the grant ends" },
    ],
    correctAnswer: "A",
    explanation:
      "Standardized tools and timelines improve coordination and accountability.",
    rationale: {
      correct:
        "Standardized tools and timelines improve coordination and accountability.",
      distractors: {
        A: "",
        B: "Optional reporting worsens inconsistency.",
        C: "Documentation supports management and evaluation.",
        D: "Waiting delays correction.",
      },
    },
    tags: ["multi-site program", "reporting", "STI screening", "school district", "college students"],
  },

  {
    id: "AM-035",
    domain: "Administration & Management",
    difficulty: "advanced",
    stem: "In a county health department focused on concussion reporting, a supervisor observes a health educator teaching concussion reporting and provides specific feedback tied to program standards. Which management function is reflected?",
    choices: [
      { id: "A", text: "Performance management" },
      { id: "B", text: "Incidence calculation" },
      { id: "C", text: "Sample selection" },
      { id: "D", text: "Adopter classification" },
    ],
    correctAnswer: "A",
    explanation:
      "Performance management includes observation, feedback, and support for improvement.",
    rationale: {
      correct:
        "Performance management includes observation, feedback, and support for improvement.",
      distractors: {
        A: "",
        B: "Incidence measures new cases.",
        C: "Sample selection is research-related.",
        D: "Adopter classification is diffusion-related.",
      },
    },
    tags: ["performance management", "supervision", "concussion reporting", "county health department", "new mothers"],
  },

  {
    id: "AM-036",
    domain: "Administration & Management",
    difficulty: "advanced",
    stem: "In a community coalition focused on diabetes prevention, a health teacher receives a mini-grant for diabetes prevention and compares spending on materials, speakers, and incentives with the approved grant budget each month. Which management activity is being performed?",
    choices: [
      { id: "A", text: "Budget monitoring" },
      { id: "B", text: "Outcome evaluation" },
      { id: "C", text: "Community diagnosis" },
      { id: "D", text: "Risk communication" },
    ],
    correctAnswer: "A",
    explanation:
      "The teacher is comparing actual spending to the approved spending plan.",
    rationale: {
      correct:
        "The teacher is comparing actual spending to the approved spending plan.",
      distractors: {
        A: "",
        B: "Outcome evaluation measures program effects.",
        C: "Community diagnosis identifies needs.",
        D: "Risk communication provides guidance during risk events.",
      },
    },
    tags: ["budget monitoring", "grant management", "school health", "diabetes prevention", "community coalition", "middle school students"],
  },

  {
    id: "AM-037",
    domain: "Administration & Management",
    difficulty: "advanced",
    stem: "In a university wellness center focused on nutrition education, a program director reviews fidelity data and finds one site consistently skips the skill-practice portion of a nutrition education curriculum. Which response BEST supports quality improvement?",
    choices: [
      { id: "A", text: "Provide targeted coaching and monitor whether fidelity improves" },
      { id: "B", text: "Delete the component from all sites immediately" },
      { id: "C", text: "Ignore the finding because the site is busy" },
      { id: "D", text: "Stop collecting fidelity data" },
    ],
    correctAnswer: "A",
    explanation:
      "Quality improvement uses data to correct implementation problems.",
    rationale: {
      correct:
        "Quality improvement uses data to correct implementation problems.",
      distractors: {
        A: "",
        B: "Removing a core component may weaken the program.",
        C: "Ignoring fidelity problems undermines quality.",
        D: "Stopping data collection prevents improvement.",
      },
    },
    tags: ["quality improvement", "fidelity", "nutrition education", "university wellness center", "caregivers"],
  },

  {
    id: "AM-038",
    domain: "Administration & Management",
    difficulty: "intermediate",
    stem: "In a worksite wellness program focused on mental health referral, a grant application for mental health referral asks why funds are needed for staff time, printing, and participant incentives. Which section should explain this?",
    choices: [
      { id: "A", text: "Budget justification" },
      { id: "B", text: "Outcome table" },
      { id: "C", text: "Consent form" },
      { id: "D", text: "Case definition" },
    ],
    correctAnswer: "A",
    explanation:
      "A budget justification explains requested costs and why they are necessary.",
    rationale: {
      correct:
        "A budget justification explains requested costs and why they are necessary.",
      distractors: {
        A: "",
        B: "Outcome tables summarize results.",
        C: "Consent forms explain participant rights.",
        D: "Case definitions identify cases.",
      },
    },
    tags: ["budget justification", "grant writing", "mental health referral", "worksite wellness program", "parents"],
  },

  {
    id: "AM-039",
    domain: "Administration & Management",
    difficulty: "advanced",
    stem: "In a FQHC focused on vaping prevention, a multi-site vaping prevention program is behind schedule because every site uses a different reporting format. What is the BEST administrative response?",
    choices: [
      { id: "A", text: "Create a standard reporting template and timeline" },
      { id: "B", text: "Tell sites to report only if they have time" },
      { id: "C", text: "Remove documentation requirements" },
      { id: "D", text: "Wait until the grant ends" },
    ],
    correctAnswer: "A",
    explanation:
      "Standardized tools and timelines improve coordination and accountability.",
    rationale: {
      correct:
        "Standardized tools and timelines improve coordination and accountability.",
      distractors: {
        A: "",
        B: "Optional reporting worsens inconsistency.",
        C: "Documentation supports management and evaluation.",
        D: "Waiting delays correction.",
      },
    },
    tags: ["multi-site program", "reporting", "vaping prevention", "FQHC", "college students"],
  },

  {
    id: "AM-040",
    domain: "Administration & Management",
    difficulty: "advanced",
    stem: "In a senior center focused on opioid overdose prevention, a supervisor observes a health educator teaching opioid overdose prevention and provides specific feedback tied to program standards. Which management function is reflected?",
    choices: [
      { id: "A", text: "Performance management" },
      { id: "B", text: "Incidence calculation" },
      { id: "C", text: "Sample selection" },
      { id: "D", text: "Adopter classification" },
    ],
    correctAnswer: "A",
    explanation:
      "Performance management includes observation, feedback, and support for improvement.",
    rationale: {
      correct:
        "Performance management includes observation, feedback, and support for improvement.",
      distractors: {
        A: "",
        B: "Incidence measures new cases.",
        C: "Sample selection is research-related.",
        D: "Adopter classification is diffusion-related.",
      },
    },
    tags: ["performance management", "supervision", "opioid overdose prevention", "senior center", "new mothers"],
  },

  {
    id: "AM-041",
    domain: "Administration & Management",
    difficulty: "advanced",
    stem: "In a state health agency focused on physical activity, a health teacher receives a mini-grant for physical activity and compares spending on materials, speakers, and incentives with the approved grant budget each month. Which management activity is being performed?",
    choices: [
      { id: "A", text: "Budget monitoring" },
      { id: "B", text: "Outcome evaluation" },
      { id: "C", text: "Community diagnosis" },
      { id: "D", text: "Risk communication" },
    ],
    correctAnswer: "A",
    explanation:
      "The teacher is comparing actual spending to the approved spending plan.",
    rationale: {
      correct:
        "The teacher is comparing actual spending to the approved spending plan.",
      distractors: {
        A: "",
        B: "Outcome evaluation measures program effects.",
        C: "Community diagnosis identifies needs.",
        D: "Risk communication provides guidance during risk events.",
      },
    },
    tags: ["budget monitoring", "grant management", "school health", "physical activity", "state health agency", "middle school students"],
  },

  {
    id: "AM-042",
    domain: "Administration & Management",
    difficulty: "advanced",
    stem: "In a nonprofit agency focused on HPV vaccination, a program director reviews fidelity data and finds one site consistently skips the skill-practice portion of a HPV vaccination curriculum. Which response BEST supports quality improvement?",
    choices: [
      { id: "A", text: "Provide targeted coaching and monitor whether fidelity improves" },
      { id: "B", text: "Delete the component from all sites immediately" },
      { id: "C", text: "Ignore the finding because the site is busy" },
      { id: "D", text: "Stop collecting fidelity data" },
    ],
    correctAnswer: "A",
    explanation:
      "Quality improvement uses data to correct implementation problems.",
    rationale: {
      correct:
        "Quality improvement uses data to correct implementation problems.",
      distractors: {
        A: "",
        B: "Removing a core component may weaken the program.",
        C: "Ignoring fidelity problems undermines quality.",
        D: "Stopping data collection prevents improvement.",
      },
    },
    tags: ["quality improvement", "fidelity", "HPV vaccination", "nonprofit agency", "caregivers"],
  },

  {
    id: "CPH-001",
    domain: "Community & Public Health",
    difficulty: "advanced",
    stem: "A city has high asthma hospitalization rates in neighborhoods near heavy truck routes. Which intervention BEST reflects a population health approach?",
    choices: [
      { id: "A", text: "Work with transportation and environmental partners to reduce exposure while supporting affected residents" },
      { id: "B", text: "Tell families to manage symptoms privately" },
      { id: "C", text: "Focus only on emergency department staffing" },
      { id: "D", text: "Mail a one-time pamphlet" },
    ],
    correctAnswer: "A",
    explanation:
      "The scenario points to upstream environmental contributors and population risk.",
    rationale: {
      correct:
        "The scenario points to upstream environmental contributors and population risk.",
      distractors: {
        A: "",
        B: "Private symptom management ignores the community exposure.",
        C: "Emergency staffing does not address the source of risk.",
        D: "A pamphlet alone is insufficient.",
      },
    },
    tags: ["population health", "environmental health"],
  },

  {
    id: "CPH-002",
    domain: "Community & Public Health",
    difficulty: "intermediate",
    stem: "A health department reports new cases of mental health referral during May among residents of one county. Which measure is being described?",
    choices: [
      { id: "A", text: "Incidence" },
      { id: "B", text: "Prevalence" },
      { id: "C", text: "Mortality" },
      { id: "D", text: "Reliability" },
    ],
    correctAnswer: "A",
    explanation:
      "Incidence measures new cases in a defined population during a specified time.",
    rationale: {
      correct:
        "Incidence measures new cases in a defined population during a specified time.",
      distractors: {
        A: "",
        B: "Prevalence includes existing cases.",
        C: "Mortality measures deaths.",
        D: "Reliability concerns consistency.",
      },
    },
    tags: ["epidemiology", "incidence"],
  },

  {
    id: "CPH-003",
    domain: "Community & Public Health",
    difficulty: "advanced",
    stem: "A coalition includes residents, schools, clinics, housing agencies, and businesses to address vaping prevention. Which principle is BEST demonstrated?",
    choices: [
      { id: "A", text: "Multi-sector collaboration" },
      { id: "B", text: "Single-factor intervention" },
      { id: "C", text: "Clinical diagnosis only" },
      { id: "D", text: "Posttest-only design" },
    ],
    correctAnswer: "A",
    explanation:
      "The coalition brings together multiple sectors that influence health.",
    rationale: {
      correct:
        "The coalition brings together multiple sectors that influence health.",
      distractors: {
        A: "",
        B: "The strategy addresses multiple factors.",
        C: "The focus is community prevention, not diagnosis only.",
        D: "Posttest-only design is evaluation-related.",
      },
    },
    tags: ["coalition", "multi-sector collaboration"],
  },

  {
    id: "CPH-004",
    domain: "Community & Public Health",
    difficulty: "intermediate",
    stem: "Which activity is the BEST example of secondary prevention?",
    choices: [
      { id: "A", text: "Screening adults for hypertension at a community event" },
      { id: "B", text: "Teaching children to wear helmets before injuries occur" },
      { id: "C", text: "Providing rehabilitation after a heart attack" },
      { id: "D", text: "Changing zoning to reduce pollution exposure" },
    ],
    correctAnswer: "A",
    explanation:
      "Secondary prevention identifies disease early so action can be taken.",
    rationale: {
      correct:
        "Secondary prevention identifies disease early so action can be taken.",
      distractors: {
        A: "",
        B: "Helmet education is primary prevention.",
        C: "Rehabilitation is tertiary prevention.",
        D: "Zoning changes are primary prevention.",
      },
    },
    tags: ["secondary prevention", "screening"],
  },

  {
    id: "CPH-005",
    domain: "Community & Public Health",
    difficulty: "advanced",
    stem: "A rural county has low use of physical activity services because the nearest clinic is 60 miles away. Which intervention addresses an enabling factor?",
    choices: [
      { id: "A", text: "Offer mobile services in the county" },
      { id: "B", text: "Post a definition online" },
      { id: "C", text: "Tell residents the service is important" },
      { id: "D", text: "Measure outcomes only after delivery" },
    ],
    correctAnswer: "A",
    explanation:
      "Distance is an access barrier; mobile services make care more available.",
    rationale: {
      correct:
        "Distance is an access barrier; mobile services make care more available.",
      distractors: {
        A: "",
        B: "Definitions increase knowledge but not access.",
        C: "Importance messages do not solve distance barriers.",
        D: "Outcome measurement does not improve access.",
      },
    },
    tags: ["enabling factors", "access"],
  },

  {
    id: "CPH-006",
    domain: "Community & Public Health",
    difficulty: "advanced",
    stem: "In a school district focused on HPV vaccination, a city has high asthma hospitalization rates in neighborhoods near heavy truck routes. Which intervention BEST reflects a population health approach?",
    choices: [
      { id: "A", text: "Work with transportation and environmental partners to reduce exposure while supporting affected residents" },
      { id: "B", text: "Tell families to manage symptoms privately" },
      { id: "C", text: "Focus only on emergency department staffing" },
      { id: "D", text: "Mail a one-time pamphlet" },
    ],
    correctAnswer: "A",
    explanation:
      "The scenario points to upstream environmental contributors and population risk.",
    rationale: {
      correct:
        "The scenario points to upstream environmental contributors and population risk.",
      distractors: {
        A: "",
        B: "Private symptom management ignores the community exposure.",
        C: "Emergency staffing does not address the source of risk.",
        D: "A pamphlet alone is insufficient.",
      },
    },
    tags: ["population health", "environmental health", "HPV vaccination", "school district", "new mothers"],
  },

  {
    id: "CPH-007",
    domain: "Community & Public Health",
    difficulty: "intermediate",
    stem: "In a county health department focused on asthma management, a health department reports new cases of asthma management during May among residents of one county. Which measure is being described?",
    choices: [
      { id: "A", text: "Incidence" },
      { id: "B", text: "Prevalence" },
      { id: "C", text: "Mortality" },
      { id: "D", text: "Reliability" },
    ],
    correctAnswer: "A",
    explanation:
      "Incidence measures new cases in a defined population during a specified time.",
    rationale: {
      correct:
        "Incidence measures new cases in a defined population during a specified time.",
      distractors: {
        A: "",
        B: "Prevalence includes existing cases.",
        C: "Mortality measures deaths.",
        D: "Reliability concerns consistency.",
      },
    },
    tags: ["epidemiology", "incidence", "asthma management", "county health department", "middle school students"],
  },

  {
    id: "CPH-008",
    domain: "Community & Public Health",
    difficulty: "advanced",
    stem: "In a community coalition focused on STI screening, a coalition includes residents, schools, clinics, housing agencies, and businesses to address STI screening. Which principle is BEST demonstrated?",
    choices: [
      { id: "A", text: "Multi-sector collaboration" },
      { id: "B", text: "Single-factor intervention" },
      { id: "C", text: "Clinical diagnosis only" },
      { id: "D", text: "Posttest-only design" },
    ],
    correctAnswer: "A",
    explanation:
      "The coalition brings together multiple sectors that influence health.",
    rationale: {
      correct:
        "The coalition brings together multiple sectors that influence health.",
      distractors: {
        A: "",
        B: "The strategy addresses multiple factors.",
        C: "The focus is community prevention, not diagnosis only.",
        D: "Posttest-only design is evaluation-related.",
      },
    },
    tags: ["coalition", "multi-sector collaboration", "STI screening", "community coalition", "caregivers"],
  },

  {
    id: "CPH-009",
    domain: "Community & Public Health",
    difficulty: "intermediate",
    stem: "In a university wellness center focused on concussion reporting, which activity is the BEST example of secondary prevention?",
    choices: [
      { id: "A", text: "Screening adults for hypertension at a community event" },
      { id: "B", text: "Teaching children to wear helmets before injuries occur" },
      { id: "C", text: "Providing rehabilitation after a heart attack" },
      { id: "D", text: "Changing zoning to reduce pollution exposure" },
    ],
    correctAnswer: "A",
    explanation:
      "Secondary prevention identifies disease early so action can be taken.",
    rationale: {
      correct:
        "Secondary prevention identifies disease early so action can be taken.",
      distractors: {
        A: "",
        B: "Helmet education is primary prevention.",
        C: "Rehabilitation is tertiary prevention.",
        D: "Zoning changes are primary prevention.",
      },
    },
    tags: ["secondary prevention", "screening", "concussion reporting", "university wellness center", "parents"],
  },

  {
    id: "CPH-010",
    domain: "Community & Public Health",
    difficulty: "advanced",
    stem: "In a worksite wellness program focused on diabetes prevention, a rural county has low use of diabetes prevention services because the nearest clinic is 60 miles away. Which intervention addresses an enabling factor?",
    choices: [
      { id: "A", text: "Offer mobile services in the county" },
      { id: "B", text: "Post a definition online" },
      { id: "C", text: "Tell residents the service is important" },
      { id: "D", text: "Measure outcomes only after delivery" },
    ],
    correctAnswer: "A",
    explanation:
      "Distance is an access barrier; mobile services make care more available.",
    rationale: {
      correct:
        "Distance is an access barrier; mobile services make care more available.",
      distractors: {
        A: "",
        B: "Definitions increase knowledge but not access.",
        C: "Importance messages do not solve distance barriers.",
        D: "Outcome measurement does not improve access.",
      },
    },
    tags: ["enabling factors", "access", "diabetes prevention", "worksite wellness program", "college students"],
  },

  {
    id: "CPH-011",
    domain: "Community & Public Health",
    difficulty: "advanced",
    stem: "In a FQHC focused on nutrition education, a city has high asthma hospitalization rates in neighborhoods near heavy truck routes. Which intervention BEST reflects a population health approach?",
    choices: [
      { id: "A", text: "Work with transportation and environmental partners to reduce exposure while supporting affected residents" },
      { id: "B", text: "Tell families to manage symptoms privately" },
      { id: "C", text: "Focus only on emergency department staffing" },
      { id: "D", text: "Mail a one-time pamphlet" },
    ],
    correctAnswer: "A",
    explanation:
      "The scenario points to upstream environmental contributors and population risk.",
    rationale: {
      correct:
        "The scenario points to upstream environmental contributors and population risk.",
      distractors: {
        A: "",
        B: "Private symptom management ignores the community exposure.",
        C: "Emergency staffing does not address the source of risk.",
        D: "A pamphlet alone is insufficient.",
      },
    },
    tags: ["population health", "environmental health", "nutrition education", "FQHC", "new mothers"],
  },

  {
    id: "CPH-012",
    domain: "Community & Public Health",
    difficulty: "intermediate",
    stem: "In a senior center focused on mental health referral, a health department reports new cases of mental health referral during May among residents of one county. Which measure is being described?",
    choices: [
      { id: "A", text: "Incidence" },
      { id: "B", text: "Prevalence" },
      { id: "C", text: "Mortality" },
      { id: "D", text: "Reliability" },
    ],
    correctAnswer: "A",
    explanation:
      "Incidence measures new cases in a defined population during a specified time.",
    rationale: {
      correct:
        "Incidence measures new cases in a defined population during a specified time.",
      distractors: {
        A: "",
        B: "Prevalence includes existing cases.",
        C: "Mortality measures deaths.",
        D: "Reliability concerns consistency.",
      },
    },
    tags: ["epidemiology", "incidence", "mental health referral", "senior center", "middle school students"],
  },

  {
    id: "CPH-013",
    domain: "Community & Public Health",
    difficulty: "advanced",
    stem: "In a state health agency focused on vaping prevention, a coalition includes residents, schools, clinics, housing agencies, and businesses to address vaping prevention. Which principle is BEST demonstrated?",
    choices: [
      { id: "A", text: "Multi-sector collaboration" },
      { id: "B", text: "Single-factor intervention" },
      { id: "C", text: "Clinical diagnosis only" },
      { id: "D", text: "Posttest-only design" },
    ],
    correctAnswer: "A",
    explanation:
      "The coalition brings together multiple sectors that influence health.",
    rationale: {
      correct:
        "The coalition brings together multiple sectors that influence health.",
      distractors: {
        A: "",
        B: "The strategy addresses multiple factors.",
        C: "The focus is community prevention, not diagnosis only.",
        D: "Posttest-only design is evaluation-related.",
      },
    },
    tags: ["coalition", "multi-sector collaboration", "vaping prevention", "state health agency", "caregivers"],
  },

  {
    id: "CPH-014",
    domain: "Community & Public Health",
    difficulty: "intermediate",
    stem: "In a nonprofit agency focused on opioid overdose prevention, which activity is the BEST example of secondary prevention?",
    choices: [
      { id: "A", text: "Screening adults for hypertension at a community event" },
      { id: "B", text: "Teaching children to wear helmets before injuries occur" },
      { id: "C", text: "Providing rehabilitation after a heart attack" },
      { id: "D", text: "Changing zoning to reduce pollution exposure" },
    ],
    correctAnswer: "A",
    explanation:
      "Secondary prevention identifies disease early so action can be taken.",
    rationale: {
      correct:
        "Secondary prevention identifies disease early so action can be taken.",
      distractors: {
        A: "",
        B: "Helmet education is primary prevention.",
        C: "Rehabilitation is tertiary prevention.",
        D: "Zoning changes are primary prevention.",
      },
    },
    tags: ["secondary prevention", "screening", "opioid overdose prevention", "nonprofit agency", "parents"],
  },

  {
    id: "CPH-015",
    domain: "Community & Public Health",
    difficulty: "advanced",
    stem: "In a rural health partnership focused on physical activity, a rural county has low use of physical activity services because the nearest clinic is 60 miles away. Which intervention addresses an enabling factor?",
    choices: [
      { id: "A", text: "Offer mobile services in the county" },
      { id: "B", text: "Post a definition online" },
      { id: "C", text: "Tell residents the service is important" },
      { id: "D", text: "Measure outcomes only after delivery" },
    ],
    correctAnswer: "A",
    explanation:
      "Distance is an access barrier; mobile services make care more available.",
    rationale: {
      correct:
        "Distance is an access barrier; mobile services make care more available.",
      distractors: {
        A: "",
        B: "Definitions increase knowledge but not access.",
        C: "Importance messages do not solve distance barriers.",
        D: "Outcome measurement does not improve access.",
      },
    },
    tags: ["enabling factors", "access", "physical activity", "rural health partnership", "college students"],
  },

  {
    id: "CPH-016",
    domain: "Community & Public Health",
    difficulty: "advanced",
    stem: "In a school district focused on HPV vaccination, a city has high asthma hospitalization rates in neighborhoods near heavy truck routes. Which intervention BEST reflects a population health approach?",
    choices: [
      { id: "A", text: "Work with transportation and environmental partners to reduce exposure while supporting affected residents" },
      { id: "B", text: "Tell families to manage symptoms privately" },
      { id: "C", text: "Focus only on emergency department staffing" },
      { id: "D", text: "Mail a one-time pamphlet" },
    ],
    correctAnswer: "A",
    explanation:
      "The scenario points to upstream environmental contributors and population risk.",
    rationale: {
      correct:
        "The scenario points to upstream environmental contributors and population risk.",
      distractors: {
        A: "",
        B: "Private symptom management ignores the community exposure.",
        C: "Emergency staffing does not address the source of risk.",
        D: "A pamphlet alone is insufficient.",
      },
    },
    tags: ["population health", "environmental health", "HPV vaccination", "school district", "new mothers"],
  },

  {
    id: "CPH-017",
    domain: "Community & Public Health",
    difficulty: "intermediate",
    stem: "In a county health department focused on asthma management, a health department reports new cases of asthma management during May among residents of one county. Which measure is being described?",
    choices: [
      { id: "A", text: "Incidence" },
      { id: "B", text: "Prevalence" },
      { id: "C", text: "Mortality" },
      { id: "D", text: "Reliability" },
    ],
    correctAnswer: "A",
    explanation:
      "Incidence measures new cases in a defined population during a specified time.",
    rationale: {
      correct:
        "Incidence measures new cases in a defined population during a specified time.",
      distractors: {
        A: "",
        B: "Prevalence includes existing cases.",
        C: "Mortality measures deaths.",
        D: "Reliability concerns consistency.",
      },
    },
    tags: ["epidemiology", "incidence", "asthma management", "county health department", "middle school students"],
  },

  {
    id: "CPH-018",
    domain: "Community & Public Health",
    difficulty: "advanced",
    stem: "In a community coalition focused on STI screening, a coalition includes residents, schools, clinics, housing agencies, and businesses to address STI screening. Which principle is BEST demonstrated?",
    choices: [
      { id: "A", text: "Multi-sector collaboration" },
      { id: "B", text: "Single-factor intervention" },
      { id: "C", text: "Clinical diagnosis only" },
      { id: "D", text: "Posttest-only design" },
    ],
    correctAnswer: "A",
    explanation:
      "The coalition brings together multiple sectors that influence health.",
    rationale: {
      correct:
        "The coalition brings together multiple sectors that influence health.",
      distractors: {
        A: "",
        B: "The strategy addresses multiple factors.",
        C: "The focus is community prevention, not diagnosis only.",
        D: "Posttest-only design is evaluation-related.",
      },
    },
    tags: ["coalition", "multi-sector collaboration", "STI screening", "community coalition", "caregivers"],
  },

  {
    id: "CPH-019",
    domain: "Community & Public Health",
    difficulty: "intermediate",
    stem: "In a university wellness center focused on concussion reporting, which activity is the BEST example of secondary prevention?",
    choices: [
      { id: "A", text: "Screening adults for hypertension at a community event" },
      { id: "B", text: "Teaching children to wear helmets before injuries occur" },
      { id: "C", text: "Providing rehabilitation after a heart attack" },
      { id: "D", text: "Changing zoning to reduce pollution exposure" },
    ],
    correctAnswer: "A",
    explanation:
      "Secondary prevention identifies disease early so action can be taken.",
    rationale: {
      correct:
        "Secondary prevention identifies disease early so action can be taken.",
      distractors: {
        A: "",
        B: "Helmet education is primary prevention.",
        C: "Rehabilitation is tertiary prevention.",
        D: "Zoning changes are primary prevention.",
      },
    },
    tags: ["secondary prevention", "screening", "concussion reporting", "university wellness center", "parents"],
  },

  {
    id: "CPH-020",
    domain: "Community & Public Health",
    difficulty: "advanced",
    stem: "In a worksite wellness program focused on diabetes prevention, a rural county has low use of diabetes prevention services because the nearest clinic is 60 miles away. Which intervention addresses an enabling factor?",
    choices: [
      { id: "A", text: "Offer mobile services in the county" },
      { id: "B", text: "Post a definition online" },
      { id: "C", text: "Tell residents the service is important" },
      { id: "D", text: "Measure outcomes only after delivery" },
    ],
    correctAnswer: "A",
    explanation:
      "Distance is an access barrier; mobile services make care more available.",
    rationale: {
      correct:
        "Distance is an access barrier; mobile services make care more available.",
      distractors: {
        A: "",
        B: "Definitions increase knowledge but not access.",
        C: "Importance messages do not solve distance barriers.",
        D: "Outcome measurement does not improve access.",
      },
    },
    tags: ["enabling factors", "access", "diabetes prevention", "worksite wellness program", "college students"],
  },

  {
    id: "CPH-021",
    domain: "Community & Public Health",
    difficulty: "advanced",
    stem: "In a FQHC focused on nutrition education, a city has high asthma hospitalization rates in neighborhoods near heavy truck routes. Which intervention BEST reflects a population health approach?",
    choices: [
      { id: "A", text: "Work with transportation and environmental partners to reduce exposure while supporting affected residents" },
      { id: "B", text: "Tell families to manage symptoms privately" },
      { id: "C", text: "Focus only on emergency department staffing" },
      { id: "D", text: "Mail a one-time pamphlet" },
    ],
    correctAnswer: "A",
    explanation:
      "The scenario points to upstream environmental contributors and population risk.",
    rationale: {
      correct:
        "The scenario points to upstream environmental contributors and population risk.",
      distractors: {
        A: "",
        B: "Private symptom management ignores the community exposure.",
        C: "Emergency staffing does not address the source of risk.",
        D: "A pamphlet alone is insufficient.",
      },
    },
    tags: ["population health", "environmental health", "nutrition education", "FQHC", "new mothers"],
  },

  {
    id: "CPH-022",
    domain: "Community & Public Health",
    difficulty: "intermediate",
    stem: "In a senior center focused on mental health referral, a health department reports new cases of mental health referral during May among residents of one county. Which measure is being described?",
    choices: [
      { id: "A", text: "Incidence" },
      { id: "B", text: "Prevalence" },
      { id: "C", text: "Mortality" },
      { id: "D", text: "Reliability" },
    ],
    correctAnswer: "A",
    explanation:
      "Incidence measures new cases in a defined population during a specified time.",
    rationale: {
      correct:
        "Incidence measures new cases in a defined population during a specified time.",
      distractors: {
        A: "",
        B: "Prevalence includes existing cases.",
        C: "Mortality measures deaths.",
        D: "Reliability concerns consistency.",
      },
    },
    tags: ["epidemiology", "incidence", "mental health referral", "senior center", "middle school students"],
  },

  {
    id: "CPH-023",
    domain: "Community & Public Health",
    difficulty: "advanced",
    stem: "In a state health agency focused on vaping prevention, a coalition includes residents, schools, clinics, housing agencies, and businesses to address vaping prevention. Which principle is BEST demonstrated?",
    choices: [
      { id: "A", text: "Multi-sector collaboration" },
      { id: "B", text: "Single-factor intervention" },
      { id: "C", text: "Clinical diagnosis only" },
      { id: "D", text: "Posttest-only design" },
    ],
    correctAnswer: "A",
    explanation:
      "The coalition brings together multiple sectors that influence health.",
    rationale: {
      correct:
        "The coalition brings together multiple sectors that influence health.",
      distractors: {
        A: "",
        B: "The strategy addresses multiple factors.",
        C: "The focus is community prevention, not diagnosis only.",
        D: "Posttest-only design is evaluation-related.",
      },
    },
    tags: ["coalition", "multi-sector collaboration", "vaping prevention", "state health agency", "caregivers"],
  },

  {
    id: "CPH-024",
    domain: "Community & Public Health",
    difficulty: "intermediate",
    stem: "In a nonprofit agency focused on opioid overdose prevention, which activity is the BEST example of secondary prevention?",
    choices: [
      { id: "A", text: "Screening adults for hypertension at a community event" },
      { id: "B", text: "Teaching children to wear helmets before injuries occur" },
      { id: "C", text: "Providing rehabilitation after a heart attack" },
      { id: "D", text: "Changing zoning to reduce pollution exposure" },
    ],
    correctAnswer: "A",
    explanation:
      "Secondary prevention identifies disease early so action can be taken.",
    rationale: {
      correct:
        "Secondary prevention identifies disease early so action can be taken.",
      distractors: {
        A: "",
        B: "Helmet education is primary prevention.",
        C: "Rehabilitation is tertiary prevention.",
        D: "Zoning changes are primary prevention.",
      },
    },
    tags: ["secondary prevention", "screening", "opioid overdose prevention", "nonprofit agency", "parents"],
  },

  {
    id: "CPH-025",
    domain: "Community & Public Health",
    difficulty: "advanced",
    stem: "In a rural health partnership focused on physical activity, a rural county has low use of physical activity services because the nearest clinic is 60 miles away. Which intervention addresses an enabling factor?",
    choices: [
      { id: "A", text: "Offer mobile services in the county" },
      { id: "B", text: "Post a definition online" },
      { id: "C", text: "Tell residents the service is important" },
      { id: "D", text: "Measure outcomes only after delivery" },
    ],
    correctAnswer: "A",
    explanation:
      "Distance is an access barrier; mobile services make care more available.",
    rationale: {
      correct:
        "Distance is an access barrier; mobile services make care more available.",
      distractors: {
        A: "",
        B: "Definitions increase knowledge but not access.",
        C: "Importance messages do not solve distance barriers.",
        D: "Outcome measurement does not improve access.",
      },
    },
    tags: ["enabling factors", "access", "physical activity", "rural health partnership", "college students"],
  },

  {
    id: "CPH-026",
    domain: "Community & Public Health",
    difficulty: "advanced",
    stem: "In a school district focused on HPV vaccination, a city has high asthma hospitalization rates in neighborhoods near heavy truck routes. Which intervention BEST reflects a population health approach?",
    choices: [
      { id: "A", text: "Work with transportation and environmental partners to reduce exposure while supporting affected residents" },
      { id: "B", text: "Tell families to manage symptoms privately" },
      { id: "C", text: "Focus only on emergency department staffing" },
      { id: "D", text: "Mail a one-time pamphlet" },
    ],
    correctAnswer: "A",
    explanation:
      "The scenario points to upstream environmental contributors and population risk.",
    rationale: {
      correct:
        "The scenario points to upstream environmental contributors and population risk.",
      distractors: {
        A: "",
        B: "Private symptom management ignores the community exposure.",
        C: "Emergency staffing does not address the source of risk.",
        D: "A pamphlet alone is insufficient.",
      },
    },
    tags: ["population health", "environmental health", "HPV vaccination", "school district", "new mothers"],
  },

  {
    id: "CPH-027",
    domain: "Community & Public Health",
    difficulty: "intermediate",
    stem: "In a county health department focused on asthma management, a health department reports new cases of asthma management during May among residents of one county. Which measure is being described?",
    choices: [
      { id: "A", text: "Incidence" },
      { id: "B", text: "Prevalence" },
      { id: "C", text: "Mortality" },
      { id: "D", text: "Reliability" },
    ],
    correctAnswer: "A",
    explanation:
      "Incidence measures new cases in a defined population during a specified time.",
    rationale: {
      correct:
        "Incidence measures new cases in a defined population during a specified time.",
      distractors: {
        A: "",
        B: "Prevalence includes existing cases.",
        C: "Mortality measures deaths.",
        D: "Reliability concerns consistency.",
      },
    },
    tags: ["epidemiology", "incidence", "asthma management", "county health department", "middle school students"],
  },

  {
    id: "CPH-028",
    domain: "Community & Public Health",
    difficulty: "advanced",
    stem: "In a community coalition focused on STI screening, a coalition includes residents, schools, clinics, housing agencies, and businesses to address STI screening. Which principle is BEST demonstrated?",
    choices: [
      { id: "A", text: "Multi-sector collaboration" },
      { id: "B", text: "Single-factor intervention" },
      { id: "C", text: "Clinical diagnosis only" },
      { id: "D", text: "Posttest-only design" },
    ],
    correctAnswer: "A",
    explanation:
      "The coalition brings together multiple sectors that influence health.",
    rationale: {
      correct:
        "The coalition brings together multiple sectors that influence health.",
      distractors: {
        A: "",
        B: "The strategy addresses multiple factors.",
        C: "The focus is community prevention, not diagnosis only.",
        D: "Posttest-only design is evaluation-related.",
      },
    },
    tags: ["coalition", "multi-sector collaboration", "STI screening", "community coalition", "caregivers"],
  },

  {
    id: "CPH-029",
    domain: "Community & Public Health",
    difficulty: "intermediate",
    stem: "In a university wellness center focused on concussion reporting, which activity is the BEST example of secondary prevention?",
    choices: [
      { id: "A", text: "Screening adults for hypertension at a community event" },
      { id: "B", text: "Teaching children to wear helmets before injuries occur" },
      { id: "C", text: "Providing rehabilitation after a heart attack" },
      { id: "D", text: "Changing zoning to reduce pollution exposure" },
    ],
    correctAnswer: "A",
    explanation:
      "Secondary prevention identifies disease early so action can be taken.",
    rationale: {
      correct:
        "Secondary prevention identifies disease early so action can be taken.",
      distractors: {
        A: "",
        B: "Helmet education is primary prevention.",
        C: "Rehabilitation is tertiary prevention.",
        D: "Zoning changes are primary prevention.",
      },
    },
    tags: ["secondary prevention", "screening", "concussion reporting", "university wellness center", "parents"],
  },

  {
    id: "CPH-030",
    domain: "Community & Public Health",
    difficulty: "advanced",
    stem: "In a worksite wellness program focused on diabetes prevention, a rural county has low use of diabetes prevention services because the nearest clinic is 60 miles away. Which intervention addresses an enabling factor?",
    choices: [
      { id: "A", text: "Offer mobile services in the county" },
      { id: "B", text: "Post a definition online" },
      { id: "C", text: "Tell residents the service is important" },
      { id: "D", text: "Measure outcomes only after delivery" },
    ],
    correctAnswer: "A",
    explanation:
      "Distance is an access barrier; mobile services make care more available.",
    rationale: {
      correct:
        "Distance is an access barrier; mobile services make care more available.",
      distractors: {
        A: "",
        B: "Definitions increase knowledge but not access.",
        C: "Importance messages do not solve distance barriers.",
        D: "Outcome measurement does not improve access.",
      },
    },
    tags: ["enabling factors", "access", "diabetes prevention", "worksite wellness program", "college students"],
  },

  {
    id: "CPH-031",
    domain: "Community & Public Health",
    difficulty: "advanced",
    stem: "In a FQHC focused on nutrition education, a city has high asthma hospitalization rates in neighborhoods near heavy truck routes. Which intervention BEST reflects a population health approach?",
    choices: [
      { id: "A", text: "Work with transportation and environmental partners to reduce exposure while supporting affected residents" },
      { id: "B", text: "Tell families to manage symptoms privately" },
      { id: "C", text: "Focus only on emergency department staffing" },
      { id: "D", text: "Mail a one-time pamphlet" },
    ],
    correctAnswer: "A",
    explanation:
      "The scenario points to upstream environmental contributors and population risk.",
    rationale: {
      correct:
        "The scenario points to upstream environmental contributors and population risk.",
      distractors: {
        A: "",
        B: "Private symptom management ignores the community exposure.",
        C: "Emergency staffing does not address the source of risk.",
        D: "A pamphlet alone is insufficient.",
      },
    },
    tags: ["population health", "environmental health", "nutrition education", "FQHC", "new mothers"],
  },

  {
    id: "CPH-032",
    domain: "Community & Public Health",
    difficulty: "intermediate",
    stem: "In a senior center focused on mental health referral, a health department reports new cases of mental health referral during May among residents of one county. Which measure is being described?",
    choices: [
      { id: "A", text: "Incidence" },
      { id: "B", text: "Prevalence" },
      { id: "C", text: "Mortality" },
      { id: "D", text: "Reliability" },
    ],
    correctAnswer: "A",
    explanation:
      "Incidence measures new cases in a defined population during a specified time.",
    rationale: {
      correct:
        "Incidence measures new cases in a defined population during a specified time.",
      distractors: {
        A: "",
        B: "Prevalence includes existing cases.",
        C: "Mortality measures deaths.",
        D: "Reliability concerns consistency.",
      },
    },
    tags: ["epidemiology", "incidence", "mental health referral", "senior center", "middle school students"],
  },

  {
    id: "CPH-033",
    domain: "Community & Public Health",
    difficulty: "advanced",
    stem: "In a state health agency focused on vaping prevention, a coalition includes residents, schools, clinics, housing agencies, and businesses to address vaping prevention. Which principle is BEST demonstrated?",
    choices: [
      { id: "A", text: "Multi-sector collaboration" },
      { id: "B", text: "Single-factor intervention" },
      { id: "C", text: "Clinical diagnosis only" },
      { id: "D", text: "Posttest-only design" },
    ],
    correctAnswer: "A",
    explanation:
      "The coalition brings together multiple sectors that influence health.",
    rationale: {
      correct:
        "The coalition brings together multiple sectors that influence health.",
      distractors: {
        A: "",
        B: "The strategy addresses multiple factors.",
        C: "The focus is community prevention, not diagnosis only.",
        D: "Posttest-only design is evaluation-related.",
      },
    },
    tags: ["coalition", "multi-sector collaboration", "vaping prevention", "state health agency", "caregivers"],
  },

  {
    id: "CPH-034",
    domain: "Community & Public Health",
    difficulty: "intermediate",
    stem: "In a nonprofit agency focused on opioid overdose prevention, which activity is the BEST example of secondary prevention?",
    choices: [
      { id: "A", text: "Screening adults for hypertension at a community event" },
      { id: "B", text: "Teaching children to wear helmets before injuries occur" },
      { id: "C", text: "Providing rehabilitation after a heart attack" },
      { id: "D", text: "Changing zoning to reduce pollution exposure" },
    ],
    correctAnswer: "A",
    explanation:
      "Secondary prevention identifies disease early so action can be taken.",
    rationale: {
      correct:
        "Secondary prevention identifies disease early so action can be taken.",
      distractors: {
        A: "",
        B: "Helmet education is primary prevention.",
        C: "Rehabilitation is tertiary prevention.",
        D: "Zoning changes are primary prevention.",
      },
    },
    tags: ["secondary prevention", "screening", "opioid overdose prevention", "nonprofit agency", "parents"],
  },

  {
    id: "CPH-035",
    domain: "Community & Public Health",
    difficulty: "advanced",
    stem: "In a rural health partnership focused on physical activity, a rural county has low use of physical activity services because the nearest clinic is 60 miles away. Which intervention addresses an enabling factor?",
    choices: [
      { id: "A", text: "Offer mobile services in the county" },
      { id: "B", text: "Post a definition online" },
      { id: "C", text: "Tell residents the service is important" },
      { id: "D", text: "Measure outcomes only after delivery" },
    ],
    correctAnswer: "A",
    explanation:
      "Distance is an access barrier; mobile services make care more available.",
    rationale: {
      correct:
        "Distance is an access barrier; mobile services make care more available.",
      distractors: {
        A: "",
        B: "Definitions increase knowledge but not access.",
        C: "Importance messages do not solve distance barriers.",
        D: "Outcome measurement does not improve access.",
      },
    },
    tags: ["enabling factors", "access", "physical activity", "rural health partnership", "college students"],
  },

  {
    id: "CPH-036",
    domain: "Community & Public Health",
    difficulty: "advanced",
    stem: "In a school district focused on HPV vaccination, a city has high asthma hospitalization rates in neighborhoods near heavy truck routes. Which intervention BEST reflects a population health approach?",
    choices: [
      { id: "A", text: "Work with transportation and environmental partners to reduce exposure while supporting affected residents" },
      { id: "B", text: "Tell families to manage symptoms privately" },
      { id: "C", text: "Focus only on emergency department staffing" },
      { id: "D", text: "Mail a one-time pamphlet" },
    ],
    correctAnswer: "A",
    explanation:
      "The scenario points to upstream environmental contributors and population risk.",
    rationale: {
      correct:
        "The scenario points to upstream environmental contributors and population risk.",
      distractors: {
        A: "",
        B: "Private symptom management ignores the community exposure.",
        C: "Emergency staffing does not address the source of risk.",
        D: "A pamphlet alone is insufficient.",
      },
    },
    tags: ["population health", "environmental health", "HPV vaccination", "school district", "new mothers"],
  },

  {
    id: "CPH-037",
    domain: "Community & Public Health",
    difficulty: "intermediate",
    stem: "In a county health department focused on asthma management, a health department reports new cases of asthma management during May among residents of one county. Which measure is being described?",
    choices: [
      { id: "A", text: "Incidence" },
      { id: "B", text: "Prevalence" },
      { id: "C", text: "Mortality" },
      { id: "D", text: "Reliability" },
    ],
    correctAnswer: "A",
    explanation:
      "Incidence measures new cases in a defined population during a specified time.",
    rationale: {
      correct:
        "Incidence measures new cases in a defined population during a specified time.",
      distractors: {
        A: "",
        B: "Prevalence includes existing cases.",
        C: "Mortality measures deaths.",
        D: "Reliability concerns consistency.",
      },
    },
    tags: ["epidemiology", "incidence", "asthma management", "county health department", "middle school students"],
  },

  {
    id: "CPH-038",
    domain: "Community & Public Health",
    difficulty: "advanced",
    stem: "In a community coalition focused on STI screening, a coalition includes residents, schools, clinics, housing agencies, and businesses to address STI screening. Which principle is BEST demonstrated?",
    choices: [
      { id: "A", text: "Multi-sector collaboration" },
      { id: "B", text: "Single-factor intervention" },
      { id: "C", text: "Clinical diagnosis only" },
      { id: "D", text: "Posttest-only design" },
    ],
    correctAnswer: "A",
    explanation:
      "The coalition brings together multiple sectors that influence health.",
    rationale: {
      correct:
        "The coalition brings together multiple sectors that influence health.",
      distractors: {
        A: "",
        B: "The strategy addresses multiple factors.",
        C: "The focus is community prevention, not diagnosis only.",
        D: "Posttest-only design is evaluation-related.",
      },
    },
    tags: ["coalition", "multi-sector collaboration", "STI screening", "community coalition", "caregivers"],
  },

  {
    id: "CPH-039",
    domain: "Community & Public Health",
    difficulty: "intermediate",
    stem: "In a university wellness center focused on concussion reporting, which activity is the BEST example of secondary prevention?",
    choices: [
      { id: "A", text: "Screening adults for hypertension at a community event" },
      { id: "B", text: "Teaching children to wear helmets before injuries occur" },
      { id: "C", text: "Providing rehabilitation after a heart attack" },
      { id: "D", text: "Changing zoning to reduce pollution exposure" },
    ],
    correctAnswer: "A",
    explanation:
      "Secondary prevention identifies disease early so action can be taken.",
    rationale: {
      correct:
        "Secondary prevention identifies disease early so action can be taken.",
      distractors: {
        A: "",
        B: "Helmet education is primary prevention.",
        C: "Rehabilitation is tertiary prevention.",
        D: "Zoning changes are primary prevention.",
      },
    },
    tags: ["secondary prevention", "screening", "concussion reporting", "university wellness center", "parents"],
  },

  {
    id: "CPH-040",
    domain: "Community & Public Health",
    difficulty: "advanced",
    stem: "In a worksite wellness program focused on diabetes prevention, a rural county has low use of diabetes prevention services because the nearest clinic is 60 miles away. Which intervention addresses an enabling factor?",
    choices: [
      { id: "A", text: "Offer mobile services in the county" },
      { id: "B", text: "Post a definition online" },
      { id: "C", text: "Tell residents the service is important" },
      { id: "D", text: "Measure outcomes only after delivery" },
    ],
    correctAnswer: "A",
    explanation:
      "Distance is an access barrier; mobile services make care more available.",
    rationale: {
      correct:
        "Distance is an access barrier; mobile services make care more available.",
      distractors: {
        A: "",
        B: "Definitions increase knowledge but not access.",
        C: "Importance messages do not solve distance barriers.",
        D: "Outcome measurement does not improve access.",
      },
    },
    tags: ["enabling factors", "access", "diabetes prevention", "worksite wellness program", "college students"],
  },

  {
    id: "CPH-041",
    domain: "Community & Public Health",
    difficulty: "advanced",
    stem: "In a FQHC focused on nutrition education, a city has high asthma hospitalization rates in neighborhoods near heavy truck routes. Which intervention BEST reflects a population health approach?",
    choices: [
      { id: "A", text: "Work with transportation and environmental partners to reduce exposure while supporting affected residents" },
      { id: "B", text: "Tell families to manage symptoms privately" },
      { id: "C", text: "Focus only on emergency department staffing" },
      { id: "D", text: "Mail a one-time pamphlet" },
    ],
    correctAnswer: "A",
    explanation:
      "The scenario points to upstream environmental contributors and population risk.",
    rationale: {
      correct:
        "The scenario points to upstream environmental contributors and population risk.",
      distractors: {
        A: "",
        B: "Private symptom management ignores the community exposure.",
        C: "Emergency staffing does not address the source of risk.",
        D: "A pamphlet alone is insufficient.",
      },
    },
    tags: ["population health", "environmental health", "nutrition education", "FQHC", "new mothers"],
  },

  {
    id: "CPH-042",
    domain: "Community & Public Health",
    difficulty: "intermediate",
    stem: "In a senior center focused on mental health referral, a health department reports new cases of mental health referral during May among residents of one county. Which measure is being described?",
    choices: [
      { id: "A", text: "Incidence" },
      { id: "B", text: "Prevalence" },
      { id: "C", text: "Mortality" },
      { id: "D", text: "Reliability" },
    ],
    correctAnswer: "A",
    explanation:
      "Incidence measures new cases in a defined population during a specified time.",
    rationale: {
      correct:
        "Incidence measures new cases in a defined population during a specified time.",
      distractors: {
        A: "",
        B: "Prevalence includes existing cases.",
        C: "Mortality measures deaths.",
        D: "Reliability concerns consistency.",
      },
    },
    tags: ["epidemiology", "incidence", "mental health referral", "senior center", "middle school students"],
  },

  {
    id: "CPH-043",
    domain: "Community & Public Health",
    difficulty: "advanced",
    stem: "In a state health agency focused on vaping prevention, a coalition includes residents, schools, clinics, housing agencies, and businesses to address vaping prevention. Which principle is BEST demonstrated?",
    choices: [
      { id: "A", text: "Multi-sector collaboration" },
      { id: "B", text: "Single-factor intervention" },
      { id: "C", text: "Clinical diagnosis only" },
      { id: "D", text: "Posttest-only design" },
    ],
    correctAnswer: "A",
    explanation:
      "The coalition brings together multiple sectors that influence health.",
    rationale: {
      correct:
        "The coalition brings together multiple sectors that influence health.",
      distractors: {
        A: "",
        B: "The strategy addresses multiple factors.",
        C: "The focus is community prevention, not diagnosis only.",
        D: "Posttest-only design is evaluation-related.",
      },
    },
    tags: ["coalition", "multi-sector collaboration", "vaping prevention", "state health agency", "caregivers"],
  },

  {
    id: "PE-001",
    domain: "Professionalism & Ethics",
    difficulty: "advanced",
    stem: "A health educator is asked to send identifiable participant survey data to a partner agency not named in the consent form. What is the BEST response?",
    choices: [
      { id: "A", text: "Decline to share identifiable data unless proper authorization and privacy protections are in place" },
      { id: "B", text: "Share the data because the agency supports the program" },
      { id: "C", text: "Remove only first names and send the rest" },
      { id: "D", text: "Post the file in a shared public folder" },
    ],
    correctAnswer: "A",
    explanation:
      "Identifiable data should be shared only according to consent, authorization, and privacy requirements.",
    rationale: {
      correct:
        "Identifiable data should be shared only according to consent, authorization, and privacy requirements.",
      distractors: {
        A: "",
        B: "Good intentions do not override privacy obligations.",
        C: "Other details may still identify participants.",
        D: "A public folder would breach confidentiality.",
      },
    },
    tags: ["confidentiality", "data privacy"],
  },

  {
    id: "PE-002",
    domain: "Professionalism & Ethics",
    difficulty: "intermediate",
    stem: "A participant asks a health educator to diagnose symptoms during a physical activity workshop. What should the educator do?",
    choices: [
      { id: "A", text: "Provide general education and refer to an appropriate healthcare provider" },
      { id: "B", text: "Diagnose the condition" },
      { id: "C", text: "Recommend prescription medication" },
      { id: "D", text: "Ignore the question completely" },
    ],
    correctAnswer: "A",
    explanation:
      "Health educators should stay within scope while helping participants access appropriate care.",
    rationale: {
      correct:
        "Health educators should stay within scope while helping participants access appropriate care.",
      distractors: {
        A: "",
        B: "Diagnosis is outside scope unless properly licensed.",
        C: "Prescription recommendations require clinical authority.",
        D: "Ignoring the concern misses appropriate referral.",
      },
    },
    tags: ["scope of practice", "referral"],
  },

  {
    id: "PE-003",
    domain: "Professionalism & Ethics",
    difficulty: "advanced",
    stem: "A funder pressures a health educator to omit unfavorable HPV vaccination evaluation findings from a report. Which response is MOST ethical?",
    choices: [
      { id: "A", text: "Report findings accurately and explain limitations and implications" },
      { id: "B", text: "Remove unfavorable findings to protect the grant" },
      { id: "C", text: "Change the data so results appear stronger" },
      { id: "D", text: "Destroy the evaluation records" },
    ],
    correctAnswer: "A",
    explanation:
      "Ethical reporting requires honesty, accuracy, and transparency.",
    rationale: {
      correct:
        "Ethical reporting requires honesty, accuracy, and transparency.",
      distractors: {
        A: "",
        B: "Selective reporting misleads stakeholders.",
        C: "Changing data is falsification.",
        D: "Destroying records undermines accountability.",
      },
    },
    tags: ["integrity", "evaluation reporting"],
  },

  {
    id: "PE-004",
    domain: "Professionalism & Ethics",
    difficulty: "advanced",
    stem: "A registration process for asthma management excludes people who do not have internet access. What is the BEST response?",
    choices: [
      { id: "A", text: "Offer accessible registration options such as phone, paper, or in-person enrollment" },
      { id: "B", text: "Continue online-only registration because it is easier for staff" },
      { id: "C", text: "Assume people without internet are not interested" },
      { id: "D", text: "Remove registration information from all materials" },
    ],
    correctAnswer: "A",
    explanation:
      "Accessible procedures reduce inequitable barriers to participation.",
    rationale: {
      correct:
        "Accessible procedures reduce inequitable barriers to participation.",
      distractors: {
        A: "",
        B: "Staff convenience does not justify exclusion.",
        C: "Lack of internet does not mean lack of interest.",
        D: "Removing information worsens access.",
      },
    },
    tags: ["equity", "accessibility"],
  },

  {
    id: "PE-005",
    domain: "Professionalism & Ethics",
    difficulty: "intermediate",
    stem: "Which action BEST demonstrates cultural humility in a STI screening program?",
    choices: [
      { id: "A", text: "Engage in self-reflection and learn from community members throughout planning" },
      { id: "B", text: "Assume all members of a cultural group share the same beliefs" },
      { id: "C", text: "Use stereotypes to tailor messages quickly" },
      { id: "D", text: "Avoid asking the community for input" },
    ],
    correctAnswer: "A",
    explanation:
      "Cultural humility involves ongoing learning, self-reflection, and respect for community expertise.",
    rationale: {
      correct:
        "Cultural humility involves ongoing learning, self-reflection, and respect for community expertise.",
      distractors: {
        A: "",
        B: "This is stereotyping.",
        C: "Stereotypes can cause harm.",
        D: "Avoiding input undermines relevance.",
      },
    },
    tags: ["cultural humility", "community engagement"],
  },

  {
    id: "PE-006",
    domain: "Professionalism & Ethics",
    difficulty: "advanced",
    stem: "In a rural health partnership focused on concussion reporting, a health educator is asked to send identifiable participant survey data to a partner agency not named in the consent form. What is the BEST response?",
    choices: [
      { id: "A", text: "Decline to share identifiable data unless proper authorization and privacy protections are in place" },
      { id: "B", text: "Share the data because the agency supports the program" },
      { id: "C", text: "Remove only first names and send the rest" },
      { id: "D", text: "Post the file in a shared public folder" },
    ],
    correctAnswer: "A",
    explanation:
      "Identifiable data should be shared only according to consent, authorization, and privacy requirements.",
    rationale: {
      correct:
        "Identifiable data should be shared only according to consent, authorization, and privacy requirements.",
      distractors: {
        A: "",
        B: "Good intentions do not override privacy obligations.",
        C: "Other details may still identify participants.",
        D: "A public folder would breach confidentiality.",
      },
    },
    tags: ["confidentiality", "data privacy", "concussion reporting", "rural health partnership", "rural residents"],
  },

  {
    id: "PE-007",
    domain: "Professionalism & Ethics",
    difficulty: "intermediate",
    stem: "In a school district focused on diabetes prevention, a participant asks a health educator to diagnose symptoms during a diabetes prevention workshop. What should the educator do?",
    choices: [
      { id: "A", text: "Provide general education and refer to an appropriate healthcare provider" },
      { id: "B", text: "Diagnose the condition" },
      { id: "C", text: "Recommend prescription medication" },
      { id: "D", text: "Ignore the question completely" },
    ],
    correctAnswer: "A",
    explanation:
      "Health educators should stay within scope while helping participants access appropriate care.",
    rationale: {
      correct:
        "Health educators should stay within scope while helping participants access appropriate care.",
      distractors: {
        A: "",
        B: "Diagnosis is outside scope unless properly licensed.",
        C: "Prescription recommendations require clinical authority.",
        D: "Ignoring the concern misses appropriate referral.",
      },
    },
    tags: ["scope of practice", "referral", "diabetes prevention", "school district", "employees"],
  },

  {
    id: "PE-008",
    domain: "Professionalism & Ethics",
    difficulty: "advanced",
    stem: "In a county health department focused on nutrition education, a funder pressures a health educator to omit unfavorable nutrition education evaluation findings from a report. Which response is MOST ethical?",
    choices: [
      { id: "A", text: "Report findings accurately and explain limitations and implications" },
      { id: "B", text: "Remove unfavorable findings to protect the grant" },
      { id: "C", text: "Change the data so results appear stronger" },
      { id: "D", text: "Destroy the evaluation records" },
    ],
    correctAnswer: "A",
    explanation:
      "Ethical reporting requires honesty, accuracy, and transparency.",
    rationale: {
      correct:
        "Ethical reporting requires honesty, accuracy, and transparency.",
      distractors: {
        A: "",
        B: "Selective reporting misleads stakeholders.",
        C: "Changing data is falsification.",
        D: "Destroying records undermines accountability.",
      },
    },
    tags: ["integrity", "evaluation reporting", "nutrition education", "county health department", "clinic patients"],
  },

  {
    id: "PE-009",
    domain: "Professionalism & Ethics",
    difficulty: "advanced",
    stem: "In a community coalition focused on mental health referral, a registration process for mental health referral excludes people who do not have internet access. What is the BEST response?",
    choices: [
      { id: "A", text: "Offer accessible registration options such as phone, paper, or in-person enrollment" },
      { id: "B", text: "Continue online-only registration because it is easier for staff" },
      { id: "C", text: "Assume people without internet are not interested" },
      { id: "D", text: "Remove registration information from all materials" },
    ],
    correctAnswer: "A",
    explanation:
      "Accessible procedures reduce inequitable barriers to participation.",
    rationale: {
      correct:
        "Accessible procedures reduce inequitable barriers to participation.",
      distractors: {
        A: "",
        B: "Staff convenience does not justify exclusion.",
        C: "Lack of internet does not mean lack of interest.",
        D: "Removing information worsens access.",
      },
    },
    tags: ["equity", "accessibility", "mental health referral", "community coalition", "high school students"],
  },

  {
    id: "PE-010",
    domain: "Professionalism & Ethics",
    difficulty: "intermediate",
    stem: "In a university wellness center focused on vaping prevention, which action BEST demonstrates cultural humility in a vaping prevention program?",
    choices: [
      { id: "A", text: "Engage in self-reflection and learn from community members throughout planning" },
      { id: "B", text: "Assume all members of a cultural group share the same beliefs" },
      { id: "C", text: "Use stereotypes to tailor messages quickly" },
      { id: "D", text: "Avoid asking the community for input" },
    ],
    correctAnswer: "A",
    explanation:
      "Cultural humility involves ongoing learning, self-reflection, and respect for community expertise.",
    rationale: {
      correct:
        "Cultural humility involves ongoing learning, self-reflection, and respect for community expertise.",
      distractors: {
        A: "",
        B: "This is stereotyping.",
        C: "Stereotypes can cause harm.",
        D: "Avoiding input undermines relevance.",
      },
    },
    tags: ["cultural humility", "community engagement", "vaping prevention", "university wellness center", "older adults"],
  },

  {
    id: "PE-011",
    domain: "Professionalism & Ethics",
    difficulty: "advanced",
    stem: "In a worksite wellness program focused on opioid overdose prevention, a health educator is asked to send identifiable participant survey data to a partner agency not named in the consent form. What is the BEST response?",
    choices: [
      { id: "A", text: "Decline to share identifiable data unless proper authorization and privacy protections are in place" },
      { id: "B", text: "Share the data because the agency supports the program" },
      { id: "C", text: "Remove only first names and send the rest" },
      { id: "D", text: "Post the file in a shared public folder" },
    ],
    correctAnswer: "A",
    explanation:
      "Identifiable data should be shared only according to consent, authorization, and privacy requirements.",
    rationale: {
      correct:
        "Identifiable data should be shared only according to consent, authorization, and privacy requirements.",
      distractors: {
        A: "",
        B: "Good intentions do not override privacy obligations.",
        C: "Other details may still identify participants.",
        D: "A public folder would breach confidentiality.",
      },
    },
    tags: ["confidentiality", "data privacy", "opioid overdose prevention", "worksite wellness program", "rural residents"],
  },

  {
    id: "PE-012",
    domain: "Professionalism & Ethics",
    difficulty: "intermediate",
    stem: "In a FQHC focused on physical activity, a participant asks a health educator to diagnose symptoms during a physical activity workshop. What should the educator do?",
    choices: [
      { id: "A", text: "Provide general education and refer to an appropriate healthcare provider" },
      { id: "B", text: "Diagnose the condition" },
      { id: "C", text: "Recommend prescription medication" },
      { id: "D", text: "Ignore the question completely" },
    ],
    correctAnswer: "A",
    explanation:
      "Health educators should stay within scope while helping participants access appropriate care.",
    rationale: {
      correct:
        "Health educators should stay within scope while helping participants access appropriate care.",
      distractors: {
        A: "",
        B: "Diagnosis is outside scope unless properly licensed.",
        C: "Prescription recommendations require clinical authority.",
        D: "Ignoring the concern misses appropriate referral.",
      },
    },
    tags: ["scope of practice", "referral", "physical activity", "FQHC", "employees"],
  },

  {
    id: "PE-013",
    domain: "Professionalism & Ethics",
    difficulty: "advanced",
    stem: "In a senior center focused on HPV vaccination, a funder pressures a health educator to omit unfavorable HPV vaccination evaluation findings from a report. Which response is MOST ethical?",
    choices: [
      { id: "A", text: "Report findings accurately and explain limitations and implications" },
      { id: "B", text: "Remove unfavorable findings to protect the grant" },
      { id: "C", text: "Change the data so results appear stronger" },
      { id: "D", text: "Destroy the evaluation records" },
    ],
    correctAnswer: "A",
    explanation:
      "Ethical reporting requires honesty, accuracy, and transparency.",
    rationale: {
      correct:
        "Ethical reporting requires honesty, accuracy, and transparency.",
      distractors: {
        A: "",
        B: "Selective reporting misleads stakeholders.",
        C: "Changing data is falsification.",
        D: "Destroying records undermines accountability.",
      },
    },
    tags: ["integrity", "evaluation reporting", "HPV vaccination", "senior center", "clinic patients"],
  },

  {
    id: "PE-014",
    domain: "Professionalism & Ethics",
    difficulty: "advanced",
    stem: "In a state health agency focused on asthma management, a registration process for asthma management excludes people who do not have internet access. What is the BEST response?",
    choices: [
      { id: "A", text: "Offer accessible registration options such as phone, paper, or in-person enrollment" },
      { id: "B", text: "Continue online-only registration because it is easier for staff" },
      { id: "C", text: "Assume people without internet are not interested" },
      { id: "D", text: "Remove registration information from all materials" },
    ],
    correctAnswer: "A",
    explanation:
      "Accessible procedures reduce inequitable barriers to participation.",
    rationale: {
      correct:
        "Accessible procedures reduce inequitable barriers to participation.",
      distractors: {
        A: "",
        B: "Staff convenience does not justify exclusion.",
        C: "Lack of internet does not mean lack of interest.",
        D: "Removing information worsens access.",
      },
    },
    tags: ["equity", "accessibility", "asthma management", "state health agency", "high school students"],
  },

  {
    id: "PE-015",
    domain: "Professionalism & Ethics",
    difficulty: "intermediate",
    stem: "In a nonprofit agency focused on STI screening, which action BEST demonstrates cultural humility in a STI screening program?",
    choices: [
      { id: "A", text: "Engage in self-reflection and learn from community members throughout planning" },
      { id: "B", text: "Assume all members of a cultural group share the same beliefs" },
      { id: "C", text: "Use stereotypes to tailor messages quickly" },
      { id: "D", text: "Avoid asking the community for input" },
    ],
    correctAnswer: "A",
    explanation:
      "Cultural humility involves ongoing learning, self-reflection, and respect for community expertise.",
    rationale: {
      correct:
        "Cultural humility involves ongoing learning, self-reflection, and respect for community expertise.",
      distractors: {
        A: "",
        B: "This is stereotyping.",
        C: "Stereotypes can cause harm.",
        D: "Avoiding input undermines relevance.",
      },
    },
    tags: ["cultural humility", "community engagement", "STI screening", "nonprofit agency", "older adults"],
  },

  {
    id: "PE-016",
    domain: "Professionalism & Ethics",
    difficulty: "advanced",
    stem: "In a rural health partnership focused on concussion reporting, a health educator is asked to send identifiable participant survey data to a partner agency not named in the consent form. What is the BEST response?",
    choices: [
      { id: "A", text: "Decline to share identifiable data unless proper authorization and privacy protections are in place" },
      { id: "B", text: "Share the data because the agency supports the program" },
      { id: "C", text: "Remove only first names and send the rest" },
      { id: "D", text: "Post the file in a shared public folder" },
    ],
    correctAnswer: "A",
    explanation:
      "Identifiable data should be shared only according to consent, authorization, and privacy requirements.",
    rationale: {
      correct:
        "Identifiable data should be shared only according to consent, authorization, and privacy requirements.",
      distractors: {
        A: "",
        B: "Good intentions do not override privacy obligations.",
        C: "Other details may still identify participants.",
        D: "A public folder would breach confidentiality.",
      },
    },
    tags: ["confidentiality", "data privacy", "concussion reporting", "rural health partnership", "rural residents"],
  },

  {
    id: "PE-017",
    domain: "Professionalism & Ethics",
    difficulty: "intermediate",
    stem: "In a school district focused on diabetes prevention, a participant asks a health educator to diagnose symptoms during a diabetes prevention workshop. What should the educator do?",
    choices: [
      { id: "A", text: "Provide general education and refer to an appropriate healthcare provider" },
      { id: "B", text: "Diagnose the condition" },
      { id: "C", text: "Recommend prescription medication" },
      { id: "D", text: "Ignore the question completely" },
    ],
    correctAnswer: "A",
    explanation:
      "Health educators should stay within scope while helping participants access appropriate care.",
    rationale: {
      correct:
        "Health educators should stay within scope while helping participants access appropriate care.",
      distractors: {
        A: "",
        B: "Diagnosis is outside scope unless properly licensed.",
        C: "Prescription recommendations require clinical authority.",
        D: "Ignoring the concern misses appropriate referral.",
      },
    },
    tags: ["scope of practice", "referral", "diabetes prevention", "school district", "employees"],
  },

  {
    id: "PE-018",
    domain: "Professionalism & Ethics",
    difficulty: "advanced",
    stem: "In a county health department focused on nutrition education, a funder pressures a health educator to omit unfavorable nutrition education evaluation findings from a report. Which response is MOST ethical?",
    choices: [
      { id: "A", text: "Report findings accurately and explain limitations and implications" },
      { id: "B", text: "Remove unfavorable findings to protect the grant" },
      { id: "C", text: "Change the data so results appear stronger" },
      { id: "D", text: "Destroy the evaluation records" },
    ],
    correctAnswer: "A",
    explanation:
      "Ethical reporting requires honesty, accuracy, and transparency.",
    rationale: {
      correct:
        "Ethical reporting requires honesty, accuracy, and transparency.",
      distractors: {
        A: "",
        B: "Selective reporting misleads stakeholders.",
        C: "Changing data is falsification.",
        D: "Destroying records undermines accountability.",
      },
    },
    tags: ["integrity", "evaluation reporting", "nutrition education", "county health department", "clinic patients"],
  },

  {
    id: "PE-019",
    domain: "Professionalism & Ethics",
    difficulty: "advanced",
    stem: "In a community coalition focused on mental health referral, a registration process for mental health referral excludes people who do not have internet access. What is the BEST response?",
    choices: [
      { id: "A", text: "Offer accessible registration options such as phone, paper, or in-person enrollment" },
      { id: "B", text: "Continue online-only registration because it is easier for staff" },
      { id: "C", text: "Assume people without internet are not interested" },
      { id: "D", text: "Remove registration information from all materials" },
    ],
    correctAnswer: "A",
    explanation:
      "Accessible procedures reduce inequitable barriers to participation.",
    rationale: {
      correct:
        "Accessible procedures reduce inequitable barriers to participation.",
      distractors: {
        A: "",
        B: "Staff convenience does not justify exclusion.",
        C: "Lack of internet does not mean lack of interest.",
        D: "Removing information worsens access.",
      },
    },
    tags: ["equity", "accessibility", "mental health referral", "community coalition", "high school students"],
  },

  {
    id: "PE-020",
    domain: "Professionalism & Ethics",
    difficulty: "intermediate",
    stem: "In a university wellness center focused on vaping prevention, which action BEST demonstrates cultural humility in a vaping prevention program?",
    choices: [
      { id: "A", text: "Engage in self-reflection and learn from community members throughout planning" },
      { id: "B", text: "Assume all members of a cultural group share the same beliefs" },
      { id: "C", text: "Use stereotypes to tailor messages quickly" },
      { id: "D", text: "Avoid asking the community for input" },
    ],
    correctAnswer: "A",
    explanation:
      "Cultural humility involves ongoing learning, self-reflection, and respect for community expertise.",
    rationale: {
      correct:
        "Cultural humility involves ongoing learning, self-reflection, and respect for community expertise.",
      distractors: {
        A: "",
        B: "This is stereotyping.",
        C: "Stereotypes can cause harm.",
        D: "Avoiding input undermines relevance.",
      },
    },
    tags: ["cultural humility", "community engagement", "vaping prevention", "university wellness center", "older adults"],
  },

  {
    id: "PE-021",
    domain: "Professionalism & Ethics",
    difficulty: "advanced",
    stem: "In a worksite wellness program focused on opioid overdose prevention, a health educator is asked to send identifiable participant survey data to a partner agency not named in the consent form. What is the BEST response?",
    choices: [
      { id: "A", text: "Decline to share identifiable data unless proper authorization and privacy protections are in place" },
      { id: "B", text: "Share the data because the agency supports the program" },
      { id: "C", text: "Remove only first names and send the rest" },
      { id: "D", text: "Post the file in a shared public folder" },
    ],
    correctAnswer: "A",
    explanation:
      "Identifiable data should be shared only according to consent, authorization, and privacy requirements.",
    rationale: {
      correct:
        "Identifiable data should be shared only according to consent, authorization, and privacy requirements.",
      distractors: {
        A: "",
        B: "Good intentions do not override privacy obligations.",
        C: "Other details may still identify participants.",
        D: "A public folder would breach confidentiality.",
      },
    },
    tags: ["confidentiality", "data privacy", "opioid overdose prevention", "worksite wellness program", "rural residents"],
  },

  {
    id: "PE-022",
    domain: "Professionalism & Ethics",
    difficulty: "intermediate",
    stem: "In a FQHC focused on physical activity, a participant asks a health educator to diagnose symptoms during a physical activity workshop. What should the educator do?",
    choices: [
      { id: "A", text: "Provide general education and refer to an appropriate healthcare provider" },
      { id: "B", text: "Diagnose the condition" },
      { id: "C", text: "Recommend prescription medication" },
      { id: "D", text: "Ignore the question completely" },
    ],
    correctAnswer: "A",
    explanation:
      "Health educators should stay within scope while helping participants access appropriate care.",
    rationale: {
      correct:
        "Health educators should stay within scope while helping participants access appropriate care.",
      distractors: {
        A: "",
        B: "Diagnosis is outside scope unless properly licensed.",
        C: "Prescription recommendations require clinical authority.",
        D: "Ignoring the concern misses appropriate referral.",
      },
    },
    tags: ["scope of practice", "referral", "physical activity", "FQHC", "employees"],
  },

  {
    id: "PE-023",
    domain: "Professionalism & Ethics",
    difficulty: "advanced",
    stem: "In a senior center focused on HPV vaccination, a funder pressures a health educator to omit unfavorable HPV vaccination evaluation findings from a report. Which response is MOST ethical?",
    choices: [
      { id: "A", text: "Report findings accurately and explain limitations and implications" },
      { id: "B", text: "Remove unfavorable findings to protect the grant" },
      { id: "C", text: "Change the data so results appear stronger" },
      { id: "D", text: "Destroy the evaluation records" },
    ],
    correctAnswer: "A",
    explanation:
      "Ethical reporting requires honesty, accuracy, and transparency.",
    rationale: {
      correct:
        "Ethical reporting requires honesty, accuracy, and transparency.",
      distractors: {
        A: "",
        B: "Selective reporting misleads stakeholders.",
        C: "Changing data is falsification.",
        D: "Destroying records undermines accountability.",
      },
    },
    tags: ["integrity", "evaluation reporting", "HPV vaccination", "senior center", "clinic patients"],
  },

  {
    id: "PE-024",
    domain: "Professionalism & Ethics",
    difficulty: "advanced",
    stem: "In a state health agency focused on asthma management, a registration process for asthma management excludes people who do not have internet access. What is the BEST response?",
    choices: [
      { id: "A", text: "Offer accessible registration options such as phone, paper, or in-person enrollment" },
      { id: "B", text: "Continue online-only registration because it is easier for staff" },
      { id: "C", text: "Assume people without internet are not interested" },
      { id: "D", text: "Remove registration information from all materials" },
    ],
    correctAnswer: "A",
    explanation:
      "Accessible procedures reduce inequitable barriers to participation.",
    rationale: {
      correct:
        "Accessible procedures reduce inequitable barriers to participation.",
      distractors: {
        A: "",
        B: "Staff convenience does not justify exclusion.",
        C: "Lack of internet does not mean lack of interest.",
        D: "Removing information worsens access.",
      },
    },
    tags: ["equity", "accessibility", "asthma management", "state health agency", "high school students"],
  },

  {
    id: "PE-025",
    domain: "Professionalism & Ethics",
    difficulty: "intermediate",
    stem: "In a nonprofit agency focused on STI screening, which action BEST demonstrates cultural humility in a STI screening program?",
    choices: [
      { id: "A", text: "Engage in self-reflection and learn from community members throughout planning" },
      { id: "B", text: "Assume all members of a cultural group share the same beliefs" },
      { id: "C", text: "Use stereotypes to tailor messages quickly" },
      { id: "D", text: "Avoid asking the community for input" },
    ],
    correctAnswer: "A",
    explanation:
      "Cultural humility involves ongoing learning, self-reflection, and respect for community expertise.",
    rationale: {
      correct:
        "Cultural humility involves ongoing learning, self-reflection, and respect for community expertise.",
      distractors: {
        A: "",
        B: "This is stereotyping.",
        C: "Stereotypes can cause harm.",
        D: "Avoiding input undermines relevance.",
      },
    },
    tags: ["cultural humility", "community engagement", "STI screening", "nonprofit agency", "older adults"],
  },

  {
    id: "PE-026",
    domain: "Professionalism & Ethics",
    difficulty: "advanced",
    stem: "In a rural health partnership focused on concussion reporting, a health educator is asked to send identifiable participant survey data to a partner agency not named in the consent form. What is the BEST response?",
    choices: [
      { id: "A", text: "Decline to share identifiable data unless proper authorization and privacy protections are in place" },
      { id: "B", text: "Share the data because the agency supports the program" },
      { id: "C", text: "Remove only first names and send the rest" },
      { id: "D", text: "Post the file in a shared public folder" },
    ],
    correctAnswer: "A",
    explanation:
      "Identifiable data should be shared only according to consent, authorization, and privacy requirements.",
    rationale: {
      correct:
        "Identifiable data should be shared only according to consent, authorization, and privacy requirements.",
      distractors: {
        A: "",
        B: "Good intentions do not override privacy obligations.",
        C: "Other details may still identify participants.",
        D: "A public folder would breach confidentiality.",
      },
    },
    tags: ["confidentiality", "data privacy", "concussion reporting", "rural health partnership", "rural residents"],
  },

  {
    id: "PE-027",
    domain: "Professionalism & Ethics",
    difficulty: "intermediate",
    stem: "In a school district focused on diabetes prevention, a participant asks a health educator to diagnose symptoms during a diabetes prevention workshop. What should the educator do?",
    choices: [
      { id: "A", text: "Provide general education and refer to an appropriate healthcare provider" },
      { id: "B", text: "Diagnose the condition" },
      { id: "C", text: "Recommend prescription medication" },
      { id: "D", text: "Ignore the question completely" },
    ],
    correctAnswer: "A",
    explanation:
      "Health educators should stay within scope while helping participants access appropriate care.",
    rationale: {
      correct:
        "Health educators should stay within scope while helping participants access appropriate care.",
      distractors: {
        A: "",
        B: "Diagnosis is outside scope unless properly licensed.",
        C: "Prescription recommendations require clinical authority.",
        D: "Ignoring the concern misses appropriate referral.",
      },
    },
    tags: ["scope of practice", "referral", "diabetes prevention", "school district", "employees"],
  },

  {
    id: "PE-028",
    domain: "Professionalism & Ethics",
    difficulty: "advanced",
    stem: "In a county health department focused on nutrition education, a funder pressures a health educator to omit unfavorable nutrition education evaluation findings from a report. Which response is MOST ethical?",
    choices: [
      { id: "A", text: "Report findings accurately and explain limitations and implications" },
      { id: "B", text: "Remove unfavorable findings to protect the grant" },
      { id: "C", text: "Change the data so results appear stronger" },
      { id: "D", text: "Destroy the evaluation records" },
    ],
    correctAnswer: "A",
    explanation:
      "Ethical reporting requires honesty, accuracy, and transparency.",
    rationale: {
      correct:
        "Ethical reporting requires honesty, accuracy, and transparency.",
      distractors: {
        A: "",
        B: "Selective reporting misleads stakeholders.",
        C: "Changing data is falsification.",
        D: "Destroying records undermines accountability.",
      },
    },
    tags: ["integrity", "evaluation reporting", "nutrition education", "county health department", "clinic patients"],
  },

  {
    id: "PE-029",
    domain: "Professionalism & Ethics",
    difficulty: "advanced",
    stem: "In a community coalition focused on mental health referral, a registration process for mental health referral excludes people who do not have internet access. What is the BEST response?",
    choices: [
      { id: "A", text: "Offer accessible registration options such as phone, paper, or in-person enrollment" },
      { id: "B", text: "Continue online-only registration because it is easier for staff" },
      { id: "C", text: "Assume people without internet are not interested" },
      { id: "D", text: "Remove registration information from all materials" },
    ],
    correctAnswer: "A",
    explanation:
      "Accessible procedures reduce inequitable barriers to participation.",
    rationale: {
      correct:
        "Accessible procedures reduce inequitable barriers to participation.",
      distractors: {
        A: "",
        B: "Staff convenience does not justify exclusion.",
        C: "Lack of internet does not mean lack of interest.",
        D: "Removing information worsens access.",
      },
    },
    tags: ["equity", "accessibility", "mental health referral", "community coalition", "high school students"],
  },

  {
    id: "PE-030",
    domain: "Professionalism & Ethics",
    difficulty: "intermediate",
    stem: "In a university wellness center focused on vaping prevention, which action BEST demonstrates cultural humility in a vaping prevention program?",
    choices: [
      { id: "A", text: "Engage in self-reflection and learn from community members throughout planning" },
      { id: "B", text: "Assume all members of a cultural group share the same beliefs" },
      { id: "C", text: "Use stereotypes to tailor messages quickly" },
      { id: "D", text: "Avoid asking the community for input" },
    ],
    correctAnswer: "A",
    explanation:
      "Cultural humility involves ongoing learning, self-reflection, and respect for community expertise.",
    rationale: {
      correct:
        "Cultural humility involves ongoing learning, self-reflection, and respect for community expertise.",
      distractors: {
        A: "",
        B: "This is stereotyping.",
        C: "Stereotypes can cause harm.",
        D: "Avoiding input undermines relevance.",
      },
    },
    tags: ["cultural humility", "community engagement", "vaping prevention", "university wellness center", "older adults"],
  },

  {
    id: "PE-031",
    domain: "Professionalism & Ethics",
    difficulty: "advanced",
    stem: "In a worksite wellness program focused on opioid overdose prevention, a health educator is asked to send identifiable participant survey data to a partner agency not named in the consent form. What is the BEST response?",
    choices: [
      { id: "A", text: "Decline to share identifiable data unless proper authorization and privacy protections are in place" },
      { id: "B", text: "Share the data because the agency supports the program" },
      { id: "C", text: "Remove only first names and send the rest" },
      { id: "D", text: "Post the file in a shared public folder" },
    ],
    correctAnswer: "A",
    explanation:
      "Identifiable data should be shared only according to consent, authorization, and privacy requirements.",
    rationale: {
      correct:
        "Identifiable data should be shared only according to consent, authorization, and privacy requirements.",
      distractors: {
        A: "",
        B: "Good intentions do not override privacy obligations.",
        C: "Other details may still identify participants.",
        D: "A public folder would breach confidentiality.",
      },
    },
    tags: ["confidentiality", "data privacy", "opioid overdose prevention", "worksite wellness program", "rural residents"],
  },

  {
    id: "PE-032",
    domain: "Professionalism & Ethics",
    difficulty: "intermediate",
    stem: "In a FQHC focused on physical activity, a participant asks a health educator to diagnose symptoms during a physical activity workshop. What should the educator do?",
    choices: [
      { id: "A", text: "Provide general education and refer to an appropriate healthcare provider" },
      { id: "B", text: "Diagnose the condition" },
      { id: "C", text: "Recommend prescription medication" },
      { id: "D", text: "Ignore the question completely" },
    ],
    correctAnswer: "A",
    explanation:
      "Health educators should stay within scope while helping participants access appropriate care.",
    rationale: {
      correct:
        "Health educators should stay within scope while helping participants access appropriate care.",
      distractors: {
        A: "",
        B: "Diagnosis is outside scope unless properly licensed.",
        C: "Prescription recommendations require clinical authority.",
        D: "Ignoring the concern misses appropriate referral.",
      },
    },
    tags: ["scope of practice", "referral", "physical activity", "FQHC", "employees"],
  },

  {
    id: "PE-033",
    domain: "Professionalism & Ethics",
    difficulty: "advanced",
    stem: "In a senior center focused on HPV vaccination, a funder pressures a health educator to omit unfavorable HPV vaccination evaluation findings from a report. Which response is MOST ethical?",
    choices: [
      { id: "A", text: "Report findings accurately and explain limitations and implications" },
      { id: "B", text: "Remove unfavorable findings to protect the grant" },
      { id: "C", text: "Change the data so results appear stronger" },
      { id: "D", text: "Destroy the evaluation records" },
    ],
    correctAnswer: "A",
    explanation:
      "Ethical reporting requires honesty, accuracy, and transparency.",
    rationale: {
      correct:
        "Ethical reporting requires honesty, accuracy, and transparency.",
      distractors: {
        A: "",
        B: "Selective reporting misleads stakeholders.",
        C: "Changing data is falsification.",
        D: "Destroying records undermines accountability.",
      },
    },
    tags: ["integrity", "evaluation reporting", "HPV vaccination", "senior center", "clinic patients"],
  },

  {
    id: "PE-034",
    domain: "Professionalism & Ethics",
    difficulty: "advanced",
    stem: "In a state health agency focused on asthma management, a registration process for asthma management excludes people who do not have internet access. What is the BEST response?",
    choices: [
      { id: "A", text: "Offer accessible registration options such as phone, paper, or in-person enrollment" },
      { id: "B", text: "Continue online-only registration because it is easier for staff" },
      { id: "C", text: "Assume people without internet are not interested" },
      { id: "D", text: "Remove registration information from all materials" },
    ],
    correctAnswer: "A",
    explanation:
      "Accessible procedures reduce inequitable barriers to participation.",
    rationale: {
      correct:
        "Accessible procedures reduce inequitable barriers to participation.",
      distractors: {
        A: "",
        B: "Staff convenience does not justify exclusion.",
        C: "Lack of internet does not mean lack of interest.",
        D: "Removing information worsens access.",
      },
    },
    tags: ["equity", "accessibility", "asthma management", "state health agency", "high school students"],
  },

  {
    id: "PE-035",
    domain: "Professionalism & Ethics",
    difficulty: "intermediate",
    stem: "In a nonprofit agency focused on STI screening, which action BEST demonstrates cultural humility in a STI screening program?",
    choices: [
      { id: "A", text: "Engage in self-reflection and learn from community members throughout planning" },
      { id: "B", text: "Assume all members of a cultural group share the same beliefs" },
      { id: "C", text: "Use stereotypes to tailor messages quickly" },
      { id: "D", text: "Avoid asking the community for input" },
    ],
    correctAnswer: "A",
    explanation:
      "Cultural humility involves ongoing learning, self-reflection, and respect for community expertise.",
    rationale: {
      correct:
        "Cultural humility involves ongoing learning, self-reflection, and respect for community expertise.",
      distractors: {
        A: "",
        B: "This is stereotyping.",
        C: "Stereotypes can cause harm.",
        D: "Avoiding input undermines relevance.",
      },
    },
    tags: ["cultural humility", "community engagement", "STI screening", "nonprofit agency", "older adults"],
  },

  {
    id: "PE-036",
    domain: "Professionalism & Ethics",
    difficulty: "advanced",
    stem: "In a rural health partnership focused on concussion reporting, a health educator is asked to send identifiable participant survey data to a partner agency not named in the consent form. What is the BEST response?",
    choices: [
      { id: "A", text: "Decline to share identifiable data unless proper authorization and privacy protections are in place" },
      { id: "B", text: "Share the data because the agency supports the program" },
      { id: "C", text: "Remove only first names and send the rest" },
      { id: "D", text: "Post the file in a shared public folder" },
    ],
    correctAnswer: "A",
    explanation:
      "Identifiable data should be shared only according to consent, authorization, and privacy requirements.",
    rationale: {
      correct:
        "Identifiable data should be shared only according to consent, authorization, and privacy requirements.",
      distractors: {
        A: "",
        B: "Good intentions do not override privacy obligations.",
        C: "Other details may still identify participants.",
        D: "A public folder would breach confidentiality.",
      },
    },
    tags: ["confidentiality", "data privacy", "concussion reporting", "rural health partnership", "rural residents"],
  },

  {
    id: "PE-037",
    domain: "Professionalism & Ethics",
    difficulty: "intermediate",
    stem: "In a school district focused on diabetes prevention, a participant asks a health educator to diagnose symptoms during a diabetes prevention workshop. What should the educator do?",
    choices: [
      { id: "A", text: "Provide general education and refer to an appropriate healthcare provider" },
      { id: "B", text: "Diagnose the condition" },
      { id: "C", text: "Recommend prescription medication" },
      { id: "D", text: "Ignore the question completely" },
    ],
    correctAnswer: "A",
    explanation:
      "Health educators should stay within scope while helping participants access appropriate care.",
    rationale: {
      correct:
        "Health educators should stay within scope while helping participants access appropriate care.",
      distractors: {
        A: "",
        B: "Diagnosis is outside scope unless properly licensed.",
        C: "Prescription recommendations require clinical authority.",
        D: "Ignoring the concern misses appropriate referral.",
      },
    },
    tags: ["scope of practice", "referral", "diabetes prevention", "school district", "employees"],
  },

  {
    id: "PE-038",
    domain: "Professionalism & Ethics",
    difficulty: "advanced",
    stem: "In a county health department focused on nutrition education, a funder pressures a health educator to omit unfavorable nutrition education evaluation findings from a report. Which response is MOST ethical?",
    choices: [
      { id: "A", text: "Report findings accurately and explain limitations and implications" },
      { id: "B", text: "Remove unfavorable findings to protect the grant" },
      { id: "C", text: "Change the data so results appear stronger" },
      { id: "D", text: "Destroy the evaluation records" },
    ],
    correctAnswer: "A",
    explanation:
      "Ethical reporting requires honesty, accuracy, and transparency.",
    rationale: {
      correct:
        "Ethical reporting requires honesty, accuracy, and transparency.",
      distractors: {
        A: "",
        B: "Selective reporting misleads stakeholders.",
        C: "Changing data is falsification.",
        D: "Destroying records undermines accountability.",
      },
    },
    tags: ["integrity", "evaluation reporting", "nutrition education", "county health department", "clinic patients"],
  },

  {
    id: "PE-039",
    domain: "Professionalism & Ethics",
    difficulty: "advanced",
    stem: "In a community coalition focused on mental health referral, a registration process for mental health referral excludes people who do not have internet access. What is the BEST response?",
    choices: [
      { id: "A", text: "Offer accessible registration options such as phone, paper, or in-person enrollment" },
      { id: "B", text: "Continue online-only registration because it is easier for staff" },
      { id: "C", text: "Assume people without internet are not interested" },
      { id: "D", text: "Remove registration information from all materials" },
    ],
    correctAnswer: "A",
    explanation:
      "Accessible procedures reduce inequitable barriers to participation.",
    rationale: {
      correct:
        "Accessible procedures reduce inequitable barriers to participation.",
      distractors: {
        A: "",
        B: "Staff convenience does not justify exclusion.",
        C: "Lack of internet does not mean lack of interest.",
        D: "Removing information worsens access.",
      },
    },
    tags: ["equity", "accessibility", "mental health referral", "community coalition", "high school students"],
  },

  {
    id: "PE-040",
    domain: "Professionalism & Ethics",
    difficulty: "intermediate",
    stem: "In a university wellness center focused on vaping prevention, which action BEST demonstrates cultural humility in a vaping prevention program?",
    choices: [
      { id: "A", text: "Engage in self-reflection and learn from community members throughout planning" },
      { id: "B", text: "Assume all members of a cultural group share the same beliefs" },
      { id: "C", text: "Use stereotypes to tailor messages quickly" },
      { id: "D", text: "Avoid asking the community for input" },
    ],
    correctAnswer: "A",
    explanation:
      "Cultural humility involves ongoing learning, self-reflection, and respect for community expertise.",
    rationale: {
      correct:
        "Cultural humility involves ongoing learning, self-reflection, and respect for community expertise.",
      distractors: {
        A: "",
        B: "This is stereotyping.",
        C: "Stereotypes can cause harm.",
        D: "Avoiding input undermines relevance.",
      },
    },
    tags: ["cultural humility", "community engagement", "vaping prevention", "university wellness center", "older adults"],
  },

  {
    id: "PE-041",
    domain: "Professionalism & Ethics",
    difficulty: "advanced",
    stem: "In a worksite wellness program focused on opioid overdose prevention, a health educator is asked to send identifiable participant survey data to a partner agency not named in the consent form. What is the BEST response?",
    choices: [
      { id: "A", text: "Decline to share identifiable data unless proper authorization and privacy protections are in place" },
      { id: "B", text: "Share the data because the agency supports the program" },
      { id: "C", text: "Remove only first names and send the rest" },
      { id: "D", text: "Post the file in a shared public folder" },
    ],
    correctAnswer: "A",
    explanation:
      "Identifiable data should be shared only according to consent, authorization, and privacy requirements.",
    rationale: {
      correct:
        "Identifiable data should be shared only according to consent, authorization, and privacy requirements.",
      distractors: {
        A: "",
        B: "Good intentions do not override privacy obligations.",
        C: "Other details may still identify participants.",
        D: "A public folder would breach confidentiality.",
      },
    },
    tags: ["confidentiality", "data privacy", "opioid overdose prevention", "worksite wellness program", "rural residents"],
  },

  {
    id: "PE-042",
    domain: "Professionalism & Ethics",
    difficulty: "intermediate",
    stem: "In a FQHC focused on physical activity, a participant asks a health educator to diagnose symptoms during a physical activity workshop. What should the educator do?",
    choices: [
      { id: "A", text: "Provide general education and refer to an appropriate healthcare provider" },
      { id: "B", text: "Diagnose the condition" },
      { id: "C", text: "Recommend prescription medication" },
      { id: "D", text: "Ignore the question completely" },
    ],
    correctAnswer: "A",
    explanation:
      "Health educators should stay within scope while helping participants access appropriate care.",
    rationale: {
      correct:
        "Health educators should stay within scope while helping participants access appropriate care.",
      distractors: {
        A: "",
        B: "Diagnosis is outside scope unless properly licensed.",
        C: "Prescription recommendations require clinical authority.",
        D: "Ignoring the concern misses appropriate referral.",
      },
    },
    tags: ["scope of practice", "referral", "physical activity", "FQHC", "employees"],
  },
];

export const getQuestionsByDomain = (domain: string): Question[] =>
  questions.filter((q) => q.domain === domain);

export const getQuestionsByDifficulty = (difficulty: string): Question[] =>
  questions.filter((q) => q.difficulty === difficulty);

export const shuffleQuestions = (qs: Question[]): Question[] =>
  [...qs].sort(() => Math.random() - 0.5);

export const TOTAL_QUESTIONS = questions.length;
