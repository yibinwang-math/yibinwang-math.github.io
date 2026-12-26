'use strict'
const get = id => document.getElementById(id)
const all = (selector, root=document) => [...root.querySelectorAll(selector)]
const rail = get('rail')
const nav = rail.querySelector('nav')
const small = matchMedia('(max-width:900px)')
const theme = get('theme')
function updateTheme(){
  theme.setAttribute('aria-pressed', document.documentElement.dataset.theme === 'dark')
}
theme.onclick = () => {
  const html = document.documentElement
  html.dataset.theme = html.dataset.theme === 'dark' ? 'light' : 'dark'
  try { localStorage.setItem('math:theme',html.dataset.theme) } catch {}
  updateTheme()
}
updateTheme()

// The desktop sidebar and the small-screen popup have independent states.
const spread = rail.closest('.spread')
const railToggle = get('rail-toggle')
const railKey = 'math:notes:collapsed'
function setCollapsed(collapsed){
  spread.classList.toggle('collapsed',collapsed)
  railToggle.setAttribute('aria-expanded',String(!collapsed))
  railToggle.title=collapsed?'Expand table of contents':'Collapse table of contents'
  railToggle.setAttribute('aria-label',railToggle.title)
}
try { setCollapsed(localStorage.getItem(railKey)==='1') } catch {}

// Anchor the first visible block while text and formulas reflow.
function readingAnchor(){
  if(!scrollY)return null
  const page=get('overview').getBoundingClientRect()
  const x=page.left+page.width/2
  const top=document.querySelector('.toolbar').getBoundingClientRect().bottom
  for(let y=top+12;y<innerHeight;y+=24){
    const block=document.elementFromPoint(x,y)?.closest('p,li,h1,h2,h3,h4,.label,.display,summary,footer')
    if(block)return block
  }
  return null
}
railToggle.onclick=()=>{
  const anchor=readingAnchor()
  const before=anchor?.getBoundingClientRect().top
  const collapsed=!spread.classList.contains('collapsed')
  setCollapsed(collapsed)
  try { localStorage.setItem(railKey,collapsed?'1':'0') } catch {}
  sizeMath()
  if(anchor)window.scrollBy(0,anchor.getBoundingClientRect().top-before)
  track()
  if(!collapsed)revealCurrent()
}

function showContents(open){
  rail.classList.toggle('open',open)
  get('contents-toggle').setAttribute('aria-expanded',open)
  if(open) revealCurrent()
}
get('contents-toggle').onclick = () => showContents(!rail.classList.contains('open'))
document.addEventListener('click',e=>{
  if(small.matches && !e.target.closest('#contents-toggle') && (!rail.contains(e.target)||e.target.closest('a'))) showContents(false)
})
small.addEventListener('change',()=>showContents(false))

const norm=s=>s.toLowerCase().replace(/[–—‑]/g,'-')
const dialog=get('find')
const query=get('query')
const results=get('matches')
function search(){
  const q=norm(query.value.trim())
  results.replaceChildren()
  const matches=q?searchRows.filter(r=>norm(r.text).includes(q)):searchRows.filter(r=>!r.label && r.id.split('-').length<=2)
  if(!matches.length){
    const p=document.createElement('p')
    p.textContent='No matches in this note.'
    results.append(p)
    return
  }
  for(const {id,label,text} of matches){
    const a=document.createElement('a')
    a.href='#'+id
    a.className='hit'
    const title=document.createElement('strong')
    title.textContent=label||text
    a.append(title)
    if(label){
      const excerpt=document.createElement('span')
      const start=Math.max(0,norm(text).indexOf(q)-36)
      const end=start+145
      excerpt.textContent=(start?'…':'')+text.slice(start,end)+(end<text.length?'…':'')
      a.append(excerpt)
    }
    a.onclick=()=>{
      dialog.close()
      openParents(get(id))
    }
    results.append(a)
  }
}
function showSearch(){
  showContents(false)
  search()
  dialog.showModal()
  query.select()
}
get('search').onclick=showSearch
get('close-search').onclick=()=>dialog.close()
query.oninput=search
query.onkeydown=e=>{if(e.key==='Enter'&&!e.isComposing)results.querySelector('a')?.click()}
document.addEventListener('keydown',e=>{
  if(e.key==='Escape'&&rail.classList.contains('open')){
    showContents(false)
    get('contents-toggle').focus()
  }
  if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){
    e.preventDefault()
    if(!dialog.open) showSearch()
  }
})

// Reuse repeated expressions, preserving the original TeX in each MathML annotation.
const cache=new Map()
for(const el of all('.tex')){
  const displayMode=el.parentNode.classList.contains('display')
  const tex=el.textContent
  const key=(displayMode?'block:':'inline:')+tex
  if(cache.has(key)) el.replaceChildren(cache.get(key).cloneNode(true))
  else {
    katex.render(tex,el,{displayMode,macros:noteMacros,strict:'ignore',trust:false,throwOnError:false})
    if(!displayMode) cache.set(key,el.firstElementChild)
  }
}
cache.clear()
// Index prose and one readable representation of the mathematics.
function plainText(el){
  if(el.classList?.contains('tex'))return el.querySelector('math semantics > :first-child')?.textContent||''
  return el.nodeType===3 ? el.textContent : [...el.childNodes].map(plainText).join('')
}
const searchRows=[]
let section=''
for (const el of all('article h2,article h3,article h4,article .label,article p,.references li')) {
  const text=plainText(el).replace(/\s+/g,' ').trim()
  const heading=el.matches('h2,h3,h4')
  if(heading) section=plainText(el.querySelector('a'))||text
  const target=el.closest('h2') ? el.closest('section') : el.closest('.label') ? el.parentElement : el
  if(!target.id) target.id='p-'+searchRows.length
  const label=heading?'':section||'Overview'
  searchRows.push({id:target.id,label,text})
}

const inlineMath=all('article .tex').filter(el=>!el.parentElement.classList.contains('display')&&(el.querySelector('annotation')?.textContent.length||0)>15)
const displays=all('.display')
function sizeMath(print=false){
  // Leave long displays scrollable on small screens. Fit them to paper for printing.
  displays.forEach(d=>d.style.removeProperty('zoom'))
  inlineMath.forEach(el=>el.classList.remove('wide'))
  const overflow=inlineMath.filter(el=>el.offsetWidth && el.offsetWidth>=el.parentElement.clientWidth)
  overflow.forEach(el=>el.classList.add('wide'))
  const scales=displays.map(d=>d.clientWidth && d.clientWidth/d.scrollWidth)
  displays.forEach((d,i)=>{
    const scale=scales[i]
    const scrollable=!print && scale>0 && scale<=.82
    d.classList.toggle('scrollable',scrollable)
    if(scrollable){
      d.tabIndex=0
      d.setAttribute('role','region')
      d.setAttribute('aria-label','Scroll horizontally for the full expression')
    } else {
      d.removeAttribute('tabindex')
      d.removeAttribute('role')
      d.removeAttribute('aria-label')
    }
    if(scale>0 && scale<1 && (print||scale>.82)) d.style.zoom=String(scale*.985)
  })
}
let resized
window.addEventListener('resize',()=>{
  clearTimeout(resized)
  resized=setTimeout(()=>{sizeMath();track()},150)
})
get('print').onclick=()=>window.print()
let folded=[]
window.addEventListener('beforeprint',()=>{
  folded=all('article details:not([open])')
  folded.forEach(d=>d.open=true)
  sizeMath(true)
})
window.addEventListener('afterprint',()=>{
  folded.forEach(d=>d.open=false)
  sizeMath()
})

const entries=all('a',nav).map(a=>({link:a,target:get(a.hash.slice(1))}))
const progress=get('progress')
let current
function revealCurrent(){
  if(!current)return
  const group=current.closest('details')
  if(group)group.open=true
  if(!nav.clientHeight)return
  const top=current.getBoundingClientRect().top-nav.getBoundingClientRect().top
  if(top<0||top+current.offsetHeight>nav.clientHeight)nav.scrollTop+=top-nav.clientHeight*.3
}
function track(){
  const end=document.documentElement.scrollHeight-innerHeight
  progress.style.transform='scaleX('+Math.max(0,Math.min(1,scrollY/end))+')'
  let lo=0,hi=entries.length
  while(lo+1<hi){
    const mid=(lo+hi)>>1
    if(entries[mid].target.getBoundingClientRect().top<145)lo=mid
    else hi=mid
  }
  const next=entries[lo].link
  if(current===next)return
  current?.removeAttribute('aria-current')
  current=next
  current.setAttribute('aria-current','location')
  revealCurrent()
}
function openParents(el){
  for(let p=el;p;p=p.parentElement)if(p.matches('details'))p.open=true
}
function jump(){
  const el=get(location.hash.slice(1))
  if(el){
    openParents(el)
    el.scrollIntoView()
  }
  track()
}
let scheduled=false
window.addEventListener('scroll',()=>{
  if(scheduled)return
  scheduled=true
  requestAnimationFrame(()=>{scheduled=false;track()})
},{passive:true})
window.addEventListener('hashchange',jump)
// Expanding a whole assignment should measure the page once per frame.
let mathFrame
document.querySelector('article').addEventListener('toggle',e=>{
  if(e.target.open && !mathFrame) mathFrame=requestAnimationFrame(()=>{
    mathFrame=0
    sizeMath()
  })
},true)
document.fonts.ready.then(()=>{sizeMath();jump()})
track()

