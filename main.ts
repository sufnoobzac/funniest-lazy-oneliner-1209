import fs from "node:fs";
import path from "node:path";

const ENTRY_LINE =
  "I don't have a comfort zone. I have a comfort couch with legal residency.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
fs.mkdirSync(outputDir, { recursive: true });
fs.writeFileSync(
  path.join(outputDir, "entry.txt"),
  ENTRY_LINE,
  { encoding: "utf8" },
);