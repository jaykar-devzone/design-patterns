class MinHeap {
    constructor() {
        this.heap = []
    }
    // Get Parent Index
    getParentIndex(i) {
        return Math.floor((i - 1) / 2);
    }

    printArr() {
        console.log('Array is ', this.heap);
    }

    insert(ele) {
        // Push the element
        this.heap.push(ele);
        // heapify the process
        this.heapify()
    }
    // Compare parent with children

    //Heapifying process
    // Insert element at the end
    // Compare the last element with its parent and swap if it is smaller
    // Repeat the process until the heap is valid
    heapifyUp() {
        let lastIndex = this.heap.length - 1;
        let parentIndex = this.getParentIndex(lastIndex);
        // Until this setisfies
        // parent <= children
        while (lastIndex > 0 && this.heap[parentIndex] > this.heap[lastIndex]) {

            let temp = this.heap[parentIndex];
            this.heap[parentIndex] = this.heap[lastIndex];
            this.heap[lastIndex] = temp;
            lastIndex = parentIndex;
            parentIndex = this.getParentIndex(lastIndex);
        }
    }

    swapValue(i1, i2) {
        let temp = this.heap[i1];
        this.heap[i1] = this.heap[i2];
        this.heap[i2] = temp;
    }

    heapifyDown() {
        let index = 0;
        const total = this.heap.length;
        while (true) {
            let smallest = index;
            const left = 2 * index + 1;
            const right = 2 * index + 2;
            if (left < total && this.heap[left] < this.heap[smallest]) smallest = left;
            if (right < total && this.heap[right] < this.heap[smallest]) smallest = right;
            if (smallest === index) break; // heap property restored, stop
            this.swapValue(index, smallest);
            index = smallest;
        }
    }
    // heapifyDown() {
        // Start with the 0th index
        // let index = 0;
        // let total = this.heap.length;

        // WHILE
        // while (index < total) {

        //     let leftChildIndex = 2 * index + 1;
        //     let rightChildIndex = 2 * index + 2

        //     if (leftChildIndex < total && rightChildIndex < total) {
        //         // both element 
        //         let leftEle = this.heap[leftChildIndex];
        //         let rightEle = this.heap[rightChildIndex];
        //         let minIndex = leftEle > rightEle ? rightChildIndex : leftChildIndex;

        //         if (this.heap[index] > this.heap[minIndex]) {
                    
        //         this.swapValue(index, minIndex)
        //         }
        //         index = minIndex;

        //     } else if (leftChildIndex < total) {
        //         // Left child
        //         if (this.heap[leftChildIndex] < this.heap[index]) {
        //             this.swapValue(leftChildIndex, index)
        //         }
        //         index = leftChildIndex;

        //     } else {
        //         // right child
        //         if (this.heap[rightChildIndex] < this.heap[index]) {
        //             this.swapValue(rightChildIndex, index);
        //         }
        //         index = rightChildIndex;
        //     }

    //     }
    // }

    extract() {
        // TODO: Delete the first element and replace with the last element

        if (this.heap.length < 1) return null;

        let min = this.heap[0];
        let last = this.heap.pop();
        if (this.heap.length > 0) {
            this.heap[0] = last;
            this.heapifyDown();
        }
       
        console.log('Deleted element is ', min)
        return min;
    }

    peek() {
        if (this.heap.length < 1) return null;
        console.log('Peek element is ', this.heap[0])
    }
}

const obj = new MinHeap();

obj.extract();

obj.printArr()
// obj.insert(5);
// obj.insert(20);
// obj.insert(4);
// obj.insert(10);
// obj.insert(1);
// obj.insert(0);
// obj.peek();

// obj.extract()

// obj.extract()

// obj.extract()
// obj.printArr();

// obj.extract()
// obj.printArr();

// obj.peek();

