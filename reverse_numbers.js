// Declare number
let num = 123;

// Reverse variable
let rev = 0;

// Loop
for (; num > 0; ) {
    rev = rev * 10 + (num % 10);
    num = Math.floor(num / 10);
}

// Print reversed number
console.log("Reversed number:", rev);
