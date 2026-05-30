//TODO: Create a multiline string using template literals 

const person = {
  name: "Alex",
  age: 25,
  city: "Cape Town",
  occupation: "Software Developer"
};

const multilineString = `
  Name:       ${person.name}
  Age:        ${person.age}
  City:       ${person.city}
  Occupation: ${person.occupation}
`;

console.log(multilineString);

const a = 10;
const b = 20;
const mathString = `
  Value A:    ${a}
  Value B:    ${b}
  Sum:        ${a + b}
  Product:    ${a * b}
  Is A > B?   ${a > b ? "Yes" : "No"}
`;

console.log(mathString);


//TODO: Create a function that uses template literals for HTML generation.

function generateProfileCard(name, role, email, avatarUrl) {
  return `
    <div class="profile-card">
      <img src="${avatarUrl}" alt="${name}'s avatar" class="avatar" />
      <div class="profile-info">
        <h2 class="profile-name">${name}</h2>
        <p class="profile-role">${role}</p>
        <a class="profile-email" href="mailto:${email}">${email}</a>
      </div>
    </div>
  `;
}

function generateProductList(products) {
  const productItems = products
    .map(product => `
        <li class="product-item">
          <span class="product-name">${product.name}</span>
          <span class="product-price">$${product.price.toFixed(2)}</span>
          <span class="product-stock">${product.inStock ? "In Stock" : "Out of Stock"}</span>
        </li>
    `)
    .join("");

  return `
    <ul class="product-list">
      ${productItems}
    </ul>
  `;
}

const profileHTML = generateProfileCard(
  "Alex Morgan",
  "Frontend Developer",
  "alex@example.com",
  "https://example.com/avatar.jpg"
);
console.log(profileHTML);

const products = [
  { name: "Laptop",  price: 999.99, inStock: true  },
  { name: "Mouse",   price: 29.99,  inStock: true  },
  { name: "Monitor", price: 349.99, inStock: false },
];
console.log(generateProductList(products));


//// TODO: Convert regular functions to arrow functions.

function addRegular(a, b) {
  return a + b;
}

function greetRegular(name) {
  return "Hello, " + name + "!";
}

function squareRegular(n) {
  return n * n;
}

function isEvenRegular(n) {
  return n % 2 === 0;
}

const add = (a, b) => a + b;

const greet = name => `Hello, ${name}!`;

const square = n => n * n;

const isEven = n => n % 2 === 0;

const describeNumber = n => {
  const type = isEven(n) ? "even" : "odd";
  const squared = square(n);
  return `${n} is ${type} and its square is ${squared}`;
};


console.log(add(5, 3));              
console.log(greet("Alex"));       
console.log(square(4));             
console.log(isEven(7));            
console.log(describeNumber(6));     


//TODO: Use arrow functions with array methods.

const students = [
  { name: "Alice",   grade: 88, subject: "Math"    },
  { name: "Bob",     grade: 52, subject: "Science" },
  { name: "Carol",   grade: 95, subject: "Math"    },
  { name: "David",   grade: 61, subject: "History" },
  { name: "Eva",     grade: 40, subject: "Science" },
  { name: "Frank",   grade: 73, subject: "Math"    },
];


const passingStudents = students.filter(student => student.grade >= 60);
console.log("Passing:", passingStudents.map(s => s.name)); 

const names = students.map(student => student.name);
console.log("Names:", names);

const topStudent = students.find(student => student.grade > 90);
console.log("Top student:", topStudent.name); 


const averageGrade = students.reduce((total, student, index, arr) => {
  total += student.grade;
  return index === arr.length - 1 ? total / arr.length : total;
}, 0);
console.log("Average grade:", averageGrade.toFixed(2)); 


const sortedByGrade = [...students].sort((a, b) => b.grade - a.grade);
console.log("Sorted by grade:", sortedByGrade.map(s => `${s.name}(${s.grade})`));

const mathHonours = students
  .filter(s => s.subject === "Math" && s.grade >= 60)
  .sort((a, b) => a.name.localeCompare(b.name))
  .map(s => `${s.name} — ${s.grade}%`);
console.log("Math honours:", mathHonours);

