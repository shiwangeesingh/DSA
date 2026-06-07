class Node{
    constructor(value) {
        this.val = value;
        this.next = null;
        this.prev = null;
    }
}

class DoublyLinkedList{
    constructor() {
        this.head = null;
        this.tail = null;
        this.length = 0;
    }
    push(value) {
        let newNode = new Node(value);
        if(!this.head) {
            this.head = this.tail = newNode;
        } else {
            let prev = this.tail;
            this.tail = newNode;
            this.tail.prev = prev;
            prev.next = this.tail;
        }
        this.length++;
        return this;
    }
    traverse() {
        if(!this.head) {
            return undefined;
        }
        let current = this.head;
        let values = [];
        while(current){
            values.push(current.val);
            current = current.next;
        }
        return values;
    }
    pop() {
        if(!this.head) {
            return undefined;
        }
        if(this.length === 1) {
            this.head = null;
            this.tail = null;
            this.length--;
            return this;
        }
        let prev = this.tail.prev;
        this.tail = prev;
        this.tail.next = null;
        this.length--;
        return this;
    }
    unshift(value) {
        let newNode = new Node(value);
        if(!this.head) {
            this.head = this.tail = newNode;
            this.length++;
            return this;
        }

        let current = this.head;
        current.prev = newNode;
        this.head = newNode;
        this.head.next = current;
        this.length++;
        return this;
    }
    shift() {
        if(!this.head) {
            return undefined;
        }
        if(this.length === 1) {
            this.head = null;
            this.tail = null;
            this.length--;
            return this;
        }
        let current = this.head;
        this.head= current.next;
        this.head.prev = null;
        this.length--;
        return this;

    }
}

let list = new DoublyLinkedList();
list.push(1);
list.push(2);
list.push(3);
list.push(4);
list.push(5);
console.log(list.traverse());
list.pop();
list.pop();
list.unshift(0);
list.shift();
console.log(list.traverse());
