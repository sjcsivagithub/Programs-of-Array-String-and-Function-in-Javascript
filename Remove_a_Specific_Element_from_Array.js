// Declare array
let arr = [1, 2, 3, 4, 5];

// Element to remove
let remove = 3;

// Result array
let result = [];

// Loop through array
for (let i = 0; i < arr.length; i++) {

    // Add element if not equal to remove value
    if (arr[i] !== remove) {
        result[result.length] = arr[i];
    }
}

// Print result
console.log("Array after removal:", result);
