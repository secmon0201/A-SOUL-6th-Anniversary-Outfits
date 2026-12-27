// 在 GitHub 中可按文件名进入原图，也可以按图号直达网页的图像查看器。
const site = 'https://secmon0201.github.io/A-SOUL-6th-Anniversary-Outfits/'
const release = 'https://github.com/secmon0201/A-SOUL-6th-Anniversary-Outfits/releases/download/v'
const local = (f) => '../' + f.replaceAll(' ', '%20')
const sections = { F: '全身四视图', X: '表情', P: '配件原图', M: '留边配件', S: '设定板' }
const frame = { F: 80, X: 88, P: 92, M: 92, S: 160 }

export function fileGuide(data) {
  const zip = (k) => release + data.imagePackVersion + '/' + data.packs[k].file
  const people = ['B', 'D', 'E']
  const guide = [
    '# A-SOUL六周年装扮 · 图稿索引',
    '',
    '[回到下载首页](../README.md)　·　[打开单张取图](' +
      site +
      '#download-all)　·　[三人原图 ZIP](' +
      zip('all') +
      ')',
    '',
    '点文件名查看 GitHub 的 PNG，点图号在图册中放大、换底色或保存原图。图片列为缩略图。视角的左右以角色本人为准。',
    '',
    '每人 14 张原图，合计 42 张。另列 12 张透明留边配件和 6 张设定板。非官方同人图稿，AI 生成的细节可能存在错误与瑕疵。[素材说明](../NOTICE.md)',
    '',
    '[贝拉](#贝拉)　·　[嘉然](#嘉然)　·　[乃琳](#乃琳)　·　[留边配件](#留边配件)　·　[高清整板](#高清整板)',
    '',
  ]
  for (const c of [...people, 'extras', 'sheets']) {
    const one = people.includes(c)
    const heading = one ? data.people[c].name : c === 'extras' ? '留边配件' : '高清整板'
    const items = data.catalog.filter((e) =>
      one ? e.c === c && ['F', 'X', 'P'].includes(e.type) : e.type === (c === 'extras' ? 'M' : 'S'),
    )
    guide.push(
      '## ' + heading,
      '',
      '[下载 ' +
        items.length +
        ' 张 PNG 的 ZIP](' +
        zip(c) +
        ')　·　[在网页里选图](' +
        site +
        '#download-' +
        (one ? c : c === 'extras' ? 'all-M' : 'all-S') +
        ')',
      '',
      '| 预览 | 图号 | 图稿 | 像素 |',
      '| :---: | --- | --- | --- |',
    )
    for (const e of items) {
      const thumb = data.thumbs[e.thumb] || e.thumb
      const file = e.file.split('/').pop()
      const label = (data.people[e.c]?.name || '三人') + ' · ' + e.title
      const tag = '<img src="' + local(thumb) + '" width="' + frame[e.type] + '" alt="' + label + '">'
      guide.push(
        '| ' +
          tag +
          ' | [' +
          e.key +
          '](' +
          site +
          '#img-' +
          e.key +
          ') | ' +
          sections[e.type] +
          '<br>[' +
          file +
          '](' +
          local(e.file) +
          ') | ' +
          e.size +
          ' |',
      )
    }
    guide.push('')
  }
  return guide.join('\n')
}
