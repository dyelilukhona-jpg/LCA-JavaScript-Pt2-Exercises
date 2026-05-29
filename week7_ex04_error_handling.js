// TODO: Create a function that validates user input.

function validateUserInput(data) {
  const errors = [];
  const sanitized = {};

  const name = data?.name ?? "";
  if (!name) {
    errors.push("Name is required.");
  } else if (typeof name !== "string") {
    errors.push("Name must be a string.");
  } else if (name.trim().length < 2) {
    errors.push("Name must be at least 2 characters.");
  } else if (name.trim().length > 100) {
    errors.push("Name must be 100 characters or fewer.");
  } else {
    sanitized.name = name.trim();
  }

  const email = data?.email ?? "";
  const emailPattern = /^[\w.-]+@[\w.-]+\.\w{2,}$/;
  if (!email) {
    errors.push("Email is required.");
  } else if (typeof email !== "string" || !emailPattern.test(email.trim())) {
    errors.push("Email format is invalid.");
  } else {
    sanitized.email = email.trim().toLowerCase();
  }

  return { errors, sanitized };
}

// TODO: Create a function that demonstrates multiple error types.

function demonstrateErrors() {
  try {
    console.log(undeclaredVariable);
  } catch (error) {
    console.log("ReferenceError caught:", error.message);
  }

  try {
    let fn = "Alex";
    fn(); 
  } catch (error) {
    console.log("TypeError caught:", error.message);
  }

  try {
    eval("if (");
  } catch (error) {
    console.log("SyntaxError caught:", error.message);
  }

  try {
    let arr = new Array(-1);
  } catch (error) {
    console.log("RangeError caught:", error.message);
  }

  try {
    let age = -5;
    if (age < 0) {
      throw new Error("Age cannot be negative.");
    }
  } catch (error) {
    console.log("Custom Error caught:", error.message);
  }
}

demonstrateErrors();

// TODO: Create a collection of helper functions for string manipulation.

function capitalizeFirst(str) {
  if (typeof str !== "string" || str.length === 0) return "Invalid input";
  return str.charAt(0).toUpperCase() + str.slice(1);
}

function reverseString(str) {
  if (typeof str !== "string") return "Invalid input";
  return str.split("").reverse().join("");
}

function countCharacter(str, char) {
  if (typeof str !== "string") return "Invalid input";
  return str.split("").filter((c) => c === char).length;
}

function truncate(str, maxLength) {
  if (typeof str !== "string") return "Invalid input";
  return str.length > maxLength ? str.slice(0, maxLength) + "..." : str;
}

function isPalindrome(str) {
  if (typeof str !== "string") return "Invalid input";
  const cleaned = str.toLowerCase().replace(/[^a-z0-9]/g, "");
  return cleaned === cleaned.split("").reverse().join("");
}

console.log(capitalizeFirst("hello"));
console.log(reverseString("javascript"));
console.log(countCharacter("banana", "a"));
console.log(truncate("This is a long text", 10));
console.log(isPalindrome("racecar"));

// TODO: Create helper functions for array operations.

function sumArray(arr) {
  if (!Array.isArray(arr)) return "Invalid input";
  return arr.reduce((total, num) => total + num, 0);
}

function findMax(arr) {
  if (!Array.isArray(arr) || arr.length === 0) return "Invalid input";
  return Math.max(...arr);
}

function findMin(arr) {
  if (!Array.isArray(arr) || arr.length === 0) return "Invalid input";
  return Math.min(...arr);
}

function removeDuplicates(arr) {
  if (!Array.isArray(arr)) return "Invalid input";
  return [...new Set(arr)];
}

function flattenArray(arr) {
  if (!Array.isArray(arr)) return "Invalid input";
  return arr.flat();
}

function chunkArray(arr, size) {
  if (!Array.isArray(arr) || size <= 0) return "Invalid input";
  let result = [];
  for (let i = 0; i < arr.length; i += size) {
    result.push(arr.slice(i, i + size));
  }
  return result;
}

console.log(sumArray([1, 2, 3, 4, 5]));
console.log(findMax([3, 7, 1, 9, 4]));
console.log(findMin([3, 7, 1, 9, 4]));
console.log(removeDuplicates([1, 2, 2, 3, 3, 4]));
console.log(flattenArray([[1, 2], [3, 4], [5]]));
console.log(chunkArray([1, 2, 3, 4, 5, 6], 2));
