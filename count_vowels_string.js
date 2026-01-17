// Declare string
let str = "education";

// Initialize vowel count
let count = 0;

// Loop through string
for (let i = 0; i < str.length; i++) {

    // Store current character
    let ch = str[i];

    // Check vowel condition
    if (ch === 'a' || ch === 'e' || ch === 'i' || ch === 'o' || ch === 'u') {
        // Increase count
        count++;
    }
}

// Print vowel count
console.log("Vowel count:", count);
