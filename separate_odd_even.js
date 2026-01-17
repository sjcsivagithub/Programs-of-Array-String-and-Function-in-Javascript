// Declare array
let arr = [1, 2, 3, 4, 5];

// Array to store even numbers
let even = [];

// Array to store odd numbers
let odd = [];

// Loop through array
for (let i = 0; i < arr.length; i++) {

    // Check if number is even
    if (arr[i] % 2 === 0) {
        // Add to even array
        even[even.length] = arr[i];
    } 
    // Otherwise number is odd
    else {
        // Add to odd array
        odd[odd.length] = arr[i];
    }
}

// Print even numbers
console.log("Even numbers:", even);

// Print odd numbers
console.log("Odd numbers:", odd);
