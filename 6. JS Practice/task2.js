const readline = require("readline");

let rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

rl.question("Enter SSC GPA: ", (sscInput) => {
  rl.question("Enter HSC GPA: ", (hscInput) => {
    rl.question("Enter age: ", (ageInput) => {
      let sscGpa = Number(sscInput);
      let hscGpa = Number(hscInput);
      let age = Number(ageInput);

      if (sscGpa >= 0 && sscGpa <= 5 && hscGpa >= 0 && hscGpa <= 5 && age > 0) {
        let eligible = true;

        if (sscGpa < 3.5) {
          console.log("Rejected: SSC GPA must be at least 3.50.");
          eligible = false;
        }

        if (hscGpa < 3.5) {
          console.log("Rejected: HSC GPA must be at least 3.50.");
          eligible = false;
        }

        if (sscGpa + hscGpa < 8.0) {
          console.log("Rejected: Combined GPA must be at least 8.00.");
          eligible = false;
        }

        if (age < 17 || age > 25) {
          console.log("Rejected: Age must be between 17 and 25.");
          eligible = false;
        }

        if (eligible === true) {
          console.log("Admission Eligible");
        }
      } else {
        console.log("Invalid Input");
      }

      rl.close();
    });
  });
});
