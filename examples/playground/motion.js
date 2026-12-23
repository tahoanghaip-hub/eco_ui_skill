// Offline mirror of the proposed skill tokens. The package test checks parity.
const timing = {
  unit: 'ms',
  status: 'proposed',
  sweep: {
    duration: 340,
    delay: 0,
    easing: 'linear',
  },
  corner: {
    duration: 260,
    delay: 30,
    easing: 'cubic-bezier(.2,.8,.2,1)',
  },
  indicator: {
    duration: 200,
    delay: 0,
    easing: 'cubic-bezier(.2,.8,.2,1)',
  },
  rgb: {
    duration: 160,
    delay: 0,
    easing: 'steps(4,end)',
  },
  text: {
    duration: 210,
    delay: 0,
    easing: 'cubic-bezier(.2,.8,.2,1)',
  },
  press: {
    duration: 100,
    delay: 0,
    easing: 'cubic-bezier(.2,.8,.2,1)',
  },
  stagger: {
    duration: 310,
    delay: 45,
    easing: 'cubic-bezier(.2,.8,.2,1)',
  },
  reveal: {
    duration: 270,
    delay: 0,
    easing: 'cubic-bezier(.2,.8,.2,1)',
  },
  mask: {
    duration: 360,
    delay: 0,
    easing: 'cubic-bezier(.2,.8,.2,1)',
  },
  dim: {
    duration: 220,
    delay: 0,
    easing: 'ease-out',
  },
  blur: {
    duration: 240,
    delay: 0,
    easing: 'ease-out',
  },
  panelIn: {
    duration: 330,
    delay: 0,
    easing: 'cubic-bezier(.2,.8,.2,1)',
  },
  panelOut: {
    duration: 190,
    delay: 0,
    easing: 'ease-in',
  },
  scene: {
    duration: 640,
    delay: 0,
    easing: 'ease-in-out',
  },
  bars: {
    duration: 480,
    delay: 0,
    easing: 'ease-in-out',
  },
  minimal: ['press', 'dim'],
  balanced: ['corner', 'indicator', 'press', 'reveal', 'dim', 'panelIn', 'panelOut', 'mask'],
  expressive: [
    'sweep',
    'corner',
    'indicator',
    'rgb',
    'text',
    'press',
    'stagger',
    'reveal',
    'mask',
    'dim',
    'blur',
    'panelIn',
    'panelOut',
    'scene',
    'bars',
  ],
  reduced: {
    duration: 0,
    delay: 0,
    effects: [],
  },
}
const $ = (query, root = document) => root.querySelector(query)
const $$ = (query, root = document) => [...root.querySelectorAll(query)]
const reduce = matchMedia('(prefers-reduced-motion: reduce)')
const groups = {
  'Định vị': ['corner', 'indicator', 'text'],
  'Ánh sáng': ['sweep', 'rgb'],
  Nhấn: ['press'],
  'Nội dung': ['stagger', 'reveal', 'mask'],
  'Lớp phủ': ['dim', 'blur', 'panelIn', 'panelOut'],
  'Chuyển cảnh': ['scene', 'bars'],
}
const labels = {
  sweep: 'Quét sáng',
  corner: 'Dấu góc',
  indicator: 'Vạch lựa chọn',
  rgb: 'Tách màu RGB',
  text: 'Dịch chữ',
  press: 'Phản hồi nhấn',
  stagger: 'Xuất hiện lần lượt',
  reveal: 'Mở theo hướng',
  mask: 'Mặt nạ',
  dim: 'Làm tối',
  blur: 'Làm mờ',
  panelIn: 'Mở bảng',
  panelOut: 'Đóng bảng',
  scene: 'Màn che dọc',
  bars: 'Dải ngang',
}
const groupFor = new Map()
for (const [name, effects] of Object.entries(groups)) {
  const label = document.createElement('label')
  label.innerHTML = '<input type="checkbox" checked>' + name
  $('#groups').append(label)
  for (const id of effects) groupFor.set(id, label.firstChild)
}
for (const id of timing.expressive) $('#effect').add(new Option(labels[id], id))

function enabled(id) {
  return (
    !reduce.matches &&
    groupFor.get(id).checked &&
    timing[$('#level').value.toLowerCase()].includes(id)
  )
}
const speed = () => Number($('#speed').value)
function play(el, id, frames, options = {}) {
  for (const old of el.getAnimations()) if (old.id === id) old.cancel()
  if (!enabled(id)) return
  const a = el.animate(frames, { ...timing[id], fill: 'backwards', ...options, id })
  a.playbackRate = speed()
  return a
}
function stop(root) {
  for (const a of root.getAnimations({ subtree: true })) a.cancel()
}
function enterRows(rows) {
  rows.slice(0, 5).forEach((row, i) =>
    play(
      row,
      'stagger',
      [
        { transform: 'translateY(16px)', opacity: 0 },
        { transform: 'none', opacity: 1 },
      ],
      { delay: i * timing.stagger.delay },
    ),
  )
}
function reveal(el, dir = 1) {
  play(el, 'reveal', [
    { opacity: 0.12, transform: 'translateX(' + dir * 18 + 'px)' },
    { opacity: 1, transform: 'none' },
  ])
}
function mask(el) {
  play(el, 'mask', [{ clipPath: 'inset(0 100% 0 0)' }, { clipPath: 'inset(0)' }])
}
function indicator(el) {
  play(el, 'indicator', [{ transform: 'scaleX(0)' }, { transform: 'scaleX(1)' }])
}
function corners(btn) {
  for (const c of $$('.corner', btn))
    play(c, 'corner', [{ transform: 'scale(.28)' }, { transform: 'scale(1)' }])
}
function sweep(btn) {
  play($('.band i', btn), 'sweep', [
    { transform: 'translateX(-110%)' },
    { transform: 'translateX(235%)' },
  ])
}
function shift(btn) {
  play(
    $('.face', btn),
    'text',
    [
      { transform: 'none' },
      { transform: 'translateX(' + (btn.classList.contains('back') ? -6 : 6) + 'px)' },
    ],
    { fill: 'forwards' },
  )
}
function press(btn, preview = false) {
  const end = { scale: '.96' }
  play($('.face', btn), 'press', preview ? [{}, end, {}] : [{}, end], {
    fill: preview ? 'none' : 'forwards',
  })
}
let trace
function rgb(btn) {
  trace?.cancel()
  const shadow = (n) => ({ textShadow: n + 'px 0 #00ecff,' + -n + 'px 0 #ff4268' })
  trace = play($('.face', btn), 'rgb', [
    shadow(3),
    shadow(-2),
    shadow(1),
    shadow(-1),
    { textShadow: 'none' },
  ])
}

function backdrop(el, closing = false, only = '') {
  const start = getComputedStyle(el)
  const dim = closing ? 'transparent' : 'rgba(1,10,24,.62)'
  const blur = !closing && enabled('blur') && $('#blur').checked ? 'blur(5px)' : 'none'
  if (only !== 'blur') {
    const from = start.backgroundColor
    el.style.backgroundColor = dim
    play(el, 'dim', [{ backgroundColor: from }, { backgroundColor: dim }])
  }
  if (only !== 'dim') {
    const from = start.backdropFilter
    el.style.backdropFilter = blur
    play(el, 'blur', [{ backdropFilter: from }, { backdropFilter: blur }])
  }
}
function panel(el, closing = false) {
  const style = getComputedStyle(el)
  const from = { opacity: style.opacity, transform: style.transform }
  for (const a of el.getAnimations()) a.cancel()
  if (closing)
    return play(el, 'panelOut', [from, { opacity: 0, transform: 'translateY(20px)' }], {
      fill: 'forwards',
    })
  return play(el, 'panelIn', [
    { opacity: 0, transform: 'translateY(32px)' },
    { opacity: 1, transform: 'none' },
  ])
}

// A cover owns exactly one pending swap. Superseding it invalidates both halves.
function cancelCover(el) {
  el.swap = null
  stop(el)
  el.style.display = 'none'
}
function cover(el, id, swap) {
  cancelCover(el)
  if (!enabled(id)) return swap()
  const bars = id === 'bars'
  el.innerHTML = '<i></i>'.repeat(bars ? 6 : 1)
  el.style.display = 'flex'
  el.style.flexDirection = 'column'
  const transaction = { swap }
  el.swap = transaction
  function half(out) {
    const effects = [...el.children].map((row, i) => {
      const axis = bars ? 'X' : 'Y'
      const outer = 'translate' + axis + '(' + (out ? 1 : -1) * (100 + i * 10) + '%)'
      return play(
        row,
        id,
        [{ transform: out ? 'none' : outer }, { transform: out ? outer : 'none' }],
        { duration: timing[id].duration / 2, fill: 'forwards' },
      )
    })
    effects.at(-1).onfinish = () => {
      if (el.swap !== transaction) return
      if (out) return cancelCover(el)
      transaction.swap()
      half(true)
    }
  }
  half(false)
}

function replay() {
  const id = $('#effect').value,
    stage = $('#stage'),
    rows = $('#sampleRows'),
    btn = $('button', rows)
  const veil = $('#veil'),
    art = $('#sampleArt'),
    wipe = $('.wipe', stage)
  cancelCover(wipe)
  stop(stage)
  veil.removeAttribute('style')
  art.removeAttribute('style')
  btn.classList.toggle('previewMark', id === 'corner')
  const t = timing[id]
  const delay = id === 'stagger' ? ' × i' : ''
  $('#timing').textContent = enabled(id)
    ? t.duration / speed() + ' ms · trễ ' + t.delay / speed() + delay + ' ms · ' + t.easing
    : 'Tĩnh · 0 ms · ' +
      (reduce.matches
        ? 'Hệ thống giảm chuyển động'
        : !groupFor.get(id).checked
          ? 'Nhóm đã tắt'
          : 'Ngoài mức ' + $('#level').value)
  if (!enabled(id)) return
  const demos = {
    sweep: () => sweep(btn),
    corner: () => corners(btn),
    text: () => shift(btn),
    press: () => press(btn, true),
    indicator: () => indicator($('b', rows)),
    rgb: () => rgb(btn),
    mask: () => mask(rows),
    stagger: () => enterRows([...rows.children]),
    reveal: () => reveal(rows),
    panelIn: () => panel(rows),
    panelOut: () => panel(rows, true),
    dim: () => backdrop(veil, false, 'dim'),
    blur: () =>
      play(art, 'blur', [{ filter: 'blur(0)' }, { filter: 'blur(5px)' }], { fill: 'forwards' }),
  }
  if (demos[id]) demos[id]()
  else cover(wipe, id, () => (art.style.backgroundImage = 'url(day.webp)'))
}
