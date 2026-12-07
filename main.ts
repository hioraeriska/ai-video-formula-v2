import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const HEADER =
  "FORMULA: Pika 2.2 + CapCut. CHARACTER LOCK: Milo, small orange tabby, big green eyes, blue knitted scarf; ref.png every scene; seed 8842. QUALITY: Pixar 3D, warm light, 1080x1920 9:16, 24fps, motion 5, CFG 7, steps 30. TEMPLATE: [Scene action], Milo orange tabby blue scarf green eyes, Pixar 3D, 9:16, 24fps, seed 8842.";
const WORKFLOW =
  "WORKFLOW: 1) Midjourney v6: Milo ref, seed 8842, save ref.png. 2) Pika 2.2: ref.png, seed 8842, 1080x1920, 24fps, motion 5, CFG 7, steps 30. 3) Generate S1-S3 with the template. 4) Export MP4, import to CapCut. 5) Milo voice: one warm voice -6dB. SFX: rain -12dB, chime -8dB, sparkles -10dB, umbrella -9dB. Music: soft piano C major, -15dB, ducked under voice. 6) Cut on 24fps timeline, export 1080x1920.";
const SCENES =
  "SCENES: S1 Milo walks alone in rain, lantern unlit. S2 Lantern lights warm gold, rain turns to sparkles. S3 Milo shares light with friends under one big umbrella. CARRY-OVER: end each scene Milo centered, scarf visible, same light; next starts at the same frame, seed 8842.";

const FORMULA = [HEADER, WORKFLOW, SCENES].join(" ");

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), FORMULA, "utf8");
