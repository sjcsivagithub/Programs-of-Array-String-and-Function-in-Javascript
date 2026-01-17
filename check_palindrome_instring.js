// Declare string
let str = "madam";

// Assume palindrome is true
let isPalindrome = true;

// Loop till half of string
for (let i = 0; i < str.length / 2; i++) {
    // Compare front and back characters
    if (str[i] !== str[str.length - 1 - i]) {
        // Mark false if mismatch
        isPalindrome = false;
        break;
    }
}

// Print result
console.log("Is palindrome:", isPalindrome);
