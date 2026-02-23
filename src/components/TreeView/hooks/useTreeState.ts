import { useCallback, useMemo, useState } from "react";
import type { TreeDropPosition, TreeNode } from "../types";
import { addNode, deleteNode, moveNode, updateNode } from "../utils/treeHelpers";

const createNodeId = (): string =>
  `${Date.now()}-${Math.random().toString(16).slice(2, 8)}`;

export const useTreeState = (initialData: TreeNode[]) => {
  const [treeData, setTreeData] = useState<TreeNode[]>(initialData);

  // UI-only actions
  const toggleNode = useCallback((nodeId: string) => {
    setTreeData((prev) =>
      updateNode(prev, nodeId, (node) => ({
        ...node,
        isExpanded: !node.isExpanded,
      }))
    );
  }, []);

  const setNodeLoading = useCallback((nodeId: string, isLoading: boolean) => {
    setTreeData((prev) =>
      updateNode(prev, nodeId, (node) => ({
        ...node,
        isLoading,
      }))
    );
  }, []);

  const setLoadedChildren = useCallback((nodeId: string, children: TreeNode[]) => {
    setTreeData((prev) =>
      updateNode(prev, nodeId, (node) => ({
        ...node,
        children,
        isExpanded: true,
        isLoading: false,
        hasLoaded: true,
      }))
    );
  }, []);

  // Data mutation actions
  const addChild = useCallback((parentId: string, label: string) => {
    const newNode: TreeNode = {
      id: createNodeId(),
      label,
      parentId,
      children: [],
      hasLoaded: true,
      isExpanded: false,
      isLoading: false,
    };

    setTreeData((prev) => addNode(prev, parentId, newNode));
  }, []);

  const removeNode = useCallback((nodeId: string) => {
    setTreeData((prev) => deleteNode(prev, nodeId));
  }, []);

  const renameNode = useCallback((nodeId: string, label: string) => {
    setTreeData((prev) =>
      updateNode(prev, nodeId, (node) => ({
        ...node,
        label,
      }))
    );
  }, []);

  const moveTreeNode = useCallback(
    (activeId: string, overId: string, position: TreeDropPosition) => {
      setTreeData((prev) => moveNode(prev, activeId, overId, position));
    },
    []
  );

  const actions = useMemo(
    () => ({
      toggleNode,
      setNodeLoading,
      setLoadedChildren,
      addChild,
      removeNode,
      renameNode,
      moveTreeNode,
    }),
    [
      toggleNode,
      setNodeLoading,
      setLoadedChildren,
      addChild,
      removeNode,
      renameNode,
      moveTreeNode,
    ]
  );

  return {
    treeData,
    actions,
  };
};
