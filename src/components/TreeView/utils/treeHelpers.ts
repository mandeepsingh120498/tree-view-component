import type { TreeDropPosition, TreeNode } from "../types";

type ExtractNodeResult = {
  updatedTree: TreeNode[];
  removedNode: TreeNode | null;
};

const cloneNodeWithParent = (
  node: TreeNode,
  parentId: string | null
): TreeNode => ({
  ...node,
  parentId,
});

export const findNode = (
  nodes: TreeNode[],
  id: string
): TreeNode | null => {
  for (const node of nodes) {
    if (node.id === id) {
      return node;
    }

    if (node.children?.length) {
      const found = findNode(node.children, id);
      if (found) {
        return found;
      }
    }
  }

  return null;
};

const findParentId = (
  nodes: TreeNode[],
  id: string,
  parentId: string | null = null
): string | null | undefined => {
  for (const node of nodes) {
    if (node.id === id) {
      return parentId;
    }

    if (node.children?.length) {
      const found = findParentId(node.children, id, node.id);
      if (found !== undefined) {
        return found;
      }
    }
  }

  return undefined;
};

const containsNode = (node: TreeNode, targetId: string): boolean => {
  if (node.id === targetId) {
    return true;
  }

  if (!node.children?.length) {
    return false;
  }

  return node.children.some((child) => containsNode(child, targetId));
};

export const updateNode = (
  nodes: TreeNode[],
  id: string,
  updater: (node: TreeNode) => TreeNode
): TreeNode[] => {
  return nodes.map((node) => {
    if (node.id === id) {
      return updater(node);
    }

    if (node.children?.length) {
      return {
        ...node,
        children: updateNode(node.children, id, updater),
      };
    }

    return node;
  });
};

export const deleteNode = (
  nodes: TreeNode[],
  id: string
): TreeNode[] => {
  return nodes
    .filter((node) => node.id !== id)
    .map((node) => ({
      ...node,
      children: node.children?.length
        ? deleteNode(node.children, id)
        : node.children,
    }));
};

export const addNode = (
  nodes: TreeNode[],
  parentId: string,
  newNode: TreeNode
): TreeNode[] => {
  return nodes.map((node) => {
    if (node.id === parentId) {
      return {
        ...node,
        isExpanded: true,
        children: [
          ...(node.children || []),
          cloneNodeWithParent(newNode, parentId),
        ],
      };
    }

    if (node.children?.length) {
      return {
        ...node,
        children: addNode(node.children, parentId, newNode),
      };
    }

    return node;
  });
};

const removeNode = (
  nodes: TreeNode[],
  id: string
): ExtractNodeResult => {
  let removedNode: TreeNode | null = null;

  const updatedTree = nodes
    .filter((node) => {
      if (node.id === id) {
        removedNode = node;
        return false;
      }

      return true;
    })
    .map((node) => {
      if (!node.children?.length) {
        return node;
      }

      const result = removeNode(node.children, id);
      if (!result.removedNode) {
        return node;
      }

      removedNode = result.removedNode;
      return {
        ...node,
        children: result.updatedTree,
      };
    });

  return { updatedTree, removedNode };
};

const insertRelative = (
  nodes: TreeNode[],
  overId: string,
  nodeToInsert: TreeNode,
  position: "before" | "after"
): { updatedTree: TreeNode[]; inserted: boolean } => {
  const index = nodes.findIndex((node) => node.id === overId);

  if (index !== -1) {
    const next = [...nodes];
    const insertIndex = position === "before" ? index : index + 1;
    next.splice(insertIndex, 0, nodeToInsert);

    return { updatedTree: next, inserted: true };
  }

  let inserted = false;

  const updatedTree = nodes.map((node) => {
    if (!node.children?.length) {
      return node;
    }

    const result = insertRelative(
      node.children,
      overId,
      cloneNodeWithParent(nodeToInsert, node.id),
      position
    );

    if (!result.inserted) {
      return node;
    }

    inserted = true;
    return {
      ...node,
      children: result.updatedTree,
    };
  });

  return { updatedTree, inserted };
};

export const moveNode = (
  tree: TreeNode[],
  activeId: string,
  overId: string,
  position: TreeDropPosition = "inside"
): TreeNode[] => {
  if (activeId === overId) {
    return tree;
  }

  const activeNode = findNode(tree, activeId);
  if (!activeNode) {
    return tree;
  }

  if (containsNode(activeNode, overId)) {
    return tree;
  }

  const overParentId = findParentId(tree, overId);
  if (overParentId === undefined) {
    return tree;
  }

  const { updatedTree, removedNode } = removeNode(tree, activeId);
  if (!removedNode) {
    return tree;
  }

  if (position === "inside") {
    return addNode(
      updatedTree,
      overId,
      cloneNodeWithParent(removedNode, overId)
    );
  }

  const nodeToInsert = cloneNodeWithParent(removedNode, overParentId);
  const result = insertRelative(
    updatedTree,
    overId,
    nodeToInsert,
    position
  );

  return result.inserted ? result.updatedTree : tree;
};
