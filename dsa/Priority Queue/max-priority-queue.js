/**
 * Max priority Queue
 * 1. enqueue 2.dequeue 3. peek
 */

class MaxPriorityQueue {

    constructor() {
        this.heap = []
    }

    printHeap() {
        console.log('Array is ', this.heap)
    }
    // swap the element
    swap(i, j) {
        [this.heap[i], this.heap[j]] = [this.heap[j], this.heap[i]]
    }

    // heapify Up to make it max heap
    heapifyUp() {
        let lastEleIndex = this.heap.length - 1;

        while (lastEleIndex > 0) {

            let parentIndex = Math.floor((lastEleIndex - 1) / 2);
            // parent > child
            if (this.heap[parentIndex].value > this.heap[lastEleIndex].value) break;
            this.swap(parentIndex, lastEleIndex)
            lastEleIndex = parentIndex
        }
    }

    enqueue(property, value) {
        // Add at the last
        this.heap.push({ property, value })

        // Imlement heapify up
        this.heapifyUp();
    }

    getLeftChildIndex(i) {
        return 2 * i + 1;
    }
    getRightChildIndex(i) {
        return 2 * i + 2;
    }

    heapifyDown() {
        let index = 0;
        while (true) {
            let leftChildIndx = this.getLeftChildIndex(index);
            let rightChildIndx = this.getRightChildIndex(index);
            let maxEleIndex = index;
            if (leftChildIndx < this.heap.length && this.heap[leftChildIndx].value > this.heap[maxEleIndex].value) {
                maxEleIndex = leftChildIndx;
            }
            if (rightChildIndx < this.heap.length && this.heap[rightChildIndx].value > this.heap[maxEleIndex].value) {
                maxEleIndex = rightChildIndx;
            }
            if (maxEleIndex === index) break;
            this.swap(maxEleIndex, index);
            index = maxEleIndex;
        }
    }

    dequeue() {
        if (this.heap.length === 0) return null;
        if (this.heap.length === 1) return this.heap.pop();

        let removedEle = this.heap[0];
        let popped = this.heap.pop();
        this.heap[0] = popped;

        // and to heapify down
        this.heapifyDown();
        return removedEle;
    }

    // return a peek element
    peek() {
        return this.heap[0];
    }
}

const maxPQ = new MaxPriorityQueue();
maxPQ.enqueue("Heacdche", -10)
maxPQ.enqueue("Fever", -5)
maxPQ.enqueue("Heart attack", -20)
maxPQ.enqueue("Accident", -1)

console.log(maxPQ.dequeue())

console.log(maxPQ.dequeue())
console.log(maxPQ.dequeue())
console.log(maxPQ.dequeue())
console.log(maxPQ.dequeue())
console.log(maxPQ.dequeue())
maxPQ.printHeap()
// console.log(maxPQ.dequeue())
