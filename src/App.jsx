import { useState } from 'react'
import TreeView from './TreeView'
import TreeLines from './TreeLines';
import { assignPosition } from './utils';

function App() {
  const [value, setValue] = useState(0);
  const [searchValue, setSearchValue] = useState(0);
  const [highlightedValues, setHighlightedValues] = useState([]);

  const [tree, setTree] = useState({
    value: 50,
    left: null,
    right: null
  })

  assignPosition(tree, 400, 50, 200);

  const insertNode = () => {
    // Implementation for inserting a new node
    const newNode = {
      value: parseInt(value),
      left: null,
      right: null
    };
    let traverse = (node) => {
      if(!node) { return newNode;};
      if(newNode.value < node.value) {
        return {
          ...node,
          left: traverse(node.left)
        }
      } else {
        return {
          ...node, 
          right: traverse(node.right)
        }
      }
    };
    let newTree = traverse(tree);
    setTree(newTree);
    // assignPosition(newTree, 400, 50, 200);
  }
  const searchNode = () => {
    let totalValues = [];
    const search = (node, searchValue) => {
      if(!node) return null;
      if(node.value === searchValue) {
        totalValues.push(node.value);
        return;
      }
      if (node.value > searchValue) {
        totalValues.push(node.value);
        search(node.left, searchValue);
      } else {
        totalValues.push(node.value);
        search(node.right, searchValue);
      }
    }
    const animateSearch = (totalValues) => {
      totalValues.forEach((value, index) => {
        setTimeout(() => {
        setHighlightedValues(prev=> [...prev, value]);
      }, index * 500);
      });
      
    }
    search(tree, parseInt(searchValue));
    animateSearch(totalValues);
    setHighlightedValues([]);
    
  }

  return (
    <div>
      <div>
        <div><input value={value} onChange={(e) => setValue(e.target.value)} />
        <button onClick={insertNode}>Insert</button>
      </div>
      <div>
        <input value={searchValue} onChange={(e) => setSearchValue(e.target.value)} />
        <button onClick={searchNode}>SearchNode</button>
      </div>
    </div>
    
      <TreeView node={tree} highlightedValues={highlightedValues} />
      <svg width="800" height={globalThis.visualViewport.height} style={{position:'absolute',top:50,left:10}}>
        <TreeLines node={tree} />
      </svg>
    </div>
  )
}

export default App
