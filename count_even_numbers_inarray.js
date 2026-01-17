// Declare array
let arr = [1, 2, 3, 4, 6];

// Initialize even counter
let count = 0;

// Loop through array
for (let i = 0; i < arr.length; i++) {
    // Check if number is even
    if (arr[i] % 2 === 0) {
        // Increase count
        count++;
    }
}

// Print even count
console.log("Even numbers count:", count);
