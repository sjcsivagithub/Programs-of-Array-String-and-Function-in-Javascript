// Declare string with spaces
let str = "  hello  ";

// Result string
let result = "";

// Loop through string
for (let i = 0; i < str.length; i++) {
    if (str[i] !== ' ') {
        result = result + str[i];
    }
}

// Print trimmed string
console.log("Trimmed string:", result);
