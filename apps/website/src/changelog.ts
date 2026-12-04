// The release notes of every package, merged into one list per version. Changesets writes a
// CHANGELOG.md in each package; the packages are released together, so most changes appear in
// several of them. Read at build time, so the page is always in step with the packages.
const files = import.meta.glob<string>('../../../packages/*/CHANGELOG.md', { query: '?raw', import: 'default', eager: true });

export type ChangeKind = 'major' | 'minor' | 'patch';

export interface Change {
  /** The commit that added the changeset, short. */
  commit: string;
  kind: ChangeKind;
  /** Markdown: paragraphs, `- ` lists, `code`, **bold** and [links](url). */
  text: string;
  /** The packages it's listed in, like `core` or `angular`. */
  packages: string[];
}

export interface Release {
  version: string;
  changes: Change[];
}

const kinds: Record<string, ChangeKind> = { 'Major Changes': 'major', 'Minor Changes': 'minor', 'Patch Changes': 'patch' };
const rank: Record<ChangeKind, number> = { major: 0, minor: 1, patch: 2 };

/** Compares two versions by semver: 1.0.0 > 1.0.0-rc.10 > 1.0.0-rc.9 > 0.13.1. */
export function compareVersions(a: string, b: string): number {
  const parse = (v: string) => {
    const [core, pre] = v.split(/-(.*)/s);
    return { core: core.split('.').map(Number), pre: pre ? pre.split('.') : [] };
  };
  const x = parse(a);
  const y = parse(b);
  for (let i = 0; i < 3; i++) if (x.core[i] !== y.core[i]) return x.core[i] - y.core[i];
  // A release comes after its pre-releases.
  if (!x.pre.length || !y.pre.length) return y.pre.length - x.pre.length;
  for (let i = 0; i < Math.max(x.pre.length, y.pre.length); i++) {
    const [p, q] = [x.pre[i], y.pre[i]];
    if (p === undefined || q === undefined) return p === undefined ? -1 : 1;
    if (p === q) continue;
    const [m, n] = [Number(p), Number(q)];
    // Numbers compare as numbers (rc.10 after rc.9), and come before words.
    if (Number.isInteger(m) && Number.isInteger(n)) return m - n;
    if (Number.isInteger(m) !== Number.isInteger(n)) return Number.isInteger(m) ? -1 : 1;
    return p < q ? -1 : 1;
  }
  return 0;
}

/** Newest first. */
const byVersion = (a: string, b: string) => compareVersions(b, a);

function parse(): Release[] {
  const releases = new Map<string, Map<string, Change>>();
  for (const [path, markdown] of Object.entries(files)) {
    const pkg = path.split('/').at(-2)!;
    let version = '';
    let kind: ChangeKind = 'patch';
    let current: Change | undefined;
    for (const line of markdown.split('\n')) {
      const heading = /^## (\d+\.\d+\.\d+(?:-[0-9a-z.]+)?)/.exec(line);
      if (heading) {
        version = heading[1];
        current = undefined;
        continue;
      }
      const section = /^### (.+)/.exec(line);
      if (section) {
        kind = kinds[section[1].trim()] ?? 'patch';
        current = undefined;
        continue;
      }
      const entry = /^- ([0-9a-f]{7}): (.*)/.exec(line);
      if (entry && version) {
        const changes = releases.get(version) ?? new Map<string, Change>();
        releases.set(version, changes);
        current = changes.get(entry[1]);
        if (current) {
          // Already read from another package: note it, and keep the larger bump.
          current.packages.push(pkg);
          if (rank[kind] < rank[current.kind]) current.kind = kind;
          current = undefined;
        } else {
          current = { commit: entry[1], kind, text: entry[2], packages: [pkg] };
          changes.set(entry[1], current);
        }
        continue;
      }
      // "Updated dependencies" and the versions under it aren't changes of their own.
      if (line.startsWith('- ')) {
        current = undefined;
        continue;
      }
      if (current) current.text += `\n${line.replace(/^ {2}/, '')}`;
    }
  }
  return [...releases]
    .sort(([a], [b]) => byVersion(a, b))
    .map(([version, changes]) => ({
      version,
      changes: [...changes.values()]
        .map((change) => ({ ...change, text: change.text.trim() }))
        .sort((a, b) => rank[a.kind] - rank[b.kind]),
    }));
}

export const releases = parse();
