// Declare string
let str = "I love JavaScript";

// Initialize word count as 1
let count = 1;

// Loop through each character
for (let i = 0; i < str.length; i++) {

    // Check for space character
    if (str[i] === ' ') {
        // Increment word count
        count++;
    }
}

// Print total word count
console.log("Word count:", count);
