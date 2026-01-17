// Declare number
let num = 123;

// Sum variable
let sum = 0;

// Loop till number > 0
for (; num > 0; ) {
    sum += num % 10;
    num = Math.floor(num / 10);
}

// Print sum
console.log("Sum of digits:", sum);
