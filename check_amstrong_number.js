// Declare number
let num = 153;

// Copy original number
let temp = num;

// Sum variable
let sum = 0;

// Loop through digits
for (; temp > 0; ) {

    let digit = temp % 10;
    sum = sum + (digit * digit * digit);
    temp = Math.floor(temp / 10);
}

// Compare result
console.log("Is Armstrong:", sum === num);
