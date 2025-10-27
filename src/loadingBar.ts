export interface LoadingBarOptions {
  width?: number;
  format?: string;
  complete?: string;
  incomplete?: string;
  clear?: boolean;
}

export class LoadingBar {
  private width: number;
  private format: string;
  private completeChar: string;
  private incompleteChar: string;
  private clear: boolean;
  private current: number = 0;
  private total: number = 100;

  constructor(options: LoadingBarOptions = {}) {
    this.width = options.width || 40;
    this.format = options.format || ":bar :percent :current/:total";
    this.completeChar = options.complete || "=";
    this.incompleteChar = options.incomplete || "-";
    this.clear = options.clear ?? false;
  }

  /**
   * Start the loading bar
   * @param total - Total number of steps
   */
  start(total: number): void {
    this.total = total;
    this.current = 0;
    this.render();
  }

  /**
   * Update the loading bar progress
   * @param current - Current progress value
   */
  update(current: number): void {
    this.current = current;
    this.render();
  }

  /**
   * Increment the loading bar by a certain amount
   * @param amount - Amount to increment (default: 1)
   */
  increment(amount: number = 1): void {
    this.current += amount;
    if (this.current > this.total) {
      this.current = this.total;
    }
    this.render();
  }

  /**
   * Complete the loading bar
   */
  complete(): void {
    this.current = this.total;
    this.render();
    if (this.clear) {
      this.clearLine();
    } else {
      console.log("");
    }
  }

  private render(): void {
    const percent = Math.floor((this.current / this.total) * 100);
    const completeWidth = Math.floor((this.current / this.total) * this.width);
    const incompleteWidth = this.width - completeWidth;

    const bar =
      this.completeChar.repeat(completeWidth) +
      this.incompleteChar.repeat(incompleteWidth);

    const output = this.format
      .replace(":bar", bar)
      .replace(":percent", `${percent}%`)
      .replace(":current", this.current.toString())
      .replace(":total", this.total.toString());

    this.clearLine();
    Deno.stdout.writeSync(new TextEncoder().encode(output));
  }

  private clearLine(): void {
    Deno.stdout.writeSync(new TextEncoder().encode("\r"));
  }
}

/**
 * Simple progress bar for quick use
 * @param current - Current progress
 * @param total - Total progress
 * @param width - Width of the bar (default: 40)
 */
export function showProgress(
  current: number,
  total: number,
  width: number = 40
): void {
  const bar = new LoadingBar({ width });
  bar.start(total);
  bar.update(current);
}

/**
 * Async function to simulate progress over time
 * @param duration - Duration in milliseconds
 * @param steps - Number of steps (default: 100)
 * @param options - Loading bar options
 */
export async function simulateProgress(
  duration: number,
  steps: number = 100,
  options: LoadingBarOptions = {}
): Promise<void> {
  const bar = new LoadingBar(options);
  bar.start(steps);

  const delay = duration / steps;

  for (let i = 0; i <= steps; i++) {
    bar.update(i);
    await new Promise((resolve) => setTimeout(resolve, delay));
  }

  bar.complete();
}
