// Declare array
let arr = [5, 10, 15, 20];

// Element to search
let search = 15;

// Flag variable
let found = false;

// Loop through array
for (let i = 0; i < arr.length; i++) {
    // Check element match
    if (arr[i] === search) {
        found = true;
        break;
    }
}

// Print result
console.log("Element found:", found);
