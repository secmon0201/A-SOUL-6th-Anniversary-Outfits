import assert from 'node:assert/strict'
import { readFileSync, statSync } from 'node:fs'
import { createHash } from 'node:crypto'
import { basename, resolve } from 'node:path'
import { Script } from 'node:vm'
import { fileGuide } from './guide.mjs'
import { data, read, render, root } from './build.mjs'

assert.ok(read('index.html') === render(), '入口与源码不一致，请先运行 node tools/build.mjs')
new Script(read('src/catalog.js') + '\n' + read('src/app.js'))
assert.equal(read('docs/图稿索引.md'), fileGuide(data), '索引不同步，请先运行 node tools/build.mjs')
const images = new Set()
const digests = new Set()
const ids = new Set(data.refs.map((r) => r.id))

function image(file, expectedSize) {
  assert.ok(file && !file.includes('..') && !/[:\\]/.test(file) && !file.startsWith('/'), file)
  const buf = readFileSync(resolve(root, file))
  if (file.endsWith('.png')) {
    assert.equal(buf.subarray(0, 8).toString('hex'), '89504e470d0a1a0a', file)
    if (expectedSize) assert.deepEqual([buf.readUInt32BE(16), buf.readUInt32BE(20)], expectedSize, file)
    if (file.startsWith('图稿/') || file.startsWith('独立配件/')) {
      assert.equal(buf[25], 6, 'PNG 需要 RGBA 通道 ' + file)
    }
  } else {
    assert.match(file, /\.webp$/)
    assert.equal(buf.toString('ascii', 8, 12), 'WEBP', file)
    assert.equal(buf.readUInt32LE(4) + 8, buf.length, file)
  }
  images.add(file)
  return createHash('sha256').update(buf).digest('hex')
}

assert.equal(ids.size, 41)
assert.equal(data.refs.length, ids.size)
for (const r of data.refs) {
  assert.equal(image(r.file), r.sum, r.id)
  image('参考/' + r.id + '.webp')
}
assert.equal(data.details.length, 30)
assert.equal(data.inset.length, 6)
for (const row of data.details) {
  assert.ok(data.files[row.design.id], row.code)
  image(row.design.out)
}
for (const part of [...data.details.map((d) => d.source), ...data.inset]) {
  const ref = data.refs.find((r) => r.id === part.id)
  const [x, y, w, h] = part.rect
  assert.ok(ref && x >= 0 && y >= 0 && w > 0 && h > 0 && x + w <= ref.w && y + h <= ref.h, part.out)
  image(part.out)
}
for (const k of ['D', 'E', 'B']) {
  const person = data.people[k]
  assert.equal(data.details.filter((d) => d.code.startsWith(k)).length, 10)
  assert.equal(person.items.length, 4)
  assert.equal(person.colors.length, 6)
  for (const id of [...person.refs, ...person.show, ...person.items.map((a) => a[1])]) {
    assert.ok(ids.has(id), id)
  }
  image('参考/' + k + '-nav.webp')
  image('整板/' + person.name + '_设定整板.png', [3200, 1800])
  for (const v of ['F', 'L', 'R', 'B']) {
    assert.ok(data.notes[k + v])
    digests.add(image(data.files[k + v], [887, 1774]))
    image(data.hand[k + v])
  }
  for (let i = 1; i <= 6; i++) digests.add(image(data.files[k + 'X' + i], [1122, 1402]))
  for (let i = 1; i <= 4; i++) {
    const f = data.files[k + 'P' + i]
    digests.add(image(f, [1254, 1254]))
    image('独立配件/' + basename(f), [1600, 1600])
    assert.ok(images.has(person.items[i - 1][3]))
  }
}
for (const [key, h] of [
  ['四视图', 4184],
  ['表情', 2024],
  ['配件', 2384],
]) {
  image('整板/三人_' + key + '总览.png', [2880, h])
}
for (const [file, mini] of Object.entries(data.thumbs)) {
  assert.ok(images.has(file), file)
  image(mini)
}
assert.equal(Object.keys(data.files).length, 42)
assert.equal(digests.size, 42)
assert.equal(images.size, 268)

// 从任意视图进入时，都要能看到固定页眉内的仓库与整册下载。
const mast = render().match(/<header>([\s\S]+?)<\/header>/)[1]
const project = 'https://github.com/secmon0201/A-SOUL-6th-Anniversary-Outfits'
for (const [action, target] of [
  ['repo-link', project],
  ['zip-link', project + '/archive/refs/heads/main.zip'],
]) {
  const matches = [...mast.matchAll(/<a\b[^>]+>/g)].filter((x) =>
    x[0].includes('class="' + action + '"'),
  )
  assert.equal(matches.length, 1, action)
  assert.ok(matches[0][0].includes('href="' + target + '"'), target)
}

// 检查可下载目录和图片链接，避免误将预览图当成原图。
for (const i of [0, 1, 2]) image('preview/TS' + i + '.webp')
assert.equal(data.catalog.length, 60)
const keys = new Set()
const paths = new Set()
for (const entry of data.catalog) {
  assert(!keys.has(entry.key) && !ids.has(entry.key), entry.key)
  assert(!paths.has(entry.file), entry.file)
  assert.ok(images.has(entry.file) && entry.file.endsWith('.png'), entry.file)
  const thumbnail = data.thumbs[entry.thumb] || entry.thumb
  assert.ok(images.has(thumbnail) && thumbnail.endsWith('.webp'), thumbnail)
  const file = readFileSync(resolve(root, entry.file))
  assert.equal(file.readUInt32BE(16) + ' × ' + file.readUInt32BE(20), entry.size)
  keys.add(entry.key)
  paths.add(entry.file)
}
for (const id of ['B13', 'D10', 'E07']) assert.ok(ids.has(id))
const home = read('README.md')
const guide = fileGuide(data)
assert.equal((guide.match(/#img-/g) || []).length, 60)
assert.equal(Object.keys(data.packs).length, 6)
for (const [id, pack] of Object.entries(data.packs)) {
  const rows = data.catalog.filter((e) =>
    id === 'extras'
      ? e.type === 'M'
      : id === 'sheets'
        ? e.type === 'S'
        : (id === 'all' || e.c === id) && ['F', 'X', 'P'].includes(e.type),
  )
  assert.equal(rows.length, pack.count, id)
  const bytes = rows.reduce((acc, e) => acc + readFileSync(resolve(root, e.file)).length, 0)
  assert(Math.abs(bytes / 1e6 - pack.mb) < 0.06, pack.file)
  const url = project + '/releases/download/v' + data.imagePackVersion + '/' + pack.file
  assert.ok(home.includes(url) && guide.includes(url), url)
}
for (const relative of ['README.md', 'NOTICE.md', 'docs/图稿索引.md', 'docs/校对说明.md']) {
  const src = read(relative)
  for (const [, link, picture] of src.matchAll(/\]\(([^)]+)\)|<img src="([^"]+)"/g)) {
    const ref = link || picture
    if (!ref || ref.startsWith('#') || ref.startsWith('https://')) continue
    const entry = statSync(resolve(root, relative, '..', decodeURIComponent(ref.split('#')[0])))
    assert.ok(entry.isFile() || entry.isDirectory(), ref)
  }
}
assert.equal(images.size, 271)
assert.equal(readFileSync(resolve(root, 'docs/title.jpg')).readUInt16BE(0), 0xffd8)
console.log('通过 · 42 张透明图稿 · 41 张截图 · 30 组对照 · 6 张整板 · 60 条单图链接 · 6 个图片分包')
