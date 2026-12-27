#!/usr/bin/env node
/**
 * Validates index.html tag balance (<style>, <script>) and JavaScript syntax
 * across all inline <script> blocks using `node --check`.
 *
 * Usage: node .agents/hooks/check-index-js.mjs [path/to/index.html]
 */
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

export function validateIndexHtml(filePath) {
  if (!fs.existsSync(filePath)) {
    return { ok: true, skipped: true, reason: 'index.html not found' };
  }

  const html = fs.readFileSync(filePath, 'utf8');

  // 1. Check balanced <style> and <script> tags
  const styleOpens = (html.match(/<style\b[^>]*>/gi) || []).length;
  const styleCloses = (html.match(/<\/style>/gi) || []).length;
  if (styleOpens !== styleCloses) {
    return {
      ok: false,
      error: `Unbalanced <style> tags: ${styleOpens} open vs ${styleCloses} close.`,
    };
  }

  const scriptOpens = (html.match(/<script\b[^>]*>/gi) || []).length;
  const scriptCloses = (html.match(/<\/script>/gi) || []).length;
  if (scriptOpens !== scriptCloses) {
    return {
      ok: false,
      error: `Unbalanced <script> tags: ${scriptOpens} open vs ${scriptCloses} close.`,
    };
  }

  // 2. Syntax-check every inline <script> block
  const scriptRegex = /<script\b([^>]*)>([\s\S]*?)<\/script>/gi;
  let match;
  let blockIdx = 0;

  while ((match = scriptRegex.exec(html)) !== null) {
    blockIdx += 1;
    const attrs = match[1] || '';
    const code = match[2] || '';

    // Skip external src scripts or non-JS script blocks (e.g. application/json)
    if (/\bsrc\s*=/i.test(attrs)) continue;
    const typeMatch = attrs.match(/\btype\s*=\s*["']?([^"'\s>]+)/i);
    const scriptType = typeMatch ? typeMatch[1].toLowerCase() : '';
    const isModule = scriptType === 'module';
    if (scriptType && !isModule && !scriptType.includes('javascript')) continue;
    if (!code.trim()) continue;

    // Preserve approximate line numbers relative to index.html
    const lineOffset = html.slice(0, match.index).split('\n').length - 1;
    const paddedCode = '\n'.repeat(lineOffset) + code;

    const ext = isModule ? '.mjs' : '.cjs';
    const tmpFile = path.join(
      os.tmpdir(),
      `humba-check-${process.pid}-${blockIdx}${ext}`
    );

    try {
      fs.writeFileSync(tmpFile, paddedCode, 'utf8');
      const res = spawnSync(process.execPath, ['--check', tmpFile], {
        encoding: 'utf8',
        timeout: 10000,
      });

      if (res.status !== 0) {
        const stderr = (res.stderr || res.stdout || 'SyntaxError').trim();
        const cleaned = stderr.replaceAll(tmpFile, path.basename(filePath));
        return {
          ok: false,
          error: `JavaScript syntax error in <script> block #${blockIdx}:\n${cleaned}`,
        };
      }
    } finally {
      try {
        fs.unlinkSync(tmpFile);
      } catch {}
    }
  }

  return { ok: true, blocksChecked: blockIdx };
}

// CLI entry point
const isMain =
  process.argv[1] &&
  path.resolve(process.argv[1]) === path.resolve(fileURLToPath(import.meta.url));

if (isMain) {
  const target = process.argv[2]
    ? path.resolve(process.argv[2])
    : path.resolve(process.cwd(), 'index.html');
  const result = validateIndexHtml(target);
  if (!result.ok) {
    console.error(`[check-index-js] FAIL: ${result.error}`);
    process.exit(1);
  }
  console.log(
    `[check-index-js] OK (${result.blocksChecked ?? 0} script block(s) validated in ${path.basename(target)})`
  );
}
