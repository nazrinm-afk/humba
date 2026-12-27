#!/usr/bin/env node
/**
 * Antigravity Stop hook for +humba:
 * Validates index.html tag balance & inline JS syntax before letting the agent
 * finish a turn. Prevents silently shipping a broken 12k-line monolith.
 */
import fs from 'node:fs';
import path from 'node:path';
import { validateIndexHtml } from './check-index-js.mjs';

function readStdin() {
  try {
    return fs.readFileSync(0, 'utf8');
  } catch {
    return '';
  }
}

function respond(obj) {
  process.stdout.write(JSON.stringify(obj) + '\n');
}

function main() {
  const raw = readStdin().trim();
  if (!raw) {
    respond({ decision: 'stop' });
    return;
  }

  let payload;
  try {
    payload = JSON.parse(raw);
  } catch {
    respond({ decision: 'stop' });
    return;
  }

  const terminationReason = payload?.terminationReason || '';
  const executionNum = Number(payload?.executionNum || 0);

  // Only gate normal turn completion and cap retries to avoid infinite loops
  if (terminationReason !== 'NO_TOOL_CALL' || executionNum >= 2) {
    respond({ decision: 'stop' });
    return;
  }

  const rootDir = payload?.cwd || payload?.workspacePaths?.[0] || process.cwd();
  const indexPath = path.join(rootDir, 'index.html');
  const result = validateIndexHtml(indexPath);

  if (!result.ok) {
    respond({
      decision: 'continue',
      reason: `index.html failed syntax/tag validation. Fix this before finishing:\n${result.error}`,
    });
    return;
  }

  respond({ decision: 'stop' });
}

main();
