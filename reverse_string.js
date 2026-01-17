// Declare string
let str = "hello";

// Empty string for reversed value
let reversed = "";

// Loop from last character
for (let i = str.length - 1; i >= 0; i--) {
    // Append character
    reversed = reversed + str[i];
}

// Print reversed string
console.log("Reversed string:", reversed);
