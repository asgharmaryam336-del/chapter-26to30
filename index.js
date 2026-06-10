// //problem 1
// let num = prompt("Enter a positive number:");

// if(num > 0){
//     document.write(`number: ${num} <br>`);
//     document.write(`round off value: ${Math.round(num)} <br>`);
//     document.write(`floor value: ${Math.floor(num)} <br>`);
//     document.write(`ceil value: ${Math.ceil(num)}`);
// }
// else{
//     document.write("Please enter a positive number");
// }

// // //problem 2
// let num1 = prompt("Enter a negative floating point number:");

// if (num < 0) {
//     document.write(`number: ${num1} <br>`);
//     document.write(`round off value: ${Math.round(num1)} <br>`);
//     document.write(`floor value: ${Math.floor(num1)} <br>`);
//     document.write(`ceil value: ${Math.ceil(num1)}`);
// }
// else {
//     document.write("Please enter a negative number");
// }

// //problem 3
// let num2 = prompt("Enter a number:");
// let absolute = Math.abs(num2);

// document.write(`The absolute value of ${num2} is ${absolute}`);


// //problem 4
// let dice = Math.floor(Math.random() * 6) + 1;
// document.write(`random dice value: ${dice}`);

// //problem 5
// let coin = Math.floor(Math.random() * 2) + 1;

// if(coin === 1){
//     document.write(`1 <br> random coin value: Tails`);
// }
// else{
//     document.write(`2 <br> random coin value: Heads`);
// }

//problem 7
let randomNum = Math.floor(Math.random() * 100) + 1;
document.write(`Random number between 1 and 100: ${randomNum}`);

//problem 8
let userWeight = prompt("Enter your weight in kilograms");
let weight = parseFloat(userWeight);

document.write(`The weight of user is ${weight} kilograms`);


// //problem 9
// let secretNum = Math.floor(Math.random() * 10) + 1;
// let userNum = +prompt("Enter a number between 1 and 10");

// if(userNum === secretNum){
//     document.write("Congratulations! You guessed the secret number");
// }
// else{
//     alert("Try again!");
//     document.write(`Secret number was ${secretNum}`);
// }