#!/usr/bin/env node
/**
 * Antigravity PreToolUse hook for +humba:
 * 1. Blocks hardcoded Google/Gemini API keys (AIza...) in file writes or git commit/push.
 * 2. Prompts for confirmation on high-impact deploy or destructive git commands.
 */
import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';

const API_KEY_REGEX = /AIza[0-9A-Za-z_-]{30,}/;

const HIGH_IMPACT_PATTERNS = [
  /\bfirebase\s+deploy\b/i,
  /\bnetlify\s+deploy\b[^\n]*--prod\b/i,
  /\bgit\s+push\b[^\n]*(?:--force|-f)\b/i,
  /\bgit\s+reset\s+--hard\b/i,
];

function readStdin() {
  try {
    return fs.readFileSync(0, 'utf8');
  } catch {
    return '';
  }
}

function collectStrings(value, out = []) {
  if (typeof value === 'string') {
    out.push(value);
  } else if (Array.isArray(value)) {
    for (const item of value) collectStrings(item, out);
  } else if (value && typeof value === 'object') {
    for (const v of Object.values(value)) collectStrings(v, out);
  }
  return out;
}

function scanRepoForApiKeys(repoDir) {
  if (!repoDir || !fs.existsSync(repoDir)) return null;
  const status = spawnSync('git', ['-C', repoDir, 'status', '--porcelain'], {
    encoding: 'utf8',
    timeout: 5000,
  });
  if (status.status !== 0) return null;

  const lines = status.stdout.split('\n').filter(Boolean);
  for (const line of lines) {
    const relPath = line.slice(3).trim().replace(/^"|"$/g, '');
    if (!relPath || relPath.startsWith('.agents/hooks/')) continue;
    const fullPath = path.join(repoDir, relPath);
    try {
      const stat = fs.statSync(fullPath);
      if (!stat.isFile() || stat.size > 2_000_000) continue;
      const content = fs.readFileSync(fullPath, 'utf8');
      if (API_KEY_REGEX.test(content)) {
        return relPath;
      }
    } catch {}
  }
  return null;
}

function respond(obj) {
  process.stdout.write(JSON.stringify(obj) + '\n');
}

function main() {
  const raw = readStdin().trim();
  if (!raw) {
    respond({ decision: 'allow' });
    return;
  }

  let payload;
  try {
    payload = JSON.parse(raw);
  } catch {
    respond({ decision: 'allow' });
    return;
  }

  const toolName = payload?.toolCall?.name || '';
  const args = payload?.toolCall?.args || {};
  const cwd = payload?.cwd || payload?.workspacePaths?.[0] || process.cwd();

  // 1. Block hardcoded API keys in file edits (except inside .agents/hooks/)
  if (
    toolName === 'write_file' ||
    toolName === 'edit_file' ||
    toolName === 'write_to_file' ||
    toolName === 'replace_file_content' ||
    toolName === 'multi_replace_file_content'
  ) {
    const targetFile = String(args.Path || args.TargetFile || '');
    if (!targetFile.includes('/.agents/hooks/') && !targetFile.includes('\\.agents\\hooks\\')) {
      const strings = collectStrings([
        args.Content,
        args.Replacement,
        args.Edits,
        args.CodeContent,
        args.ReplacementContent,
        args.ReplacementChunks,
      ]);
      if (strings.some((s) => API_KEY_REGEX.test(s))) {
        respond({
          decision: 'deny',
          reason:
            'Blocked: hardcoded Google/Gemini API key pattern (AIza...) detected. Store keys in device-local storage or a backend proxy (e.g. Firebase Cloud Functions) instead.',
        });
        return;
      }
    }
    respond({ decision: 'allow' });
    return;
  }

  // 2. Guard shell commands
  if (toolName === 'run_command') {
    const cmd = String(args.CommandLine || '');
    const cmdCwd = String(args.Cwd || cwd);

    // Block git commit/push if any modified file contains a hardcoded API key
    if (/\bgit\s+(?:commit|push)\b/i.test(cmd)) {
      const offendingFile = scanRepoForApiKeys(cmdCwd);
      if (offendingFile) {
        respond({
          decision: 'deny',
          reason: `Blocked git commit/push: potential hardcoded Google/Gemini API key (AIza...) detected in ${offendingFile}. Remove it before committing.`,
        });
        return;
      }
    }

    // Require explicit confirmation for production deploys and destructive git ops
    for (const pattern of HIGH_IMPACT_PATTERNS) {
      if (pattern.test(cmd)) {
        respond({
          decision: 'ask',
          reason:
            'High-impact production deploy or destructive git command detected. Please confirm before proceeding.',
        });
        return;
      }
    }
  }

  respond({ decision: 'allow' });
}

main();
