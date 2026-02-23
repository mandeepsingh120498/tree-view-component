import React, { useCallback, useMemo, useState } from "react";
import { FiChevronDown, FiChevronRight } from "react-icons/fi";

import TreeDropZone from "./TreeDropZone";
import TreeNodeCard from "./TreeNodeCard";
import type { TreeDropPosition, TreeNode } from "./types";

interface Props {
  node: TreeNode;
  depth: number;
  onToggle: (node: TreeNode) => void;
  onAdd: (parentId: string, label: string) => void;
  onDelete: (nodeId: string) => void;
  onRename: (nodeId: string, label: string) => void;
  onMove: (
    activeId: string,
    overId: string,
    position: TreeDropPosition
  ) => void;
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

const DND_MIME_TYPE = "application/x-tree-node-id";

const TreeItem: React.FC<Props> = ({
  node,
  depth,
  onToggle,
  onAdd,
  onDelete,
  onRename,
  onMove,
}) => {
  // UI state for inline rename and drop previews
  const [isEditing, setIsEditing] = useState(false);
  const [inputValue, setInputValue] = useState(node.label);
  const [dropPosition, setDropPosition] = useState<TreeDropPosition | null>(
    null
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

  // DnD helpers: transfer dragged node id and call tree move action on drop
  const readDragNodeId = (event: React.DragEvent): string =>
    event.dataTransfer.getData(DND_MIME_TYPE);

  const handleDragStart = useCallback(
    (event: React.DragEvent<HTMLDivElement>) => {
      event.dataTransfer.setData(DND_MIME_TYPE, node.id);
      event.dataTransfer.effectAllowed = "move";
    },
    [node.id]
  );

  const handleDragOver = useCallback(
    (event: React.DragEvent, position: TreeDropPosition) => {
      event.preventDefault();
      event.dataTransfer.dropEffect = "move";
      setDropPosition(position);
    },
    []
  );

  const handleDragLeave = useCallback(() => {
    setDropPosition(null);
  }, []);

  const handleDrop = useCallback(
    (event: React.DragEvent, position: TreeDropPosition) => {
      event.preventDefault();
      const activeId = readDragNodeId(event);

      setDropPosition(null);

      if (!activeId || activeId === node.id) {
        return;
      }

      onMove(activeId, node.id, position);
    },
    [node.id, onMove]
  );

  return (
    <div className="tree-item-wrapper">
      <TreeDropZone
        position="before"
        isActive={dropPosition === "before"}
        onDragOver={handleDragOver}
        onDrop={handleDrop}
        onDragLeave={handleDragLeave}
      />

      <div
        className={`tree-node-row ${dropPosition === "inside" ? "drop-inside" : ""}`}
        draggable
        onDragStart={handleDragStart}
        onDragOver={(event) => handleDragOver(event, "inside")}
        onDrop={(event) => handleDrop(event, "inside")}
        onDragLeave={handleDragLeave}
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

      <TreeDropZone
        position="after"
        isActive={dropPosition === "after"}
        onDragOver={handleDragOver}
        onDrop={handleDrop}
        onDragLeave={handleDragLeave}
      />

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
              onMove={onMove}
            />
          ))}
        </div>
      ) : null}
    </div>
  );
};

export default TreeItem;
