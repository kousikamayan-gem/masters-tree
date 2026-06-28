import React from 'react'

const TreeLines = ({node}) => {
    if(!node) return null;
  return (
    <>
    {node.left && <line x1={node.x} y1={node.y+20} x2={node.left.x+20} y2={node.left.y} stroke='black'></line>}
        {node.right && <line x1={node.x+43} y1={node.y+20} x2={node.right.x+20} y2={node.right.y} stroke='black'></line>}
        <TreeLines node={node.left} />
        <TreeLines node={node.right} />
    </>
  )
}

export default TreeLines