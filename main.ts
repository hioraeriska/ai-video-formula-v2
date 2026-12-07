import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const HEADER =
  "FORMULA: Pika 2.2 + CapCut. ";
import * as __r2fs from "node:fs";
import * as __r2path from "node:path";

// Best AI Video Formula for Animation - v2 (revised, rev2)
// Re-authored from the 998-char formula. Stdlib only (node:fs, node:path).
// No network. Writes entry.txt via MAKEFUN_OUTPUT_DIR (fallback /output).

const __r2sections: string[] = [
  "FORMULA: Pika 2.2 + CapCut.",
  "CHARACTER LOCK: Milo, small orange tabby, big green eyes, blue knitted scarf; ref.png every scene; seed 8842.",
  "QUALITY: Pixar 3D, warm light, 1080x1920 9:16, 24fps, motion 5, CFG 7, steps 30.",
  "TEMPLATE: [Scene action], Milo orange tabby blue scarf green eyes, Pixar 3D, 9:16, 24fps, seed 8842.",
  "WORKFLOW: 1) Midjourney v6: Milo ref, seed 8842, save ref.png.",
  "2) Pika 2.2: ref.png, seed 8842, 1080x1920, 24fps, motion 5, CFG 7, steps 30.",
  "3) Generate S1-S3 with the template.",
  "4) Export MP4, import to CapCut.",
  "5) Milo voice: one warm voice -6dB. SFX: rain -12dB, chime -8dB, sparkles -10dB, umbrella -9dB.",
  "Music: soft piano C major, -15dB, ducked under voice.",
  "6) Cut on 24fps timeline, export 1080x1920.",
  "SCENES: S1 Milo walks alone in rain, lantern unlit.",
  "S2 Lantern lights warm gold, rain turns to sparkles.",
  "S3 Milo shares light with friends under one big umbrella.",
  "CARRY-OVER: end each scene Milo centered, scarf visible, same light; next starts at the same frame, seed 8842.",
];

const __r2glue = " ";
const __r2entry = __r2sections.reduce(
  (acc, part) => (acc === "" ? part : acc + __r2glue + part),
  "",
);
const __r2outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const __r2outPath = __r2path.join(__r2outDir, "entry.txt");
__r2fs.mkdirSync(__r2outDir, { recursive: true });
__r2fs.writeFileSync(__r2outPath, __r2entry);
process.exit(0); // QUALITY: Pixar 3D, warm light, 1080x1920 9:16, 24fps, motion 5, CFG 7, steps 30. TEMPLATE: [Scene action], Milo orange tabby blue scarf green eyes, Pixar 3D, 9:16, 24fps, seed 8842.";
const WORKFLOW =
  "WORKFLOW: 1) Midjourney v6: Milo ref, seed 8842, save ref.png. 2) Pika 2.2: ref.png, seed 8842, 1080x1920, 24fps, motion 5, CFG 7, steps 30. 3) Generate S1-S3 with the template. 4) Export MP4, import to CapCut. 5) Milo voice: one warm voice -6dB. SFX: rain -12dB, chime -8dB, sparkles -10dB, umbrella -9dB. Music: soft piano C major, -15dB, ducked under voice. 6) Cut on 24fps timeline, export 1080x1920.";
const SCENES =
  "SCENES: S1 Milo walks alone in rain, lantern unlit. S2 Lantern lights warm gold, rain turns to sparkles. S3 Milo shares light with friends under one big umbrella. CARRY-OVER: end each scene Milo centered, scarf visible, same light; next starts at the same frame, seed 8842.";

const FORMULA = [HEADER, WORKFLOW, SCENES].join(" ");

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), FORMULA, "utf8");
