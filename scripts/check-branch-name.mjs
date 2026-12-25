import { execFileSync } from 'node:child_process';

const branch = execFileSync('git', ['rev-parse', '--abbrev-ref', 'HEAD'], {
  encoding: 'utf8',
}).trim();

if (branch === 'HEAD') {
  process.exit(0);
}

if (branch === 'main') {
  if (process.env.ALLOW_MAIN_PUSH === '1') {
    console.warn('Warning: pushing directly to main (ALLOW_MAIN_PUSH=1).');
    process.exit(0);
  }
  console.error(
    [
      'Direct push to "main" is blocked by local pre-push hook.',
      'Create a feature branch and open a pull request instead:',
      '  git checkout -b feat/your-change',
      '(Set ALLOW_MAIN_PUSH=1 if you intentionally need to push to main.)',
    ].join('\n'),
  );
  process.exit(1);
}

const allowed = /^(feat|fix|chore|docs|refactor|perf|test|design|ci|release|codex)\/[a-z0-9._-]+$/;
if (!allowed.test(branch)) {
  console.error(
    [
      `Invalid branch name: "${branch}"`,
      'Expected format: <type>/<short-kebab-description>',
      'Allowed types: feat, fix, chore, docs, refactor, perf, test, design, ci, release, codex',
      'Examples:',
      '  feat/command-palette',
      '  fix/mobile-drawer-focus',
      '  design/optical-cobalt-palette',
    ].join('\n'),
  );
  process.exit(1);
}
