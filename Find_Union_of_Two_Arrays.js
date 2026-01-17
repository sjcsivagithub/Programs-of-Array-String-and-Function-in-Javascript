// Declare arrays
let arr1 = [1, 2, 3];
let arr2 = [3, 4, 5];

// Result array
let union = [];

// Add elements from first array
for (let i = 0; i < arr1.length; i++) {
    union[union.length] = arr1[i];
}

// Add elements from second array if not already present
for (let i = 0; i < arr2.length; i++) {

    // Duplicate flag
    let exists = false;

    // Check existence
    for (let j = 0; j < union.length; j++) {
        if (arr2[i] === union[j]) {
            exists = true;
            break;
        }
    }

    // Add if not exists
    if (!exists) {
        union[union.length] = arr2[i];
    }
}

// Print union array
console.log("Union:", union);
