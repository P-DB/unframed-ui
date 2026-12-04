// Checks the packages against the oldest framework versions the Stability page
// promises: React 18.0, Vue 3.4 and Angular 20.0. CI's other tests use the
// versions installed in this repository, which are newer.
//
// Each check packs the built packages as npm would publish them, installs them
// in a throwaway project outside the repository with the oldest version, then
// type-checks and renders (React, Vue) or compiles with strict templates
// (Angular) a small component that uses props, events and form bindings.
//
//   npm run build && node scripts/check-oldest-frameworks.mjs [react] [vue] [angular]
import { spawnSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const OLDEST = { react: '18.0.0', vue: '3.4.0', angular: '20.0.0' };

const repo = fileURLToPath(new URL('..', import.meta.url));
const work = mkdtempSync(join(tmpdir(), 'unframed-oldest-'));
const selected = process.argv.slice(2).length ? process.argv.slice(2) : Object.keys(OLDEST);

function run(command, args, cwd) {
  const result = spawnSync(command, args, { cwd, encoding: 'utf8', shell: process.platform === 'win32' });
  if (result.status !== 0) throw new Error(`${command} ${args.join(' ')} failed:\n${result.stdout}${result.stderr}`.trim());
  return result.stdout;
}

function write(dir, files) {
  for (const [path, content] of Object.entries(files)) {
    mkdirSync(dirname(join(dir, path)), { recursive: true });
    writeFileSync(join(dir, path), content);
  }
}

// --- The packages, as npm would publish them ---------------------------------

const tarballs = {};
const packDir = join(work, 'packs');
mkdirSync(packDir);
for (const [pkg, dir] of [['tokens', 'packages/tokens'], ['core', 'packages/core'], ['react', 'packages/react'], ['vue', 'packages/vue'], ['angular', 'packages/angular']]) {
  const file = run('npm', ['pack', '--pack-destination', packDir, '--silent'], join(repo, dir)).trim().split('\n').at(-1);
  tarballs[`@unframed/${pkg}`] = `file:${join(packDir, file)}`;
}

function project(name, dependencies, files) {
  const dir = join(work, name);
  write(dir, { 'package.json': JSON.stringify({ name, private: true, type: 'module', dependencies }, null, 2), ...files });
  run('npm', ['install', '--no-audit', '--no-fund', '--loglevel=error'], dir);
  return dir;
}

// --- React 18.0 ------------------------------------------------------------------

function checkReact() {
  const dir = project(
    'react',
    {
      react: OLDEST.react,
      'react-dom': OLDEST.react,
      '@types/react': '^18',
      '@types/react-dom': '^18',
      typescript: '~5.4.0',
      '@unframed/react': tarballs['@unframed/react'],
      '@unframed/core': tarballs['@unframed/core'],
      '@unframed/tokens': tarballs['@unframed/tokens'],
    },
    {
      'tsconfig.json': JSON.stringify({
        compilerOptions: { target: 'ES2022', module: 'ESNext', moduleResolution: 'bundler', jsx: 'react-jsx', strict: true, skipLibCheck: true, noEmit: true, lib: ['ES2022', 'DOM', 'DOM.Iterable'] },
        include: ['src'],
      }),
      'src/App.tsx': `import { useState } from 'react';
import { UfButton, UfDropdown, UfInput, UfMenu, UfMenuItem, UfSelect } from '@unframed/react';

export function App() {
  const [name, setName] = useState('');
  return (
    <form>
      <UfInput label="Name" value={name} onInput={(e) => setName((e.target as HTMLInputElement).value)} required />
      <UfSelect label="Language" defaultValue="en">
        <option value="en">English</option>
        <option value="it">Italiano</option>
      </UfSelect>
      <UfDropdown onUfItemSelect={(e) => console.log(e.detail.value)}>
        <UfButton slot="trigger" variant="secondary">More</UfButton>
        <UfMenu>
          <UfMenuItem value="duplicate">Duplicate</UfMenuItem>
        </UfMenu>
      </UfDropdown>
      <UfButton type="submit" variant="primary" disabled={!name}>Save</UfButton>
    </form>
  );
}
`,
      'render.mjs': `import { createElement } from 'react';
import { renderToString } from 'react-dom/server';
import { UfButton, UfInput } from '@unframed/react';
const html = renderToString(createElement('form', null, createElement(UfInput, { label: 'Name' }), createElement(UfButton, { variant: 'primary' }, 'Save')));
if (!html.includes('<uf-input') || !html.includes('<uf-button')) throw new Error('Unexpected server output: ' + html);
`,
    },
  );
  run('npx', ['tsc', '-p', 'tsconfig.json'], dir);
  run('node', ['render.mjs'], dir);
  return `React ${installedVersion(dir, 'react')}: types check, server render works`;
}

// --- Vue 3.4 ---------------------------------------------------------------------

function checkVue() {
  const dir = project(
    'vue',
    {
      vue: OLDEST.vue,
      'vue-tsc': '~2.0.0',
      typescript: '~5.4.0',
      '@unframed/vue': tarballs['@unframed/vue'],
      '@unframed/core': tarballs['@unframed/core'],
      '@unframed/tokens': tarballs['@unframed/tokens'],
    },
    {
      'tsconfig.json': JSON.stringify({
        compilerOptions: { target: 'ES2022', module: 'ESNext', moduleResolution: 'bundler', strict: true, skipLibCheck: true, noEmit: true, jsx: 'preserve', lib: ['ES2022', 'DOM', 'DOM.Iterable'] },
        include: ['src/**/*.ts', 'src/**/*.vue'],
      }),
      'src/shims.d.ts': `declare module '*.vue' {\n  import type { DefineComponent } from 'vue';\n  const component: DefineComponent;\n  export default component;\n}\n`,
      'src/App.vue': `<script setup lang="ts">
import { ref } from 'vue';
import { UfButton, UfCheckbox, UfDropdown, UfInput, UfMenu, UfMenuItem } from '@unframed/vue';

const name = ref('');
const agree = ref(false);
const run = (value: string) => console.log(value);
</script>

<template>
  <form>
    <UfInput v-model="name" label="Name" required />
    <UfCheckbox v-model="agree">I accept the terms</UfCheckbox>
    <UfDropdown @uf-item-select="(e: CustomEvent<{ value: string }>) => run(e.detail.value)">
      <UfButton slot="trigger" variant="secondary">More</UfButton>
      <UfMenu><UfMenuItem value="duplicate">Duplicate</UfMenuItem></UfMenu>
    </UfDropdown>
    <UfButton type="submit" variant="primary" :disabled="!agree">Save</UfButton>
  </form>
</template>
`,
      'render.mjs': `import { createSSRApp, h, ref } from 'vue';
import { renderToString } from 'vue/server-renderer';
import { UfButton, UfInput } from '@unframed/vue';
const app = createSSRApp({ setup: () => { const name = ref('Ada'); return () => h('form', [h(UfInput, { label: 'Name', modelValue: name.value }), h(UfButton, { variant: 'primary' }, () => 'Save')]); } });
const html = await renderToString(app);
if (!html.includes('<uf-input') || !html.includes('<uf-button')) throw new Error('Unexpected server output: ' + html);
`,
    },
  );
  run('npx', ['vue-tsc', '-p', 'tsconfig.json'], dir);
  run('node', ['render.mjs'], dir);
  return `Vue ${installedVersion(dir, 'vue')}: templates type-check, server render works`;
}

// --- Angular 20.0 ----------------------------------------------------------------

function checkAngular() {
  // Compiled with a newer Angular, the package only works in Angular 20 if no
  // declaration asks for a newer linker.
  const fesm = join(repo, 'packages/angular/dist/fesm2022');
  const tooNew = [];
  for (const file of readdirSync(fesm).filter((f) => f.endsWith('.mjs'))) {
    for (const [, version] of readFileSync(join(fesm, file), 'utf8').matchAll(/minVersion: "([\d.]+)"/g)) {
      if (Number(version.split('.')[0]) > Number(OLDEST.angular.split('.')[0])) tooNew.push(`${file}: ${version}`);
    }
  }
  if (tooNew.length) throw new Error(`Declarations that need a newer Angular than ${OLDEST.angular}:\n${tooNew.join('\n')}`);

  const angular = `~${OLDEST.angular}`;
  const dir = project(
    'angular',
    {
      '@angular/common': angular,
      '@angular/compiler': angular,
      '@angular/compiler-cli': angular,
      '@angular/core': angular,
      '@angular/forms': angular,
      '@angular/platform-browser': angular,
      rxjs: '^7.8.0',
      tslib: '^2.6.0',
      typescript: '~5.8.0',
      '@unframed/angular': tarballs['@unframed/angular'],
      '@unframed/core': tarballs['@unframed/core'],
      '@unframed/tokens': tarballs['@unframed/tokens'],
    },
    {
      'tsconfig.json': JSON.stringify({
        compilerOptions: { target: 'ES2022', module: 'ES2022', moduleResolution: 'bundler', strict: true, skipLibCheck: true, outDir: 'out', declaration: false, experimentalDecorators: false, lib: ['ES2022', 'DOM', 'DOM.Iterable'] },
        angularCompilerOptions: { strictTemplates: true, strictInjectionParameters: true },
        files: ['src/app.component.ts'],
      }),
      'src/app.component.ts': `import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { UNFRAMED } from '@unframed/angular';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [FormsModule, UNFRAMED],
  template: \`
    <form>
      <uf-input label="Name" name="name" [(ngModel)]="name" required />
      <uf-checkbox name="agree" [(ngModel)]="agree">I accept the terms</uf-checkbox>
      <uf-dropdown (uf-item-select)="run($event.detail.value)">
        <uf-button slot="trigger" variant="secondary">More</uf-button>
        <uf-menu><uf-menu-item value="duplicate">Duplicate</uf-menu-item></uf-menu>
      </uf-dropdown>
      <uf-button type="submit" variant="primary" [disabled]="!agree">Save</uf-button>
    </form>
  \`,
})
export class AppComponent {
  name = '';
  agree = false;
  readonly saved = signal(false);
  run(value: string) {
    this.saved.set(value === 'duplicate');
  }
}
`,
    },
  );
  run('npx', ['ngc', '-p', 'tsconfig.json'], dir);
  return `Angular ${installedVersion(dir, '@angular/core')}: strict templates compile, no declaration needs a newer linker`;
}

function installedVersion(dir, pkg) {
  return JSON.parse(readFileSync(join(dir, 'node_modules', pkg, 'package.json'), 'utf8')).version;
}

// --- Run -------------------------------------------------------------------------

const checks = { react: checkReact, vue: checkVue, angular: checkAngular };
let failed = false;
for (const name of selected) {
  try {
    console.log(`oldest frameworks: ${checks[name]()}`);
  } catch (error) {
    failed = true;
    console.error(`oldest frameworks: ${name} failed\n${error.message}\n`);
  }
}
rmSync(work, { recursive: true, force: true });
process.exitCode = failed ? 1 : 0;
