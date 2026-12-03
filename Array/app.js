// let arr = [10, 20, 30, 40, 50];

// console.log(arr.length);

// arr.push(100);

// console.log(arr);

// arr.pop();

// console.log(arr);

// arr.unshift(90);

// console.log(arr);

// arr.shift();

// console.log(arr);

// let arr = [10, 20, 30, 40, 50];

// for (let i = 0; i < arr.length; i++) {
//   console.log(arr[i]);
// }

// let arr = new Array(3);

// console.log(arr);

// let arr = new Array(3);

// arr[0] = 1;

// arr[1] = 2;

// arr[2] = 3;

// arr[3] = 4;

// arr[4] = 5;

// console.log(arr.length);
// console.log(arr);

// let arr = new Array(10);

// arr.push(10, 20);

// console.log(arr);

// arr.unshift(10, 20);

// console.log(arr);

// let prompt = require("prompt-sync")();

// let n = Number(prompt("Enter size of array: "));

// let arr = new Array(n);

// for (let i = 0; i < arr.length; i++) {
//   arr[i] = Number(prompt("Enter a value: "));
// }

// console.log(arr);

// ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------

// Q1 Sum of array's element

// let arr = [10, 20, 30, 40, 50];

// let sum = 0;

// for (let i = 0; i < arr.length; i++) {
//   sum = sum + arr[i];
// }

// console.log(sum);

// Q2 Max element from array

// let arr = [10, 20, 30, 40, 50];

// let holdValue = arr[0];

// for (let i = 1; i < arr.length; i++) {
//   if (arr[i] > holdValue) {
//     holdValue = arr[i];
//   }
// }

// console.log(holdValue);

// Q3 Second max element from array

// let arr = [20, 30, 40, 50, 60, 80, 34];

// let max = Math.max(arr[0], arr[1]);
// let sMax = Math.min(arr[0], arr[1]);

// for (let i = 2; i < arr.length; i++) {
//   if (arr[i] > max) {
//     sMax = max;
//     max = arr[i];
//   } else if (arr[i] > sMax && arr[i] != max) {
//     sMax = arr[i];
//   }
// }

// console.log(sMax);

// Q4 Reverse the array

// let arr = [20, 30, 40, 50, 60, 80, 34];

// let temp = new Array(arr.length);

// let i = arr.length - 1;

// for (let j = 0; j < temp.length; j++) {
//   temp[j] = arr[i];
//   i--;
// }
// console.log(arr);

// console.log(temp);

// Q4 Reverse the array

// let arr = [20, 45, 78, 95, 34];

// let i = 0,
//   j = arr.length - 1;

// while (i < j) {
//   let temp = arr[i];
//   arr[i] = arr[j];
//   arr[j] = temp;
//   i++;
//   j--;
// }

// console.log(arr);

// Q5 All zeros to left and all ones to right

// let arr = [1, 0, 1, 0, 0, 1, 1, 0];

// let i = 0;
// let j = arr.length - 1;

// while (i < j) {
//   if (arr[i] == 0) {
//     i++;
//   } else if (arr[j] == 1) {
//     j--;
//   } else {
//     let temp = arr[i];
//     arr[i] = arr[j];
//     arr[j] = temp;
//     i++;
//     j--;
//   }
// }

// console.log(arr); // [0, 0, 0, 0, 1, 1, 1, 1]
