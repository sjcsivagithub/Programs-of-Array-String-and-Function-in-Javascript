// Original number
let num = 121;

// Copy number
let temp = num;

// Reverse holder
let rev = 0;

// Reverse logic
for (; temp > 0; ) {
    rev = rev * 10 + (temp % 10);
    temp = Math.floor(temp / 10);
}

// Compare
console.log("Is Palindrome:", num === rev);
