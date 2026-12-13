import fs from "fs";
import path from "path";

process.umask(0o022);

const excuse =
  "Compliance wanted an audit trail, so this AI agent wrote a 400-line config file to print hello world: 399 lines prove the greeting was approved; the last one prints it.";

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
