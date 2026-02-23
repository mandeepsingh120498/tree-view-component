import React, { useCallback, useMemo, useState } from "react";
import { useDraggable, useDroppable } from "@dnd-kit/core";
import { CSS } from "@dnd-kit/utilities";
import { FiChevronDown, FiChevronRight } from "react-icons/fi";

import TreeNodeCard from "./TreeNodeCard";
import type { TreeDropPosition, TreeNode } from "./types";

interface Props {
  node: TreeNode;
  depth: number;
  onToggle: (node: TreeNode) => void;
  onAdd: (parentId: string, label: string) => void;
  onDelete: (nodeId: string) => void;
  onRename: (nodeId: string, label: string) => void;
}

const getLayerLabel = (depth: number): string => {
  let index = depth;
  let result = "";

  do {
    result = String.fromCharCode(65 + (index % 26)) + result;
    index = Math.floor(index / 26) - 1;
  } while (index >= 0);

  return result;
};

interface DropZoneProps {
  nodeId: string;
  position: TreeDropPosition;
}

const DropZone: React.FC<DropZoneProps> = ({ nodeId, position }) => {
  const { isOver, setNodeRef } = useDroppable({
    id: `drop:${nodeId}:${position}`,
    data: {
      type: "tree-drop-zone",
      nodeId,
      position,
    },
  });

  return <div ref={setNodeRef} className={`drop-zone ${isOver ? "active" : ""}`} />;
};

const TreeItem: React.FC<Props> = ({
  node,
  depth,
  onToggle,
  onAdd,
  onDelete,
  onRename,
}) => {
  // UI state for inline rename
  const [isEditing, setIsEditing] = useState(false);
  const [inputValue, setInputValue] = useState(node.label);

  const {
    attributes,
    listeners,
    setNodeRef: setDragRef,
    transform,
    isDragging,
  } = useDraggable({
    id: `drag:${node.id}`,
    data: {
      type: "tree-node",
      nodeId: node.id,
    },
  });

  const { isOver: isOverInside, setNodeRef: setDropRef } = useDroppable({
    id: `drop:${node.id}:inside`,
    data: {
      type: "tree-drop-zone",
      nodeId: node.id,
      position: "inside" satisfies TreeDropPosition,
    },
  });

  const setRowRef = useCallback(
    (element: HTMLDivElement | null) => {
      setDragRef(element);
      setDropRef(element);
    },
    [setDragRef, setDropRef]
  );

  const rowStyle = useMemo<React.CSSProperties>(
    () => ({
      transform: CSS.Transform.toString(transform),
      opacity: isDragging ? 0.45 : 1,
    }),
    [isDragging, transform]
  );

  const canExpand = useMemo(
    () => !node.hasLoaded || Boolean(node.children?.length),
    [node.children, node.hasLoaded]
  );

  const badgeText = useMemo(() => getLayerLabel(depth), [depth]);

  const handleToggle = useCallback(() => {
    onToggle(node);
  }, [node, onToggle]);

  const handleDelete = useCallback(() => {
    const canDelete = window.confirm(
      "Delete this node and its entire subtree?"
    );

    if (!canDelete) {
      return;
    }

    onDelete(node.id);
  }, [node.id, onDelete]);

  const handleAdd = useCallback(() => {
    const name = window.prompt("Enter node name");
    const trimmedName = name?.trim();

    if (!trimmedName) {
      return;
    }

    onAdd(node.id, trimmedName);
  }, [node.id, onAdd]);

  const handleSaveEdit = useCallback(() => {
    const trimmedLabel = inputValue.trim();

    if (!trimmedLabel) {
      setInputValue(node.label);
      setIsEditing(false);
      return;
    }

    onRename(node.id, trimmedLabel);
    setIsEditing(false);
  }, [inputValue, node.id, node.label, onRename]);

  return (
    <div className="tree-item-wrapper">
      <DropZone nodeId={node.id} position="before" />

      <div
        ref={setRowRef}
        className={`tree-node-row ${isOverInside ? "drop-inside" : ""}`}
        style={rowStyle}
        {...listeners}
        {...attributes}
      >
        <button
          type="button"
          className="toggle-btn-row"
          onClick={handleToggle}
          disabled={!canExpand || node.isLoading}
          aria-label={node.isExpanded ? "Collapse node" : "Expand node"}
        >
          {canExpand &&
            (node.isExpanded ? (
              <FiChevronDown size={13} />
            ) : (
              <FiChevronRight size={13} />
            ))}
        </button>

        <TreeNodeCard
          badgeText={badgeText}
          isEditing={isEditing}
          inputValue={inputValue}
          label={node.label}
          isLoading={Boolean(node.isLoading)}
          onInputChange={setInputValue}
          onSaveEdit={handleSaveEdit}
          onStartEdit={() => setIsEditing(true)}
          onCancelEdit={() => {
            setInputValue(node.label);
            setIsEditing(false);
          }}
          onAddChild={handleAdd}
          onDeleteNode={handleDelete}
        />
      </div>

      <DropZone nodeId={node.id} position="after" />

      {/* Recursive render for expanded children */}
      {node.isExpanded && node.children?.length ? (
        <div className="tree-children">
          {node.children.map((child) => (
            <TreeItem
              key={child.id}
              node={child}
              depth={depth + 1}
              onToggle={onToggle}
              onAdd={onAdd}
              onDelete={onDelete}
              onRename={onRename}
            />
          ))}
        </div>
      ) : null}
    </div>
  );
};

export default TreeItem;
