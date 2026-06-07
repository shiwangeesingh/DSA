class Node {
    constructor(value) {
        this.value = value;
        this.next=null;
    }
}

class Stack {
    constructor(){
        this.first = null;
        this.last = null;
        this.size = 0;
    }
    push(value) {
        let newNode = new Node(value);
        if(!this.first) {
            this.first = this.last = newNode;
            
        }
        else if(this.size === 1) {
            this.first = newNode;
            this.first.next = this.last;
        }
        else{
            newNode.next = this.first;
            this.first = newNode;
        }
        this.size++;
        return this;
    }
}