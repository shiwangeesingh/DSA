class Node {
    constructor(value) {
        this.value = value;
        this.next = null;
    }
}

class SinglyLinkedList {
    constructor(){
        this.head = null;
        this.tail = null;
        this.length = 0;
    }
    push(value) {
        let newNode = new Node(value);
        if(!this.head){
            this.head = this.tail = newNode;
        }
        else {
            this.tail.next = newNode;
            this.tail = newNode;
        }
        this.length++;
        return this;
    }
    traverse() {
        let current = this.head;
        let values = [];

        while(current){
            values.push(current.value);
            current = current.next;
        }

        return values;
    }
    pop() {
        if(!this.head) {
            return undefined;
        }

        let current = this.head;
        let prev = null;
        while(current.next){
            prev = current;
            current = current.next;
        }

        if(this.length === 1) {
            this.head = null;
            this.tail = null;
        } else {
            this.tail = prev;
            this.tail.next = null;
        }

        this.length--;
        return current;
    }
    shift() {
        if(!this.head) {
            return undefined;
        }

        const shiftedNode = this.head;
        this.head = this.head.next;
        this.length--;

        if(this.length === 0) {
            this.tail = null;
        }

        return shiftedNode;
    }
    unshift(value){
        let newNode = new Node(value);
        if(!this.head) {
            this.head = this.tail = newNode;
        }
        else{
            newNode.next = this.head
            this.head = newNode;
        }
        this.length++;
        return this;
    }
    get(index) {
        let count = 0;
        let current = this.head;
        if(index < 0 || index >= this.length) {
            return null;
        }

        while(count !== index) {
            current = current.next;
            count++;
        }

        return current;
    }

    insert(index, value) {
        if(index < 0 || index > this.length) {
            return false;
        }

        if(index === 0) {
            this.unshift(value);
            return true;
        }

        if(index === this.length) {
            this.push(value);
            return true;
        }

        let prev = this.get(index - 1);
        let newNode = new Node(value);
        newNode.next = prev.next;
        prev.next = newNode;
        this.length++;
        return true;
    }

    remove(index) {
        if(index < 0 || index >= this.length) {
            return undefined;
        }

        if(index === 0) {
            return this.shift();
        }

        let prev = this.get(index - 1);
        let removedNode = prev.next;
        prev.next = removedNode.next;

        if(index === this.length - 1) {
            this.tail = prev;
        }

        this.length--;
        return removedNode;
    }

    reverse() {
        let node = this.head;
        this.head = this.tail;
        this.tail = node;

        let prev = null;
        let next = null;

        while(node) {
            next = node.next;
            node.next = prev;
            prev = node;
            node = next;
        }

        return this;
    }
}

let singlyLinkedList = new SinglyLinkedList();
singlyLinkedList.push("hi");
singlyLinkedList.push("there");
singlyLinkedList.push("how");
singlyLinkedList.push("are");
singlyLinkedList.push("you");
console.log(singlyLinkedList.traverse());
singlyLinkedList.pop();
singlyLinkedList.shift();
singlyLinkedList.insert(1,"welcome");
console.log(singlyLinkedList.traverse());
singlyLinkedList.remove(1);
singlyLinkedList.reverse();
console.log(singlyLinkedList.traverse());
