import { runMenu } from "../src/mod.ts";
import { LoadingBar, simulateProgress } from "../src/loadingBar.ts";

// Simulate downloading a file
async function downloadFile(): Promise<string> {
  const bar = new LoadingBar({
    width: 50,
    format: "Downloading: :bar :percent (:current/:total MB)",
    complete: "=",
    incomplete: " ",
  });

  const totalSize = 100;
  bar.start(totalSize);

  for (let i = 0; i <= totalSize; i++) {
    bar.update(i);
    await new Promise((resolve) => setTimeout(resolve, 30));
  }

  bar.complete();
  return "File downloaded successfully!";
}

// Simulate processing data
async function processData(): Promise<number> {
  console.log("Starting data processing...");

  const bar = new LoadingBar({
    width: 40,
    format: "Processing: [:bar] :percent",
    complete: "█",
    incomplete: "░",
  });

  const totalItems = 50;
  bar.start(totalItems);

  for (let i = 0; i <= totalItems; i++) {
    bar.update(i);
    await new Promise((resolve) => setTimeout(resolve, 50));
  }

  bar.complete();
  return totalItems;
}

// Simulate installing packages
async function installPackages(): Promise<string> {
  const packages = ["express", "lodash", "axios", "typescript", "react"];

  for (let i = 0; i < packages.length; i++) {
    console.log(`\nInstalling ${packages[i]}...`);
    await simulateProgress(800, 100, {
      width: 35,
      format: `:bar :percent`,
      complete: "#",
      incomplete: "-",
    });
  }

  return `Successfully installed ${packages.length} packages!`;
}

// Simulate backup process
async function backupFiles(): Promise<string> {
  const bar = new LoadingBar({
    width: 45,
    format: "Backup: :bar :current/:total files",
    complete: "▓",
    incomplete: "▒",
  });

  const totalFiles = 75;
  bar.start(totalFiles);

  for (let i = 0; i <= totalFiles; i++) {
    bar.increment();
    await new Promise((resolve) => setTimeout(resolve, 40));
  }

  bar.complete();
  return "Backup completed!";
}

// Quick task without progress bar
function quickTask(): string {
  return "Quick task executed instantly!";
}

// Run the interactive menu
console.log("Welcome to the CLI Progress Demo!\n");

await runMenu({
  bindings: [
    {
      key: "a",
      description: "Download file (with progress)",
      handler: downloadFile,
    },
    {
      key: "b",
      description: "Process data (with progress)",
      handler: processData,
    },
    {
      key: "c",
      description: "Install packages (multiple progress bars)",
      handler: installPackages,
    },
    {
      key: "d",
      description: "Backup files (with progress)",
      handler: backupFiles,
    },
    {
      key: "e",
      description: "Quick task (no progress)",
      handler: quickTask,
    },
  ],
  quitKey: "q",
});

console.log("Goodbye!");
