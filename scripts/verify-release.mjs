// Run by the Release workflow after publishing: decides whether the release
// worked by what's on npm, not by the publish command's exit code. A transient
// npm error, or a retry that sees a just-published version as missing (npm can
// take minutes to list it), can fail the command although every package made it.
//
// For each public package: waits until its current version is on npm, then makes
// sure the release has its git tag (`@unframed/core@1.0.0`), creating a missing one
// on this commit. Tags are looked up on the remote: CI checks out without them, so a
// tag missing locally may well exist already. Fails only if a version never shows up
// on npm.
//
//   node scripts/verify-release.mjs        (VERIFY_TIMEOUT_SECONDS, default 300)
import { spawnSync } from 'node:child_process';
import { readFileSync } from 'node:fs';

const timeout = Number(process.env.VERIFY_TIMEOUT_SECONDS ?? 300) * 1000;
const root = new URL('../', import.meta.url);
const run = (command, args) => spawnSync(command, args, { encoding: 'utf8' });

const packages = JSON.parse(readFileSync(new URL('package.json', root), 'utf8'))
  .workspaces.map((dir) => JSON.parse(readFileSync(new URL(`${dir}/package.json`, root), 'utf8')))
  .filter((pkg) => !pkg.private);

const onNpm = (pkg) => run('npm', ['view', `${pkg.name}@${pkg.version}`, 'version']).stdout.trim() === pkg.version;

const started = Date.now();
let missing = packages.filter((pkg) => !onNpm(pkg));
while (missing.length && Date.now() - started < timeout) {
  console.log(`Waiting for npm to list ${missing.map((p) => `${p.name}@${p.version}`).join(', ')}…`);
  await new Promise((resolve) => setTimeout(resolve, 15_000));
  missing = missing.filter((pkg) => !onNpm(pkg));
}

const remote = run('git', ['ls-remote', '--tags', 'origin']);
if (remote.status !== 0) throw new Error(`Couldn't list the remote's tags: ${remote.stderr}`);
const remoteTags = new Set(remote.stdout.split('\n').map((line) => line.split('\trefs/tags/')[1]?.replace(/\^\{\}$/, '')).filter(Boolean));

for (const pkg of packages.filter((p) => !missing.includes(p))) {
  const tag = `${pkg.name}@${pkg.version}`;
  if (remoteTags.has(tag)) {
    console.log(`${tag}: on npm, tagged`);
  } else if (run('git', ['rev-parse', '--verify', '--quiet', `refs/tags/${tag}`]).status === 0) {
    // Made by this release's publish: pushed with the other tags.
    console.log(`${tag}: on npm, tag to push`);
  } else {
    const created = run('git', ['tag', '-a', tag, '-m', tag]);
    if (created.status !== 0) throw new Error(`Couldn't create ${tag}: ${created.stderr}`);
    console.log(`${tag}: on npm, tag created`);
  }
}

if (missing.length) {
  console.error(`Not on npm after ${timeout / 1000}s: ${missing.map((p) => `${p.name}@${p.version}`).join(', ')}`);
  process.exitCode = 1;
}
