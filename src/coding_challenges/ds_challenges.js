// ============================================================
// CODING CHALLENGES — Linked Lists, Trees, Stacks & Queues (25 challenges)
// ============================================================

export const DS_CHALLENGES = [
  // ========== LINKED LISTS ==========
  {
    id: "C-LL01", title: "Reverse Linked List", difficulty: "easy", category: "Linked Lists",
    description: `Given the head of a singly linked list, reverse the list and return the reversed list.

**Example:**
\`\`\`
Input: head = [1,2,3,4,5]
Output: [5,4,3,2,1]
\`\`\``,
    starterCode: {
      javascript: `// Definition: class ListNode { constructor(val=0,next=null){this.val=val;this.next=next;} }\nfunction reverseList(head) {\n  // Your solution here\n}`,
      python: `# class ListNode:\n#     def __init__(self, val=0, next=None):\n#         self.val = val\n#         self.next = next\ndef reverse_list(head):\n    # Your solution here\n    pass`,
      java: `class Solution {\n    public ListNode reverseList(ListNode head) {\n        // Your solution here\n        return null;\n    }\n}`,
      c: `struct ListNode* reverseList(struct ListNode* head) {\n    // Your solution here\n    return NULL;\n}`,
      cpp: `class Solution {\npublic:\n    ListNode* reverseList(ListNode* head) {\n        // Your solution here\n        return nullptr;\n    }\n};`,
    },
    testCases: [
      { input: [[1,2,3,4,5]], expected: [5,4,3,2,1] },
      { input: [[1,2]], expected: [2,1] },
      { input: [[]], expected: [] },
    ],
    hint: "Three pointers: prev=null, curr=head, next. In each step: save next, flip curr.next to prev, advance prev and curr.",
    solution: `function reverseList(head) {\n  let prev = null, curr = head;\n  while (curr) {\n    const next = curr.next;\n    curr.next = prev;\n    prev = curr;\n    curr = next;\n  }\n  return prev;\n}`,
    timeComplexity: "O(n)", spaceComplexity: "O(1)",
  },
  {
    id: "C-LL02", title: "Linked List Cycle Detection", difficulty: "easy", category: "Linked Lists",
    description: `Given the head of a linked list, determine if it has a cycle.

Return \`true\` if there is a cycle, \`false\` otherwise. O(1) space required.

**Example:** Input head with cycle → true`,
    starterCode: {
      javascript: `function hasCycle(head) {\n  // Your solution here — Floyd's algorithm\n}`,
      python: `def has_cycle(head):\n    # Your solution here — Floyd's algorithm\n    pass`,
      java: `class Solution {\n    public boolean hasCycle(ListNode head) {\n        // Your solution here\n        return false;\n    }\n}`,
      c: `bool hasCycle(struct ListNode *head) {\n    // Your solution here\n    return false;\n}`,
      cpp: `class Solution {\npublic:\n    bool hasCycle(ListNode *head) {\n        // Your solution here\n        return false;\n    }\n};`,
    },
    testCases: [
      { input: [[3,2,0,-4], 1], expected: true },
      { input: [[1,2], 0], expected: true },
      { input: [[1], -1], expected: false },
    ],
    hint: "Floyd's tortoise and hare: slow moves 1 step, fast moves 2 steps. If they meet, there's a cycle. If fast hits null, no cycle.",
    solution: `function hasCycle(head) {\n  let slow = head, fast = head;\n  while (fast && fast.next) {\n    slow = slow.next;\n    fast = fast.next.next;\n    if (slow === fast) return true;\n  }\n  return false;\n}`,
    timeComplexity: "O(n)", spaceComplexity: "O(1)",
  },
  {
    id: "C-LL03", title: "Merge Two Sorted Lists", difficulty: "easy", category: "Linked Lists",
    description: `Merge two sorted linked lists and return it as one sorted list.

**Example:**
\`\`\`
Input: l1 = [1,2,4], l2 = [1,3,4]
Output: [1,1,2,3,4,4]
\`\`\``,
    starterCode: {
      javascript: `function mergeTwoLists(l1, l2) {\n  // Your solution here\n}`,
      python: `def merge_two_lists(l1, l2):\n    # Your solution here\n    pass`,
      java: `class Solution {\n    public ListNode mergeTwoLists(ListNode l1, ListNode l2) {\n        // Your solution here\n        return null;\n    }\n}`,
      c: `struct ListNode* mergeTwoLists(struct ListNode* l1, struct ListNode* l2) {\n    // Your solution here\n    return NULL;\n}`,
      cpp: `class Solution {\npublic:\n    ListNode* mergeTwoLists(ListNode* l1, ListNode* l2) {\n        // Your solution here\n        return nullptr;\n    }\n};`,
    },
    testCases: [
      { input: [[1,2,4],[1,3,4]], expected: [1,1,2,3,4,4] },
      { input: [[],[]], expected: [] },
      { input: [[0],[]], expected: [0] },
    ],
    hint: "Use a dummy head node. Compare heads of both lists; append the smaller one. Attach the remaining list when one is exhausted.",
    solution: `function mergeTwoLists(l1, l2) {\n  const dummy = { next: null };\n  let cur = dummy;\n  while (l1 && l2) {\n    if (l1.val <= l2.val) { cur.next = l1; l1 = l1.next; }\n    else { cur.next = l2; l2 = l2.next; }\n    cur = cur.next;\n  }\n  cur.next = l1 || l2;\n  return dummy.next;\n}`,
    timeComplexity: "O(n+m)", spaceComplexity: "O(1)",
  },
  {
    id: "C-LL04", title: "Remove Nth Node From End", difficulty: "medium", category: "Linked Lists",
    description: `Given the head of a linked list, remove the nth node from the end of the list and return its head. One pass only.

**Example:**
\`\`\`
Input: head = [1,2,3,4,5], n = 2
Output: [1,2,3,5]
\`\`\``,
    starterCode: {
      javascript: `function removeNthFromEnd(head, n) {\n  // Your solution here — one pass\n}`,
      python: `def remove_nth_from_end(head, n):\n    # Your solution here — one pass\n    pass`,
      java: `class Solution {\n    public ListNode removeNthFromEnd(ListNode head, int n) {\n        // Your solution here\n        return null;\n    }\n}`,
      c: `struct ListNode* removeNthFromEnd(struct ListNode* head, int n) {\n    // Your solution here\n    return NULL;\n}`,
      cpp: `class Solution {\npublic:\n    ListNode* removeNthFromEnd(ListNode* head, int n) {\n        // Your solution here\n        return nullptr;\n    }\n};`,
    },
    testCases: [
      { input: [[1,2,3,4,5], 2], expected: [1,2,3,5] },
      { input: [[1], 1], expected: [] },
      { input: [[1,2], 1], expected: [1] },
    ],
    hint: "Two pointers: advance fast n steps. Then advance both until fast.next is null. Now slow.next is the node to remove.",
    solution: `function removeNthFromEnd(head, n) {\n  const dummy = new ListNode(0, head);\n  let fast = dummy, slow = dummy;\n  for (let i = 0; i <= n; i++) fast = fast.next;\n  while (fast) { fast = fast.next; slow = slow.next; }\n  slow.next = slow.next.next;\n  return dummy.next;\n}`,
    timeComplexity: "O(n)", spaceComplexity: "O(1)",
  },
  {
    id: "C-LL05", title: "LRU Cache", difficulty: "hard", category: "Linked Lists",
    description: `Design a data structure that follows the **Least Recently Used (LRU) cache** constraint.

Implement the \`LRUCache\` class with \`get(key)\` and \`put(key, value)\` both in **O(1)**.

**Example:**
\`\`\`
LRUCache(2) → capacity 2
put(1,1) put(2,2) get(1)→1 put(3,3) get(2)→-1 put(4,4) get(1)→-1 get(3)→3 get(4)→4
\`\`\``,
    starterCode: {
      javascript: `class LRUCache {\n  constructor(capacity) {\n    // Initialize your data structure\n  }\n  get(key) {\n    // Return value or -1\n  }\n  put(key, value) {\n    // Insert/update key\n  }\n}`,
      python: `class LRUCache:\n    def __init__(self, capacity: int):\n        # Initialize\n        pass\n    def get(self, key: int) -> int:\n        pass\n    def put(self, key: int, value: int) -> None:\n        pass`,
      java: `class LRUCache {\n    public LRUCache(int capacity) { }\n    public int get(int key) { return -1; }\n    public void put(int key, int value) { }\n}`,
      c: `typedef struct { /* your struct */ } LRUCache;\nLRUCache* lRUCacheCreate(int capacity) { return NULL; }\nint lRUCacheGet(LRUCache* obj, int key) { return -1; }\nvoid lRUCachePut(LRUCache* obj, int key, int value) { }`,
      cpp: `class LRUCache {\npublic:\n    LRUCache(int capacity) { }\n    int get(int key) { return -1; }\n    void put(int key, int value) { }\n};`,
    },
    testCases: [
      { input: [2, [["put",1,1],["put",2,2],["get",1],["put",3,3],["get",2],["get",3]]], expected: [null,null,1,null,-1,3] },
    ],
    hint: "Use a HashMap + Doubly Linked List. Map stores key→node. DLL maintains recency order (head = most recent, tail = least recent). Move to head on access. Evict tail on capacity overflow.",
    solution: `class LRUCache {\n  constructor(capacity) {\n    this.cap = capacity;\n    this.map = new Map();\n    this.head = {key:0,val:0,prev:null,next:null};\n    this.tail = {key:0,val:0,prev:null,next:null};\n    this.head.next = this.tail;\n    this.tail.prev = this.head;\n  }\n  remove(node) { node.prev.next = node.next; node.next.prev = node.prev; }\n  insert(node) { node.prev = this.head; node.next = this.head.next; this.head.next.prev = node; this.head.next = node; }\n  get(key) {\n    if (!this.map.has(key)) return -1;\n    const node = this.map.get(key);\n    this.remove(node); this.insert(node);\n    return node.val;\n  }\n  put(key, value) {\n    if (this.map.has(key)) this.remove(this.map.get(key));\n    const node = {key, val: value, prev:null, next:null};\n    this.map.set(key, node); this.insert(node);\n    if (this.map.size > this.cap) { const lru = this.tail.prev; this.remove(lru); this.map.delete(lru.key); }\n  }\n}`,
    timeComplexity: "O(1)", spaceComplexity: "O(capacity)",
  },
  {
    id: "C-LL06", title: "Reorder List", difficulty: "medium", category: "Linked Lists",
    description: `Given a linked list L0→L1→…→Ln, reorder it to L0→Ln→L1→Ln-1→L2→Ln-2→…

Do not return a new list; modify in-place.

**Example:**
\`\`\`
Input: [1,2,3,4,5]
Output: [1,5,2,4,3]
\`\`\``,
    starterCode: {
      javascript: `function reorderList(head) {\n  // Your solution here — in place\n}`,
      python: `def reorder_list(head):\n    # Your solution here — in place\n    pass`,
      java: `class Solution {\n    public void reorderList(ListNode head) {\n        // Your solution here\n    }\n}`,
      c: `void reorderList(struct ListNode* head) {\n    // Your solution here\n}`,
      cpp: `class Solution {\npublic:\n    void reorderList(ListNode* head) {\n        // Your solution here\n    }\n};`,
    },
    testCases: [
      { input: [[1,2,3,4,5]], expected: [1,5,2,4,3] },
      { input: [[1,2,3,4]], expected: [1,4,2,3] },
      { input: [[1]], expected: [1] },
    ],
    hint: "Three steps: (1) Find middle using slow/fast pointers, (2) Reverse second half, (3) Merge both halves interleaved.",
    solution: `function reorderList(head) {\n  let slow = head, fast = head;\n  while (fast.next && fast.next.next) { slow = slow.next; fast = fast.next.next; }\n  let prev = null, cur = slow.next; slow.next = null;\n  while (cur) { const next = cur.next; cur.next = prev; prev = cur; cur = next; }\n  let l1 = head, l2 = prev;\n  while (l2) { const n1 = l1.next, n2 = l2.next; l1.next = l2; l2.next = n1; l1 = n1; l2 = n2; }\n}`,
    timeComplexity: "O(n)", spaceComplexity: "O(1)",
  },
  {
    id: "C-LL07", title: "Copy List with Random Pointer", difficulty: "hard", category: "Linked Lists",
    description: `A linked list of length n is given where each node has an additional random pointer that could point to any node or null.

Construct a **deep copy** of the list.

**Constraints:** Solve in O(n) time and O(1) extra space (excluding the output).`,
    starterCode: {
      javascript: `function copyRandomList(head) {\n  // Your solution here\n}`,
      python: `def copy_random_list(head):\n    # Your solution here\n    pass`,
      java: `class Solution {\n    public Node copyRandomList(Node head) {\n        // Your solution here\n        return null;\n    }\n}`,
      c: `struct Node* copyRandomList(struct Node* head) {\n    // Your solution here\n    return NULL;\n}`,
      cpp: `class Solution {\npublic:\n    Node* copyRandomList(Node* head) {\n        // Your solution here\n        return nullptr;\n    }\n};`,
    },
    testCases: [
      { input: [[[7,null],[13,0],[11,4],[10,2],[1,0]]], expected: [[7,null],[13,0],[11,4],[10,2],[1,0]] },
    ],
    hint: "Three-pass O(1) space trick: (1) Interleave clone nodes (A→A'→B→B'…), (2) Set random pointers of clones (clone.random = node.random.next), (3) Separate the two lists.",
    solution: `function copyRandomList(head) {\n  if (!head) return null;\n  let cur = head;\n  while (cur) { const clone = {val:cur.val,next:cur.next,random:null}; cur.next=clone; cur=clone.next; }\n  cur = head;\n  while (cur) { if (cur.random) cur.next.random = cur.random.next; cur = cur.next.next; }\n  let orig = head, clone = head.next, res = head.next;\n  while (orig) { orig.next = clone.next; if (clone.next) clone.next = clone.next.next; orig=orig.next; clone=clone.next; }\n  return res;\n}`,
    timeComplexity: "O(n)", spaceComplexity: "O(1)",
  },
  // ========== TREES ==========
  {
    id: "C-TR01", title: "Maximum Depth of Binary Tree", difficulty: "easy", category: "Trees",
    description: `Given the root of a binary tree, return its maximum depth (number of nodes along the longest path from root to farthest leaf).

**Example:**
\`\`\`
Input: root = [3,9,20,null,null,15,7]
Output: 3
\`\`\``,
    starterCode: {
      javascript: `function maxDepth(root) {\n  // Your solution here\n}`,
      python: `def max_depth(root):\n    # Your solution here\n    pass`,
      java: `class Solution {\n    public int maxDepth(TreeNode root) {\n        // Your solution here\n        return 0;\n    }\n}`,
      c: `int maxDepth(struct TreeNode* root) {\n    // Your solution here\n    return 0;\n}`,
      cpp: `class Solution {\npublic:\n    int maxDepth(TreeNode* root) {\n        // Your solution here\n        return 0;\n    }\n};`,
    },
    testCases: [
      { input: [[3,9,20,null,null,15,7]], expected: 3 },
      { input: [[1,null,2]], expected: 2 },
      { input: [[]], expected: 0 },
    ],
    hint: "DFS: depth = 1 + max(depth(left), depth(right)). Base case: null node returns 0.",
    solution: `function maxDepth(root) {\n  if (!root) return 0;\n  return 1 + Math.max(maxDepth(root.left), maxDepth(root.right));\n}`,
    timeComplexity: "O(n)", spaceComplexity: "O(h)",
  },
  {
    id: "C-TR02", title: "Invert Binary Tree", difficulty: "easy", category: "Trees",
    description: `Given the root of a binary tree, invert the tree and return its root.

**Example:**
\`\`\`
Input:      Output:
    4           4
   / \\         / \\
  2   7  →   7   2
 / \\ / \\    / \\ / \\
1  3 6  9  9  6 3  1
\`\`\``,
    starterCode: {
      javascript: `function invertTree(root) {\n  // Your solution here\n}`,
      python: `def invert_tree(root):\n    # Your solution here\n    pass`,
      java: `class Solution {\n    public TreeNode invertTree(TreeNode root) {\n        // Your solution here\n        return null;\n    }\n}`,
      c: `struct TreeNode* invertTree(struct TreeNode* root) {\n    // Your solution here\n    return NULL;\n}`,
      cpp: `class Solution {\npublic:\n    TreeNode* invertTree(TreeNode* root) {\n        // Your solution here\n        return nullptr;\n    }\n};`,
    },
    testCases: [
      { input: [[4,2,7,1,3,6,9]], expected: [4,7,2,9,6,3,1] },
      { input: [[2,1,3]], expected: [2,3,1] },
      { input: [[]], expected: [] },
    ],
    hint: "Recursively swap left and right children at every node. Base case: null node → return null.",
    solution: `function invertTree(root) {\n  if (!root) return null;\n  [root.left, root.right] = [invertTree(root.right), invertTree(root.left)];\n  return root;\n}`,
    timeComplexity: "O(n)", spaceComplexity: "O(h)",
  },
  {
    id: "C-TR03", title: "Binary Tree Level Order Traversal", difficulty: "medium", category: "Trees",
    description: `Given the root of a binary tree, return the level order traversal of its nodes' values (left to right, level by level).

**Example:**
\`\`\`
Input: root = [3,9,20,null,null,15,7]
Output: [[3],[9,20],[15,7]]
\`\`\``,
    starterCode: {
      javascript: `function levelOrder(root) {\n  // Your solution here\n}`,
      python: `def level_order(root):\n    # Your solution here\n    pass`,
      java: `class Solution {\n    public List<List<Integer>> levelOrder(TreeNode root) {\n        // Your solution here\n        return new ArrayList<>();\n    }\n}`,
      c: `int** levelOrder(struct TreeNode* root, int* returnSize, int** returnColumnSizes) {\n    // Your solution here\n    *returnSize = 0;\n    return NULL;\n}`,
      cpp: `class Solution {\npublic:\n    vector<vector<int>> levelOrder(TreeNode* root) {\n        // Your solution here\n        return {};\n    }\n};`,
    },
    testCases: [
      { input: [[3,9,20,null,null,15,7]], expected: [[3],[9,20],[15,7]] },
      { input: [[1]], expected: [[1]] },
      { input: [[]], expected: [] },
    ],
    hint: "BFS with a queue. At the start of each iteration, the queue size = number of nodes at the current level. Process exactly that many nodes.",
    solution: `function levelOrder(root) {\n  if (!root) return [];\n  const result = [], q = [root];\n  while (q.length) {\n    const level = [];\n    for (let i = q.length; i > 0; i--) {\n      const node = q.shift();\n      level.push(node.val);\n      if (node.left) q.push(node.left);\n      if (node.right) q.push(node.right);\n    }\n    result.push(level);\n  }\n  return result;\n}`,
    timeComplexity: "O(n)", spaceComplexity: "O(n)",
  },
  {
    id: "C-TR04", title: "Validate Binary Search Tree", difficulty: "medium", category: "Trees",
    description: `Given the root of a binary tree, determine if it is a valid binary search tree (BST).

A valid BST has: all left descendants < node < all right descendants (not just direct children).

**Example:**
\`\`\`
Input: [5,1,4,null,null,3,6]
Output: false (4 is in right but 3 < 5)
\`\`\``,
    starterCode: {
      javascript: `function isValidBST(root) {\n  // Your solution here\n}`,
      python: `def is_valid_bst(root):\n    # Your solution here\n    pass`,
      java: `class Solution {\n    public boolean isValidBST(TreeNode root) {\n        // Your solution here\n        return false;\n    }\n}`,
      c: `bool isValidBST(struct TreeNode* root) {\n    // Your solution here\n    return false;\n}`,
      cpp: `class Solution {\npublic:\n    bool isValidBST(TreeNode* root) {\n        // Your solution here\n        return false;\n    }\n};`,
    },
    testCases: [
      { input: [[2,1,3]], expected: true },
      { input: [[5,1,4,null,null,3,6]], expected: false },
      { input: [[5,4,6,null,null,3,7]], expected: false },
    ],
    hint: "Pass min and max bounds down the recursion. For left subtree: max becomes current node's value. For right subtree: min becomes current node's value.",
    solution: `function isValidBST(root, min=-Infinity, max=Infinity) {\n  if (!root) return true;\n  if (root.val <= min || root.val >= max) return false;\n  return isValidBST(root.left, min, root.val) && isValidBST(root.right, root.val, max);\n}`,
    timeComplexity: "O(n)", spaceComplexity: "O(h)",
  },
  {
    id: "C-TR05", title: "Lowest Common Ancestor of BST", difficulty: "medium", category: "Trees",
    description: `Given a BST, find the lowest common ancestor (LCA) of two given nodes p and q.

The LCA is the lowest node that has both p and q as descendants (a node can be a descendant of itself).

**Example:**
\`\`\`
BST: [6,2,8,0,4,7,9,null,null,3,5]
LCA(2,8) = 6, LCA(2,4) = 2
\`\`\``,
    starterCode: {
      javascript: `function lowestCommonAncestor(root, p, q) {\n  // Your solution here — use BST property\n}`,
      python: `def lowest_common_ancestor(root, p, q):\n    # Your solution here — use BST property\n    pass`,
      java: `class Solution {\n    public TreeNode lowestCommonAncestor(TreeNode root, TreeNode p, TreeNode q) {\n        // Your solution here\n        return null;\n    }\n}`,
      c: `struct TreeNode* lowestCommonAncestor(struct TreeNode* root, struct TreeNode* p, struct TreeNode* q) {\n    // Your solution here\n    return NULL;\n}`,
      cpp: `class Solution {\npublic:\n    TreeNode* lowestCommonAncestor(TreeNode* root, TreeNode* p, TreeNode* q) {\n        // Your solution here\n        return nullptr;\n    }\n};`,
    },
    testCases: [
      { input: [[6,2,8,0,4,7,9,null,null,3,5], 2, 8], expected: 6 },
      { input: [[6,2,8,0,4,7,9,null,null,3,5], 2, 4], expected: 2 },
    ],
    hint: "Use BST property: if both p and q are less than root, go left. If both greater, go right. Otherwise (split point), current root is the LCA.",
    solution: `function lowestCommonAncestor(root, p, q) {\n  while (root) {\n    if (p.val < root.val && q.val < root.val) root = root.left;\n    else if (p.val > root.val && q.val > root.val) root = root.right;\n    else return root;\n  }\n  return null;\n}`,
    timeComplexity: "O(h)", spaceComplexity: "O(1)",
  },
  {
    id: "C-TR06", title: "Binary Tree Maximum Path Sum", difficulty: "hard", category: "Trees",
    description: `A path in a binary tree is any sequence of nodes from some starting node to any node in the tree along the parent-child connections. Return the maximum path sum.

**Example:**
\`\`\`
Input: [-10,9,20,null,null,15,7]
Output: 42 (path: 15→20→7)
\`\`\``,
    starterCode: {
      javascript: `function maxPathSum(root) {\n  // Your solution here\n}`,
      python: `def max_path_sum(root):\n    # Your solution here\n    pass`,
      java: `class Solution {\n    public int maxPathSum(TreeNode root) {\n        // Your solution here\n        return 0;\n    }\n}`,
      c: `int maxPathSum(struct TreeNode* root) {\n    // Your solution here\n    return 0;\n}`,
      cpp: `class Solution {\npublic:\n    int maxPathSum(TreeNode* root) {\n        // Your solution here\n        return 0;\n    }\n};`,
    },
    testCases: [
      { input: [[1,2,3]], expected: 6 },
      { input: [[-10,9,20,null,null,15,7]], expected: 42 },
      { input: [[-3]], expected: -3 },
    ],
    hint: "DFS: at each node compute the max gain when returning to parent (max(0, left_gain, right_gain) + node.val). Locally track max path through this node = left_gain + right_gain + node.val.",
    solution: `function maxPathSum(root) {\n  let max = -Infinity;\n  function dfs(node) {\n    if (!node) return 0;\n    const left = Math.max(0, dfs(node.left));\n    const right = Math.max(0, dfs(node.right));\n    max = Math.max(max, left + right + node.val);\n    return Math.max(left, right) + node.val;\n  }\n  dfs(root);\n  return max;\n}`,
    timeComplexity: "O(n)", spaceComplexity: "O(h)",
  },
  {
    id: "C-TR07", title: "Serialize and Deserialize Binary Tree", difficulty: "hard", category: "Trees",
    description: `Design an algorithm to serialize and deserialize a binary tree. No restriction on how — must work correctly.

**Example:**
\`\`\`
Tree: [1,2,3,null,null,4,5]
Serialize → "1,2,N,N,3,4,N,N,5,N,N"
Deserialize → original tree
\`\`\``,
    starterCode: {
      javascript: `function serialize(root) {\n  // Return a string\n}\n\nfunction deserialize(data) {\n  // Return the root TreeNode\n}`,
      python: `def serialize(root):\n    # Return a string\n    pass\n\ndef deserialize(data):\n    # Return the root TreeNode\n    pass`,
      java: `public class Codec {\n    public String serialize(TreeNode root) { return ""; }\n    public TreeNode deserialize(String data) { return null; }\n}`,
      c: `char* serialize(struct TreeNode* root) { return ""; }\nstruct TreeNode* deserialize(char* data) { return NULL; }`,
      cpp: `class Codec {\npublic:\n    string serialize(TreeNode* root) { return ""; }\n    TreeNode* deserialize(string data) { return nullptr; }\n};`,
    },
    testCases: [
      { input: [[1,2,3,null,null,4,5]], expected: [1,2,3,null,null,4,5] },
      { input: [[]], expected: [] },
    ],
    hint: "Pre-order DFS: serialize with null markers ('N'). Deserialize by consuming the serialized list recursively — each call consumes one value.",
    solution: `function serialize(root) {\n  if (!root) return 'N';\n  return root.val + ',' + serialize(root.left) + ',' + serialize(root.right);\n}\nfunction deserialize(data) {\n  const vals = data.split(',');\n  let idx = 0;\n  function build() {\n    if (vals[idx] === 'N') { idx++; return null; }\n    const node = { val: +vals[idx++], left: null, right: null };\n    node.left = build(); node.right = build();\n    return node;\n  }\n  return build();\n}`,
    timeComplexity: "O(n)", spaceComplexity: "O(n)",
  },
  {
    id: "C-TR08", title: "Construct BST from Preorder", difficulty: "medium", category: "Trees",
    description: `Given an array of integers \`preorder\`, which represents the preorder traversal of a BST, construct and return the BST.

**Example:**
\`\`\`
Input: preorder = [8,5,1,7,10,12]
Output: BST with root 8
\`\`\``,
    starterCode: {
      javascript: `function bstFromPreorder(preorder) {\n  // Your solution here\n}`,
      python: `def bst_from_preorder(preorder):\n    # Your solution here\n    pass`,
      java: `class Solution {\n    public TreeNode bstFromPreorder(int[] preorder) {\n        // Your solution here\n        return null;\n    }\n}`,
      c: `struct TreeNode* bstFromPreorder(int* preorder, int preorderSize) {\n    // Your solution here\n    return NULL;\n}`,
      cpp: `class Solution {\npublic:\n    TreeNode* bstFromPreorder(vector<int>& preorder) {\n        // Your solution here\n        return nullptr;\n    }\n};`,
    },
    testCases: [
      { input: [[8,5,1,7,10,12]], expected: [8,5,10,1,7,null,12] },
      { input: [[1,3]], expected: [1,null,3] },
    ],
    hint: "Pass a bound (max allowed value for current subtree). Root is preorder[0]. Left subtree takes values < root, right takes values > root.",
    solution: `function bstFromPreorder(preorder) {\n  let idx = 0;\n  function build(bound) {\n    if (idx === preorder.length || preorder[idx] > bound) return null;\n    const node = { val: preorder[idx++], left: null, right: null };\n    node.left = build(node.val);\n    node.right = build(bound);\n    return node;\n  }\n  return build(Infinity);\n}`,
    timeComplexity: "O(n)", spaceComplexity: "O(h)",
  },
  {
    id: "C-TR09", title: "Kth Smallest in BST", difficulty: "medium", category: "Trees",
    description: `Given the root of a BST and an integer k, return the kth smallest value (1-indexed) of all values in the BST.

**Example:**
\`\`\`
Input: root = [3,1,4,null,2], k = 1
Output: 1
\`\`\``,
    starterCode: {
      javascript: `function kthSmallest(root, k) {\n  // Your solution here\n}`,
      python: `def kth_smallest(root, k):\n    # Your solution here\n    pass`,
      java: `class Solution {\n    public int kthSmallest(TreeNode root, int k) {\n        // Your solution here\n        return 0;\n    }\n}`,
      c: `int kthSmallest(struct TreeNode* root, int k) {\n    // Your solution here\n    return 0;\n}`,
      cpp: `class Solution {\npublic:\n    int kthSmallest(TreeNode* root, int k) {\n        // Your solution here\n        return 0;\n    }\n};`,
    },
    testCases: [
      { input: [[3,1,4,null,2], 1], expected: 1 },
      { input: [[5,3,6,2,4,null,null,1], 3], expected: 3 },
    ],
    hint: "In-order traversal of BST produces sorted sequence. Stop and return when you've visited k nodes.",
    solution: `function kthSmallest(root, k) {\n  let count = 0, result;\n  function inorder(node) {\n    if (!node || result !== undefined) return;\n    inorder(node.left);\n    if (++count === k) { result = node.val; return; }\n    inorder(node.right);\n  }\n  inorder(root);\n  return result;\n}`,
    timeComplexity: "O(k+h)", spaceComplexity: "O(h)",
  },
  // ========== STACKS & QUEUES ==========
  {
    id: "C-SQ01", title: "Valid Parentheses", difficulty: "easy", category: "Stacks & Queues",
    description: `Given a string s containing just '(', ')', '{', '}', '[', ']', determine if the input string is valid.

Open brackets must be closed by the same type of bracket in the correct order.

**Example:**
\`\`\`
"()[]{}" → true
"(]"     → false
"{[]}"   → true
\`\`\``,
    starterCode: {
      javascript: `function isValid(s) {\n  // Your solution here\n}`,
      python: `def is_valid(s):\n    # Your solution here\n    pass`,
      java: `class Solution {\n    public boolean isValid(String s) {\n        // Your solution here\n        return false;\n    }\n}`,
      c: `bool isValid(char* s) {\n    // Your solution here\n    return false;\n}`,
      cpp: `class Solution {\npublic:\n    bool isValid(string s) {\n        // Your solution here\n        return false;\n    }\n};`,
    },
    testCases: [
      { input: ["()"], expected: true },
      { input: ["()[]{}"], expected: true },
      { input: ["(]"], expected: false },
      { input: ["{[]}"], expected: true },
    ],
    hint: "Stack: push opening brackets. On closing bracket, check if stack top matches. If not → invalid. At end, stack must be empty.",
    solution: `function isValid(s) {\n  const stack = [], map = { ')':'(', '}':'{', ']':'[' };\n  for (const c of s) {\n    if (!map[c]) stack.push(c);\n    else if (stack.pop() !== map[c]) return false;\n  }\n  return stack.length === 0;\n}`,
    timeComplexity: "O(n)", spaceComplexity: "O(n)",
  },
  {
    id: "C-SQ02", title: "Min Stack", difficulty: "medium", category: "Stacks & Queues",
    description: `Design a stack that supports push, pop, top, and retrieving the minimum element in **constant time O(1)**.

\`getMin()\` should return the minimum element in the stack.

**Example:**
\`\`\`
MinStack obj = new MinStack();
obj.push(-2); obj.push(0); obj.push(-3);
obj.getMin(); → -3
obj.pop();
obj.top();    → 0
obj.getMin(); → -2
\`\`\``,
    starterCode: {
      javascript: `class MinStack {\n  constructor() {\n    // Initialize\n  }\n  push(val) { }\n  pop() { }\n  top() { }\n  getMin() { }\n}`,
      python: `class MinStack:\n    def __init__(self): pass\n    def push(self, val: int) -> None: pass\n    def pop(self) -> None: pass\n    def top(self) -> int: pass\n    def getMin(self) -> int: pass`,
      java: `class MinStack {\n    public MinStack() { }\n    public void push(int val) { }\n    public void pop() { }\n    public int top() { return 0; }\n    public int getMin() { return 0; }\n}`,
      c: `typedef struct { /* your struct */ } MinStack;\nMinStack* minStackCreate() { return NULL; }\nvoid minStackPush(MinStack* obj, int val) { }\nvoid minStackPop(MinStack* obj) { }\nint minStackTop(MinStack* obj) { return 0; }\nint minStackGetMin(MinStack* obj) { return 0; }`,
      cpp: `class MinStack {\npublic:\n    MinStack() { }\n    void push(int val) { }\n    void pop() { }\n    int top() { return 0; }\n    int getMin() { return 0; }\n};`,
    },
    testCases: [
      { input: [[["push",-2],["push",0],["push",-3],["getMin"],["pop"],["top"],["getMin"]]], expected: [null,null,null,-3,null,0,-2] },
    ],
    hint: "Maintain a parallel min stack. Push to minStack only when new value ≤ current minimum (or minStack is empty). Pop from both when main stack pops same value.",
    solution: `class MinStack {\n  constructor() { this.stack=[]; this.minStack=[]; }\n  push(val) { this.stack.push(val); if(!this.minStack.length||val<=this.getMin()) this.minStack.push(val); }\n  pop() { if(this.top()===this.getMin()) this.minStack.pop(); this.stack.pop(); }\n  top() { return this.stack[this.stack.length-1]; }\n  getMin() { return this.minStack[this.minStack.length-1]; }\n}`,
    timeComplexity: "O(1)", spaceComplexity: "O(n)",
  },
  {
    id: "C-SQ03", title: "Daily Temperatures", difficulty: "medium", category: "Stacks & Queues",
    description: `Given an array of integers \`temperatures\`, return an array \`answer\` where \`answer[i]\` is the number of days you have to wait after day i to get a warmer temperature. If no future warmer day, \`answer[i] = 0\`.

**Example:**
\`\`\`
Input: temperatures = [73,74,75,71,69,72,76,73]
Output: [1,1,4,2,1,1,0,0]
\`\`\``,
    starterCode: {
      javascript: `function dailyTemperatures(temperatures) {\n  // Your solution here\n}`,
      python: `def daily_temperatures(temperatures):\n    # Your solution here\n    pass`,
      java: `class Solution {\n    public int[] dailyTemperatures(int[] temperatures) {\n        // Your solution here\n        return new int[]{};\n    }\n}`,
      c: `int* dailyTemperatures(int* temperatures, int temperaturesSize, int* returnSize) {\n    *returnSize = temperaturesSize;\n    int* result = (int*)malloc(temperaturesSize * sizeof(int));\n    // Your solution here\n    return result;\n}`,
      cpp: `class Solution {\npublic:\n    vector<int> dailyTemperatures(vector<int>& temperatures) {\n        // Your solution here\n        return {};\n    }\n};`,
    },
    testCases: [
      { input: [[73,74,75,71,69,72,76,73]], expected: [1,1,4,2,1,1,0,0] },
      { input: [[30,40,50,60]], expected: [1,1,1,0] },
      { input: [[30,60,90]], expected: [1,1,0] },
    ],
    hint: "Monotonic decreasing stack storing indices. When current temp > stack top temp, pop and record the difference in indices as the wait time.",
    solution: `function dailyTemperatures(temperatures) {\n  const res = new Array(temperatures.length).fill(0);\n  const stack = [];\n  for (let i = 0; i < temperatures.length; i++) {\n    while (stack.length && temperatures[i] > temperatures[stack[stack.length-1]]) {\n      const idx = stack.pop();\n      res[idx] = i - idx;\n    }\n    stack.push(i);\n  }\n  return res;\n}`,
    timeComplexity: "O(n)", spaceComplexity: "O(n)",
  },
  {
    id: "C-SQ04", title: "Course Schedule (Topological Sort)", difficulty: "medium", category: "Stacks & Queues",
    description: `There are n courses (0 to n-1) with prerequisites. Given a list of [course, prerequisite] pairs, determine if you can finish all courses.

**Example:**
\`\`\`
Input: numCourses = 2, prerequisites = [[1,0]]
Output: true (take 0 then 1)

Input: numCourses = 2, prerequisites = [[1,0],[0,1]]
Output: false (circular dependency)
\`\`\``,
    starterCode: {
      javascript: `function canFinish(numCourses, prerequisites) {\n  // Your solution here\n}`,
      python: `def can_finish(numCourses, prerequisites):\n    # Your solution here\n    pass`,
      java: `class Solution {\n    public boolean canFinish(int numCourses, int[][] prerequisites) {\n        // Your solution here\n        return false;\n    }\n}`,
      c: `bool canFinish(int numCourses, int** prerequisites, int prerequisitesSize, int* prerequisitesColSize) {\n    // Your solution here\n    return false;\n}`,
      cpp: `class Solution {\npublic:\n    bool canFinish(int numCourses, vector<vector<int>>& prerequisites) {\n        // Your solution here\n        return false;\n    }\n};`,
    },
    testCases: [
      { input: [2, [[1,0]]], expected: true },
      { input: [2, [[1,0],[0,1]]], expected: false },
      { input: [4, [[1,0],[2,1],[3,2]]], expected: true },
    ],
    hint: "Build adjacency list. DFS with 3-color marking: 0=unvisited, 1=in-progress (in current DFS path), 2=done. If you visit a node marked 1, there's a cycle.",
    solution: `function canFinish(n, prereqs) {\n  const adj = Array.from({length:n},()=>[]);\n  for (const [c,p] of prereqs) adj[p].push(c);\n  const state = new Array(n).fill(0);\n  function dfs(v) {\n    if (state[v] === 1) return false;\n    if (state[v] === 2) return true;\n    state[v] = 1;\n    for (const u of adj[v]) if (!dfs(u)) return false;\n    state[v] = 2;\n    return true;\n  }\n  for (let i = 0; i < n; i++) if (!dfs(i)) return false;\n  return true;\n}`,
    timeComplexity: "O(V+E)", spaceComplexity: "O(V+E)",
  },
  {
    id: "C-SQ05", title: "Number of Islands", difficulty: "medium", category: "Stacks & Queues",
    description: `Given an m×n 2D binary grid where '1' is land and '0' is water, return the number of islands.

An island is surrounded by water and formed by connecting adjacent lands horizontally or vertically.

**Example:**
\`\`\`
Input:
11110
11010
11000
00000
Output: 1
\`\`\``,
    starterCode: {
      javascript: `function numIslands(grid) {\n  // Your solution here\n}`,
      python: `def num_islands(grid):\n    # Your solution here\n    pass`,
      java: `class Solution {\n    public int numIslands(char[][] grid) {\n        // Your solution here\n        return 0;\n    }\n}`,
      c: `int numIslands(char** grid, int gridSize, int* gridColSize) {\n    // Your solution here\n    return 0;\n}`,
      cpp: `class Solution {\npublic:\n    int numIslands(vector<vector<char>>& grid) {\n        // Your solution here\n        return 0;\n    }\n};`,
    },
    testCases: [
      { input: [[["1","1","1","1","0"],["1","1","0","1","0"],["1","1","0","0","0"],["0","0","0","0","0"]]], expected: 1 },
      { input: [[["1","1","0","0","0"],["1","1","0","0","0"],["0","0","1","0","0"],["0","0","0","1","1"]]], expected: 3 },
    ],
    hint: "DFS/BFS from each unvisited '1'. Mark all connected land as visited (set to '0' or use a visited array). Count each DFS/BFS initiation.",
    solution: `function numIslands(grid) {\n  let count = 0;\n  function dfs(r, c) {\n    if (r<0||r>=grid.length||c<0||c>=grid[0].length||grid[r][c]==='0') return;\n    grid[r][c] = '0';\n    dfs(r+1,c); dfs(r-1,c); dfs(r,c+1); dfs(r,c-1);\n  }\n  for (let r=0; r<grid.length; r++)\n    for (let c=0; c<grid[0].length; c++)\n      if (grid[r][c]==='1') { dfs(r,c); count++; }\n  return count;\n}`,
    timeComplexity: "O(m·n)", spaceComplexity: "O(m·n)",
  },
];
