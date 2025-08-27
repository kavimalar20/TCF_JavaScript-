class Person {
  constructor(name, age) {
    this.name = name;
    this.age = age;
  }

  introduce() {
    console.log(`Hi, I'm ${this.name} and I'm ${this.age} years old.`);
  }
}

// Example usage
let person1 = new Person("Alice", 25);
let person2 = new Person("Bob", 30);

person1.introduce(); 
person2.introduce(); 