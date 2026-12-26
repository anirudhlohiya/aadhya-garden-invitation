const $ = selector => document.querySelector(selector)
const w = wedding
function add(parent,tag,value=''){
  const el=document.createElement(tag)
  el.textContent=value
  parent.append(el)
  return el
}
const title=w.groom+' & '+w.bride
document.title=$('footer').textContent=title
const cover=$('#cover'), film=$('#film'), reduced=matchMedia('(prefers-reduced-motion: reduce)').matches
add($('h1'),'span',w.groom)
add($('h1'),'em','&')
add($('h1'),'span',w.bride)
$('#letter p').textContent=w.message
const song=new Audio(w.music)
song.loop=true
song.volume=.35
const music=$('#music')
function playing(active){
  music.classList.toggle('playing',active)
  music.ariaLabel=active?'Pause music':'Play music'
}
function play(){song.play().catch(()=>playing(false))}
song.onplaying=()=>playing(true)
song.onpause=song.onwaiting=song.onerror=()=>playing(false)
music.onclick=()=>song.paused?play():song.pause()
let timeout
function enter(){
  clearTimeout(timeout)
  film.pause()
  film.hidden=cover.hidden=true
  $('main').inert=false
  document.body.className='ready'
  $('nav').hidden=false
  $('#top').textContent='↑ To the top'
}
$('#top').onclick=()=>film.hidden?window.scrollTo({top:0,behavior:reduced?'instant':'smooth'}):enter()
if(w.opening) film.src=w.opening
cover.onclick=()=>{
  play()
  if(reduced||!w.opening)return enter()
  cover.hidden=true
  film.hidden=false
  $('nav').hidden=false
  $('#top').textContent='Skip intro'
  film.onended=film.onerror=enter
  timeout=setTimeout(enter,15000)
  film.play().catch(enter)
}
const date=new Date(w.date)
const day=new Date(w.date.slice(0,10)+'T12:00:00Z')
const format=options=>day.toLocaleDateString('en-GB',{...options,timeZone:'UTC'})
$('#heart strong').textContent=format({weekday:'long'})+'\n'+format({dateStyle:'long'})
const stamp=d=>d.toISOString().replace(/[-:]/g,'').slice(0,15)+'Z'
const ics=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Aadhya Digital//Garden//EN','BEGIN:VEVENT',
  'UID:'+stamp(date)+'-'+encodeURIComponent(title)+'@aadhya.digital','DTSTAMP:'+stamp(new Date()),
  'DTSTART:'+stamp(date),'SUMMARY:'+title+' wedding','LOCATION:'+w.venue+'\\, '+w.city.replaceAll(',','\\,'),
  'END:VEVENT','END:VCALENDAR',''].join('\r\n')
$('#calendar').href=URL.createObjectURL(new Blob([ics],{type:'text/calendar'}))
const canvas=$('canvas'), ctx=canvas.getContext('2d',{willReadFrequently:true})
const foil=ctx.createRadialGradient(120,90,0,120,90,125)
foil.addColorStop(0,'#e2dfc3')
foil.addColorStop(1,'#657557')
ctx.fillStyle=foil
ctx.fillRect(0,0,240,210)
for(let i=0;i<24000;i++){
  ctx.fillStyle=Math.random()>.5?'#ffffff55':'#27311c33'
  ctx.fillRect(Math.random()*240,Math.random()*210,1,1)
}
ctx.globalCompositeOperation='destination-out'
ctx.lineWidth=42
ctx.lineCap='round'
function reveal(){
  if(canvas.hidden)return
  canvas.hidden=true
  $('#heart').removeAttribute('aria-label')
  if(reduced)return
  const shower=add(document.body,'div')
  shower.className='shower'
  shower.ariaHidden='true'
  for(let i=0;i<155;i++){
    const flower=add(shower,'span',i%3?'✿':'❀')
    flower.style.left=Math.random()*100+'%'
    flower.style.fontSize=12+Math.random()*20+'px'
    flower.style.color=['#cc7985','#df9b88','#ba904f','#f0b4bc'][i%4]
    const drift=25+Math.random()*55
    flower.animate([0,1,2,3,4].map(n=>({
      transform:'translate('+Math.sin(i+n*2)*drift+'px,'+n*29+'vh) rotate('+n*95+'deg)',
      opacity:n===4?0:.91
    })),{duration:5400+Math.random()*3300,delay:Math.random()*5000})
  }
  setTimeout(()=>shower.remove(),14000)

}
canvas.onpointerdown=e=>{
  canvas.setPointerCapture(e.pointerId)
  ctx.beginPath()
  ctx.moveTo(e.offsetX,e.offsetY)
}
canvas.onpointermove=e=>{
  if(!canvas.hasPointerCapture(e.pointerId))return
  ctx.lineTo(e.offsetX,e.offsetY)
  ctx.stroke()
  const pixels=ctx.getImageData(0,0,240,210).data
  let cleared=0
  for(let i=3;i<pixels.length;i+=44)if(!pixels[i])cleared++
  if(cleared>1050)reveal()
}
$('#heart').onclick=e=>{if(!e.detail)reveal()}
const slides=$('#slides'),dots=$('figcaption')
w.photos.forEach(([src,alt],i)=>{
  const img=add(slides,'img')
  img.src=src
  img.alt=alt
  const dot=add(dots,'button','•')
  dot.ariaLabel='Show '+alt
  dot.onclick=()=>slides.scrollTo({left:i*slides.clientWidth,behavior:reduced?'instant':'smooth'})
})
slides.onscroll=()=>Array.from(dots.children).forEach((dot,i)=>dot.classList.toggle('active',i===Math.round(slides.scrollLeft/slides.clientWidth)))
slides.onscroll()
const units=['Days','Hours','Minutes','Seconds'].map(label=>{
  const box=add($('#clock'),'div')
  const count=add(box,'span')
  add(box,'small',label)
  return count
})
function tick(){
  const s=Math.max(0,Math.floor((date-Date.now())/1000))
  const values=[s/86400,s/3600%24,s/60%60,s%60]
  units.forEach((unit,i)=>unit.textContent=String(Math.floor(values[i])).padStart(2,'0'))
}
tick()
setInterval(tick,1000)
function rows(parent,items){
  for(const [name,description] of items){
    if(name)add(parent,'strong',name)
    add(parent,'p',description)
  }
}
rows($('#events'),w.programme)
$('#venue').textContent=w.venue
$('#city').textContent=w.city
const query=encodeURIComponent(w.venue+', '+w.city)
$('iframe').src='https://www.google.com/maps?q='+query+'&output=embed'
$('#map').href='https://www.google.com/maps/search/?api=1&query='+query
for(const [heading,...items] of w.sections){
  const section=add($('#details'),'section')
  add(section,'h2',heading)
  rows(section,items)
}
const form=$('form'), statusLine=$('[role=status]')
if(!w.rsvpUrl)statusLine.textContent='Preview only · Responses are not sent.'
form.onsubmit=async e=>{
  e.preventDefault()
  if(!w.rsvpUrl){
    statusLine.textContent='Preview complete. No response was sent.'
    return
  }
  const submit=$('form button')
  submit.disabled=true
  try{
    const result=await fetch(w.rsvpUrl,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(Object.fromEntries(new FormData(form)))})
    if(!result.ok)throw Error()
    statusLine.textContent='Thank you for your response!'
    form.reset()
  }catch{
    statusLine.textContent='We could not confirm your response. Please try again.'
    submit.disabled=false
  }
}

if(!reduced){
  const observer=new IntersectionObserver(entries=>{
    for(const entry of entries){
      if(!entry.isIntersecting)continue
      entry.target.classList.add('visible')
      observer.unobserve(entry.target)
    }
  },{threshold:.08})
  document.querySelectorAll('section,figure,footer').forEach(el=>{
    el.classList.add('reveal')
    observer.observe(el)
  })
}
