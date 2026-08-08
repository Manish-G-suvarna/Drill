import { ARRAYS_HASHING } from "./arrays_hashing.js";
import { LINKED_LISTS } from "./linked_lists.js";
import { SORTING } from "./sorting.js";
import { TREES } from "./trees.js";
import { COMPLEXITY } from "./complexity.js";
import { BIT_MANIPULATION } from "./bit_manipulation.js";
import { GRAPHS } from "./graphs.js";
import { STACKS_QUEUES } from "./stacks_queues.js";
import { DYNAMIC_PROGRAMMING } from "./dynamic_programming.js";
import { STRINGS } from "./strings.js";

export const BANK = [
  ...ARRAYS_HASHING,
  ...LINKED_LISTS,
  ...SORTING,
  ...TREES,
  ...COMPLEXITY,
  ...BIT_MANIPULATION,
  ...GRAPHS,
  ...STACKS_QUEUES,
  ...DYNAMIC_PROGRAMMING,
  ...STRINGS,
];

export const CATEGORIES = [...new Set(BANK.map((q) => q.cat))];
export const DIFFICULTIES = ["easy", "medium", "hard", "superhard"];
