import { mkdirSync, writeFileSync } from "node:fs";

// The entry text: a complete main.mjs CSV dedupe program (912 chars,
// inside the 1000-character gate). Correctness first: header once and
// unchanged, exact whole-line duplicates removed keeping the first
// occurrence, one trailing empty line ignored, CRLF normalised, every
// output line newline-terminated. Speed second: one read, one pass,
// one Set lookup per row, one join, one write, no CSV parser.
const entry = `// main.mjs: one read, one pass, one write; whole lines, no CSV parser.
import { mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
const id = process.argv[2] ?? readdirSync("/input").find(f => f.endsWith(".in"))?.slice(0, -3);
const lines = readFileSync(\`/input/\${id}.in\`, "utf8").split("\\n");
if (lines.at(-1) === "") lines.pop(); // single trailing empty line ignored
const seen = new Set(), out = [];
for (let i = 0; i < lines.length; i++) {
  let row = lines[i];
  if (row.charCodeAt(row.length - 1) === 13) row = row.slice(0, -1); // CRLF to LF
  if (i === 0) { out.push(row); continue; } // header once, unchanged, not in seen
  const size = seen.size;
  seen.add(row); // one lookup: size grows only on a first occurrence
  if (seen.size !== size) out.push(row);
}
mkdirSync("/output", { recursive: true });
writeFileSync(\`/output/\${id}.out\`, out.length ? out.join("\\n") + "\\n" : "");
`;

// Deterministic: the same constant text on every run, no input read.
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry);
