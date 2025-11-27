const readline = require("readline");

// Create interface for user input
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

rl.question("Enter number of seconds for countdown: ", (input) => {
  let time = parseInt(input);

  if (isNaN(time) || time <= 0) {
    console.log("Please enter a valid positive number.");
    rl.close();
    return;
  }

  console.log("Press 's' anytime to stop the countdown.");

  // Start countdown using setInterval
  const intervalId = setInterval(() => {
    console.log(`Time left: ${time} seconds`);
    time--;

    if (time < 0) {
      clearInterval(intervalId);
      console.log("Countdown Complete!");
      process.exit();
    }
  }, 1000);

  // Detect key press with delay using setTimeout
  setTimeout(() => {
    process.stdin.setRawMode(true);
    process.stdin.resume();
    process.stdin.on("data", (key) => {
      if (key.toString().toLowerCase() === "s") {
        clearInterval(intervalId);
        console.log("\nCountdown Stopped by User.");
        process.exit();
      }
    });
  }, 500); // delayed input check
});
