// Declare array
let arr = [1, 2, 3, 4];

// Store first element
let first = arr[0];

// Shift elements left
for (let i = 0; i < arr.length - 1; i++) {
    arr[i] = arr[i + 1];
}

// Place first element at end
arr[arr.length - 1] = first;

// Print rotated array
console.log("Left rotated array:", arr);
