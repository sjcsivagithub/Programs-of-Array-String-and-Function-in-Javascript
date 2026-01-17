// Declare nested array
let arr = [1, [2, 3], 4];

// Empty array to store flattened result
let flat = [];

// Loop through main array
for (let i = 0; i < arr.length; i++) {

    // Check if current element is an array
    if (Array.isArray(arr[i])) {

        // Loop through inner array
        for (let j = 0; j < arr[i].length; j++) {
            flat[flat.length] = arr[i][j];
        }

    } else {
        // Add normal element
        flat[flat.length] = arr[i];
    }
}

// Print flattened array
console.log("Flattened array:", flat);
