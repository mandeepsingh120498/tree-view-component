import React from "react";
import TreeView from "./components/TreeView/TreeViewComponent";
import { mockTreeData } from "./mockData/mockTreedata";
import "./App.css";

const App: React.FC = () => {
  return (
    <div className="app-container">
      <h1 className="app-title">Tree View</h1>

      <div className="tree-wrapper">
        <TreeView data={mockTreeData} />
      </div>
    </div>
  );
};

export default App;