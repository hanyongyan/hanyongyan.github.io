// A repeatable skyline. Each ridge is sampled from progressively finer noise.
function drawPeaks(){
  const canvas=document.querySelector('#peaks')
  const ctx=canvas.getContext('2d')
  const dark=document.documentElement.dataset.theme==='dark'
  const w=canvas.clientWidth,h=canvas.clientHeight
  const scale=Math.min(window.devicePixelRatio||1,2)
  canvas.width=w*scale
  canvas.height=h*scale
  ctx.scale(scale,scale)
  let seed=431
  function random(){
    seed=seed*16807%2147483647
    return seed/2147483647
  }
  if(dark){
    for(let i=0;i<w/7;i++){
      ctx.fillStyle='rgba(230,246,255,'+random()*.55+')'
      ctx.beginPath()
      ctx.arc(w*random(),h*.65*random(),random(),0,Math.PI*2)
      ctx.fill()
    }
  }
  const inks=dark?['#4e677e','#3e596f','#304e66','#20394f','#102536']:['#cddfe9','#b3cedd','#90b4ca','#678fa9','#38627d']
  const paper=getComputedStyle(document.body).backgroundColor
  const shapes=[
    [37,30,43,52,44,54,63,64,75,66,60,53,45,56,40,32,37],
    [46,49,41,55,59,61,69,74,81,69,67,60,61,47,49,41,37],
    [56,50,55,61,69,72,74,80,86,79,73,69,63,61,55,59,51],
    [58,64,68,71,74,79,81,86,90,84,80,76,74,70,69,61,57],
    [69,73,79,82,84,90,92,94,95,91,87,83,79,74,76,72,66]
  ]
  shapes.forEach((points,k)=>{
    const noise=Array.from({length:8},(_,n)=>{
      const step=Math.max(w,570)/18/2**n
      const grid=Array.from({length:Math.ceil(w/step)+2},()=>random()-.5)
      return x=>{
        const j=Math.floor(x/step),t=x/step-j
        return (grid[j]*(1-t)+grid[j+1]*t)*h*.066*(.61**n)
      }
    })
    const heights=[]
    ctx.beginPath()
    ctx.moveTo(0,h)
    for(let x=0;x<=w;x++){
      const p=x/w*16,j=Math.min(15,Math.floor(p)),t=p-j

      const height=(points[j]*(1-t)+points[j+1]*t)*h/100+noise.reduce((v,f)=>v+f(x),0)
      const y=height
      heights.push(y)
      ctx.lineTo(x,y)
    }
    ctx.lineTo(w,h)
    const wash=ctx.createLinearGradient(0,h*(.36+k*.086),0,h)
    wash.addColorStop(0,inks[k])
    wash.addColorStop(1,paper)
    ctx.fillStyle=wash
    ctx.fill()
    if(k<2)return
    // Broken silhouettes of distant conifers.
    for(let x=0;x<w;x+=.65+random()*2){
      const y=heights[Math.floor(x)]+1
      const size=(k-1)**2*(.18+random()**2*1.9)*(1+.45*Math.sin(x/15))
      ctx.beginPath()
      ctx.moveTo(x,y-size)
      for(let side of [1,-1]){
        ctx.moveTo(x,y-size)
        for(let f=.15;f<1;f+=.11){
          ctx.lineTo(x+side*f*size*(.1+random()*.13),y-size+size*f)
          ctx.lineTo(x+side*f*size*.06,y-size+size*(f-.07))
        }
        ctx.lineTo(x,y+1)
      }
      ctx.fill()
    }
  })
  const fog=ctx.createLinearGradient(0,0,w,0)
  for(const [p,a] of [[0,0],[.23,.22],[.42,.9],[.5,.96],[.58,.9],[.77,.22],[1,0]]){
    fog.addColorStop(p,'rgba(0,0,0,'+(w<680?Math.pow(a,.52):a)+')')
  }
  ctx.globalCompositeOperation='destination-out'
  ctx.fillStyle=fog
  ctx.fillRect(0,0,w,h)
  const fade=ctx.createLinearGradient(0,h*.69,0,h)
  fade.addColorStop(0,'transparent')
  fade.addColorStop(.86,'rgba(0,0,0,.95)')
  fade.addColorStop(1,'black')
  ctx.fillStyle=fade
  ctx.fillRect(0,0,w,h)
  ctx.globalCompositeOperation='source-over'
  ctx.fillStyle=dark?'#bed6e2':'#496b82'
  for(const [x,y,s,angle] of [[.74,.36,1,-.22],[.782,.30,.68,.1],[.792,.38,.52,-.16]]){
    ctx.save()
    ctx.translate(w*(x+(w<650?.045:0)),h*y)
    ctx.rotate(angle)
    const m=s*Math.min(1,w/740+.22)
    ctx.scale(m,m)
    ctx.fill(new Path2D('M-12 -5 Q-4 -5 0 0 Q4 -5 12 -4 Q4 -3 0 3 Q-5 -3 -12 -5'))
    ctx.restore()
  }
}
new ResizeObserver(drawPeaks).observe(document.querySelector('header'))
