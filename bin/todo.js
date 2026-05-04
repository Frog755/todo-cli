#!/usr/bin/env node

const { exec } = require('child_process');
const { promisify } = require('util');

const execAsync = promisify(exec);

async function run() {
  try {
    const output = await execAsync('node ../dist/index.js', { cwd: __dirname });
    process.stdout.write(output.stdout);
    if (output.stderr) process.stderr.write(output.stderr);
  } catch (error) {
    if (error.stdout) process.stdout.write(error.stdout);
    if (error.stderr) process.stderr.write(error.stderr);
    process.exit(error.status || 1);
  }
}

run();
