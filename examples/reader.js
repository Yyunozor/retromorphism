// Local selection, scoped to one reader. The material and the view are independent.
document.querySelectorAll('[data-reader]').forEach(root => {
  const device=root.querySelector('.rm')
  const keys=[...device.querySelectorAll('.rm-key')]
  const skins=[...root.querySelectorAll('[data-set]')]
  const note=root.querySelector('[data-material]')
  const pick=(value,announce=true)=>{
    if(!keys[value] || keys[value].disabled)return
    device.dataset.view=String(value)
    keys.forEach((k,i)=>k.setAttribute('aria-pressed',String(value===i)))
    const images=device.querySelectorAll('.rm-window img')
    images[0].hidden=value===2
    images[1].hidden=value!==2
    images[2].hidden=value!==1
    device.querySelector('.rm-index b').textContent='0'+(value+1)
    if(announce)device.querySelector('[role=status]').textContent=keys[value].dataset.detail
  }
  keys.forEach((key,i)=>{
    key.onclick=()=>pick(i)
    key.onkeydown=e=>{
      const enabled=keys.filter(k=>!k.disabled),j=enabled.indexOf(key)
      const move={ArrowLeft:j-1,ArrowRight:j+1,Home:0,End:enabled.length-1}[e.key]
      if(move===undefined)return
      e.preventDefault()
      const dest=enabled[(move+enabled.length)%enabled.length]
      dest.focus({preventScroll:true});dest.click()
    }
  })
  skins.forEach(s=>s.onclick=()=>{
    device.dataset.skin=s.dataset.set
    skins.forEach(el=>el.setAttribute('aria-pressed',String(el===s)))
    if(note)note.textContent=s.dataset.info
  })
  pick(Number(device.dataset.view),false)
})
