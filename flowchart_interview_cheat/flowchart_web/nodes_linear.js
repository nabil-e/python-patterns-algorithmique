export const linearNodes = [
  {
    id: "Q_LL", type: "question", x: 1150, y: 150, w: 240, h: 50,
    title: "Manipulation de ListNode ?",
    desc: "L'énoncé donne-t-il une liste chaînée (head: Optional[ListNode]) à inverser, fusionner ou inspecter ?",
    clues: ["Mots-clés : linked list, ListNode, cycle, reverse, middle"],
    examples: ["Reverse Linked List (LC 206)", "Linked List Cycle (LC 141)"],
    sheet: "../../sheet%20cheat/10_Linked_Lists.pdf"
  },
  {
    id: "P_LL", type: "pattern", x: 1580, y: 280, w: 220, h: 50,
    title: "10. Linked Lists (Dummy/Floyd)",
    desc: "Réorganisation des pointeurs next en O(1) espace avec nœud fictif (dummy) ou pointeurs Fast & Slow.",
    clues: ["Inversion sur place, milieu de liste, cycle (Floyd)"],
    examples: ["Reverse Linked List (LC 206)", "Merge Two Sorted Lists (LC 21)"],
    sheet: "../../sheet%20cheat/10_Linked_Lists.pdf",
    code: `def reverseList(head):
    prev, curr = None, head
    while curr:
        nxt = curr.next
        curr.next = prev
        prev = curr
        curr = nxt
    return prev`
  },
  {
    id: "Q_SORTED", type: "question", x: 950, y: 280, w: 240, h: 50,
    title: "Entrée triée ou monotone ?",
    desc: "Le tableau est-il trié (ou avec rotation) ou la réponse suit-elle une propriété monotone ?",
    clues: ["Sorted array, rotated-sorted, O(log n), min-max"],
    examples: ["Search in Rotated Sorted Array (LC 33)", "Two Sum II (LC 167)"],
    sheet: "../../sheet%20cheat/04_Binary_Search.pdf"
  },
  {
    id: "Q_PAIR", type: "question", x: 1380, y: 420, w: 230, h: 50,
    title: "Paire/Triplet ou 1 Cible ?",
    desc: "Sur un tableau trié, cherchez-vous à combiner 2-3 éléments ou à localiser une seule position ?",
    clues: ["Paire/triplet (a + b == target) -> Two Pointers", "1 cible / seuil -> Binary Search"],
    examples: ["Two Sum II (LC 167)", "Binary Search (LC 704)"],
    sheet: "../../sheet%20cheat/02_Two_Pointers.pdf"
  },
  {
    id: "P_TP_SORTED", type: "pattern", x: 1350, y: 560, w: 210, h: 50,
    title: "02. Two Pointers (Opposés)",
    desc: "Deux pointeurs aux extrémités (left, right) convergent en O(n) pour ajuster une somme ou un volume.",
    clues: ["Tableau trié + paire/triplet (3Sum), palindrome"],
    examples: ["Two Sum II (LC 167)", "3Sum (LC 15)", "Container With Most Water (LC 11)"],
    sheet: "../../sheet%20cheat/02_Two_Pointers.pdf",
    code: `def twoSumSorted(nums: list[int], target: int) -> list[int]:
    l, r = 0, len(nums) - 1
    while l < r:
        s = nums[l] + nums[r]
        if s == target: return [l, r]
        if s < target: l += 1
        else: r -= 1
    return []`
  },
  {
    id: "P_BS", type: "pattern", x: 1600, y: 560, w: 210, h: 50,
    title: "04. Binary Search • O(log n)",
    desc: "Divise l'espace de recherche par 2 à chaque étape sur un tableau trié ou sur l'espace des réponses.",
    clues: ["Contrainte O(log n), first/last valid position, Koko"],
    examples: ["Binary Search (LC 704)", "Koko Eating Bananas (LC 875)"],
    sheet: "../../sheet%20cheat/04_Binary_Search.pdf",
    code: `def binarySearch(nums: list[int], target: int) -> int:
    l, r = 0, len(nums) - 1
    while l <= r:
        mid = l + (r - l) // 2
        if nums[mid] == target: return mid
        elif nums[mid] < target: l = mid + 1
        else: r = mid - 1
    return -1`
  },
  {
    id: "Q_SUBARRAY", type: "question", x: 760, y: 420, w: 240, h: 50,
    title: "Sous-tableau / Chaîne contigu ?",
    desc: "Cherchez-vous une fenêtre d'éléments adjacents (contiguous subarray ou substring) ?",
    clues: ["Contiguous subarray, substring, window, range sum"],
    examples: ["Longest Substring Without Repeating (LC 3)", "Subarray Sum Equals K (LC 560)"],
    sheet: "../../sheet%20cheat/05_Sliding_Window.pdf"
  },
  {
    id: "Q_NEG", type: "question", x: 1020, y: 560, w: 220, h: 50,
    title: "Nombres négatifs ou plages ?",
    desc: "Les nombres négatifs empêchent de réduire une fenêtre glissante de façon monotone.",
    clues: ["Positifs uniquement -> Sliding Window", "Négatifs / requêtes multiples -> Prefix Sum"],
    examples: ["Minimum Size Subarray Sum (LC 209)", "Subarray Sum Equals K (LC 560)"],
    sheet: "../../sheet%20cheat/06_Prefix_Suffix_Sum.pdf"
  },
  {
    id: "P_SW", type: "pattern", x: 1000, y: 700, w: 200, h: 50,
    title: "05. Sliding Window • O(n)",
    desc: "Fenêtre dynamique [left, right] glissant en O(n) sur des éléments positifs ou des caractères.",
    clues: ["Contiguous subarray/substring + longueur min/max"],
    examples: ["Longest Substring Without Repeating (LC 3)", "Minimum Size Subarray Sum (LC 209)"],
    sheet: "../../sheet%20cheat/05_Sliding_Window.pdf",
    code: `def minSubArrayLen(target: int, nums: list[int]) -> int:
    left, curr_sum, ans = 0, 0, float('inf')
    for right, val in enumerate(nums):
        curr_sum += val
        while curr_sum >= target:
            ans = min(ans, right - left + 1)
            curr_sum -= nums[left]; left += 1
    return 0 if ans == float('inf') else ans`
  },
  {
    id: "P_PREFIX", type: "pattern", x: 1230, y: 700, w: 210, h: 50,
    title: "06. Prefix / Suffix Sum",
    desc: "Sommes cumulées + HashMap ({0: 1}) pour sommes exactes avec négatifs ou produits préfixes/suffixes.",
    clues: ["Subarray sum equals K avec négatifs, product except self"],
    examples: ["Subarray Sum Equals K (LC 560)", "Product of Array Except Self (LC 238)"],
    sheet: "../../sheet%20cheat/06_Prefix_Suffix_Sum.pdf",
    code: `def subarraySum(nums: list[int], k: int) -> int:
    count, curr, seen = 0, 0, {0: 1}
    for x in nums:
        curr += x
        count += seen.get(curr - k, 0)
        seen[curr] = seen.get(curr, 0) + 1
    return count`
  },
  {
    id: "Q_OPT", type: "question", x: 480, y: 560, w: 240, h: 50,
    title: "Toutes solutions ou Optimum ?",
    desc: "Faut-il générer toutes les combinaisons (N <= 20) ou optimiser un coût/profit/intervalle ?",
    clues: ["All subsets / permutations -> Backtracking", "Min cost / ways -> Greedy ou DP"],
    examples: ["Subsets (LC 78)", "Coin Change (LC 322)", "Merge Intervals (LC 56)"],
    sheet: "../../sheet%20cheat/14_Dynamic_Programming.pdf"
  },
  {
    id: "P_BT", type: "pattern", x: 760, y: 700, w: 190, h: 50,
    title: "12. Backtracking",
    desc: "Exploration complète (Choisir -> Explorer -> Annuler) avec copie explicite path.copy().",
    clues: ["N <= 20 et retour de toutes les solutions explicites"],
    examples: ["Subsets (LC 78)", "Combination Sum (LC 39)", "Permutations (LC 46)"],
    sheet: "../../sheet%20cheat/12_Backtracking.pdf",
    code: `def subsets(nums: list[int]) -> list[list[int]]:
    res, path = [], []
    def dfs(i: int):
        if i == len(nums):
            res.append(path.copy()); return
        path.append(nums[i]); dfs(i + 1)
        path.pop(); dfs(i + 1)
    dfs(0)
    return res`
  },
  {
    id: "Q_GREEDY", type: "question", x: 500, y: 700, w: 230, h: 50,
    title: "Choix local sûr / Intervalles ?",
    desc: "Un choix glouton local suffit-il ou faut-il mémoriser des sous-problèmes qui se chevauchent ?",
    clues: ["Intervalles -> Sorting Intervals", "Sauts/profit -> Greedy", "Sous-problèmes -> DP"],
    examples: ["Merge Intervals (LC 56)", "Jump Game (LC 55)", "Coin Change (LC 322)"],
    sheet: "../../sheet%20cheat/07_Greedy.pdf"
  },
  {
    id: "P_INT", type: "pattern", x: 760, y: 850, w: 200, h: 50,
    title: "08. Sorting Intervals",
    desc: "Tri par heure de début ou de fin pour fusionner ou compter les chevauchements.",
    clues: ["Overlapping intervals, merge, meeting rooms"],
    examples: ["Merge Intervals (LC 56)", "Non-overlapping Intervals (LC 435)"],
    sheet: "../../sheet%20cheat/08_Sorting_Intervals.pdf",
    code: `def merge(intervals: list[list[int]]) -> list[list[int]]:
    intervals.sort(key=lambda x: x[0])
    res = [intervals[0]]
    for s, e in intervals[1:]:
        if s <= res[-1][1]: res[-1][1] = max(res[-1][1], e)
        else: res.append([s, e])
    return res`
  },
  {
    id: "P_GREEDY", type: "pattern", x: 990, y: 850, w: 190, h: 50,
    title: "07. Greedy (Glouton)",
    desc: "Prend la décision localement optimale à chaque étape en O(n) ou O(n log n).",
    clues: ["Minimum jumps, can reach end, assign cookies"],
    examples: ["Jump Game (LC 55)", "Jump Game II (LC 45)", "Gas Station (LC 134)"],
    sheet: "../../sheet%20cheat/07_Greedy.pdf",
    code: `def canJump(nums: list[int]) -> bool:
    farthest = 0
    for i, jump in enumerate(nums):
        if i > farthest: return False
        farthest = max(farthest, i + jump)
    return True`
  },
  {
    id: "P_DP", type: "pattern", x: 1210, y: 850, w: 210, h: 50,
    title: "14. Dynamic Programming",
    desc: "Mémorisation Top-Down (@cache) ou tabulation Bottom-Up quand les sous-problèmes se chevauchent.",
    clues: ["Number of ways, min/max cost, longest subsequence"],
    examples: ["House Robber (LC 198)", "Coin Change (LC 322)", "LIS (LC 300)"],
    sheet: "../../sheet%20cheat/14_Dynamic_Programming.pdf",
    code: `from functools import cache

def coinChange(coins: list[int], amount: int) -> int:
    @cache
    def dp(rem: int) -> int:
        if rem == 0: return 0
        if rem < 0: return float('inf')
        return min(1 + dp(rem - c) for c in coins)
    ans = dp(amount)
    return -1 if ans == float('inf') else ans`
  },
  {
    id: "Q_LINEAR", type: "question", x: 200, y: 700, w: 230, h: 50,
    title: "Quelle opération linéaire ?",
    desc: "Choisissez la structure adaptée pour passer en O(n) ou O(n log k).",
    clues: ["O(1) lookup, in-place O(1), next greater, Top K"],
    examples: ["Two Sum (LC 1)", "Daily Temperatures (LC 739)", "Top K Frequent (LC 347)"],
    sheet: "../../sheet%20cheat/01_Hashing.pdf"
  },
    {
    id: "P_HASH", type: "pattern", x: 30, y: 1000, w: 190, h: 50,
    title: "01. Hashing (Dict/Set)",
    desc: "Recherches, comptages de fréquences et déduplications en O(1).",
    clues: ["Two sum, doublons, anagrammes, Counter"],
    examples: ["Two Sum (LC 1)", "Group Anagrams (LC 49)"],
    sheet: "../../sheet%20cheat/01_Hashing.pdf",
    code: `def twoSum(nums: list[int], target: int) -> list[int]:
    seen = {}
    for i, x in enumerate(nums):
        if target - x in seen:
            return [seen[target - x], i]
        seen[x] = i
    return []`
  },
  {
    id: "P_TP_INPLACE", type: "pattern", x: 250, y: 1000, w: 210, h: 50,
    title: "02. Two Pointers (Lent/Rapide)",
    desc: "Deux pointeurs dans le même sens (slow, fast) pour modifier un tableau sur place en O(1) espace.",
    clues: ["In-place, O(1) extra space, remove duplicates, move zeroes"],
    examples: ["Move Zeroes (LC 283)", "Remove Duplicates (LC 26)"],
    sheet: "../../sheet%20cheat/02_Two_Pointers.pdf",
    code: `def moveZeroes(nums: list[int]) -> None:
    slow = 0
    for fast in range(len(nums)):
        if nums[fast] != 0:
            nums[slow], nums[fast] = nums[fast], nums[slow]
            slow += 1`
  },
  {
    id: "P_STACK", type: "pattern", x: 490, y: 1000, w: 200, h: 50,
    title: "03. Monotonic Stack",
    desc: "Pile conservant un ordre monotone pour trouver le prochain élément plus grand/petit.",
    clues: ["Next greater/smaller element, parenthèses, collisions"],
    examples: ["Daily Temperatures (LC 739)", "Asteroid Collision (LC 735)"],
    sheet: "../../sheet%20cheat/03_Stack.pdf",
    code: `def dailyTemperatures(temps: list[int]) -> list[int]:
    res = [0] * len(temps)
    stack = []
    for i, t in enumerate(temps):
        while stack and temps[stack[-1]] < t:
            prev = stack.pop()
            res[prev] = i - prev
        stack.append(i)
    return res`
  },
  {
    id: "P_HEAP", type: "pattern", x: 720, y: 1000, w: 200, h: 50,
    title: "09. Heap (heapq)",
    desc: "File de priorité maintenant dynamiquement les K meilleurs éléments en O(n log k).",
    clues: ["Top K, Kth largest/smallest, stream, médiane"],
    examples: ["Kth Largest Element (LC 215)", "Top K Frequent Elements (LC 347)"],
    sheet: "../../sheet%20cheat/09_Heap.pdf",
    code: `import heapq

def findKthLargest(nums: list[int], k: int) -> int:
    heap = []
    for x in nums:
        heapq.heappush(heap, x)
        if len(heap) > k:
            heapq.heappop(heap)
    return heap[0]`
  }
];
