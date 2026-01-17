// Input array with duplicates
let arr = [1, 2, 2, 3];

// Empty array to store unique values
let uniqueArr = [];

// Loop through input array
for (let i = 0; i < arr.length; i++) {

    // Flag to check duplicate
    let isDuplicate = false;

    // Loop through unique array
    for (let j = 0; j < uniqueArr.length; j++) {
        // Compare elements
        if (arr[i] === uniqueArr[j]) {
            // Mark as duplicate
            isDuplicate = true;
            break;
        }
    }

    // If not duplicate, add to unique array
    if (!isDuplicate) {
        uniqueArr[uniqueArr.length] = arr[i];
    }
}

// Print result
console.log("Array without duplicates:", uniqueArr);
