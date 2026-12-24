#!/usr/bin/env node
/** Repository checks that need no dependencies: syntax, manifest, locales, and locale-key parity. */
import { spawnSync } from 'node:child_process'
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const failures = []

function fail(message) {
  failures.push(message)
}

function read(relativePath) {
  return readFileSync(resolve(root, relativePath), 'utf8')
}

function checkSyntax(relativePath) {
  const result = spawnSync(process.execPath, ['--check', resolve(root, relativePath)], { stdio: 'inherit' })
  if (result.error) {
    fail(`${relativePath}: ${result.error.message}`)
  } else if (result.status !== 0) {
    fail(`${relativePath}: syntax check failed`)
  } else {
    console.log(`syntax ok: ${relativePath}`)
  }
}

function readJson(relativePath) {
  try {
    return JSON.parse(read(relativePath))
  } catch (error) {
    fail(`${relativePath}: invalid JSON (${error.message})`)
    return undefined
  }
}

function listFiles(relativeDir, extension) {
  const files = []
  const walk = (relative) => {
    for (const entry of readdirSync(resolve(root, relative), { withFileTypes: true })) {
      const child = `${relative}/${entry.name}`
      if (entry.isDirectory()) walk(child)
      else if (entry.name.endsWith(extension)) files.push(child)
    }
  }
  walk(relativeDir)
  return files.sort()
}

checkSyntax('client.js')
checkSyntax('index.js')
const sourceFiles = listFiles('src', '.js')
if (sourceFiles.length === 0) fail('src: no JavaScript source modules found')
for (const sourceFile of sourceFiles) checkSyntax(sourceFile)

const packageJson = readJson('package.json')
if (packageJson === undefined) {
  console.error(failures.join('\n'))
  process.exit(1)
}

if (typeof packageJson.name !== 'string' || packageJson.name.length === 0) fail('package.json: missing name')
if (typeof packageJson.version !== 'string' || !/^\d+\.\d+\.\d+(?:-[0-9A-Za-z.-]+)?$/.test(packageJson.version)) {
  fail('package.json: version is not semver')
}
if (packageJson.dsh?.bundle?.patch !== './cordis.patch.yml') fail('package.json: dsh.bundle.patch must be ./cordis.patch.yml')
if (packageJson.dsh?.client?.platform !== 'web') fail('package.json: dsh.client.platform must be web')
if (packageJson.files === undefined || !Array.isArray(packageJson.files)) fail('package.json: files must be an array')

for (const [key, value] of Object.entries(packageJson.exports ?? {})) {
  if (typeof value !== 'string') {
    fail(`package.json: export ${key} is not a string`)
    continue
  }
  if (value.includes('*')) {
    const prefix = value.slice(0, value.indexOf('*'))
    const suffix = value.slice(value.indexOf('*') + 1)
    if (!value.includes('locale/*.json')) {
      fail(`package.json: unsupported glob export ${key} -> ${value}`)
      continue
    }
    const localeDir = resolve(root, dirname(value))
    if (!existsSync(localeDir)) fail(`package.json: export ${key} target directory missing`)
    for (const locale of ['en', 'ru', 'zh']) {
      const file = resolve(root, dirname(value), `${locale}${suffix}`)
      if (!existsSync(file)) fail(`package.json: export ${key} missing ${locale} file`)
    }
    continue
  }
  if (!existsSync(resolve(root, value))) fail(`package.json: export ${key} -> ${value} not found`)
}

const client = read('client.js')
const index = read('index.js')
if (!client.includes('window.__ModuleLoader__.load(') || !client.includes("id: 'dsh-workspace-tabs'")) {
  fail('client.js: missing the DSH browser module wrapper (run `npm run build`)')
}
for (const sourceFile of ['client.js', ...sourceFiles]) {
  const source = read(sourceFile)
  if (/from\s+['"]@deepseek-ai\//.test(source) || /require\(\s*['"]@deepseek-ai\//.test(source)) {
    fail(`${sourceFile}: must not import internal @deepseek-ai packages`)
  }
}
if (!/export\s+const\s+Config\b/.test(index)) fail('index.js: missing exported Config')
if (!/export\s+function\s+apply\b/.test(index)) fail('index.js: missing exported apply')

const dictionaries = {}
for (const name of ['en', 'ru', 'zh']) {
  const localeFile = `src/locales/${name}.js`
  if (!existsSync(resolve(root, localeFile))) {
    fail(`${localeFile}: dictionary file not found`)
    continue
  }
  const module = await import(pathToFileURL(resolve(root, localeFile)).href)
  dictionaries[name] = new Set(Object.keys(module[name] ?? {}))
  if (dictionaries[name].size === 0) fail(`${localeFile}: dictionary ${name} not found`)
}
const usedKeys = new Set()
for (const sourceFile of sourceFiles) {
  if (sourceFile.startsWith('src/locales/')) continue
  for (const match of read(sourceFile).matchAll(/\bt\('([^']+)'/g)) usedKeys.add(match[1])
}
for (const [name, keys] of Object.entries(dictionaries)) {
  const missing = [...usedKeys].filter(key => !keys.has(key))
  const extra = [...keys].filter(key => !usedKeys.has(key))
  if (missing.length > 0) fail(`src/locales/${name}.js: dictionary is missing keys: ${missing.join(', ')}`)
  if (extra.length > 0) fail(`src/locales/${name}.js: dictionary has unused keys: ${extra.join(', ')}`)
}

for (const locale of ['en', 'ru', 'zh']) {
  const meta = readJson(`locale/${locale}.json`)
  if (meta === undefined) continue
  if (typeof meta.meta?.title !== 'string' || meta.meta.title.length === 0) fail(`locale/${locale}.json: missing meta.title`)
  if (typeof meta.meta?.description !== 'string' || meta.meta.description.length === 0) fail(`locale/${locale}.json: missing meta.description`)
  if (typeof meta.meta?.detail !== 'string') {
    fail(`locale/${locale}.json: missing meta.detail`)
  } else if (!existsSync(resolve(root, meta.meta.detail))) {
    fail(`locale/${locale}.json: meta.detail file not found: ${meta.meta.detail}`)
  }
}

const icon = resolve(root, 'icon.svg')
if (!existsSync(icon)) {
  fail('icon.svg: missing')
} else if (statSync(icon).size > 256 * 1024) {
  fail('icon.svg: larger than 256 KiB')
}

const changelog = existsSync(resolve(root, 'CHANGELOG.md')) ? read('CHANGELOG.md') : undefined
if (changelog === undefined) fail('CHANGELOG.md: missing')
else if (typeof packageJson.version === 'string' && !changelog.includes(`[${packageJson.version}]`)) {
  fail(`CHANGELOG.md: no section for version ${packageJson.version}`)
}

if (failures.length > 0) {
  console.error(`check failed (${failures.length}):`)
  for (const failure of failures) console.error(`- ${failure}`)
  process.exit(1)
}
console.log(`check passed: ${packageJson.name}@${packageJson.version}`)
