// 图片分包和网页分别记录版本。只更新浏览体验时不必让大家重新下载原图。
const repository = 'https://github.com/secmon0201/A-SOUL-6th-Anniversary-Outfits'
const publicAlbum = 'https://secmon0201.github.io/A-SOUL-6th-Anniversary-Outfits/'
const cast = ['B', 'D', 'E']
// 人物封面沿用投稿封面，表情精选和各人的首张表情跟随短片。
const coverArt = { B: 'BX1', D: 'DX3', E: 'EX2' }
const featuredArt = { ...coverArt, E: 'EX6' }
function faceOrder(c) {
  const first = Number(featuredArt[c].at(-1)) - 1
  return [first, ...data.moods.map((_, i) => i).filter((i) => i !== first)]
}
const offline = location.protocol === 'file:'
const downIcon =
  '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v12M7 10l5 5 5-5M4 15v5h16v-5"/></svg>'
const packURL = (key) =>
  repository + '/releases/download/v' + data.imagePackVersion + '/' + data.packs[key].file
const packLink = (key, text, cls = 'per-role') => {
  const pkg = data.packs[key]
  const label = '下载' + pkg.label + ' · ' + pkg.count + ' 张 PNG（ZIP，' + pkg.mb + ' MB）'
  return (
    '<a class="' +
    cls +
    '" data-pack="' +
    key +
    '" href="' +
    packURL(key) +
    '" aria-label="' +
    label +
    '" title="' +
    label +
    '" rel="noreferrer">' +
    downIcon +
    text +
    '</a>'
  )
}

function downloadCaption(c) {
  const who = people[c]
  return (
    '<div class="trio-caption"><a href="#' +
    c +
    '">' +
    who.name +
    '<i>' +
    who.en +
    ' ↗</i><small>' +
    who.title +
    '</small></a>' +
    packLink(c, '14 张 ZIP') +
    '</div>'
  )
}

// 此处是短片里的同一处特写。贝拉用 B13 观看完整兔耳，详细页 BK01 保留 B08。
function stageMatch() {
  const hats = {
    B: ['B13', 463, 21, 468, '两只兔耳，一竖一折'],
    D: ['D10', 410, 1, 391, '粉青相间的鼓身，帽顶一根白羽'],
    E: ['E07', 336, 0, 551, '帽檐上方绕着一圈金色木马'],
  }
  const cards = cast
    .map((c) => {
      const a = people[c]
      const [id, x, y, side, caption] = hats[c]
      const shot = refs.find((r) => r.id === id)
      const cap = a.items[0][0]
      const pos =
        'left:' +
        (-100 * x) / side +
        '%;top:' +
        (-100 * y) / side +
        '%;width:' +
        (100 * shot.w) / side +
        '%'
      const stageTitle = a.name + ' · ' + id + ' 舞台截图'
      return (
        '<article class="origin-card" ' +
        attr(c) +
        '><div class="hat-images">' +
        '<button class="photo crop" data-group="hats" data-title="' +
        stageTitle +
        '" data-img="' +
        shot.file +
        '" aria-label="打开' +
        stageTitle +
        '"><img loading="lazy" style="' +
        pos +
        '" src="' +
        shot.file +
        '" alt="' +
        stageTitle +
        '"><span>舞台 ' +
        id +
        '</span></button>' +
        pic(
          files[c + 'P1'],
          a.name + ' · ' + cap,
          'drawing',
          files[c + 'P1'],
          '<span>配件稿</span>',
          'hats',
        ) +
        '</div><div class="origin-text"><h3>' +
        a.name +
        ' · ' +
        cap +
        '</h3><p>' +
        caption +
        '</p><a href="#' +
        c +
        '-detail">看' +
        a.name +
        '的 10 处细节 →</a></div></article>'
      )
    })
    .join('')
  return section(
    'source',
    '01',
    '从舞台到图稿',
    '点左图看完整截图，点右图可放大并保存透明 PNG。',
    '<div class="origin-grid">' +
      cards +
      '</div>' +
      '<p class="fineprint">图稿由 ChatGPT Image 参考舞台截图生成。遮挡处含推测补画，可能存在错误与瑕疵，请以官方展示为准。</p>',
  )
}

const { catalog } = data
const kinds = { all: '原图', F: '四视图', X: '表情', P: '配件', M: '留边配件', S: '整板' }
const commonName = (e) => (data.people[e.c]?.name || '三人') + ' · ' + e.title
function hashKey(src) {
  return catalog.find((e) => e.file === src)?.key || data.refs.find((r) => r.file === src)?.id
}
function shelfOptions(who, kind) {
  return { who: cast.includes(who) ? who : 'all', kind: Object.hasOwn(kinds, kind) ? kind : 'all' }
}
function shelfURL(who, kind) {
  return '#download-' + who + (kind === 'all' ? '' : '-' + kind)
}
function forRole(who) {
  const single = cast.includes(who)
  return (
    '<div class="person-tools">' +
    (single ? packLink(who, '打包 14 张 PNG') : '') +
    '<a class="shelf-shortcut" href="' +
    shelfURL(who, 'all') +
    '">挑选单张 →</a></div>'
  )
}
function downloadTile(e) {
  const name = commonName(e)
  return (
    '<article class="asset asset-' +
    e.type +
    '" ' +
    (people[e.c] ? attr(e.c) : '') +
    '>' +
    pic(e.file, name, 'asset-image', e.thumb, '', 'download') +
    '<div><div class="asset-label"><strong>' +
    name +
    '</strong><small>' +
    e.size +
    '</small></div>' +
    '<a download href="' +
    e.file +
    '" title="直接保存 ' +
    name +
    '" aria-label="下载' +
    name +
    ' PNG">' +
    downIcon +
    ' PNG</a></div></article>'
  )
}
function tileList(who, kind, text = '') {
  const words = text.toLowerCase().trim().split(/\s+/)
  return catalog.filter(
    (e) =>
      (who === 'all' || e.c === who) &&
      (kind === 'all' ? 'FXP'.includes(e.type) : e.type === kind) &&
      words.every((q) =>
        [commonName(e), people[e.c]?.en, kinds[e.type], e.key, e.file]
          .join(' ')
          .toLowerCase()
          .includes(q),
      ),
  )
}
function refreshShelf() {
  const who = $('[data-who][aria-pressed="true"]').dataset.who
  const kind = $('[data-kindfilter][aria-pressed="true"]').dataset.kindfilter
  const items = tileList(who, kind, $('#pick').value)
  $('#found').textContent = items.length + ' 张'
  $('#pick-list').classList.toggle('sheets', kind === 'S')
  $('#pick-list').innerHTML = items.length
    ? items.map(downloadTile).join('')
    : '<div class="zero">没有找到匹配的图片。<button data-reset>清除筛选</button></div>'
  $('#pick-hint').textContent =
    kind === 'M'
      ? '1600 × 1600，四周留有透明边距。'
      : kind === 'S'
        ? '个人设定板与三人总览。选择「三人」可查看全部 6 张。'
        : '原图包括四视图、表情和配件。点击图片可放大。'
}
function changeShelf(el) {
  const key = el.dataset.who ? 'who' : 'kindfilter'
  $$('[data-' + key + ']').forEach((t) => t.setAttribute('aria-pressed', t === el))
  const who = $('[data-who][aria-pressed="true"]').dataset.who
  const kind = $('[data-kindfilter][aria-pressed="true"]').dataset.kindfilter
  history.replaceState(null, '', shelfURL(who, kind))
  refreshShelf()
}
function downloadPage(who, kind) {
  const packRow = cast
    .map((c) => {
      const p = people[c]
      return (
        '<article class="pick-pack" ' +
        attr(c) +
        '><img src="' +
        preview(files[coverArt[c]]) +
        '" alt=""><div><h3>' +
        p.name +
        '<i>' +
        p.en +
        '</i></h3><p><span>14 张 PNG</span> <span>· ' +
        data.packs[c].mb +
        ' MB</span></p>' +
        packLink(c, '下载 ZIP') +
        '<a class="pick-one" href="#download-' +
        c +
        '">选单张 →</a></div></article>'
      )
    })
    .join('')
  const sets = ['all', 'sheets', 'extras']
    .map((key) => {
      const pkg = data.packs[key]
      return packLink(
        key,
        '<span>' +
          pkg.label +
          '<small>' +
          pkg.count +
          ' 张 · ' +
          pkg.mb +
          ' MB</small></span><b>ZIP</b>',
        'collection',
      )
    })
    .join('')
  return (
    title(
      '下载中心',
      '',
      '完整图册、图片分包和单张 PNG',
      '<a href="' +
        repository +
        '/blob/main/docs/%E5%9B%BE%E7%A8%BF%E7%B4%A2%E5%BC%95.md" target="_blank" rel="noreferrer">GitHub 文件索引 ↗</a>',
    ) +
    '<div class="get-main"><div><h2>' +
    (offline ? '正在浏览本地图册' : '保存整本图册') +
    '</h2><p>' +
    (offline
      ? '单张图片可以直接离线保存。重新下载 ZIP 或访问 GitHub 需联网。'
      : '包含网页、全部 PNG、41 张舞台截图和 30 组细节对照。完整解压后，双击 <strong>index.html</strong>，无需联网。') +
    '</p></div><a class="all-zip" href="' +
    repository +
    '/archive/refs/heads/main.zip" rel="noreferrer">' +
    downIcon +
    ' 完整图册 ZIP <span>约 119 MB</span></a></div>' +
    '<h2 class="group-title">只下载图片 <small>每人 4 个视角、6 张表情、4 件配件</small></h2>' +
    '<div class="pack-grid">' +
    packRow +
    '</div><div class="set-grid">' +
    sets +
    '</div>' +
    '<p class="fineprint">分包只含图片和说明。图稿由 AI 生成，遮挡处含推测补画，可能存在错误与瑕疵。' +
    '<a href="#all-source">对照舞台参考 ↗</a></p>' +
    '<section id="singles"><div class="shelf-top"><h2>单张取图 <b id="found" role="status"></b></h2>' +
    '<input type="search" id="pick" aria-label="在当前分类中搜索" placeholder="在当前分类中搜索，例如「鼓帽」"></div>' +
    '<div class="filter-line">' +
    chips({ all: '三人', B: '贝拉', D: '嘉然', E: '乃琳' }, 'who', who) +
    chips(kinds, 'kindfilter', kind) +
    '</div><p id="pick-hint"></p>' +
    '<div id="pick-list"></div></section>'
  )
}
