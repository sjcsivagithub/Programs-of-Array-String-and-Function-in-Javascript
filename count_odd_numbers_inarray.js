// Declare array
let arr = [1, 2, 3, 4, 5];

// Initialize odd counter
let count = 0;

// Loop through array
for (let i = 0; i < arr.length; i++) {
    // Check if number is odd
    if (arr[i] % 2 !== 0) {
        // Increase odd count
        count++;
    }
}

// Print result
console.log("Odd numbers count:", count);
