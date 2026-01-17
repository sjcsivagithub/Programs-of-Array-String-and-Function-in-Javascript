// Declare first array
let arr1 = [1, 2, 3, 4];

// Declare second array
let arr2 = [3, 4, 5];

// Result array
let intersection = [];

// Loop through first array
for (let i = 0; i < arr1.length; i++) {

    // Loop through second array
    for (let j = 0; j < arr2.length; j++) {

        // Check if elements match
        if (arr1[i] === arr2[j]) {
            // Add matching element
            intersection[intersection.length] = arr1[i];
        }
    }
}

// Print intersection array
console.log("Intersection:", intersection);
