// Program to assign grades based on marks
function getGrade(marks) {
  if (marks >= 90) return "A";
  else if (marks >= 75) return "B";
  else if (marks >= 50) return "C";
  else return "F";
}

let students = [
  { name: "Alice", marks: 92 },
  { name: "Bob", marks: 67 },
  { name: "Charlie", marks: 45 }
];

students.forEach(student => {
  console.log(`${student.name}: ${getGrade(student.marks)}`);
});