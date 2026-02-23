export interface TreeNode {
  id: string;
  label: string;
  children?: TreeNode[];
  parentId?: string | null;
  isExpanded?: boolean;
  isLoading?: boolean;
  hasLoaded?: boolean;
}

export interface TreeViewProps {
  data: TreeNode[];
}

export type TreeDropPosition = "before" | "after" | "inside";