// Declare array
let arr = [10, 40, 20, 30];

// Initialize largest and second largest
let max = -Infinity;
let secondMax = -Infinity;

// Loop through array
for (let i = 0; i < arr.length; i++) {

    // If current element is greater than max
    if (arr[i] > max) {
        secondMax = max;
        max = arr[i];
    } 
    // Check for second largest
    else if (arr[i] > secondMax && arr[i] !== max) {
        secondMax = arr[i];
    }
}

// Print second largest
console.log("Second largest:", secondMax);
