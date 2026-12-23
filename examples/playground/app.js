const icons = {
  compass: 'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0ZM16 8l-2.5 5.5L8 16l2.5-5.5Z',
  gallery:
    'M4 3h16q1 0 1 1v16q0 1-1 1H4q-1 0-1-1V4q0-1 1-1ZM3 17l5-5 4 4 4-6 5 6M9 8a1 1 0 1 1-2 0 1 1 0 1 1 2 0',
  sliders: 'M3 6h4m4 0h10M3 12h11m4 0h3M3 18h6m4 0h8M7 4v4h4V4ZM14 10v4h4v-4ZM9 16v4h4v-4Z',
  motion: 'M2 12h4l3-9 5 18 3-12 2 3h3',
  right: 'M9 5l7 7-7 7',
  left: 'M15 5l-7 7 7 7',
  back: 'M20 12H4m7-7-7 7 7 7',
  arrow: 'M4 12h16m-7-7 7 7-7 7',
  play: 'M6 3v18l14-9Z',
  reset: 'M3 11a9 9 0 1 1 2 7M3 4v7h7',
  sun: 'M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0M12 1v2m0 18v2M1 12h2m18 0h2M4 4l2 2m12 12 2 2M4 20l2-2M18 6l2-2',
}
function icon(name) {
  return (
    '<svg class="icon" aria-hidden="true" viewBox="0 0 24 24"><path d="' + icons[name] + '"/></svg>'
  )
}
$('.mode i').outerHTML = icon('motion')
let pressed
function decorate(btn) {
  const label = btn.innerHTML,
    glyph = btn.classList.contains('back') ? 'back' : btn.dataset.icon
  btn.innerHTML =
    (glyph ? icon(glyph) : '') +
    '<span class="face">' +
    label +
    '</span>' +
    (btn.matches('.plate') ? icon(btn.matches('.primary') ? 'arrow' : 'right') : '') +
    '<span class="band" aria-hidden="true"><i></i></span><i class="corner start"></i><i class="corner end"></i>' +
    (btn.matches('[role=tab]') ? '<i class="rule"></i>' : '')
  btn.onpointerenter = (e) => {
    if (e.pointerType !== 'mouse' || !matchMedia('(any-hover:hover)').matches) return
    if (trace?.effect.target === $('.face', btn)) trace.cancel()
    btn.classList.add('over')
    corners(btn)
    if (btn.matches('.plate,.back')) {
      sweep(btn)
      shift(btn)
    }
    if (btn.matches('.tile')) reveal($('.crop', btn) || $('img', btn))
  }
  btn.onpointerleave = () => {
    const echo = btn.matches('.over.plate')
    clearButton(btn)
    if (echo) rgb(btn)
  }
  btn.onpointerdown = () => startPress(btn)
  btn.addEventListener('click', () => clearButton(btn))
  btn.onfocus = () => {
    for (const a of btn.getAnimations()) if (a.id === 'stagger') a.cancel()
    if (btn.matches(':focus-visible')) corners(btn)
  }
}
function startPress(btn) {
  release()
  pressed = btn
  press(btn)
}
function release() {
  if (!pressed) return
  for (const a of $('.face', pressed).getAnimations()) if (a.id === 'press') a.cancel()
  pressed = null
}
function clearButton(btn) {
  btn.classList.remove('over')
  for (const el of btn.children) stop(el)
}
function clearTargets() {
  release()
  trace?.cancel()
  $$('.over').forEach(clearButton)
}
for (const type of ['pointerup', 'pointercancel', 'keyup']) window.addEventListener(type, release)
window.addEventListener('blur', clearTargets)
$$('button').forEach(decorate)

const scenes = [
  [
    'night',
    'Đêm hải đăng',
    'Khi thủy triều lên, quầng sáng đầu tiên hiện ra sau mũi đá. Từ boong tàu, tôi nhìn thấy cửa sổ của người gác đèn vẫn còn sáng.',
  ],
  [
    'day',
    'Buồm đón nắng',
    'Bình minh trải một con đường vàng trên mặt biển. Cánh buồm nhỏ rẽ sóng, mang theo lá thư chưa kịp gửi đêm qua.',
  ],
]
let current = 'home',
  destination = 0,
  previous = 'home'
const curtain = $('#curtain')
function paintScene() {
  const [name, title, text] = scenes[destination]
  $('#land').src = name + '.webp'
  $('#caption').textContent = $('#sceneTitle').textContent = title
  $('#count').textContent = '0' + (destination + 1) + ' / 02'
  $('#folio').textContent = 'Hải trình  ·  0' + (destination + 1)
  $('#story').textContent = text
}
function settleScene() {
  if (curtain.swap) {
    cancelCover(curtain)
    paintScene()
  }
}
function changeScene(effect) {
  destination = 1 - destination
  if (enabled(effect)) cover(curtain, effect, paintScene)
  else {
    paintScene()
    fadePage($('#scenery'))
  }
}
function fadePage(el) {
  for (const a of el.getAnimations()) if (a.id === 'fade') a.cancel()
  if (!reduce.matches)
    el.animate([{ opacity: 0.45 }, { opacity: 1 }], {
      duration: 150 / speed(),
      easing: 'ease-out',
      id: 'fade',
    })
}
function navigate(next) {
  settleScene()
  clearTargets()
  const old = $('#' + current),
    target = $('#' + next)
  if (current === 'lab') cancelCover($('#stage .wipe'))
  stop(old)
  old.hidden = true
  previous = current
  current = next
  target.hidden = false
  $('footer').hidden = !['home', 'work'].includes(next)
  window.scrollTo(0, 0)
  $('h1', target).focus({ preventScroll: true })
  if (enabled('mask')) mask(target)
  else fadePage(target)
  if (next === 'gallery')
    $('#gallery .back .face').textContent = previous === 'work' ? 'Không gian' : 'Menu chính'
  enterRows($$('.menu button,article,#tiles button,.tools,#preview', target))
  if (next === 'lab') replay()
}
const artworks = [
  ['night', 'Trăng trên biển', 1],
  ['day', 'Cánh buồm', 1],
  ['night', 'Người gác đèn', 2.35, '91% 9%'],
  ['day', 'Đảo xa', 2.15, '56% 54%'],
  ['night', 'Sóng bạc', 2.1, '65% 100%'],
  ['day', 'Nắng sớm', 2.3, '95% 52%'],
]
function tiles(filter) {
  const grid = $('#tiles')
  stop(grid)
  grid.replaceChildren()
  for (const [name, title, zoom, anchor] of artworks) {
    if (filter !== 'all' && filter !== name) continue
    const btn = document.createElement('button')
    btn.className = 'tile'
    btn.innerHTML =
      '<span class="crop"><img alt="" src="' +
      name +
      '.webp" style="--zoom:' +
      zoom +
      ';--anchor:' +
      (anchor || 'center') +
      '"></span>' +
      title
    decorate(btn)
    btn.onclick = () => {
      $('#artTitle').textContent = title
      $('#picture').replaceChildren($('img', btn).cloneNode())
      openSheet($('#detail'), btn)
    }
    grid.append(btn)
  }
}
function switchTab(tab) {
  const list = tab.parentElement,
    items = $$('button', list)
  const old = $('[aria-selected=true]', list)
  if (old === tab) return
  old.ariaSelected = 'false'
  old.tabIndex = -1
  tab.ariaSelected = 'true'
  tab.tabIndex = 0
  indicator($('.rule', tab))
  const content = $('#' + tab.getAttribute('aria-controls'))
  if (content.id === 'tiles') tiles(tab.id)
  else if (content.id === 'tabSample')
    content.textContent = tab.id === 'tab1' ? 'Thẻ 1 · Đêm trăng' : 'Thẻ 2 · Bình minh'
  else {
    const last = $('#' + old.getAttribute('aria-controls'))
    stop(last)
    last.hidden = true
    content.hidden = false
  }
  content.setAttribute('aria-labelledby', tab.id)
  reveal(content, items.indexOf(tab) > items.indexOf(old) ? 1 : -1)
}

const stack = []
for (const dlg of $$('dialog')) {
  const scrim = document.createElement('div')
  scrim.className = 'scrim'
  dlg.prepend(scrim)
  dlg.oncancel = (e) => {
    e.preventDefault()
    closeSheet(dlg)
  }
  dlg.onclick = (e) => {
    if (e.target === dlg || e.target === scrim) closeSheet(dlg)
  }
}
function openSheet(dlg, opener) {
  if (dlg.open || stack.at(-1)?.closing) return
  settleScene()
  clearTargets()
  dlg.opener = opener
  stack.push(dlg)
  dlg.showModal()
  dlg.scrollTop = 0
  backdrop($('.scrim', dlg))
  panel($('.sheet', dlg))
  enterRows($$('[role=tabpanel]:not([hidden]) > *', dlg))
}
function finishClose(dlg) {
  if (!dlg.open || stack.at(-1) !== dlg) return
  stop(dlg)
  dlg.closing = false
  dlg.close()
  stack.pop()
  dlg.opener.focus({ preventScroll: true })
}
function closeSheet(dlg) {
  if (dlg.closing || stack.at(-1) !== dlg) return
  dlg.closing = true
  clearTargets()
  backdrop($('.scrim', dlg), true)
  panel($('.sheet', dlg), true)
  const relevant = dlg
    .getAnimations({ subtree: true })
    .filter((a) => ['panelOut', 'dim', 'blur'].includes(a.id))
  if (!relevant.length) return finishClose(dlg)
  const closeRun = Symbol()
  dlg.closing = closeRun
  Promise.allSettled(relevant.map((a) => a.finished)).then(() => {
    if (dlg.closing === closeRun) finishClose(dlg)
  })
}
function applyPreferences() {
  updateBrightness()
  $('.keys').hidden = !$('#hints').checked
  $('#caption').hidden = !$('#showTitle').checked
  document.documentElement.style.setProperty('--accent', $('[name=accent]:checked').value)
  for (const dlg of stack) if (!dlg.closing) backdrop($('.scrim', dlg), false, 'blur')
}
function updateBrightness() {
  const input = $('#brightness')
  $('#land').style.filter = 'brightness(' + input.value + '%)'
  input.nextElementSibling.textContent = input.value + '%'
}
$('#preferences').oninput = (e) => {
  if (e.target.id === 'brightness') updateBrightness()
  else applyPreferences()
}
$('#reset').onclick = () => {
  $('#preferences').reset()
  applyPreferences()
  closeSheet($('#confirm'))
}
$('#specimens input[type=range]').oninput = (e) =>
  (e.target.nextElementSibling.textContent = e.target.value + '%')
function reconfigure() {
  clearTargets()
  settleScene()
  stop(document.body)
  if (stack.at(-1)?.closing) finishClose(stack.at(-1))
  for (const dlg of stack) backdrop($('.scrim', dlg))
  if (current === 'lab') replay()
}
reduce.onchange = reconfigure
$('#level').onchange = reconfigure
$('#groups').onchange = reconfigure
$('#effect').onchange = replay
$('#speed').onchange = reconfigure
$('#replay').onclick = replay
$('#device').onchange = (e) => {
  $('#preview').classList.toggle('mobile', e.target.value === 'Mobile')
  replay()
}
document.addEventListener('click', (e) => {
  const btn = e.target.closest('button')
  if (!btn || btn.closest('dialog')?.closing) return
  const data = btn.dataset
  if (data.go) navigate(current === 'gallery' && previous === 'work' ? 'work' : data.go)
  else if (data.open) openSheet($('#' + data.open), btn)
  else if ('close' in data) closeSheet(btn.closest('dialog'))
  else if (data.scene) changeScene(data.scene)
  else if (btn.matches('[role=tab]')) switchTab(btn)
  else if (data.demo) $('#log').textContent = data.demo + ' · Đã kích hoạt'
  else if (btn.closest('#stage')) replay()
})
document.addEventListener('keydown', (e) => {
  const el = e.target
  const top = stack.at(-1)
  if (top && e.key === 'Tab') {
    // Chrome can hand focus to browser chrome at a native dialog boundary.
    const stops = $$('button, input, select', top).filter(
      (node) => node.tabIndex >= 0 && !node.disabled && node.getClientRects().length &&
        (node.type !== 'radio' || node.checked),
    )
    const first = stops[0], last = stops.at(-1)
    if ((e.shiftKey && el === first) || (!e.shiftKey && el === last)) {
      e.preventDefault()
      const next = e.shiftKey ? last : first
      next.focus()
    }
    return
  }
  if (el.matches('button') && ['Enter', ' '].includes(e.key) && !e.repeat) startPress(el)
  if (el.matches('[role=tab]') && ['Home', 'End', 'ArrowLeft', 'ArrowRight'].includes(e.key)) {
    e.preventDefault()
    const tabs = $$('button', el.parentElement)
    const i = tabs.indexOf(el)
    const tab =
      tabs[
        {
          Home: 0,
          End: tabs.length - 1,
          ArrowLeft: (i + tabs.length - 1) % tabs.length,
          ArrowRight: (i + 1) % tabs.length,
        }[e.key]
      ]
    tab.focus()
    switchTab(tab)
    return
  }
  if (stack.length || el.matches('select,input') || e.altKey || e.ctrlKey || e.metaKey) return
  if (e.key === 'Escape' && current !== 'home')
    navigate(current === 'gallery' && previous === 'work' ? 'work' : 'home')
  if (current === 'home' && $('#shortcuts').checked && ['ArrowLeft', 'ArrowRight'].includes(e.key))
    changeScene('scene')
})
paintScene()
tiles('all')
enterRows($$('.menu button'))
