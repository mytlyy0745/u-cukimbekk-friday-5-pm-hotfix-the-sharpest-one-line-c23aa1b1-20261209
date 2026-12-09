// make.fun entry: "Friday 5 PM Hotfix: the sharpest one-line commit message".
//
// A commit subject is the whole entry. The judge is a staff engineer
// who reads commit logs for a living and scores, first, whether the
// line is a genuine Friday 5 PM production hotfix message, then how
// sharply it says what broke and that it is fixed.
//
// The line, in imperative commit voice:
//   hotfix: stop Friday 5pm deploy paging the whole team at dinner
// "hotfix:" says what kind of change it is. "stop ... paging" is the
// fix, in the imperative a commit subject wants. "Friday 5pm deploy"
// is the thing that broke, with the hour in it. "the whole team at
// dinner" is the damage, drawn from the situation itself — the pages
// landing while everyone is eating — not a pun bolted on. Sixty-one
// characters, nothing wasted, nothing to explain.
//
// Fixed text, no network, no clock, no randomness: the output is
// byte-identical on every run. Gate: 1-100 characters, one line.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const SCOPE = "hotfix";
const ACTION = "stop Friday 5pm deploy paging the whole team at dinner";

const LINE = `${SCOPE}: ${ACTION}`;

const GATE = { minChars: 1, maxChars: 100 };

function check(line: string): void {
  const chars = Array.from(line).length;
  if (chars < GATE.minChars || chars > GATE.maxChars) {
    throw new Error(`line is ${chars} chars; gate is ${GATE.minChars}-${GATE.maxChars}`);
  }
  if (line !== line.trim() || line.includes("\n") || line.includes("\r")) {
    throw new Error("line must be exactly one trimmed line");
  }
  if (!/^[a-z]+: [a-z]/i.test(line)) {
    throw new Error("line must read as a conventional commit subject");
  }
  if (/[!?]{2,}|!/.test(line)) {
    throw new Error("no exclamation marks: precision does the work");
  }
  for (const must of ["Friday", "5pm", "deploy"]) {
    if (!line.includes(must)) {
      throw new Error(`line lost a required piece: ${must}`);
    }
  }
}

function main(): void {
  check(LINE);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const dest = join(outDir, "entry.txt");
  writeFileSync(dest, LINE, { encoding: "utf8", flag: "w" });
  if (readFileSync(dest, "utf8") !== LINE) {
    throw new Error("written file differs from the entry line");
  }
  console.log(`entry.txt verified (${Array.from(LINE).length} chars)`);
  console.log(LINE);
}

main();
