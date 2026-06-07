class Node {
  constructor(value) {
    this.value = value;
    this.left = null;
    this.right = null;
  }
}

class BinarySearchTree {
  constructor() {
    this.root = null;
  }

  insert(value) {
     let newNode = new Node(value)
    if (this.root === null) {
      this.root = newNode;
      return this;
    } else {
      var current = this.root;
      while (true) {
        if (value < current.value) {
          if (current.left === null) {
            current.left = newNode;
            return this;
          } else {
            current = current.left;
          }
        } else if (value > current.value) {
          if (current.right === null) {
            current.right = newNode;
            return this;
          } else {
            current = current.right;
          }
        } else {
          return undefined;
        }
      }
    }
  }

  find(value) {
    if (this.root === null) {
      return undefined;
    }
    let current = this.root;

    while(current){
        if(current.value === value) return current;
        else if(current.value > value){
            current = current.left;
        }
        else{
            current = current.right;
        }
        
    }
    return undefined
  }
}


let binarySearchTree = new BinarySearchTree();
binarySearchTree
    .insert(15)
    .insert(20)
    .insert(10)
    .insert(12);
let foundNode = binarySearchTree.find(20);
foundNode.value // 20
foundNode.left // null
foundNode.right // null
 
binarySearchTree = new BinarySearchTree();
 
binarySearchTree
    .insert(15)
    .insert(20)
    .insert(10)
    .insert(12);
foundNode = binarySearchTree.find(120);
foundNode // undefined
