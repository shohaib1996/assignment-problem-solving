// 1. Task: Array Filtering and Mapping

const people = [
  { name: "John", age: 25, gender: "male" },
  { name: "Sara", age: 22, gender: "female" },
  { name: "Mike", age: 30, gender: "male" },
  { name: "Anna", age: 28, gender: "female" }
];

function getMaleNames(peopleArray) {
  return peopleArray
    .filter(person => person.gender !== "female")
    .map(person => person.name);
}

console.log(getMaleNames(people)); 
// 2. Task: Object Manipulation

const books = [
  { title: "The Hobbit", author: "J.R.R. Tolkien", year: 1937 },
  { title: "1984", author: "George Orwell", year: 1949 },
  { title: "Clean Code", author: "Robert C. Martin", year: 2008 }
];

function getBookTitles(bookArray) {
  return bookArray.map(book => book.title);
}

console.log(getBookTitles(books)); 
// 3. Task: Function Composition

const carsArray = [
  { make: "Toyota", model: "Corolla", year: 2019 },
  { make: "Honda", model: "Civic", year: 2015 },
  { make: "Ford", model: "Focus", year: 2021 }
];

function sortCarsByYear(carsArray) {
  return carsArray.sort((a, b) => a.year - b.year);
}

console.log(sortCarsByYear(carsArray));

// 3. Task: Function Composition

const square = num => num * num;
const double = num => num * 2;
const addFive = num => num + 5;

const composedFunction = num => addFive(double(square(num)));

console.log(composedFunction(3)); 
// 4. Task: Sorting Objects

const cars = [
  { make: "Toyota", model: "Corolla", year: 2019 },
  { make: "Honda", model: "Civic", year: 2015 },
  { make: "Ford", model: "Focus", year: 2021 }
];

function sortCarsByYear(carsArray) {
  return carsArray.sort((a, b) => a.year - b.year);
}

console.log(sortCarsByYear(cars));
// 8. Task: Unique Values

const numbers = [1, 2, 3, 2, 4, 3, 5, 1];

function getUniqueValues(arr) {
  return [...new Set(arr)];
}

console.log(getUniqueValues(numbers)); 
