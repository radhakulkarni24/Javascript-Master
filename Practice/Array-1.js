//Preserve the original array
//original - [1, 2, 3, 4, 5]
//preserved = [5,4,3,2,1];

function preservedArray(arr) {
    let result = [];

    for (let i = arr.length - 1; i >= 0; i--) {
        if (!result.includes(arr[i]))
            result.push(arr[i]);
    }
    console.log("preserved array", result);
    console.log("original array", arr);

}

preservedArray([1, 2, 3, 4, 5]);


//sort numbers- const numbers = [45, 12, 89, 3, 21];

const numbers = [45, 12, 89, 3, 21];
const newSortedArray = numbers.sort((a, b) => a - b);
console.log("sorted array", newSortedArray);

// sort numbers without sort()
function sortArray(arr) {
    //bubble sort 
    //compare first and second element 
    // swap them and follow same procedure with next elements 

    for (let i = 0; i < arr.length; i++) {   //indexing | length = 5

        for (let j = 0; j < arr.length - 1; j++) {
            if (arr[j] > arr[j + 1]) {
                let temp = arr[j];
                arr[j] = arr[j + 1];
                arr[j + 1] = temp;
                // temp = 12, 45, 89, 3, 21
            }
        }

    }

    console.log("Sorted array", arr)
    return arr;
}
sortArray([45, 12, 89, 3, 21])