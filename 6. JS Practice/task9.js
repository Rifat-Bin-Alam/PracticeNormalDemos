const readline = require("readline");

let rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

rl.question("Enter vehicle type (bike/car/bus): ", (vehicleInput) => {
  rl.question("Enter parking duration in hours: ", (durationInput) => {
    rl.question("Are you a premium member? (yes/no): ", (memberInput) => {
      let vehicle = vehicleInput.trim().toLowerCase();
      let duration = Number(durationInput);
      let member = memberInput.trim().toLowerCase();

      if (
        (vehicle === "bike" || vehicle === "car" || vehicle === "bus") &&
        duration >= 1 &&
        (member === "yes" || member === "no")
      ) {
        let hourlyRate = 0;

        if (vehicle === "bike") {
          hourlyRate = 20;
        } else if (vehicle === "car") {
          hourlyRate = 50;
        } else if (vehicle === "bus") {
          hourlyRate = 100;
        }

        let totalHours = Math.ceil(duration);
        let parkingFee = 0;

        if (totalHours <= 2) {
          parkingFee = totalHours * hourlyRate;
        } else if (totalHours <= 24) {
          parkingFee = 2 * hourlyRate + (totalHours - 2) * hourlyRate * 1.5;
        } else {
          parkingFee = 2 * hourlyRate + 22 * hourlyRate * 1.5;
          let extraDays = Math.ceil((totalHours - 24) / 24);
          parkingFee = parkingFee + extraDays * 500;
        }

        if (member === "yes") {
          parkingFee = parkingFee * 0.9;
        }

        console.log("Total Parking Fee: " + parkingFee.toFixed(2) + " BDT");
      } else {
        console.log("Invalid Input");
      }

      rl.close();
    });
  });
});
