import React, { useCallback } from "react";
import {
  DndContext,
  MouseSensor,
  TouchSensor,
  type DragEndEvent,
  useSensor,
  useSensors,
} from "@dnd-kit/core";

import type { TreeNode, TreeViewProps } from "./types";
import TreeItem from "./TreeItem";
import { useLazyLoad } from "./hooks/useLazyLoad";
import { useTreeState } from "./hooks/useTreeState";

import "./styles.css";

const TreeView: React.FC<TreeViewProps> = ({ data }) => {
  // Single source of truth for all tree mutations
  const { treeData, actions } = useTreeState(data);
  const sensors = useSensors(
    useSensor(MouseSensor, {
      activationConstraint: {
        distance: 4,
      },
    }),
    useSensor(TouchSensor, {
      activationConstraint: {
        delay: 180,
        tolerance: 8,
      },
    })
  );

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

  const handleDragEnd = useCallback(
    ({ active, over }: DragEndEvent) => {
      if (!over) {
        return;
      }

      const activeData = active.data.current;
      const overData = over.data.current;

      if (
        !activeData ||
        activeData.type !== "tree-node" ||
        !overData ||
        overData.type !== "tree-drop-zone"
      ) {
        return;
      }

      actions.moveTreeNode(
        activeData.nodeId,
        overData.nodeId,
        overData.position
      );
    },
    [actions]
  );

  return (
    <DndContext sensors={sensors} onDragEnd={handleDragEnd}>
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
          />
        ))}
      </div>
    </DndContext>
  );
};

export default TreeView;
