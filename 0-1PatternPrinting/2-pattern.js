

// ==========================================================
// Problem: Right-Angled Triangle Pattern
// Platform: Pattern Printing
// Difficulty: Easy
// Topic: Nested Loops
// Pattern: Right Triangle
//
// ==========================================================
//
// Problem Statement:
//
// Given an integer N, print a right-angled triangle
// consisting of '*' characters.
//
// Example:
//
// Input:
// N = 5
//
// Output:
//
// *
// **
// ***
// ****
// *****
//
// ==========================================================
// Approach
// ==========================================================
//
// We have already learned how to print a square pattern.
//
// The only change here is:
//
// Instead of printing N columns in every row,
// the number of columns depends on the current row.
//
// Row 1 -> 1 star
// Row 2 -> 2 stars
// Row 3 -> 3 stars
// ...
// Row N -> N stars
//
// Therefore:
//
// Outer Loop  -> Controls the number of rows.
//
// Inner Loop  -> Runs from 0 to i,
//                so every new row prints one extra star.
//
// ==========================================================
// Dry Run (N = 4)
// ==========================================================
//
// i = 0
// j = 0
// Output: *
//
// i = 1
// j = 0,1
// Output: **
//
// i = 2
// j = 0,1,2
// Output: ***
//
// i = 3
// j = 0,1,2,3
// Output: ****
//
// ==========================================================
// Time Complexity
// ==========================================================
//
// Outer Loop = N
//
// Inner Loop:
//
// 1 + 2 + 3 + ... + N
//
// = N(N + 1) / 2
//
// Therefore:
//
// Time Complexity : O(N²)
//
// ==========================================================
// Space Complexity
// ==========================================================
//
// No extra data structure is used.
//
// Only loop variables (i, j) are present.
//
// Space Complexity : O(1)
//
// ==========================================================
// Key Learning
// ==========================================================
//
// ✔ Outer loop controls rows.
//
// ✔ Inner loop controls columns.
//
// ✔ Number of columns does not always remain constant.
//
// ✔ In triangle patterns,
//    the inner loop usually depends on the outer loop.
//
// ==========================================================



const prompt = require("prompt-sync")();

const n = Number(prompt("Enter value of n: "));

for (let i = 0; i < n; i++) {

    for (let j = 0; j <= i; j++) {

        process.stdout.write("*");

    }

    // Move to the next line after printing one row.
    console.log();

}
