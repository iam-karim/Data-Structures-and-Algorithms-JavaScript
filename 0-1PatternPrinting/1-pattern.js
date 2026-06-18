//==========Using readline to take input which is asynchronous ===========

// can take input like this this is asynchronous

// const readline = require("readline");

// const rl = readline.createInterface({
//     input: process.stdin,
//     output: process.stdout,
// });



// rl.question("Enter your name: ", (name) => {
//     console.log(name);

//     rl.close();
// });

//===============================End=====================================

//==========Using prompt to take input which is synchronous ===========
//==========install using [ npm install prompt-sync ]===========


const prompt = require("prompt-sync")();

const n = Number(prompt("Enter value of n: "));


// ==========================================================
// APPROACH 1 : Using console.log() inside the inner loop
// ==========================================================

// ❌ This is NOT suitable for pattern printing.
//
// Reason:
// console.log() prints the value and automatically
// moves the cursor to the next line.
//
// Dry Run (n = 3)
//
// console.log("*")
//
// Output:
//
// *
// *
// *
// *
// *
// *
// *
// *
// *
//
// Every '*' is printed on a separate line because
// console.log() automatically inserts a newline.

console.log("APPROACH 1 : Using console.log() inside the inner loop (bad soln)")

for (let i = 0; i < n; i++) {

    for (let j = 0; j < n; j++) {
        console.log("*");
    }

}



// ==========================================================
// APPROACH 2 : Build the entire row first (Recommended JS)
// ==========================================================

// ✅ JavaScript developers usually prefer this approach.
//
// Idea:
//
// Step 1:
// Create an empty string.
//
// row = ""
//
// Step 2:
// Keep adding '*' into the string.
//
// Iteration 1
// row = "*"
//
// Iteration 2
// row = "**"
//
// Iteration 3
// row = "***"
//
// ...
//
// Step 3:
// After the row is complete,
// print it using console.log().
//
// console.log(row)
//
// Output (n = 5)
//
// *****
// *****
// *****
// *****
// *****
//
// Why?
//
// console.log() is called only ONCE per row,
// so every row is printed on a new line.

console.log("APPROACH 2 : Build the entire row first (Recommended JS)")

for (let i = 0; i < n; i++) {

    let row = "";

    for (let j = 0; j < n; j++) {
        row += "*";
    }

    console.log(row);
}



// ==========================================================
// APPROACH 3 : Using process.stdout.write()
// (Similar to C++ cout)
// ==========================================================

// ✅ Best for students coming from C++.
//
// Difference:
//
// console.log("*")
//
// prints
//
// *
// (next line)
//
// ------------------------------------------------
//
// process.stdout.write("*")
//
// prints
//
// ***
//
// on the SAME line.
//
// Since write() DOES NOT move to the next line,
// we manually print a newline after every row
// using console.log().
//
// C++ Equivalent:
//
// cout << "* ";
//
// cout << endl;

console.log("APPROACH 3 : Using process.stdout.write() (Similar to C++ cout)")

for (let i = 0; i < n; i++) {

    for (let j = 0; j < n; j++) {

        process.stdout.write("*");

    }

    // Move to the next line after printing one row.
    console.log();

}



// ==========================================================
// SUMMARY
// ==========================================================
//
// 1. console.log()
//    ✔ Automatically moves to next line.
//
// 2. process.stdout.write()
//    ✔ Stays on the same line.
//
// 3. Row String
//    ✔ Most JavaScript-friendly approach.
//
// Pattern Printing Rule:
//
// Outer Loop  -> Number of Rows
// Inner Loop  -> Number of Columns
// Print Logic -> What to print
// New Line    -> After every completed row
//
// Time Complexity : O(n²)
// Space Complexity:
//
// Approach 1 : O(1) (not good for pattern printing)
// Approach 2 : O(n)
// Approach 3 : O(1)
// ==========================================================