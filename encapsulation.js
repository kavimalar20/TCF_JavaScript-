// Example of Encapsulation in JavaScript
class BankAccount {
  #balance; // private field (encapsulated)

  constructor(owner, initialBalance) {
    this.owner = owner;
    this.#balance = initialBalance;
  }

  deposit(amount) {
    if (amount > 0) {
      this.#balance += amount;
      console.log(`${this.owner} deposited ${amount}. Balance: ${this.#balance}`);
    }
  }

  withdraw(amount) {
    if (amount > this.#balance) {
      console.log("Insufficient balance!");
    } else {
      this.#balance -= amount;
      console.log(`${this.owner} withdrew ${amount}. Balance: ${this.#balance}`);
    }
  }

  getBalance() {
    return `Current balance: ${this.#balance}`;
  }
}


let acc = new BankAccount("John", 1000);
acc.deposit(500);
acc.withdraw(200);
console.log(acc.getBalance());