#!/usr/bin/env node

import * as fs from 'node:fs';

function main(): void {
  const [inputPath, outputPath]: (string | undefined)[] = process.argv.slice(2);

  if (!inputPath || !outputPath) {
    console.error('Usage: cleanblanks <input> <output>');
    process.exit(1);
  }

  let contents: string;
  try {
    contents = fs.readFileSync(inputPath, 'utf8');
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : String(err);
    console.error(`Unknown Error reading "${inputPath}": ${message}`);
    process.exit(1);
  }

  const lines = contents.split(/\r?\n/);
  const kept = lines.filter((line) => !/^\s*$/.test(line));
  const removed = lines.length - kept.length;

  try {
    fs.writeFileSync(outputPath, kept.join('\n') + '\n');
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : String(err);
    console.error(`Unknown Error writing "${outputPath}": ${message}`);
    process.exit(1);
  }

  console.log(`Removed ${removed} blank line(s) → ${outputPath}`);
}

main();
