import { useState } from 'react'
import './App.css'
import TreeView from './TreeView'
import TreeLines from './TreeLines';
import { assignPosition } from './utils';

function App() {
  const root = {
    value: 50,
    left: {
      value: 30,
      left: {
        value: 10,
        left: {
          value: 5,
          left: null,
          right: null
        },
        right: {
          value: 2,
          left: null,
          right: null
        }
      },
      right: null
    },
    right: {
      value: 20,
      left: null,
      right: null
    }
  }

  assignPosition(root, 400, 50, 200);

  return (
    <div>
      <TreeView node={root}/>
      <svg width="800" height="600" style={{position:'absolute',top:0,left:0}}>
        <TreeLines node={root} />
      </svg>
    </div>
  )
}

export default App
