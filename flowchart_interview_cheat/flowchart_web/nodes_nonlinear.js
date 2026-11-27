export const nonLinearNodes = [
  {
    id: "Q1", type: "question", x: 1750, y: 30, w: 260, h: 52,
    title: "Structure non-linéaire ? (Tree, Graph, 2D Grid)",
    desc: "Commencez par vérifier si les données forment un arbre, un graphe (sommets/arêtes) ou une matrice 2D connectée.",
    clues: ["Mots-clés : root, binary tree, BST, grid, islands, prerequisites", "Relations parent/enfant ou voisins 4-directions"],
    examples: ["Number of Islands (LC 200)", "Binary Tree Level Order (LC 102)"],
    sheet: "../../sheet%20cheat/13_Graphs.pdf"
  },
  {
    id: "Q_TREE", type: "question", x: 2350, y: 150, w: 220, h: 50,
    title: "Est-ce un Arbre (Tree / BST) ?",
    desc: "Un arbre est un graphe acyclique connexe avec une racine (root) et des pointeurs left / right.",
    clues: ["Signature avec TreeNode", "Propriété BST : gauche < nœud < droite"],
    examples: ["Invert Binary Tree (LC 226)", "Validate BST (LC 98)"],
    sheet: "../../sheet%20cheat/11_Trees.pdf"
  },
  {
    id: "Q_TREE_LVL", type: "question", x: 2050, y: 280, w: 220, h: 50,
    title: "Parcours niveau par niveau ?",
    desc: "Devez-vous traiter les nœuds étage par étage (largeur) ou explorer jusqu'aux feuilles (profondeur) ?",
    clues: ["Level order, vue de droite, largeur max -> BFS", "Profondeur, diamètre, ancêtre commun -> DFS"],
    examples: ["Level Order Traversal (LC 102)", "Maximum Depth (LC 104)"],
    sheet: "../../sheet%20cheat/11_Trees.pdf"
  },
  {
    id: "P_TREE_BFS", type: "pattern", x: 1920, y: 420, w: 200, h: 50,
    title: "11. BFS sur Arbre (deque)",
    desc: "Utilise une file FIFO (collections.deque) en capturant len(q) au début de chaque niveau.",
    clues: ["Mots-clés : level by level, right side view, zigzag"],
    examples: ["Binary Tree Level Order Traversal (LC 102)", "Right Side View (LC 199)"],
    sheet: "../../sheet%20cheat/11_Trees.pdf",
    code: `from collections import deque

def levelOrder(root):
    if not root: return []
    res, q = [], deque([root])
    while q:
        level = []
        for _ in range(len(q)):
            node = q.popleft()
            level.append(node.val)
            if node.left: q.append(node.left)
            if node.right: q.append(node.right)
        res.append(level)
    return res`
  },
  {
    id: "P_TREE_DFS", type: "pattern", x: 2150, y: 420, w: 200, h: 50,
    title: "11. DFS Récursif (Arbre)",
    desc: "Exploration récursive : Pre-Order, In-Order (trié sur BST) ou Post-Order (remonter les hauteurs).",
    clues: ["Hauteur, diamètre, chemin racine-feuille, validation BST"],
    examples: ["Diameter of Binary Tree (LC 543)", "Lowest Common Ancestor (LC 236)"],
    sheet: "../../sheet%20cheat/11_Trees.pdf",
    code: `def maxDepth(root) -> int:
    if not root:
        return 0
    return 1 + max(maxDepth(root.left), maxDepth(root.right))`
  },
  {
    id: "Q_DAG", type: "question", x: 2650, y: 280, w: 230, h: 50,
    title: "Dépendances / Prérequis (DAG) ?",
    desc: "Existe-t-il un ordre de tâches imposé (A avant B) ou une détection de cycle orienté ?",
    clues: ["Mots-clés : prerequisites, course schedule, build order"],
    examples: ["Course Schedule (LC 207)", "Course Schedule II (LC 210)"],
    sheet: "../../sheet%20cheat/13_Graphs.pdf"
  },
  {
    id: "P_TOPO", type: "pattern", x: 2450, y: 420, w: 210, h: 50,
    title: "13. Topological Sort (Kahn)",
    desc: "Calcule le degré entrant (indegree) et traite les nœuds à 0 via une file deque.",
    clues: ["Graphe orienté acyclique (DAG)", "Si len(order) < n -> cycle détecté"],
    examples: ["Course Schedule (LC 207)", "Alien Dictionary (LC 269)"],
    sheet: "../../sheet%20cheat/13_Graphs.pdf",
    code: `from collections import deque

def topoSort(n, edges):
    adj = [[] for _ in range(n)]
    indeg = [0] * n
    for u, v in edges:
        adj[u].append(v); indeg[v] += 1
    q = deque([i for i in range(n) if indeg[i] == 0])
    order = []
    while q:
        u = q.popleft(); order.append(u)
        for v in adj[u]:
            indeg[v] -= 1
            if indeg[v] == 0: q.append(v)
    return order if len(order) == n else []`
  },
  {
    id: "Q_SHORT", type: "question", x: 2780, y: 420, w: 210, h: 50,
    title: "Plus court chemin ?",
    desc: "Cherchez-vous le nombre minimum d'étapes ou le coût minimal entre un départ et une arrivée ?",
    clues: ["Shortest path, minimum steps, nearest exit"],
    examples: ["Rotting Oranges (LC 994)", "Network Delay Time (LC 743)"],
    sheet: "../../sheet%20cheat/13_Graphs.pdf"
  },
  {
    id: "Q_WEIGHT", type: "question", x: 2560, y: 560, w: 220, h: 50,
    title: "Graphe pondéré (poids > 1) ?",
    desc: "Les arêtes ont-elles des coûts/temps différents (Dijkstra) ou un poids uniforme de 1 (BFS) ?",
    clues: ["Poids égaux / grille -> BFS", "Coûts variables > 0 -> Dijkstra"],
    examples: ["Network Delay Time (LC 743)", "Shortest Path in Binary Matrix (LC 1091)"],
    sheet: "../../sheet%20cheat/13_Graphs.pdf"
  },
  {
    id: "P_DIJKSTRA", type: "pattern", x: 2420, y: 700, w: 210, h: 50,
    title: "09+13. Dijkstra (Min-Heap)",
    desc: "Explore toujours le sommet de coût cumulé minimal via heapq (poids positifs).",
    clues: ["Graphe pondéré (poids > 0), temps/coût minimum"],
    examples: ["Network Delay Time (LC 743)", "Cheapest Flights Within K Stops (LC 787)"],
    sheet: "../../sheet%20cheat/09_Heap.pdf",
    code: `import heapq

def dijkstra(n, adj, start):
    dist = {i: float('inf') for i in range(n)}
    dist[start] = 0
    pq = [(0, start)]
    while pq:
        d, u = heapq.heappop(pq)
        if d > dist[u]: continue
        for v, w in adj[u]:
            if d + w < dist[v]:
                dist[v] = d + w
                heapq.heappush(pq, (dist[v], v))
    return dist`
  },
  {
    id: "P_GRAPH_BFS", type: "pattern", x: 2660, y: 700, w: 210, h: 50,
    title: "13. BFS Grille/Graphe (deque)",
    desc: "Garantit le plus court chemin en nombre de pas. Marquez visited dès l'ajout dans la file.",
    clues: ["Grille 2D non pondérée, propagation multi-sources"],
    examples: ["Rotting Oranges (LC 994)", "01 Matrix (LC 542)"],
    sheet: "../../sheet%20cheat/13_Graphs.pdf",
    code: `from collections import deque

def bfsGrid(grid, r0, c0):
    R, C = len(grid), len(grid[0])
    q = deque([(r0, c0, 0)])
    visited = {(r0, c0)}
    while q:
        r, c, dist = q.popleft()
        for dr, dc in [(1,0),(-1,0),(0,1),(0,-1)]:
            nr, nc = r + dr, c + dc
            if 0 <= nr < R and 0 <= nc < C and (nr, nc) not in visited:
                visited.add((nr, nc))
                q.append((nr, nc, dist + 1))`
  },
  {
    id: "Q_UF", type: "question", x: 2980, y: 560, w: 230, h: 50,
    title: "Fusion dynamique / Cycle ?",
    desc: "Devez-vous fusionner des ensembles dynamiquement ou parcourir des composantes statiques ?",
    clues: ["Connecter des nœuds au fil de l'eau -> Union-Find", "Grille statique -> DFS"],
    examples: ["Redundant Connection (LC 684)", "Number of Islands (LC 200)"],
    sheet: "../../sheet%20cheat/13_Graphs.pdf"
  },
  {
    id: "P_UF", type: "pattern", x: 2910, y: 700, w: 200, h: 50,
    title: "13. Union-Find (DSU)",
    desc: "Maintient des composantes connexes dynamiques en O(α(n)) avec compression de chemin.",
    clues: ["Fusionner des groupes, détecter un cycle non orienté"],
    examples: ["Redundant Connection (LC 684)", "Number of Provinces (LC 547)"],
    sheet: "../../sheet%20cheat/13_Graphs.pdf",
    code: `class DSU:
    def __init__(self, n: int):
        self.parent = list(range(n))
    def find(self, x: int) -> int:
        if self.parent[x] != x:
            self.parent[x] = self.find(self.parent[x])
        return self.parent[x]
    def union(self, a: int, b: int) -> bool:
        ra, rb = self.find(a), self.find(b)
        if ra == rb: return False
        self.parent[ra] = rb
        return True`
  },
  {
    id: "P_GRAPH_DFS", type: "pattern", x: 3140, y: 700, w: 200, h: 50,
    title: "13. DFS Grille / Graphe",
    desc: "Explore récursivement toutes les cellules connectées d'une composante.",
    clues: ["Compter les îles, aire maximale, flood fill"],
    examples: ["Number of Islands (LC 200)", "Max Area of Island (LC 695)"],
    sheet: "../../sheet%20cheat/13_Graphs.pdf",
    code: `def numIslands(grid) -> int:
    R, C = len(grid), len(grid[0])
    def dfs(r, c):
        if not (0 <= r < R and 0 <= c < C) or grid[r][c] != "1":
            return
        grid[r][c] = "0"
        for dr, dc in [(1,0),(-1,0),(0,1),(0,-1)]:
            dfs(r + dr, c + dc)
    count = 0
    for r in range(R):
        for c in range(C):
            if grid[r][c] == "1":
                dfs(r, c); count += 1
    return count`
  }
];