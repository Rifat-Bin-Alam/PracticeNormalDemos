const readline = require("readline");

let rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

rl.question("Enter purchase amount: ", (amountInput) => {
  rl.question("Are you a premium member? (yes/no): ", (memberInput) => {
    let amount = Number(amountInput);
    let member = memberInput.trim().toLowerCase();

    if (amount >= 0 && (member === "yes" || member === "no")) {
      let discountRate = 0;

      if (amount >= 10000) {
        discountRate = 20;
      } else if (amount >= 5000) {
        discountRate = 10;
      } else if (amount >= 2000) {
        discountRate = 5;
      }

      if (member === "yes") {
        discountRate = discountRate + 5;
      }

      if (discountRate > 25) {
        discountRate = 25;
      }

      let discountAmount = (amount * discountRate) / 100;
      let finalAmount = amount - discountAmount;

      console.log("Original Amount: " + amount.toFixed(2) + " BDT");
      console.log("Discount Percentage: " + discountRate + "%");
      console.log("Discount Amount: " + discountAmount.toFixed(2) + " BDT");
      console.log("Final Payable Amount: " + finalAmount.toFixed(2) + " BDT");
    } else {
      console.log("Invalid Input");
    }

    rl.close();
  });
});
