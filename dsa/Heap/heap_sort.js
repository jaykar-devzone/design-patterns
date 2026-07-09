let arr = [-4,-5,0,3,-10,100,40,10,33]


function findLeftChildIndex(i) {
    return 2 * i + 1;
}

function findRIghtChildIndex(i) {
    return 2 * i + 2;
}

function heapSort(arr) {
    //1. Create a max heap array
    let len = arr.length;

    // get all the nodes count which are not leaf node = Lower of N/2
    // That means n - n/2 are the leaf nodes we dont need to process
    // Why? Because the leaf nodes are already in the correct position
    for (let i = Math.floor(len/2) - 1; i >= 0; i--) {
        heapifyDown(i,len,arr);
    }

    while (len > 1) {
        //2. Swap first max element with the last element and reduce the heap size by 1
        [arr[len - 1], arr[0]] = [arr[0], arr[len - 1]];
        --len;
        //3. Heapify down to to maintain the max heap property
        heapifyDown(0, len, arr);
        //4. Repeat this process untill my all element is sorted
    }

    console.log('Sorted arr is ', arr);

}

function heapifyDown(index, len, arr) {
    while (true) {
        let leftIndex = findLeftChildIndex(index);
        let rightIndex = findRIghtChildIndex(index)
        let maxIndex = index;
        if (leftIndex < len && arr[leftIndex] > arr[maxIndex]) {
            maxIndex = leftIndex;
        }
        if (rightIndex < len && arr[rightIndex] > arr[maxIndex]) {
            maxIndex = rightIndex;
        }
        if (maxIndex === index) break;
        [arr[maxIndex], arr[index]] = [arr[index], arr[maxIndex]]
        index = maxIndex;
    }
}

heapSort(arr);