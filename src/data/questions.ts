// src/data/questions.ts
// Original ETS-style Praxis 5551 questions — Health Education
// These questions are original works modeled after ETS format and content standards.

import { Question } from "@/types/quiz";

export const questions: Question[] = [
  // ─── DOMAIN 1: Health Behavior Theory ───────────────────────────────────────
  {
    id: "HBT-001",
    domain: "Health Behavior Theory",
    difficulty: "intermediate",
    stem: "A health educator is designing a smoking cessation program for adults. According to the Transtheoretical Model, a participant who says, 'I know I should quit, but I'm not planning to do anything about it for a while,' is most likely in which stage of change?",
    choices: [
      { id: "A", text: "Precontemplation" },
      { id: "B", text: "Contemplation" },
      { id: "C", text: "Preparation" },
      { id: "D", text: "Action" },
    ],
    correctAnswer: "B",
    explanation:
      "Contemplation is the stage in which individuals are aware of a problem and are seriously thinking about changing, but have not yet made a commitment to take action within the next 30 days. The statement reflects awareness and acknowledgment of a need to quit but no immediate intent to act.",
    rationale: {
      correct:
        "The individual recognizes the problem and is thinking about change but places it in the future — the hallmark of Contemplation.",
      distractors: {
        A: "Precontemplation describes someone who has no intention of changing behavior in the foreseeable future and may not recognize the problem.",
        B: "",
        C: "Preparation describes someone actively planning to take action within the next 30 days.",
        D: "Action describes someone who has already made observable behavior changes within the past six months.",
      },
    },
    tags: ["Transtheoretical Model", "stages of change", "smoking cessation"],
  },
  {
    id: "HBT-002",
    domain: "Health Behavior Theory",
    difficulty: "intermediate",
    stem: "A health educator wants to increase the likelihood that middle school students will practice proper handwashing. Which component of the Health Belief Model would be MOST directly addressed by showing students graphic images of bacteria found on unwashed hands?",
    choices: [
      { id: "A", text: "Perceived susceptibility" },
      { id: "B", text: "Perceived severity" },
      { id: "C", text: "Perceived barriers" },
      { id: "D", text: "Cues to action" },
    ],
    correctAnswer: "B",
    explanation:
      "Perceived severity refers to a person's belief about the seriousness of the consequences of contracting an illness or leaving it untreated. Graphic images of bacteria are intended to heighten the perceived seriousness (severity) of illness-causing pathogens found on hands.",
    rationale: {
      correct:
        "Showing the dangerous bacteria visually emphasizes how serious the consequences of not handwashing can be — that is perceived severity.",
      distractors: {
        A: "Perceived susceptibility addresses how likely a person believes they are to contract a condition, not the seriousness of it.",
        B: "",
        C: "Perceived barriers addresses the obstacles or costs of taking the recommended action.",
        D: "Cues to action are triggers (internal or external) that prompt a person to take action, such as a reminder card or a friend's illness.",
      },
    },
    tags: ["Health Belief Model", "perceived severity", "handwashing"],
  },
  {
    id: "HBT-003",
    domain: "Health Behavior Theory",
    difficulty: "advanced",
    stem: "A community health educator notices that teens in a neighborhood are beginning to vape because their close friends vape and because they observe popular social media influencers vaping. This behavior pattern is BEST explained by which theoretical construct?",
    choices: [
      { id: "A", text: "Self-efficacy from Social Cognitive Theory" },
      { id: "B", text: "Observational learning from Social Cognitive Theory" },
      { id: "C", text: "Perceived norms from the Theory of Planned Behavior" },
      { id: "D", text: "Reciprocal determinism from Social Cognitive Theory" },
    ],
    correctAnswer: "B",
    explanation:
      "Observational learning (modeling) describes the process by which individuals learn behaviors by watching others. The teens are imitating behaviors they observe from peers and social media influencers — a direct application of Bandura's modeling concept within Social Cognitive Theory.",
    rationale: {
      correct:
        "Observational learning occurs when a person adopts a behavior after watching others perform it, which is exactly what is described here.",
      distractors: {
        A: "Self-efficacy refers to one's confidence in their ability to perform a behavior — not the act of imitating others.",
        B: "",
        C: "Perceived norms (subjective norms) in TPB relates to a person's perception of social pressure to perform a behavior, but the mechanism described is learning through observation, not normative pressure.",
        D: "Reciprocal determinism describes the dynamic interaction between personal factors, behavior, and environment — not simply the act of imitation.",
      },
    },
    tags: ["Social Cognitive Theory", "observational learning", "modeling", "vaping"],
  },

  // ─── DOMAIN 2: Health Education Planning ────────────────────────────────────
  {
    id: "HEP-001",
    domain: "Health Education Planning",
    difficulty: "foundational",
    stem: "A health educator is planning a nutrition program for a low-income urban community. Before writing any program objectives, what should the educator do FIRST?",
    choices: [
      { id: "A", text: "Develop educational materials" },
      { id: "B", text: "Conduct a needs assessment" },
      { id: "C", text: "Identify potential funding sources" },
      { id: "D", text: "Select an appropriate health behavior theory" },
    ],
    correctAnswer: "B",
    explanation:
      "A needs assessment is the foundational first step in program planning. It identifies the gap between the current health status and the desired health status, and reveals the specific needs, assets, and priorities of the target population — without which objectives, materials, and strategies cannot be meaningfully developed.",
    rationale: {
      correct:
        "Conducting a needs assessment ensures the program is grounded in the actual needs and assets of the community before any planning proceeds.",
      distractors: {
        A: "Developing materials comes much later in the planning process, after needs, goals, objectives, and strategies are established.",
        B: "",
        C: "Identifying funding is important but is not the first step — you must know what the program will address before seeking funding.",
        D: "Selecting a theory follows the needs assessment, once the population and behavior target are clearly identified.",
      },
    },
    tags: ["program planning", "needs assessment", "PRECEDE-PROCEED", "MAPP"],
  },
  {
    id: "HEP-002",
    domain: "Health Education Planning",
    difficulty: "intermediate",
    stem: "Which of the following program objectives is written at the LEARNING outcome level and meets criteria for a well-written behavioral objective?",
    choices: [
      {
        id: "A",
        text: "Participants will understand the importance of physical activity.",
      },
      {
        id: "B",
        text: "The program will improve community health by the end of the year.",
      },
      {
        id: "C",
        text: "By the end of the session, 80% of participants will correctly identify three benefits of regular aerobic exercise.",
      },
      {
        id: "D",
        text: "Participants will appreciate the value of a healthy lifestyle.",
      },
    ],
    correctAnswer: "C",
    explanation:
      "A well-written learning objective contains four components (often referenced as ABCD): Audience (who), Behavior (observable and measurable action), Condition (when/under what circumstances), and Degree (how well/how many). Option C includes all four components and states a measurable, observable behavior.",
    rationale: {
      correct:
        "'By the end of the session' (Condition), '80% of participants' (Audience + Degree), 'correctly identify three benefits of regular aerobic exercise' (Behavior) — all four ABCD components are present.",
      distractors: {
        A: "'Understand' is not directly observable or measurable.",
        B: "This is vague, not audience-specific, and not tied to a measurable behavior.",
        C: "",
        D: "'Appreciate' is an affective term that cannot be directly measured or observed.",
      },
    },
    tags: ["program objectives", "ABCD objectives", "learning outcomes", "behavioral objectives"],
  },

  // ─── DOMAIN 3: Assessment & Evaluation ──────────────────────────────────────
  {
    id: "AE-001",
    domain: "Assessment & Evaluation",
    difficulty: "intermediate",
    stem: "A health educator is evaluating whether a diabetes self-management program actually reduced participants' A1C levels six months after completion. This is an example of which type of evaluation?",
    choices: [
      { id: "A", text: "Process evaluation" },
      { id: "B", text: "Formative evaluation" },
      { id: "C", text: "Summative evaluation" },
      { id: "D", text: "Needs assessment" },
    ],
    correctAnswer: "C",
    explanation:
      "Summative evaluation measures the outcomes and overall effectiveness of a program after it has been implemented. Examining A1C level changes six months post-program directly assesses the program's impact on a health outcome.",
    rationale: {
      correct:
        "Summative evaluation is conducted after the program to determine whether the intended outcomes were achieved.",
      distractors: {
        A: "Process evaluation monitors program delivery and fidelity during implementation — not the final health outcomes.",
        B: "Formative evaluation is conducted before or during early program development to refine and improve the program.",
        C: "",
        D: "Needs assessment is conducted before the program begins to identify the gap between current and desired health status.",
      },
    },
    tags: ["evaluation", "summative evaluation", "program evaluation", "diabetes"],
  },
  {
    id: "AE-002",
    domain: "Assessment & Evaluation",
    difficulty: "advanced",
    stem: "A health educator distributes the same knowledge test to participants before and after a four-week cardiovascular health program. The test is used to measure the same concept each time. This is BEST described as which type of reliability?",
    choices: [
      { id: "A", text: "Inter-rater reliability" },
      { id: "B", text: "Test-retest reliability" },
      { id: "C", text: "Internal consistency" },
      { id: "D", text: "Content validity" },
    ],
    correctAnswer: "B",
    explanation:
      "Test-retest reliability measures the stability of a test over time by administering the same instrument to the same group at two different points in time and comparing the scores. This scenario describes a pre-test/post-test design using the same instrument, which assesses test-retest reliability.",
    rationale: {
      correct:
        "Administering the same test at two points in time to measure consistency describes test-retest reliability.",
      distractors: {
        A: "Inter-rater reliability measures the degree of agreement between two or more raters or observers — not repeated test administration.",
        B: "",
        C: "Internal consistency measures whether items within a single test consistently measure the same construct (e.g., Cronbach's alpha) — not the same test at different times.",
        D: "Content validity assesses whether a test adequately represents the domain it intends to measure — this is a validity concept, not reliability.",
      },
    },
    tags: ["reliability", "test-retest", "evaluation tools", "measurement"],
  },

  // ─── DOMAIN 4: Advocacy & Communication ─────────────────────────────────────
  {
    id: "AC-001",
    domain: "Advocacy & Communication",
    difficulty: "foundational",
    stem: "A health educator is communicating with a community group about the risks of lead exposure in older homes. Which of the following BEST represents health literacy-appropriate communication?",
    choices: [
      {
        id: "A",
        text: "Distributing a 12-page technical report from the EPA with supporting data tables",
      },
      {
        id: "B",
        text: "Using plain language, visual aids, and limiting content to three key action messages",
      },
      {
        id: "C",
        text: "Providing a 90-minute lecture covering all aspects of lead toxicology",
      },
      {
        id: "D",
        text: "Asking participants to read a brochure written at a tenth-grade reading level",
      },
    ],
    correctAnswer: "B",
    explanation:
      "Health literacy-appropriate communication uses plain language (6th grade reading level or below for general audiences), visual aids, and focuses on actionable, targeted messages. Limiting content to three key messages prevents cognitive overload and improves message retention.",
    rationale: {
      correct:
        "Plain language, visual aids, and a limited number of action messages are all evidence-based health literacy strategies.",
      distractors: {
        A: "Technical reports with data tables are not appropriate for general community audiences with varying literacy levels.",
        B: "",
        C: "Ninety-minute lectures covering comprehensive toxicology content are inappropriate for community health audiences and are likely to overwhelm participants.",
        D: "A tenth-grade reading level exceeds health literacy best practice recommendations for general audiences.",
      },
    },
    tags: ["health literacy", "plain language", "communication", "community health"],
  },

  // ─── DOMAIN 5: Administration & Management ───────────────────────────────────
  {
    id: "AM-001",
    domain: "Administration & Management",
    difficulty: "intermediate",
    stem: "A school health educator wants to implement a new comprehensive sexual health curriculum. She presents data from the needs assessment, references research supporting the curriculum's effectiveness, and meets individually with the principal and parent advisory board before the school board vote. This approach BEST reflects which advocacy strategy?",
    choices: [
      { id: "A", text: "Coalition building" },
      { id: "B", text: "Media advocacy" },
      { id: "C", text: "Grassroots organizing" },
      { id: "D", text: "Policy advocacy through stakeholder engagement" },
    ],
    correctAnswer: "D",
    explanation:
      "Policy advocacy through stakeholder engagement involves using data and evidence to influence decision-makers and building relationships with key stakeholders before a formal decision is made. Presenting data, citing research, and meeting individually with the principal and parent board are classic stakeholder engagement strategies aimed at influencing policy.",
    rationale: {
      correct:
        "Using data and individual meetings with decision-makers (principal, parent board) to influence a policy vote is policy advocacy through stakeholder engagement.",
      distractors: {
        A: "Coalition building involves forming partnerships with multiple organizations or groups — not described here.",
        B: "Media advocacy uses media channels to shape public opinion and influence policy — not described here.",
        C: "Grassroots organizing mobilizes community members at the local level for collective action — not described here.",
        D: "",
      },
    },
    tags: ["advocacy", "policy", "stakeholder engagement", "school health", "sexual health education"],
  },

  // ─── DOMAIN 6: Community & Public Health ─────────────────────────────────────
  {
    id: "CPH-001",
    domain: "Community & Public Health",
    difficulty: "foundational",
    stem: "The rate of new cases of type 2 diabetes diagnosed in a specific population over a defined period of time is BEST described by which epidemiological measure?",
    choices: [
      { id: "A", text: "Prevalence" },
      { id: "B", text: "Incidence" },
      { id: "C", text: "Attributable risk" },
      { id: "D", text: "Relative risk" },
    ],
    correctAnswer: "B",
    explanation:
      "Incidence measures the rate of new cases of a disease occurring in a population over a specific period of time. It reflects the risk of developing the disease during that period.",
    rationale: {
      correct:
        "Incidence = new cases / population at risk over a time period — this is the definition of an incidence rate.",
      distractors: {
        A: "Prevalence measures all existing cases (both new and old) at a given point in time or over a period — not just new cases.",
        B: "",
        C: "Attributable risk estimates the proportion of disease in the exposed group that can be attributed to the exposure.",
        D: "Relative risk (risk ratio) compares the risk of disease in an exposed group to the risk in an unexposed group.",
      },
    },
    tags: ["epidemiology", "incidence", "prevalence", "diabetes", "community health"],
  },
  {
    id: "CPH-002",
    domain: "Community & Public Health",
    difficulty: "advanced",
    stem: "A county health department wants to understand the social and environmental factors contributing to high rates of childhood asthma in one neighborhood. Which framework would BEST guide this analysis?",
    choices: [
      { id: "A", text: "The Health Belief Model" },
      { id: "B", text: "The Social-Ecological Model" },
      { id: "C", text: "The Transtheoretical Model" },
      { id: "D", text: "Social Learning Theory" },
    ],
    correctAnswer: "B",
    explanation:
      "The Social-Ecological Model (SEM) examines health behavior and outcomes across multiple levels: individual, interpersonal, community, organizational, and policy/societal. Analyzing both social and environmental contributors to asthma requires a multilevel framework like the SEM.",
    rationale: {
      correct:
        "The SEM is designed to examine health at multiple ecological levels, making it ideal for understanding both social and environmental determinants of health.",
      distractors: {
        A: "The Health Belief Model focuses on individual perceptions and beliefs — not environmental or systems-level factors.",
        B: "",
        C: "The Transtheoretical Model addresses individual readiness to change — not ecological determinants.",
        D: "Social Learning Theory (Social Cognitive Theory) addresses individual behavior through observational learning and self-efficacy — not multilevel environmental analysis.",
      },
    },
    tags: ["Social-Ecological Model", "asthma", "SDOH", "multilevel", "community health"],
  },

  // ─── DOMAIN 7: Professionalism & Ethics ──────────────────────────────────────
  {
    id: "PE-001",
    domain: "Professionalism & Ethics",
    difficulty: "intermediate",
    stem: "A health educator receives a request from a school administrator to share the individual counseling records of students who participated in a school-based mental health program for use in a staff meeting. The health educator should FIRST:",
    choices: [
      {
        id: "A",
        text: "Share the records because the administrator has authority over school programs.",
      },
      {
        id: "B",
        text: "Consult the NCHEC Code of Ethics and relevant privacy laws before taking any action.",
      },
      {
        id: "C",
        text: "Share only summary data without individual identifying information.",
      },
      {
        id: "D",
        text: "Decline to share any records without first consulting legal counsel.",
      },
    ],
    correctAnswer: "B",
    explanation:
      "The NCHEC Code of Ethics requires health educators to protect participant confidentiality and act in accordance with applicable laws, including FERPA and HIPAA where applicable. Before taking any action, the educator should consult the professional code of ethics and relevant privacy regulations — not automatically comply with the request.",
    rationale: {
      correct:
        "Consulting the NCHEC Code of Ethics and privacy laws is the first and most professionally appropriate response to an ethically ambiguous request.",
      distractors: {
        A: "Administrative authority does not override participant confidentiality rights or legal privacy protections.",
        B: "",
        C: "Sharing summary data may be appropriate but should only occur after ethical and legal review — not as an immediate compromise.",
        D: "Consulting legal counsel may be appropriate but is a secondary step; the code of ethics should be the first reference for an NCHEC-certified professional.",
      },
    },
    tags: ["NCHEC", "ethics", "confidentiality", "FERPA", "HIPAA", "professionalism"],
  },
  {
    id: "PE-002",
    domain: "Professionalism & Ethics",
    difficulty: "foundational",
    stem: "A CHES (Certified Health Education Specialist) has been asked to design a program outside their area of competence. According to the NCHEC Code of Ethics, what should the health educator do?",
    choices: [
      {
        id: "A",
        text: "Accept the assignment and learn as they go to expand their professional skills.",
      },
      {
        id: "B",
        text: "Decline the assignment and recommend a more qualified colleague.",
      },
      {
        id: "C",
        text: "Accept the assignment but disclose their limitations to participants.",
      },
      {
        id: "D",
        text: "Complete the assignment using generic health education principles.",
      },
    ],
    correctAnswer: "B",
    explanation:
      "The NCHEC Code of Ethics mandates that health educators practice only within the boundaries of their competence. When asked to work outside their area of expertise, they are ethically required to decline and refer to someone with the appropriate competence to ensure program quality and participant safety.",
    rationale: {
      correct:
        "Practicing within the scope of competence is a core ethical obligation. Declining and referring to a qualified colleague upholds this principle.",
      distractors: {
        A: "Accepting an assignment outside competence violates the scope-of-practice principle, even with the intent to learn.",
        B: "",
        C: "Disclosing limitations to participants does not excuse practicing outside the scope of competence.",
        D: "Using generic principles does not substitute for domain-specific competence and could result in an ineffective or harmful program.",
      },
    },
    tags: ["CHES", "NCHEC", "scope of competence", "ethics", "referral"],
  },
    {
    id: "HBT-004",
    domain: "Health Behavior Theory",
    difficulty: "intermediate",
    stem: "A health educator is helping adults increase physical activity. Participants are asked to set weekly goals, monitor their progress, and reward themselves for meeting targets. These strategies are MOST closely associated with which construct of Social Cognitive Theory?",
    choices: [
      { id: "A", text: "Reciprocal determinism" },
      { id: "B", text: "Behavioral capability" },
      { id: "C", text: "Self-regulation" },
      { id: "D", text: "Observational learning" },
    ],
    correctAnswer: "C",
    explanation:
      "Self-regulation involves goal setting, self-monitoring, feedback, and reinforcement. These strategies help individuals manage and maintain behavior change.",
    rationale: {
      correct:
        "Goal setting, monitoring progress, and rewarding oneself are classic self-regulation strategies.",
      distractors: {
        A: "Reciprocal determinism refers to interaction among personal factors, behavior, and environment.",
        B: "Behavioral capability means having the knowledge and skills needed to perform a behavior.",
        C: "",
        D: "Observational learning involves learning by watching others model a behavior.",
      },
    },
    tags: ["Social Cognitive Theory", "self-regulation", "physical activity"],
  },

  {
    id: "HBT-005",
    domain: "Health Behavior Theory",
    difficulty: "foundational",
    stem: "A student believes she can successfully refuse alcohol at a party because she has practiced refusal skills in class. Which construct is MOST directly reflected?",
    choices: [
      { id: "A", text: "Self-efficacy" },
      { id: "B", text: "Perceived severity" },
      { id: "C", text: "Social norms" },
      { id: "D", text: "Reinforcement" },
    ],
    correctAnswer: "A",
    explanation:
      "Self-efficacy is a person's confidence in their ability to perform a specific behavior. The student's belief that she can refuse alcohol reflects confidence in performing the refusal behavior.",
    rationale: {
      correct:
        "The key clue is the student's confidence that she can successfully perform the behavior.",
      distractors: {
        A: "",
        B: "Perceived severity concerns how serious a health consequence is believed to be.",
        C: "Social norms concern perceived expectations or behaviors of others.",
        D: "Reinforcement refers to consequences that increase or maintain behavior.",
      },
    },
    tags: ["self-efficacy", "refusal skills", "Social Cognitive Theory"],
  },

  {
    id: "HEP-003",
    domain: "Health Education Planning",
    difficulty: "intermediate",
    stem: "A health educator writes the objective, 'By the end of the workshop, 90% of participants will demonstrate correct use of an epinephrine auto-injector using a training device.' This objective is BEST classified as which type?",
    choices: [
      { id: "A", text: "Process objective" },
      { id: "B", text: "Learning objective" },
      { id: "C", text: "Outcome objective" },
      { id: "D", text: "Impact objective" },
    ],
    correctAnswer: "B",
    explanation:
      "This is a learning objective because it describes a measurable skill participants will demonstrate as a result of instruction.",
    rationale: {
      correct:
        "The objective measures a learned skill immediately after instruction.",
      distractors: {
        A: "A process objective describes program implementation activities, such as number of sessions delivered.",
        B: "",
        C: "An outcome objective usually describes later changes in health status or behavior.",
        D: "An impact objective often refers to broader population-level change.",
      },
    },
    tags: ["objectives", "learning objective", "skill demonstration"],
  },

  {
    id: "AE-003",
    domain: "Assessment & Evaluation",
    difficulty: "intermediate",
    stem: "A health educator tracks attendance, participant satisfaction, and whether all planned lessons were delivered as scheduled. This is an example of which type of evaluation?",
    choices: [
      { id: "A", text: "Impact evaluation" },
      { id: "B", text: "Outcome evaluation" },
      { id: "C", text: "Process evaluation" },
      { id: "D", text: "Economic evaluation" },
    ],
    correctAnswer: "C",
    explanation:
      "Process evaluation examines how a program is implemented, including attendance, fidelity, reach, satisfaction, and whether planned activities occurred.",
    rationale: {
      correct:
        "The educator is monitoring program delivery rather than final outcomes.",
      distractors: {
        A: "Impact evaluation examines immediate effects on knowledge, attitudes, skills, or behavior.",
        B: "Outcome evaluation examines longer-term program results.",
        C: "",
        D: "Economic evaluation compares costs with outcomes or benefits.",
      },
    },
    tags: ["process evaluation", "program fidelity", "attendance"],
  },

  {
    id: "ACP-002",
    domain: "Advocacy & Communication",
    difficulty: "foundational",
    stem: "A health educator preparing materials for adults with limited health literacy should FIRST ensure that the materials use which approach?",
    choices: [
      { id: "A", text: "Medical terminology with definitions in footnotes" },
      { id: "B", text: "Plain language and clear action steps" },
      { id: "C", text: "Dense text to include complete information" },
      { id: "D", text: "Technical accuracy even if readability is high" },
    ],
    correctAnswer: "B",
    explanation:
      "Health-literate communication uses plain language, clear organization, visual support, and specific action steps.",
    rationale: {
      correct:
        "Plain language and action-oriented messaging improve comprehension and usability.",
      distractors: {
        A: "Footnotes do not solve the problem of difficult medical terminology.",
        B: "",
        C: "Dense text can overwhelm readers and reduce comprehension.",
        D: "Accuracy matters, but materials must also be understandable and usable.",
      },
    },
    tags: ["health literacy", "plain language", "communication"],
  },
];

export const getQuestionsByDomain = (domain: string): Question[] =>
  questions.filter((q) => q.domain === domain);

export const getQuestionsByDifficulty = (difficulty: string): Question[] =>
  questions.filter((q) => q.difficulty === difficulty);

export const shuffleQuestions = (qs: Question[]): Question[] =>
  [...qs].sort(() => Math.random() - 0.5);

export const TOTAL_QUESTIONS = questions.length;
