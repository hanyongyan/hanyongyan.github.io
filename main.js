const $=selector=>document.querySelector(selector)
const terminal=$('dialog'), command=$('#command'), log=$('#log')
function toggleTheme(){
  const root=document.documentElement
  root.dataset.theme=root.dataset.theme==='dark'?'light':'dark'
  try{localStorage.theme=root.dataset.theme}catch{}
  drawPeaks()
}
$('#theme').onclick=toggleTheme
function openShell(){
  terminal.showModal()
  command.focus()
}
$('#shell').onclick=openShell
$('#close').onclick=()=>terminal.close()
terminal.onclick=e=>{
  if(e.target===terminal)terminal.close()
}
document.addEventListener('keydown',e=>{
  if(e.key==='\x60'&&!e.ctrlKey&&!e.metaKey&&!e.altKey&&!e.isComposing){
    e.preventDefault()
    if(terminal.open)terminal.close()
    else openShell()
  }
})
const sections=['about','projects','notes']
$('form').onsubmit=e=>{
  e.preventDefault()
  const value=command.value.trim()
  const cmd=value.toLowerCase()
  command.value=''
  if(!value)return
  log.textContent+='\n$ '+value+'\n'
  if(sections.includes(cmd)){
    terminal.close()
    location.hash=cmd
    $('#'+cmd).scrollIntoView()
  }else if(cmd==='help'){
    log.textContent+='about / projects / notes   跳转到对应栏目\nls   列出栏目\nwhoami   查看简介\ntheme   切换主题\nclear   清空终端\nexit   退出'
  }else if(cmd==='ls')log.textContent+=sections.join('    ')
  else if(cmd==='whoami')log.textContent+=$('.intro p').textContent
  else if(cmd==='theme'){toggleTheme();log.textContent+=document.documentElement.dataset.theme}
  else if(cmd==='clear')log.textContent=''
  else if(cmd==='exit')terminal.close()
  else log.textContent+='没有这个命令。输入 help 查看可用命令。'
  command.scrollIntoView({block:'nearest'})
}
