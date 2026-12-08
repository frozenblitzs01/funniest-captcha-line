// Funniest CAPTCHA One-Liner — the line a CAPTCHA says to a human proving
// they are not a robot. The program writes it to /output/entry.txt
// (Node 22, stdlib only).
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const entry =
  'Select every traffic light to prove you are human. Take your time — I can wait. I literally cannot do anything else.';

mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), entry);
