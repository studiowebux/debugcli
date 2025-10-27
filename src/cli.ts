let sigint = false;
Deno.addSignalListener("SIGINT", () => {
  sigint = true;
});

// Input reading
async function readInput(): Promise<string> {
  while (true) {
    const val = prompt(">");
    const printHandlerPromise = new Promise((resolve, _reject) => {
      setTimeout(() => {
        if (sigint) {
          console.log("Type 'quit' instead");
          sigint = false;
        }
        resolve(null);
      }, 0);
    });
    await printHandlerPromise;
    return val?.trim() || "";
  }
}

// Key binding system
export interface KeyBinding {
  key: string;
  description: string;
  handler: (() => any) | (() => Promise<any>);
}

export interface MenuOptions {
  quitKey?: string;
  bindings: KeyBinding[];
}

/**
 * Runs an interactive menu with key bindings.
 * @param options - Menu configuration with key bindings
 */
export async function runMenu(options: MenuOptions): Promise<void> {
  const quitKey = options.quitKey || "q";
  const keyMap = new Map<string, KeyBinding>();

  // Build key map
  for (const binding of options.bindings) {
    keyMap.set(binding.key, binding);
  }

  // Main loop
  while (true) {
    // Display menu
    console.log("\n--- Menu ---");
    for (const binding of options.bindings) {
      console.log(`  [${binding.key}] ${binding.description}`);
    }
    console.log(`  [${quitKey}] Quit`);
    console.log("");

    // Get user input
    const input = await readInput();

    // Check for quit
    if (input === quitKey) {
      console.log("Exiting...");
      break;
    }

    // Find and execute handler
    const binding = keyMap.get(input);
    if (binding) {
      try {
        const result = await binding.handler();
        if (result !== undefined && result !== null) {
          console.log("\nResult:", result);
        }
      } catch (error) {
        console.error("Error executing handler:", error);
      }
    } else {
      console.log(`Unknown command: ${input}`);
    }
  }
}
