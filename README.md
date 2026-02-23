# Tree View Component (React + TypeScript)

Reusable `TreeView` component with recursive rendering, inline node management, lazy loading, and `dnd-kit` drag-and-drop.

## Features

- Expand/collapse parent nodes with state-aware icon
- Add child node to any parent (prompt-based input)
- Delete node with subtree (confirmation dialog)
- Inline rename node (double-click on desktop, edit button on mobile)
- `dnd-kit` drag-and-drop support:
  - reorder at same level (`before` / `after`)
  - move across parents (`inside`)
  - hierarchy safety checks (cannot drop into own descendants)
- Lazy loading of children on first expand (simulated async API)
- Recursive tree model (`TreeNode[]` roots with nested `children`)
- Mobile-friendly drag interactions (touch sensor with activation delay)
- Responsive behavior with dedicated mobile edit control

## Tech Stack

- React 19
- TypeScript
- Vite
- CSS
- `react-icons`
- `@dnd-kit/core`
- `@dnd-kit/utilities`

## Project Structure

```text
src/
  components/TreeView/
    TreeViewComponent.tsx      # Entry TreeView component
    TreeItem.tsx               # Recursive node renderer + DnD zones/interactions
    TreeNodeCard.tsx           # Presentational card for a node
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

## Important

- Drag-and-drop is implemented with `dnd-kit` (`DndContext`, draggable nodes, droppable targets).
- Mobile drag behavior uses a touch activation delay/tolerance to avoid accidental drags during tap/scroll.
- Tree operations are immutable and recursion-based to keep updates predictable and React-friendly.
- Lazy loading is simulated in `treeApi.ts` and can be replaced with real backend calls without changing component contracts.

## How DnD Works

1. `TreeViewComponent` wraps the tree with `DndContext` and registers mouse/touch sensors.
2. Each node row in `TreeItem` is draggable and stores drag metadata in `active.data.current`:
  - `type: "tree-node"`
  - `nodeId`
3. Each drop target (`before`, `inside`, `after`) is droppable and stores drop metadata in `over.data.current`:
  - `type: "tree-drop-zone"`
  - `nodeId`
  - `position`
4. On `onDragEnd`, the app reads `active.data.current` + `over.data.current` and calls:
  - `actions.moveTreeNode(activeNodeId, targetNodeId, position)`
5. `useTreeState` forwards this to `moveNode` in `treeHelpers.ts`, which performs immutable tree updates and enforces safety checks (for example, preventing a node from being moved into its own descendant).
