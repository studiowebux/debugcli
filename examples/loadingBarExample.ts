import {
  LoadingBar,
  showProgress,
  simulateProgress,
} from "../src/loadingBar.ts";

console.log("=== Loading Bar Examples ===\n");

// Example 1: Basic usage with manual updates
console.log("1. Manual progress updates:");
const bar1 = new LoadingBar({ width: 30 });
bar1.start(100);
for (let i = 0; i <= 100; i += 10) {
  bar1.update(i);
  await new Promise((resolve) => setTimeout(resolve, 100));
}
bar1.complete();

await new Promise((resolve) => setTimeout(resolve, 500));

// Example 2: Using increment
console.log("\n2. Using increment method:");
const bar2 = new LoadingBar({ width: 40, complete: "█", incomplete: "░" });
bar2.start(50);
for (let i = 0; i < 50; i++) {
  bar2.increment();
  await new Promise((resolve) => setTimeout(resolve, 50));
}
bar2.complete();

await new Promise((resolve) => setTimeout(resolve, 500));

// Example 3: Custom format and characters
console.log("\n3. Custom format:");
const bar3 = new LoadingBar({
  width: 25,
  format: "Progress [:bar] :percent (:current/:total)",
  complete: "#",
  incomplete: ".",
});
bar3.start(75);
for (let i = 0; i <= 75; i += 5) {
  bar3.update(i);
  await new Promise((resolve) => setTimeout(resolve, 80));
}
bar3.complete();

await new Promise((resolve) => setTimeout(resolve, 500));

// Example 4: Simulating a file download
console.log("\n4. Simulating file download:");
const downloadBar = new LoadingBar({
  width: 50,
  format: "Downloading: :bar :percent",
  complete: "=",
  incomplete: " ",
});
downloadBar.start(100);
for (let i = 0; i <= 100; i++) {
  downloadBar.update(i);
  await new Promise((resolve) => setTimeout(resolve, 30));
}
downloadBar.complete();

await new Promise((resolve) => setTimeout(resolve, 500));

// Example 5: Quick progress helper
console.log("\n5. Quick progress helper:");
console.log("Current progress:");
showProgress(75, 100, 35);
console.log("\n");

await new Promise((resolve) => setTimeout(resolve, 500));

// Example 6: Simulate progress over time
console.log("\n6. Simulated progress (3 seconds):");
await simulateProgress(3000, 100, {
  width: 40,
  complete: "▓",
  incomplete: "▒",
  format: ":bar :percent",
});

console.log("\nAll examples completed!");
