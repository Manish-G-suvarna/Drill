// ============================================================
// CODING CHALLENGES — Arrays, Strings & Hashing (25 challenges)
// ============================================================

export const ARRAYS_CHALLENGES = [
  {
    id: "C-AH01", title: "Two Sum", difficulty: "easy", category: "Arrays & Hashing",
    description: `Given an array of integers \`nums\` and an integer \`target\`, return indices of the two numbers that add up to \`target\`.

You may assume that each input would have exactly one solution, and you may not use the same element twice.

**Example:**
\`\`\`
Input: nums = [2,7,11,15], target = 9
Output: [0,1]
Explanation: nums[0] + nums[1] = 2 + 7 = 9
\`\`\`

**Constraints:**
- 2 ≤ nums.length ≤ 10⁴
- -10⁹ ≤ nums[i] ≤ 10⁹
- Only one valid answer exists.`,
    starterCode: {
      javascript: `function twoSum(nums, target) {\n  // Your solution here\n}`,
      python: `def two_sum(nums, target):\n    # Your solution here\n    pass`,
      java: `class Solution {\n    public int[] twoSum(int[] nums, int target) {\n        // Your solution here\n        return new int[]{};\n    }\n}`,
      c: `int* twoSum(int* nums, int numsSize, int target, int* returnSize) {\n    // Your solution here\n    *returnSize = 2;\n    int* result = (int*)malloc(2 * sizeof(int));\n    return result;\n}`,
      cpp: `class Solution {\npublic:\n    vector<int> twoSum(vector<int>& nums, int target) {\n        // Your solution here\n        return {};\n    }\n};`,
    },
    testCases: [
      { input: [[2,7,11,15], 9], expected: [0,1] },
      { input: [[3,2,4], 6], expected: [1,2] },
      { input: [[3,3], 6], expected: [0,1] },
    ],
    hint: "Use a hash map to store each number's index. For each element, check if (target - element) is already in the map.",
    solution: `function twoSum(nums, target) {\n  const map = {};\n  for (let i = 0; i < nums.length; i++) {\n    const complement = target - nums[i];\n    if (map[complement] !== undefined) return [map[complement], i];\n    map[nums[i]] = i;\n  }\n}`,
    timeComplexity: "O(n)", spaceComplexity: "O(n)",
  },
  {
    id: "C-AH02", title: "Contains Duplicate", difficulty: "easy", category: "Arrays & Hashing",
    description: `Given an integer array \`nums\`, return \`true\` if any value appears at least twice, and \`false\` if every element is distinct.

**Example:**
\`\`\`
Input: nums = [1,2,3,1]
Output: true

Input: nums = [1,2,3,4]
Output: false
\`\`\``,
    starterCode: {
      javascript: `function containsDuplicate(nums) {\n  // Your solution here\n}`,
      python: `def contains_duplicate(nums):\n    # Your solution here\n    pass`,
      java: `class Solution {\n    public boolean containsDuplicate(int[] nums) {\n        // Your solution here\n        return false;\n    }\n}`,
      c: `bool containsDuplicate(int* nums, int numsSize) {\n    // Your solution here\n    return false;\n}`,
      cpp: `class Solution {\npublic:\n    bool containsDuplicate(vector<int>& nums) {\n        // Your solution here\n        return false;\n    }\n};`,
    },
    testCases: [
      { input: [[1,2,3,1]], expected: true },
      { input: [[1,2,3,4]], expected: false },
      { input: [[1,1,1,3,3,4,3,2,4,2]], expected: true },
    ],
    hint: "Add each element to a Set. If adding fails (element already in Set), return true.",
    solution: `function containsDuplicate(nums) {\n  return new Set(nums).size !== nums.length;\n}`,
    timeComplexity: "O(n)", spaceComplexity: "O(n)",
  },
  {
    id: "C-AH03", title: "Valid Anagram", difficulty: "easy", category: "Arrays & Hashing",
    description: `Given two strings \`s\` and \`t\`, return \`true\` if \`t\` is an anagram of \`s\`, and \`false\` otherwise.

**Example:**
\`\`\`
Input: s = "anagram", t = "nagaram"
Output: true

Input: s = "rat", t = "car"
Output: false
\`\`\``,
    starterCode: {
      javascript: `function isAnagram(s, t) {\n  // Your solution here\n}`,
      python: `def is_anagram(s, t):\n    # Your solution here\n    pass`,
      java: `class Solution {\n    public boolean isAnagram(String s, String t) {\n        // Your solution here\n        return false;\n    }\n}`,
      c: `bool isAnagram(char* s, char* t) {\n    // Your solution here\n    return false;\n}`,
      cpp: `class Solution {\npublic:\n    bool isAnagram(string s, string t) {\n        // Your solution here\n        return false;\n    }\n};`,
    },
    testCases: [
      { input: ["anagram", "nagaram"], expected: true },
      { input: ["rat", "car"], expected: false },
      { input: ["a", "a"], expected: true },
    ],
    hint: "Count character frequencies in both strings and compare. For 26 lowercase letters, a fixed-size array of 26 works.",
    solution: `function isAnagram(s, t) {\n  if (s.length !== t.length) return false;\n  const count = new Array(26).fill(0);\n  for (let i = 0; i < s.length; i++) {\n    count[s.charCodeAt(i) - 97]++;\n    count[t.charCodeAt(i) - 97]--;\n  }\n  return count.every(c => c === 0);\n}`,
    timeComplexity: "O(n)", spaceComplexity: "O(1)",
  },
  {
    id: "C-AH04", title: "Maximum Subarray (Kadane's)", difficulty: "medium", category: "Arrays & Hashing",
    description: `Given an integer array \`nums\`, find the subarray with the largest sum and return its sum.

**Example:**
\`\`\`
Input: nums = [-2,1,-3,4,-1,2,1,-5,4]
Output: 6
Explanation: [4,-1,2,1] has the largest sum = 6
\`\`\`

**Constraints:** 1 ≤ nums.length ≤ 10⁵`,
    starterCode: {
      javascript: `function maxSubArray(nums) {\n  // Your solution here\n}`,
      python: `def max_sub_array(nums):\n    # Your solution here\n    pass`,
      java: `class Solution {\n    public int maxSubArray(int[] nums) {\n        // Your solution here\n        return 0;\n    }\n}`,
      c: `int maxSubArray(int* nums, int numsSize) {\n    // Your solution here\n    return 0;\n}`,
      cpp: `class Solution {\npublic:\n    int maxSubArray(vector<int>& nums) {\n        // Your solution here\n        return 0;\n    }\n};`,
    },
    testCases: [
      { input: [[-2,1,-3,4,-1,2,1,-5,4]], expected: 6 },
      { input: [[1]], expected: 1 },
      { input: [[5,4,-1,7,8]], expected: 23 },
    ],
    hint: "Kadane's algorithm: track current subarray sum. If it goes negative, reset to 0. Track the global max throughout.",
    solution: `function maxSubArray(nums) {\n  let maxSum = nums[0], curSum = nums[0];\n  for (let i = 1; i < nums.length; i++) {\n    curSum = Math.max(nums[i], curSum + nums[i]);\n    maxSum = Math.max(maxSum, curSum);\n  }\n  return maxSum;\n}`,
    timeComplexity: "O(n)", spaceComplexity: "O(1)",
  },
  {
    id: "C-AH05", title: "Product of Array Except Self", difficulty: "medium", category: "Arrays & Hashing",
    description: `Given an integer array \`nums\`, return an array \`answer\` where \`answer[i]\` is the product of all elements except \`nums[i]\`.

You must solve it **without using division** in O(n).

**Example:**
\`\`\`
Input: nums = [1,2,3,4]
Output: [24,12,8,6]
\`\`\``,
    starterCode: {
      javascript: `function productExceptSelf(nums) {\n  // Your solution here\n}`,
      python: `def product_except_self(nums):\n    # Your solution here\n    pass`,
      java: `class Solution {\n    public int[] productExceptSelf(int[] nums) {\n        // Your solution here\n        return new int[]{};\n    }\n}`,
      c: `int* productExceptSelf(int* nums, int numsSize, int* returnSize) {\n    *returnSize = numsSize;\n    int* result = (int*)malloc(numsSize * sizeof(int));\n    // Your solution here\n    return result;\n}`,
      cpp: `class Solution {\npublic:\n    vector<int> productExceptSelf(vector<int>& nums) {\n        // Your solution here\n        return {};\n    }\n};`,
    },
    testCases: [
      { input: [[1,2,3,4]], expected: [24,12,8,6] },
      { input: [[-1,1,0,-3,3]], expected: [0,0,9,0,0] },
    ],
    hint: "Build prefix products (left pass) and suffix products (right pass). Combine them: answer[i] = prefix[i] × suffix[i].",
    solution: `function productExceptSelf(nums) {\n  const n = nums.length;\n  const res = new Array(n).fill(1);\n  let prefix = 1;\n  for (let i = 0; i < n; i++) { res[i] = prefix; prefix *= nums[i]; }\n  let suffix = 1;\n  for (let i = n-1; i >= 0; i--) { res[i] *= suffix; suffix *= nums[i]; }\n  return res;\n}`,
    timeComplexity: "O(n)", spaceComplexity: "O(1)",
  },
  {
    id: "C-AH06", title: "Longest Consecutive Sequence", difficulty: "medium", category: "Arrays & Hashing",
    description: `Given an unsorted array of integers \`nums\`, return the length of the longest consecutive elements sequence.

Must run in **O(n)**.

**Example:**
\`\`\`
Input: nums = [100,4,200,1,3,2]
Output: 4
Explanation: [1,2,3,4] — length 4
\`\`\``,
    starterCode: {
      javascript: `function longestConsecutive(nums) {\n  // Your solution here\n}`,
      python: `def longest_consecutive(nums):\n    # Your solution here\n    pass`,
      java: `class Solution {\n    public int longestConsecutive(int[] nums) {\n        // Your solution here\n        return 0;\n    }\n}`,
      c: `int longestConsecutive(int* nums, int numsSize) {\n    // Your solution here\n    return 0;\n}`,
      cpp: `class Solution {\npublic:\n    int longestConsecutive(vector<int>& nums) {\n        // Your solution here\n        return 0;\n    }\n};`,
    },
    testCases: [
      { input: [[100,4,200,1,3,2]], expected: 4 },
      { input: [[0,3,7,2,5,8,4,6,0,1]], expected: 9 },
      { input: [[]], expected: 0 },
    ],
    hint: "Add all numbers to a hash set. A sequence starts only when (num-1) is NOT in the set. Count forward from each sequence start.",
    solution: `function longestConsecutive(nums) {\n  const set = new Set(nums);\n  let best = 0;\n  for (const n of set) {\n    if (!set.has(n-1)) {\n      let len = 1;\n      while (set.has(n+len)) len++;\n      best = Math.max(best, len);\n    }\n  }\n  return best;\n}`,
    timeComplexity: "O(n)", spaceComplexity: "O(n)",
  },
  {
    id: "C-AH07", title: "Trapping Rain Water", difficulty: "hard", category: "Arrays & Hashing",
    description: `Given \`n\` non-negative integers representing an elevation map where each bar is width 1, compute how much water can be trapped after raining.

**Example:**
\`\`\`
Input: height = [0,1,0,2,1,0,1,3,2,1,2,1]
Output: 6
\`\`\``,
    starterCode: {
      javascript: `function trap(height) {\n  // Your solution here\n}`,
      python: `def trap(height):\n    # Your solution here\n    pass`,
      java: `class Solution {\n    public int trap(int[] height) {\n        // Your solution here\n        return 0;\n    }\n}`,
      c: `int trap(int* height, int heightSize) {\n    // Your solution here\n    return 0;\n}`,
      cpp: `class Solution {\npublic:\n    int trap(vector<int>& height) {\n        // Your solution here\n        return 0;\n    }\n};`,
    },
    testCases: [
      { input: [[0,1,0,2,1,0,1,3,2,1,2,1]], expected: 6 },
      { input: [[4,2,0,3,2,5]], expected: 9 },
      { input: [[1,0,1]], expected: 1 },
    ],
    hint: "Two pointers: maintain leftMax and rightMax. Move the pointer with the smaller max. Water at position = min(leftMax, rightMax) - height[pos].",
    solution: `function trap(height) {\n  let l = 0, r = height.length-1, lMax = 0, rMax = 0, water = 0;\n  while (l < r) {\n    if (height[l] <= height[r]) {\n      height[l] >= lMax ? (lMax = height[l]) : (water += lMax - height[l]);\n      l++;\n    } else {\n      height[r] >= rMax ? (rMax = height[r]) : (water += rMax - height[r]);\n      r--;\n    }\n  }\n  return water;\n}`,
    timeComplexity: "O(n)", spaceComplexity: "O(1)",
  },
  {
    id: "C-AH08", title: "First Missing Positive", difficulty: "hard", category: "Arrays & Hashing",
    description: `Given an unsorted integer array \`nums\`, return the smallest missing positive integer.

Must run in **O(n) time** and **O(1) extra space**.

**Example:**
\`\`\`
Input: nums = [3,4,-1,1]
Output: 2
\`\`\``,
    starterCode: {
      javascript: `function firstMissingPositive(nums) {\n  // Your solution here\n}`,
      python: `def first_missing_positive(nums):\n    # Your solution here\n    pass`,
      java: `class Solution {\n    public int firstMissingPositive(int[] nums) {\n        // Your solution here\n        return 0;\n    }\n}`,
      c: `int firstMissingPositive(int* nums, int numsSize) {\n    // Your solution here\n    return 0;\n}`,
      cpp: `class Solution {\npublic:\n    int firstMissingPositive(vector<int>& nums) {\n        // Your solution here\n        return 0;\n    }\n};`,
    },
    testCases: [
      { input: [[1,2,0]], expected: 3 },
      { input: [[3,4,-1,1]], expected: 2 },
      { input: [[7,8,9,11,12]], expected: 1 },
    ],
    hint: "Use the array as a hash map. Place num n at index n-1 if n is in range [1,len]. Then scan for first index where arr[i] ≠ i+1.",
    solution: `function firstMissingPositive(nums) {\n  const n = nums.length;\n  for (let i = 0; i < n; i++) {\n    while (nums[i] > 0 && nums[i] <= n && nums[nums[i]-1] !== nums[i]) {\n      [nums[nums[i]-1], nums[i]] = [nums[i], nums[nums[i]-1]];\n    }\n  }\n  for (let i = 0; i < n; i++) if (nums[i] !== i+1) return i+1;\n  return n+1;\n}`,
    timeComplexity: "O(n)", spaceComplexity: "O(1)",
  },
  {
    id: "C-AH09", title: "Sliding Window Maximum", difficulty: "hard", category: "Arrays & Hashing",
    description: `Given an array \`nums\` and sliding window size \`k\`, return the max value of each window as it slides from left to right.

**Example:**
\`\`\`
Input: nums = [1,3,-1,-3,5,3,6,7], k = 3
Output: [3,3,5,5,6,7]
\`\`\``,
    starterCode: {
      javascript: `function maxSlidingWindow(nums, k) {\n  // Your solution here\n}`,
      python: `def max_sliding_window(nums, k):\n    # Your solution here\n    pass`,
      java: `class Solution {\n    public int[] maxSlidingWindow(int[] nums, int k) {\n        // Your solution here\n        return new int[]{};\n    }\n}`,
      c: `int* maxSlidingWindow(int* nums, int numsSize, int k, int* returnSize) {\n    *returnSize = numsSize - k + 1;\n    int* result = (int*)malloc(*returnSize * sizeof(int));\n    // Your solution here\n    return result;\n}`,
      cpp: `class Solution {\npublic:\n    vector<int> maxSlidingWindow(vector<int>& nums, int k) {\n        // Your solution here\n        return {};\n    }\n};`,
    },
    testCases: [
      { input: [[1,3,-1,-3,5,3,6,7], 3], expected: [3,3,5,5,6,7] },
      { input: [[1], 1], expected: [1] },
      { input: [[1,-1], 1], expected: [1,-1] },
    ],
    hint: "Use a monotonic decreasing deque storing indices. Remove elements outside window from front. Remove smaller elements from back before adding new element.",
    solution: `function maxSlidingWindow(nums, k) {\n  const deque = [], result = [];\n  for (let i = 0; i < nums.length; i++) {\n    while (deque.length && deque[0] <= i - k) deque.shift();\n    while (deque.length && nums[deque[deque.length-1]] < nums[i]) deque.pop();\n    deque.push(i);\n    if (i >= k-1) result.push(nums[deque[0]]);\n  }\n  return result;\n}`,
    timeComplexity: "O(n)", spaceComplexity: "O(k)",
  },
  {
    id: "C-AH10", title: "Subarray Sum Equals K", difficulty: "medium", category: "Arrays & Hashing",
    description: `Given an array of integers \`nums\` and integer \`k\`, return the total number of subarrays whose sum equals \`k\`.

**Example:**
\`\`\`
Input: nums = [1,1,1], k = 2
Output: 2
\`\`\``,
    starterCode: {
      javascript: `function subarraySum(nums, k) {\n  // Your solution here\n}`,
      python: `def subarray_sum(nums, k):\n    # Your solution here\n    pass`,
      java: `class Solution {\n    public int subarraySum(int[] nums, int k) {\n        // Your solution here\n        return 0;\n    }\n}`,
      c: `int subarraySum(int* nums, int numsSize, int k) {\n    // Your solution here\n    return 0;\n}`,
      cpp: `class Solution {\npublic:\n    int subarraySum(vector<int>& nums, int k) {\n        // Your solution here\n        return 0;\n    }\n};`,
    },
    testCases: [
      { input: [[1,1,1], 2], expected: 2 },
      { input: [[1,2,3], 3], expected: 2 },
      { input: [[1], 0], expected: 0 },
    ],
    hint: "Use prefix sums. For each prefix sum P, check how many previous prefix sums equal P - k using a hash map.",
    solution: `function subarraySum(nums, k) {\n  const map = { 0: 1 };\n  let count = 0, prefix = 0;\n  for (const n of nums) {\n    prefix += n;\n    count += (map[prefix - k] || 0);\n    map[prefix] = (map[prefix] || 0) + 1;\n  }\n  return count;\n}`,
    timeComplexity: "O(n)", spaceComplexity: "O(n)",
  },
  {
    id: "C-AH11", title: "Find All Duplicates in Array", difficulty: "medium", category: "Arrays & Hashing",
    description: `Given an integer array \`nums\` of length n where all integers are in range [1,n] and each integer appears once or twice, return an array of all integers that appear twice.

Solve in **O(n) time** and **O(1) extra space**.

**Example:**
\`\`\`
Input: nums = [4,3,2,7,8,2,3,1]
Output: [2,3]
\`\`\``,
    starterCode: {
      javascript: `function findDuplicates(nums) {\n  // Your solution here\n}`,
      python: `def find_duplicates(nums):\n    # Your solution here\n    pass`,
      java: `class Solution {\n    public List<Integer> findDuplicates(int[] nums) {\n        // Your solution here\n        return new ArrayList<>();\n    }\n}`,
      c: `int* findDuplicates(int* nums, int numsSize, int* returnSize) {\n    int* result = (int*)malloc(numsSize * sizeof(int));\n    *returnSize = 0;\n    // Your solution here\n    return result;\n}`,
      cpp: `class Solution {\npublic:\n    vector<int> findDuplicates(vector<int>& nums) {\n        // Your solution here\n        return {};\n    }\n};`,
    },
    testCases: [
      { input: [[4,3,2,7,8,2,3,1]], expected: [2,3] },
      { input: [[1,1,2]], expected: [1] },
      { input: [[1]], expected: [] },
    ],
    hint: "Use array indices as a hash map. For value v, negate nums[v-1]. If it's already negative, v is a duplicate.",
    solution: `function findDuplicates(nums) {\n  const res = [];\n  for (const n of nums) {\n    const idx = Math.abs(n) - 1;\n    if (nums[idx] < 0) res.push(Math.abs(n));\n    else nums[idx] *= -1;\n  }\n  return res;\n}`,
    timeComplexity: "O(n)", spaceComplexity: "O(1)",
  },
  {
    id: "C-AH12", title: "Longest Subarray with Equal 0s and 1s", difficulty: "medium", category: "Arrays & Hashing",
    description: `Given a binary array \`nums\`, return the maximum length of a contiguous subarray with an equal number of 0 and 1.

**Example:**
\`\`\`
Input: nums = [0,1,0]
Output: 2
Explanation: [0,1] or [1,0] has equal counts.
\`\`\``,
    starterCode: {
      javascript: `function findMaxLength(nums) {\n  // Your solution here\n}`,
      python: `def find_max_length(nums):\n    # Your solution here\n    pass`,
      java: `class Solution {\n    public int findMaxLength(int[] nums) {\n        // Your solution here\n        return 0;\n    }\n}`,
      c: `int findMaxLength(int* nums, int numsSize) {\n    // Your solution here\n    return 0;\n}`,
      cpp: `class Solution {\npublic:\n    int findMaxLength(vector<int>& nums) {\n        // Your solution here\n        return 0;\n    }\n};`,
    },
    testCases: [
      { input: [[0,1]], expected: 2 },
      { input: [[0,1,0]], expected: 2 },
      { input: [[0,0,1,0,0,0,1,1]], expected: 6 },
    ],
    hint: "Replace 0 with -1. Find the longest subarray with sum 0 using prefix sums + hash map (store first occurrence of each sum).",
    solution: `function findMaxLength(nums) {\n  const map = { 0: -1 };\n  let sum = 0, max = 0;\n  for (let i = 0; i < nums.length; i++) {\n    sum += nums[i] === 0 ? -1 : 1;\n    if (map[sum] !== undefined) max = Math.max(max, i - map[sum]);\n    else map[sum] = i;\n  }\n  return max;\n}`,
    timeComplexity: "O(n)", spaceComplexity: "O(n)",
  },
  {
    id: "C-AH13", title: "Largest Rectangle in Histogram", difficulty: "hard", category: "Arrays & Hashing",
    description: `Given an array of integers \`heights\` representing the histogram's bar heights where the width of each bar is 1, return the area of the largest rectangle in the histogram.

**Example:**
\`\`\`
Input: heights = [2,1,5,6,2,3]
Output: 10
\`\`\``,
    starterCode: {
      javascript: `function largestRectangleArea(heights) {\n  // Your solution here\n}`,
      python: `def largest_rectangle_area(heights):\n    # Your solution here\n    pass`,
      java: `class Solution {\n    public int largestRectangleArea(int[] heights) {\n        // Your solution here\n        return 0;\n    }\n}`,
      c: `int largestRectangleArea(int* heights, int heightsSize) {\n    // Your solution here\n    return 0;\n}`,
      cpp: `class Solution {\npublic:\n    int largestRectangleArea(vector<int>& heights) {\n        // Your solution here\n        return 0;\n    }\n};`,
    },
    testCases: [
      { input: [[2,1,5,6,2,3]], expected: 10 },
      { input: [[2,4]], expected: 4 },
      { input: [[1]], expected: 1 },
    ],
    hint: "Use a monotonic increasing stack. When a shorter bar is encountered, pop and calculate the area using the popped bar as height. The width spans from the new stack top to the current index.",
    solution: `function largestRectangleArea(heights) {\n  const stack = [];\n  let max = 0;\n  heights = [...heights, 0];\n  for (let i = 0; i < heights.length; i++) {\n    let start = i;\n    while (stack.length && stack[stack.length-1][1] > heights[i]) {\n      const [idx, h] = stack.pop();\n      max = Math.max(max, h * (i - idx));\n      start = idx;\n    }\n    stack.push([start, heights[i]]);\n  }\n  return max;\n}`,
    timeComplexity: "O(n)", spaceComplexity: "O(n)",
  },
  {
    id: "C-AH14", title: "4Sum", difficulty: "hard", category: "Arrays & Hashing",
    description: `Given an integer array \`nums\` and an integer \`target\`, return all unique quadruplets [a,b,c,d] such that a+b+c+d = target.

**Example:**
\`\`\`
Input: nums = [1,0,-1,0,-2,2], target = 0
Output: [[-2,-1,1,2],[-2,0,0,2],[-1,0,0,1]]
\`\`\``,
    starterCode: {
      javascript: `function fourSum(nums, target) {\n  // Your solution here\n}`,
      python: `def four_sum(nums, target):\n    # Your solution here\n    pass`,
      java: `class Solution {\n    public List<List<Integer>> fourSum(int[] nums, int target) {\n        // Your solution here\n        return new ArrayList<>();\n    }\n}`,
      c: `int** fourSum(int* nums, int numsSize, int target, int* returnSize, int** returnColumnSizes) {\n    // Your solution here\n    *returnSize = 0;\n    return NULL;\n}`,
      cpp: `class Solution {\npublic:\n    vector<vector<int>> fourSum(vector<int>& nums, int target) {\n        // Your solution here\n        return {};\n    }\n};`,
    },
    testCases: [
      { input: [[1,0,-1,0,-2,2], 0], expected: [[-2,-1,1,2],[-2,0,0,2],[-1,0,0,1]] },
      { input: [[2,2,2,2,2], 8], expected: [[2,2,2,2]] },
    ],
    hint: "Sort first. Fix two outer pointers i and j, then use two-pointer technique for the remaining two numbers. Skip duplicates at each level.",
    solution: `function fourSum(nums, target) {\n  nums.sort((a,b)=>a-b);\n  const res = [];\n  for (let i = 0; i < nums.length-3; i++) {\n    if (i > 0 && nums[i] === nums[i-1]) continue;\n    for (let j = i+1; j < nums.length-2; j++) {\n      if (j > i+1 && nums[j] === nums[j-1]) continue;\n      let l = j+1, r = nums.length-1;\n      while (l < r) {\n        const s = nums[i]+nums[j]+nums[l]+nums[r];\n        if (s === target) { res.push([nums[i],nums[j],nums[l],nums[r]]); while(l<r&&nums[l]===nums[l+1])l++; while(l<r&&nums[r]===nums[r-1])r--; l++;r--; }\n        else if (s < target) l++; else r--;\n      }\n    }\n  }\n  return res;\n}`,
    timeComplexity: "O(n³)", spaceComplexity: "O(1)",
  },
  {
    id: "C-AH15", title: "Encode and Decode Strings", difficulty: "medium", category: "Arrays & Hashing",
    description: `Design an algorithm to encode a list of strings to a single string, then decode the string back to the original list.

No built-in serialization methods. The encoded string must be transmittable and decodable without additional data.

**Example:**
\`\`\`
Input: ["hello","world"]
Encode → "5#hello5#world"
Decode → ["hello","world"]
\`\`\``,
    starterCode: {
      javascript: `function encode(strs) {\n  // Your solution here — returns a single string\n}\n\nfunction decode(s) {\n  // Your solution here — returns array of strings\n}`,
      python: `def encode(strs):\n    # Your solution here\n    pass\n\ndef decode(s):\n    # Your solution here\n    pass`,
      java: `class Codec {\n    public String encode(List<String> strs) {\n        // Your solution here\n        return "";\n    }\n    public List<String> decode(String s) {\n        // Your solution here\n        return new ArrayList<>();\n    }\n}`,
      c: `// C implementation — use length-prefixed encoding\nchar* encode(char** strs, int strsSize) {\n    // Your solution here\n    return "";\n}`,
      cpp: `class Solution {\npublic:\n    string encode(vector<string>& strs) {\n        // Your solution here\n        return "";\n    }\n    vector<string> decode(string s) {\n        // Your solution here\n        return {};\n    }\n};`,
    },
    testCases: [
      { input: [["hello","world"]], expected: ["hello","world"] },
      { input: [["","a"]], expected: ["","a"] },
      { input: [["hello","#world","5#test"]], expected: ["hello","#world","5#test"] },
    ],
    hint: "Prefix each string with its length followed by a delimiter like '#'. Format: '5#hello5#world'. Decode by reading the length, then skipping the delimiter and reading that many characters.",
    solution: `function encode(strs) {\n  return strs.map(s => s.length + '#' + s).join('');\n}\nfunction decode(s) {\n  const res = []; let i = 0;\n  while (i < s.length) {\n    let j = i;\n    while (s[j] !== '#') j++;\n    const len = parseInt(s.slice(i, j));\n    res.push(s.slice(j+1, j+1+len));\n    i = j+1+len;\n  }\n  return res;\n}`,
    timeComplexity: "O(n·k)", spaceComplexity: "O(n·k)",
  },
  {
    id: "C-AH16", title: "Majority Element (Boyer-Moore)", difficulty: "easy", category: "Arrays & Hashing",
    description: `Given an array \`nums\` of size n, return the majority element (appears more than n/2 times).

Guaranteed to always exist. Solve in **O(n) time** and **O(1) space**.

**Example:**
\`\`\`
Input: nums = [2,2,1,1,1,2,2]
Output: 2
\`\`\``,
    starterCode: {
      javascript: `function majorityElement(nums) {\n  // Your solution here\n}`,
      python: `def majority_element(nums):\n    # Your solution here\n    pass`,
      java: `class Solution {\n    public int majorityElement(int[] nums) {\n        // Your solution here\n        return 0;\n    }\n}`,
      c: `int majorityElement(int* nums, int numsSize) {\n    // Your solution here\n    return 0;\n}`,
      cpp: `class Solution {\npublic:\n    int majorityElement(vector<int>& nums) {\n        // Your solution here\n        return 0;\n    }\n};`,
    },
    testCases: [
      { input: [[3,2,3]], expected: 3 },
      { input: [[2,2,1,1,1,2,2]], expected: 2 },
      { input: [[1]], expected: 1 },
    ],
    hint: "Boyer-Moore Voting: track a candidate and a count. Increment count for same candidate, decrement for different. When count hits 0, change candidate. The survivor is the majority.",
    solution: `function majorityElement(nums) {\n  let candidate = nums[0], count = 1;\n  for (let i = 1; i < nums.length; i++) {\n    if (count === 0) candidate = nums[i];\n    count += nums[i] === candidate ? 1 : -1;\n  }\n  return candidate;\n}`,
    timeComplexity: "O(n)", spaceComplexity: "O(1)",
  },
  {
    id: "C-AH17", title: "Jump Game II (Min Jumps)", difficulty: "medium", category: "Arrays & Hashing",
    description: `You are given a 0-indexed array \`nums\` of n integers. Each element represents the maximum jump length from that position. Return the minimum number of jumps to reach the last index.

**Example:**
\`\`\`
Input: nums = [2,3,1,1,4]
Output: 2
Explanation: Jump 1 step from 0 to 1, then 3 steps to reach 4.
\`\`\``,
    starterCode: {
      javascript: `function jump(nums) {\n  // Your solution here\n}`,
      python: `def jump(nums):\n    # Your solution here\n    pass`,
      java: `class Solution {\n    public int jump(int[] nums) {\n        // Your solution here\n        return 0;\n    }\n}`,
      c: `int jump(int* nums, int numsSize) {\n    // Your solution here\n    return 0;\n}`,
      cpp: `class Solution {\npublic:\n    int jump(vector<int>& nums) {\n        // Your solution here\n        return 0;\n    }\n};`,
    },
    testCases: [
      { input: [[2,3,1,1,4]], expected: 2 },
      { input: [[2,3,0,1,4]], expected: 2 },
      { input: [[1,2,3]], expected: 2 },
    ],
    hint: "Greedy: track current reach (end of current jump), next reach (farthest reachable from current jump), and jump count. When you exhaust current reach, take a jump.",
    solution: `function jump(nums) {\n  let jumps = 0, curEnd = 0, farthest = 0;\n  for (let i = 0; i < nums.length-1; i++) {\n    farthest = Math.max(farthest, i + nums[i]);\n    if (i === curEnd) { jumps++; curEnd = farthest; }\n  }\n  return jumps;\n}`,
    timeComplexity: "O(n)", spaceComplexity: "O(1)",
  },
  {
    id: "C-AH18", title: "Minimum Size Subarray Sum", difficulty: "medium", category: "Arrays & Hashing",
    description: `Given an array of positive integers \`nums\` and a positive integer \`target\`, return the minimal length of a contiguous subarray whose sum is ≥ target. If none exists, return 0.

**Example:**
\`\`\`
Input: target = 7, nums = [2,3,1,2,4,3]
Output: 2
Explanation: [4,3] has sum 7 with length 2.
\`\`\``,
    starterCode: {
      javascript: `function minSubArrayLen(target, nums) {\n  // Your solution here\n}`,
      python: `def min_sub_array_len(target, nums):\n    # Your solution here\n    pass`,
      java: `class Solution {\n    public int minSubArrayLen(int target, int[] nums) {\n        // Your solution here\n        return 0;\n    }\n}`,
      c: `int minSubArrayLen(int target, int* nums, int numsSize) {\n    // Your solution here\n    return 0;\n}`,
      cpp: `class Solution {\npublic:\n    int minSubArrayLen(int target, vector<int>& nums) {\n        // Your solution here\n        return 0;\n    }\n};`,
    },
    testCases: [
      { input: [7, [2,3,1,2,4,3]], expected: 2 },
      { input: [4, [1,4,4]], expected: 1 },
      { input: [11, [1,1,1,1,1,1,1,1]], expected: 0 },
    ],
    hint: "Sliding window: expand right adding nums[r]. When sum ≥ target, shrink from left updating min length. All values positive → shrinking is safe.",
    solution: `function minSubArrayLen(target, nums) {\n  let l = 0, sum = 0, min = Infinity;\n  for (let r = 0; r < nums.length; r++) {\n    sum += nums[r];\n    while (sum >= target) {\n      min = Math.min(min, r - l + 1);\n      sum -= nums[l++];\n    }\n  }\n  return min === Infinity ? 0 : min;\n}`,
    timeComplexity: "O(n)", spaceComplexity: "O(1)",
  },
  {
    id: "C-AH19", title: "Rotate Array", difficulty: "easy", category: "Arrays & Hashing",
    description: `Given an integer array \`nums\`, rotate the array to the right by \`k\` steps in-place with O(1) extra space.

**Example:**
\`\`\`
Input: nums = [1,2,3,4,5,6,7], k = 3
Output: [5,6,7,1,2,3,4]
\`\`\``,
    starterCode: {
      javascript: `function rotate(nums, k) {\n  // Your solution here — modify in place\n}`,
      python: `def rotate(nums, k):\n    # Your solution here — modify in place\n    pass`,
      java: `class Solution {\n    public void rotate(int[] nums, int k) {\n        // Your solution here\n    }\n}`,
      c: `void rotate(int* nums, int numsSize, int k) {\n    // Your solution here\n}`,
      cpp: `class Solution {\npublic:\n    void rotate(vector<int>& nums, int k) {\n        // Your solution here\n    }\n};`,
    },
    testCases: [
      { input: [[1,2,3,4,5,6,7], 3], expected: [5,6,7,1,2,3,4] },
      { input: [[-1,-100,3,99], 2], expected: [3,99,-1,-100] },
    ],
    hint: "Triple-reverse trick: (1) reverse entire array, (2) reverse first k elements, (3) reverse remaining. Remember k = k % n to handle k ≥ n.",
    solution: `function rotate(nums, k) {\n  k %= nums.length;\n  const rev = (l, r) => { while(l<r) { [nums[l],nums[r]]=[nums[r],nums[l]]; l++;r--; } };\n  rev(0, nums.length-1);\n  rev(0, k-1);\n  rev(k, nums.length-1);\n}`,
    timeComplexity: "O(n)", spaceComplexity: "O(1)",
  },
  {
    id: "C-AH20", title: "Meeting Rooms II (Min Rooms)", difficulty: "medium", category: "Arrays & Hashing",
    description: `Given an array of meeting time intervals \`intervals\` where intervals[i] = [start, end], return the minimum number of conference rooms required.

**Example:**
\`\`\`
Input: intervals = [[0,30],[5,10],[15,20]]
Output: 2
\`\`\``,
    starterCode: {
      javascript: `function minMeetingRooms(intervals) {\n  // Your solution here\n}`,
      python: `def min_meeting_rooms(intervals):\n    # Your solution here\n    pass`,
      java: `class Solution {\n    public int minMeetingRooms(int[][] intervals) {\n        // Your solution here\n        return 0;\n    }\n}`,
      c: `int minMeetingRooms(int** intervals, int intervalsSize, int* intervalsColSize) {\n    // Your solution here\n    return 0;\n}`,
      cpp: `class Solution {\npublic:\n    int minMeetingRooms(vector<vector<int>>& intervals) {\n        // Your solution here\n        return 0;\n    }\n};`,
    },
    testCases: [
      { input: [[[0,30],[5,10],[15,20]]], expected: 2 },
      { input: [[[7,10],[2,4]]], expected: 1 },
      { input: [[[1,5],[8,9],[2,6]]], expected: 2 },
    ],
    hint: "Separate start and end times into two sorted arrays. Use two pointers: if next start < next end, need a new room; otherwise, a room is freed. Track max rooms in use.",
    solution: `function minMeetingRooms(intervals) {\n  const starts = intervals.map(i=>i[0]).sort((a,b)=>a-b);\n  const ends = intervals.map(i=>i[1]).sort((a,b)=>a-b);\n  let rooms = 0, maxRooms = 0, e = 0;\n  for (let s = 0; s < starts.length; s++) {\n    if (starts[s] < ends[e]) rooms++;\n    else e++;\n    maxRooms = Math.max(maxRooms, rooms);\n  }\n  return maxRooms;\n}`,
    timeComplexity: "O(n log n)", spaceComplexity: "O(n)",
  },
  {
    id: "C-AH21", title: "Sort Colors (Dutch National Flag)", difficulty: "medium", category: "Arrays & Hashing",
    description: `Given an array \`nums\` with values 0, 1, 2 (representing colors red, white, blue), sort them in-place so that objects of the same color are adjacent.

Use the Dutch National Flag algorithm (one-pass, O(1) space).

**Example:**
\`\`\`
Input: nums = [2,0,2,1,1,0]
Output: [0,0,1,1,2,2]
\`\`\``,
    starterCode: {
      javascript: `function sortColors(nums) {\n  // Your solution here — in place, one pass\n}`,
      python: `def sort_colors(nums):\n    # Your solution here — in place, one pass\n    pass`,
      java: `class Solution {\n    public void sortColors(int[] nums) {\n        // Your solution here\n    }\n}`,
      c: `void sortColors(int* nums, int numsSize) {\n    // Your solution here\n}`,
      cpp: `class Solution {\npublic:\n    void sortColors(vector<int>& nums) {\n        // Your solution here\n    }\n};`,
    },
    testCases: [
      { input: [[2,0,2,1,1,0]], expected: [0,0,1,1,2,2] },
      { input: [[2,0,1]], expected: [0,1,2] },
      { input: [[0]], expected: [0] },
    ],
    hint: "Three pointers: lo (next 0 position), mid (current), hi (next 2 position). If nums[mid]=0, swap with lo, advance both. If =2, swap with hi, decrement hi. If =1, advance mid.",
    solution: `function sortColors(nums) {\n  let lo = 0, mid = 0, hi = nums.length-1;\n  while (mid <= hi) {\n    if (nums[mid] === 0) { [nums[lo],nums[mid]]=[nums[mid],nums[lo]]; lo++; mid++; }\n    else if (nums[mid] === 2) { [nums[mid],nums[hi]]=[nums[hi],nums[mid]]; hi--; }\n    else mid++;\n  }\n}`,
    timeComplexity: "O(n)", spaceComplexity: "O(1)",
  },
  {
    id: "C-AH22", title: "Merge Intervals", difficulty: "medium", category: "Arrays & Hashing",
    description: `Given an array of intervals where intervals[i] = [start, end], merge all overlapping intervals and return the resulting array.

**Example:**
\`\`\`
Input: intervals = [[1,3],[2,6],[8,10],[15,18]]
Output: [[1,6],[8,10],[15,18]]
\`\`\``,
    starterCode: {
      javascript: `function merge(intervals) {\n  // Your solution here\n}`,
      python: `def merge(intervals):\n    # Your solution here\n    pass`,
      java: `class Solution {\n    public int[][] merge(int[][] intervals) {\n        // Your solution here\n        return new int[][]{};\n    }\n}`,
      c: `int** merge(int** intervals, int intervalsSize, int* intervalsColSize, int* returnSize, int** returnColumnSizes) {\n    // Your solution here\n    *returnSize = 0;\n    return NULL;\n}`,
      cpp: `class Solution {\npublic:\n    vector<vector<int>> merge(vector<vector<int>>& intervals) {\n        // Your solution here\n        return {};\n    }\n};`,
    },
    testCases: [
      { input: [[[1,3],[2,6],[8,10],[15,18]]], expected: [[1,6],[8,10],[15,18]] },
      { input: [[[1,4],[4,5]]], expected: [[1,5]] },
      { input: [[[1,4],[2,3]]], expected: [[1,4]] },
    ],
    hint: "Sort by start time. Iterate: if current start ≤ last merged end, merge by extending the end. Otherwise, add a new interval.",
    solution: `function merge(intervals) {\n  intervals.sort((a,b)=>a[0]-b[0]);\n  const res = [intervals[0]];\n  for (let i = 1; i < intervals.length; i++) {\n    const last = res[res.length-1];\n    if (intervals[i][0] <= last[1]) last[1] = Math.max(last[1], intervals[i][1]);\n    else res.push(intervals[i]);\n  }\n  return res;\n}`,
    timeComplexity: "O(n log n)", spaceComplexity: "O(n)",
  },
  {
    id: "C-AH23", title: "Top K Frequent Elements", difficulty: "medium", category: "Arrays & Hashing",
    description: `Given an integer array \`nums\` and an integer \`k\`, return the \`k\` most frequent elements. You may return the answer in any order.

Time complexity must be better than O(n log n).

**Example:**
\`\`\`
Input: nums = [1,1,1,2,2,3], k = 2
Output: [1,2]
\`\`\``,
    starterCode: {
      javascript: `function topKFrequent(nums, k) {\n  // Your solution here\n}`,
      python: `def top_k_frequent(nums, k):\n    # Your solution here\n    pass`,
      java: `class Solution {\n    public int[] topKFrequent(int[] nums, int k) {\n        // Your solution here\n        return new int[]{};\n    }\n}`,
      c: `int* topKFrequent(int* nums, int numsSize, int k, int* returnSize) {\n    *returnSize = k;\n    int* result = (int*)malloc(k * sizeof(int));\n    // Your solution here\n    return result;\n}`,
      cpp: `class Solution {\npublic:\n    vector<int> topKFrequent(vector<int>& nums, int k) {\n        // Your solution here\n        return {};\n    }\n};`,
    },
    testCases: [
      { input: [[1,1,1,2,2,3], 2], expected: [1,2] },
      { input: [[1], 1], expected: [1] },
      { input: [[1,2], 2], expected: [1,2] },
    ],
    hint: "Bucket sort: frequency map first, then an array of buckets where index = frequency. Collect from highest frequency bucket down to get top k.",
    solution: `function topKFrequent(nums, k) {\n  const freq = {};\n  for (const n of nums) freq[n] = (freq[n]||0)+1;\n  const buckets = Array.from({length:nums.length+1}, ()=>[]);\n  for (const [n, f] of Object.entries(freq)) buckets[f].push(+n);\n  const res = [];\n  for (let i = buckets.length-1; i >= 0 && res.length < k; i--) res.push(...buckets[i]);\n  return res.slice(0,k);\n}`,
    timeComplexity: "O(n)", spaceComplexity: "O(n)",
  },
  {
    id: "C-AH24", title: "Maximum XOR of Two Numbers", difficulty: "hard", category: "Arrays & Hashing",
    description: `Given an integer array \`nums\`, return the maximum result of \`nums[i] XOR nums[j]\` where 0 ≤ i ≤ j < n.

**Example:**
\`\`\`
Input: nums = [3,10,5,25,2,8]
Output: 28
Explanation: 5 XOR 25 = 28
\`\`\``,
    starterCode: {
      javascript: `function findMaximumXOR(nums) {\n  // Your solution here\n}`,
      python: `def find_maximum_xor(nums):\n    # Your solution here\n    pass`,
      java: `class Solution {\n    public int findMaximumXOR(int[] nums) {\n        // Your solution here\n        return 0;\n    }\n}`,
      c: `int findMaximumXOR(int* nums, int numsSize) {\n    // Your solution here\n    return 0;\n}`,
      cpp: `class Solution {\npublic:\n    int findMaximumXOR(vector<int>& nums) {\n        // Your solution here\n        return 0;\n    }\n};`,
    },
    testCases: [
      { input: [[3,10,5,25,2,8]], expected: 28 },
      { input: [[14,70,53,83,49,91,36,80,92,51,66,70]], expected: 127 },
      { input: [[0]], expected: 0 },
    ],
    hint: "Build a binary Trie of all numbers. For each number, greedily traverse the trie choosing the opposite bit at each level to maximize XOR.",
    solution: `function findMaximumXOR(nums) {\n  let max = 0, mask = 0;\n  for (let i = 31; i >= 0; i--) {\n    mask |= (1<<i);\n    const prefixes = new Set(nums.map(n => n & mask));\n    const best = max | (1<<i);\n    for (const p of prefixes) if (prefixes.has(best ^ p)) { max = best; break; }\n  }\n  return max;\n}`,
    timeComplexity: "O(n log max)", spaceComplexity: "O(n)",
  },
  {
    id: "C-AH25", title: "Count Inversions (Modified Merge Sort)", difficulty: "hard", category: "Arrays & Hashing",
    description: `Given an array \`nums\`, count the number of inversions — pairs (i, j) where i < j but nums[i] > nums[j].

**Example:**
\`\`\`
Input: nums = [2,4,1,3,5]
Output: 3
Explanation: (2,1), (4,1), (4,3) are inversions.
\`\`\``,
    starterCode: {
      javascript: `function countInversions(nums) {\n  // Your solution here\n}`,
      python: `def count_inversions(nums):\n    # Your solution here\n    pass`,
      java: `class Solution {\n    public long countInversions(int[] nums) {\n        // Your solution here\n        return 0;\n    }\n}`,
      c: `long long countInversions(int* nums, int numsSize) {\n    // Your solution here\n    return 0;\n}`,
      cpp: `class Solution {\npublic:\n    long long countInversions(vector<int>& nums) {\n        // Your solution here\n        return 0;\n    }\n};`,
    },
    testCases: [
      { input: [[2,4,1,3,5]], expected: 3 },
      { input: [[1,2,3,4,5]], expected: 0 },
      { input: [[5,4,3,2,1]], expected: 10 },
    ],
    hint: "Modified merge sort: during the merge step, whenever you pick an element from the right half over the left, all remaining left-half elements form inversions with it. Count them.",
    solution: `function countInversions(nums) {\n  let count = 0;\n  function mergeSort(arr) {\n    if (arr.length <= 1) return arr;\n    const mid = Math.floor(arr.length/2);\n    const left = mergeSort(arr.slice(0,mid));\n    const right = mergeSort(arr.slice(mid));\n    const merged = [];\n    let i=0, j=0;\n    while (i<left.length && j<right.length) {\n      if (left[i] <= right[j]) merged.push(left[i++]);\n      else { count += left.length-i; merged.push(right[j++]); }\n    }\n    return merged.concat(left.slice(i)).concat(right.slice(j));\n  }\n  mergeSort(nums);\n  return count;\n}`,
    timeComplexity: "O(n log n)", spaceComplexity: "O(n)",
  },
];
