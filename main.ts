import { readdirSync, readFileSync, writeFileSync } from 'node:fs';

const inputDir = process.env.MAKEFUN_INPUT_DIR ?? '/input';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const [file] = readdirSync(inputDir);
const text = readFileSync(`${inputDir}/${file}`, 'utf8');
const lines = text.split('\n');
lines.shift(); // first line is T
const encoded = lines.map((line) =>
  line.replace(/(.)\1*/g, (m) => m.length + m[0]),
);
writeFileSync(`${outputDir}/${file.slice(0, -3)}.out`, encoded.join('\n'));
