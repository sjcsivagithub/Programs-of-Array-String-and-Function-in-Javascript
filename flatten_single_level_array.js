// Declare nested array
let arr = [1, [2, 3], 4];

// Empty array for flattened result
let flatArr = [];

// Loop through main array
for (let i = 0; i < arr.length; i++) {

    // Check if element is array
    if (Array.isArray(arr[i])) {

        // Loop inner array
        for (let j = 0; j < arr[i].length; j++) {
            // Push inner elements
            flatArr[flatArr.length] = arr[i][j];
        }

    } else {
        // Push normal element
        flatArr[flatArr.length] = arr[i];
    }
}

// Print flattened array
console.log("Flattened array:", flatArr);
