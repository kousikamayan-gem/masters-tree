export const assignPosition = (node, x, y, gap) => {
    if(!node) return;
    node.x = x;
    node.y = y;
    assignPosition(node.left, x-gap, y+100, gap/2);
    assignPosition(node.right, x+gap, y+100, gap/2);
}