// ============================================================
// CODING CHALLENGES — Graphs, DP & Sorting (25 challenges)
// ============================================================

export const ALGO_CHALLENGES = [
  // ========== GRAPHS ==========
  {
    id: "C-GR01", title: "Clone Graph", difficulty: "medium", category: "Graphs",
    description: `Given a reference of a node in a **connected undirected graph**, return a **deep copy** (clone) of the graph.

Each node has a value and a list of neighbors.

**Example:**
\`\`\`
Input: adjList = [[2,4],[1,3],[2,4],[1,3]]
Output: [[2,4],[1,3],[2,4],[1,3]]
\`\`\``,
    starterCode: {
      javascript: `function cloneGraph(node) {\n  // Your solution here\n  // Node has: { val, neighbors[] }\n}`,
      python: `def clone_graph(node):\n    # Your solution here\n    pass`,
      java: `class Solution {\n    public Node cloneGraph(Node node) {\n        // Your solution here\n        return null;\n    }\n}`,
      c: `struct Node* cloneGraph(struct Node* node) {\n    // Your solution here\n    return NULL;\n}`,
      cpp: `class Solution {\npublic:\n    Node* cloneGraph(Node* node) {\n        // Your solution here\n        return nullptr;\n    }\n};`,
    },
    testCases: [
      { input: [[[2,4],[1,3],[2,4],[1,3]]], expected: [[2,4],[1,3],[2,4],[1,3]] },
      { input: [[[1]]], expected: [[1]] },
      { input: [[]], expected: [] },
    ],
    hint: "DFS/BFS with a hash map mapping original node → cloned node. Prevents infinite loops in cycles. Clone neighbors recursively.",
    solution: `function cloneGraph(node) {\n  if (!node) return null;\n  const map = new Map();\n  function dfs(n) {\n    if (map.has(n)) return map.get(n);\n    const clone = { val: n.val, neighbors: [] };\n    map.set(n, clone);\n    for (const nb of n.neighbors) clone.neighbors.push(dfs(nb));\n    return clone;\n  }\n  return dfs(node);\n}`,
    timeComplexity: "O(V+E)", spaceComplexity: "O(V)",
  },
  {
    id: "C-GR02", title: "Rotting Oranges (Multi-source BFS)", difficulty: "medium", category: "Graphs",
    description: `In a grid, 0=empty, 1=fresh orange, 2=rotten orange. Each minute, every fresh orange adjacent to a rotten one becomes rotten. Return the minimum minutes until no fresh oranges remain, or -1 if impossible.

**Example:**
\`\`\`
Input: [[2,1,1],[1,1,0],[0,1,1]]
Output: 4
\`\`\``,
    starterCode: {
      javascript: `function orangesRotting(grid) {\n  // Your solution here\n}`,
      python: `def oranges_rotting(grid):\n    # Your solution here\n    pass`,
      java: `class Solution {\n    public int orangesRotting(int[][] grid) {\n        // Your solution here\n        return 0;\n    }\n}`,
      c: `int orangesRotting(int** grid, int gridSize, int* gridColSize) {\n    // Your solution here\n    return 0;\n}`,
      cpp: `class Solution {\npublic:\n    int orangesRotting(vector<vector<int>>& grid) {\n        // Your solution here\n        return 0;\n    }\n};`,
    },
    testCases: [
      { input: [[[2,1,1],[1,1,0],[0,1,1]]], expected: 4 },
      { input: [[[2,1,1],[0,1,1],[1,0,1]]], expected: -1 },
      { input: [[[0,2]]], expected: 0 },
    ],
    hint: "Multi-source BFS: start with all rotten oranges in the queue simultaneously. Each BFS level = 1 minute. Count fresh oranges; if any remain after BFS, return -1.",
    solution: `function orangesRotting(grid) {\n  const q=[], m=grid.length, n=grid[0].length;\n  let fresh=0;\n  for(let r=0;r<m;r++) for(let c=0;c<n;c++) { if(grid[r][c]===2)q.push([r,c,0]); if(grid[r][c]===1)fresh++; }\n  let time=0;\n  const dirs=[[1,0],[-1,0],[0,1],[0,-1]];\n  while(q.length) {\n    const [r,c,t]=q.shift();\n    for(const [dr,dc] of dirs) {\n      const nr=r+dr,nc=c+dc;\n      if(nr>=0&&nr<m&&nc>=0&&nc<n&&grid[nr][nc]===1) {\n        grid[nr][nc]=2; fresh--; time=t+1; q.push([nr,nc,t+1]);\n      }\n    }\n  }\n  return fresh===0?time:-1;\n}`,
    timeComplexity: "O(m·n)", spaceComplexity: "O(m·n)",
  },
  {
    id: "C-GR03", title: "Pacific Atlantic Water Flow", difficulty: "medium", category: "Graphs",
    description: `Given an m×n matrix of non-negative integers representing heights of land, water can flow to adjacent cells with ≤ height. Return coordinates of cells from which water can flow to both the Pacific (top/left edges) and Atlantic (bottom/right edges) oceans.

**Example:**
\`\`\`
Input: [[1,2,2,3,5],[3,2,3,4,4],[2,4,5,3,1],[6,7,1,4,5],[5,1,1,2,4]]
Output: [[0,4],[1,3],[1,4],[2,2],[3,0],[3,1],[4,0]]
\`\`\``,
    starterCode: {
      javascript: `function pacificAtlantic(heights) {\n  // Your solution here\n}`,
      python: `def pacific_atlantic(heights):\n    # Your solution here\n    pass`,
      java: `class Solution {\n    public List<List<Integer>> pacificAtlantic(int[][] heights) {\n        // Your solution here\n        return new ArrayList<>();\n    }\n}`,
      c: `int** pacificAtlantic(int** heights, int heightsSize, int* heightsColSize, int* returnSize, int** returnColumnSizes) {\n    *returnSize = 0; return NULL;\n}`,
      cpp: `class Solution {\npublic:\n    vector<vector<int>> pacificAtlantic(vector<vector<int>>& heights) {\n        // Your solution here\n        return {};\n    }\n};`,
    },
    testCases: [
      { input: [[[1,2,2,3,5],[3,2,3,4,4],[2,4,5,3,1],[6,7,1,4,5],[5,1,1,2,4]]], expected: [[0,4],[1,3],[1,4],[2,2],[3,0],[3,1],[4,0]] },
    ],
    hint: "Reverse BFS/DFS from ocean borders (water flows FROM ocean INTO land if height is ≥). Mark cells reachable from Pacific and Atlantic separately. Intersection is the answer.",
    solution: `function pacificAtlantic(heights) {\n  const m=heights.length,n=heights[0].length,res=[];\n  const bfs=(q,visited)=>{\n    const dirs=[[1,0],[-1,0],[0,1],[0,-1]];\n    while(q.length){\n      const [r,c]=q.shift();\n      for(const [dr,dc] of dirs){\n        const nr=r+dr,nc=c+dc;\n        if(nr>=0&&nr<m&&nc>=0&&nc<n&&!visited[nr][nc]&&heights[nr][nc]>=heights[r][c]){\n          visited[nr][nc]=true;q.push([nr,nc]);\n        }\n      }\n    }\n  };\n  const pac=Array.from({length:m},()=>new Array(n).fill(false));\n  const atl=Array.from({length:m},()=>new Array(n).fill(false));\n  const pq=[],aq=[];\n  for(let r=0;r<m;r++){pac[r][0]=true;pq.push([r,0]);atl[r][n-1]=true;aq.push([r,n-1]);}\n  for(let c=0;c<n;c++){pac[0][c]=true;pq.push([0,c]);atl[m-1][c]=true;aq.push([m-1,c]);}\n  bfs(pq,pac);bfs(aq,atl);\n  for(let r=0;r<m;r++) for(let c=0;c<n;c++) if(pac[r][c]&&atl[r][c]) res.push([r,c]);\n  return res;\n}`,
    timeComplexity: "O(m·n)", spaceComplexity: "O(m·n)",
  },
  {
    id: "C-GR04", title: "Word Ladder", difficulty: "hard", category: "Graphs",
    description: `Given two words \`beginWord\` and \`endWord\`, and a word list, return the number of words in the shortest transformation sequence from beginWord to endWord (each word differs by exactly one letter).

**Example:**
\`\`\`
beginWord="hit", endWord="cog", wordList=["hot","dot","dog","lot","log","cog"]
Output: 5 → hit→hot→dot→dog→cog
\`\`\``,
    starterCode: {
      javascript: `function ladderLength(beginWord, endWord, wordList) {\n  // Your solution here\n}`,
      python: `def ladder_length(beginWord, endWord, wordList):\n    # Your solution here\n    pass`,
      java: `class Solution {\n    public int ladderLength(String beginWord, String endWord, List<String> wordList) {\n        // Your solution here\n        return 0;\n    }\n}`,
      c: `int ladderLength(char* beginWord, char* endWord, char** wordList, int wordListSize) {\n    // Your solution here\n    return 0;\n}`,
      cpp: `class Solution {\npublic:\n    int ladderLength(string beginWord, string endWord, vector<string>& wordList) {\n        // Your solution here\n        return 0;\n    }\n};`,
    },
    testCases: [
      { input: ["hit","cog",["hot","dot","dog","lot","log","cog"]], expected: 5 },
      { input: ["hit","cog",["hot","dot","dog","lot","log"]], expected: 0 },
    ],
    hint: "BFS on the implicit word graph. For each word in the queue, try all single-letter mutations; if valid dictionary word not yet visited, add to queue. Return level count when endWord is reached.",
    solution: `function ladderLength(beginWord, endWord, wordList) {\n  const wordSet=new Set(wordList);\n  if(!wordSet.has(endWord)) return 0;\n  const q=[[beginWord,1]];\n  const visited=new Set([beginWord]);\n  while(q.length){\n    const [word,len]=q.shift();\n    for(let i=0;i<word.length;i++){\n      for(let c=97;c<=122;c++){\n        const next=word.slice(0,i)+String.fromCharCode(c)+word.slice(i+1);\n        if(next===endWord) return len+1;\n        if(wordSet.has(next)&&!visited.has(next)){visited.add(next);q.push([next,len+1]);}\n      }\n    }\n  }\n  return 0;\n}`,
    timeComplexity: "O(n·L·26)", spaceComplexity: "O(n)",
  },
  {
    id: "C-GR05", title: "Alien Dictionary (Topological Sort)", difficulty: "hard", category: "Graphs",
    description: `Given a list of words in an alien language's dictionary order, determine the order of characters in the alien alphabet. Return any valid ordering or "" if invalid.

**Example:**
\`\`\`
words = ["wrt","wrf","er","ett","rftt"]
Output: "wertf"
\`\`\``,
    starterCode: {
      javascript: `function alienOrder(words) {\n  // Your solution here — topological sort\n}`,
      python: `def alien_order(words):\n    # Your solution here — topological sort\n    pass`,
      java: `class Solution {\n    public String alienOrder(String[] words) {\n        // Your solution here\n        return "";\n    }\n}`,
      c: `char* alienOrder(char** words, int wordsSize) {\n    // Your solution here\n    return "";\n}`,
      cpp: `class Solution {\npublic:\n    string alienOrder(vector<string>& words) {\n        // Your solution here\n        return "";\n    }\n};`,
    },
    testCases: [
      { input: [["wrt","wrf","er","ett","rftt"]], expected: "wertf" },
      { input: [["z","x"]], expected: "zx" },
      { input: [["z","x","z"]], expected: "" },
    ],
    hint: "Compare adjacent words to extract ordering constraints (edges in a directed graph). Topological sort with cycle detection gives the order. Prefix check: if word A is prefix of shorter word B, invalid.",
    solution: `function alienOrder(words) {\n  const chars=new Set(words.join(''));\n  const adj=new Map([...chars].map(c=>[c,new Set()]));\n  for(let i=0;i<words.length-1;i++){\n    const [w1,w2]=[words[i],words[i+1]];\n    if(w1.length>w2.length&&w1.startsWith(w2)) return '';\n    for(let j=0;j<Math.min(w1.length,w2.length);j++){\n      if(w1[j]!==w2[j]){adj.get(w1[j]).add(w2[j]);break;}\n    }\n  }\n  const visited={};\n  const res=[];\n  function dfs(c){\n    if(c in visited) return visited[c];\n    visited[c]=false;\n    for(const nb of adj.get(c)) if(!dfs(nb)) return false;\n    visited[c]=true; res.push(c); return true;\n  }\n  for(const c of chars) if(!(c in visited)&&!dfs(c)) return '';\n  return res.reverse().join('');\n}`,
    timeComplexity: "O(C)", spaceComplexity: "O(1)",
  },
  {
    id: "C-GR06", title: "Network Delay Time (Dijkstra)", difficulty: "medium", category: "Graphs",
    description: `You are given a network of n nodes (labeled 1 to n), directed and weighted edges, a source node k. Return the minimum time for all nodes to receive the signal, or -1 if impossible.

**Example:**
\`\`\`
times = [[2,1,1],[2,3,1],[3,4,1]], n = 4, k = 2
Output: 2
\`\`\``,
    starterCode: {
      javascript: `function networkDelayTime(times, n, k) {\n  // Your solution here — Dijkstra\n}`,
      python: `def network_delay_time(times, n, k):\n    # Your solution here — Dijkstra\n    pass`,
      java: `class Solution {\n    public int networkDelayTime(int[][] times, int n, int k) {\n        // Your solution here\n        return 0;\n    }\n}`,
      c: `int networkDelayTime(int** times, int timesSize, int* timesColSize, int n, int k) {\n    // Your solution here\n    return 0;\n}`,
      cpp: `class Solution {\npublic:\n    int networkDelayTime(vector<vector<int>>& times, int n, int k) {\n        // Your solution here\n        return 0;\n    }\n};`,
    },
    testCases: [
      { input: [[[2,1,1],[2,3,1],[3,4,1]], 4, 2], expected: 2 },
      { input: [[[1,2,1]], 2, 1], expected: 1 },
      { input: [[[1,2,1]], 2, 2], expected: -1 },
    ],
    hint: "Dijkstra from node k. Build adjacency list. Use a min-heap (priority queue) — [dist, node]. Update dist[node] when shorter path found. Answer = max of all dist[], -1 if any unreached.",
    solution: `function networkDelayTime(times, n, k) {\n  const adj=Array.from({length:n+1},()=>[]);\n  for(const [u,v,w] of times) adj[u].push([v,w]);\n  const dist=new Array(n+1).fill(Infinity); dist[k]=0;\n  const pq=[[0,k]];\n  while(pq.length){\n    pq.sort((a,b)=>a[0]-b[0]);\n    const [d,u]=pq.shift();\n    if(d>dist[u]) continue;\n    for(const [v,w] of adj[u]){\n      if(dist[u]+w<dist[v]){ dist[v]=dist[u]+w; pq.push([dist[v],v]); }\n    }\n  }\n  const ans=Math.max(...dist.slice(1));\n  return ans===Infinity?-1:ans;\n}`,
    timeComplexity: "O((V+E) log V)", spaceComplexity: "O(V+E)",
  },
  {
    id: "C-GR07", title: "Redundant Connection (Union-Find)", difficulty: "medium", category: "Graphs",
    description: `In an undirected graph with n nodes (1 to n), edges are given one by one. Return the edge that, when removed, makes the graph a tree (no cycle).

**Example:**
\`\`\`
Input: edges = [[1,2],[1,3],[2,3]]
Output: [2,3]
\`\`\``,
    starterCode: {
      javascript: `function findRedundantConnection(edges) {\n  // Your solution here — Union-Find\n}`,
      python: `def find_redundant_connection(edges):\n    # Your solution here — Union-Find\n    pass`,
      java: `class Solution {\n    public int[] findRedundantConnection(int[][] edges) {\n        // Your solution here\n        return new int[]{};\n    }\n}`,
      c: `int* findRedundantConnection(int** edges, int edgesSize, int* edgesColSize, int* returnSize) {\n    *returnSize = 2;\n    int* result = (int*)malloc(2 * sizeof(int));\n    // Your solution here\n    return result;\n}`,
      cpp: `class Solution {\npublic:\n    vector<int> findRedundantConnection(vector<vector<int>>& edges) {\n        // Your solution here\n        return {};\n    }\n};`,
    },
    testCases: [
      { input: [[[1,2],[1,3],[2,3]]], expected: [2,3] },
      { input: [[[1,2],[2,3],[3,4],[1,4],[1,5]]], expected: [1,4] },
    ],
    hint: "Union-Find: process edges in order. If both endpoints already in the same set → this edge creates a cycle → return it. Otherwise, union the two sets.",
    solution: `function findRedundantConnection(edges) {\n  const parent = Array.from({length:edges.length+1},(_,i)=>i);\n  const rank = new Array(edges.length+1).fill(0);\n  function find(x){ return parent[x]===x?x:parent[x]=find(parent[x]); }\n  function union(x,y){\n    const px=find(x),py=find(y);\n    if(px===py) return false;\n    if(rank[px]<rank[py]) parent[px]=py;\n    else if(rank[px]>rank[py]) parent[py]=px;\n    else { parent[py]=px; rank[px]++; }\n    return true;\n  }\n  for(const [u,v] of edges) if(!union(u,v)) return [u,v];\n}`,
    timeComplexity: "O(n·α(n))", spaceComplexity: "O(n)",
  },
  {
    id: "C-GR08", title: "Min Cost to Connect All Points (Prim's MST)", difficulty: "medium", category: "Graphs",
    description: `You are given an array \`points\` of (x,y) coordinates. The cost to connect two points is their Manhattan distance |x1-x2| + |y1-y2|. Return the minimum cost to connect all points.

**Example:**
\`\`\`
Input: [[0,0],[2,2],[3,10],[5,2],[7,0]]
Output: 20
\`\`\``,
    starterCode: {
      javascript: `function minCostConnectPoints(points) {\n  // Your solution here — Prim's MST\n}`,
      python: `def min_cost_connect_points(points):\n    # Your solution here — Prim's MST\n    pass`,
      java: `class Solution {\n    public int minCostConnectPoints(int[][] points) {\n        // Your solution here\n        return 0;\n    }\n}`,
      c: `int minCostConnectPoints(int** points, int pointsSize, int* pointsColSize) {\n    // Your solution here\n    return 0;\n}`,
      cpp: `class Solution {\npublic:\n    int minCostConnectPoints(vector<vector<int>>& points) {\n        // Your solution here\n        return 0;\n    }\n};`,
    },
    testCases: [
      { input: [[[0,0],[2,2],[3,10],[5,2],[7,0]]], expected: 20 },
      { input: [[[3,12],[-2,5],[-4,1]]], expected: 18 },
    ],
    hint: "Prim's MST: maintain a minDist[] array tracking the minimum edge weight to add each point to the MST. Greedily pick the minimum; update neighbors.",
    solution: `function minCostConnectPoints(points) {\n  const n=points.length;\n  const dist=new Array(n).fill(Infinity); dist[0]=0;\n  const inMST=new Array(n).fill(false);\n  let total=0;\n  for(let i=0;i<n;i++){\n    let u=-1;\n    for(let j=0;j<n;j++) if(!inMST[j]&&(u===-1||dist[j]<dist[u])) u=j;\n    inMST[u]=true; total+=dist[u];\n    for(let v=0;v<n;v++){\n      if(!inMST[v]){\n        const d=Math.abs(points[u][0]-points[v][0])+Math.abs(points[u][1]-points[v][1]);\n        if(d<dist[v]) dist[v]=d;\n      }\n    }\n  }\n  return total;\n}`,
    timeComplexity: "O(n²)", spaceComplexity: "O(n)",
  },
  // ========== DYNAMIC PROGRAMMING ==========
  {
    id: "C-DP01", title: "Climbing Stairs", difficulty: "easy", category: "Dynamic Programming",
    description: `You are climbing a staircase. It takes n steps to reach the top. Each time you can climb 1 or 2 steps. In how many distinct ways can you climb to the top?

**Example:**
\`\`\`
Input: n = 5
Output: 8
\`\`\``,
    starterCode: {
      javascript: `function climbStairs(n) {\n  // Your solution here\n}`,
      python: `def climb_stairs(n):\n    # Your solution here\n    pass`,
      java: `class Solution {\n    public int climbStairs(int n) {\n        // Your solution here\n        return 0;\n    }\n}`,
      c: `int climbStairs(int n) {\n    // Your solution here\n    return 0;\n}`,
      cpp: `class Solution {\npublic:\n    int climbStairs(int n) {\n        // Your solution here\n        return 0;\n    }\n};`,
    },
    testCases: [
      { input: [2], expected: 2 },
      { input: [3], expected: 3 },
      { input: [5], expected: 8 },
    ],
    hint: "Same as Fibonacci. dp[i] = dp[i-1] + dp[i-2]. Only need two previous values → O(1) space.",
    solution: `function climbStairs(n) {\n  let a = 1, b = 1;\n  for (let i = 2; i <= n; i++) [a, b] = [b, a + b];\n  return b;\n}`,
    timeComplexity: "O(n)", spaceComplexity: "O(1)",
  },
  {
    id: "C-DP02", title: "House Robber", difficulty: "medium", category: "Dynamic Programming",
    description: `You are a robber planning to rob houses along a street. Each house has a certain amount of money. Adjacent houses have security systems connected — you cannot rob two adjacent houses.

Return the maximum money you can rob.

**Example:**
\`\`\`
Input: nums = [2,7,9,3,1]
Output: 12 (rob 2+9+1)
\`\`\``,
    starterCode: {
      javascript: `function rob(nums) {\n  // Your solution here\n}`,
      python: `def rob(nums):\n    # Your solution here\n    pass`,
      java: `class Solution {\n    public int rob(int[] nums) {\n        // Your solution here\n        return 0;\n    }\n}`,
      c: `int rob(int* nums, int numsSize) {\n    // Your solution here\n    return 0;\n}`,
      cpp: `class Solution {\npublic:\n    int rob(vector<int>& nums) {\n        // Your solution here\n        return 0;\n    }\n};`,
    },
    testCases: [
      { input: [[1,2,3,1]], expected: 4 },
      { input: [[2,7,9,3,1]], expected: 12 },
      { input: [[2,1,1,2]], expected: 4 },
    ],
    hint: "dp[i] = max(dp[i-1], dp[i-2] + nums[i]). Either skip house i or rob it (can't rob i-1). Only need prev2 and prev1 → O(1) space.",
    solution: `function rob(nums) {\n  let prev2 = 0, prev1 = 0;\n  for (const n of nums) [prev2, prev1] = [prev1, Math.max(prev1, prev2 + n)];\n  return prev1;\n}`,
    timeComplexity: "O(n)", spaceComplexity: "O(1)",
  },
  {
    id: "C-DP03", title: "Coin Change", difficulty: "medium", category: "Dynamic Programming",
    description: `Given an integer array \`coins\` (different denominations) and an integer \`amount\`, return the fewest number of coins needed to make that amount. Return -1 if impossible.

**Example:**
\`\`\`
Input: coins = [1,5,6,9], amount = 11
Output: 2 (5+6)
\`\`\``,
    starterCode: {
      javascript: `function coinChange(coins, amount) {\n  // Your solution here\n}`,
      python: `def coin_change(coins, amount):\n    # Your solution here\n    pass`,
      java: `class Solution {\n    public int coinChange(int[] coins, int amount) {\n        // Your solution here\n        return 0;\n    }\n}`,
      c: `int coinChange(int* coins, int coinsSize, int amount) {\n    // Your solution here\n    return 0;\n}`,
      cpp: `class Solution {\npublic:\n    int coinChange(vector<int>& coins, int amount) {\n        // Your solution here\n        return 0;\n    }\n};`,
    },
    testCases: [
      { input: [[1,5,6,9], 11], expected: 2 },
      { input: [[2], 3], expected: -1 },
      { input: [[1,2,5], 11], expected: 3 },
    ],
    hint: "Bottom-up DP. dp[a] = min coins to make amount a. For each amount a and each coin, dp[a] = min(dp[a], dp[a-coin]+1).",
    solution: `function coinChange(coins, amount) {\n  const dp = new Array(amount+1).fill(Infinity); dp[0] = 0;\n  for (let a = 1; a <= amount; a++)\n    for (const c of coins)\n      if (c <= a) dp[a] = Math.min(dp[a], dp[a-c]+1);\n  return dp[amount] === Infinity ? -1 : dp[amount];\n}`,
    timeComplexity: "O(amount × n)", spaceComplexity: "O(amount)",
  },
  {
    id: "C-DP04", title: "Longest Common Subsequence", difficulty: "medium", category: "Dynamic Programming",
    description: `Given two strings text1 and text2, return the length of their longest common subsequence.

**Example:**
\`\`\`
Input: text1 = "abcde", text2 = "ace"
Output: 3 ("ace")
\`\`\``,
    starterCode: {
      javascript: `function longestCommonSubsequence(text1, text2) {\n  // Your solution here\n}`,
      python: `def longest_common_subsequence(text1, text2):\n    # Your solution here\n    pass`,
      java: `class Solution {\n    public int longestCommonSubsequence(String text1, String text2) {\n        // Your solution here\n        return 0;\n    }\n}`,
      c: `int longestCommonSubsequence(char* text1, char* text2) {\n    // Your solution here\n    return 0;\n}`,
      cpp: `class Solution {\npublic:\n    int longestCommonSubsequence(string text1, string text2) {\n        // Your solution here\n        return 0;\n    }\n};`,
    },
    testCases: [
      { input: ["abcde", "ace"], expected: 3 },
      { input: ["abc", "abc"], expected: 3 },
      { input: ["abc", "def"], expected: 0 },
    ],
    hint: "2D DP: dp[i][j] = LCS of text1[0..i-1] and text2[0..j-1]. If chars match: dp[i][j] = dp[i-1][j-1] + 1. Else: max(dp[i-1][j], dp[i][j-1]).",
    solution: `function longestCommonSubsequence(text1, text2) {\n  const m=text1.length,n=text2.length;\n  const dp=Array.from({length:m+1},()=>new Array(n+1).fill(0));\n  for(let i=1;i<=m;i++) for(let j=1;j<=n;j++)\n    dp[i][j]=text1[i-1]===text2[j-1]?dp[i-1][j-1]+1:Math.max(dp[i-1][j],dp[i][j-1]);\n  return dp[m][n];\n}`,
    timeComplexity: "O(m·n)", spaceComplexity: "O(m·n)",
  },
  {
    id: "C-DP05", title: "Target Sum", difficulty: "medium", category: "Dynamic Programming",
    description: `Given an integer array \`nums\` and an integer \`target\`, assign '+' or '-' to each number. Return the number of different expressions that evaluate to target.

**Example:**
\`\`\`
Input: nums = [1,1,1,1,1], target = 3
Output: 5
\`\`\``,
    starterCode: {
      javascript: `function findTargetSumWays(nums, target) {\n  // Your solution here\n}`,
      python: `def find_target_sum_ways(nums, target):\n    # Your solution here\n    pass`,
      java: `class Solution {\n    public int findTargetSumWays(int[] nums, int target) {\n        // Your solution here\n        return 0;\n    }\n}`,
      c: `int findTargetSumWays(int* nums, int numsSize, int target) {\n    // Your solution here\n    return 0;\n}`,
      cpp: `class Solution {\npublic:\n    int findTargetSumWays(vector<int>& nums, int target) {\n        // Your solution here\n        return 0;\n    }\n};`,
    },
    testCases: [
      { input: [[1,1,1,1,1], 3], expected: 5 },
      { input: [[1], 1], expected: 1 },
      { input: [[1,0], 1], expected: 2 },
    ],
    hint: "DP with hash map counting ways to reach each sum. Start with {0:1}. For each num, new_dp[sum+num] += dp[sum] and new_dp[sum-num] += dp[sum].",
    solution: `function findTargetSumWays(nums, target) {\n  let dp = {0:1};\n  for(const n of nums){\n    const next={};\n    for(const [s,c] of Object.entries(dp)){\n      next[+s+n]=(next[+s+n]||0)+c;\n      next[+s-n]=(next[+s-n]||0)+c;\n    }\n    dp=next;\n  }\n  return dp[target]||0;\n}`,
    timeComplexity: "O(n·sum)", spaceComplexity: "O(sum)",
  },
  {
    id: "C-DP06", title: "Edit Distance (Levenshtein)", difficulty: "hard", category: "Dynamic Programming",
    description: `Given two strings \`word1\` and \`word2\`, return the minimum number of operations (insert, delete, replace) to convert word1 to word2.

**Example:**
\`\`\`
Input: word1 = "horse", word2 = "ros"
Output: 3 (horse→rorse→rose→ros)
\`\`\``,
    starterCode: {
      javascript: `function minDistance(word1, word2) {\n  // Your solution here\n}`,
      python: `def min_distance(word1, word2):\n    # Your solution here\n    pass`,
      java: `class Solution {\n    public int minDistance(String word1, String word2) {\n        // Your solution here\n        return 0;\n    }\n}`,
      c: `int minDistance(char* word1, char* word2) {\n    // Your solution here\n    return 0;\n}`,
      cpp: `class Solution {\npublic:\n    int minDistance(string word1, string word2) {\n        // Your solution here\n        return 0;\n    }\n};`,
    },
    testCases: [
      { input: ["horse", "ros"], expected: 3 },
      { input: ["intention", "execution"], expected: 5 },
      { input: ["", "a"], expected: 1 },
    ],
    hint: "dp[i][j] = edit distance of word1[0..i-1] and word2[0..j-1]. If chars match: dp[i-1][j-1]. Else: 1 + min(dp[i-1][j] delete, dp[i][j-1] insert, dp[i-1][j-1] replace).",
    solution: `function minDistance(word1, word2) {\n  const m=word1.length,n=word2.length;\n  const dp=Array.from({length:m+1},(_,i)=>Array.from({length:n+1},(_,j)=>i||j));\n  for(let i=1;i<=m;i++) for(let j=1;j<=n;j++)\n    dp[i][j]=word1[i-1]===word2[j-1]?dp[i-1][j-1]:1+Math.min(dp[i-1][j],dp[i][j-1],dp[i-1][j-1]);\n  return dp[m][n];\n}`,
    timeComplexity: "O(m·n)", spaceComplexity: "O(m·n)",
  },
  {
    id: "C-DP07", title: "Word Break", difficulty: "medium", category: "Dynamic Programming",
    description: `Given a string \`s\` and a dictionary of strings \`wordDict\`, return true if s can be segmented into dictionary words.

**Example:**
\`\`\`
Input: s = "leetcode", wordDict = ["leet","code"]
Output: true
\`\`\``,
    starterCode: {
      javascript: `function wordBreak(s, wordDict) {\n  // Your solution here\n}`,
      python: `def word_break(s, wordDict):\n    # Your solution here\n    pass`,
      java: `class Solution {\n    public boolean wordBreak(String s, List<String> wordDict) {\n        // Your solution here\n        return false;\n    }\n}`,
      c: `bool wordBreak(char* s, char** wordDict, int wordDictSize) {\n    // Your solution here\n    return false;\n}`,
      cpp: `class Solution {\npublic:\n    bool wordBreak(string s, vector<string>& wordDict) {\n        // Your solution here\n        return false;\n    }\n};`,
    },
    testCases: [
      { input: ["leetcode", ["leet","code"]], expected: true },
      { input: ["applepenapple", ["apple","pen"]], expected: true },
      { input: ["catsandog", ["cats","dog","sand","and","cat"]], expected: false },
    ],
    hint: "dp[i] = can s[0..i-1] be segmented. For each i, try all j < i: if dp[j] is true AND s[j..i-1] is in wordDict, dp[i] = true.",
    solution: `function wordBreak(s, wordDict) {\n  const set=new Set(wordDict);\n  const dp=new Array(s.length+1).fill(false); dp[0]=true;\n  for(let i=1;i<=s.length;i++)\n    for(let j=0;j<i;j++)\n      if(dp[j]&&set.has(s.slice(j,i))){dp[i]=true;break;}\n  return dp[s.length];\n}`,
    timeComplexity: "O(n²·k)", spaceComplexity: "O(n)",
  },
  {
    id: "C-DP08", title: "Longest Increasing Subsequence", difficulty: "medium", category: "Dynamic Programming",
    description: `Given an integer array nums, return the length of the longest strictly increasing subsequence.

**Example:**
\`\`\`
Input: nums = [10,9,2,5,3,7,101,18]
Output: 4 ([2,3,7,101])
\`\`\`

Solve in **O(n log n)** for bonus points.`,
    starterCode: {
      javascript: `function lengthOfLIS(nums) {\n  // Your solution here (O(n log n) preferred)\n}`,
      python: `def length_of_lis(nums):\n    # Your solution here (O(n log n) preferred)\n    pass`,
      java: `class Solution {\n    public int lengthOfLIS(int[] nums) {\n        // Your solution here\n        return 0;\n    }\n}`,
      c: `int lengthOfLIS(int* nums, int numsSize) {\n    // Your solution here\n    return 0;\n}`,
      cpp: `class Solution {\npublic:\n    int lengthOfLIS(vector<int>& nums) {\n        // Your solution here\n        return 0;\n    }\n};`,
    },
    testCases: [
      { input: [[10,9,2,5,3,7,101,18]], expected: 4 },
      { input: [[0,1,0,3,2,3]], expected: 4 },
      { input: [[7,7,7,7,7,7,7]], expected: 1 },
    ],
    hint: "O(n log n): maintain a 'tails' array. For each num, binary search for the first tail ≥ num and replace it. The length of tails = LIS length.",
    solution: `function lengthOfLIS(nums) {\n  const tails=[];\n  for(const n of nums){\n    let lo=0,hi=tails.length;\n    while(lo<hi){const mid=(lo+hi)>>1;tails[mid]<n?lo=mid+1:hi=mid;}\n    tails[lo]=n;\n  }\n  return tails.length;\n}`,
    timeComplexity: "O(n log n)", spaceComplexity: "O(n)",
  },
  {
    id: "C-DP09", title: "Partition Equal Subset Sum", difficulty: "medium", category: "Dynamic Programming",
    description: `Given an integer array nums, return true if you can partition it into two subsets with equal sum.

**Example:**
\`\`\`
Input: nums = [1,5,11,5]
Output: true ([1,5,5] and [11])
\`\`\``,
    starterCode: {
      javascript: `function canPartition(nums) {\n  // Your solution here\n}`,
      python: `def can_partition(nums):\n    # Your solution here\n    pass`,
      java: `class Solution {\n    public boolean canPartition(int[] nums) {\n        // Your solution here\n        return false;\n    }\n}`,
      c: `bool canPartition(int* nums, int numsSize) {\n    // Your solution here\n    return false;\n}`,
      cpp: `class Solution {\npublic:\n    bool canPartition(vector<int>& nums) {\n        // Your solution here\n        return false;\n    }\n};`,
    },
    testCases: [
      { input: [[1,5,11,5]], expected: true },
      { input: [[1,2,3,5]], expected: false },
      { input: [[2,2,3,5]], expected: false },
    ],
    hint: "If total sum is odd → false. Find if any subset sums to total/2. Classic 0-1 knapsack with boolean DP. dp is a Set of achievable sums.",
    solution: `function canPartition(nums) {\n  const total=nums.reduce((a,b)=>a+b,0);\n  if(total%2!==0) return false;\n  const target=total/2;\n  let dp=new Set([0]);\n  for(const n of nums){\n    const next=new Set();\n    for(const s of dp){next.add(s);next.add(s+n);}\n    dp=next;\n  }\n  return dp.has(target);\n}`,
    timeComplexity: "O(n·sum)", spaceComplexity: "O(sum)",
  },
  // ========== SORTING ==========
  {
    id: "C-SO01", title: "Sort an Array (Merge Sort)", difficulty: "medium", category: "Sorting",
    description: `Given an array of integers nums, sort the array in ascending order and return it.

Implement merge sort for O(n log n) guaranteed.

**Example:**
\`\`\`
Input: nums = [5,2,3,1]
Output: [1,2,3,5]
\`\`\``,
    starterCode: {
      javascript: `function sortArray(nums) {\n  // Implement merge sort\n}`,
      python: `def sort_array(nums):\n    # Implement merge sort\n    pass`,
      java: `class Solution {\n    public int[] sortArray(int[] nums) {\n        // Implement merge sort\n        return new int[]{};\n    }\n}`,
      c: `int* sortArray(int* nums, int numsSize, int* returnSize) {\n    *returnSize = numsSize;\n    // Implement merge sort\n    return nums;\n}`,
      cpp: `class Solution {\npublic:\n    vector<int> sortArray(vector<int>& nums) {\n        // Implement merge sort\n        return nums;\n    }\n};`,
    },
    testCases: [
      { input: [[5,2,3,1]], expected: [1,2,3,5] },
      { input: [[5,1,1,2,0,0]], expected: [0,0,1,1,2,5] },
    ],
    hint: "Merge sort: split array in half, recursively sort both halves, then merge. The merge step compares fronts of both halves and picks smaller.",
    solution: `function sortArray(nums) {\n  if(nums.length<=1) return nums;\n  const mid=nums.length>>1;\n  const l=sortArray(nums.slice(0,mid)), r=sortArray(nums.slice(mid));\n  const res=[];\n  let i=0,j=0;\n  while(i<l.length&&j<r.length) l[i]<=r[j]?res.push(l[i++]):res.push(r[j++]);\n  return res.concat(l.slice(i)).concat(r.slice(j));\n}`,
    timeComplexity: "O(n log n)", spaceComplexity: "O(n)",
  },
  {
    id: "C-SO02", title: "Kth Largest Element in Array", difficulty: "medium", category: "Sorting",
    description: `Given an integer array nums and an integer k, return the kth largest element.

Note: it is the kth largest in sorted order, not the kth distinct element.

**Example:**
\`\`\`
Input: nums = [3,2,1,5,6,4], k = 2
Output: 5
\`\`\``,
    starterCode: {
      javascript: `function findKthLargest(nums, k) {\n  // Your solution here (try QuickSelect for O(n) avg)\n}`,
      python: `def find_kth_largest(nums, k):\n    # Your solution here (try QuickSelect for O(n) avg)\n    pass`,
      java: `class Solution {\n    public int findKthLargest(int[] nums, int k) {\n        // Your solution here\n        return 0;\n    }\n}`,
      c: `int findKthLargest(int* nums, int numsSize, int k) {\n    // Your solution here\n    return 0;\n}`,
      cpp: `class Solution {\npublic:\n    int findKthLargest(vector<int>& nums, int k) {\n        // Your solution here\n        return 0;\n    }\n};`,
    },
    testCases: [
      { input: [[3,2,1,5,6,4], 2], expected: 5 },
      { input: [[3,2,3,1,2,4,5,5,6], 4], expected: 4 },
    ],
    hint: "QuickSelect: partition around a pivot. If pivot is at index n-k (from left), done. If too small go right, too large go left. Expected O(n).",
    solution: `function findKthLargest(nums, k) {\n  function quickSelect(l, r) {\n    const pivot=nums[r]; let p=l;\n    for(let i=l;i<r;i++) if(nums[i]<=pivot)[nums[i],nums[p]]=[nums[p],nums[i]],p++;\n    [nums[p],nums[r]]=[nums[r],nums[p]];\n    if(p===nums.length-k) return nums[p];\n    return p<nums.length-k?quickSelect(p+1,r):quickSelect(l,p-1);\n  }\n  return quickSelect(0,nums.length-1);\n}`,
    timeComplexity: "O(n) avg", spaceComplexity: "O(1)",
  },
  {
    id: "C-SO03", title: "Find Median from Data Stream", difficulty: "hard", category: "Sorting",
    description: `Implement the MedianFinder class that supports:
- \`addNum(num)\`: Add a number from the data stream.
- \`findMedian()\`: Return the median of all elements so far.

**Example:**
\`\`\`
addNum(1) addNum(2) findMedian()→1.5 addNum(3) findMedian()→2
\`\`\``,
    starterCode: {
      javascript: `class MedianFinder {\n  constructor() {\n    // Two heaps: maxHeap for lower half, minHeap for upper half\n  }\n  addNum(num) { }\n  findMedian() { }\n}`,
      python: `import heapq\nclass MedianFinder:\n    def __init__(self): pass\n    def addNum(self, num: int) -> None: pass\n    def findMedian(self) -> float: pass`,
      java: `class MedianFinder {\n    public MedianFinder() { }\n    public void addNum(int num) { }\n    public double findMedian() { return 0.0; }\n}`,
      c: `typedef struct { /* your struct */ } MedianFinder;\nMedianFinder* medianFinderCreate() { return NULL; }\nvoid medianFinderAddNum(MedianFinder* obj, int num) { }\ndouble medianFinderFindMedian(MedianFinder* obj) { return 0.0; }`,
      cpp: `class MedianFinder {\npublic:\n    MedianFinder() { }\n    void addNum(int num) { }\n    double findMedian() { return 0.0; }\n};`,
    },
    testCases: [
      { input: [[["addNum",1],["addNum",2],["findMedian"],["addNum",3],["findMedian"]]], expected: [null,null,1.5,null,2] },
    ],
    hint: "Two heaps: maxHeap (lower half), minHeap (upper half). Keep sizes equal or maxHeap one larger. Median = maxHeap.top() or average of both tops.",
    solution: `// Uses MinHeap/MaxHeap classes\nclass MedianFinder {\n  constructor(){this.lo=[];this.hi=[];} // lo=maxHeap (negate), hi=minHeap\n  addNum(num){\n    this.lo.push(-num); this.lo.sort((a,b)=>a-b); // simple sim\n    this.hi.push(-this.lo.shift()); this.hi.sort((a,b)=>a-b);\n    if(this.hi.length>this.lo.length){this.lo.push(-this.hi.shift());this.lo.sort((a,b)=>a-b);}\n  }\n  findMedian(){\n    return this.lo.length>this.hi.length?-this.lo[0]:(-this.lo[0]+this.hi[0])/2;\n  }\n}`,
    timeComplexity: "O(log n) addNum, O(1) findMedian", spaceComplexity: "O(n)",
  },
];
