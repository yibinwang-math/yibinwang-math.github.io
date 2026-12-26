const $ = (s, base=document) => base.querySelector(s)
const $$ = (s, base=document) => Array.from(base.querySelectorAll(s))
const esc = s=>String(s??'').replace(/[&<>"']/g, t=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[t]))
const safeUrl = url=> /^(?:https?:\/\/|(?:\.\/)?assets\/|#)/i.test(url) ? esc(url) : '#'
const icons = {
  cap:'<path d="m2 9 10-5 10 5-10 5L2 9Zm4 2v5q6 5 12 0v-5m4-2v7"/>',
  left:'<path d="m15 5-7 7 7 7"/>',
  right:'<path d="m9 5 7 7-7 7"/>',
  search:'<circle cx="10.5" cy="10.5" r="7.4"/><path d="m16 16 5.2 5.2"/>',
  moon:'<path d="M20.8 14.1A9 9 0 0 1 10 3.1a9 9 0 1 0 10.8 11Z"/>',
  sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.4 1.4m11.2 11.2L19 19M5 19l1.4-1.4M17.6 6.4 19 5"/>',
  menu:'<path d="M3 6h18M3 12h18M3 18h18"/>',
  mail:'<rect x="2" y="4.5" width="20" height="15" rx="2.6"/><path d="m3 6 9 7 9-7"/>',
  file:'<path d="M14 2.5H6q-2 0-2 2v15q0 2 2 2h12q2 0 2-2v-11ZM14 3v6h6M8 13h8M8 17h6"/>',
  close:'<path d="m5 5 14 14M5 19 19 5"/>',
  grid:'<rect x="3" y="3" width="7" height="7" rx="1.3"/><rect x="14" y="3" width="7" height="7" rx="1.3"/><rect x="3" y="14" width="7" height="7" rx="1.3"/><rect x="14" y="14" width="7" height="7" rx="1.3"/>',
  book:'<path d="M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14"/>',
  edit:'<path d="M13 5H5q-2 0-2 2v12q0 2 2 2h12q2 0 2-2v-8M9 15l1-4 9-9 3 3-9 9ZM17 4l3 3"/>',
  calendar:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
  clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.5 2"/>',
  list:'<path d="M8 6h13M8 12h13M8 18h13M3 6h.2M3 12h.2M3 18h.2"/>',
  copy:'<rect x="8" y="8" width="13" height="13" rx="2"/><path d="M15 5V4q0-1-2-1H5Q3 3 3 5v9q0 2 2 2"/>',
  print:'<path d="M6 9V3h12v6M6 17H3V9h18v8h-3M6 14h12v7H6z"/>',
  external:'<path d="M6 18 18 6M7 6h11v11"/>',
  down:'<path d="m6 9 6 6 6-6"/>',
  plus:'<path d="M4 12h16M12 4v16"/>',
  folder:'<path d="M2 5q0-1 2-1h5l2 3h9q2 0 2 2v9q0 2-2 2H4q-2 0-2-2z"/>'
}
const icon=(id,size=21)=>'<svg aria-hidden="true" width="'+size+'" height="'+size+'" viewBox="0 0 24 24" stroke="currentColor" fill="none" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">'+icons[id]+'</svg>'
const main=$('#main'), popup=$('#popup'), header=$('#header')
const navNames={home:'Home',research:'(Pre)publications',seminars:'Seminars',teaching:'Teaching',notes:'Notes',misc:'Miscellany'}
const miscTitle='杂谈'
const formatDate=d=>new Date(d+'T12:00:00').toLocaleDateString('en-US',{month:'short',day:'numeric',year:'numeric'})
const sampleTag='<span class="example">Sample</span>'
const courses=()=>profile.lectures.filter(l=>!l.sample)
const courseId=l=>l.id||l.title.toLowerCase().trim().replace(/\s+/g,'-')
const coursePath=l=>'teaching/'+encodeURIComponent(courseId(l))
const fullName=profile.chineseName?`${profile.name} (${profile.chineseName})`:profile.name
const brand=`<a class="brand" href="#home"><img width="44" height="44" src="${esc(profile.avatar)}" alt=""><span lang="zh-Hans">${esc(profile.nickname||profile.name)}</span></a>`
const affiliation=`<a href="${safeUrl(profile.institutionUrl)}" target="_blank" rel="noopener noreferrer">${esc(profile.institution)}</a>, ${esc(profile.university)}`
const advisor=profile.advisorUrl
  ?`<a class="advisor" href="${safeUrl(profile.advisorUrl)}" target="_blank" rel="noopener noreferrer">${esc(profile.advisor)}</a>`
  :esc(profile.advisor)
let toastTimer
function toast(msg){
  const info=$('#toast')
  info.textContent=msg
  info.classList.add('visible')
  clearTimeout(toastTimer)
  toastTimer=setTimeout(()=>info.classList.remove('visible'),2700)
}
function headerBar(active){
  const dark=document.documentElement.dataset.theme==='dark'
  header.innerHTML=`<div class="wrap bar">${brand}
    <nav id="nav" aria-label="Main navigation">${Object.entries(navNames).map(([k,v])=>`<a ${active===k?'aria-current="page"':''} href="#${k}">${v}</a>`).join('')}</nav>
    <div class="utilities">
    <button aria-label="Search" title="Search (⌘/Ctrl + K)" data-act="search">${icon('search',22)}</button>
    <button aria-label="${dark?'Switch to light mode':'Switch to dark mode'}" data-act="theme">${icon(dark?'sun':'moon',22)}</button>
    <button aria-label="Toggle navigation" aria-controls="nav" aria-expanded="false" data-act="menu">${icon('menu')}</button>
    </div></div><div id="progress"></div>`
}
function modal(html,kind=''){
  popup.className=kind
  popup.innerHTML=`<button aria-label="Close" class="close" data-act="close">${icon('close')}</button>`+html
  popup.showModal()
  popup.scrollTop=0
}
function showCV(){
  const cvCourses=courses().filter(l=>l.includeInCV!==false)
  const plans=latestSeminars().filter(s=>s.upcoming).map(s=>
    `<p>${esc(s.term)} · <a href="#seminars/${esc(s.id)}">${esc(s.title)}</a><br><small>${s.talks.map(t=>talkLink(s,t)).join('<br>')}</small></p>`).join('')
  const myTalks=seminars.flatMap(s=>{
    if(s.upcoming)return []
    const path='#seminars/'+esc(s.id)
    const rows=s.talks.map(t=>({date:t.date,html:`<p>${formatDate(t.date)} · ${esc(t.title)}<br><small><a href="${path}/${esc(talkKey(t))}">${esc(s.title)} · ${esc(s.term)}</a></small></p>`}))
    if(s.contribution){
      const titles=(s.recordings||[]).filter(r=>r.mine).map(r=>`<br><a href="${path}/${esc(r.posted)}">${esc(r.title)}</a>`).join('')
      const role=s.organizer===profile.name?'<strong>Organizer</strong> · ':''
      rows.push({date:latestSeminarDate(s),html:`<p>${esc(s.term)} · <a href="${path}">${esc(s.title)}</a><br><small>${role}${esc(s.contribution)}${titles}</small></p>`})
    }
    return rows
  }).sort(newestTalk)
  modal(`<div class="cv"><h2 id="dialog-title">${esc(profile.name)}</h2>
    <a href="mailto:${esc(profile.email)}">${esc(profile.email)}</a>
    <h3>Affiliation</h3><p>${esc(profile.role)}<br>${affiliation}</p>
    ${profile.advisor?`<p>PhD advisor · ${advisor}</p>`:''}
    <h3>Research interests</h3>${profile.bio.map(text=>'<p>'+esc(text.replaceAll('**',''))+'</p>').join('')}
    ${profile.papers.length?'<h3>'+navNames.research+'</h3>'+cvPapers():''}
    ${cvCourses.length?'<h3>Teaching</h3>'+cvCourses.map(l=>`<p><a href="#${esc(coursePath(l))}">${esc(l.title)}</a><br><small>${esc(l.series||l.term)}</small></p>`).join(''):''}
    ${plans?'<h3>Upcoming seminars</h3>'+plans:''}
    ${myTalks.length?'<h3>Seminars</h3>'+myTalks.map(t=>t.html).join(''):''}
    <button class="action primary" data-act="print">${icon('print',18)}Print or save PDF</button></div>`,'resume')
}
// Personal photo previews stay in memory. Site visitors see the configured gallery.
let previewPhotos=[]
const galleryPhotos=()=>previewPhotos.length?previewPhotos:profile.photos
function clearPreview(){
  for(const p of previewPhotos)URL.revokeObjectURL(p.src)
  previewPhotos=[]
}
function selectPhotos(){
  const picker=$('#personal-photos')
  picker.value=''
  picker.onchange=async()=>{
    const results=await Promise.all(Array.from(picker.files,async (file,i)=>{
      const src=URL.createObjectURL(file)
      const test=new Image()
      test.src=src
      try{await test.decode();return {src,alt:'Personal photo '+(i+1)}}
      catch{URL.revokeObjectURL(src);return null}
    }))
    const valid=results.filter(Boolean)
    if(!valid.length){toast('Choose a supported image file.');return}
    clearPreview()
    previewPhotos=valid
    if(picker.isConnected)render()
    toast('Preview only. Photos stay on this device until you reload.')
  }
  picker.click()
}
function photoControls(){
  if(galleryPhotos().length<2)return ''
  return `<button type="button" class="photo-control" data-act="previous" aria-label="Previous photo">${icon('left',19)}</button>
    <button type="button" class="photo-control" data-act="next" aria-label="Next photo">${icon('right',19)}</button>`
}
function album(){
  const photos=galleryPhotos()
  if(!photos.length)return `<section class="album" aria-label="Personal photos">
    <input id="personal-photos" type="file" multiple accept="image/jpeg,image/png,image/webp,image/avif,image/gif" hidden>
    <button class="photo-picker" data-act="add-photos" aria-label="Choose personal photos">
      <img src="assets/camera.svg" width="140" height="103" alt="">
      <span class="pick-label">${icon('plus',18)}Add personal photos</span>
      <small>Preview on this device</small>
    </button></section>`
  return `<section class="album" aria-label="Photo gallery" aria-roledescription="carousel">
    ${previewPhotos.length?`<button data-act="clear-preview" class="clear-preview" aria-label="Clear photo preview">${icon('close',18)}</button>`:''}<div class="picture" tabindex="0" role="button" aria-label="Enlarge photo" data-act="lightbox">
    ${photos.map((p,i)=>`<img src="${esc(p.src)}" style="object-position:${esc(p.position||'center')}" draggable="false" alt="${esc(p.alt)}" class="${i?'':'show'}" aria-hidden="${!!i}">`).join('')}</div>
    ${photoControls()}</section>`
}
let photoIndex=0,ignoreClick=false
function photoAt(idx){
  const photos=galleryPhotos()
  if(!photos.length)return
  photoIndex=(idx+photos.length)%photos.length
  $$('.picture img').forEach((img,i)=>{img.classList.toggle('show',i===photoIndex);img.setAttribute('aria-hidden',i!==photoIndex)})
  if(popup.open && popup.classList.contains('lightbox')){
    const photo=photos[photoIndex]
    $('.large-photo').src=photo.src
    $('.large-photo').alt=photo.alt
  }
}
function swipe(){
  let x,y
  const box=$('.picture')
  if(!box)return
  box.onpointerdown=e=>{x=e.clientX;y=e.clientY;ignoreClick=false;box.setPointerCapture(e.pointerId)}
  box.onpointerup=e=>{
    if(Math.abs(e.clientX-x)>32 && Math.abs(e.clientY-y)<80){
      ignoreClick=true
      photoAt(photoIndex+(e.clientX<x?1:-1))
    }
  }
  box.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();ignoreClick=false;box.click()}}
}
function home(){
  const recent=allNotes().filter(n=>!n.sample&&!n.course).slice(0,3)
  const cv=profile.cv?`<a class="action secondary" href="${safeUrl(profile.cv)}" target="_blank" rel="noopener noreferrer" aria-label="CV (PDF, opens in a new tab)" title="Curriculum vitae (PDF)">${icon('file',19)}CV</a>`:`<button class="action secondary" data-act="cv">${icon('file',19)}CV</button>`
  return `<section class="hero"><img src="${esc(profile.cover)}" class="cover" alt="">
    <div class="wrap intro">${album()}
    <div class="greeting">
      <h1><span>Hi, I’m <em>${esc(profile.name)}</em></span>${profile.chineseName?` <span class="chinese-name" lang="zh-Hans">${esc(profile.chineseName)}</span>`:''}</h1>
      <div class="bio"><p>I’m a ${esc(profile.role)} at the ${affiliation}.${profile.advisor?` My advisor is ${advisor}.`:''}</p>
        ${profile.bio.map(b=>'<p>'+esc(b).replace(/\*\*(.+?)\*\*/g,'<strong>$1</strong>')+'</p>').join('')}</div>
      <div class="contact"><a href="mailto:${esc(profile.email)}" class="action primary">${icon('mail',19)}${esc(profile.email)}</a>${cv}</div>
    </div>
    </div></section>
    ${recent.length?`<div class="wrap recent"><div class="section-heading"><h2>Recent notes</h2>
    <a href="#notes" class="more">${icon('grid',17)}All notes</a></div>
    <div class="cards">${recent.map(n=>noteCard(n)).join('')}</div></div>`:''}`
}
function noteCard(n,heading='h3'){
  const artwork=n.cover
    ?`<div class="art illustrated"><img src="${safeUrl(n.cover)}" alt=""></div>`
    :cover(n.art)
  return `<a class="note-card" href="${noteUrl(n)}">${artwork}
  <div class="card-copy"><div class="meta">${noteDesignation(n)||noteTags(n)}<time>${noteDate(n)}</time></div>
  <${heading} class="card-title">${esc(n.title)}</${heading}><p>${esc(n.summary)}</p>${n.designation?noteTags(n):''}</div></a>`
}
const paperStatus=p=>p.status||(p.arxiv?'Preprint':'In progress')
const arxivLabel=p=>p.arxiv?'arXiv:'+p.arxiv:''
const paperSummary=p=>[paperStatus(p),p.workingTitle&&'Working title',arxivLabel(p)].filter(Boolean).join(' · ')
function paperSource(p){
  const status='<span>'+esc(paperStatus(p))+'</span>'
  if(!p.arxiv)return status
  return status+`<a href="https://arxiv.org/abs/${esc(p.arxiv)}" target="_blank" rel="noopener noreferrer">${esc(arxivLabel(p))}${icon('external',16)}</a>`
}
const authorList=new Intl.ListFormat('en',{style:'long',type:'conjunction'})
function paperCredit(p,html=false){
  const parts=[], text=html?esc:String
  if(p.coauthors?.length)parts.push('joint work with '+text(authorList.format(p.coauthors)))
  if(p.supervisor){
    const name=html&&p.supervisorUrl
      ?`<a href="${safeUrl(p.supervisorUrl)}" target="_blank" rel="noopener noreferrer">${esc(p.supervisor)}</a>`
      :text(p.supervisor)
    parts.push('under the supervision of '+name)
  }
  return parts.length?'('+parts.join(', ')+')':''
}
function paperAuthors(p){
  const byline=paperCredit(p,true)
  return byline?'<p class="paper-authors">'+byline+'</p>':''
}
function paperTitle(p){
  return esc(p.title)+(p.workingTitle?' <small class="working-title">(working title)</small>':'')
}
function cvPapers(){
  return `<ol class="cv-papers">${profile.papers.map(p=>`<li><strong>${paperTitle(p)}</strong>
    ${paperAuthors(p)}<div class="paper-info">${paperSource(p)}</div></li>`).join('')}</ol>`
}
const pageHead=key=>`<div class="pagehead"><h1>${navNames[key]}</h1></div>`
function research(selected){
  const papers=profile.papers
  const toggle=papers.filter(p=>p.abstract).length>1?'<button class="more" data-act="all-abstracts">Show all abstracts</button>':''
  return `<div class="wrap inner research"><div class="pagehead"><h1>${navNames.research}</h1>${toggle}</div>
    <ol class="papers">${papers.map(p=>{
      const id=esc(p.id), open=selected===p.id
      return `<li id="paper-${id}"><h2>${paperTitle(p)}</h2>${paperAuthors(p)}
        <div class="paper-info">${paperSource(p)}
          ${p.abstract?`<button data-act="abstract" aria-expanded="${open}" aria-controls="abstract-${id}">${p.draft?'Draft abstract':'Abstract'}${icon('down',16)}</button>`:''}
        </div>
        ${p.abstract?`<div class="paper-abstract" id="abstract-${id}" ${open?'':'hidden'}>${mdHtml(p.abstract)}</div>`:''}
      </li>`
    }).join('')}</ol></div>`
}
function toggleAbstracts(target){
  const all=$$('[data-act=abstract]'), group=$('[data-act=all-abstracts]')
  const one=target.dataset.act==='abstract'
  const open=one?target.getAttribute('aria-expanded')!=='true':all.some(b=>b.getAttribute('aria-expanded')!=='true')
  for(const button of one?[target]:all){
    button.setAttribute('aria-expanded',open)
    document.getElementById(button.getAttribute('aria-controls')).hidden=!open
  }
  if(group)group.textContent=all.every(b=>b.getAttribute('aria-expanded')==='true')?'Hide all abstracts':'Show all abstracts'
}
function newestTalk(a,b){return (b.date||'').localeCompare(a.date||'')}
function talkKey(t){return t.id||t.date}
function talkLink(s,t){
  return `<a href="#seminars/${esc(s.id)}/${esc(talkKey(t))}">${esc(t.title)}</a>`
}
function seminarTerm(s){return (s.upcoming?'Upcoming · ':'')+s.term}
function orderedTalks(s){return s.upcoming?s.talks:[...s.talks].sort(newestTalk)}
function latestSeminarDate(s){
  const dates=s.talks.map(t=>t.date).filter(Boolean)
  if(!dates.length && s.recordings)dates.push(...s.recordings.map(r=>r.posted))
  return dates.sort().pop()||s.end||s.start||''
}
function latestSeminars(){
  return [...seminars].sort((a,b)=>Number(!!b.upcoming)-Number(!!a.upcoming)||latestSeminarDate(b).localeCompare(latestSeminarDate(a)))
}
function seminarDates(s){
  if(!s.start)return ''
  const dateFormat=new Intl.DateTimeFormat('en-US',{month:'long',day:'numeric',year:'numeric'})
  return s.end?dateFormat.formatRange(new Date(s.start+'T12:00:00'),new Date(s.end+'T12:00:00')):formatDate(s.start)
}
function seminarDetails(s,html=false){
  const details=[seminarDates(s),s.venue,s.contribution].filter(Boolean).join(' · ')
  const info=s.organizerInfo?' ('+s.organizerInfo+')':''
  const organizer=s.organizer?'Organized by '+(html
    ?'<strong>'+esc(s.organizer)+'</strong>'+esc(info)
    :s.organizer+info):''
  if(!html)return [organizer,details].filter(Boolean).join(' · ')
  return [organizer,esc(details)].filter(Boolean).map(line=>'<p class="seminar-meta">'+line+'</p>').join('')
}
function seminarIndex(){
  return `<div class="wrap inner seminar-index">${pageHead('seminars')}
    ${latestSeminars().map(s=>`<section class="seminar-row">
      <div class="seminar-term">${s.upcoming?'<span class="upcoming">Upcoming</span>':''}${esc(s.term)}</div>
      <div><h2><a href="#seminars/${esc(s.id)}">${esc(s.title)} ${icon('right',20)}</a></h2>
      ${seminarDetails(s,true)}
      ${s.upcoming?`<div class="session-link"><span>My planned talks</span>
        ${s.talks.map(t=>talkLink(s,t)).join('')}</div>`:orderedTalks(s).map(t=>`<div class="session-link">
        <span>My talk · ${formatDate(t.date)}</span>
        ${talkLink(s,t)}
      </div>`).join('')}
      ${s.recordings?.length?`<div class="recording-links">
        <a href="#seminars/${esc(s.id)}" class="more">Overview and recordings (${s.recordings.length}) ${icon('right',16)}</a>
        ${videoLink(s.recordings[0])}
      </div>`:`<a href="#seminars/${esc(s.id)}" class="more">Overview and references ${icon('right',16)}</a>`}
      </div></section>`).join('')}</div>`
}
function seminarText(text){
  // Keep short mathematical compounds together on narrow screens.
  return mdHtml(text.replace(/\$([pL])\$-(adic|divisible|functions|series)/g,'*$1*\u2011$2'))
}
function videoLink(r){
  return `<a class="more" href="${safeUrl(r.url)}" target="_blank" rel="noopener noreferrer" aria-label="Watch on Bilibili: ${esc(r.title)}">Watch on Bilibili ${icon('external',15)}</a>`
}
function seminarRecordings(s){
  if(!s.recordings?.length)return ''
  return `<section class="recordings"><h2>${s.recordings.every(r=>r.mine)?'My talks':'Seminar recordings'}</h2>
    ${s.recordings.map(r=>`<div class="recording" id="session-${esc(r.posted)}">
      <h3>${esc(r.title)}</h3>
      <div class="recording-links">
        <time datetime="${esc(r.posted)}">Posted ${formatDate(r.posted)}</time>
        ${videoLink(r)}
      </div>
      ${r.abstract?seminarText(r.abstract):''}
      ${r.note?noteLink(r.note,'Notes'):''}
    </div>`).join('')}
  </section>`
}
function talkReadings(s,t){
  return (t.readings||[t]).map(({reference,sections,page})=>{
    const ref=s.references?.find(r=>r.key===reference)
    return ref?.url?{...ref,sections,url:ref.url+(page?'#page='+page:'')}:null
  }).filter(Boolean)
}
function seminarPage(s){
  const title=esc(s.title).replace(/\b[A-Za-z]+[-–][A-Za-z]+\b/g,'<span class="compound">$&</span>')
  return `<article class="wrap inner seminar-page">
    <div class="seminar-nav"><a class="more" href="#seminars">${icon('left',16)}All seminars</a>
      ${s.program?`<a class="more" href="${safeUrl(s.program)}" target="_blank" rel="noopener noreferrer">${icon('file',17)}Program (PDF)</a>`:''}
    </div>
    <header data-detail="${esc(s.id)}"><p class="seminar-term">${esc(seminarTerm(s))}</p><h1>${title}</h1>
      ${seminarDetails(s,true)}
      ${s.schedule?`<p class="seminar-schedule">${esc(s.schedule)}</p>`:''}</header>
    <section><h2>Overview</h2>${seminarText(s.overview)}</section>
    ${seminarRecordings(s)}
    ${orderedTalks(s).map(t=>{
      const readings=talkReadings(s,t)
      return `<section class="seminar-talk" id="session-${esc(talkKey(t))}">
        <p class="seminar-term">${s.upcoming?'Planned talk':'My talk'}${t.date?` · <time datetime="${esc(t.date)}">${formatDate(t.date)}</time>`:''} · ${esc(profile.name)}</p>
        <h2>${esc(t.title)}</h2>
        ${readings.length?`<div class="seminar-readings">${readings.map(r=>
          `<a class="seminar-reading" href="${safeUrl(r.url)}" target="_blank" rel="noopener noreferrer" title="${esc(r.authors+' — '+r.title)}">[${esc(r.key)}]${r.sections?' '+esc(r.sections):''} ${icon('external',15)}</a>`
        ).join('')}</div>`:''}
        ${t.abstract?`<h3>Abstract</h3>${seminarText(t.abstract)}`:''}
        ${t.note?noteLink(t.note,'Notes'):''}
      </section>`
    }).join('')}
    ${s.references?.length?`<section class="reading-list"><h2>${s.recordings?.length?'Further reading':'References'}</h2>
      <dl>${s.references.map(r=>`<div><dt>[${esc(r.key)}]</dt><dd>${esc(r.authors)}.
        <a href="${safeUrl(r.url)}" target="_blank" rel="noopener noreferrer">${esc(r.title)}</a>.
        <span>${esc(r.publication)}</span></dd></div>`).join('')}</dl></section>`:''}
  </article>`
}
function teachingIndex(){
  return `<div class="wrap inner seminar-index">${pageHead('teaching')}
    ${courses().map(l=>`<section class="seminar-row">
      <div class="seminar-term">${esc(l.term||l.series)}</div>
      <div><h2><a href="#${esc(coursePath(l))}">${esc(l.title)} ${icon('right',20)}</a></h2>
        ${l.university?`<p class="seminar-meta"><strong>${esc(l.university)}</strong></p>`:''}
        ${homeworkCredit(l)}
        ${l.description?`<p class="seminar-meta">${esc(l.description)}</p>`:''}
        <div class="recording-links">
          <a class="more" href="#${esc(coursePath(l))}">Course materials ${icon('right',16)}</a>
          ${l.homework?.length?`<a class="more" href="#${esc(coursePath(l))}/homework">Homework solutions ${icon('right',16)}</a>`:''}
          ${coursePdf(l)}
          ${courseVideo(l)}
        </div>
      </div>
    </section>`).join('')}</div>`
}
function courseVideo(l){
  return l.url?`<a class="more" href="${safeUrl(l.url)}" target="_blank" rel="noopener noreferrer">${esc(l.videoLabel||'Watch video')}${icon('external',16)}</a>`:''
}
function coursePdf(l,featured=false){
  if(!l.pdf)return ''
  const pages=featured&&l.pages?`<span>${esc(l.pages)} pages</span>`:''
  return `<a class="${featured?'action primary course-pdf':'more'}" href="${safeUrl(l.pdf+'?v='+l.pages)}" target="_blank" rel="noopener noreferrer">${icon('file',18)}Full notes (PDF)${pages}</a>`
}
function courseReadings(l,selected){
  const entries=(l.chapters||[]).filter(c=>c.page&&!!c.selected===selected)
  if(!entries.length)return ''
  return `<section>
    <h2 class="course-contents-title">${selected?'Selected topics':'Tutorial notes'}</h2>
    <ol class="course-contents">${entries.map(c=>`<li>
      <a href="${esc(c.page)}">
        <span>${esc(c.when)}</span><strong>${esc(c.title)}</strong>${icon('book',18)}
      </a>
    </li>`).join('')}</ol>
  </section>`
}
function homeworkCredit(l){
  if(!l.solutionsBy)return ''
  return `<p class="homework-credit">Homework solutions provided by <strong>${esc(l.solutionsBy)}</strong>, a ${esc(l.university)} undergraduate who entered in ${esc(l.entryYear)}.</p>`
}
function solutionList(items){
  return `<ol class="homework-list">${items.map(h=>`<li>
      <a class="homework-title" href="${esc(h.page)}">
        <strong>${esc(h.title)}</strong> ${esc(h.subject)} ${icon('right',18)}
      </a>
      <div class="recording-links">
        <a class="more" href="${esc(h.page)}">${icon('book',16)}English solutions (${esc(h.count)})</a>
        <a class="more" href="${esc(h.page.replace('index.html','solutions.pdf'))}" target="_blank" rel="noopener noreferrer">${icon('file',16)}Solutions (PDF)</a>
        <a class="more" href="${safeUrl(h.pdf)}" target="_blank" rel="noopener noreferrer">Problem sheet (PDF) ${icon('external',16)}</a>
      </div>
    </li>`).join('')}</ol>`
}
function courseHomework(l){
  if(!l.homework?.length)return ''
  return `<section class="course-homework">
    <h2 class="course-contents-title">Homework solutions</h2>
    <div class="assignment-info">
      <p>This semester’s assignments are drawn from <a href="https://faculty.bicmr.pku.edu.cn/~lxiao/2022fall/2022fall.htm" target="_blank" rel="noopener noreferrer">Liang Xiao’s Fall 2022 Honor Algebra I course at Peking University ${icon('external',15)}</a>.</p>
      ${homeworkCredit(l)}
      <p class="sheet-note">The linked sheets for Homework 1 and 2 are the Fall 2023 versions.</p>
    </div>
    ${solutionList(l.homework)}
  </section>${l.exams?.length?`<section class="course-homework course-exams">
    <h2 class="course-contents-title">Practice and alternative finals</h2>
    <p>Unofficial solutions to two papers from the course archive.</p>
    ${solutionList(l.exams)}
  </section>`:''}`
}
function coursePage(l){
  return `<article class="wrap inner seminar-page">
    <div class="seminar-nav"><a class="more" href="#teaching">${icon('left',16)}Back to Teaching</a>
    </div>
    <header data-detail="${esc(courseId(l))}">
      ${l.series||l.term?`<p class="seminar-term">${l.university?esc(l.university)+' · ':''}${esc(l.series||l.term)}</p>`:''}
      <h1>${esc(l.title)}</h1>
      ${l.description?`<p>${esc(l.description)}</p>`:''}
      <div class="course-links">
        ${coursePdf(l,true)}
        ${l.homework?.length?`<a class="more" href="#${esc(coursePath(l))}/homework">${icon('book',18)}Homework solutions</a>`:''}
        ${l.exams?.length?`<a class="more" href="#${esc(coursePath(l))}/exams">${icon('book',18)}Exam solutions</a>`:''}
        ${courseVideo(l)}
        ${l.note?noteLink(l.note,'Lecture notes'):''}
      </div>
    </header>
    ${l.topics?.length?`<section>
      <h2>Topics</h2>
      <ol class="course-topics">${l.topics.map(topic=>`<li>${esc(topic)}</li>`).join('')}</ol>
    </section>`:''}
    ${courseReadings(l,false)}
    ${courseHomework(l)}
    ${courseReadings(l,true)}
  </article>`
}
function miscPage(){
  const {zhihu,body}=profile.misc
  return `<article class="wrap inner misc" lang="zh-Hans">
    <header class="misc-heading">
      <h1>${miscTitle}</h1>
      <a class="more" href="${safeUrl(zhihu)}" target="_blank" rel="noopener noreferrer">我的知乎主页 ${icon('external',17)}</a>
      <a class="misc-picture" href="assets/misc-summer.jpg" target="_blank" rel="noopener noreferrer" aria-label="在新标签页查看插画原图">
        <img src="assets/misc-summer.jpg" width="1200" height="1631" alt="棕榈树下，手持白色宽檐帽的蓝发女孩">
      </a>
    </header>
    ${body.trim()?`<div class="prose">${mdHtml(body)}</div>`:''}
  </article>`
}
function render(){
  const [route,id,anchor]=location.hash.slice(1).split('/')
  const page=route==='talks'?'seminars':route==='lectures'?'teaching':route
  const article=['note','edit'].includes(page)&&findNote(id)
  if(article?.page){
    location.replace(article.page+(anchor?'#'+encodeURIComponent(anchor):''))
    return
  }
  if(page==='main'){main.focus();history.replaceState(null,'',lastRoute);return}
  lastRoute=location.href
  popup.close()
  const active=['edit','note'].includes(page)?'notes':Object.hasOwn(navNames,page)?page:'home'
  headerBar(active)
  const pageTitle=page==='misc'?miscTitle:page==='note'?findNote(id)?.title||'Notes':navNames[active]
  document.title=active==='home'?fullName+' · Mathematics':pageTitle+' · '+profile.name
  document.body.dataset.page=page||'home'
  if(page==='edit') editor(id)
  else if(page==='note') readNote(id)
  else if(page==='notes') archive()
  else if(page==='misc') main.innerHTML=miscPage()
  else if(page==='research') main.innerHTML=research(id)
  else if(page==='seminars'){
    const seminar=seminars.find(s=>s.id===id)
    main.innerHTML=seminar?seminarPage(seminar):seminarIndex()
    if(seminar)document.title=seminar.title+' · '+seminar.term+' · '+profile.name
  }
  else if(page==='teaching'){
    const course=courses().find(l=>encodeURIComponent(courseId(l))===id)
    main.innerHTML=course?coursePage(course):teachingIndex()
    if(course)document.title=[course.title,course.term||course.series,profile.name].filter(Boolean).join(' · ')
  }
  else {main.innerHTML=home();photoIndex=0;swipe()}
  $('#footer').innerHTML=`<span>© ${new Date().getFullYear()} ${esc(profile.name)}</span><a href="mailto:${esc(profile.email)}">${esc(profile.email)}</a>`
  window.scrollTo({top:0,behavior:'instant'})
  if(page==='research' && id)document.getElementById('paper-'+id)?.scrollIntoView({block:'nearest'})
  if(page==='teaching' && ['homework','exams'].includes(anchor))main.querySelector(anchor==='exams'?'.course-exams':'.course-homework')?.scrollIntoView()
  if(page==='seminars' && anchor)document.getElementById('session-'+anchor)?.scrollIntoView()
  if(page==='note' && anchor)document.getElementById(anchor)?.scrollIntoView()
  scrollReader()
}
let lastRoute=location.href
document.addEventListener('click',e=>{
  const target=e.target.closest('button,a,[data-act]')
  if(e.target===popup) {
    const b=popup.getBoundingClientRect()
    if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)popup.close()
  }
  if(!target?.matches('[data-act=menu]')){
    $('#nav').classList.remove('open')
    $('[data-act=menu]').setAttribute('aria-expanded','false')
  }
  if(!target)return
  if(target.hash && popup.open)popup.close()
  if(target.hash && target.hash===location.hash){
    if(target.hash.startsWith('#teaching/')||target.hash.startsWith('#research/')||target.hash.startsWith('#seminars/')){render();return}
    popup.close();window.scrollTo(0,0)
  }
  switch(target.dataset.act){
    case 'abstract':
    case 'all-abstracts':toggleAbstracts(target);break
    case 'menu':target.setAttribute('aria-expanded',$('#nav').classList.toggle('open'));break
    case 'theme':{
      const d=document.documentElement
      const dark=d.dataset.theme==='dark'
      d.dataset.theme=dark?'light':'dark'
      try{localStorage.setItem('math:theme',d.dataset.theme)}catch{}
      target.innerHTML=icon(dark?'moon':'sun',22)
      target.setAttribute('aria-label',dark?'Switch to dark mode':'Switch to light mode')
      break
    }
    case 'close':popup.close();break
    case 'cv':showCV();break
    case 'add-photos':selectPhotos();break
    case 'clear-preview':clearPreview();render();break
    case 'print':window.print();break
    case 'search':searchSite();break
    case 'lightbox':{
      if(ignoreClick){ignoreClick=false;break}
      const photo=galleryPhotos()[photoIndex]
      modal(`<div class="large-view"><img id="dialog-title" class="large-photo" data-act="next" src="${esc(photo.src)}" alt="${esc(photo.alt)}">${photoControls()}</div>`,'lightbox')
      break
    }
    case 'previous':photoAt(photoIndex-1);break
    case 'next':photoAt(photoIndex+1);break
    default:readerClick(target,e)
  }
})
document.addEventListener('keydown',e=>{
  if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();if(!popup.open)searchSite()}
  if(e.key==='Escape'){$('#nav').classList.remove('open');$('[data-act=menu]').setAttribute('aria-expanded','false')}
  if($('.album') && (!popup.open || popup.classList.contains('lightbox')) && !e.metaKey && !e.altKey && !e.ctrlKey){
    if(e.key==='ArrowLeft'||e.key==='ArrowRight')photoAt(photoIndex+(e.key==='ArrowLeft'?-1:1))
  }
})
window.addEventListener('hashchange',render)
window.addEventListener('scroll',scrollReader,{passive:true})
render()

