import React, { useRef, useState } from 'react'

const TreeView = ({node, highlightedValues}) => {
    if(!node) return null;
  return (
    <div>
        <div style={{position:'absolute', left:node.x+10, top:node.y+50, width:40, height:40, borderRadius:"50%", border: '2px solid black', display:'flex',justifyContent:'center',alignItems:'center',background: highlightedValues.includes(node.value) ? 'yellow' : 'white'}}>{node.value}</div>
        <TreeView node={node.left} highlightedValues={highlightedValues} />
        <TreeView node={node.right} highlightedValues={highlightedValues} />
    </div>
  )
}

export default TreeView