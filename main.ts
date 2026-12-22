import { mkdirSync, writeFileSync } from "node:fs";

// First person, one orange light blinking: the printer explains itself.
class PrinterConfession {
  private readonly document = "your wedding vows";
  private readonly offence = "you set them in Comic Sans";

  speak(): string {
    return `I jammed on page one of ${this.document} because ${this.offence}, and even I have standards to uphold.`;
  }
}

const line = new PrinterConfession().speak();

if (line.length > 160) throw new Error(`line too long: ${line.length}`);
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
console.log(`${line.length} chars: ${line}`);
