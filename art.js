const canvas = document.querySelector('canvas')
const ctx = canvas.getContext('2d')
const button = document.querySelector('button')
const {sin, cos, PI, hypot} = Math
const rings = []
// Parallel circles perpendicular to the trefoil's tangent.
for(let i=0;i<210;i++){
  const t=i*2*PI/210
  const x=sin(t)+2*sin(2*t), y=cos(t)-2*cos(2*t), z=-sin(3*t)
  const dx=cos(t)+4*cos(2*t),dy=-sin(t)+4*sin(2*t),dz=-3*cos(3*t)
  const d=hypot(dx,dy), len=hypot(d,dz)
  rings.push(Array.from({length:32},(_,j)=>{
    const a=j*PI/16, u=.74*cos(a),v=.74*sin(a)
    return [x-u*dy/d-v*dx*dz/d/len,y+u*dx/d-v*dy*dz/d/len,z+v*d/len]
  }))
}
let angle=0, last=0, frame
function draw(){
  const w=canvas.width,h=canvas.height,s=Math.min(w,h)/7.9
  ctx.setTransform(1,0,0,1,0,0)
  ctx.clearRect(0,0,w,h)
  ctx.translate(w/2,h*.5)
  ctx.rotate(-.36+angle*.2)
  const tilt=.32*sin(angle),c=cos(tilt),q=sin(tilt)
  const paths=rings.map(r=>{
    const path=new Path2D()
    let depth=0
    for(const [x,y,z] of r){
      path.lineTo(x*s,(y*c-z*q)*s)
      depth+=(y*q+z*c)/32
    }
    path.closePath()
    return {path,depth}
  })
  ctx.lineWidth=s*.021
  ctx.fillStyle='#083f40'
  for(const {path,depth} of paths.sort((a,b)=>a.depth-b.depth)){
    ctx.fill(path)
    ctx.strokeStyle=depth<-.6?'#48b2a5':'#edc176'
    ctx.stroke(path)
  }
}
function animate(time){
  if(time-last>=33){
    angle+=Math.min(time-last,60)*.00036
    last=time
    draw()
  }
  frame=requestAnimationFrame(animate)
}
function play(active){
  cancelAnimationFrame(frame)
  button.textContent=active?'Ⅱ':'▶'
  button.setAttribute('aria-label',active?'Pause animation':'Play animation')
  frame=active?requestAnimationFrame(animate):null
}
button.onclick=()=>play(!frame)
new ResizeObserver(()=>{
  canvas.width=canvas.clientWidth*2
  canvas.height=canvas.clientHeight*2
  draw()
}).observe(canvas)
play(!matchMedia('(prefers-reduced-motion: reduce)').matches)


