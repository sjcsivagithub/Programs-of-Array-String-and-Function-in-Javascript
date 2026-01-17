// Declare string
let str = "aabbc";

// Result variable
let result = "";

// Outer loop
for (let i = 0; i < str.length; i++) {

    let count = 0;

    // Inner loop
    for (let j = 0; j < str.length; j++) {
        if (str[i] === str[j]) {
            count++;
        }
    }

    // Check single occurrence
    if (count === 1) {
        result = str[i];
        break;
    }
}

// Print result
console.log("First non-repeating:", result);
