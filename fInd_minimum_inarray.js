// Declare array
let arr = [5, 12, 9, 25];

// Assume first element is minimum
let min = arr[0];

// Loop through array
for (let i = 1; i < arr.length; i++) {
    // Compare current value with min
    if (arr[i] < min) {
        // Update min value
        min = arr[i];
    }
}

// Print minimum value
console.log("Minimum number:", min);
