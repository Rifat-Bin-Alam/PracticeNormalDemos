const readline = require("readline");

let rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

rl.question("Enter first side: ", (firstInput) => {
  rl.question("Enter second side: ", (secondInput) => {
    rl.question("Enter third side: ", (thirdInput) => {
      let a = Number(firstInput);
      let b = Number(secondInput);
      let c = Number(thirdInput);

      if (a > 0 && b > 0 && c > 0 && a + b > c && a + c > b && b + c > a) {
        if (a === b && b === c) {
          console.log("Equilateral Triangle");
        } else if (a === b || a === c || b === c) {
          console.log("Isosceles Triangle");
        } else {
          console.log("Scalene Triangle");
        }
      } else {
        console.log("Invalid Triangle");
      }

      rl.close();
    });
  });
});
