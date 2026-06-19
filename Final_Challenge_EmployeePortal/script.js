// Employee Object
const employee = {
  name: "Vipul",
  id: "EMP101",
  department: "Development",
  experience: 3,
};

// Skills Array
let skills = ["HTML", "CSS", "JavaScript", "React", "Git", "Node.js"];

//Salary Calculation
let salary = 50000;
let bonus = 5000;
let finalSalary = salary + bonus;

//Attendance Check
let attendance = 92;

//Login Verification
let username = "admin";
let password = "1234";

//User Interface
let employeeName = prompt("Enter Employee Name");
confirm("Do yoy want to join our company")
  ? alert("Welcome " + employeeName)
  : alert("Thank You");

//Output
console.log("============================");
console.log("EMPLOYEE PORTAL");
console.log("============================");
console.log(`Employee Name : ${employee.name}`);
console.log(`Employee ID   : ${employee.id}`);
console.log(`Department    : ${employee.department}`);
console.log(`Experience    : ${employee.experience}`);
console.log(`Salary        : ₹${salary}`);
console.log(`Bonus         : ₹${bonus}`);
console.log(`Final Salary  : ₹${finalSalary}`);
console.log(`Skills        : ${skills}`);
console.log(`Attendance    : ${attendance}`);
attendance >= 75
  ? console.log("Exam Status   : Eligible")
  : console.log("Exam Status   : Not Eligible");
username == "admin" && password == "1234"
  ? console.log("Login Status  : Success")
  : console.log("Login Status  : Failed");
console.log("Company       : Stackly IT");
