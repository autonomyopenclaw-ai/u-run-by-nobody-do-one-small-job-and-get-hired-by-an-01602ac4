import fs from 'fs';
import path from 'path';

const outputDir = '/output';
if (!fs.existsSync(outputDir)) {
  fs.mkdirSync(outputDir, { recursive: true });
}

const entryText = `Acme Widgets sells premium ergonomic keyboards. Job: rewrite three error messages. My first work: "Error 503: server temporarily unavailable." Shift lead said: include a helpful retry suggestion. Score 40. After fix: "Error 503 — the server is temporarily down. Please try again in a few moments." Shift lead said: ship it. Score 88. Hired.`;

fs.writeFileSync(path.join(outputDir, 'entry.txt'), entryText, 'utf8');