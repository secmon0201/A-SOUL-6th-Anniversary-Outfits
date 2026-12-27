const $ = (s) => document.querySelector(s),
  $$ = (s) => Array.from(document.querySelectorAll(s))
const { refs, people, order, dirs, english, moods, details, files } = data
const app = $('#app'),
  glass = $('#light'),
  big = $('#big'),
  stage = $('#stage')
const attr = (c) =>
  'style="--accent:' +
  people[c].accent +
  ';--pale:' +
  people[c].pale +
  ';--size:' +
  people[c].size +
  '"'
const preview = (file) => data.thumbs[file] || file
const pic = (url, alt, cls = '', mini = url, tag = '', group = '') =>
  '<button class="photo ' +
  cls +
  '" data-img="' +
  url +
  '" data-group="' +
  group +
  '" data-title="' +
  alt +
  '" aria-label="放大' +
  alt +
  '"><img loading="lazy" src="' +
  preview(mini) +
  '" alt="' +
  alt +
  '">' +
  tag +
  '</button>'
const jump = (id, label) =>
  '<button class="jump" data-ref="' + id + '">' + (label || id + ' 截图 ↗') + '</button>'
function section(id, n, t, note, inside, cls = '') {
  return (
    '<section id="' +
    id +
    '" class="sect ' +
    cls +
    '"><div class="row"><h2><i>' +
    n +
    '</i>' +
    t +
    '</h2><span class="notes">' +
    note +
    '</span></div>' +
    inside +
    '</section>'
  )
}
function plate(c, dir = 'F') {
  const all = c === 'all',
    ids = all ? ['B', 'D', 'E'] : order
  return (
    '<div class="atlas"><div class="plateHead"><h2><span class="num">' +
    (all ? '03' : '04') +
    '</span>' +
    (all ? '同台轮廓' : '全身四视图') +
    '</h2><span class="notes">' +
    (all ? '按合照估算相对高矮，含帽饰。' : '左、右均以角色本人为准。点击任一张放大。') +
    '</span>' +
    (all ? '<a class="to-source" href="#all-source">舞台与图稿对照 ↘</a>' : '') +
    '<button data-guide aria-pressed="false">☷　辅助线</button></div><div class="grid views ' +
    (all ? 'trio' : '') +
    '">' +
    ids
      .map((v, j) => {
        const r = all ? v : c,
          a = people[r],
          d = all ? dir : v,
          k = r + d
        return (
          '<figure ' +
          attr(r) +
          '><button class="portrait ' +
          (j == 0 ? 'primary' : '') +
          '" data-img="' +
          files[k] +
          '" data-title="' +
          a.name +
          ' · ' +
          dirs[d] +
          '" data-group="turn"><span>0' +
          (j + 1) +
          '</span><img style="transform:translateY(' +
          (data.base[k] || 0) +
          '%)" src="' +
          preview(files[k]) +
          '" alt="' +
          a.name +
          dirs[d] +
          '全身"></button><figcaption>' +
          (all
            ? downloadCaption(r)
            : dirs[d] + '<i>' + english[d] + '</i><small>' + a.cap[j] + '</small>') +
          '</figcaption></figure>'
        )
      })
      .join('') +
    '</div></div>'
  )
}
function title(h, en, copy, btns) {
  return (
    '<div class="title"><div><h1>' +
    h +
    '<em>' +
    en +
    '</em></h1><span>' +
    copy +
    '</span></div><div class="actions">' +
    btns +
    '</div></div>'
  )
}
function link(url, text) {
  return '<a href="#' + url + '">' + text + '</a>'
}
function chips(set, key, active) {
  return (
    '<div class="chips">' +
    Object.entries(set)
      .map(
        ([id, l]) =>
          '<button data-' +
          key +
          '="' +
          id +
          '" aria-pressed="' +
          (active === id) +
          '">' +
          l +
          '</button>',
      )
      .join('') +
    '</div>'
  )
}
function mobileboard(c) {
  const a = people[c],
    src = '整板/' + a.name + '_设定整板.png'
  return (
    '<aside class="mobileboard">' +
    pic(src, a.name + ' · 设定整板', '', src, '', 'sheet') +
    '<p>点整板可放大，双指缩放查看细节。</p><div class="actions">' +
    link(c, '四视图') +
    link(c + '-faces', '表情') +
    link(c + '-items', '配件') +
    link(c + '-detail', '局部对照') +
    '</div></aside>'
  )
}
function board(c) {
  const a = people[c]
  let heading =
    '<div class="nameplate"><h1>' +
    a.name +
    '<em>' +
    a.en +
    '</em></h1><div><span>' +
    a.title +
    '</span><small>A-SOUL六周年装扮　/　新衣装设定　　0' +
    a.index.slice(-1) +
    '　·　V001</small></div><div class="dots">' +
    a.colors
      .map(([n, hex]) => '<b style="background:' + hex + '" title="' + n + ' ' + hex + '"></b>')
      .join('') +
    '</div></div>'
  let face = moods
    .map(
      (v, i) =>
        '<figure>' +
        pic(files[c + 'X' + (i + 1)], v, '', files[c + 'X' + (i + 1)], '', 'face') +
        '<figcaption>' +
        v +
        '</figcaption></figure>',
    )
    .join('')
  let things = a.items
    .map(
      ([v], i) =>
        '<figure>' +
        pic(files[c + 'P' + (i + 1)], v, '', files[c + 'P' + (i + 1)], '', 'item') +
        '<figcaption>' +
        v +
        '</figcaption></figure>',
    )
    .join('')
  return (
    '<div class="boardnav">' +
    link(c, '← 返回' + a.name + '分解页') +
    '<a href="整板/' +
    a.name +
    '_设定整板.png" download>保存整板 PNG ↓</a></div>' +
    mobileboard(c) +
    '<div class="boardscroll"><article class="board">' +
    heading +
    '<div class="boardmain"><div class="boardleft">' +
    plate(c) +
    '</div><div class="boardright"><h2>表情 <i>Expressions</i></h2><div class="boardfaces">' +
    face +
    '</div><h2>配件 <i>Accessories</i></h2><div class="boardthings">' +
    things +
    '</div></div></div><div class="boardfoot"><span>左右以角色本人为准　·　表情含剧情补画　·　隐蔽结构依截图补全</span><span>舞台截图参考 / ChatGPT Image 辅助绘制　　项目设定稿</span></div></article></div>'
  )
}
function renderPerson(c) {
  const a = people[c],
    tabs =
      link(c + '-board', '整板') +
      link(c + '-faces', '表情') +
      link(c + '-items', '配件') +
      link(c + '-detail', '局部对照') +
      link(c + '-review', '自检') +
      link('ref-' + c, '截图')
  let str = title(a.name, a.en, a.title, tabs + forRole(c)) + plate(c)
  str +=
    '<div class="palette"><label>画稿取色</label>' +
    a.colors
      .map(
        ([name, col]) =>
          '<button data-copy="' +
          col +
          '" title="复制色值"><b style="--col:' +
          col +
          '"></b><span>' +
          name +
          '<code>' +
          col +
          '</code></span></button>',
      )
      .join('') +
    '<span class="notes">取自正面稿局部，点击复制</span></div>'
  str += '<p class="intro">' + a.brief + '</p>'
  str += section(
    'faces',
    '01',
    '表情变化',
    '带截图编号的表情参考舞台神态，其余为同人补画。',
    '<div class="faces">' +
      faceOrder(c)
        .map((i) => {
          const m = moods[i],
            k = c + 'X' + (i + 1),
            name = a.name + ' · ' + m
          return files[k]
            ? '<figure>' +
                pic(files[k], name, '', files[k], '', 'face') +
                '<figcaption>' +
                m +
                (i < 2 ? jump(a.show[i]) : '<small>表演补画</small>') +
                '</figcaption></figure>'
            : ''
        })
        .join('') +
      '</div>',
  )
  str += section(
    'items',
    '02',
    '独立配件',
    '按穿戴位置拆出单件，遮挡部分根据可见轮廓补画。',
    '<div class="cards attachments">' +
      a.items
        .map(([title, id, txt, source], i) => {
          let k = c + 'P' + (i + 1)
          return files[k]
            ? '<article class="item">' +
                pic(files[k], a.name + ' · ' + title, 'grid', files[k], '', 'item') +
                '<div class="info"><h3>' +
                title +
                '</h3><p>' +
                txt +
                '</p><div class="origin">' +
                pic(source, title + ' · ' + id + ' 截图特写', 'originpic', source, '', 'inset') +
                '<div>' +
                jump(id, '查看 ' + id + ' 截图 ↗') +
                '<br><a class="jump" download href="独立配件/' +
                files[k].split('/').pop() +
                '">保存留边 PNG ↓</a></div></div></div></article>'
            : ''
        })
        .join('') +
      '</div>',
  )
  if (c === 'B')
    str +=
      '<p class="proplink">另有舞台道具　' +
      jump('B11', '黑金长杖全貌 ↗') +
      '　' +
      jump('B12', '握柄与青色结 ↗') +
      '　<span>仅见于部分舞台动作，未放入常态四视图。</span></p>'
  const pieces = details.filter((p) => p.code.startsWith(c))
  str += section(
    'detail',
    '03',
    '衣装细节',
    '每组左为设计稿局部，右为截图局部。编号可回到完整截图。',
    chips(
      Object.fromEntries(['全部', ...new Set(pieces.map((d) => d.group))].map((t) => [t, t])),
      'part',
      '全部',
    ) +
      '<div class="pairs">' +
      pieces
        .map(
          (d) =>
            '<article class="kard" data-kind="' +
            d.group +
            '"><div class="pair">' +
            pic(
              d.design.out,
              d.title + ' · 设计稿局部',
              '',
              d.design.out,
              '<span>设定</span>',
              'pair',
            ) +
            pic(
              d.source.out,
              d.title + ' · 截图局部',
              '',
              d.source.out,
              '<span>' + d.source.id + '</span>',
              'pair',
            ) +
            '</div><div class="info"><h3>' +
            d.title +
            jump(d.source.id) +
            '</h3><p>' +
            d.body +
            '</p><small>' +
            d.warning +
            '</small></div></article>',
        )
        .join('') +
      '</div>',
  )
  str += section(
    'review',
    '04',
    '逐图自检',
    '侧面按正投影处理，远侧手脚会被近侧遮挡。',
    '<div class="pairs">' +
      order
        .map((d, i) => {
          const id = c + d,
            src = data.hand[id]
          return (
            '<article class="proof"><h3>' +
            dirs[d] +
            ' · 手部 3× ' +
            jump(a.refs[i], '依据 ' + a.refs[i] + ' ↗') +
            '</h3>' +
            pic(src, a.name + ' · ' + dirs[d] + '手部放大', '', src, '', 'hands') +
            '<p>' +
            data.notes[id] +
            '</p></article>'
          )
        })
        .join('') +
      '</div><div class="auditnotes"><p><strong>表情与配件</strong>　' +
      {
        D: '六张均保留右鬓谱号、右青左粉的发结与单根帽羽。小木马有四蹄，胸章线条为装饰花押。',
        E: '六张的右侧帽羽、左耳坠、左肩羽及领结位置一致。单肩章已重画，消除了羽片外侧淡雾，补回金色小坠。',
        B: '正面、左侧和六张表情均核对过左眼下的小痣、同侧 A 夹和兔子耳坠。红点按心形绘制。右侧与背面由头发遮挡。',
      }[c] +
      '</p><p><strong>使用提示</strong>　表情是带取景边界的胸像，宜放入画框。四件独立配件另有透明留边版，逐件检查过轮廓和四边。四视图分别绘制，衣纹、发丝、扣件间距与隐蔽接缝会有差异，细节以截图为准。</p></div>',
  )
  return str
}
function refsHTML(filter = 'all') {
  let shown = refs.filter((r) => filter === 'all' || r.id.startsWith(filter))
  return shown
    .map(
      (r) =>
        '<article class="tile" data-text="' +
        [r.id, r.file, r.keys, r.desc].join(' ') +
        '">' +
        pic(
          r.file,
          r.file.split('/').pop(),
          '',
          '参考/' + r.id + '.webp',
          '<span class="tag">' + r.id + '</span>',
          'refs',
        ) +
        '<div class="info"><h3>' +
        r.file
          .split('/')
          .pop()
          .replace(/\.[^.]+$/, '') +
        '</h3><p>' +
        r.desc +
        '</p><small>' +
        r.w +
        ' × ' +
        r.h +
        '　' +
        r.keys +
        '</small></div></article>',
    )
    .join('')
}
function compareNav(d) {
  const opts = { F: '正面', L: '左侧', R: '右侧', B: '背面', X0: '表情', P1: '配件' }
  return Object.entries(opts)
    .map(
      ([id, label]) =>
        '<a href="#all-' +
        id +
        '" ' +
        (d === id || d[0] === id[0] ? 'aria-current="true"' : '') +
        '>' +
        label +
        '</a>',
    )
    .join('')
}
function compare(d) {
  const isFace = d[0] === 'X',
    i = Number(d[1]) - 1,
    labels = isFace ? moods : ['帽饰', '胸肩饰', '腰饰', '小饰件']
  const featured = isFace && i === -1
  let content =
    '<div class="comparectrl">' +
    (isFace ? '<a href="#all-X0" ' + (featured ? 'aria-current="true"' : '') + '>精选</a>' : '') +
    labels
      .map(
        (v, j) =>
          '<a ' +
          (j === i ? 'aria-current="true"' : '') +
          ' href="#all-' +
          d[0] +
          (j + 1) +
          '">' +
          v +
          '</a>',
      )
      .join('') +
    '</div>'
  content +=
    '<div class="compare ' +
    (isFace ? 'looks' : 'objects') +
    '">' +
    ['B', 'D', 'E']
      .map((c) => {
        const a = people[c],
          k = featured ? featuredArt[c] : c + d,
          idx = featured ? Number(k.at(-1)) - 1 : i,
          nm = featured
            ? { B: '开口笑', D: '单眼笑', E: '忍喷嚏' }[c]
            : isFace
              ? labels[idx]
              : a.items[idx][0],
          from = isFace ? (idx < 2 ? jump(a.show[idx]) : '表演补画') : jump(a.items[idx][1])
        return (
          '<figure ' +
          attr(c) +
          '>' +
          pic(files[k], a.name + ' · ' + nm, '', files[k], '', 'comparison') +
          '<figcaption><b>' +
          link(c + (isFace ? '-faces' : '-items'), a.name + ' ↗') +
          '</b><span>' +
          nm +
          '</span><small>' +
          from +
          '</small></figcaption></figure>'
        )
      })
      .join('') +
    '</div>'
  return content
}
function rollnav() {
  return (
    '<div class="rollbar"><b>三人总览</b>' +
    ['四视图', '表情', '配件']
      .map(
        (k, i) =>
          '<button data-img="整板/三人_' +
          k +
          '总览.png" data-group="roll" data-title="三人 · ' +
          k +
          '总览">' +
          k +
          '<span>' +
          [12, 18, 12][i] +
          ' 张</span> ↗</button>',
      )
      .join('') +
    '</div>'
  )
}
function renderAll(d) {
  const asBody = order.includes(d)
  return (
    title(
      '三人合览',
      '',
      asBody
        ? '四视图、表情与配件 · 42 张透明 PNG'
        : d[0] === 'X'
          ? '新衣装 · 表情对照'
          : '新衣装 · 配件对照',
      compareNav(d),
    ) +
    (asBody ? plate('all', d) : compare(d)) +
    rollnav() +
    stageMatch() +
    section(
      'allpeople',
      '02',
      '个人设定',
      '每人四个角度、六种表情、四件独立配件与十组细节。',
      '<div class="cards">' +
        ['B', 'D', 'E']
          .map((c) => {
            const a = people[c]
            return (
              '<article class="item" ' +
              attr(c) +
              '><a class="photo" style="background:var(--pale);cursor:pointer" href="#' +
              c +
              '"><img style="object-fit:contain;object-position:center bottom" src="' +
              preview(files[coverArt[c]]) +
              '" alt="' +
              a.name +
              '"></a><div class="info"><h3><a href="#' +
              c +
              '">' +
              a.name +
              '　↗</a></h3><p>' +
              a.brief +
              '</p><small>' +
              link(c + '-board', '整板') +
              '　　 ' +
              link(c + '-faces', '表情') +
              '　　 ' +
              link(c + '-detail', '细节对照') +
              '</small></div></article>'
            )
          })
          .join('') +
        '</div>',
    ) +
    section(
      'allrefs',
      '03',
      '合照依据',
      '以同台截图比较三人相对身形，舞台透视及动作会影响比例。',
      '<div class="refs">' + refsHTML('T') + '</div>',
      'cont',
    )
  )
}
function renderRef(filter = 'all') {
  let sel = { all: '全部 41', D: '嘉然 12', E: '乃琳 8', B: '贝拉 16', T: '合照 5' }
  return (
    title(
      '截图索引',
      '',
      '41 张舞台参考 · WebP',
      '<input class="search" type="search" placeholder="搜编号、视角、配件或动作" aria-label="搜索截图">',
    ) +
    '<div class="ref-links"><a href="#all-source">三顶帽子的来历 ↗</a>' +
    cast.map((c) => link(c + '-detail', people[c].name + ' · 10 处细节')).join('') +
    '</div>' +
    '<div class="row">' +
    chips(sel, 'src', filter) +
    '<small id="count">' +
    refs.filter((r) => filter === 'all' || r.id.startsWith(filter)).length +
    ' 张</small></div><div class="refs" id="archive">' +
    refsHTML(filter) +
    '</div>'
  )
}
let role = 'all',
  sub = ''
$('#version').textContent = 'v' + data.version
function navLabel(key) {
  const a = people[key]
  if (a) return '<img ' + attr(key) + ' src="参考/' + key + '-nav.webp" alt="">' + a.name
  return {
    all: '<span>三人</span>合览',
    ref: '截图<span>索引</span>',
    download: '下载<span>中心</span>',
  }[key]
}
function render() {
  const bits = location.hash.slice(1).split('-')
  const target = bits[0] === 'img' && catalog.find((e) => e.key === bits[1])
  const stageRef = bits[0] === 'img' && refs.find((r) => r.id === bits[1])
  role = target
    ? 'download'
    : stageRef
      ? 'ref'
      : [...cast, 'all', 'ref', 'download'].includes(bits[0])
        ? bits[0]
        : 'all'
  sub = target ? target.c : stageRef ? stageRef.id[0] : bits[1] || ''
  if (glass.open) glass.close()
  $('#nav').innerHTML = ['all', ...cast, 'ref', 'download']
    .map(
      (k) =>
        '<a href="#' +
        k +
        '" ' +
        (k === role ? 'aria-current="page"' : '') +
        '>' +
        navLabel(k) +
        '</a>',
    )
    .join('')
  const a = people[role]
  app.classList.toggle('overview', role === 'all')
  app.classList.toggle('downloads', role === 'download')
  const { who, kind } = shelfOptions(sub, target ? target.type : bits[2])
  app.style.setProperty('--accent', a?.accent || '#b33853')
  app.style.setProperty('--pale', a?.pale || '#f9e5e5')
  app.innerHTML = a
    ? sub === 'board'
      ? board(role)
      : renderPerson(role)
    : role === 'all'
      ? renderAll(order.includes(sub) || /^(X[0-6]|P[1-4])$/.test(sub) ? sub : 'F')
      : role === 'download'
        ? downloadPage(who, kind)
        : renderRef([...cast, 'T'].includes(sub) ? sub : 'all')
  document.title =
    'A-SOUL六周年装扮 · ' +
    (a ? a.name : { all: '三人合览', ref: '截图索引', download: '下载中心' }[role])
  if (role === 'download') refreshShelf()
  const anchor =
    role === 'download' && sub
      ? $('#singles')
      : (role === 'all' && sub === 'source') ||
          (a && ['faces', 'items', 'detail', 'review'].includes(sub))
        ? document.getElementById(sub)
        : null
  if (anchor) anchor.scrollIntoView()
  else scrollTo(0, 0)
  if (target || stageRef) {
    const file = (target || stageRef).file
    const list = target
      ? tileList(who, kind).map((e) => ({ src: e.file, title: commonName(e) }))
      : refs
          .filter((r) => r.id.startsWith(sub))
          .map((r) => ({ src: r.file, title: r.id + ' · ' + r.desc }))
    group = list
    open(group.findIndex((e) => e.src === file))
  }
}
window.addEventListener('hashchange', render)
history.scrollRestoration = 'manual'
let group = [],
  at = 0,
  x = 0,
  y = 0,
  z = 1,
  bg = 0,
  ptrs = new Map(),
  msgTimer
function notify(message, duration = 1900) {
  clearTimeout(msgTimer)
  $('#toast').textContent = message
  msgTimer = setTimeout(() => ($('#toast').textContent = ''), duration)
}
function draw() {
  const maxX = big.naturalWidth * z * 0.5 + stage.clientWidth * 0.34,
    maxY = big.naturalHeight * z * 0.5 + stage.clientHeight * 0.34
  x = Math.max(-maxX, Math.min(maxX, x))
  y = Math.max(-maxY, Math.min(maxY, y))
  big.style.transform = 'translate(-50%,-50%) translate(' + x + 'px,' + y + 'px) scale(' + z + ')'
  $('#size').textContent =
    big.naturalWidth + ' × ' + big.naturalHeight + '  /  ' + Math.round(z * 100) + '%'
}
function fit(natural = false) {
  if (!big.complete || !big.naturalWidth) return
  x = 0
  y = 0
  z = natural
    ? 1
    : Math.min(
        (stage.clientWidth - 24) / big.naturalWidth,
        (stage.clientHeight - 24) / big.naturalHeight,
      )
  draw()
}
function zoom(k, cx, cy) {
  if (!big.complete || !big.naturalWidth) return
  const rect = stage.getBoundingClientRect(),
    u = (cx ?? rect.left + rect.width / 2) - rect.left - rect.width / 2,
    v = (cy ?? rect.top + rect.height / 2) - rect.top - rect.height / 2,
    n = Math.min(14, Math.max(0.06, z * k))
  x = u - ((u - x) * n) / z
  y = v - ((v - y) * n) / z
  z = n
  draw()
}
function open(n) {
  at = (n + group.length) % group.length
  const el = group[at]
  ptrs.clear()
  if (!glass.open) {
    if (!location.hash.startsWith('#img-') && !history.state?.albumLight)
      history.pushState({ albumLight: true, group, at }, '', location.href)
    glass.showModal()
  } else if (history.state?.albumLight) {
    history.replaceState({ albumLight: true, group, at }, '', location.href)
  }
  $('#ttl').textContent = at + 1 + ' / ' + group.length + '　' + el.title
  const a = $('#save')
  a.href = el.src
  a.download = el.src.split('/').pop()
  a.textContent = el.src.startsWith('截图/') ? '保存截图' : '保存原图'
  const code = hashKey(el.src)
  $('#share').hidden = !code
  $('#share').dataset.url = code ? publicAlbum + '#img-' + code : ''
  $('#share').classList.remove('copied')
  loadPicture(el)
}

// 弹窗先用已缓存的缩略图，下载链接始终指向原文件。快速切图时，旧请求不得抢占新图。
let loadTicket = 0
function loadPicture(el) {
  const ticket = ++loadTicket
  const pending = $('#pending')
  const notice = $('#imgnotice')
  const entry = catalog.find((item) => item.file === el.src)
  const shot = refs.find((item) => item.file === el.src)
  const mini = entry ? preview(entry.thumb) : shot ? '参考/' + shot.id + '.webp' : null
  const current = () => glass.open && ticket === loadTicket
  notice.hidden = false
  $('#retry').hidden = true
  $('#progress').textContent = '正在加载原图…'
  $('#size').textContent = '正在加载…'
  big.style.visibility = 'hidden'
  big.alt = el.title
  pending.hidden = true
  pending.classList.toggle('inset', entry?.type === 'M')
  pending.onload = () => {
    if (current() && !notice.hidden && pending.getAttribute('src') === mini) pending.hidden = false
  }
  if (mini && mini !== el.src) pending.src = mini
  else pending.removeAttribute('src')
  big.onerror = () => {
    if (!current()) return
    $('#size').textContent = '原图加载失败'
    $('#progress').textContent = offline
      ? '找不到原图，请检查是否已完整解压。'
      : '原图暂时无法加载，请检查网络。'
    $('#retry').hidden = false
  }
  big.onload = () => {
    if (!current()) return
    fit()
    big.style.visibility = 'visible'
    notice.hidden = true
    pending.hidden = true
  }
  big.src = el.src
}
$('#retry').onclick = () => {
  $('#exit').focus({ preventScroll: true })
  loadPicture(group[at])
}
function advance(step) {
  open(at + step)
}
$('#share').onclick = async () => {
  const button = $('#share')
  const link = button.dataset.url
  if (!link) return
  try {
    await navigator.clipboard.writeText(link)
    button.classList.add('copied')
    setTimeout(() => button.classList.remove('copied'), 1900)
  } catch {
    window.prompt('复制图片链接', link)
  }
}
// 仅用户主动关闭时清理历史。切换分享链接也会关闭上一张图，此时不能改写新网址。
window.addEventListener('popstate', () => {
  if (history.state?.albumLight) {
    group = history.state.group
    open(history.state.at)
  } else if (glass.open) glass.close()
})
function dismissViewer() {
  glass.close()
  if (history.state?.albumLight) history.back()
  else if (location.hash.startsWith('#img-')) {
    const dest =
      role === 'download'
        ? shelfURL(
            $('[data-who][aria-pressed="true"]').dataset.who,
            $('[data-kindfilter][aria-pressed="true"]').dataset.kindfilter,
          )
        : '#ref-' + sub
    history.replaceState(null, '', dest)
  }
}
glass.addEventListener('cancel', (e) => {
  e.preventDefault()
  dismissViewer()
})
$('#exit').onclick = dismissViewer
$('#prev').onclick = () => advance(-1)
$('#next').onclick = () => advance(1)
$('#fit').onclick = () => fit()
$('#one').onclick = () => fit(true)
$('#plus').onclick = () => zoom(1.35)
$('#minus').onclick = () => zoom(1 / 1.35)
$('#bg').onclick = () => {
  bg = (bg + 1) % 4
  stage.style.background = [
    '#ebe9e8',
    '#252939',
    '#fff',
    'repeating-conic-gradient(#e7e5ea 0% 25%,white 0% 50%) 0 0/24px 24px',
  ][bg]
}
stage.addEventListener(
  'wheel',
  (e) => {
    e.preventDefault()
    zoom(Math.exp(-e.deltaY * 0.002), e.clientX, e.clientY)
  },
  { passive: false },
)
stage.ondblclick = (e) => zoom(1.7, e.clientX, e.clientY)
stage.onpointerdown = (e) => {
  if (e.target.closest('#imgnotice')) return
  e.preventDefault()
  stage.setPointerCapture(e.pointerId)
  ptrs.set(e.pointerId, [e.clientX, e.clientY])
}
stage.onpointermove = (e) => {
  const p = ptrs.get(e.pointerId)
  if (!p) return
  const a = e.clientX,
    b = e.clientY
  if (ptrs.size === 1) {
    x += a - p[0]
    y += b - p[1]
    draw()
  } else if (ptrs.size === 2) {
    const [m, n] = Array.from(ptrs.values()).find((val) => val !== p)
    zoom(Math.hypot(m - a, n - b) / Math.max(1, Math.hypot(m - p[0], n - p[1])), m, n)
  }
  ptrs.set(e.pointerId, [a, b])
}
stage.onlostpointercapture = stage.onpointerup = stage.onpointercancel = (e) => ptrs.delete(e.pointerId)
glass.onkeydown = (e) => {
  if (e.key === 'ArrowLeft') advance(-1)
  if (e.key === 'ArrowRight') advance(1)
  if (e.key === '+') zoom(1.3)
  if (e.key === '-') zoom(1 / 1.3)
  if (e.key === '0') fit()
}
window.onresize = () => {
  if (glass.open && big.complete && big.naturalWidth) fit()
}
document.addEventListener('click', (event) => {
  const link = event.target.closest('a')
  if (!link || event.ctrlKey || event.metaKey || event.button) return
  if (link.matches('.zip-link,.all-zip'))
    notify('请先完整解压，再双击 index.html。请保留同目录下的图片文件夹。', 6000)
  if (link.dataset.pack) notify('正在前往 GitHub 下载图片分包，包内不含离线网页。', 4200)
  // 再点当前栏目时仍需回到栏目开头，不能让相同 hash 吞掉导航。
  if (link.getAttribute('href') === location.hash && location.hash) {
    event.preventDefault()
    render()
  }
})
$('.skip').onclick = (e) => {
  e.preventDefault()
  app.focus()
}
$('#print').onclick = async () => {
  let list = $$('main img')
  list.forEach((i) => {
    i.loading = 'eager'
    const f = i.closest('[data-img]')?.dataset.img
    if (f?.startsWith('图稿/')) i.src = f
  })
  await Promise.all(list.map((i) => i.decode().catch(() => null)))
  print()
}
app.addEventListener('click', async (e) => {
  let el = e.target.closest('button')
  if (!el) return
  let d = el.dataset
  if (d.who || d.kindfilter) return changeShelf(el)
  if ('reset' in d) {
    $('#pick').value = ''
    changeShelf($('[data-who="all"]'))
    changeShelf($('[data-kindfilter="all"]'))
    $('#pick').focus()
    return
  }
  if (d.img) {
    let list = $$('[data-img]').filter((t) => t.dataset.group === d.group && t.offsetWidth > 0)
    group = list.map((t) => ({ src: t.dataset.img, title: t.dataset.title }))
    open(list.indexOf(el))
  } else if (d.ref) {
    group = refs.map((r) => ({ src: r.file, title: r.id + ' · ' + r.file.split('/').pop() }))
    open(refs.findIndex((r) => r.id === d.ref))
  } else if ('guide' in d) el.setAttribute('aria-pressed', $('.views').classList.toggle('guides'))
  else if (d.part) {
    $$('[data-part]').forEach((t) => t.setAttribute('aria-pressed', t === el))
    $$('[data-kind]').forEach((t) => (t.hidden = d.part !== '全部' && t.dataset.kind !== d.part))
  } else if (d.src) {
    $$('[data-src]').forEach((t) => t.setAttribute('aria-pressed', t === el))
    history.replaceState(null, '', '#ref' + (d.src === 'all' ? '' : '-' + d.src))
    $('#archive').innerHTML = refsHTML(d.src)
    search()
  } else if (d.copy) {
    try {
      await navigator.clipboard.writeText(d.copy)
      notify('已复制 ' + d.copy)
    } catch {
      window.prompt('复制色值', d.copy)
    }
  }
})
function search() {
  const q = $('.search').value.toLowerCase().trim().split(/\s+/)
  let n = 0
  $$('.tile').forEach((el) => {
    el.hidden = !q.every((k) => el.dataset.text.toLowerCase().includes(k))
    if (!el.hidden) n++
  })
  $('#count').textContent = n ? n + ' 张' : '没有匹配的截图，请更换关键词'
}
app.addEventListener('input', (e) => {
  if (e.target.classList.contains('search')) search()
  if (e.target.id === 'pick') refreshShelf()
})
render()
