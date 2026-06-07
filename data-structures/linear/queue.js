class Node {
    constructor(value){
        this.value = value;
        this.next = null;
    }
}

class Queue {
    constructor(){
        this.first = null;
        this.last = null;
        this.size = 0;
    }
    enqueue(val){
        var newNode = new Node(val);
        if(!this.first){
            this.first = newNode;
            this.last = newNode;
        } else {
            this.last.next = newNode;
            this.last = newNode;
        }
        return ++this.size;
    }

    dequeue(){
        // implement the dequeue method here
        if(!this.size){
            return null;
        } 
        else if(this.size === 1){
            this.first = this.last = null;
        }else {
            this.first = this.first.next;
       }
       this.size--;
        return console.log(this.size);

    }
}

var queue = new Queue();
queue.enqueue(10);    // returns 1, size becomes 1
queue.enqueue(100);   // returns 2, size becomes 2
queue.enqueue(1000);  // returns 3, size becomes 3
queue.dequeue();