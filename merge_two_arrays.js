// First array
let arr1 = [1, 2];

// Second array
let arr2 = [3, 4];

// Result array
let merged = [];

// Copy first array
for (let i = 0; i < arr1.length; i++) {
    merged[merged.length] = arr1[i];
}

// Copy second array
for (let i = 0; i < arr2.length; i++) {
    merged[merged.length] = arr2[i];
}

// Print merged array
console.log("Merged array:", merged);
