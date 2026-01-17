// Declare array
let arr = [1, 2, 3, 2, 4, 3];

// Array to store duplicates
let duplicates = [];

// Loop through array
for (let i = 0; i < arr.length; i++) {

    // Inner loop to compare next elements
    for (let j = i + 1; j < arr.length; j++) {

        // Check duplicate condition
        if (arr[i] === arr[j]) {

            // Check if already added
            let exists = false;

            for (let k = 0; k < duplicates.length; k++) {
                if (duplicates[k] === arr[i]) {
                    exists = true;
                    break;
                }
            }

            // Add duplicate if not exists
            if (!exists) {
                duplicates[duplicates.length] = arr[i];
            }
        }
    }
}

// Print duplicate elements
console.log("Duplicate elements:", duplicates);
