// Declare string
let str = "hello";

// Counter
let count = 0;

// Loop through string
for (let i = 0; i < str.length; i++) {

    // Current character
    let ch = str[i];

    // Check consonant condition
    if (!(ch === 'a' || ch === 'e' || ch === 'i' || ch === 'o' || ch === 'u')) {
        count++;
    }
}

// Print result
console.log("Consonant count:", count);
