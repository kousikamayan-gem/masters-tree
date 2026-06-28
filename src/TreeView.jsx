import React, { useRef, useState } from 'react'

const TreeView = ({node}) => {
    const [top, setTop] = useState(0);
    if(!node) return null;

  return (
    <div>
        <div style={{position:'absolute', left:node.x, top:node.y, width:40, height:40, borderRadius:"50%", border: '2px solid black', display:'flex',justifyContent:'center',alignItems:'center',background:'white'}}>{node.value}</div>
        <TreeView node={node.left} />
        <TreeView node={node.right} />
    </div>
  )
}

export default TreeView