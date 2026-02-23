import React from "react";
import type { TreeDropPosition } from "./types";

interface TreeDropZoneProps {
  position: TreeDropPosition;
  isActive: boolean;
  onDragOver: (event: React.DragEvent, position: TreeDropPosition) => void;
  onDrop: (event: React.DragEvent, position: TreeDropPosition) => void;
  onDragLeave: () => void;
}

const TreeDropZone: React.FC<TreeDropZoneProps> = ({
  position,
  isActive,
  onDragOver,
  onDrop,
  onDragLeave,
}) => {
  return (
    <div
      className={`drop-zone ${isActive ? "active" : ""}`}
      onDragOver={(event) => onDragOver(event, position)}
      onDrop={(event) => onDrop(event, position)}
      onDragLeave={onDragLeave}
    />
  );
};

export default TreeDropZone;
