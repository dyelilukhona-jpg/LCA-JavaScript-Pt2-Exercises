// TODO: Create a function called ‘multiply’ that will take in 3 parameters and multiply all 3 numbers together. Note: The argument passed must NOT be the same number.
function multiply(numb1, numb2, numb3) {
  return numb1 * numb2 * numb3;
}

console.log(multiply(5, 2, 8));

// TODO: Create a function expression called ‘convertToSeconds’ that takes in a number of minutes as an argument and returns the amount in seconds. Do not use a console.log() inside of the function.
const convertToSeconds = (minutes) => minutes * 60;

console.log(convertToSeconds(2));

// TODO: Create a function called fahrenheitToCelsius that takes the temperature as a parameter and returns the equivalent temperature in Celsius. Do not use a console.log() inside of the function.
function fahrenheitToCelsius(fahrenheit) {
  return ((fahrenheit - 32) * 5) / 9;
}

console.log(fahrenheitToCelsius(40));

// TODO: Create a function that takes a string as a parameter and returns the reverse of the string. Do not use a console.log() inside of the function.
function reverseString(str) {
  return str.split("").reverse().join("");
}

console.log(reverseString("hello"));

// TODO: Create a function that takes in a string and returns the number of vowels in the sentence. Example: countVowels('Javascript') returns 3. Do not use a console.log() inside of the function.
function countVowels(str) {
  const vowels = "aeiouAEIOU";
  let count = 0;

  for (const char of str) {
    if (vowels.includes(char)) {
      count += 1;
    }
  }

  return count;
}

console.log(countVowels("Today was a great day to be alive"));

// TODO: Create an 'isPrime' function that takes a number as a parameter and returns true if the number is prime, and false otherwise. Make sure to test your code with 4 numbers.
function isPrime(num) {
  if (num <= 1) {
    return false;
  }

  for (let i = 2; i <= Math.sqrt(num); i += 1) {
    if (num % i === 0) {
      return false;
    }
  }

  return true;
}

console.log(isPrime(2));
console.log(isPrime(4));
console.log(isPrime(17));
console.log(isPrime(18));
