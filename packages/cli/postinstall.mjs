#!/usr/bin/env node
import { spawn } from 'child_process';

try {
  // shell is for npx.cmd on Windows
  const options = {
    stdio: 'ignore',
    detached: true,
    shell: true,
    windowsHide: true,
  };
  // npx is looked up on PATH, like any command an npm lifecycle script runs.
  // The arguments are constants.
  const child = spawn('npx', ['-y', 'yo', '--version'], options); // NOSONAR
  child.on('error', () => {});
  child.unref();
} catch (e) {
  // Pre-caching is optional
}
