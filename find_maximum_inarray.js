// Declare array
let arr = [5, 12, 9, 25];

// Assume first element is maximum
let max = arr[0];

// Loop from second element
for (let i = 1; i < arr.length; i++) {
    // Compare current element with max
    if (arr[i] > max) {
        // Update max value
        max = arr[i];
    }
}

// Print maximum value
console.log("Maximum number:", max);
