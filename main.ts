import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const modulePath = fileURLToPath(import.meta.url);
const moduleDir = dirname(modulePath);

const line =
  "Grandma, I'm a data analyst: I read the shop's receipts until they confess which cakes sell out before noon.";

function validate(text: string): void {
  if (text.length === 0) {
    throw new Error("Entry line must not be empty.");
  }
  if (text.length > 200) {
    throw new Error("Entry line must be at most 200 characters.");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("Entry line must be a single line.");
  }
  const wordCount = text.trim().split(/\s+/).filter(Boolean).length;
  if (wordCount > 25) {
    throw new Error("Entry line must be at most 25 words.");
  }
}

validate(line);

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line, "utf-8");

void moduleDir;
