let count = 0;

// Start loading message every 1 second
const intervalId = setInterval(() => {
  console.log("Loading...");
  count++;
}, 1000);

// Stop after 5 seconds and show success message
setTimeout(() => {
  clearInterval(intervalId);
  console.log("Loaded successfully!");
}, 5000);
