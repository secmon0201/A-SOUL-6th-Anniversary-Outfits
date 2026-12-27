import assert from 'node:assert/strict'
import { readFileSync, writeFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { resolve } from 'node:path'
import { buildIndex } from '../src/entries.mjs'
import { fileGuide } from './guide.mjs'

export const root = fileURLToPath(new URL('../', import.meta.url))
export const read = (file) => readFileSync(resolve(root, file), 'utf8').replaceAll('\r\n', '\n')
const { version, imagePackVersion } = JSON.parse(read('package.json'))
export const data = {
  ...JSON.parse(read('src/gallery.json')),
  packs: JSON.parse(read('src/packs.json')),
  version,
  imagePackVersion,
}

data.catalog = buildIndex(data)

// 静态入口内嵌代码与数据，兼容无服务器的 file:// 访问。
export function render() {
  const parts = {
    STYLE: read('src/style.css').trim(),
    APP: ['catalog', 'app'].map((name) => read('src/' + name + '.js').trim()).join('\n\n'),
    DATA: JSON.stringify(data).replaceAll('<', '\\u003c'),
  }
  const template = read('src/template.html')
  for (const name of Object.keys(parts)) {
    assert.equal(template.split('__' + name + '__').length, 2, '模板占位符应出现一次 ' + name)
  }
  return template.replace(/__(STYLE|APP|DATA)__/g, (_, name) => parts[name]).trimEnd() + '\n'
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  writeFileSync(resolve(root, 'index.html'), render())
  writeFileSync(resolve(root, 'docs/图稿索引.md'), fileGuide(data))
  console.log('已生成 A-SOUL六周年装扮 · index.html 与图稿索引')
}
