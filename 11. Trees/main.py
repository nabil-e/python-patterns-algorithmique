from collections import deque
from typing import Optional


class TreeNode:
    def __init__(
        self,
        val: int = 0,
        left: Optional["TreeNode"] = None,
        right: Optional["TreeNode"] = None,
    ):
        self.val = val
        self.left = left
        self.right = right


# --- Utilitaire de test local (format LeetCode [3, 9, 20, None, None, 15, 7]) ---
def construire_arbre(valeurs: list[Optional[int]]) -> Optional[TreeNode]:
    if not valeurs or valeurs[0] is None:
        return None
    root = TreeNode(valeurs[0])
    queue = deque([root])
    i = 1
    while queue and i < len(valeurs):
        curr = queue.popleft()
        if i < len(valeurs) and valeurs[i] is not None:
            curr.left = TreeNode(valeurs[i])
            queue.append(curr.left)
        i += 1
        if i < len(valeurs) and valeurs[i] is not None:
            curr.right = TreeNode(valeurs[i])
            queue.append(curr.right)
        i += 1
    return root


# --- Template 1 : Profondeur maximale par DFS (LeetCode 104) ---
def profondeur_max(root: Optional[TreeNode]) -> int:
    if not root:
        return 0
    return 1 + max(profondeur_max(root.left), profondeur_max(root.right))


# --- Template 2 : Parcours par niveau par BFS (LeetCode 102) ---
def parcours_par_niveau(root: Optional[TreeNode]) -> list[list[int]]:
    if not root:
        return []
    queue = deque([root])
    niveaux = []
    while queue:
        niveau = []
        for _ in range(len(queue)):
            node = queue.popleft()
            niveau.append(node.val)
            if node.left:
                queue.append(node.left)
            if node.right:
                queue.append(node.right)
        niveaux.append(niveau)
    return niveaux


# --- Template 3 : Valider un BST avec bornes min/max (LeetCode 98) ---
def est_bst_valide(
    root: Optional[TreeNode],
    borne_min: float = float("-inf"),
    borne_max: float = float("inf"),
) -> bool:
    if not root:
        return True
    if not (borne_min < root.val < borne_max):
        return False
    return est_bst_valide(root.left, borne_min, root.val) and est_bst_valide(
        root.right, root.val, borne_max
    )


if __name__ == "__main__":
    # Arbre : [3, 9, 20, None, None, 15, 7]
    arbre = construire_arbre([3, 9, 20, None, None, 15, 7])
    print("Profondeur max :", profondeur_max(arbre))         # 3
    print("Niveaux BFS    :", parcours_par_niveau(arbre))    # [[3], [9, 20], [15, 7]]

    # Test BST valide
    bst = construire_arbre([5, 3, 7, 2, 4, 6, 8])
    print("Est un BST ?   :", est_bst_valide(bst))           # True

# EXERCICES

# 102. Binary Tree Level Order Traversal
def levelOrder(root: TreeNode | None) -> list[list[int]]:
    if not root:
        return []
    result = []
    queue = deque([root])

    while queue:
        level = len(queue)
        current_level = []
        for _ in range(level):
            noeud = queue.popleft()
            current_level.append(noeud.val)
            if noeud.left:
                queue.append(noeud.left)
            if noeud.right:
                queue.append(noeud.right)
        result.append(current_level)
    return result

# 111. Minimum Depth of Binary Tree
def minDepth(root: TreeNode | None) -> int:
    if not root:
        return 0
    if not root.left:
        return 1 + minDepth(root.right)
    if not root.right:
        return 1 + minDepth(root.left)


    return 1 + min(minDepth(root.left), minDepth(root.right))

# 637. Average of Levels in Binary Tree
def averageOfLevels(root: TreeNode | None) -> list[float]:
    if not root:
        return []
    result = []
    queue = deque([root])

    while queue:
        level = len(queue)
        current_level = []
        for _ in range((level)):
            noeud = queue.popleft()
            current_level.append(noeud.val)
            if noeud.left:
                queue.append(noeud.left)
            if noeud.right:
                queue.append(noeud.right)
        result.append(sum(current_level)/len(current_level))
    return result

# 199. Binary Tree Right Side View
def rightSideView(root: TreeNode | None) -> list[int]:
    if not root:
        return []
    result = []
    queue = deque([root])

    while queue:
        level = len(queue)
        for _ in level:
            node = queue.popleft()
            if _ == level - 1:
                result.append(node.val)
            if node.left:
                queue.append(node.left)
            if node.right:
                queue.append(node.right)
    return result

# 112. Path Sum
def hasPathSum(root: TreeNode | None, targetSum: int) -> bool:
    if not root:
        return False
    if not root.left and not root.right:
        return root.val == targetSum
    new_targetSum = targetSum - root.val
    return (
        hasPathSum(root.left, new_targetSum) or 
        hasPathSum(root.right, new_targetSum)
    )

# 572. Subtree of Another Tree
