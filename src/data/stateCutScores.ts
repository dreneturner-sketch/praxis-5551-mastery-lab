// src/data/stateCutScores.ts
// Praxis 5551 (Health Education) qualifying / cut scores by state.
//
// Praxis 5551 is reported on a 100-200 scaled-score scale. Each state (or
// licensing agency) sets its own passing (qualifying) score; ETS does not set
// them. Scores verified per state Department of Education / ETS requirements.
//
// Source: state DOE + ETS state-requirements (verified July 2026).
// Range across states that require Praxis 5551: 142 - 164.
//
// States that do not use Praxis 5551 (e.g., California, New York, Texas) use
// their own state-specific certification framework; getStateCutScore falls back
// to DEFAULT_CUT_SCORE (155) for any state not in this map.
//
// A VirtualVillageMom Learning Systems product

export const STATE_CUT_SCORES: Record<string, number> = {
  Alabama: 154,
  Alaska: 155,
  Colorado: 155,
  Connecticut: 164,
  Delaware: 162,
  Hawaii: 142,
  Idaho: 155,
  Indiana: 155,
  Kansas: 153,
  Kentucky: 150,
  Maine: 156,
  Maryland: 155,
  Mississippi: 149,
  Nebraska: 155,
  Nevada: 149,
  "New Mexico": 155,
  "North Carolina": 156,
  "North Dakota": 154,
  Pennsylvania: 158,
  "Rhode Island": 162,
  "South Carolina": 164,
  "South Dakota": 145,
  Tennessee: 144,
  Utah: 162,
  Vermont: 163,
  "West Virginia": 156,
  Wisconsin: 151,
  Wyoming: 156,
};

export const DEFAULT_CUT_SCORE = 155;

/** Minimum cut score range across Praxis 5551 states (for context display). */
export const MIN_STATE_CUT_SCORE = 142;
export const MAX_STATE_CUT_SCORE = 164;

/**
 * Returns the Praxis 5551 passing (cut) scaled score for the given state.
 * Falls back to DEFAULT_CUT_SCORE (155) when the state is not in the verified
 * map (e.g., states that do not require Praxis 5551).
 */
export function getStateCutScore(state?: string | null): number {
  if (!state) return DEFAULT_CUT_SCORE;
  return STATE_CUT_SCORES[state] ?? DEFAULT_CUT_SCORE;
}
