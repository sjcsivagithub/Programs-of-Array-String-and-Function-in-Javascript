// Declare array
let arr = [1, 2, 3, 2, 4, 2];

// Element to count
let element = 2;

// Counter variable
let count = 0;

// Loop through array
for (let i = 0; i < arr.length; i++) {

    // Check element match
    if (arr[i] === element) {
        count++;
    }
}

// Print count
console.log("Occurrences of", element + ":", count);
