import React from "react";

interface TreeNodeContentProps {
  isEditing: boolean;
  value: string;
  label: string;
  onChange: (nextValue: string) => void;
  onSave: () => void;
  onStartEdit: () => void;
  onCancel: () => void;
}

const TreeNodeContent: React.FC<TreeNodeContentProps> = ({
  isEditing,
  value,
  label,
  onChange,
  onSave,
  onStartEdit,
  onCancel,
}) => {
  if (isEditing) {
    return (
      <input
        className="node-input"
        autoFocus
        value={value}
        onChange={(event) => onChange(event.target.value)}
        onBlur={onSave}
        onKeyDown={(event) => {
          if (event.key === "Enter") {
            onSave();
          }

          if (event.key === "Escape") {
            onCancel();
          }
        }}
      />
    );
  }

  return (
    <span className="node-label-text" onDoubleClick={onStartEdit}>
      {label}
    </span>
  );
};

export default TreeNodeContent;
