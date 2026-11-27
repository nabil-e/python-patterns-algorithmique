# 🧠 Patterns Algorithmiques & Préparation LeetCode (Python)

<p align="center">
  <a href="https://nabil-e.github.io/python-patterns-algorithmique/">
    <img src="flowchart_interview_cheat/flowchart_web/flowchart_button.svg" alt="Essayer le Flowchart Interactif" />
  </a>
</p>

Ce dépôt rassemble un programme complet pour maîtriser les **14 patterns algorithmiques essentiels** en Python pur (sans bibliothèque externe). Il réunit des cours théoriques, des **notebooks Jupyter interactifs**, des squelettes typés, des fiches mémo (`.md` et `.pdf`), un flowchart web cliquable, un carnet de suivi sur 126 problèmes et 177 flashcards (Anki + terminal).

---

## 🎯 Objectifs du dépôt

- **Identifier rapidement le bon algorithme** face à un énoncé inconnu grâce au flowchart interactif et à l'analyse des contraintes ($N$).
- **Apprendre par la pratique guidée** grâce aux **notebooks Jupyter interactifs** (`cours_guides_interactifs/`) à compléter pas à pas.
- **Maîtriser 14 patterns clés** avec des implémentations modernes en Python 3.10+ (`collections`, `heapq`, `bisect`, `itertools`, `functools`).
- **Réviser efficacement** avec des fiches synthétiques d'une page (`.md` et `.pdf`), 177 cartes Anki et un quiz CLI chronométré.

---

## 🗂 Structure du dépôt

### 1. Outils de pilotage & révision (à la racine)
- 🌐 **[index.html](./index.html)** : Page d'entrée GitHub Pages redirigeant vers le flowchart interactif.
- 🗺️ **[LEARNING_PATH.md](./LEARNING_PATH.md)** : Calendrier d'entraînement jour par jour sur **4 semaines (28 jours)** et critères de validation d'un pattern.
- 🧩 **[00_squelettes_patterns.md](./00_squelettes_patterns.md)** : Squelettes génériques à trous (*boilerplates* typés) des **14 patterns** pour démarrer sans page blanche.
- 📋 **[28_revision_mixte_et_carnet_de_bord.md](./28_revision_mixte_et_carnet_de_bord.md)** : Carnet de suivi des **126 exercices** (sans indice de thème), avec cases à cocher `[ ]` et notes personnelles.
- 🗂️ **[29_flashcards_patterns.md](./29_flashcards_patterns.md)** : **177 cartes mémo** (diagnostic `0_Deviner_Pattern` + 14 thèmes).
- 📥 **[30_flashcards_anki.csv](./30_flashcards_anki.csv)** : Fichier CSV prêt à importer dans **Anki**.
- 🖥️ **[quiz_cli.py](./quiz_cli.py)** : Quiz interactif en terminal (score, pourcentage, chronomètre et rejeu des erreurs).

### 2. Cours Guidés Interactifs — Notebooks Jupyter ([`cours_guides_interactifs/`](./cours_guides_interactifs/))
Parcours progressif sous forme de **notebooks Jupyter (`.ipynb`)** à exécuter et compléter directement en local (VS Code / JupyterLab) :
- **Méthode universelle & Guide des notebooks** : Démarche structurée pour analyser un énoncé avant d'écrire la moindre ligne de code, accompagnée de l'ordre conseillé.
- **Notions fondamentales (`notions_fondamentales.ipynb`)** : Rappels ciblés sur les structures de données et mécaniques clés lorsque le thème le nécessite.
- **Cours guidés (`cours_guide.ipynb`)** : Construction pas à pas de chaque pattern avec explications visuelles et cellules à trous.
- **Exercices pratiques (`exercices.ipynb`)** : Mise en application immédiate avec jeux de tests intégrés pour valider vos fonctions.
- **Ordre recommandé :** *Méthode universelle $\rightarrow$ Notions fondamentales (si disponibles) $\rightarrow$ Cours guidé $\rightarrow$ Exercices*.

### 3. Flowchart Interactif & Guides d'Entretien ([`Flowchart & interview cheat/`](./flowchart_interview_cheat/))
- 🧭 **Flowchart Web Interactif** : [Version en ligne](https://nabil-e.github.io/python-patterns-algorithmique/) • [Code source (`flowchart.html`)](./flowchart_interview_cheat/flowchart_web/flowchart.html) — Arbre de décision cliquable avec *Strong clues*, exemples LeetCode et templates Python copiables.
- 🔀 **Organigramme AlgoMonster (FR)** : [Markdown cliquable](./flowchart_interview_cheat/AlgoMonster_Flowchart_FR.md) • [PDF A4 Paysage](./flowchart_interview_cheat/AlgoMonster_Flowchart_FR.pdf)
- 📝 **Coding Interview Cheat Sheet (FR)** : [Markdown](./flowchart_interview_cheat/CodingInterviewCheatSheet_FR.md) • [PDF 2 pages](./flowchart_interview_cheat/CodingInterviewCheatSheet_FR.pdf) — Synthèse des algorithmes, astuces Python natives et stratégie de révision à J+3.
- ⏱️ **Guide des Contraintes ($N$)** : [Format A4](./flowchart_interview_cheat/Guide_Contraintes_N_A4.pdf) • [Format A5](./flowchart_interview_cheat/Guide_Contraintes_N_A5.pdf) — Correspondance taille d'entrée $N \rightarrow$ complexité Big-O maximale.
---

### 4. Cheat Sheets & Arbre de Décision ([`sheet cheat/`](./sheet%20cheat/))
Fiches mémo d'une page A4 (idée centrale, complexités, mots-clés anglais LeetCode, variantes, pièges et 2 squelettes Python typés) :

- 🌳 **Arbre de Décision (14 patterns)** : [Markdown](./sheet%20cheat/00_Arbre_Decision_Patterns.md) • [PDF](./sheet%20cheat/00_Arbre_Decision_Patterns.pdf)
- **01. Hashing** : [Markdown](./sheet%20cheat/01_Hashing.md) • [PDF](./sheet%20cheat/01_Hashing.pdf)
- **02. Two Pointers** : [Markdown](./sheet%20cheat/02_Two_Pointers.md) • [PDF](./sheet%20cheat/02_Two_Pointers.pdf)
- **03. Stack** : [Markdown](./sheet%20cheat/03_Stack.md) • [PDF](./sheet%20cheat/03_Stack.pdf)
- **04. Binary Search** : [Markdown](./sheet%20cheat/04_Binary_Search.md) • [PDF](./sheet%20cheat/04_Binary_Search.pdf)
- **05. Sliding Window** : [Markdown](./sheet%20cheat/05_Sliding_Window.md) • [PDF](./sheet%20cheat/05_Sliding_Window.pdf)
- **06. Prefix Suffix Sum** : [Markdown](./sheet%20cheat/06_Prefix_Suffix_Sum.md) • [PDF](./sheet%20cheat/06_Prefix_Suffix_Sum.pdf)
- **07. Greedy (Glouton)** : [Markdown](./sheet%20cheat/07_Greedy.md) • [PDF](./sheet%20cheat/07_Greedy.pdf)
- **08. Sorting Intervals** : [Markdown](./sheet%20cheat/08_Sorting_Intervals.md) • [PDF](./sheet%20cheat/08_Sorting_Intervals.pdf)
- **09. Heap (Tas Binaire)** : [Markdown](./sheet%20cheat/09_Heap.md) • [PDF](./sheet%20cheat/09_Heap.pdf)
- **10. Linked Lists** : [Markdown](./sheet%20cheat/10_Linked_Lists.md) • [PDF](./sheet%20cheat/10_Linked_Lists.pdf)
- **11. Trees** : [Markdown](./sheet%20cheat/11_Trees.md) • [PDF](./sheet%20cheat/11_Trees.pdf)
- **12. Backtracking** : [Markdown](./sheet%20cheat/12_Backtracking.md) • [PDF](./sheet%20cheat/12_Backtracking.pdf)
- **13. Graphs** : [Markdown](./sheet%20cheat/13_Graphs.md) • [PDF](./sheet%20cheat/13_Graphs.pdf)
- **14. Dynamic Programming** : [Markdown](./sheet%20cheat/14_Dynamic_Programming.md) • [PDF](./sheet%20cheat/14_Dynamic_Programming.pdf)

---

### 5. Modules d'apprentissage complet (14 dossiers thématiques)
Chaque dossier regroupe **4 ressources** : la théorie et ses cas limites (`*_theorie.md`), les astuces d'implémentation typées (`*_code_astuces.md`), une liste d'exercices sans spoiler (`*_exercices.md`) et un bac à sable exécutable (`main.py`).

- **Vague 1 — Fondamentaux :**
  - [`01. Hashing/`](./01.%20Hashing/) (`01` à `03` + `main.py`)
  - [`02. Two Pointers/`](./02.%20Two%20Pointers/) (`04` à `06` + `main.py`)
  - [`03. Stack/`](./03.%20Stack/) (`07` à `09` + `main.py`)
  - [`04. Binary Search/`](./04.%20Binary%20Search/) (`10` à `12` + `main.py`)
  - [`05. Sliding Window/`](./05.%20Sliding%20Window/) (`13` à `15` + `main.py`)
- **Vague 2 — Précalculs, Glouton, Intervalles & Tas :**
  - [`06. Prefix Suffix Sum/`](./06.%20Prefix%20Suffix%20Sum/) (`16` à `18` + `main.py`)
  - [`07. Greedy (Glouton)/`](./07.%20Greedy%20(Glouton)/) (`19` à `21` + `main.py`)
  - [`08. Sorting Intervals/`](./08.%20Sorting%20Intervals/) (`22` à `24` + `main.py`)
  - [`09. Heap (Tas Binaire)/`](./09.%20Heap%20(Tas%20Binaire)/) (`25` à `27` + `main.py`)
- **Vague 3 — Listes Chaînées & Arbres :**
  - [`10. Linked Lists/`](./10.%20Linked%20Lists/) (`31` à `33` + `main.py`)
  - [`11. Trees/`](./11.%20Trees/) (`34` à `36` + `main.py`)
- **Vague 4 — Exploration, Graphes & Programmation Dynamique :**
  - [`12. Backtracking/`](./12.%20Backtracking/) (`37` à `39` + `main.py`)
  - [`13. Graphs/`](./13.%20Graphs/) (`40` à `42` + `main.py`)
  - [`14. Dynamic Programming/`](./14.%20Dynamic%20Programming/) (`43` à `45` + `main.py`)

---

## 🚀 Méthode d'entraînement recommandée

1. **Planifier :** Suivre le calendrier sur 28 jours dans [`LEARNING_PATH.md`](./LEARNING_PATH.md).
2. **Assimiler :** Lire la fiche théorique (`*_theorie.md`) ou compléter le notebook interactif correspondant dans [`cours_guides_interactifs/`](./cours_guides_interactifs/).
3. **Diagnostiquer :** Utiliser le [Flowchart Interactif](https://nabil-e.github.io/python-patterns-algorithmique/) et le guide des contraintes ($N$) face à un nouvel énoncé.
4. **Coder :** Partir du squelette dans [`00_squelettes_patterns.md`](./00_squelettes_patterns.md), résoudre les exercices dans `main.py` (15 minutes minimum avant d'ouvrir les indices).
5. **Mémoriser :** Lancer `python quiz_cli.py` (en visant ≥ 85 % sur `0_Deviner_Pattern`) ou réviser sur Anki via [`30_flashcards_anki.csv`](./30_flashcards_anki.csv).
6. **Suivre :** Cocher chaque problème résolu dans [`28_revision_mixte_et_carnet_de_bord.md`](./28_revision_mixte_et_carnet_de_bord.md) et noter vos pièges rencontrés.

---

## 🛠️ Prérequis techniques

- **Python 3.10+** (typage natif `list[int]`, `dict[str, int]`, etc.).
- **Aucune dépendance externe** pour les scripts et exercices (100 % bibliothèque standard : `collections`, `heapq`, `bisect`, `itertools`, `functools`, `math`, `csv`, `random`).
- **Jupyter / VS Code** (extension *Jupyter*) uniquement pour exécuter les notebooks de `cours_guides_interactifs/`.
