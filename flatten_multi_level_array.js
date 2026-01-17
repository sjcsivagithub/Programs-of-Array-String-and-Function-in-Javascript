// Declare deeply nested array
let arr = [1, [2, [3, 4]], 5];

// Empty array for final result
let flat = [];

// Function to flatten array
function flattenArray(input) {

    // Loop through input array
    for (let i = 0; i < input.length; i++) {

        // Check if element is array
        if (Array.isArray(input[i])) {
            // Recursive call
            flattenArray(input[i]);
        } else {
            // Push element
            flat[flat.length] = input[i];
        }
    }
}

// Call function
flattenArray(arr);

// Print result
console.log("Fully flattened:", flat);
