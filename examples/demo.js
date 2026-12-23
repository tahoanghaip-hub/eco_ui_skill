const $ = s => document.querySelector(s)
const mode = document.body.className
const reader = mode === 'reader', studio = mode === 'studio'
const titles = reader ? ['Bến vắng','Đường qua đèo','Phía bên kia hồ'] :
  studio ? ['Hoàng hôn','Lam ngọc','Tử đinh hương'] : ['Chuyến đi Đà Lạt','Ý tưởng tháng Tư','Những cuốn sách']
const texts = reader ? [
  'Chiếc thuyền cuối cùng đã rời bến. Trên mặt nước, một vệt trăng mỏng run lên theo tiếng mái chèo. Tôi mở lá thư mẹ gửi từ mùa đông trước.',
  'Lối mòn xuyên qua rừng thông. Càng lên cao, tôi càng nghe rõ tiếng chuông nhỏ buộc bên cổ chiếc xe đạp cũ.',
  'Bên kia hồ có một ngôi nhà màu trắng. Khi sương tan, tôi nhận ra chiếc khăn của mẹ vẫn phơi trên cửa sổ.'
] : ['Thứ bảy, 6 giờ sáng\n\nĐi bộ quanh hồ Xuân Hương trước khi thành phố thức giấc.\n\nMang theo máy ảnh, áo khoác và sổ ký hoạ.', 'Vẽ lại ô cửa sổ lúc bình minh.','Đọc tiếp Những ngày thơ ấu.']
const motion = matchMedia('(prefers-reduced-motion: reduce)')
let selected = 0, frame = 0, trace, reveal
motion.onchange = () => { trace?.cancel(); reveal?.cancel() }

function landscape(index) {
  const [sky,sun,far,mid,near] = [
    ['#eb996e','#ffebbc','#bc635c','#683e51','#202438'],
    ['#85cfc8','#fff6ca','#4b9a99','#286479','#112f42'],
    ['#bbacec','#fff1ee','#9476bb','#574887','#251f49']
  ][index]
  let shapes = ''
  for (let i=0;i<95;i++) {
    const x=i*9, h=15+Math.sin(i*37)**2*55+Math.abs(x-400)/5
    shapes += `<path transform="translate(${x} ${530-Math.abs(x-400)/5}) scale(${h/100})" d="M0 -100L-10 -58H-5L-16 -28H-9L-20 0H20L9 -28H16L5 -58H10Z"/>`
  }
  $('.art').innerHTML = `<svg aria-hidden="true" viewBox="0 0 800 600" preserveAspectRatio="xMidYMid slice">
  <rect width="800" height="600" fill="${sky}"/>
  <circle cx="${530-frame%4*65}" cy="230" r="104" fill="${sun}"/>
  <path fill="${far}" d="M0 265L90 230 175 255 267 203 332 239 390 228 525 316 679 211 800 238V600H0Z"/>
  <path fill="${mid}" d="M0 220Q190 270 315 362L460 322 510 340 800 255V600H0Z"/>
  <path fill="${sky}" d="M0 371H800V600H0Z"/>
  <path stroke="${sun}" stroke-width="4" d="M370 382h140m-100 14h135m-190 19h118m-56 22h84m-120 20h62"/>
  <g fill="${near}"><path d="M0 425L400 512 800 421V600H0Z"/>${shapes}</g>
  <path stroke="${near}" fill="none" stroke-width="4" d="M220 162q12 0 19 9q6 -14 19 -16m-64 31q10 0 15 7q4 -9 13 -12"/></svg>`
  if (!motion.matches) {
    reveal?.cancel()
    reveal = $('.art').animate(reader ? [{opacity:.68,transform:'translateY(12px)'},{opacity:1,transform:'none'}] :
      [{clipPath:'inset(0 70% 0 0)'},{clipPath:'inset(0)'}],{duration:reader?200:140,easing:'ease-out'})
  }
}

function display() {
  $('#meta').textContent = studio ? 'BẢN MẪU ' + (frame+1) + '　 /　 ' + titles[selected] :
    (reader?'CHƯƠNG ':'GHI CHÚ ') + '0'+(selected+1)+'　 /　 03'
  if (!studio) $('h2').textContent = titles[selected]
  if (reader || studio) {
    landscape(selected)
    $('#copy').textContent = reader ? texts[selected] : $('textarea').value
  } else $('textarea').value = texts[selected]
}

const buttons = titles.map((title,i) => {
  const button = document.createElement('button')
  button.innerHTML = '<span>0'+(i+1)+'</span>'+title
  button.setAttribute('aria-pressed',i===0)
  button.onclick = () => {
    buttons[selected].setAttribute('aria-pressed',false)
    selected = i
    button.setAttribute('aria-pressed',true)
    if (!studio) display()
  }
  let start
  button.onpointerenter = e => {
    if (e.pointerType !== 'mouse' || !matchMedia('(any-hover:hover)').matches) return
    if (trace?.effect.target === button.firstChild) trace.cancel()
    start = performance.now()
    button.classList.add('over')
  }
  button.onpointerleave = () => {
    button.classList.remove('over')
    trace?.cancel()
    if (reader && !motion.matches && performance.now()-start >= 150) {
      trace = button.firstChild.animate([{textShadow:'2px 0 cyan,-2px 0 red'},{textShadow:'-1px 0 cyan,1px 0 red'},{textShadow:'none'}],160)
    }
    start = undefined
  }
  $('#choices').append(button)
  return button
})
$('#meta').setAttribute('aria-live','polite')
if (studio) $('#make').onclick = () => { frame++; display() }
if (mode==='notes') $('textarea').oninput = e => { texts[selected] = e.target.value }
display()
