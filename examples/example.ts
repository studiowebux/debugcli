import { runMenu } from "../src/mod.ts";

// Example sync function
function greet(): string {
  return "Hello, World!";
}

// Example async function
async function fetchData(): Promise<string> {
  await new Promise((resolve) => setTimeout(resolve, 1000));
  return "Data fetched successfully!";
}

// Example function with no return value
function doSomething(): void {
  console.log("Doing something...");
}

// Example async function with side effects
async function processTask(): Promise<number> {
  console.log("Processing...");
  await new Promise((resolve) => setTimeout(resolve, 500));
  return Math.floor(Math.random() * 100);
}

// Run the menu
await runMenu({
  bindings: [
    {
      key: "a",
      description: "Greet the user",
      handler: greet,
    },
    {
      key: "b",
      description: "Fetch data (async)",
      handler: fetchData,
    },
    {
      key: "c",
      description: "Do something (no return)",
      handler: doSomething,
    },
    {
      key: "d",
      description: "Process random task",
      handler: processTask,
    },
  ],
  quitKey: "q", // Optional, defaults to 'q'
});
