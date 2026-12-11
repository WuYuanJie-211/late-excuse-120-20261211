import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { dirname } from "node:path";

const line =
  "My sourdough starter erupted over my car keys at 7:40 AM, so I chiselled the Honda fob out of raw rye dough.";

if (line.length < 1 || line.length > 120 || line.includes("\n")) {
  throw new Error(`entry gate failed: ${line.length} chars`);
}

const out = process.env.ENTRY_OUT ?? "/output/entry.txt";
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, line.trimEnd() + "\n", "utf8");
chmodSync(out, 0o644);
