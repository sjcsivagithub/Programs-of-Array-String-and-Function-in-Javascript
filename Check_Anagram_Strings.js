// Declare strings
let str1 = "listen";
let str2 = "silent";

// Flag variable
let isAnagram = true;

// Check length
if (str1.length !== str2.length) {
    isAnagram = false;
}

// Loop through first string
for (let i = 0; i < str1.length && isAnagram; i++) {

    // Counter for character frequency
    let count1 = 0;
    let count2 = 0;

    // Count character in first string
    for (let j = 0; j < str1.length; j++) {
        if (str1[i] === str1[j]) {
            count1++;
        }
        if (str1[i] === str2[j]) {
            count2++;
        }
    }

    // Compare frequency
    if (count1 !== count2) {
        isAnagram = false;
    }
}

// Print result
console.log("Is Anagram:", isAnagram);
