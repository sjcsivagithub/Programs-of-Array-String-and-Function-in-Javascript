// First number
let a = 0;

// Second number
let b = 1;

// Number of terms
let n = 5;

// Print first two numbers
console.log(a);
console.log(b);

// Loop for remaining terms
for (let i = 2; i < n; i++) {
    let c = a + b;
    console.log(c);
    a = b;
    b = c;
}
