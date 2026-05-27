// TODO: Create a function called sum. The function will take in a parameter and calculate all the numbers from 0 to the parameter. You must check if the parameter is an integer first before any calculation is made. If the parameter is not a number, return a message stating: "The value passed is not a number". You are NOT allowed to use methods such as !Number.isInteger(n) or regular expressions. Make sure to test your code effectively.

function sum(value) {
  if (
    typeof value !== "number" ||
    !Number.isFinite(value) ||
    Math.floor(value) !== value
  ) {
    return "The value passed is not a number";
  }

  let total = 0;
  for (let i = 0; i <= value; i += 1) {
    total += i;
  }

  return total;
}

console.log(sum(5));
console.log(sum(10));
console.log(sum(3.5));

// TODO: Create a function called 'factorial' that takes in a number as a parameter. The function will print the factorial of the entered number. Example: factorial(4) outputs 4*3*2*1 which equals 24.

function factorial(num) {
  if (typeof num !== "number" || num < 0 || Math.floor(num) !== num) {
    return "The value passed is not a valid integer";
  }

  let result = 1;
  for (let i = 1; i <= num; i += 1) {
    result *= i;
  }

  return result;
}

console.log(factorial(6));
console.log(factorial(13));

// TODO: Create a function called funkyMath. If this function is called with 2 arguments, subtract the first from the second. If called with 3 arguments, add all 3 numbers together. If called with 4 arguments, add argument 1 and 2 together and argument 3 and 4 together separately, then divide them. Example: funkyMath(8,2,3,5) produces 8+2 divided by 3+5, which is 10 divided by 8, output 1.25.

function funkyMath(...args) {
  if (args.length === 2) {
    return args[1] - args[0];
  }

  if (args.length === 3) {
    return args[0] + args[1] + args[2];
  }

  if (args.length === 4) {
    return (args[0] + args[1]) / (args[2] + args[3]);
  }

  return "funkyMath requires 2, 3, or 4 arguments";
}

console.log(funkyMath(8, 2));
console.log(funkyMath(1, 2, 3));
console.log(funkyMath(8, 2, 3, 5));

// TODO: Create a loop that will remove all the odd numbers from the array and add them to a new array. Use the following array: [1, 2, 33, 45, 6, 44]. Bonus: arrange the odd numbers from smallest to biggest.

const numbers = [1, 2, 33, 45, 6, 44];
const oddNumbers = [];
const evenNumbers = [];

for (const number of numbers) {
  if (number % 2 !== 0) {
    oddNumbers.push(number);
  } else {
    evenNumbers.push(number);
  }
}

oddNumbers.sort((a, b) => a - b);
console.log("Even numbers:", evenNumbers);
console.log("Odd numbers sorted:", oddNumbers);

// TODO: Create an object called 'me' with properties of first name, last name, age, favourite colour, and dream car.

const me = {
  firstName: "Lukhona",
  lastName: "Dyeli",
  age: 23,
  favouriteColour: "pink",
  dreamCar: "Porsche S-Turbo 911",
};

// TODO: Create and add a new property and value of 'favourite food' to the object.
me.favouriteFood = "pizza";

// TODO: Delete the age property from the object.
delete me.age;

console.log(me);
