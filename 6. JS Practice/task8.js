const readline = require("readline");

let rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

rl.question("Enter basic salary: ", (salaryInput) => {
  rl.question("Enter years of experience: ", (experienceInput) => {
    rl.question("Enter performance rating (1-5): ", (ratingInput) => {
      let salary = Number(salaryInput);
      let experience = Number(experienceInput);
      let rating = Number(ratingInput);

      if (
        salary > 0 &&
        experience >= 0 &&
        (rating === 1 ||
          rating === 2 ||
          rating === 3 ||
          rating === 4 ||
          rating === 5)
      ) {
        let bonusRate = 0;

        if (experience >= 10) {
          bonusRate = 20;
        } else if (experience >= 5) {
          bonusRate = 15;
        } else if (experience >= 2) {
          bonusRate = 10;
        }

        if (rating === 5) {
          bonusRate = bonusRate + 10;
        } else if (rating === 4) {
          bonusRate = bonusRate + 5;
        }

        if (bonusRate > 30) {
          bonusRate = 30;
        }

        let bonus = (salary * bonusRate) / 100;
        let finalSalary = salary + bonus;

        console.log("Basic Salary: " + salary.toFixed(2) + " BDT");
        console.log("Total Bonus: " + bonus.toFixed(2) + " BDT");
        console.log("Final Salary: " + finalSalary.toFixed(2) + " BDT");
      } else {
        console.log("Invalid Input");
      }

      rl.close();
    });
  });
});
