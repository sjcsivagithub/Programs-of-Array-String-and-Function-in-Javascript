// Declare number
let num = 12345;

// Counter variable
let count = 0;

// Loop until number becomes 0
for (; num > 0; ) {
    count++;
    num = Math.floor(num / 10);
}

// Print digit count
console.log("Digit count:", count);
