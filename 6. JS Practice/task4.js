const readline = require("readline");

let rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

rl.question("Enter monthly electricity units: ", (input) => {
  let units = Number(input);

  if (units >= 0 && units <= 100) {
    bill = units * 5;
  } else if (units > 100 && units <= 200) {
    bill = 100 * 5 + (units - 100) * 7;
  } else if (units > 200 && units <= 300) {
    bill = 100 * 5 + 100 * 7 + (units - 200) * 10;
  } else if (units > 300) {
    bill = 100 * 5 + 100 * 7 + 100 * 10 + (units - 300) * 12;
  } else {
    console.log("Invalid Input");
  }

  let vat = bill * 0.05;
  let totalBill = bill + vat;

  console.log("Bill Before VAT: " + bill.toFixed(2) + " BDT");
  console.log("VAT (5%): " + vat.toFixed(2) + " BDT");
  console.log("Final Bill: " + totalBill.toFixed(2) + " BDT");

  rl.close();
});
