// Q1
// n = 5

// *****
// *****
// *****
// *****
// *****

// let prommpt = require("prompt-sync")();

// let n = Number(prommpt("Enter a number: "));

// for (let row = 1; row <= n; row++) {
//   for (let col = 1; col <= row; col++) {
//     process.stdout.write("* ");
//   }

//   console.log();
// }

// Q2
// *
// **
// ***
// ****
// *****

// let prommpt = require("prompt-sync")();

// let n = Number(prommpt("Enter a number: "));

// for (let i = 1; i <= n; i++) {
//   for (let j = 1; j <= i; j++) {
//     process.stdout.write(" *");
//   }
//   console.log();
// }

// Q3
// 1;
// 12;
// 123;
// 1234;
// 12345;

// let prommpt = require("prompt-sync")();

// let n = Number(prommpt("Enter a number: "));

// for (let i = 1; i <= n; i++) {
//   for (let j = 1; j <= i; j++) {
//     process.stdout.write(`${i}`);
//   }
//   console.log();
// }

// Q4
// A
// AB
// ABC
// ABCD
// ABCDE

// let prommpt = require("prompt-sync")();

// let n = Number(prommpt("Enter a number: "));

// for (let i = 1; i <= n; i++) {
//   let string = "";
//   for (let j = 1; j <= i; j++) {
//     string += String.fromCharCode(j + 64);
//   }
//   console.log(string);
// }

// Q5
// *****
// ****
// ***
// **
// *

// let prommpt = require("prompt-sync")();

// let n = Number(prommpt("Enter a number: "));

// for (let i = 1; i <= 5; i++) {
//   for (let j = 1; j <= n - i + 1; j++) {
//     process.stdout.write("* ");
//   }
//   console.log();
// }

// Q6

//         *
//       * *
//     * * *
//   * * * *
// * * * * *

// let prommpt = require("prompt-sync")();

// let n = Number(prommpt("Enter a number: "));

// for (let i = 1; i <= n; i++) {
//   for (let j = 1; j <= n - i; j++) {
//     process.stdout.write("  ");
//   }

//   for (let j = 1; j <= i; j++) {
//     process.stdout.write("* ");
//   }

//   console.log();
// }

// Q7

//     *
//    * *
//   * * *
//  * * * *
// * * * * *

// let prommpt = require("prompt-sync")();

// let n = Number(prommpt("Enter a number: "));

// for (let i = 1; i <= n; i++) {
//   for (let j = 1; j <= n - i; j++) {
//     process.stdout.write(" ");
//   }

//   for (let j = 1; j <= i; j++) {
//     process.stdout.write("* ");
//   }

//   console.log();
// }
