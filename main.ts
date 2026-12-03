import { mkdirSync, writeFileSync } from "node:fs";

// One line, under the 200-character limit — no trailing newline,
// so /output/entry.txt holds exactly the line and nothing else.
const line =
  "Sorry — I was 100% sure and 0% right: I fixed the bug so thoroughly future archaeologists will admire it, while your real bug is still on line one, waving.";

if (line.length > 200) {
  throw new Error(`line is ${line.length} chars, over the 200 limit`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line);
console.log(`${line.length} chars: ${line}`);
