#!/usr/bin/env node
/**
 * Bundles src/ into the single browser file client.js.
 *
 * DSH loads a client plugin through window.__ModuleLoader__.load(), so the
 * esbuild IIFE bundle is wrapped in the loader call and its factory receives
 * the loader's require(). React stays external and is resolved by that require.
 *
 * Usage:
 *   node scripts/build.mjs          rebuild client.js
 *   node scripts/build.mjs --check  verify that client.js matches src/
 */
import { spawnSync } from 'node:child_process'
import { existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { createRequire } from 'node:module'
import { tmpdir } from 'node:os'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const target = resolve(root, 'client.js')
const checkOnly = process.argv.includes('--check')
const require = createRequire(import.meta.url)

function fail(message) {
  console.error(message)
  process.exit(1)
}

function esbuildCliPath() {
  let packageJson
  try {
    packageJson = require.resolve('esbuild/package.json')
  } catch {
    fail('esbuild is not installed. Run `npm install` first.')
  }
  return join(dirname(packageJson), 'bin', 'esbuild')
}

const HEADER = [
  '/*',
  ' * Generated file — do not edit directly.',
  ' * Source lives in src/. Rebuild with `npm run build`.',
  ' */',
  "window.__ModuleLoader__.load({",
  "  id: 'dsh-workspace-tabs',",
  '  factory(require) {',
].join('\n')

const FOOTER = [
  '    return DshWorkspaceTabs.default',
  '  },',
  '})',
  '',
].join('\n')

function runEsbuild(cli) {
  const tempDir = mkdtempSync(join(tmpdir(), 'dsh-workspace-tabs-'))
  const rawBundle = join(tempDir, 'client.iife.js')
  try {
    const esbuildArgs = [
      'src/main.js',
      '--bundle',
      '--format=iife',
      '--global-name=DshWorkspaceTabs',
      '--platform=browser',
      '--target=es2022',
      '--external:react',
      '--loader:.css=text',
      '--charset=utf8',
      '--keep-names',
      '--log-level=warning',
      `--outfile=${rawBundle}`,
    ]
    // On Windows the esbuild bin is a Node launcher script; on Linux/macOS it
    // is the native executable itself, so it must be spawned directly.
    const result = process.platform === 'win32'
      ? spawnSync(process.execPath, [cli, ...esbuildArgs], { cwd: root, stdio: 'inherit' })
      : spawnSync(cli, esbuildArgs, { cwd: root, stdio: 'inherit' })
    if (result.error) throw result.error
    if (result.status !== 0) return undefined
    return readFileSync(rawBundle, 'utf8')
  } finally {
    rmSync(tempDir, { recursive: true, force: true })
  }
}

const raw = runEsbuild(esbuildCliPath())
if (raw === undefined) process.exit(1)

const bundle = raw.replace(/\r\n/g, '\n').replace(/\n$/, '')
const output = `${HEADER}\n${bundle}\n${FOOTER}`
const current = existsSync(target) ? readFileSync(target, 'utf8').replace(/\r\n/g, '\n') : undefined

const stats = `${(Buffer.byteLength(output) / 1024).toFixed(1)} KiB, ${output.split('\n').length - 1} lines`

if (checkOnly) {
  if (current !== output) {
    fail('client.js is out of date with src/. Run `npm run build` and commit the regenerated client.js.')
  }
  console.log(`client.js is up to date (${stats})`)
} else {
  writeFileSync(target, output, 'utf8')
  console.log(`${current === output ? 'client.js is up to date' : 'built client.js'} (${stats})`)
}
