#!/usr/bin/env node
import { cpSync, mkdirSync, existsSync } from 'node:fs'
import { join, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = dirname(fileURLToPath(import.meta.url))
const target = process.argv[2]

if (!target) {
  console.error('Usage: copy-assets <target-dir>')
  process.exit(1)
}

mkdirSync(join(target, 'fonts'), { recursive: true })
mkdirSync(join(target, 'images'), { recursive: true })

const fontsSource = join(__dirname, 'assets', 'fonts')
const imagesSource = join(__dirname, 'assets', 'images')

if (existsSync(fontsSource)) {
  cpSync(fontsSource, join(target, 'fonts'), { recursive: true })
}
if (existsSync(imagesSource)) {
  cpSync(imagesSource, join(target, 'images'), { recursive: true })
}

console.log(`Assets copied to ${target}`)
