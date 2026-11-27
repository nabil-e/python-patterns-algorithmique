# 🧭 AlgoMonster Flowchart (Version Française) — Arbre de Décision LeetCode

> Adaptation structurée en français de l'organigramme décisionnel **[AlgoMonster Flowchart](https://algo.monster/flowchart)** : partez de la racine, répondez **Oui / Non** aux losanges orange de décision jusqu'à atteindre la feuille violette indiquant le pattern optimal.

---

## 1. Organigramme Visuel (Mermaid Flowchart)

*(Ce diagramme s'affiche nativement sur GitHub, Obsidian, Notion et VS Code)*

```mermaid
flowchart TD
    START(["🚀 DÉBUT : Analyser l'énoncé LeetCode"]) --> Q1{"La structure d'entrée est-elle<br/>non-linéaire ?<br/>(Tree, Graph, 2D Grid)"}

    %% BRANCHE NON-LINEAIRE (TREES / GRAPHS / GRIDS)
    Q1 -- Oui --> Q_TREE{"Est-ce un Arbre<br/>(Tree / BST) ?"}
    Q_TREE -- Oui --> Q_TREE_LVL{"Besoin d'un parcours<br/>niveau par niveau ?"}
    Q_TREE_LVL -- Oui --> P_TREE_BFS["🟣 BFS sur Arbre<br/>(collections.deque)"]
    Q_TREE_LVL -- Non --> P_TREE_DFS["🟣 DFS Récursif<br/>(Pre / In / Post-Order)"]

    Q_TREE -- Non (Graph / Grid) --> Q_DAG{"Y a-t-il des dépendances<br/>ou prérequis ? (DAG)"}
    Q_DAG -- Oui --> P_TOPO["🟣 Topological Sort<br/>(Algorithme de Kahn)"]
    Q_DAG -- Non --> Q_SHORT{"Cherche-t-on le<br/>plus court chemin ?"}
    Q_SHORT -- Oui --> Q_WEIGHT{"Le graphe a-t-il<br/>des poids > 1 ?"}
    Q_WEIGHT -- Oui --> P_DIJKSTRA["🟣 Dijkstra<br/>(heapq Min-Heap)"]
    Q_WEIGHT -- Non --> P_GRAPH_BFS["🟣 BFS sur Graphe/Grille<br/>(deque + visited)"]
    Q_SHORT -- Non --> Q_UF{"Fusion dynamique de groupes<br/>ou cycle non orienté ?"}
    Q_UF -- Oui --> P_UF["🟣 Union-Find (DSU)"]
    Q_UF -- Non --> P_GRAPH_DFS["🟣 DFS / BFS<br/>(Composantes connexes)"]

    %% BRANCHE LINEAIRE (ARRAYS / STRINGS / LINKED LISTS)
    Q1 -- Non (Séquence linéaire / Choix) --> Q_LL{"Est-ce une<br/>Linked List ?"}
    Q_LL -- Oui --> P_LL["🟣 Linked List Pointers<br/>(Dummy Node + Fast/Slow)"]

    Q_LL -- Non --> Q_SORTED{"Le tableau est-il trié<br/>ou l'espace de réponse monotone ?"}
    Q_SORTED -- Oui --> Q_BS{"Cherche-t-on une cible unique<br/>ou un seuil min/max ?"}
    Q_BS -- Oui --> P_BS["🟣 Binary Search<br/>(O(log N))"]
    Q_BS -- Non (Paire / Triplet) --> P_TP_OPP["🟣 Two Pointers Opposés<br/>(left / right)"]

    Q_SORTED -- Non --> Q_ALL{"Faut-il générer TOUTES les<br/>combinaisons / permutations ?<br/>(N <= 20)"}
    Q_ALL -- Oui --> P_BT["🟣 Backtracking<br/>(Choose -> Explore -> Unchoose)"]

    Q_ALL -- Non --> Q_OPT{"Cherche-t-on un optimum<br/>(min/max) ou nombre de façons ?"}
    Q_OPT -- Oui --> Q_GREEDY{"Un choix local évident<br/>garantit-il l'optimum global ?"}
    Q_GREEDY -- Oui --> P_GREEDY["🟣 Greedy (Glouton)"]
    Q_GREEDY -- Non --> P_DP["🟣 Dynamic Programming<br/>(@cache ou Tabulation)"]

    Q_OPT -- Non --> Q_SUB{"Travaille-t-on sur un<br/>sous-tableau / sous-chaîne contigu ?"}
    Q_SUB -- Oui --> Q_NEG{"Y a-t-il des nombres négatifs<br/>ou une somme exacte K ?"}
    Q_NEG -- Oui --> P_PREFIX["🟣 Prefix Sum + HashMap"]
    Q_NEG -- Non --> P_SW["🟣 Sliding Window"]

    Q_SUB -- Non --> Q_INT{"S'agit-il d'intervalles<br/>qui se chevauchent ?"}
    Q_INT -- Oui --> P_INT["🟣 Sorting Intervals"]

    Q_INT -- Non --> Q_TOPK{"Cherche-t-on le Top K,<br/>K-ième élément ou médiane ?"}
    Q_TOPK -- Oui --> P_HEAP["🟣 Heap / Priority Queue<br/>(heapq)"]

    Q_TOPK -- Non --> Q_NEXT{"Prochain élément plus grand/petit<br/>ou parenthèses imbriquées ?"}
    Q_NEXT -- Oui --> P_STACK["🟣 Monotonic Stack"]

    Q_NEXT -- Non --> Q_TRIE{"Recherche de préfixes<br/>dans un dictionnaire de mots ?"}
    Q_TRIE -- Oui --> P_TRIE["🟣 Trie (Prefix Tree)"]
    Q_TRIE -- Non --> P_HASH["🟣 Hashing (Dict / Set)<br/>ou Two Pointers In-Place"]

    classDef decision fill:#f97316,stroke:#c2410c,color:#ffffff,font-weight:bold;
    classDef leaf fill:#7c3aed,stroke:#5b21b6,color:#ffffff,font-weight:bold;
    classDef startNode fill:#0f172a,stroke:#334155,color:#ffffff,font-weight:bold;

    class START startNode;
    class Q1,Q_TREE,Q_TREE_LVL,Q_DAG,Q_SHORT,Q_WEIGHT,Q_UF,Q_LL,Q_SORTED,Q_BS,Q_ALL,Q_OPT,Q_GREEDY,Q_SUB,Q_NEG,Q_INT,Q_TOPK,Q_NEXT,Q_TRIE decision;
    class P_TREE_BFS,P_TREE_DFS,P_TOPO,P_DIJKSTRA,P_GRAPH_BFS,P_UF,P_GRAPH_DFS,P_LL,P_BS,P_TP_OPP,P_BT,P_GREEDY,P_DP,P_PREFIX,P_SW,P_INT,P_HEAP,P_STACK,P_TRIE,P_HASH leaf;
```

---

## 2. Guide Détaillé des Nœuds Feuilles (Explications & Exemples LeetCode)

### 🟣 Branche 1 : Structures Non-Linéaires (*Trees, Graphs, 2D Grids*)

| Nœud Feuille | Quand le choisir ? | Complexité | Exemples LeetCode classiques |
| :--- | :--- | :--- | :--- |
| **BFS sur Arbre** | Parcours niveau par niveau, largeur maximale, vue de droite/gauche. | $O(N)$ temps, $O(W)$ espace | *102. Binary Tree Level Order*, *199. Right Side View* |
| **DFS Récursif (Arbre)** | Hauteur, diamètre, ancêtre commun (LCA), validation de BST (*In-Order*). | $O(N)$ temps, $O(H)$ espace | *104. Max Depth*, *543. Diameter*, *98. Validate BST* |
| **Topological Sort (Kahn)** | Ordonnancement de tâches avec dépendances (*prerequisites*), détection de cycle orienté. | $O(V + E)$ | *207. Course Schedule*, *210. Course Schedule II* |
| **BFS sur Graphe / Grille** | **Plus court chemin** dans un graphe non pondéré ou une matrice 2D (labyrinthe, propagation). | $O(V + E)$ | *994. Rotting Oranges*, *1091. Shortest Path in Binary Matrix* |
| **Dijkstra (`heapq`)** | **Plus court chemin** dans un graphe pondéré à poids positifs ($\ge 0$). | $O((V + E) \log V)$ | *743. Network Delay Time*, *1631. Path With Minimum Effort* |
| **DFS / BFS Composantes** | Compter des îles, remplir une zone (*Flood Fill*), cloner un graphe. | $O(V + E)$ | *200. Number of Islands*, *133. Clone Graph* |
| **Union-Find (DSU)** | Connectivité dynamique, fusionner des composantes, cycle dans un graphe non orienté. | $O(lpha(N)) pprox O(1)$ | *684. Redundant Connection*, *547. Number of Provinces* |

---

### 🟣 Branche 2 : Tableaux Triés & Recherche (*Binary Search & Two Pointers*)

| Nœud Feuille | Quand le choisir ? | Complexité | Exemples LeetCode classiques |
| :--- | :--- | :--- | :--- |
| **Binary Search** | Tableau trié ou recherche d'une valeur minimale/maximale satisfaisant une condition monotone (*Binary Search on Answer*). | $O(\log N)$ ou $O(N \log M)$ | *704. Binary Search*, *875. Koko Eating Bananas*, *33. Search in Rotated Sorted Array* |
| **Two Pointers Opposés** | Trouver une paire ou un triplet dans un tableau trié, vérifier un palindrome, maximiser une aire. | $O(N)$ temps, $O(1)$ espace | *167. Two Sum II*, *15. 3Sum*, *11. Container With Most Water* |
| **Linked List Pointers** | Inversion sur place, détection de cycle (Floyd), milieu de liste ou fusion avec `dummy`. | $O(N)$ temps, $O(1)$ espace | *206. Reverse Linked List*, *141. Linked List Cycle*, *21. Merge Two Sorted Lists* |

---

### 🟣 Branche 3 : Combinatoire & Optimisation (*Backtracking, DP, Greedy*)

| Nœud Feuille | Quand le choisir ? | Complexité | Exemples LeetCode classiques |
| :--- | :--- | :--- | :--- |
| **Backtracking** | Contrainte $N \le 20$ et l'énoncé demande **toutes** les solutions possibles (*all subsets, permutations*). | $O(2^N)$ ou $O(N!)$ | *78. Subsets*, *46. Permutations*, *79. Word Search* |
| **Dynamic Programming** | Optimum (min/max) ou nombre de façons avec sous-problèmes chevauchants où un choix local peut bloquer la suite. | $O(N)$ ou $O(N \cdot M)$ | *70. Climbing Stairs*, *322. Coin Change*, *1143. Longest Common Subsequence* |
| **Greedy (Glouton)** | Un choix local évident (ex: prendre le plus grand saut ou l'intervalle qui finit le plus tôt) ne compromet jamais l'avenir. | $O(N)$ ou $O(N \log N)$ | *55. Jump Game*, *45. Jump Game II*, *435. Non-overlapping Intervals* |

---

### 🟣 Branche 4 : Sous-tableaux, Intervalles & Structures Spéciales

| Nœud Feuille | Quand le choisir ? | Complexité | Exemples LeetCode classiques |
| :--- | :--- | :--- | :--- |
| **Sliding Window** | Sous-tableau ou sous-chaîne **contiguë** avec contrainte monotone (nombres positifs, caractères uniques). | $O(N)$ | *3. Longest Substring Without Repeating Characters*, *209. Minimum Size Subarray Sum* |
| **Prefix Sum + HashMap** | Sous-tableau contigu avec **nombres négatifs** ou requêtes répétées de sommes sur plages. | $O(N)$ | *560. Subarray Sum Equals K*, *238. Product of Array Except Self* |
| **Sorting Intervals** | Plages `[start, end]` qui se chevauchent, fusion de créneaux ou nombre maximal de chevauchements. | $O(N \log N)$ | *56. Merge Intervals*, *57. Insert Interval*, *253. Meeting Rooms II* |
| **Heap / Priority Queue** | Top $K$ éléments, $K$-ième plus grand/petit, fusion de $K$ listes triées, médiane en flux continu. | $O(N \log K)$ | *215. Kth Largest Element*, *347. Top K Frequent Elements*, *23. Merge K Sorted Lists* |
| **Monotonic Stack** | Prochain élément plus grand/petit (*Next Greater Element*), parenthèses valides, collisions. | $O(N)$ | *739. Daily Temperatures*, *20. Valid Parentheses*, *735. Asteroid Collision* |
| **Hashing (`dict` / `set`)** | Recherche instantanée en $O(1)$, détection de doublons, comptage de fréquences, anagrammes. | $O(N)$ | *1. Two Sum*, *49. Group Anagrams*, *128. Longest Consecutive Sequence* |
| **Trie (Prefix Tree)** | Recherche rapide par préfixe dans un dictionnaire de mots, autocomplétion. | $O(L)$ par requête | *208. Implement Trie*, *211. Design Add and Search Words* |
