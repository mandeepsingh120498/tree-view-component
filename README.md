# Tree View Component (React + TypeScript)

Reusable `TreeView` component with recursive rendering, inline node management, lazy loading, and native drag-and-drop.

## Features

- Expand/collapse parent nodes with state-aware icon
- Add child node to any parent (prompt-based input)
- Delete node with subtree (confirmation dialog)
- Inline rename node (double-click on desktop, edit button on mobile)
- Native HTML5 drag-and-drop support:
  - reorder at same level (`before` / `after`)
  - move across parents (`inside`)
  - hierarchy safety checks (cannot drop into own descendants)
- Lazy loading of children on first expand (simulated async API)
- Recursive tree model (`TreeNode[]` roots with nested `children`)
- Responsive behavior with dedicated mobile edit control

## Tech Stack

- React 19
- TypeScript
- Vite
- CSS
- `react-icons`

## Project Structure

```text
src/
  components/TreeView/
    TreeViewComponent.tsx      # Entry TreeView component
    TreeItem.tsx               # Recursive node renderer + interactions
    TreeNodeCard.tsx           # Presentational card for a node
    TreeDropZone.tsx           # Drop target UI for DnD
    TreenodeContent.tsx        # Inline label/edit UI
    types.ts                   # Tree model + shared types
    styles.css                 # Tree-specific styling
    hooks/
      useTreeState.ts          # Centralized tree state/actions
      useLazyLoad.ts           # Lazy-loading orchestration
    utils/
      treeHelpers.ts           # Immutable tree operations (add/delete/move/update)
  mockData/
    mockTreedata.ts            # Initial tree data
  services/
    treeApi.ts                 # Simulated async child fetch API
```

## Data Model

```ts
interface TreeNode {
  id: string;
  label: string;
  parentId?: string | null;
  children?: TreeNode[];
  isExpanded?: boolean;
  isLoading?: boolean;
  hasLoaded?: boolean;
}
```

## Run Locally

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
```

## Usage

```tsx
import TreeView from "./components/TreeView/TreeViewComponent";
import { mockTreeData } from "./mockData/mockTreedata";

<TreeView data={mockTreeData} />
```

## Notes (Interview Context)

- Drag-and-drop is implemented with native browser DnD APIs (`draggable`, `dataTransfer`), no external DnD library.
- Tree operations are immutable and recursion-based to keep updates predictable and React-friendly.
- Lazy loading is simulated in `treeApi.ts` and can be replaced with real backend calls without changing component contracts.
