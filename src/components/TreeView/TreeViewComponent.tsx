import React, { useCallback } from "react";

import type { TreeNode, TreeViewProps } from "./types";
import TreeItem from "./TreeItem";
import { useLazyLoad } from "./hooks/useLazyLoad";
import { useTreeState } from "./hooks/useTreeState";

import "./styles.css";

const TreeView: React.FC<TreeViewProps> = ({ data }) => {
  // Single source of truth for all tree mutations
  const { treeData, actions } = useTreeState(data);

  // Lazy-load behavior is separated from render concerns
  const { loadChildren } = useLazyLoad({
    toggleNode: actions.toggleNode,
    setNodeLoading: actions.setNodeLoading,
    setLoadedChildren: actions.setLoadedChildren,
  });

  const handleToggle = useCallback(
    (node: TreeNode) => {
      // Expansion triggers lazy fetch only when needed
      void loadChildren(node);
    },
    [loadChildren]
  );

  return (
    <div className="tree-container">
      {treeData.map((node) => (
        <TreeItem
          key={node.id}
          node={node}
          depth={0}
          onToggle={handleToggle}
          onAdd={actions.addChild}
          onDelete={actions.removeNode}
          onRename={actions.renameNode}
          onMove={actions.moveTreeNode}
        />
      ))}
    </div>
  );
};

export default TreeView;
