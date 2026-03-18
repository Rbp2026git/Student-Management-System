//Student Database
let students = [
    {id: 1, name:"Raushan Bhai Patel", cource: "JavaScript", marks: 85},
    {id: 2, name: "Abhijeet Kumar", cource: "Python", marks: 45},
    {id: 3, name: "Abhishekh Kumar", cource: "JavaScript", marks: 92},
    {id: 4, name: "Adrina Patel", cource: "React", marks: 76},
    {id:5, name: "Archi Kumari", cource: "Python", marks: 38}
];

//Cources List
let cources = ["HTML", "CSS", "JavaScript", "React", "Python"];
console.log(cources);

//Check if a course exists -> include()
let checkCource = cources.includes("React");
console.log("React Cource Available = ", checkCource);

//Find the position of a student name -> indexof()
let studentName = students.map(student => student.name)
console.log(studentName);
let position = studentName.indexOf("Abhishekh Kumar");
console.log("Index of Abhishekh Kumar = ", position);
// let position = students.indexOf(students.name === "Abhijeet Kumar");
// console.log(position);

//Find the first student with marks > 80
let topper = students.find(student => student.marks > 90);
console.log("Top Student = ",topper);

//Find index of student with id = 3
let studentIndex = students.findIndex(student => student.id === 3);
console.log("index of student with id = 3 => ",studentIndex);

//Get all students who passed (marks >= 50)
let passedStudents = students.filter(student => student.marks > 50);
console.log("Passed Students = ", passedStudents);