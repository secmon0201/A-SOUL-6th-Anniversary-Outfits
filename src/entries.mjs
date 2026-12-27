// 网页与 GitHub 单图索引共用一份文件清单。更换预览图不影响文件编号和分享链接。
export function buildIndex(data) {
  const entries = []
  const cast = ['B', 'D', 'E']
  for (const c of cast) {
    const a = data.people[c]
    const add = (key, type, title, file, size, thumb) =>
      entries.push({ key, c, type, title, file, size, thumb: thumb || file })
    for (const dir of data.order) {
      const key = c + dir
      add(key, 'F', data.dirs[dir], data.files[key], '887 × 1774')
    }
    data.moods.forEach((name, i) => {
      const key = c + 'X' + (i + 1)
      add(key, 'X', name, data.files[key], '1122 × 1402')
    })
    a.items.forEach(([name], i) => {
      const key = c + 'P' + (i + 1)
      const f = data.files[key]
      add(key, 'P', name, f, '1254 × 1254')
      add(c + 'M' + (i + 1), 'M', name + ' · 留边', '独立配件/' + f.split('/').pop(), '1600 × 1600', f)
    })
    add(c + 'S', 'S', '设定整板', '整板/' + a.name + '_设定整板.png', '3200 × 1800')
  }
  ;['四视图', '表情', '配件'].forEach((label, i) => {
    const file = '整板/三人_' + label + '总览.png'
    entries.push({
      key: 'TS' + i,
      c: 'T',
      type: 'S',
      title: label + '总览',
      file,
      thumb: 'preview/TS' + i + '.webp',
      size: '2880 × ' + [4184, 2024, 2384][i],
    })
  })
  return entries
}
