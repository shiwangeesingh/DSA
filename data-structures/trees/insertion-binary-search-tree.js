class Node {
    constructor(value){
        this.value = value;
        this.left = null;
        this.right = null;
    }
}

class BinarySearchTree {
    constructor(){
        this.root = null;
    }

    insert(value){
        const newNode = new Node(value);
        if(this.root === null){
            this.root = newNode;
            return this;
        }
        let current = this.root;
        while(true){
            if(value === current.value) return undefined;
            if(value < current.value){
                if(current.left === null){
                    current.left = newNode;
                    return this;
                }
                current = current.left;
            } else {
                if(current.right === null){
                    current.right = newNode;
                    return this;
                }
                current = current.right;
            }
        }
    }

    traverse(node){
        if(node !== null){
            console.log(node.value);
            this.traverse(node.left);
            this.traverse(node.right);
        }
    }
    search(value){
        let current = this.root;
        while(current !== null){
            if(value === current.value) return true;
            if(value < current.value){
                current = current.left;
            } else {
                current = current.right;
            }
        }
        return false;
    }
}