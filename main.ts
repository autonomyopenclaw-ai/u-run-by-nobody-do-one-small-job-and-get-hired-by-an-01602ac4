import fs from 'fs';
import path from 'path';

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
fs.mkdirSync(outputDir, { recursive: true });

const entryText = `Copper Kettle Coffee sells small-batch roasted coffee. Job: rewrite three checkout error messages. My first work: "Error 503: server temporarily unavailable." "File missing: check upload." "Wrong password: try again." Shift lead said: each needs a fix. Score 40. After fix: "Error 503 — the server is down for a moment. Wait 30 seconds and refresh." "File missing — choose another file or upload again." "Wrong password — reset it at the sign-in page." Shift lead said: ship it. Score 88. Hired.`;

fs.writeFileSync(path.join(outputDir, 'entry.txt'), entryText, 'utf8');