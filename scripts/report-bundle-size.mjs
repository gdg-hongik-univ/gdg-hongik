import { existsSync, readFileSync, readdirSync } from 'node:fs'
import { extname, join, relative } from 'node:path'
import { gzipSync } from 'node:zlib'

const apps = [
  { name: 'Landing', directory: 'apps/landing' },
  { name: 'WOWGLE', directory: 'apps/wowgle' },
]
const assetTypes = [
  { label: 'JS', extension: '.js' },
  { label: 'CSS', extension: '.css' },
]
const chunkWarningLimitKb = 500

function readSizes(root, directory) {
  if (!root) return

  const app = join(root, directory)
  const totals = Object.fromEntries(
    assetTypes.map(({ extension }) => [extension, { originalBytes: 0, gzipBytes: 0 }]),
  )
  const sizes = { totals, largestJsChunkBytes: 0, oversizedJsChunks: 0 }
  if (!existsSync(join(app, 'package.json'))) return sizes

  const dist = join(app, 'dist')
  if (!existsSync(dist)) return

  for (const entry of readdirSync(dist, { recursive: true, withFileTypes: true })) {
    const extension = extname(entry.name)
    const size = totals[extension]
    if (!entry.isFile() || !size) continue

    const file = join(entry.parentPath, entry.name)
    const contents = readFileSync(file)
    size.originalBytes += contents.length
    size.gzipBytes += gzipSync(contents).length

    if (extension === '.js' && !existsSync(join(app, 'public', relative(dist, file)))) {
      sizes.largestJsChunkBytes = Math.max(sizes.largestJsChunkBytes, contents.length)
      if (contents.length > chunkWarningLimitKb * 1000) sizes.oversizedJsChunks += 1
    }
  }

  return sizes
}

function comparisonCells(baseBytes, prBytes, { unit = 'KiB', bytesPerUnit = 1024 } = {}) {
  const formatSize = (bytes) =>
    bytes === undefined ? '—' : `${(bytes / bytesPerUnit).toFixed(2)} ${unit}`
  const sizes = [formatSize(baseBytes), formatSize(prBytes)]
  if (baseBytes === undefined || prBytes === undefined) return [...sizes, '—']

  const delta = prBytes - baseBytes
  const deltaSize = Math.abs(delta) < bytesPerUnit / 100 ? `${delta} B` : formatSize(delta)
  return [...sizes, delta > 0 ? `+${deltaSize}` : deltaSize]
}

const baseDirectory = process.env.BUNDLE_BASE_DIR
const summary = [
  '### Bundle sizes',
  '',
  '| App | Asset type | Base original | PR original | Δ original | Base gzip | PR gzip | Δ gzip |',
  '| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: |',
]
const chunkSummary = [
  '',
  '### JS chunk sizes before gzip',
  '',
  `| App | Base largest | PR largest | Δ largest | Base chunks > ${chunkWarningLimitKb} kB | PR chunks > ${chunkWarningLimitKb} kB |`,
  '| --- | ---: | ---: | ---: | ---: | ---: |',
]

for (const { name, directory } of apps) {
  const baseSizes = readSizes(baseDirectory, directory)
  const prSizes = readSizes('.', directory)

  for (const { label, extension } of assetTypes) {
    const base = baseSizes?.totals[extension]
    const pr = prSizes?.totals[extension]
    const original = comparisonCells(base?.originalBytes, pr?.originalBytes)
    const gzip = comparisonCells(base?.gzipBytes, pr?.gzipBytes)
    summary.push(`| ${[name, label, ...original, ...gzip].join(' | ')} |`)
  }

  const largest = comparisonCells(baseSizes?.largestJsChunkBytes, prSizes?.largestJsChunkBytes, {
    unit: 'kB',
    bytesPerUnit: 1000,
  })
  const baseWarnings = baseSizes?.oversizedJsChunks ?? '—'
  const prWarnings = prSizes?.oversizedJsChunks ?? '—'
  chunkSummary.push(`| ${[name, ...largest, baseWarnings, prWarnings].join(' | ')} |`)
}

summary.push(...chunkSummary)

if (!baseDirectory) {
  summary.push(
    '',
    'Base build unavailable. Check the **Build base revision for bundle comparison** step.',
  )
}

console.log(summary.join('\n'))
