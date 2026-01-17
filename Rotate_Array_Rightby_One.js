// Declare array
let arr = [1, 2, 3, 4];

// Store last element
let last = arr[arr.length - 1];

// Shift elements right
for (let i = arr.length - 1; i > 0; i--) {
    arr[i] = arr[i - 1];
}

// Place last element at start
arr[0] = last;

// Print result
console.log("Right rotated array:", arr);
