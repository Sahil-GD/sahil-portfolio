import sharp from 'sharp'
import { readdirSync, statSync } from 'node:fs'
import { join, extname, basename, dirname } from 'node:path'

const ROOT = 'src/assets/projects'
const MAX_WIDTH = 1800
const QUALITY = 82

function walk(dir) {
  const out = []
  for (const entry of readdirSync(dir)) {
    const full = join(dir, entry)
    if (statSync(full).isDirectory()) out.push(...walk(full))
    else out.push(full)
  }
  return out
}

const files = walk(ROOT).filter((f) =>
  ['.png', '.jpg', '.jpeg'].includes(extname(f).toLowerCase()),
)

let totalBefore = 0
let totalAfter = 0

for (const file of files) {
  const before = statSync(file).size
  const outPath = join(dirname(file), basename(file, extname(file)) + '.webp')

  const img = sharp(file)
  const meta = await img.metadata()
  const resize = meta.width > MAX_WIDTH ? { width: MAX_WIDTH } : null

  await img
    .resize(resize)
    .webp({ quality: QUALITY })
    .toFile(outPath)

  const after = statSync(outPath).size
  totalBefore += before
  totalAfter += after
  console.log(
    `${file} -> ${outPath}  ${(before / 1024).toFixed(0)}KB -> ${(after / 1024).toFixed(0)}KB`,
  )
}

console.log(
  `\nTotal: ${(totalBefore / 1024 / 1024).toFixed(2)}MB -> ${(totalAfter / 1024 / 1024).toFixed(2)}MB`,
)
