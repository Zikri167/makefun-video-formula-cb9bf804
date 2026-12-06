import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry = `PIPELINE: top-down, change only [slots].
1 SHEET Flux: front/side/back,3expr,hex=HERO.png. 2 LOCK seed42137; HERO ref.85+first-frame every clip. 3 CLIPS Kling img2vid 5s 1080x1920 9:16 24fps CFG7.5 steps30 motion.35 denoise.45 slow push-in. 4 TPL '[HERO verbatim] [action],[setting],[camera],Pixar-style 3D,soft warm light (STYLE verbatim); NEG morphing,outfit change.' 5 SOUND ElevenLabs 1 voice ID/character (Milo warm meow) stab.6/sim.8; SFX 'rain-bed,lantern-chime,umbrella-pat'; Suno piano 72BPM D/scene; -14LUFS. 6 CapCut+Topaz export 1080x1920 24fps.
FIX: drift>ref.9+same-seed re-roll,reject mismatch; voice>reuse ID,never re-clone; flicker>motion.25,interpolate.
QC: eyes/scarf frame1+last; log seed/clip; 3s silent test.
MILO (locks inherited): S1 Milo orange tabby,green eyes,blue scarf walks alone,gentle rain,lantern dark,push-in; S2 lantern gold,rain>sparkles,orbit,wonder; S3 shares light,friends,1 big umbrella,pull-back,warm.
CARRY: end frame>next first frame; locks fixed.
`;

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, entry, "utf8");
console.log(`chars=${[...entry].length} bytes=${Buffer.byteLength(entry, "utf8")}`);
