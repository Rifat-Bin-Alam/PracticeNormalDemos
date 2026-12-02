const readline = require("readline");

let rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

let balance = 50000;

rl.question("Enter withdrawal amount: ", (input) => {
  let amount = Number(input);

  if (
    amount >= 500 &&
    amount <= 20000 &&
    amount % 500 === 0 &&
    amount <= balance &&
    balance - amount >= 1000
  ) {
    balance = balance - amount;
    console.log("Withdrawal Successful");
    console.log("Remaining Balance: " + balance + " BDT");
  } else if (amount < 500 || amount > 20000) {
    console.log("Invalid Withdrawal Amount");
  } else if (amount % 500 !== 0) {
    console.log("Withdrawal amount must be a multiple of 500.");
  } else if (amount > balance) {
    console.log("Insufficient Balance");
  } else if (balance - amount < 1000) {
    console.log("Remaining balance cannot be less than 1,000 BDT.");
  } else {
    console.log("Invalid Input");
  }

  rl.close();
});
