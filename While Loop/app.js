// Q1 Sum of digit

// let num = 1234;

// let sum = 0;

// while (num > 0) {
//   let digit = num % 10;
//   sum = sum + digit;
//   num = Math.floor(num / 10);
// }

// console.log(sum);

// 2 Reverse of number

// let prompt = require("prompt-sync")();

// let n = Number(prompt("Enter a number"));

// let rev = 0;

// while (n > 0) {
//   rev = rev * 10 + (n % 10);
//   n = Math.floor(n / 10);
// }

let prompt = require("prompt-sync")();

let n = prompt("Enter a number: ");

let copy = Number(n);

let count = 0;

while (n > 0) {
  count++;
  n = Math.floor(n / 10);
}

if (count != 10) console.log("invalid ISBN");
else {
  let ans = 0;
  while (copy > 0) {
    let dig = copy % 10;
    ans = ans + dig * count;
    count--;
    copy = Math.floor(copy / 10);
  }
  console.log(ans % 11 === 0 ? "valid isbn" : "invalid isbn");
}
