const readline = require("readline");

let rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

let savedUsername = "admin";
let savedPassword = "Admin@123";
let accountActive = true;

rl.question("Enter username: ", (username) => {
  rl.question("Enter password: ", (password) => {
    if (username !== savedUsername) {
      console.log("Incorrect Username");
    } else if (password !== savedPassword) {
      console.log("Incorrect Password");
    } else if (accountActive !== true) {
      console.log("Account is Inactive");
    } else {
      console.log("Login Successful");
    }

    rl.close();
  });
});
