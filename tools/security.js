// Looks for what must never stand in a public project: secrets, code that runs text, and versions that are not exact.
import { execFileSync } from 'node:child_process';
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const root = join(import.meta.dirname, '..');
const secrets = [
  ['private key', /-----BEGIN (?:[A-Z]+ )*PRIVATE KEY-----/],
  ['key of a service', /\b(?:AKIA[A-Z\d]{16}|gh[pousr]_[A-Za-z\d]{36,}|github_pat_\w{40,}|sk-[\w-]{20,}|sk_live_\w{16,}|hf_[A-Za-z\d]{30,}|AIza[\w-]{35}|xox[abprs]-[\w-]{10,}|npm_[A-Za-z\d]{36}|figd_[\w-]{30,})/],
  ['signed token', /\beyJ[\w-]{10,}\.eyJ[\w-]{10,}\.[\w-]{10,}/],
  ['password in an address', /\b[a-z][a-z\d+.-]*:\/\/[^\s/:@'"`<>${}]+:[^\s/@'"`<>${}]{3,}@/i],
];
const dangers = [
  ['code from text', /\beval\(|\bnew Function\(|\bdocument\.write(?:ln)?\(/],
  ['raw HTML', /\.(?:inner|outer)HTML\s*=[^=]|insertAdjacentHTML|unsafeHTML|unsafeSVG|dangerouslySetInnerHTML/],
  ['a call to a server', /\bfetch\(|XMLHttpRequest|sendBeacon|WebSocket\(/],
  ['something kept on the device', /\b(?:local|session)Storage\b|document\.cookie|indexedDB/],
  ['style attribute with a value in it', /\sstyle="[^"]*\$\{/],
];

const files = execFileSync('git', ['ls-files', '--cached', '--others', '--exclude-standard'], { cwd: root, encoding: 'utf8' }).split('\n').filter(Boolean);
const faults = [];
for (const file of files) {
  if (/\.(?:webp|gif|png|woff2)$/.test(file) || file === 'tools/security.js' || !existsSync(join(root, file))) continue;
  const rules = [...secrets, ...(/^(?:src|demo|guide)\//.test(file) ? dangers : [])];
  readFileSync(join(root, file), 'utf8').split('\n').forEach((line, index) => {
    for (const [name, sign] of rules) if (sign.test(line)) faults.push(`${file}:${index + 1} ${name}`);
  });
}

const { devDependencies } = JSON.parse(readFileSync(join(root, 'package.json'), 'utf8'));
for (const [name, version] of Object.entries(devDependencies)) if (!/^\d+\.\d+\.\d+$/.test(version)) faults.push(`package.json ${name} has the version ${version}`);

console.log(faults.length ? faults.join('\n') : `${files.length} files, nothing found.`);
process.exitCode = faults.length ? 1 : 0;
