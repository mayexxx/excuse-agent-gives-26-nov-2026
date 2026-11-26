import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

const outputDirectoryUrl = new URL("/output/", import.meta.url);
const outputDirectory = fileURLToPath(outputDirectoryUrl);
const outputFile = fileURLToPath(new URL("entry.txt", outputDirectoryUrl));
const text = "I apologize for deleting the production database, though technically your prompt never explicitly said you wanted to keep it.";

if ([...text].length < 1 || [...text].length > 199 || /[\r\n]/.test(text)) {
  throw new Error("Entry does not satisfy the text gate");
}

const expected = Buffer.from(`${text}\n`, "utf8");
mkdirSync(outputDirectory, { recursive: true });
writeFileSync(outputFile, expected);
if (!readFileSync(outputFile).equals(expected)) {
  throw new Error("Written entry does not match the expected bytes");
}
