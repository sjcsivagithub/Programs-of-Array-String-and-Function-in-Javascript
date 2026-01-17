// Declare strings
let str1 = "abc";
let str2 = "abc";

// Flag variable
let isEqual = true;

// Check length first
if (str1.length !== str2.length) {
    isEqual = false;
}

// Loop through strings
for (let i = 0; i < str1.length && isEqual; i++) {
    if (str1[i] !== str2[i]) {
        isEqual = false;
    }
}

// Print result
console.log("Strings equal:", isEqual);
