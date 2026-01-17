// Declare array
let arr = [10, 20, 30];

// Element to find
let value = 20;

// Default index value
let index = -1;

// Loop through array
for (let i = 0; i < arr.length; i++) {
    // Match element
    if (arr[i] === value) {
        index = i;
        break;
    }
}

// Print index
console.log("Index:", index);
