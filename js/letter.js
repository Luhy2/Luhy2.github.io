// 跟随 Swup 切页，只有操作本篇手书时才创建大图。
(() => {
  const selector = '.letter-pages figure img'
  function openPage(photo) {
    const pages = [...photo.closest('.letter-pages').querySelectorAll('img')]
    let current = pages.indexOf(photo)
    const box = document.createElement('dialog')
    box.className = 'letter-view'
    box.setAttribute('aria-label','手书大图')
    box.innerHTML = '<form method="dialog"><button type="button">上一页</button><span aria-live="polite"></span><button type="button">下一页</button><button type="button">放大</button><button autofocus>关闭</button></form><div><img alt=""></div>'
    const [prev,next,zoom] = box.querySelectorAll('button')
    const image = box.querySelector('img')
    function view(i) {
      if (!pages[i]) return
      current = i
      image.src = pages[i].src
      image.alt = pages[i].alt
      box.querySelector('span').textContent = (i+1)+' / '+pages.length
      prev.disabled = i===0
      next.disabled = i===pages.length-1
      image.classList.remove('enlarged')
      zoom.textContent = '放大'
      image.parentElement.scrollTo(0,0)
    }
    prev.onclick = () => view(current-1)
    next.onclick = () => view(current+1)
    image.onclick = zoom.onclick = () => {
      const large=image.classList.toggle('enlarged')
      zoom.textContent=large?'缩小':'放大'
      image.parentElement.scrollTo(0,0)
    }
    box.onkeydown = e => {
      if(e.key==='ArrowLeft' || e.key==='ArrowRight') {
        e.preventDefault()
        view(current+(e.key==='ArrowLeft'?-1:1))
      }
    }
    box.onclose = () => box.remove()
    document.body.appendChild(box)
    view(current)
    box.showModal()
  }
  function activate(e) {
    if(!e.target.matches?.(selector)) return
    if(e.type==='keydown' && !['Enter',' '].includes(e.key)) return
    e.stopPropagation()
    e.preventDefault()
    openPage(e.target)
  }
  document.addEventListener('click',activate,true)
  document.addEventListener('keydown',activate,true)
})()
