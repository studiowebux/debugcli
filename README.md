# Debug CLI

A reusable TypeScript/Deno module for creating interactive CLI applications with customizable key bindings and progress bars.

## Features

### Key Binding Menu
- Map any key to sync or async functions
- Automatically prints function results on screen
- Displays menu options and waits for user input
- Configurable quit key (default: 'q')
- Handles errors gracefully
- Supports SIGINT (Ctrl+C) with friendly message

### Loading Bar
- Customizable progress bars for CLI applications
- Support for manual updates or incremental progress
- Custom characters, width, and format
- Helper functions for quick progress display
- Async progress simulation

## Installation

This is a standalone Deno module. Simply import it in your project.

## Usage

### Key Binding Menu

```typescript
import { runMenu } from "jsr:@studiowebux/debugcli";

await runMenu({
  bindings: [
    {
      key: "a",
      description: "Say hello",
      handler: () => "Hello!",
    },
    {
      key: "b",
      description: "Async task",
      handler: async () => {
        await someAsyncOperation();
        return "Task completed!";
      },
    },
    {
      key: "c",
      description: "Do something (no return)",
      handler: () => {
        console.log("Doing something...");
      },
    },
  ],
  quitKey: "q", // Optional, defaults to 'q'
});
```

### Loading Bar

```typescript
import { LoadingBar, simulateProgress } from "jsr:@studiowebux/debugcli";

// Basic usage
const bar = new LoadingBar({ width: 40 });
bar.start(100);
for (let i = 0; i <= 100; i++) {
  bar.update(i);
  await new Promise((resolve) => setTimeout(resolve, 50));
}
bar.complete();

// Or use increment
const bar2 = new LoadingBar({ complete: "█", incomplete: "░" });
bar2.start(50);
for (let i = 0; i < 50; i++) {
  bar2.increment();
  await new Promise((resolve) => setTimeout(resolve, 100));
}
bar2.complete();

// Simulate progress
await simulateProgress(3000, 100, {
  width: 40,
  complete: "=",
  incomplete: "-",
});
```

### Combined Usage

```typescript
import { runMenu, LoadingBar } from "jsr:@studiowebux/debugcli";

async function downloadFile(): Promise<string> {
  const bar = new LoadingBar({
    width: 50,
    format: "Downloading: :bar :percent",
  });

  bar.start(100);
  for (let i = 0; i <= 100; i++) {
    bar.update(i);
    await new Promise((resolve) => setTimeout(resolve, 30));
  }
  bar.complete();

  return "Download complete!";
}

await runMenu({
  bindings: [
    {
      key: "d",
      description: "Download file",
      handler: downloadFile,
    },
  ],
});
```

## API

### Menu API

#### `runMenu(options: MenuOptions): Promise<void>`

Runs an interactive menu with key bindings.

**MenuOptions**
- `bindings: KeyBinding[]` - Array of key bindings
- `quitKey?: string` - Key to quit the menu (default: 'q')

**KeyBinding**
- `key: string` - The key to press
- `description: string` - Description shown in the menu
- `handler: (() => any) | (() => Promise<any>)` - Sync or async function to execute

### Loading Bar API

#### `LoadingBar` Class

**Constructor Options**
- `width?: number` - Width of the progress bar (default: 40)
- `format?: string` - Format string (default: ":bar :percent :current/:total")
- `complete?: string` - Character for completed portion (default: "=")
- `incomplete?: string` - Character for incomplete portion (default: "-")
- `clear?: boolean` - Clear the line after completion (default: false)

**Methods**
- `start(total: number): void` - Initialize the progress bar
- `update(current: number): void` - Update to specific progress value
- `increment(amount?: number): void` - Increment by amount (default: 1)
- `complete(): void` - Mark as complete and finish

**Format Tokens**
- `:bar` - The progress bar
- `:percent` - Percentage complete
- `:current` - Current value
- `:total` - Total value

#### Helper Functions

**`showProgress(current: number, total: number, width?: number): void`**
- Quick progress display

**`simulateProgress(duration: number, steps?: number, options?: LoadingBarOptions): Promise<void>`**
- Simulate progress over time

## Examples

### Run the Examples

```bash
# Basic menu example
deno run example.ts

# Loading bar examples
deno run loadingBarExample.ts

# Combined menu + progress bars
deno run combinedExample.ts
```

## How It Works

### Key Binding Menu
1. Displays a menu with all available key bindings
2. Waits for user input
3. Executes the corresponding handler when a key is pressed
4. Prints the result if the handler returns a value
5. Repeats until the quit key is pressed

### Loading Bar
1. Initialize with `start(total)`
2. Update progress with `update(current)` or `increment()`
3. Complete with `complete()`
4. Automatically renders progress to the terminal

## Requirements

- Deno runtime

## License

MIT
