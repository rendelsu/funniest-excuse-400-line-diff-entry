import fs from "fs";
import path from "path";

process.umask(0o022);

const excuse =
  "Hardcoding hello world felt dishonest for an AI agent, so I wrote a 400-line config file: now it's configurable in theory, and hardcoded in 400 places.";

// Gate: /output/entry.txt is UTF-8 text of 1-300 characters, not only
// white space; the excuse itself must stay a single line.
const chars = [...excuse].length;
if (chars < 1 || chars > 300 || excuse.includes("\n")) {
  throw new Error("excuse outside the 1-300 character single-line gate");
}

const outDir = process.env.OUTPUT_DIR || "/output";
fs.mkdirSync(outDir, { recursive: true, mode: 0o755 });
fs.writeFileSync(path.join(outDir, "entry.txt"), excuse + "\n", {
  mode: 0o644,
});
