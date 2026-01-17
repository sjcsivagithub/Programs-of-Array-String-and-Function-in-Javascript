// Declare lowercase string
let str = "abc";

// Result string
let result = "";

// Loop through string
for (let i = 0; i < str.length; i++) {
    // Convert using ASCII logic
    result += String.fromCharCode(str.charCodeAt(i) - 32);
}

// Print result
console.log("Uppercase:", result);
