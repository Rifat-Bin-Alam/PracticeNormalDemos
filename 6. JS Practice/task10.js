const readline = require("readline");

let rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

rl.question("Enter monthly salary: ", (salaryInput) => {
  rl.question("Enter age: ", (ageInput) => {
    rl.question("Enter credit score: ", (scoreInput) => {
      rl.question("Do you have an existing loan? (yes/no): ", (loanInput) => {
        let salary = Number(salaryInput);
        let age = Number(ageInput);
        let creditScore = Number(scoreInput);
        let existingLoan = loanInput.trim().toLowerCase();

        if (
          salary > 0 &&
          age > 0 &&
          creditScore >= 0 &&
          (existingLoan === "yes" || existingLoan === "no")
        ) {
          let eligible = true;

          if (age < 21 || age > 60) {
            console.log("Rejected: Age must be between 21 and 60.");
            eligible = false;
          }

          if (salary < 30000) {
            console.log(
              "Rejected: Monthly salary must be at least 30,000 BDT.",
            );
            eligible = false;
          }

          if (creditScore < 650) {
            console.log("Rejected: Credit score must be at least 650.");
            eligible = false;
          }

          if (existingLoan === "yes") {
            console.log(
              "Rejected: Applicants with an existing loan are not eligible.",
            );
            eligible = false;
          }

          if (eligible === true) {
            if (salary >= 50000 && creditScore >= 750) {
              console.log("Eligible for Premium Loan");
            } else {
              console.log("Eligible for Regular Loan");
            }
          } else {
            console.log("Loan Status: Not Eligible");
          }
        } else {
          console.log("Invalid Input");
        }

        rl.close();
      });
    });
  });
});
