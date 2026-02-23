import type { TreeNode } from "../components/TreeView/types";

export const mockTreeData: TreeNode[] = [
  {
    id: "1",
    label: "Work",
    parentId: null,
    isExpanded: false,
    hasLoaded: true,
    children: [
      {
        id: "1-1",
        label: "Profile.pdf",
        parentId: "1",
        isExpanded: false,
        hasLoaded: true,
      },
      {
        id: "1-2",
        label: "Projects",
        parentId: "1",
        isExpanded: false,
        hasLoaded: true,
        children: [
          {
            id: "1-2-1",
            label: "TreeView.tsx",
            parentId: "1-2",
            isExpanded: false,
            hasLoaded: true,
          },
          {
            id: "1-2-2",
            label: "App.tsx",
            parentId: "1-2",
            isExpanded: false,
            hasLoaded: true,
          },
        ],
      },
    ],
  },
  {
    id: "2",
    label: "Downloads",
    parentId: null,
    isExpanded: false,
    hasLoaded: false, // will lazy load
    children: [],
  },
  {
    id: "3",
    label: "Pictures",
    parentId: null,
    isExpanded: false,
    hasLoaded: false,
    children: [],
  },
];