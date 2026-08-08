// ============================================================
// CODING CHALLENGES — Strings, Bit Manipulation & Advanced (25 challenges)
// ============================================================

export const ADVANCED_CHALLENGES = [
  // ========== STRINGS ==========
  {
    id: "C-ST01", title: "Longest Substring Without Repeating", difficulty: "medium", category: "Strings",
    description: `Given a string s, find the length of the longest substring without repeating characters.

**Example:**
\`\`\`
Input: s = "abcabcbb"
Output: 3 ("abc")
\`\`\``,
    starterCode: {
      javascript: `function lengthOfLongestSubstring(s) {\n  // Your solution here\n}`,
      python: `def length_of_longest_substring(s):\n    # Your solution here\n    pass`,
      java: `class Solution {\n    public int lengthOfLongestSubstring(String s) {\n        // Your solution here\n        return 0;\n    }\n}`,
      c: `int lengthOfLongestSubstring(char* s) {\n    // Your solution here\n    return 0;\n}`,
      cpp: `class Solution {\npublic:\n    int lengthOfLongestSubstring(string s) {\n        // Your solution here\n        return 0;\n    }\n};`,
    },
    testCases: [
      { input: ["abcabcbb"], expected: 3 },
      { input: ["bbbbb"], expected: 1 },
      { input: ["pwwkew"], expected: 3 },
    ],
    hint: "Sliding window with a set. Expand right; if char in set, shrink left until removed. Track max window size.",
    solution: `function lengthOfLongestSubstring(s) {\n  const set=new Set(); let l=0,max=0;\n  for(let r=0;r<s.length;r++){\n    while(set.has(s[r])){set.delete(s[l++]);}\n    set.add(s[r]); max=Math.max(max,r-l+1);\n  }\n  return max;\n}`,
    timeComplexity: "O(n)", spaceComplexity: "O(min(n,Σ))",
  },
  {
    id: "C-ST02", title: "Minimum Window Substring", difficulty: "hard", category: "Strings",
    description: `Given strings s and t, return the minimum window in s which contains all characters of t. Return "" if impossible.

**Example:**
\`\`\`
Input: s = "ADOBECODEBANC", t = "ABC"
Output: "BANC"
\`\`\``,
    starterCode: {
      javascript: `function minWindow(s, t) {\n  // Your solution here\n}`,
      python: `def min_window(s, t):\n    # Your solution here\n    pass`,
      java: `class Solution {\n    public String minWindow(String s, String t) {\n        // Your solution here\n        return "";\n    }\n}`,
      c: `char* minWindow(char* s, char* t) {\n    // Your solution here\n    return "";\n}`,
      cpp: `class Solution {\npublic:\n    string minWindow(string s, string t) {\n        // Your solution here\n        return "";\n    }\n};`,
    },
    testCases: [
      { input: ["ADOBECODEBANC","ABC"], expected: "BANC" },
      { input: ["a","a"], expected: "a" },
      { input: ["a","aa"], expected: "" },
    ],
    hint: "Sliding window: expand right until t covered (track 'have'/'need' counts). Then shrink left to minimize while maintaining coverage.",
    solution: `function minWindow(s, t) {\n  const need={}, window={};\n  for(const c of t) need[c]=(need[c]||0)+1;\n  let have=0, needed=Object.keys(need).length;\n  let [l,res,resLen]=[0,[-1,-1],Infinity];\n  for(let r=0;r<s.length;r++){\n    const c=s[r]; window[c]=(window[c]||0)+1;\n    if(need[c]&&window[c]===need[c]) have++;\n    while(have===needed){\n      if(r-l+1<resLen){resLen=r-l+1;res=[l,r];}\n      window[s[l]]--; if(need[s[l]]&&window[s[l]]<need[s[l]])have--; l++;\n    }\n  }\n  return resLen===Infinity?'':s.slice(res[0],res[1]+1);\n}`,
    timeComplexity: "O(|s|+|t|)", spaceComplexity: "O(|s|+|t|)",
  },
  {
    id: "C-ST03", title: "Longest Palindromic Substring (Manacher's)", difficulty: "hard", category: "Strings",
    description: `Given a string s, return the longest palindromic substring.

**Bonus:** Implement Manacher's algorithm for O(n) time.

**Example:**
\`\`\`
Input: s = "babad"
Output: "bab" (or "aba")
\`\`\``,
    starterCode: {
      javascript: `function longestPalindrome(s) {\n  // Your solution here (O(n) preferred)\n}`,
      python: `def longest_palindrome(s):\n    # Your solution here (O(n) preferred)\n    pass`,
      java: `class Solution {\n    public String longestPalindrome(String s) {\n        // Your solution here\n        return "";\n    }\n}`,
      c: `char* longestPalindrome(char* s) {\n    // Your solution here\n    return "";\n}`,
      cpp: `class Solution {\npublic:\n    string longestPalindrome(string s) {\n        // Your solution here\n        return "";\n    }\n};`,
    },
    testCases: [
      { input: ["babad"], expected: "bab" },
      { input: ["cbbd"], expected: "bb" },
      { input: ["a"], expected: "a" },
    ],
    hint: "Expand-around-center O(n²): for each center (and between-character center), expand while palindrome. Track max. Or use Manacher's O(n).",
    solution: `function longestPalindrome(s) {\n  let res='', resLen=0;\n  function expand(l, r){\n    while(l>=0&&r<s.length&&s[l]===s[r]){l--;r++;}\n    if(r-l-1>resLen){resLen=r-l-1;res=s.slice(l+1,r);}\n  }\n  for(let i=0;i<s.length;i++){expand(i,i);expand(i,i+1);}\n  return res;\n}`,
    timeComplexity: "O(n²)", spaceComplexity: "O(1)",
  },
  {
    id: "C-ST04", title: "Group Anagrams", difficulty: "medium", category: "Strings",
    description: `Given an array of strings strs, group the anagrams together. Return the groups in any order.

**Example:**
\`\`\`
Input: strs = ["eat","tea","tan","ate","nat","bat"]
Output: [["bat"],["nat","tan"],["ate","eat","tea"]]
\`\`\``,
    starterCode: {
      javascript: `function groupAnagrams(strs) {\n  // Your solution here\n}`,
      python: `def group_anagrams(strs):\n    # Your solution here\n    pass`,
      java: `class Solution {\n    public List<List<String>> groupAnagrams(String[] strs) {\n        // Your solution here\n        return new ArrayList<>();\n    }\n}`,
      c: `char*** groupAnagrams(char** strs, int strsSize, int* returnSize, int** returnColumnSizes) {\n    // Your solution here\n    *returnSize = 0; return NULL;\n}`,
      cpp: `class Solution {\npublic:\n    vector<vector<string>> groupAnagrams(vector<string>& strs) {\n        // Your solution here\n        return {};\n    }\n};`,
    },
    testCases: [
      { input: [["eat","tea","tan","ate","nat","bat"]], expected: [["bat"],["nat","tan"],["ate","eat","tea"]] },
      { input: [[""]], expected: [[""]] },
      { input: [["a"]], expected: [["a"]] },
    ],
    hint: "Use sorted string or 26-char count as hash map key. Group strings with identical keys. Character count key is O(k) not O(k log k).",
    solution: `function groupAnagrams(strs) {\n  const map={};\n  for(const s of strs){\n    const key=s.split('').sort().join('');\n    map[key]?map[key].push(s):(map[key]=[s]);\n  }\n  return Object.values(map);\n}`,
    timeComplexity: "O(n·k log k)", spaceComplexity: "O(n·k)",
  },
  {
    id: "C-ST05", title: "Count Palindromic Substrings", difficulty: "medium", category: "Strings",
    description: `Given a string s, return the number of palindromic substrings.

A substring is a contiguous sequence of characters.

**Example:**
\`\`\`
Input: s = "aaa"
Output: 6 ("a","a","a","aa","aa","aaa")
\`\`\``,
    starterCode: {
      javascript: `function countSubstrings(s) {\n  // Your solution here\n}`,
      python: `def count_substrings(s):\n    # Your solution here\n    pass`,
      java: `class Solution {\n    public int countSubstrings(String s) {\n        // Your solution here\n        return 0;\n    }\n}`,
      c: `int countSubstrings(char* s) {\n    // Your solution here\n    return 0;\n}`,
      cpp: `class Solution {\npublic:\n    int countSubstrings(string s) {\n        // Your solution here\n        return 0;\n    }\n};`,
    },
    testCases: [
      { input: ["abc"], expected: 3 },
      { input: ["aaa"], expected: 6 },
      { input: ["abba"], expected: 6 },
    ],
    hint: "Expand-around-center: for each center (odd and even), count expansions. Each successful expansion = 1 palindrome.",
    solution: `function countSubstrings(s) {\n  let count=0;\n  function expand(l, r){ while(l>=0&&r<s.length&&s[l]===s[r]){count++;l--;r++;} }\n  for(let i=0;i<s.length;i++){expand(i,i);expand(i,i+1);}\n  return count;\n}`,
    timeComplexity: "O(n²)", spaceComplexity: "O(1)",
  },
  {
    id: "C-ST06", title: "Implement strStr() / KMP", difficulty: "medium", category: "Strings",
    description: `Given two strings haystack and needle, return the index of the first occurrence of needle in haystack, or -1 if not found.

**Implement KMP** for O(n+m) time.

**Example:**
\`\`\`
Input: haystack = "sadbutsad", needle = "sad"
Output: 0
\`\`\``,
    starterCode: {
      javascript: `function strStr(haystack, needle) {\n  // Implement KMP O(n+m)\n}`,
      python: `def str_str(haystack, needle):\n    # Implement KMP O(n+m)\n    pass`,
      java: `class Solution {\n    public int strStr(String haystack, String needle) {\n        // Implement KMP O(n+m)\n        return -1;\n    }\n}`,
      c: `int strStr(char* haystack, char* needle) {\n    // Implement KMP O(n+m)\n    return -1;\n}`,
      cpp: `class Solution {\npublic:\n    int strStr(string haystack, string needle) {\n        // Implement KMP O(n+m)\n        return -1;\n    }\n};`,
    },
    testCases: [
      { input: ["sadbutsad","sad"], expected: 0 },
      { input: ["leetcode","leeto"], expected: -1 },
      { input: ["hello","ll"], expected: 2 },
    ],
    hint: "KMP: build failure function (lps array) for needle. Use it during search to skip redundant comparisons. O(m) build + O(n) search.",
    solution: `function strStr(haystack, needle) {\n  if(!needle.length) return 0;\n  const lps=new Array(needle.length).fill(0);\n  let len=0,i=1;\n  while(i<needle.length){\n    if(needle[i]===needle[len]){lps[i++]=++len;}\n    else if(len){len=lps[len-1];}else{lps[i++]=0;}\n  }\n  let j=0;\n  for(let i=0;i<haystack.length;){\n    if(haystack[i]===needle[j]){i++;j++;}\n    if(j===needle.length) return i-j;\n    else if(i<haystack.length&&haystack[i]!==needle[j])\n      j?j=lps[j-1]:i++;\n  }\n  return -1;\n}`,
    timeComplexity: "O(n+m)", spaceComplexity: "O(m)",
  },
  {
    id: "C-ST07", title: "Palindrome Pairs", difficulty: "hard", category: "Strings",
    description: `Given a list of unique strings words, return all pairs (i,j) where words[i] + words[j] is a palindrome.

**Example:**
\`\`\`
Input: words = ["abcd","dcba","lls","s","sssll"]
Output: [[0,1],[1,0],[3,2],[2,4]]
\`\`\``,
    starterCode: {
      javascript: `function palindromePairs(words) {\n  // Your solution here\n}`,
      python: `def palindrome_pairs(words):\n    # Your solution here\n    pass`,
      java: `class Solution {\n    public List<List<Integer>> palindromePairs(String[] words) {\n        // Your solution here\n        return new ArrayList<>();\n    }\n}`,
      c: `int** palindromePairs(char** words, int wordsSize, int* returnSize, int** returnColumnSizes) {\n    *returnSize=0; return NULL;\n}`,
      cpp: `class Solution {\npublic:\n    vector<vector<int>> palindromePairs(vector<string>& words) {\n        // Your solution here\n        return {};\n    }\n};`,
    },
    testCases: [
      { input: [["abcd","dcba","lls","s","sssll"]], expected: [[0,1],[1,0],[3,2],[2,4]] },
      { input: [["bat","tab","cat"]], expected: [[0,1],[1,0]] },
    ],
    hint: "Hash map: word→index. For each word, check: (1) if reverse exists → pair. (2) For each split: if prefix is palindrome and reverse(suffix) exists → pair. (3) If suffix is palindrome and reverse(prefix) exists → pair.",
    solution: `function palindromePairs(words) {\n  const map=new Map();\n  words.forEach((w,i)=>map.set(w,i));\n  const isPalin=s=>{let l=0,r=s.length-1;while(l<r)if(s[l++]!==s[r--])return false;return true;}\n  const res=[];\n  for(let i=0;i<words.length;i++){\n    const w=words[i];\n    for(let j=0;j<=w.length;j++){\n      const pre=w.slice(0,j),suf=w.slice(j);\n      if(isPalin(pre)){const rev=suf.split('').reverse().join('');if(map.has(rev)&&map.get(rev)!==i)res.push([map.get(rev),i]);}\n      if(j>0&&isPalin(suf)){const rev=pre.split('').reverse().join('');if(map.has(rev)&&map.get(rev)!==i)res.push([i,map.get(rev)]);}\n    }\n  }\n  return res;\n}`,
    timeComplexity: "O(n·k²)", spaceComplexity: "O(n·k)",
  },
  // ========== BIT MANIPULATION ==========
  {
    id: "C-BM01", title: "Number of 1 Bits (Hamming Weight)", difficulty: "easy", category: "Bit Manipulation",
    description: `Write a function that takes an unsigned integer and returns the number of '1' bits (Hamming weight).

**Example:**
\`\`\`
Input: n = 11 (binary: 1011)
Output: 3
\`\`\``,
    starterCode: {
      javascript: `function hammingWeight(n) {\n  // Your solution here\n}`,
      python: `def hamming_weight(n):\n    # Your solution here\n    pass`,
      java: `class Solution {\n    public int hammingWeight(int n) {\n        // Your solution here\n        return 0;\n    }\n}`,
      c: `int hammingWeight(uint32_t n) {\n    // Your solution here\n    return 0;\n}`,
      cpp: `class Solution {\npublic:\n    int hammingWeight(uint32_t n) {\n        // Your solution here\n        return 0;\n    }\n};`,
    },
    testCases: [
      { input: [11], expected: 3 },
      { input: [128], expected: 1 },
      { input: [4294967293], expected: 31 },
    ],
    hint: "Brian Kernighan's trick: n &= (n-1) clears the lowest set bit. Count how many times until n=0.",
    solution: `function hammingWeight(n) {\n  let count = 0;\n  while (n) { n &= (n - 1); count++; }\n  return count;\n}`,
    timeComplexity: "O(popcount)", spaceComplexity: "O(1)",
  },
  {
    id: "C-BM02", title: "Counting Bits (0 to n)", difficulty: "easy", category: "Bit Manipulation",
    description: `Given an integer n, return an array ans of length n+1 such that ans[i] is the number of 1's in the binary representation of i.

**Example:**
\`\`\`
Input: n = 5
Output: [0,1,1,2,1,2]
\`\`\``,
    starterCode: {
      javascript: `function countBits(n) {\n  // Your solution here — O(n) DP approach preferred\n}`,
      python: `def count_bits(n):\n    # Your solution here — O(n) DP approach preferred\n    pass`,
      java: `class Solution {\n    public int[] countBits(int n) {\n        // Your solution here\n        return new int[]{};\n    }\n}`,
      c: `int* countBits(int n, int* returnSize) {\n    *returnSize = n+1;\n    int* result = (int*)malloc((n+1) * sizeof(int));\n    // Your solution here\n    return result;\n}`,
      cpp: `class Solution {\npublic:\n    vector<int> countBits(int n) {\n        // Your solution here\n        return {};\n    }\n};`,
    },
    testCases: [
      { input: [2], expected: [0,1,1] },
      { input: [5], expected: [0,1,1,2,1,2] },
    ],
    hint: "DP: dp[i] = dp[i >> 1] + (i & 1). The number of 1s in i = number of 1s in i/2 + the last bit of i.",
    solution: `function countBits(n) {\n  const dp = new Array(n+1).fill(0);\n  for (let i = 1; i <= n; i++) dp[i] = dp[i >> 1] + (i & 1);\n  return dp;\n}`,
    timeComplexity: "O(n)", spaceComplexity: "O(n)",
  },
  {
    id: "C-BM03", title: "Single Number (XOR)", difficulty: "easy", category: "Bit Manipulation",
    description: `Given a non-empty array of integers where every element appears twice except one, find that single element.

Solve in **O(n) time** and **O(1) space**.

**Example:**
\`\`\`
Input: nums = [4,1,2,1,2]
Output: 4
\`\`\``,
    starterCode: {
      javascript: `function singleNumber(nums) {\n  // Your solution here\n}`,
      python: `def single_number(nums):\n    # Your solution here\n    pass`,
      java: `class Solution {\n    public int singleNumber(int[] nums) {\n        // Your solution here\n        return 0;\n    }\n}`,
      c: `int singleNumber(int* nums, int numsSize) {\n    // Your solution here\n    return 0;\n}`,
      cpp: `class Solution {\npublic:\n    int singleNumber(vector<int>& nums) {\n        // Your solution here\n        return 0;\n    }\n};`,
    },
    testCases: [
      { input: [[2,2,1]], expected: 1 },
      { input: [[4,1,2,1,2]], expected: 4 },
      { input: [[1]], expected: 1 },
    ],
    hint: "XOR all numbers. Pairs cancel (a XOR a = 0). Only the unique number remains (x XOR 0 = x).",
    solution: `function singleNumber(nums) {\n  return nums.reduce((acc, n) => acc ^ n, 0);\n}`,
    timeComplexity: "O(n)", spaceComplexity: "O(1)",
  },
  {
    id: "C-BM04", title: "Reverse Bits", difficulty: "easy", category: "Bit Manipulation",
    description: `Reverse the bits of a 32-bit unsigned integer.

**Example:**
\`\`\`
Input: n = 43261596 (binary: 00000010100101000001111010011100)
Output: 964176192 (binary: 00111001011110000010100101000000)
\`\`\``,
    starterCode: {
      javascript: `function reverseBits(n) {\n  // Your solution here\n}`,
      python: `def reverse_bits(n):\n    # Your solution here\n    pass`,
      java: `class Solution {\n    public int reverseBits(int n) {\n        // Your solution here\n        return 0;\n    }\n}`,
      c: `uint32_t reverseBits(uint32_t n) {\n    // Your solution here\n    return 0;\n}`,
      cpp: `class Solution {\npublic:\n    uint32_t reverseBits(uint32_t n) {\n        // Your solution here\n        return 0;\n    }\n};`,
    },
    testCases: [
      { input: [43261596], expected: 964176192 },
      { input: [4294967293], expected: 3221225471 },
    ],
    hint: "Loop 32 times: extract the last bit of n (n & 1), add it to result by left-shifting result and OR-ing. Right-shift n each iteration.",
    solution: `function reverseBits(n) {\n  let result = 0;\n  for (let i = 0; i < 32; i++) {\n    result = (result << 1) | (n & 1);\n    n >>>= 1;\n  }\n  return result >>> 0;\n}`,
    timeComplexity: "O(1)", spaceComplexity: "O(1)",
  },
  {
    id: "C-BM05", title: "Missing Number (XOR + Math)", difficulty: "easy", category: "Bit Manipulation",
    description: `Given an array nums containing n distinct numbers in the range [0,n], return the one that is missing.

Solve in O(n) time and O(1) space.

**Example:**
\`\`\`
Input: nums = [3,0,1]
Output: 2
\`\`\``,
    starterCode: {
      javascript: `function missingNumber(nums) {\n  // Your solution here\n}`,
      python: `def missing_number(nums):\n    # Your solution here\n    pass`,
      java: `class Solution {\n    public int missingNumber(int[] nums) {\n        // Your solution here\n        return 0;\n    }\n}`,
      c: `int missingNumber(int* nums, int numsSize) {\n    // Your solution here\n    return 0;\n}`,
      cpp: `class Solution {\npublic:\n    int missingNumber(vector<int>& nums) {\n        // Your solution here\n        return 0;\n    }\n};`,
    },
    testCases: [
      { input: [[3,0,1]], expected: 2 },
      { input: [[0,1]], expected: 2 },
      { input: [[9,6,4,2,3,5,7,0,1]], expected: 8 },
    ],
    hint: "XOR approach: XOR all indices 0..n with all array values. Everything cancels except the missing number. Or: expected sum n*(n+1)/2 minus actual sum.",
    solution: `function missingNumber(nums) {\n  let result = nums.length;\n  for (let i = 0; i < nums.length; i++) result ^= i ^ nums[i];\n  return result;\n}`,
    timeComplexity: "O(n)", spaceComplexity: "O(1)",
  },
  {
    id: "C-BM06", title: "Sum of Two Integers (No + operator)", difficulty: "medium", category: "Bit Manipulation",
    description: `Given two integers a and b, return their sum without using the + or - operators.

**Example:**
\`\`\`
Input: a = 1, b = 2
Output: 3
\`\`\``,
    starterCode: {
      javascript: `function getSum(a, b) {\n  // Your solution here — use only bitwise operations\n}`,
      python: `def get_sum(a, b):\n    # Your solution here — use only bitwise operations\n    pass`,
      java: `class Solution {\n    public int getSum(int a, int b) {\n        // Your solution here\n        return 0;\n    }\n}`,
      c: `int getSum(int a, int b) {\n    // Your solution here\n    return 0;\n}`,
      cpp: `class Solution {\npublic:\n    int getSum(int a, int b) {\n        // Your solution here\n        return 0;\n    }\n};`,
    },
    testCases: [
      { input: [1, 2], expected: 3 },
      { input: [-2, 3], expected: 1 },
      { input: [0, 0], expected: 0 },
    ],
    hint: "XOR gives sum without carry. AND shifted left gives the carry. Repeat until no carry. In JS, use 32-bit mask to handle negatives.",
    solution: `function getSum(a, b) {\n  while (b !== 0) {\n    const carry = (a & b) << 1;\n    a = a ^ b;\n    b = carry;\n  }\n  return a;\n}`,
    timeComplexity: "O(1)", spaceComplexity: "O(1)",
  },
  {
    id: "C-BM07", title: "Power of Two", difficulty: "easy", category: "Bit Manipulation",
    description: `Given an integer n, return true if it is a power of two.

**Example:**
\`\`\`
Input: n = 16
Output: true

Input: n = 3
Output: false
\`\`\``,
    starterCode: {
      javascript: `function isPowerOfTwo(n) {\n  // Your solution here — O(1) bit trick\n}`,
      python: `def is_power_of_two(n):\n    # Your solution here — O(1) bit trick\n    pass`,
      java: `class Solution {\n    public boolean isPowerOfTwo(int n) {\n        // Your solution here\n        return false;\n    }\n}`,
      c: `bool isPowerOfTwo(int n) {\n    // Your solution here\n    return false;\n}`,
      cpp: `class Solution {\npublic:\n    bool isPowerOfTwo(int n) {\n        // Your solution here\n        return false;\n    }\n};`,
    },
    testCases: [
      { input: [1], expected: true },
      { input: [16], expected: true },
      { input: [3], expected: false },
    ],
    hint: "Powers of 2 have exactly one set bit. n & (n-1) clears the lowest set bit. If result is 0 and n > 0, it's a power of 2.",
    solution: `function isPowerOfTwo(n) {\n  return n > 0 && (n & (n - 1)) === 0;\n}`,
    timeComplexity: "O(1)", spaceComplexity: "O(1)",
  },
  // ========== ADVANCED PROBLEMS ==========
  {
    id: "C-ADV01", title: "Median of Two Sorted Arrays", difficulty: "hard", category: "Binary Search",
    description: `Given two sorted arrays nums1 and nums2 of size m and n, return the median of the two sorted arrays.

Overall runtime complexity must be **O(log(min(m,n)))**.

**Example:**
\`\`\`
Input: nums1 = [1,3], nums2 = [2]
Output: 2.0
\`\`\``,
    starterCode: {
      javascript: `function findMedianSortedArrays(nums1, nums2) {\n  // Your solution here — O(log min(m,n))\n}`,
      python: `def find_median_sorted_arrays(nums1, nums2):\n    # Your solution here — O(log min(m,n))\n    pass`,
      java: `class Solution {\n    public double findMedianSortedArrays(int[] nums1, int[] nums2) {\n        // Your solution here\n        return 0.0;\n    }\n}`,
      c: `double findMedianSortedArrays(int* nums1, int nums1Size, int* nums2, int nums2Size) {\n    // Your solution here\n    return 0.0;\n}`,
      cpp: `class Solution {\npublic:\n    double findMedianSortedArrays(vector<int>& nums1, vector<int>& nums2) {\n        // Your solution here\n        return 0.0;\n    }\n};`,
    },
    testCases: [
      { input: [[1,3],[2]], expected: 2.0 },
      { input: [[1,2],[3,4]], expected: 2.5 },
      { input: [[0,0],[0,0]], expected: 0.0 },
    ],
    hint: "Binary search on the smaller array's partition. Ensure left halves of both arrays form the lower median half. Check: maxLeft1 ≤ minRight2 and maxLeft2 ≤ minRight1.",
    solution: `function findMedianSortedArrays(nums1, nums2) {\n  if(nums1.length>nums2.length)[nums1,nums2]=[nums2,nums1];\n  const m=nums1.length,n=nums2.length;\n  let lo=0,hi=m;\n  while(lo<=hi){\n    const px=Math.floor((lo+hi)/2), py=Math.floor((m+n+1)/2)-px;\n    const maxL1=px===0?-Infinity:nums1[px-1], minR1=px===m?Infinity:nums1[px];\n    const maxL2=py===0?-Infinity:nums2[py-1], minR2=py===n?Infinity:nums2[py];\n    if(maxL1<=minR2&&maxL2<=minR1){\n      if((m+n)%2===0) return(Math.max(maxL1,maxL2)+Math.min(minR1,minR2))/2;\n      return Math.max(maxL1,maxL2);\n    } else if(maxL1>minR2) hi=px-1; else lo=px+1;\n  }\n}`,
    timeComplexity: "O(log(min(m,n)))", spaceComplexity: "O(1)",
  },
  {
    id: "C-ADV02", title: "Sliding Window Maximum (Deque)", difficulty: "hard", category: "Sliding Window",
    description: `This is a classic test of monotonic deque mastery.

Given nums = [1,-1] and k = 1, the sliding window maximum should return [1,-1].

Extend this to handle k = 2 and larger windows efficiently.

**Full problem:** nums = [1,3,-1,-3,5,3,6,7], k = 3 → [3,3,5,5,6,7]`,
    starterCode: {
      javascript: `// Implement from scratch without using built-in sort in the window\nfunction maxSlidingWindowDeque(nums, k) {\n  // Use a monotonic deque\n}`,
      python: `from collections import deque\ndef max_sliding_window_deque(nums, k):\n    # Use a monotonic deque\n    pass`,
      java: `class Solution {\n    public int[] maxSlidingWindow(int[] nums, int k) {\n        // Use ArrayDeque\n        return new int[]{};\n    }\n}`,
      c: `int* maxSlidingWindow(int* nums, int numsSize, int k, int* returnSize) {\n    *returnSize = numsSize - k + 1;\n    int* result = (int*)malloc(*returnSize * sizeof(int));\n    // Your solution here\n    return result;\n}`,
      cpp: `class Solution {\npublic:\n    vector<int> maxSlidingWindow(vector<int>& nums, int k) {\n        // Use deque<int>\n        return {};\n    }\n};`,
    },
    testCases: [
      { input: [[1,3,-1,-3,5,3,6,7], 3], expected: [3,3,5,5,6,7] },
      { input: [[1,-1], 1], expected: [1,-1] },
      { input: [[9,11], 2], expected: [11] },
    ],
    hint: "Monotonic decreasing deque stores indices. Remove from front if out of window. Remove from back if current element ≥ deque back. Add index to back. Front = current window max.",
    solution: `function maxSlidingWindowDeque(nums, k) {\n  const deque=[], res=[];\n  for(let i=0;i<nums.length;i++){\n    while(deque.length&&deque[0]<=i-k) deque.shift();\n    while(deque.length&&nums[deque[deque.length-1]]<nums[i]) deque.pop();\n    deque.push(i);\n    if(i>=k-1) res.push(nums[deque[0]]);\n  }\n  return res;\n}`,
    timeComplexity: "O(n)", spaceComplexity: "O(k)",
  },
  {
    id: "C-ADV03", title: "Burst Balloons (Interval DP)", difficulty: "hard", category: "Dynamic Programming",
    description: `Given n balloons with values in nums, bursting balloon i gives coins nums[i-1]*nums[i]*nums[i+1]. Maximize coins collected.

**Example:**
\`\`\`
Input: nums = [3,1,5,8]
Output: 167 (3*1*5 + 3*5*8 + 1*3*8 + 1*8*1)
\`\`\``,
    starterCode: {
      javascript: `function maxCoins(nums) {\n  // Interval DP — think about LAST balloon burst\n}`,
      python: `def max_coins(nums):\n    # Interval DP — think about LAST balloon burst\n    pass`,
      java: `class Solution {\n    public int maxCoins(int[] nums) {\n        // Interval DP\n        return 0;\n    }\n}`,
      c: `int maxCoins(int* nums, int numsSize) {\n    // Interval DP\n    return 0;\n}`,
      cpp: `class Solution {\npublic:\n    int maxCoins(vector<int>& nums) {\n        // Interval DP\n        return 0;\n    }\n};`,
    },
    testCases: [
      { input: [[3,1,5,8]], expected: 167 },
      { input: [[1,5]], expected: 10 },
    ],
    hint: "Add sentinel 1s at both ends. dp[l][r] = max coins from bursting all balloons between l and r (exclusive). For each k as the LAST balloon in [l,r]: dp[l][r] = max(dp[l][k] + nums[l]*nums[k]*nums[r] + dp[k][r]).",
    solution: `function maxCoins(nums) {\n  nums=[1,...nums,1];\n  const n=nums.length;\n  const dp=Array.from({length:n},()=>new Array(n).fill(0));\n  for(let len=2;len<n;len++){\n    for(let l=0;l<n-len;l++){\n      const r=l+len;\n      for(let k=l+1;k<r;k++)\n        dp[l][r]=Math.max(dp[l][r],dp[l][k]+nums[l]*nums[k]*nums[r]+dp[k][r]);\n    }\n  }\n  return dp[0][n-1];\n}`,
    timeComplexity: "O(n³)", spaceComplexity: "O(n²)",
  },
  {
    id: "C-ADV04", title: "Regular Expression Matching", difficulty: "hard", category: "Dynamic Programming",
    description: `Given input string s and pattern p (with '.' and '*'), implement regular expression matching.

- '.' matches any single character
- '*' matches zero or more of the preceding element

**Example:**
\`\`\`
Input: s = "aab", p = "c*a*b"
Output: true
\`\`\``,
    starterCode: {
      javascript: `function isMatch(s, p) {\n  // Your solution here — DP\n}`,
      python: `def is_match(s, p):\n    # Your solution here — DP\n    pass`,
      java: `class Solution {\n    public boolean isMatch(String s, String p) {\n        // Your solution here\n        return false;\n    }\n}`,
      c: `bool isMatch(char* s, char* p) {\n    // Your solution here\n    return false;\n}`,
      cpp: `class Solution {\npublic:\n    bool isMatch(string s, string p) {\n        // Your solution here\n        return false;\n    }\n};`,
    },
    testCases: [
      { input: ["aa","a"], expected: false },
      { input: ["aa","a*"], expected: true },
      { input: ["ab",".*"], expected: true },
      { input: ["aab","c*a*b"], expected: true },
    ],
    hint: "dp[i][j] = does s[0..i-1] match p[0..j-1]. If p[j-1]='*': dp[i][j] = dp[i][j-2] (zero match) OR (chars match AND dp[i-1][j]). Else: chars match AND dp[i-1][j-1].",
    solution: `function isMatch(s, p) {\n  const m=s.length,n=p.length;\n  const dp=Array.from({length:m+1},()=>new Array(n+1).fill(false));\n  dp[0][0]=true;\n  for(let j=1;j<=n;j++) if(p[j-1]==='*') dp[0][j]=dp[0][j-2];\n  for(let i=1;i<=m;i++) for(let j=1;j<=n;j++){\n    if(p[j-1]==='*') dp[i][j]=dp[i][j-2]||(p[j-2]==='.'||p[j-2]===s[i-1])&&dp[i-1][j];\n    else dp[i][j]=(p[j-1]==='.'||p[j-1]===s[i-1])&&dp[i-1][j-1];\n  }\n  return dp[m][n];\n}`,
    timeComplexity: "O(m·n)", spaceComplexity: "O(m·n)",
  },
  {
    id: "C-ADV05", title: "Decode Ways", difficulty: "medium", category: "Dynamic Programming",
    description: `A message encoded as numbers where A=1, B=2, ..., Z=26. Given a string of digits, return the number of ways to decode it.

**Example:**
\`\`\`
Input: s = "226"
Output: 3 ("BZ","VF","BBF")
\`\`\``,
    starterCode: {
      javascript: `function numDecodings(s) {\n  // Your solution here\n}`,
      python: `def num_decodings(s):\n    # Your solution here\n    pass`,
      java: `class Solution {\n    public int numDecodings(String s) {\n        // Your solution here\n        return 0;\n    }\n}`,
      c: `int numDecodings(char* s) {\n    // Your solution here\n    return 0;\n}`,
      cpp: `class Solution {\npublic:\n    int numDecodings(string s) {\n        // Your solution here\n        return 0;\n    }\n};`,
    },
    testCases: [
      { input: ["12"], expected: 2 },
      { input: ["226"], expected: 3 },
      { input: ["06"], expected: 0 },
    ],
    hint: "dp[i] = ways to decode s[0..i-1]. dp[i] += dp[i-1] if s[i-1]!='0'. dp[i] += dp[i-2] if s[i-2..i-1] forms a valid code 10-26.",
    solution: `function numDecodings(s) {\n  if(!s||s[0]==='0') return 0;\n  const dp=new Array(s.length+1).fill(0);\n  dp[0]=1; dp[1]=s[0]!=='0'?1:0;\n  for(let i=2;i<=s.length;i++){\n    const one=+s[i-1], two=+s.slice(i-2,i);\n    if(one>=1) dp[i]+=dp[i-1];\n    if(two>=10&&two<=26) dp[i]+=dp[i-2];\n  }\n  return dp[s.length];\n}`,
    timeComplexity: "O(n)", spaceComplexity: "O(n)",
  },
];
