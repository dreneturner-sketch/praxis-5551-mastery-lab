# Question Authoring Spec — Praxis 5551 Expansion

You are writing ORIGINAL Praxis Health Education (5551) practice questions. Output valid TypeScript that typechecks against the `Question` interface below. Save your assigned file only.

## The Question type (must match exactly)

```ts
import { Question } from "@/types/quiz";

export const <yourExportName>: Question[] = [
  {
    id: "HP-001",
    domain: "Health Promotion and Disease Prevention", // or "Healthy Relationships and Mental and Emotional Health"
    difficulty: "intermediate", // "foundational" | "intermediate" | "advanced"
    stem: "The question text. Ends with a question mark or a lead-in like '...is to:'",
    choices: {
      A: "First option.",
      B: "Second option.",
      C: "Third option.",
      D: "Fourth option.",
    },
    correctAnswer: "B",
    explanation: "2-4 sentences explaining why the correct answer is correct and why each distractor is wrong. Educational and specific.",
    rationale: {
      correct: "One sentence stating why the correct answer is right.",
      distractors: {
        A: "One sentence on why A is wrong.",
        C: "One sentence on why C is wrong.",
        D: "One sentence on why D is wrong.",
      },
    },
    professionalInsight: "One practical sentence a health educator would value.",
    examStrategyInsight: "One sentence on how to recognize this question type on the exam.",
    tags: ["topic-tag", "sub-topic-tag", "difficulty"],
  },
  // ... more questions, comma after each object
];
```

## ETS item-writing standards (follow strictly)

1. **One best answer.** Exactly one option is correct; the other three are plausible but clearly wrong.
2. **Scenario/application over pure recall.** ETS favors critical application. ~70% of questions should present a brief classroom/school scenario; ~30% can test a concept directly.
3. **Plausible distractors.** Each wrong option must be a believable misconception, a true-but-irrelevant fact, or a near-miss. Avoid obviously absurd distractors.
4. **No "all of the above" / "none of the above."**
5. **No clueing.** One option must not reveal the answer to another; avoid options that are synonyms of each other.
6. **Grammatically parallel options.** All four options follow the same structure (e.g., all start with a verb, all are noun phrases).
7. **Clear stems.** Avoid double negatives. If using "NOT" or "EXCEPT," capitalize it.
8. **K-12 school health focus.** The Praxis 5551 certifies prospective K-12 health teachers. Scenarios should involve students, classrooms, schools, school nurses, school health educators, or school health programs where natural. Clinical/graduate settings (IRB, Belmont, psychometrics, qualitative research) are OUT OF SCOPE — do not write them.
9. **Medically/scientifically accurate.** Use current US standards (e.g., Dietary Guidelines for Americans, MyPlate, CDC guidance, Mental Health First Aid, CPR/AED basics).
10. **Varied difficulty.** Use the difficulty mix specified in your assignment.

## Example question (format reference)

```ts
{
  id: "HBT-001",
  domain: "Health Behavior Theory",
  difficulty: "intermediate",
  stem: "A middle school health educator notices that students who watched a peer successfully complete a five-minute mindfulness exercise are more likely to attempt it themselves. Which construct of Social Cognitive Theory best explains this outcome?",
  choices: {
    A: "Observational learning",
    B: "Self-efficacy",
    C: "Behavioral capability",
    D: "Reciprocal determinism",
  },
  correctAnswer: "A",
  explanation: "Observational learning (modeling) occurs when individuals acquire or change behaviors by watching others perform them. Watching a peer succeed at mindfulness gives students vicarious experience that increases their likelihood of trying it. Self-efficacy is confidence in one's own ability and is an outcome of modeling, not the mechanism itself. Behavioral capability is having the knowledge and skill to perform the behavior. Reciprocal determinism describes the interaction among person, behavior, and environment.",
  rationale: {
    correct: "Watching a peer model a behavior and then attempting it is the definition of observational learning in SCT.",
    distractors: {
      B: "Self-efficacy is the individual's confidence in their ability to perform the behavior; it can be strengthened by modeling but is not the mechanism described.",
      C: "Behavioral capability refers to knowing what to do and how to do it, not the process of learning from watching others.",
      D: "Reciprocal determinism describes the bidirectional influence among person, behavior, and environment, not learning from a model.",
    },
  },
  professionalInsight: "Peer modeling is one of the most practical and low-cost strategies in school health education; students respond strongly to seeing peers succeed.",
  examStrategyInsight: "When a question describes watching and imitating another person, the answer is almost always observational learning (modeling) within Social Cognitive Theory.",
  tags: ["SCT", "observational-learning", "modeling", "intermediate"],
},
```

## Output rules

- Save ONLY to the file path given in your assignment. Do not modify any other file.
- Use the EXACT id range and count given. Each id must appear once.
- Each question object ends with a comma.
- The file must be valid TypeScript that passes `tsc --noEmit`.
- Do not include any markdown, prose, or explanation outside the TypeScript code.
- Ensure `choices` has exactly keys A, B, C, D.
- Ensure `correctAnswer` is one of "A" | "B" | "C" | "D".
- Ensure `rationale.distractors` covers the three wrong options (omit the correct one).
- All stems, choices, explanations, and rationale must be your original writing — no copying from existing bank questions.
