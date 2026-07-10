# Praxis 5551 Taxonomy Migration Plan

> Status: Proposed. Tracks the staged migration from the current 7 CHES-style
> process domains to the 5 official Praxis 5551 content categories.
> Companion to the question-content fix on branch `fix/ches-to-ets-questions`.

---

## 1. Official Praxis 5551 Blueprint

Source: [ETS Health Education (5551) Study Companion](https://praxis.ets.org/on/demandware.static/-/Library-Sites-ets-praxisLibrary/default/pdfs/5551.pdf)

| # | Content Category | Exam Qs | Weight |
|---|---|---|---|
| I | Health Education as a Discipline | 20 | 16% |
| II | Health Promotion and Prevention of Injury and Disease | 36 | 30% |
| III | Healthy Relationships and Mental and Emotional Health | 36 | 30% |
| IV | Community Health and Advocacy | 14 | 12% |
| V | Health Education Pedagogy | 14 | 12% |

Total: 120 selected-response questions, 2 hours. (Some questions are unscored.)

### Sub-topics by category

**I. Health Education as a Discipline** — Major health behavior theories (stages of change, transtheoretical model, health belief model); health-related data and research methods (surveys, observations, questionnaires, drawing conclusions); valid/reliable data sources and databases (YRBSS, NIH, CDC, SHAPE America, AMA, WHO, peer-reviewed journals); school health needs assessment tools (WSCC model, comprehensive school health plan, needs assessment); curricular/extracurricular programs for student health; educational materials for diverse audiences; coordinated approach to school health; effective communication with staff/students/parents/community; professional, legal, and ethical practices (privacy laws, confidentiality, permission forms, responsibility to report); responsible decision-making models; character education; physical growth and development; continuing education/professional development.

**II. Health Promotion and Prevention of Injury and Disease** — Disease etiology, prevention, treatment, management; communicable and noncommunicable diseases (infectious, congenital, hereditary, lifestyle); research on disease prevention practices; goal setting and decision making for healthy lifestyles; physical and health-related fitness (body composition, cardiorespiratory endurance, flexibility, muscular strength/endurance, FITT); nutrition; stress management and coping skills; reducing/preventing health risks; anatomy, physiology, body system interrelationships; personal hygiene; behaviors that compromise health/safety; lifestyle choices and health outcomes; effects of substance use and abuse (physiological, psychological, legal, societal); care for injuries and sudden illnesses (first aid, CPR, AED use, 911/emergency services).

**III. Healthy Relationships and Mental and Emotional Health** — Factors affecting healthy/unhealthy relationships (socioeconomics, family dynamics, personality, environment, culture, tolerance/acceptance); decision-making skills and relationships; psychosocial development across life stages; interpersonal communication (listening, feedback, verbal/nonverbal, group dynamics); skills promoting healthy interactions (conflict resolution, assertiveness, refusal skills); human sexuality (sexual maturation, sexual identity, media messages, sexual behavior/attitudes, pregnancy/childbirth, sexual orientation, contraception); causes/consequences/prevention of abuse and violence; causes/consequences/prevention of mental and emotional health issues.

**IV. Community Health and Advocacy** — Individual responsibility to society and environment; laws/regulations governing health and safety (disease reporting, immunizations, infectious disease control, consumer safety); environmental health (reduce/reuse/recycle, pollution, energy conservation, sustainable living); consumer health (myths/quackery, affordability, access, health trends, health literacy, managing personal health care); valid sources of health information/products/services; health careers; community health agencies for referral (American Red Cross, Planned Parenthood, health departments, social service agencies, school-based health clinics); factors influencing health policy decisions (demographic, political, economic, resources); factors influencing school health education content (demographic, political, media, content standards); delivering health-promoting messages (verbal, electronic, print, community/school events); advocacy opportunities (health fairs, assemblies, conferences, community/school events); health educator as liaison.

**V. Health Education Pedagogy** — Assessing learning needs for individuals/diverse groups (developmentally appropriate instruction, cognitive abilities, learning approaches, pretesting); sequential instruction using performance-based objectives (measurable objectives, performance indicators, lesson/unit plan elements, scope and sequence); curriculum alignment with national/state/district standards; effective instruction methods (direct instruction, cooperative learning, guided discovery, brainstorming, role playing); reflective teaching process; assessment of student learning (formative, summative, rubrics); classroom-management strategies.

---

## 2. Current Bank Analysis

The bank holds 1,001 questions split evenly (143 each) across 7 **process-oriented** domains:

| Current Domain | Count | Nature |
|---|---|---|
| Health Behavior Theory | 143 | Theory (HBM, TTM, SCT, TPB, DoI) |
| Health Education Planning | 143 | Program planning (PRECEDE-PROCEED, logic models) |
| Assessment and Evaluation | 143 | Program evaluation/research methods — many grad-level |
| Advocacy and Communication | 143 | Health communication, social marketing |
| Administration and Management | 143 | Program/organization admin — many grad-level |
| Community and Public Health | 143 | Community health, social determinants |
| Professionalism and Ethics | 143 | Research ethics (IRB/Belmont-heavy) — many grad-level |

### The gap

Mapping the 7 domains onto the 5 Praxis categories leaves **two categories entirely empty**:

| Praxis Category | Source domains | Resulting count | Blueprint target | Gap |
|---|---|---|---|---|
| I. Discipline | HBT + PE | ~286 | ~160 | Over by ~126 |
| II. Health Promotion/Disease | — | **0** | ~300 | **−300** |
| III. Relationships/Mental Health | — | **0** | ~300 | **−300** |
| IV. Community/Advocacy | AC + CPH | ~286 | ~120 | Over by ~166 |
| V. Pedagogy | HEP + AE + AM | ~429 | ~120 | Over by ~309 |

**Categories II and III = 60% of the exam and currently 0% of the bank.** No tag remap can fix this; new content-area questions must be written first.

---

## 3. Migration Strategy (Phased)

### Phase 0 — Question-content triage (DONE on `fix/ches-to-ets-questions`, PR #1)
- Replaced 11 genuinely grad/CHES questions with ETS-style 5551 items.
- Retained fair pedagogy items (formative/summative, logic models, Gantt) after manual review.
- No taxonomy change; exam sets and distributions unaffected.

### Phase 1 — Populate the two empty categories (starter baseline)
Write a foundational starter set for Categories II and III so the bank covers all five blueprint areas. Starter target:

| Category | Starter target | Sub-topic coverage priority |
|---|---|---|
| II. Health Promotion/Disease Prevention | 75 questions | Nutrition + FITT/fitness; communicable & noncommunicable disease prevention; substance use/abuse effects; first aid/CPR/AED; stress management; anatomy/body systems; personal hygiene |
| III. Relationships/Mental-Emotional Health | 75 questions | Interpersonal communication & refusal skills; conflict resolution; human sexuality & contraception; abuse/violence types & prevention; mental health disorders & prevention; psychosocial development; healthy vs. unhealthy relationships |

**Total Phase 1: 150 new ETS-style questions.** Brings Categories II and III from 0 to a meaningful baseline (still below full blueprint proportion; expanded in Phase 2).

Each question follows the existing `Question` shape: id (new prefixes `HP-` for Category II, `HR-` for Category III), domain (new category string), difficulty, stem, 4 choices, correctAnswer, explanation, rationale (correct + distractors), professionalInsight, examStrategyInsight, tags.

### Phase 2 — Remap taxonomy (7 → 5 domains)
Once Phase 1 content exists, mechanically remap:

1. `src/types/quiz.ts` — replace `ContentDomain` union with the 5 official categories.
2. `src/hooks/useQuizSession.ts` — update `DOMAINS` array to the 5 categories.
3. `src/data/questions.ts` — remap each question's `domain` field:
   - HBT → I; PE → I
   - AC → IV; CPH → IV
   - HEP → V; AE → V (after grad-level cull); AM → V (after cull)
   - New HP → II; New HR → III
4. `src/hooks/useReadiness.ts` — replace domain weights with blueprint proportions (II 0.30, III 0.30, I 0.16, IV 0.12, V 0.12).
5. `src/hooks/useAchievements.ts` — update domain badges/streaks to the 5 categories.
6. `src/hooks/useIntelligentLearning.ts` — update domain references.
7. `src/data/exams.ts`, `challengeExams.ts`, `confidenceBuilderExams.ts` — update `domainDistribution` keys to the 5 categories.
8. Component text references (DashboardPanel, ScoreCards, PraxisPassport, etc.) — update domain labels.

### Phase 3 — Rebalance toward blueprint proportions
- Expand Categories II and III toward ~300 each (full proportion).
- Cull/replace remaining grad-level AE and AM questions (program evaluation, nonprofit admin) with classroom-pedagogy and student-assessment items (Category V).
- Trim Category I, IV, V surpluses or redistribute.
- Re-examine Confidence Builder and exam `domainDistribution` to mirror the blueprint.

---

## 4. Open Decisions

1. **Phase 1 question count** — 150 (75+75) is a starter baseline. Full blueprint proportion would need ~600 new questions for II+III. Confirm starter vs. larger first batch.
2. **Grad-level cull scope** — ~80 additional AE/AM questions flagged as grad-level (qualitative methods, psychometrics, inferential stats, CBPR, economic eval). Cull/replace now or in Phase 3?
3. **Existing surplus questions** — Keep the over-represented I/IV/V questions (bank stays large) or trim toward blueprint proportions?

---

## 5. Progress Log

- [x] Phase 0: 11 question replacements (PR #1)
- [x] Phase 1: 600 new Category II & III questions (300 + 300) — written, typechecked, build passes
- [x] Phase 1 glue: 2 new domains added to ContentDomain type + all UI Records/arrays across 7 files
- [x] Phase 2: remap taxonomy (7 + 2 → 5 official Praxis categories) — tsc + build pass
- [x] Phase 3: cull grad-level + admin surplus (141 repurposed), fill instruction-methods/standards/classroom/assessment gaps — tsc + build pass

### Phase 3 deliverable details

Repurposed 141 off-spec questions in-place (keeping IDs so exam sets/distributions stay intact) with fresh on-spec Category V pedagogy content, filling the sub-topic gaps:

| Sub-topic filled | Questions replaced | Sample IDs |
|---|---|---|
| Instruction methods | 55 | AE-005…AM-051 (direct/cooperative instruction, role play, jigsaw, think-pair-share, guided discovery, questioning, scaffolding, reflective teaching) |
| Standards / WSCC / CSHP | 45 | AM-052…AM-103 (NHES performance indicators, SHAPE America, WSCC 10 components, CSHP 8 components, SHACs, scope & sequence, curriculum mapping) |
| Classroom management | 25 | AM-104…AM-130 (routines, PBIS, restorative practices, ground rules, trauma-informed, transitions, engagement) |
| Assessment & objectives | 16 | AM-131…HEP-096 (measurable objectives, Bloom, formative/summative, rubrics, criterion- vs norm-referenced, portfolios) |

Removed content: 24 grad-level (qualitative methods, psychometrics, inferential stats, CBPR, IRB/Belmont, MI specifics) + 119 nonprofit/worksite/community-health administration (RFPs, indirect cost rates, FTE/fringe, volunteer coordination, performance reviews, coalition governance, PDSA/CQI, sustainability plans).

Final bank: 1,601 questions unchanged in count; the Pedagogy category retains 429 but is now topically complete rather than admin-heavy. tsc + next build both pass.

### Phase 2 deliverable details

Collapsed the 7 process domains + 2 content categories to the 5 official Praxis 5551 categories. Final bank distribution (1,601 questions):

| Category | Count | Blueprint |
|---|---|---|
| Health Education as a Discipline | 286 | 16% |
| Health Promotion and Disease Prevention | 300 | 30% |
| Healthy Relationships & Mental/Emotional Health | 300 | 30% |
| Community Health and Advocacy | 286 | 12% |
| Health Education Pedagogy | 429 | 12% |

Mapping applied: HBT+PE → Discipline; AC+CPH → Community; HEP+AE+AM → Pedagogy. All question `domain` fields, the `ContentDomain` type, `domains` export, `DOMAINS` arrays, readiness weights (0.16/0.30/0.30/0.12/0.12), exam `domainDistribution` (summed counts), achievement badges (consolidated to one per merged category), and all UI color/count/icon/phrase Records updated. `tsc --noEmit` and `next build` both pass.

Bank grew from 1,001 → 1,601 questions. New categories populated at full blueprint proportion:

| New category | Count | New IDs | Sub-topics |
|---|---|---|---|
| Health Promotion and Disease Prevention (30%) | 300 | HP-001–HP-300 | nutrition/MyPlate, FITT/fitness, communicable & chronic disease, substance use/abuse, first aid/CPR/AED, anatomy/body systems, stress, hygiene |
| Healthy Relationships & Mental/Emotional Health (30%) | 300 | HR-001–HR-300 | interpersonal communication, refusal skills, conflict resolution, human sexuality, abuse/violence, mental/emotional health, psychosocial development |

Files: `src/data/expansion/` (8 files of 75 questions each), merged into `questions.ts` via spread; `ContentDomain` type extended; `useReadiness`, `useQuizSession` DOMAIN arrays, `DashboardPanel`, `PraxisPassport`, `MasteryDashboard`, `ExamScoreCard`, `ChallengeExamScoreCard`, `ProfessionalGrowthSummary` all updated with the two new domain keys.
