import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE = "I got stuck in a CAPTCHA proving I'm not a robot, and honestly, the test had a point.";

function gateOk(text: string): boolean {
  const chars = Array.from(text);
  if (chars.length < 1 || chars.length > 140) return false;
  if (text.trim().length === 0) return false;
  for (const ch of chars) {
    const n = ch.codePointAt(0) as number;
    if ((n < 32 && n !== 10) || n === 127) return false;
  }
  return true;
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
const dir = outDir !== undefined && outDir.length > 0 ? outDir : join(process.cwd(), "output");
mkdirSync(dir, { recursive: true });
if (!gateOk(LINE)) throw new Error("entry line failed gate validation");
const target = join(dir, "entry.txt");
writeFileSync(target, LINE, "utf8");
chmodSync(target, 0o644);
