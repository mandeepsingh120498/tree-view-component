import { useCallback, useRef } from "react";
import type { TreeNode } from "../types";
import { fetchChildrenByParentId } from "../../../services/treeApi";

interface UseLazyLoadParams {
  toggleNode: (nodeId: string) => void;
  setNodeLoading: (nodeId: string, isLoading: boolean) => void;
  setLoadedChildren: (nodeId: string, children: TreeNode[]) => void;
}

export const useLazyLoad = ({
  toggleNode,
  setNodeLoading,
  setLoadedChildren,
}: UseLazyLoadParams) => {
  // Guards duplicate requests for the same node
  const loadingNodeIds = useRef<Set<string>>(new Set());

  const loadChildren = useCallback(
    async (node: TreeNode) => {
      // If already loaded, this action behaves as a simple toggle
      if (node.hasLoaded) {
        toggleNode(node.id);
        return;
      }

      if (loadingNodeIds.current.has(node.id)) {
        return;
      }

      loadingNodeIds.current.add(node.id);
      setNodeLoading(node.id, true);

      try {
        // Simulated async request
        const children = await fetchChildrenByParentId(node.id);
        setLoadedChildren(node.id, children);
      } finally {
        setNodeLoading(node.id, false);
        loadingNodeIds.current.delete(node.id);
      }
    },
    [setLoadedChildren, setNodeLoading, toggleNode]
  );

  return { loadChildren };
};