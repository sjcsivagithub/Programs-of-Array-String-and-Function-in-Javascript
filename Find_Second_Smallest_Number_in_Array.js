// Declare array
let arr = [10, 40, 20, 30];

// Initialize smallest values
let min = Infinity;
let secondMin = Infinity;

// Loop through array
for (let i = 0; i < arr.length; i++) {

    // If current element is smaller than min
    if (arr[i] < min) {
        secondMin = min;
        min = arr[i];
    } 
    // Check for second smallest
    else if (arr[i] < secondMin && arr[i] !== min) {
        secondMin = arr[i];
    }
}

// Print second smallest
console.log("Second smallest:", secondMin);
