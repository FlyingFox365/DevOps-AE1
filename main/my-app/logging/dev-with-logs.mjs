// Runs the dev server, shows its output in the terminal AND saves a copy to
// docs/monitoring/logs/dev-<timestamp>.log (the folder is created if missing).
// Usage (from main/my-app):  npm run dev:log     (stop with Ctrl+C)
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

const logDir = path.resolve(process.cwd(), '..', '..', 'docs', 'monitoring', 'logs');
fs.mkdirSync(logDir, { recursive: true });

const stamp = new Date().toISOString().replace(/[:.]/g, '-').slice(0, 19);
const logFile = path.join(logDir, `dev-${stamp}.log`);
const out = fs.createWriteStream(logFile, { flags: 'a' });

// removes terminal colour codes so the saved file is readable plain text
const stripAnsi = (s) => s.replace(/\u001b\[[0-9;]*[A-Za-z]/g, '');

const command = process.env.LOG_CMD || 'npm run dev';
console.log(`Logging to ${logFile}\n`);
out.write(`# ${command} started ${new Date().toISOString()}\n`);

const child = spawn(command, { shell: true, stdio: ['inherit', 'pipe', 'pipe'] });

for (const [stream, target] of [[child.stdout, process.stdout], [child.stderr, process.stderr]]) {
  stream.on('data', (chunk) => {
    target.write(chunk);
    out.write(stripAnsi(chunk.toString()));
  });
}

child.on('close', (code) => {
  out.write(`\n# stopped ${new Date().toISOString()} (exit code ${code})\n`);
  out.end(() => process.exit(code ?? 0));
});

process.on('SIGINT', () => {}); // let the child handle Ctrl+C, then we close the file
