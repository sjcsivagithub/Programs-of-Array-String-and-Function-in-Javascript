// Declare number
let num = 5382;

// Variable to store largest digit
let max = 0;

// Loop until number becomes 0
for (; num > 0; ) {

    // Get last digit
    let digit = num % 10;

    // Compare with max
    if (digit > max) {
        max = digit;
    }

    // Remove last digit
    num = Math.floor(num / 10);
}

// Print largest digit
console.log("Largest digit:", max);
