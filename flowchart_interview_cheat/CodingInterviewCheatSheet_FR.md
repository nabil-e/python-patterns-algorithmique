# 🧠 Coding Interview Cheat Sheet — Arbre de Décision & Astuces Python

> **Guide synthétique en français** (conservant la terminologie technique standard *IT / DSA* utilisée sur LeetCode et en entretien).

---

## 1. Arbre de Décision : Identifier le bon Algorithme

### 🌐 A. Graphes & Grilles 2D (*Graphs & 2D Grids*)
| Type de problème | Condition / Structure | Algorithme / Structure à choisir | Complexité |
| :--- | :--- | :--- | :--- |
| **Plus court chemin** (*Shortest Path*) | Graphe **non pondéré** (coût = 1 par arête/pas) | **BFS** (`collections.deque` + `visited`) | $O(V + E)$ |
| **Plus court chemin** (*Shortest Path*) | Graphe **pondéré** avec poids **positifs ($\ge 0$)** | **Dijkstra** (`heapq` Min-Heap) | $O((V + E) \log V)$ |
| **Plus court chemin** (*Shortest Path*) | Graphe **pondéré** avec poids **négatifs** | **Bellman-Ford** (ou SPFA) | $O(V \cdot E)$ |
| **Composantes connexes / Îles** | Explorer toute une zone ou vérifier un chemin | **DFS** (récursif ou pile) / **BFS** | $O(V + E)$ |
| **Connectivité dynamique** | Fusionner des groupes ou détecter un cycle non orienté | **Union-Find** (*Disjoint Set Union - DSU*) | $O(lpha(N)) pprox O(1)$ |
| **Dépendances / Prérequis** | Graphe orienté acyclique (*DAG*), ordre d'exécution | **Topological Sort** (Algorithme de **Kahn** / BFS) | $O(V + E)$ |
| **Arbre couvrant minimal** | Relier tous les nœuds à coût total minimum | **MST** (*Kruskal* + Union-Find ou *Prim* + Heap) | $O(E \log E)$ |

### 🌳 B. Arbres (*Trees & BST*)
| Type de problème | Condition / Structure | Algorithme / Structure à choisir | Complexité |
| :--- | :--- | :--- | :--- |
| **Parcours par niveau** | Largeur d'arbre, vue de droite, niveau par niveau | **BFS** (`deque` avec boucle `for _ in range(len(q))`) | $O(N)$ temps, $O(W)$ espace |
| **Profondeur / Chemins / Sous-arbres** | Hauteur, diamètre, LCA, somme racine-feuille | **DFS Récursif** (*Post-Order* le plus fréquent) | $O(N)$ temps, $O(H)$ espace |
| **Arbre Binaire de Recherche (BST)** | Recherche, validation, $k$-ième plus petit élément | **DFS In-Order** (produit un ordre trié) | $O(N)$ temps, $O(H)$ espace |

### 📊 C. Tableaux & Chaînes (*Arrays & Strings*)
| Type de problème | Condition / Structure | Algorithme / Structure à choisir | Complexité |
| :--- | :--- | :--- | :--- |
| **Recherche dans un espace trié** | Tableau trié ou **fonction monotone** (*Binary Search on Answer*) | **Binary Search** (`bisect` / `left <= right`) | $O(\log N)$ |
| **Paires / Triplets / Tri sur place** | Tableau trié (opposés) ou modification *in-place* | **Two Pointers** (*Opposite* ou *Slow/Fast*) | $O(N)$ temps, $O(1)$ espace |
| **Sous-tableau / Sous-chaîne contiguë** | Taille fixe ou contrainte monotone (nombres positifs) | **Sliding Window** (`left` / `right`) | $O(N)$ |
| **Somme de sous-tableau = $K$** | Présence de **nombres négatifs** ou requêtes de plages répétées | **Prefix Sum + HashMap** | $O(N)$ temps, $O(N)$ espace |
| **Prochain élément plus grand/petit** | Comparaison avec voisins proches, températures, histogrammes | **Monotonic Stack** (Pile monotone) | $O(N)$ |
| **Intervalles / Plages horaires** | Fusion, chevauchement (*overlap*), salles de réunion | **Sorting Intervals** (tri par début ou par fin) | $O(N \log N)$ |

### 🧩 D. Combinatoire, Optimisation & Structures Spéciales
| Type de problème | Condition / Structure | Algorithme / Structure à choisir | Complexité |
| :--- | :--- | :--- | :--- |
| **Toutes les solutions explicites** | Générer *subsets*, *permutations*, *combinations* ($N \le 20$) | **Backtracking** (*Choose $ightarrow$ Explore $ightarrow$ Unchoose*) | $O(2^N)$ ou $O(N!)$ |
| **Optimum ou nombre de façons** | Sous-problèmes chevauchants, choix local glouton insuffisant | **Dynamic Programming (DP)** (`@cache` ou Tabulation) | $O(N)$ à $O(N \cdot M)$ |
| **Choix local optimal évident** | Sauts minimaux, maximisation directe sans retour arrière | **Greedy** (Glouton) | $O(N)$ ou $O(N \log N)$ |
| **Top $K$ / Médiane / Flux continu** | Extraire dynamiquement le min ou le max | **Heap / Priority Queue** (`heapq`) ou **QuickSelect** | $O(N \log K)$ |
| **Recherche rapide / Doublons** | Fréquences, anagrammes, complément en $O(1)$ | **Hashing** (`dict`, `set`, `Counter`, `defaultdict`) | $O(N)$ temps, $O(N)$ espace |
| **Préfixes de mots / Autocomplétion** | Dictionnaire de chaînes, recherche par préfixe | **Trie** (*Prefix Tree*) | $O(L)$ par mot |
| **Listes chaînées (*Linked Lists*)** | Inversion, détection de cycle, milieu de liste | **Two Pointers (Fast & Slow)** + **Dummy Node** | $O(N)$ temps, $O(1)$ espace |

---

## 2. Astuces Python Essentielles pour les Entretiens

1. **List Comprehensions & Générateurs :** Concis et rapides pour filtrer/transformer (`[x**2 for x in nums if x > 0]`, `any(...)`, `all(...)`).
2. **Module `itertools` :**
   - `itertools.accumulate(nums)` : génère instantanément un **Prefix Sum**.
   - `itertools.permutations(arr)` / `itertools.combinations(arr, k)` : utile pour vérifier une force brute ou de très petites entrées.
3. **Mémoïsation en 1 ligne (`@cache`) :**
   - `from functools import cache` transforme une fonction récursive DP *Top-Down* en $O(N)$ sans gérer de dictionnaire `memo` manuellement (attention : arguments doivent être **hashables**, donc `tuple` au lieu de `list`).
4. **Recherche Binaire native (`bisect`) :**
   - `bisect_left(arr, x)` : premier index où insérer `x` (borne inférieure).
   - `bisect_right(arr, x)` : index juste après la dernière occurrence de `x` (borne supérieure).
5. **Fonctions imbriquées (*Nested Functions*) :** Définir `def dfs(node):` à l'intérieur de la méthode principale évite de passer `self`, `grid`, `visited` ou `res` à chaque appel récursif.
6. **Tuples & Unpacking :** Échange sans variable temporaire (`a, b = b, a`) et clés composites naturelles dans un `set` ou `dict` (`visited.add((r, c))`).
7. **Tris personnalisés (`key=lambda`) :**
   - `intervals.sort(key=lambda x: (x[0], -x[1]))` trie par début croissant, puis fin décroissante en cas d'égalité.

---

## 3. Modéliser une Grille 2D en Graphe (*2D Grid as a Graph*)

Une matrice `grid` de taille `ROWS x COLS` est un **graphe implicite** où chaque cellule `(r, c)` est un nœud connecté à ses **4 voisins orthogonaux** :

```python
ROWS, COLS = len(grid), len(grid[0])
DIRECTIONS = [(1, 0), (-1, 0), (0, 1), (0, -1)]  # Bas, Haut, Droite, Gauche

def get_neighbors(r: int, c: int):
    for dr, dc in DIRECTIONS:
        nr, nc = r + dr, c + dc
        if 0 <= nr < ROWS and 0 <= nc < COLS:
            yield nr, nc
```

---

## 4. Stratégie d'Apprentissage : *Spaced Repetition* (J+3)

1. **Jour J (Tentative active - 25 min max) :** Lire l'énoncé, identifier le pattern via l'arbre de décision, coder la solution. Si bloqué après 25 min, étudier la solution optimale.
2. **Analyse post-résolution :** Noter le **déclencheur** (*trigger*) de l'énoncé et la complexité Temps/Espace.
3. **Rappel à J+3 (Sans regarder le code) :** Ré-implémenter la solution de mémoire en verbalisant chaque étape.
4. **Consolidation à J+14 :** Résoudre un problème similaire du même pattern pour valider le transfert de compétence.
