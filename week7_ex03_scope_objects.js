// TODO: Create a global variable called globalCount.

let globalCount = 26;

function printGlobalCount() {
  console.log(globalCount);
}

printGlobalCount();

// TODO: Create a function that demonstrates local scope.

function introduction() {
  let message = "Hello, my name is Lukhona";
  console.log(message);
}

introduction();

// TODO: Create a function that tries to modify both variables.

function modifyBoth() {
  let message = "Hello, my name is Lukhona";
  message = message + " and I am 19.";
  globalCount = 65;

  console.log(message);
  console.log(globalCount);
}

modifyBoth();
// TODO: Create a Student constructor function.

function Student(first, last, section, grade) {
  this.firstName = first;
  this.lastName = last;
  this.section = section;
  this.grade = grade;
}

let student1 = new Student('John', 'Doe', '12A', 'A');
let student2 = new Student('Jane', 'Butterworth', '10D', 'C');

console.log(student1);
console.log(student2);

// TODO: Create several student instances.
let student3 = new Student('Mia', 'Smith', '11B', 'B');
let student4 = new Student('Alex', 'Kim', '9C', 'A-');

console.log(student3);
console.log(student4);

// TODO: Create an object literal with nested properties.
let person = {
  name: 'Matthew',
  surname: 'Brown',
  hairType: 'curly',
  address: {
    street: '123 Elm St',
    city: 'Springfield',
    country: 'South Africa'
  }
};

console.log(person);
