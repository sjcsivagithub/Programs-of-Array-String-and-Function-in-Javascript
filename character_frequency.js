// Declare string
let str = "aabbc";

// Empty object
let freq = {};

// Loop through string
for (let i = 0; i < str.length; i++) {

    // Current character
    let ch = str[i];

    // Check existence
    if (freq[ch]) {
        freq[ch]++;
    } else {
        freq[ch] = 1;
    }
}

// Print frequency
console.log("Character frequency:", freq);
