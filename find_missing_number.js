// Declare array (one number missing)
let arr = [1, 2, 4, 5];

// Total numbers count
let n = 5;

// Calculate total sum using formula
let totalSum = (n * (n + 1)) / 2;

// Variable to store array sum
let arrSum = 0;

// Loop through array to calculate sum
for (let i = 0; i < arr.length; i++) {
    arrSum = arrSum + arr[i];
}

// Missing number is difference
let missing = totalSum - arrSum;

// Print missing number
console.log("Missing number:", missing);
