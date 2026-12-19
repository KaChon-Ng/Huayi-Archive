'use strict';
(()=>{
const $=(q,el=document)=>el.querySelector(q), all=(q,el=document)=>[...el.querySelectorAll(q)]
const root=document.documentElement, body=document.body, page=new URL(location.href), params=page.searchParams
const byId=id=>document.getElementById(id)
function save(k,v){try{localStorage.setItem('huayi'+k,v)}catch{}}
function load(k){try{return localStorage.getItem('huayi'+k)}catch{return null}}
const memo={night:params.get('night')??load('Dark')??'0',size:params.get('size')||load('Size'),scan:params.get('scan')??load('Scan')??'0'}
function theme(n){
 memo.night=n
 root.classList.toggle('night',n==='1')
 $('.theme').setAttribute('aria-pressed',String(n==='1'))
 save('Dark',n)
}
theme(memo.night)
$('.theme').onclick=()=>theme(memo.night==='1'?'0':'1')
// file:// browsers sometimes isolate preferences by file. Carry these settings through local links.
document.addEventListener('click',event=>{
 const link=event.target.closest('a')
 if(!link||location.protocol!=='file:'||!link.getAttribute('href').match(/^[\w-]+\.html/))return
 const next=new URL(link.href)
 for(const [key,value] of Object.entries(memo))if(value!=null)next.searchParams.set(key,value)
 link.href=next.href
})
for(const el of all('dialog')){
 $('[data-close]',el).onclick=()=>el.close()
 el.addEventListener('click',e=>{
  if(e.target!==el)return
  const b=el.getBoundingClientRect()
  if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)el.close()
 })
}
const box=$('#searchBox'),q=$('#query'),matches=$('#matches'),status=$('#status'),more=$('#more')
let collection,scope='all',hits=[],offset=0,version=0,delay=0
const textNode=(tag,text)=>{const el=document.createElement(tag);el.textContent=text;return el}
function prepare(){
 if(collection)return collection
 collection=new Promise((resolve,reject)=>{
  const script=document.createElement('script')
  script.src='assets/index-data.js'
  script.onload=()=>resolve(window.archiveText)
  script.onerror=()=>{collection=null;reject(Error('无法打开本地检索索引'))}
  document.head.append(script)
 })
 return collection
}
function openSearch(initial){
 if(typeof initial==='string')q.value=initial
 box.showModal();q.focus();q.select()
 if(initial)search()
}
$('.searchButton').onclick=()=>openSearch()
document.addEventListener('keydown',e=>{
 if(e.key==='/'&&!e.ctrlKey&&!e.altKey&&!e.metaKey&&!e.isComposing&&!$('dialog[open]')&&!e.target.matches('input,textarea')){e.preventDefault();openSearch()}
})
for(const button of all('[data-scope]'))button.onclick=()=>{
 scope=button.dataset.scope
 all('[data-scope]').forEach(x=>x.classList.toggle('active',x===button))
 search();q.focus()
}
for(const b of all('[data-key]'))b.onclick=()=>{q.value=b.dataset.key;search()}
q.addEventListener('input',()=>{clearTimeout(delay);delay=setTimeout(search,140)})
function moreResults(){
 for(const [kind,n,label,id,scan,text,at,len,word] of hits.slice(offset,offset+24)){
  const a=document.createElement('a'),p=document.createElement('p')
  a.className='result';a.href=(kind==='o'?'original-':'translation-')+String(n).padStart(2,'0')+'.html?q='+encodeURIComponent(word)+'#'+id
  a.append(textNode('span',label+'  ·  '+(kind==='o'?'原文':'简体译本')+(scan?'  ·  图 '+scan:'')))
  p.append((at>28?'…':'')+text.slice(Math.max(at-28,0),at),textNode('mark',text.slice(at,at+len)),text.slice(at+len,at+len+40)+(at+len+40<text.length?'…':''))
  a.append(p);matches.append(a)
 }
 offset+=24;more.hidden=offset>=hits.length
}
more.onclick=moreResults
async function search(){
 const ticket=++version,word=q.value.trim()
 $('#suggestions').hidden=!!word;matches.replaceChildren();more.hidden=true
 $('.searchbody').scrollTop=0;status.textContent=''
 if(!word)return
 status.textContent='正在检索…'
 const key=word.toLowerCase()
 try{
  const data=await prepare()
  if(ticket!==version)return
  hits=[];offset=0
  for(const [k,n,name,rows] of data){
   if(scope!=='all'&&scope!==k)continue
   for(const [id,scan,txt] of rows){
    const at=txt.toLowerCase().indexOf(key)
    if(at!==-1)hits.push([k,n,name,id,scan,txt,at,key.length,word])
   }
  }
  status.textContent=hits.length?'找到 '+hits.length.toLocaleString('zh-CN')+' 段相关文字':'没有找到相关记录。请缩短关键词或换用简繁写法。'
  moreResults()
 }catch(e){status.textContent=e.message}
}
if(body.classList.contains('home')){
 const rows=all('.vrow[data-idx]'),filter=$('#filter')
 const nav=all('nav a')
 function track(){
  const bottom=window.scrollY+innerHeight>=document.documentElement.scrollHeight-4
  const current=bottom?nav.at(-1):nav.filter(a=>$(a.hash).getBoundingClientRect().top<=innerHeight*.29).at(-1)||nav[0]
  nav.forEach(a=>a.classList.toggle('active',a===current))
 }
 addEventListener('scroll',track,{passive:true});track()
 for(const b of all('.views button'))b.onclick=()=>{
  $('#volumes').classList.toggle('grid',b.id==='grid')
  all('.views button').forEach(a=>{a.classList.toggle('active',a===b);a.setAttribute('aria-pressed',a===b)})
 }
 function apply(){
  const key=filter.value.trim().replace(/\s+/g,'')
  const num=key.match(/^第?0*(\d+)卷?$/)||key.match(/^卷0*(\d+)$/)
  rows.forEach((r,i)=>{r.hidden=!!key&&(num?i+1!==Number(num[1]):!(r.textContent+window.tocExtra[i]).replace(/\s+/g,'').includes(key))})
  $('#nothing').hidden=rows.some(r=>!r.hidden)
 }
 filter.addEventListener('input',apply)
 filter.addEventListener('keydown',e=>{if(e.key==='Enter'&&filter.value.trim()&&!$('#nothing').hidden)openSearch(filter.value.trim())})
 $('#findText').onclick=()=>openSearch(filter.value.trim())
 apply()
 return
}
const panes=all('.paper'),lead=panes[0],menu=$('#volmenu'),opener=$('#openvol'),vname=opener.textContent.trim()
function menuState(yes){
 menu.hidden=!yes;opener.setAttribute('aria-expanded',yes)
 if(yes)menu.scrollTop=Math.max(0,$('.active',menu).offsetTop-menu.clientHeight/3)
}
opener.onclick=()=>menuState(menu.hidden)
document.addEventListener('click',e=>{if(!e.target.closest('.choose'))menuState(false)})
document.addEventListener('keydown',e=>{if(e.key==='Escape')menuState(false)})
$('#jump').onclick=()=>$('#bookmenu').showModal()
let sync=panes.length===2,driver=lead,anchors=[],pending=false,size
const clamp=(n,a,b)=>Math.max(a,Math.min(b,n))
function anchorTop(p,e){return e.getBoundingClientRect().top-p.getBoundingClientRect().top+p.scrollTop}
function measure(){
 anchors=panes.map(p=>{
  let prior=0
  const markers=all('.scan',p).map(m=>{
   prior=Math.max(prior,anchorTop(p,m)-28)
   return [prior,m.dataset.scan]
  })
  return [[0,''],...markers,[p.scrollHeight,'end']]
 })
}
function locate(pts,top){
 let i=0;while(i+1<pts.length-1&&pts[i+1][0]<=top+1)i++
 return i
}
function position(){
 const pi=panes.indexOf(driver),points=anchors[pi]
 if(!points)return
 const y=driver.scrollTop,idx=locate(points,y),tag=points[idx][1]
 const ratio=clamp(y/Math.max(1,driver.scrollHeight-driver.clientHeight),0,1)
 $('#meter').style.setProperty('--done',(ratio*100)+'%')
 $('#location').textContent=vname+(tag?' · 图 '+tag:'')+' · '+Math.round(ratio*100)+'%'
 for(const a of all('[data-mode]')){
  const k=a.dataset.mode
  a.hash=tag?'#'+(k==='t'?'t':'o')+'s'+tag:''
 }
 if(!sync)return
 const other=panes[1-pi],dest=anchors[1-pi]
 const progress=clamp((y-points[idx][0])/Math.max(1,points[idx+1][0]-points[idx][0]),0,1)
 const target=dest[idx][0]+(dest[idx+1][0]-dest[idx][0])*progress
 other.scrollTop=ratio>.999?other.scrollHeight:target
}
function update(){
 if(pending)return
 pending=true;requestAnimationFrame(()=>{pending=false;position()})
}
for(const panel of panes){
 for(const evt of ['wheel','pointerdown','touchstart','keydown','focusin'])panel.addEventListener(evt,()=>{driver=panel},{passive:true})
 panel.addEventListener('scroll',()=>{if(panel===driver)update()},{passive:true})
}
if($('#sync'))$('#sync').onclick=()=>{
 sync=!sync
 $('#sync').setAttribute('aria-pressed',sync)
 $('#sync span').textContent=sync?'同步滚动':'独立滚动'
 position()
}
function applySize(n){
 size=clamp(n,14,30)
 root.style.setProperty('--text',size+'px')
 $('#decrease').disabled=size<=14;$('#increase').disabled=size>=30
}
function applyScans(){
 body.classList.toggle('showScans',memo.scan==='1')
 $('#scans').setAttribute('aria-pressed',memo.scan==='1')
}
function resize(change){
 const nearby=all('[id]',driver).find(el=>el.getBoundingClientRect().top>=driver.getBoundingClientRect().top&&el.id.match(/^[ot]b/))
 const y=nearby?.getBoundingClientRect().top
 change()
 if(nearby&&driver.scrollTop>50)driver.scrollTop+=nearby.getBoundingClientRect().top-y
 measure();update()
}
$('#scans').onclick=()=>resize(()=>{memo.scan=memo.scan==='1'?'0':'1';save('Scan',memo.scan);applyScans()})
for(const [btn,step] of [['#decrease',-2],['#increase',2]])$(btn).onclick=()=>resize(()=>{
 applySize(size+step);memo.size=String(size);save('Size',memo.size)
})
if(Number(memo.size))applySize(+memo.size)
else size=parseInt(getComputedStyle(root).getPropertyValue('--text'))
applyScans()
for(const btn of all('[data-top]'))btn.onclick=()=>{driver=btn.closest('.paper');driver.scrollTop=0;update()}
function gotoHash(){
 const target=byId(decodeURIComponent(location.hash.slice(1)))
 if(!target||!target.closest('.paper'))return
 driver=target.closest('.paper')
 const match=target.querySelector('mark')||target
 driver.scrollTop=anchorTop(driver,match)-26;position()
}
for(const link of all('#bookmenu a,.leaf'))link.onclick=e=>{
 e.preventDefault()
 if($('#bookmenu').open)$('#bookmenu').close()
 if(location.hash===link.hash)gotoHash();else location.hash=link.hash
}
function highlight(word){
 const root=byId(location.hash.slice(1))
 if(!word||!root)return
 const nodes=document.createTreeWalker(root,NodeFilter.SHOW_TEXT)
 let node
 while(node=nodes.nextNode()){
  const at=node.data.toLowerCase().indexOf(word.toLowerCase())
  if(at!==-1){
   const range=new Range()
   range.setStart(node,at);range.setEnd(node,at+word.length)
   range.surroundContents(document.createElement('mark'));break
  }
 }
}
highlight(params.get('q'))
measure();position()
addEventListener('hashchange',gotoHash)
addEventListener('resize',()=>{measure();update()})
addEventListener('load',()=>document.fonts.ready.then(()=>{measure();gotoHash();update()}))
})()
