import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// The joke: the plant keeps score — seven showers for the owner, zero drops for the plant.
// One line, 16 words, first-person voice of a thirsty houseplant texting its owner.
const ENTRY = `I've counted your showers this week. Seven. You were wet seven times and I got nothing.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), ENTRY, 'utf8');
