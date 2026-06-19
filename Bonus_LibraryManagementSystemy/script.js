// Book Object
const book = {
  bookName: "JavaScript Basics",
  author: "Brendan Eich",
  category: "Programming",
  price: 500,
};

// Members Array
let members = ["Vipul", "Abhi", "Omkar", "Swapnil"];

// Library Details
let totalBooks = 100;
let issuedBooks = 25;
let availableBooks = totalBooks - issuedBooks;

// User Interaction
let studentName = prompt("Enter Student Name");

let joinLibrary = confirm("Do you want to join Library?");

// Output
console.log("========================");
console.log("LIBRARY MANAGEMENT SYSTEM");
console.log("========================");

console.log(`Book Name      : ${book.bookName}`);
console.log(`Author         : ${book.author}`);
console.log(`Category       : ${book.category}`);
console.log(`Price          : ${book.price}`);

console.log(`First Member   : ${members[0]}`);
console.log(`Total Members  : ${members.length}`);

console.log(`Total Books    : ${totalBooks}`);
console.log(`Issued Books   : ${issuedBooks}`);
console.log(`Available Books: ${availableBooks}`);

console.log(`Student Name   : ${studentName}`);

joinLibrary ? alert(`Welcome ${studentName} to Library`) : alert("Thank You");

console.log(`Join Status    : ${joinLibrary}`);

// Created Individually by Vipul Maske
