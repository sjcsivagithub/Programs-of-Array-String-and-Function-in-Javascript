// Declare number
let num = 7;

// Assume prime
let isPrime = true;

// Loop from 2 to num-1
for (let i = 2; i < num; i++) {
    if (num % i === 0) {
        isPrime = false;
        break;
    }
}

// Print result
console.log("Is Prime:", isPrime);
