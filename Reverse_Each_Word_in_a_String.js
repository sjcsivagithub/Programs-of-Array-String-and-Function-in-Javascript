// Declare string
let str = "Hello World";

// Temporary word variable
let word = "";

// Result variable
let result = "";

// Loop through string characters
for (let i = 0; i <= str.length; i++) {

    // Check for space or end of string
    if (str[i] === ' ' || i === str.length) {

        // Reverse current word
        for (let j = word.length - 1; j >= 0; j--) {
            result = result + word[j];
        }

        // Add space after word
        result = result + " ";

        // Reset word
        word = "";
    } 
    else {
        // Build word
        word = word + str[i];
    }
}

// Print result
console.log("Reversed words:", result.trim());
