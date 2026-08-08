import { ARRAYS_CHALLENGES } from "./arrays_challenges.js";
import { DS_CHALLENGES } from "./ds_challenges.js";
import { ALGO_CHALLENGES } from "./algo_challenges.js";
import { ADVANCED_CHALLENGES } from "./advanced_challenges.js";

export const CHALLENGES = [
  ...ARRAYS_CHALLENGES,
  ...DS_CHALLENGES,
  ...ALGO_CHALLENGES,
  ...ADVANCED_CHALLENGES,
];

export const CHALLENGE_CATEGORIES = [...new Set(CHALLENGES.map(c => c.category))];
export const CHALLENGE_DIFFICULTIES = ["easy", "medium", "hard"];
