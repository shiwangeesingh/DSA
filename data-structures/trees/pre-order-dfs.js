class Node {
    constructor(value) {
        this.value = value;
        this.left = null;
        this.right = null;
    }
}

function buildTree() {
    const root = new Node(1);
    root.left = new Node(2);
    root.right = new Node(3);
    root.left.left = new Node(4);
    root.left.right = new Node(5); 
    return root;
}

function treeTravesal(){
    let data = [];
    data.push(root.value);
    preOrderDFS(root);
}
function preOrderDFS(node) {
    if (node === null) {
        return;
    }
    console.log(node.value); // Process the current node
    preOrderDFS(node.left);
    preOrderDFS(node.right);
}

const root = buildTree();
preOrderDFS(root);