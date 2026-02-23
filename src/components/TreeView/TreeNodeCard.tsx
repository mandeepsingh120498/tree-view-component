import React from "react";
import { FiEdit2, FiLoader, FiPlus, FiTrash2 } from "react-icons/fi";

import TreeNodeContent from "./TreenodeContent";

interface TreeNodeCardProps {
  badgeText: string;
  isEditing: boolean;
  inputValue: string;
  label: string;
  isLoading: boolean;
  onInputChange: (value: string) => void;
  onSaveEdit: () => void;
  onStartEdit: () => void;
  onCancelEdit: () => void;
  onAddChild: () => void;
  onDeleteNode: () => void;
}

const TreeNodeCard: React.FC<TreeNodeCardProps> = ({
  badgeText,
  isEditing,
  inputValue,
  label,
  isLoading,
  onInputChange,
  onSaveEdit,
  onStartEdit,
  onCancelEdit,
  onAddChild,
  onDeleteNode,
}) => {
  return (
    <div className="tree-node-card">
      <span className="node-badge">{badgeText}</span>

      <TreeNodeContent
        isEditing={isEditing}
        value={inputValue}
        label={label}
        onChange={onInputChange}
        onSave={onSaveEdit}
        onStartEdit={onStartEdit}
        onCancel={onCancelEdit}
      />

      {isLoading && (
        <span className="loading-indicator">
          <FiLoader className="spin" size={12} />
        </span>
      )}

      <button
        type="button"
        className="node-action-btn node-action-edit-mobile"
        onClick={onStartEdit}
        aria-label="Edit node"
      >
        <FiEdit2 size={13} />
      </button>

      <button
        type="button"
        className="node-action-btn"
        onClick={onAddChild}
        aria-label="Add child node"
      >
        <FiPlus size={14} />
      </button>
      <button
        type="button"
        className="node-action-btn"
        onClick={onDeleteNode}
        aria-label="Delete node"
      >
        <FiTrash2 size={13} />
      </button>
    </div>
  );
};

export default TreeNodeCard;
