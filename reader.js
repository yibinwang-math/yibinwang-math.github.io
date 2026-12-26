// Markdown and KaTeX are bundled locally. Parse mathematics before Markdown
// consumes backslashes, underscores, braces or tables inside a formula.
const mathMD=window.markdownit({html:false,linkify:false,typographer:false})
mathMD.inline.ruler.before('escape','tex',(state,silent)=>{
  const {src,pos}=state
  const open=['$$','\\[','\\(','$'].find(token=>src.startsWith(token,pos))
  if(!open)return false
  const close=({'\\[':'\\]','\\(':'\\)'})[open]||open
  let end=src.indexOf(close,pos+open.length)
  while(end>=0 && src[end-1]==='\\' && src[end-2]!=='\\')end=src.indexOf(close,end+close.length)
  if(end<0 || end===pos+open.length)return false
  if(!silent){
    const token=state.push('tex','math',0)
    token.content=src.slice(pos+open.length,end)
    token.displayMode=open==='$$'||open==='\\['
  }
  state.pos=end+close.length
  return true
})
mathMD.renderer.rules.tex=(tokens,index)=>{
  const {content,displayMode}=tokens[index]
  return katex.renderToString(content,{displayMode,throwOnError:false,strict:'ignore',trust:false,maxSize:20,maxExpand:1000})
}
mathMD.renderer.rules.table_open=()=>'<div class="table-wrap"><table>'
mathMD.renderer.rules.table_close=()=>'</table></div>'
mathMD.renderer.rules.image=(tokens,i)=>{
  const src=tokens[i].attrGet('src')
  return /^(\.\/)?assets\//.test(src)?'<img src="'+esc(src)+'" alt="'+esc(tokens[i].content)+'">':esc(tokens[i].content)
}
const mdHtml=body=>mathMD.render(body)
const canEditNotes=location.protocol==='file:' ||
  (['http:','https:'].includes(location.protocol) && ['localhost','127.0.0.1','[::1]'].includes(location.hostname))
const draftKey='aoi-math:notes:v1'
let localNotes=[]
try {localNotes=JSON.parse(localStorage.getItem(draftKey))||[]} catch{}
function allNotes(){
  const result=new Map(library.filter(n=>!n.sample).map(n=>[n.id,n]))
  localNotes.forEach(n=>result.set(n.id,n))
  articles.forEach(n=>result.set(n.id,n))
  // Keep the tutorials in course order below the other notes.
  return [...result.values()].sort((a,b)=>b.date.localeCompare(a.date)).concat(honorTutorials)
}
const findNote=id=>allNotes().find(n=>n.id===id)
const isLocal=id=>localNotes.some(n=>n.id===id)
const noteTopics=n=>[n.topic,...(n.tags||[])]
const topics=()=>Array.from(new Set(allNotes().flatMap(noteTopics)))
const noteTags=n=>'<span class="note-tags">'+noteTopics(n).map(t=>'<span class="category '+n.art+'">'+esc(t)+'</span>').join('')+'</span>'
const noteUrl=n=>n.page||'#note/'+n.id
const noteDesignation=n=>n.designation?'<strong class="note-designation">'+icon('cap',20)+esc(n.designation)+'</strong>':''
const noteDate=n=>n.page?n.date:formatDate(n.date)
const noteLink=(id,label)=>{
  const n=findNote(id)
  return n?'<a class="more" href="'+noteUrl(n)+'">'+icon('book',17)+esc(label||n.title)+'</a>':''
}
function matchText(str,q){
  const normalize=s=>s.toLowerCase().replace(/[‐‑–—]/g,'-').replace(/₂/g,'2')
  const target=normalize(str)
  return normalize(q).trim().split(/\s+/).every(w=>target.includes(w))
}
function noteMatch(n,q){
  return matchText([n.title,n.designation,...noteTopics(n),n.summary,n.body,n.date].join(' '),q)
}
const localMark=n=>isLocal(n.id)?'<small class="local">Local</small>':''
const searchInput=(id,hint)=>'<label class="field">'+icon('search',20)+'<input type="search" autocomplete="off" aria-label="'+hint+'" id="'+id+'" placeholder="'+hint+'"></label>'
const empty='<div class="empty">No results. Try a different search.</div>'
function searchSite(){
  modal('<h2 id="dialog-title">Search</h2>'+searchInput('global-filter','Search this site')+'<div id="results"></div>','search-modal')
  const input=$('#global-filter')
  function refresh(){
    const q=input.value.trim()
    const result=(url,title,t,detail)=>'<a class="result" href="'+(url.startsWith('notes/')?url:'#'+url)+'"><small>'+esc(t)+'</small><h3>'+esc(title)+'</h3><p>'+esc(detail)+'</p></a>'
    const bio=profile.bio.join(' ').replaceAll('**','')
    const items=[
      ...profile.papers.filter(p=>matchText([navNames.research,'Research',p.title,paperCredit(p),paperSummary(p),p.abstract].join(' '),q))
        .map(p=>result('research/'+p.id,p.title,navNames.research+' · '+paperSummary(p),paperCredit(p))),
      ...(q && matchText([fullName,profile.nickname,profile.email,profile.institution,profile.university,profile.advisor,bio].join(' '),q)?[result('home',fullName,'Home','PhD advisor · '+profile.advisor+' · '+bio)]:[]),
      ...(q && matchText([navNames.misc,miscTitle,'我的知乎主页 Zhihu',profile.misc.body].join(' '),q)
        ?[result('misc',miscTitle,navNames.misc,'我的知乎主页')]:[]),
      ...allNotes().filter(n=>noteMatch(n,q)).map(n=>{
        const i=n.body.toLowerCase().indexOf(q.toLowerCase())
        const detail=q&&i!==-1?((i>24?'…':'')+n.body.slice(Math.max(i-24,0),i+55).replace(/[#*$]/g,'')):n.summary
        return result(n.page||'note/'+n.id,n.title,[n.designation||(n.sample?'Sample note':'Notes'),...noteTopics(n)].join(' · '),detail)
      }),
      ...courses().filter(l=>matchText([navNames.teaching,'Lectures Video',l.videoLabel,l.pdf&&'Full tutorial notes PDF',l.title,l.term,l.series,l.description,l.university,
        ...(l.topics||[])].join(' '),q))
        .map(l=>result(coursePath(l),l.title,navNames.teaching,l.series||l.term||l.description)),
      ...courses().flatMap(l=>(l.exams||[])
        .filter(h=>matchText([h.title,h.subject,l.title,'Exam solutions English',l.university].join(' '),q))
        .map(h=>result(h.page,h.title+' · '+h.subject,'Exam solutions · '+l.title,l.university))),
      ...courses().flatMap(l=>(l.homework||[])
        .filter(h=>matchText([h.title,h.subject,l.title,'Homework solutions English',l.solutionsBy,l.university,l.entryYear].join(' '),q))
        .map(h=>result(h.page,h.title+' · '+h.subject,'Homework solutions · '+l.title,l.solutionsBy+' · '+l.university))),
      ...latestSeminars().flatMap(s=>{
        const path='seminars/'+s.id
        const label=seminarTerm(s)+' · '+s.title
        const series=['Seminars',label,seminarDetails(s),s.overview,s.schedule,
          ...(s.references||[]).map(r=>[r.key,r.title,r.authors,r.publication].join(' '))].join(' ')
        const matches=matchText(series,q)?[result(path,s.title,'Seminars · '+seminarTerm(s),seminarDetails(s)||s.talks.map(t=>t.title).join(' · '))]:[]
        for(const t of orderedTalks(s)){
          const when=t.date?formatDate(t.date):s.term
          if(matchText(['Seminars Talks',label,t.date,when,t.title,t.abstract,
            ...talkReadings(s,t).flatMap(r=>[r.key,r.sections,r.authors,r.title])].join(' '),q))
            matches.push(result(path+'/'+talkKey(t),t.title,(s.upcoming?'Planned talk · ':'My talk · ')+when,label))
        }
        for(const r of s.recordings||[]){
          if(matchText(['Seminars Recordings Video Bilibili',label,r.posted,formatDate(r.posted),r.title,r.abstract].join(' '),q))
            matches.push(result(path+'/'+r.posted,r.title,(r.mine?'My talk':'Recording')+' · Posted '+formatDate(r.posted),label))
        }
        return matches
      })
    ]
    $('#results').innerHTML=items.join('')||empty
  }
  input.oninput=refresh
  input.onkeydown=e=>{if(e.key==='Enter'&&!e.isComposing)$('#results a')?.click()}
  input.focus()
  refresh()
}
let noteTopic='',noteQuery=''
function archive(){
  const list=allNotes()
  const newNote=canEditNotes?'<a class="action primary" href="#edit">'+icon('edit',18)+'New note</a>':''
  if(!list.length){
    main.innerHTML='<div class="wrap inner archive"><div class="pagehead empty-archive"><h1>Notes</h1>'+newNote+'</div></div>'
    return
  }
  const options=['',...topics()]
  if(!options.includes(noteTopic))noteTopic=''
  main.innerHTML='<div class="wrap inner archive">'+pageHead('notes')+
    '<div class="archive-tools">'+searchInput('filter','Search by title, topic or text')+newNote+'</div>'+
    '<div class="filters">'+options.map(topic=>'<button data-topic="'+esc(topic)+'">'+esc(topic||'All')+'</button>').join('')+
    '<small id="count" role="status"></small></div><div id="note-list"></div></div>'
  const input=$('#filter')
  input.value=noteQuery
  function refresh(){
    $$('.filters button').forEach(el=>el.setAttribute('aria-pressed',el.dataset.topic===noteTopic))
    const matches=list.filter(n=>(!noteTopic||noteTopics(n).includes(noteTopic))&&noteMatch(n,noteQuery))
    $('#count').textContent=matches.length+(matches.length===1?' note':' notes')
    $('#note-list').innerHTML=matches.map(n=>n.cover
      ? '<div class="cards">'+noteCard(n,'h2')+'</div>'
      : '<a class="list-row" href="'+noteUrl(n)+'"><time>'+noteDate(n)+'</time><div>'+noteDesignation(n)+'<h2>'+esc(n.title)+' '+(n.sample?sampleTag:'')+localMark(n)+'</h2><p>'+esc(n.summary)+'</p></div>'+noteTags(n)+'</a>'
    ).join('')||empty
  }
  input.oninput=()=>{noteQuery=input.value;refresh()}
  $('.filters').onclick=e=>{if(e.target.matches('button')){noteTopic=e.target.dataset.topic;refresh()}}
  refresh()
}
function readNote(id){
  const n=findNote(id)
  if(!n){main.innerHTML='<div class="wrap inner"><h1>Note not found</h1><a class="more" href="#notes">All notes</a></div>';return}
  const minutes=Math.max(1,Math.ceil(n.body.split(/\s+/).length/165))
  const editNote=canEditNotes?'<a class="more" href="#edit/'+n.id+'">'+icon('edit',17)+'Edit</a>':''
  const related=allNotes().filter(v=>v.id!==id).sort((a,b)=>Number(noteTopics(b).includes(n.topic))-Number(noteTopics(a).includes(n.topic))).slice(0,3)
  main.innerHTML='<div class="wrap reader"><aside><a class="more back" href="#notes">'+icon('book',18)+'All notes</a><details id="toc" open><summary>'+icon('list',18)+'On this page</summary><nav aria-label="On this page"></nav></details></aside>'+
    '<article><div class="meta"><span class="category '+n.art+'">'+esc(n.topic)+'</span>'+localMark(n)+
    '<div class="article-actions">'+editNote+'<button class="more" data-act="print">'+icon('print',17)+'Print</button></div></div>'+
    '<h1>'+esc(n.title)+'</h1><div class="meta"><span>'+esc(n.sample?'Sample note':profile.name)+'</span><span>'+icon('calendar',16)+formatDate(n.date)+'</span><span>'+icon('clock',16)+minutes+' min read</span></div>'+
    '<div class="abstract"><b>Abstract</b><p>'+esc(n.summary)+'</p></div>'+
    '<section class="prose">'+mdHtml(n.body)+'</section>'+
    (related.length?'<section class="related"><h2>Related notes</h2>'+related.map(t=>noteLink(t.id)).join('')+'</section>':'')+
    '</article></div>'
  const headings=$$('.prose :is(h1,h2,h3,h4)')
  if(!headings.length)$('#toc').hidden=true
  else{
    $('#toc nav').innerHTML=headings.map((h,i)=>{
      h.id='section-'+(i+1)
      const label=h.cloneNode(true)
      $$('.katex-html,annotation',label).forEach(s=>s.remove())
      return '<a data-section="'+h.id+'" class="'+h.localName+'" href="#note/'+n.id+'/'+h.id+'">'+esc(label.textContent)+'</a>'
    }).join('')
    if(matchMedia('(max-width: 800px)').matches)$('#toc').open=false
  }
}
function scrollReader(){
  if(document.body.dataset.page!=='note')return
  const doc=document.documentElement, end=doc.scrollHeight-doc.clientHeight
  $('#progress').style.width=(end?Math.min(100,window.scrollY/end*100):100)+'%'
  const links=$$('#toc a')
  if(!links.length)return
  let current=links[0]
  links.forEach(a=>{if(document.getElementById(a.dataset.section).getBoundingClientRect().top<150)current=a})
  if(end-window.scrollY<3)current=links.at(-1)
  if(current.getAttribute('aria-current'))return
  links.forEach(a=>a.removeAttribute('aria-current'))
  current.setAttribute('aria-current','location')
  const nav=$('#toc nav')
  if(nav.clientHeight && nav.scrollHeight>nav.clientHeight){
    const delta=current.getBoundingClientRect().top-nav.getBoundingClientRect().top
    if(delta<0||delta>nav.clientHeight-40)nav.scrollTop+=delta-50
  }
}
function readerClick(target,e){
  if(target.dataset.section && !e.metaKey && !e.ctrlKey){
    e.preventDefault()
    if(matchMedia('(max-width:800px)').matches)$('#toc').open=false
    history.pushState(null,'',target.href)
    lastRoute=location.href
    const heading=document.getElementById(target.dataset.section)
    requestAnimationFrame(()=>{heading?.scrollIntoView({block:'start'});scrollReader()})
  }
}
function isoToday(){
  const d=new Date()
  return [d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-')
}
function exportNote(n){
  const file=['---',...(n.sample?['sample: true']:[]),'title: '+n.title,'date: '+n.date,'topic: '+n.topic,'art: '+n.art,'summary: '+n.summary,'---',n.body,''].join('\n')
  const url=URL.createObjectURL(new Blob([file],{type:'text/markdown;charset=utf-8'}))
  const link=document.createElement('a')
  link.href=url;link.download=n.id+'.md';link.click()
  setTimeout(()=>URL.revokeObjectURL(url),1500)
}
function editor(id){
  if(!canEditNotes){
    location.replace(id && findNote(id)?'#note/'+id:'#notes')
    return
  }
  const n=findNote(id)||{title:'',topic:'',summary:'',date:isoToday(),body:'',art:'surface'}
  const key=n.id||'note-'+Date.now()
  const arts={surface:'Surface',diagram:'Diagram',torus:'Torus'}
  const recovery='aoi-math:unsaved:'+(n.id||'new')
  let formData=n
  try{formData=JSON.parse(localStorage.getItem(recovery))||n}catch{}
  const input=(field,hint,attrs='')=>'<input id="'+field+'" aria-label="'+hint+'" placeholder="'+hint+'" value="'+esc(formData[field])+'" '+attrs+'>'
  main.innerHTML='<div class="wrap writing"><div class="section-heading"><h2>'+(n.id?'Edit note':'New note')+'</h2><a class="more" href="#'+(n.id?'note/'+n.id:'notes')+'">Back</a></div>'+
    '<form id="editor"><div class="fields">'+input('title','Note title','required')+input('topic','Topic','list="topics" required')+
    '<datalist id="topics">'+topics().map(t=>'<option value="'+esc(t)+'"></option>').join('')+'</datalist>'+input('date','Date','type="date" required')+
    '<label class="select"><select id="art" aria-label="Cover illustration">'+Object.entries(arts).map(([value,label])=>'<option value="'+value+'" '+(value===formData.art?'selected':'')+'>'+label+'</option>').join('')+'</select></label>'+
    input('summary','Summary (optional)')+'</div>'+
    '<div class="draft"><section><h3>Markdown</h3><textarea required id="body" spellcheck="false" aria-label="Note body" placeholder="## Section title&#10;&#10;Use $x^2$ for inline math and $$x^2$$ for display math.&#10;&#10;### Subsection&#10;&#10;> **Definition** Write your definition here.">'+esc(formData.body)+'</textarea></section>'+
    '<section><h3>Live preview</h3><div class="prose" id="preview"></div></section></div>'+
    '<div class="editor-actions"><small id="save-tip">Saved in this browser only. Export a copy for your records.</small><button class="action secondary" id="download" type="button">Export .md</button><button class="action primary" type="submit">Save locally</button></div></form></div>'
  const form=$('#editor')
  if(n.id && isLocal(n.id)){
    const hasFile=library.some(item=>item.id===n.id)
    const revert=document.createElement('button')
    revert.type='button'
    revert.className='more'
    revert.textContent=hasFile?'Restore file version':'Remove local note'
    revert.onclick=()=>{
      const question=hasFile?'Discard this browser’s edits and restore the original file?':'Remove this note from the browser? Export a copy first if you want to keep it.'
      if(!confirm(question))return
      try{
        const updated=localNotes.filter(item=>item.id!==n.id)
        localStorage.setItem(draftKey,JSON.stringify(updated))
        localStorage.removeItem(recovery)
        localNotes=updated
        location.hash=hasFile?'#note/'+n.id:'#notes'
      }catch{toast('Unable to update local storage.')}
    }
    $('.editor-actions').append(revert)
  }
  const collect=()=>Object.fromEntries(['title','topic','date','summary','art','body'].map(k=>[k,$('#'+k).value]))
  const preview=()=>{
    const view=$('#preview',form)
    if(!view)return
    view.innerHTML=mdHtml($('#body',form).value)
  }
  preview()
  let timer
  form.oninput=()=>{
    const data=collect()
    try{localStorage.setItem(recovery,JSON.stringify(data));$('#save-tip').textContent='Draft saved in this browser. Export a copy for your records.'}
    catch{$('#save-tip').textContent='Draft could not be saved. Export a Markdown copy.'}
    clearTimeout(timer);timer=setTimeout(preview,170)
  }
  const noteData=()=>{
    const data=collect()
    for(const k of ['title','body','topic'])if(!data[k].trim()){toast('Please add a title, topic and note text.');$('#'+k).focus();return}
    return {...data,id:key,sample:!!n.sample,title:data.title.trim(),topic:data.topic.trim(),summary:data.summary.trim()||data.body.replace(/[#*$]/g,'').replace(/\s+/g,' ').slice(0,140)}
  }
  $('#download').onclick=()=>{
    if(!form.reportValidity())return
    const data=noteData()
    if(data)exportNote(data)
  }
  form.onsubmit=e=>{
    e.preventDefault()
    const data=noteData()
    if(!data)return
    const updated=[data,...localNotes.filter(v=>v.id!==key)]
    try{
      localStorage.setItem(draftKey,JSON.stringify(updated))
      localNotes=updated
      localStorage.removeItem(recovery)
      noteTopic='';noteQuery=''
      location.hash='#note/'+key
      toast('Saved in this browser')
    } catch{$('#save-tip').textContent='Storage unavailable. Please export a Markdown copy.'}
  }
}

