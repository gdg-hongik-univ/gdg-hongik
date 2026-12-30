import { existsSync, readFileSync, readdirSync } from 'node:fs'
import { extname, join } from 'node:path'
import { gzipSync } from 'node:zlib'

const apps = [
  { name: 'Landing', directory: 'apps/landing' },
  { name: 'WOWGLE', directory: 'apps/wowgle' },
]
const assetTypes = [
  { label: 'JS', extension: '.js' },
  { label: 'CSS', extension: '.css' },
]
const formatSize = (bytes) => (bytes === undefined ? '—' : `${(bytes / 1024).toFixed(2)} KiB`)

function readSizes(root, directory) {
  if (!root) return

  const app = join(root, directory)
  const totals = Object.fromEntries(
    assetTypes.map(({ extension }) => [extension, { originalBytes: 0, gzipBytes: 0 }]),
  )
  if (!existsSync(join(app, 'package.json'))) return totals

  const dist = join(app, 'dist')
  if (!existsSync(dist)) return

  for (const entry of readdirSync(dist, { recursive: true, withFileTypes: true })) {
    const size = totals[extname(entry.name)]
    if (!entry.isFile() || !size) continue

    const contents = readFileSync(join(entry.parentPath, entry.name))
    size.originalBytes += contents.length
    size.gzipBytes += gzipSync(contents).length
  }

  return totals
}

function comparisonCells(baseBytes, prBytes) {
  const sizes = [formatSize(baseBytes), formatSize(prBytes)]
  if (baseBytes === undefined || prBytes === undefined) return [...sizes, '—']

  const delta = prBytes - baseBytes
  const deltaSize = Math.abs(delta) < 1024 / 100 ? `${delta} B` : formatSize(delta)
  return [...sizes, delta > 0 ? `+${deltaSize}` : deltaSize]
}

const baseDirectory = process.env.BUNDLE_BASE_DIR
const summary = [
  '### Bundle sizes',
  '',
  '| App | Asset type | Base original | PR original | Δ original | Base gzip | PR gzip | Δ gzip |',
  '| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: |',
]

for (const { name, directory } of apps) {
  const baseSizes = readSizes(baseDirectory, directory)
  const prSizes = readSizes('.', directory)

  for (const { label, extension } of assetTypes) {
    const base = baseSizes?.[extension]
    const pr = prSizes?.[extension]
    const original = comparisonCells(base?.originalBytes, pr?.originalBytes)
    const gzip = comparisonCells(base?.gzipBytes, pr?.gzipBytes)
    summary.push(`| ${[name, label, ...original, ...gzip].join(' | ')} |`)
  }
}

if (!baseDirectory) {
  summary.push(
    '',
    'Base build unavailable. Check the **Build base revision for bundle comparison** step.',
  )
}

console.log(summary.join('\n'))
