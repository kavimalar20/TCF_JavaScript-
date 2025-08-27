let student = {
  name: "Alice",
  age: 21,
  course: "Computer Science",
  
  introduce: function() {
    console.log(`Hi, I'm ${this.name}, studying ${this.course}`);
  }
};
console.log(student.name); 
student.introduce();       