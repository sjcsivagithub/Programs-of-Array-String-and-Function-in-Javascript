// Original array
let arr = [1, 2, 3, 4];

// Empty array to store reversed values
let reversed = [];

// Loop from last index to first
for (let i = arr.length - 1; i >= 0; i--) {
    // Add element to new array
    reversed[reversed.length] = arr[i];
}

// Print reversed array
console.log("Reversed array:", reversed);
