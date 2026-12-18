/* Mr. X OS: Moodboard section (section index 15) - photos to recreate, planned by week/month */
const MOOD_STATUSES=[['idea','To recreate'],['doing','In progress'],['posted','Posted']];
if(!SECTIONS.includes('Moodboard')){SECTIONS.push('Moodboard');ICONS.push('◫');}
const MOOD_IDX=SECTIONS.indexOf('Moodboard');
if(!Array.isArray(defaults.moodboard))defaults.moodboard=[];
(function(){const st=document.createElement('style');st.textContent=`
.mood{display:flex;flex-direction:column;gap:14px}
.mood-top{display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap}
.mood-top h3{margin:0}
.mood-btn,.mood-filters button{background:transparent;border:1px solid color-mix(in srgb,currentColor 25%,transparent);color:inherit;border-radius:8px;padding:6px 10px;cursor:pointer;font:inherit}
.mood-filters{display:flex;gap:6px;flex-wrap:wrap}
.mood-filters button.on{background:color-mix(in srgb,currentColor 15%,transparent);border-color:color-mix(in srgb,currentColor 50%,transparent)}
.mood-grid{columns:4 220px;column-gap:12px}
.mood-pin{break-inside:avoid;margin:0 0 12px;border-radius:14px;overflow:hidden;border:1px solid color-mix(in srgb,currentColor 14%,transparent);background:color-mix(in srgb,currentColor 4%,transparent);cursor:pointer;position:relative}
.mood-pin img{display:block;width:100%;height:auto;min-height:60px;background:color-mix(in srgb,currentColor 8%,transparent)}
.mood-pin .mood-meta{padding:8px 10px;display:flex;flex-direction:column;gap:4px}
.mood-badge{position:absolute;top:8px;left:8px;font-size:.72em;padding:3px 8px;border-radius:999px;background:#000000b3;color:#fff;cursor:pointer}
.mood-badge.doing{background:#b8860bd9}.mood-badge.posted{background:#2e7d32d9}
.mood-tag{display:inline-block;font-size:.72em;padding:2px 7px;border-radius:999px;background:color-mix(in srgb,currentColor 12%,transparent);margin:0 4px 0 0;cursor:pointer}
.mood-broken{display:flex;align-items:center;justify-content:center;min-height:120px;opacity:.6;font-size:.85em;padding:10px;text-align:center}
.mood-detail{display:grid;grid-template-columns:minmax(0,1.2fr) minmax(0,1fr);gap:18px}
.mood-detail img{width:100%;border-radius:14px;display:block}
.mood-detail .mood-info{display:flex;flex-direction:column;gap:10px}
.mood-detail pre{white-space:pre-wrap;font:inherit;margin:0;opacity:.85}
.mood-detail a{color:inherit;opacity:.75;word-break:break-all}
.mood-empty{opacity:.65;font-size:.9em}
.mood-nav{display:flex;align-items:center;gap:8px;flex-wrap:wrap}
.mood-nav b{min-width:200px;text-align:center}
.mood-week{display:grid;grid-template-columns:repeat(7,minmax(130px,1fr));gap:8px;overflow-x:auto}
.mood-day{border:1px solid color-mix(in srgb,currentColor 12%,transparent);border-radius:12px;padding:8px;min-height:160px;display:flex;flex-direction:column;gap:8px;min-width:0}
.mood-day.today{border-color:color-mix(in srgb,currentColor 55%,transparent);background:color-mix(in srgb,currentColor 4%,transparent)}
.mood-day.out{opacity:.45}
.mood-dayhead{display:flex;justify-content:space-between;align-items:center;font-size:.85em}
.mood-dayhead button{background:transparent;border:1px dashed color-mix(in srgb,currentColor 35%,transparent);color:inherit;border-radius:6px;cursor:pointer;padding:0 7px;font:inherit}
.mood-day .mood-pin{margin:0}
.mood-month{display:grid;grid-template-columns:repeat(7,minmax(90px,1fr));gap:6px;overflow-x:auto}
.mood-month .mood-day{min-height:110px;padding:6px;gap:5px}
.mood-thumbs{display:grid;grid-template-columns:repeat(auto-fill,minmax(38px,1fr));gap:4px}
.mood-thumbs img,.mood-thumbs .mood-x{width:100%;aspect-ratio:4/5;object-fit:cover;border-radius:6px;cursor:pointer;display:block;outline:2px solid transparent}
.mood-thumbs .mood-x{display:flex;align-items:center;justify-content:center;font-size:.7em;background:color-mix(in srgb,currentColor 10%,transparent)}
.mood-thumbs .posted{outline-color:#2e7d32d9}.mood-thumbs .doing{outline-color:#b8860bd9}
.mood-wd{font-size:.75em;opacity:.6;text-align:center}
.mood h4{margin:6px 0 0}
@media(max-width:800px){.mood-detail{grid-template-columns:1fr}.mood-grid{columns:2 140px}.mood-week{grid-template-columns:repeat(7,70vw)}.mood-month{grid-template-columns:repeat(7,24vw)}}`;document.head.appendChild(st);})();
let moodMode='week',moodAnchor=null,moodOpen=null,moodTag='';
const MOOD_DAYS=['Mon','Tue','Wed','Thu','Fri','Sat','Sun'];
function moodD(s){const [y,m,d]=String(s).split('-').map(Number);return new Date(y,(m||1)-1,d||1)}
function moodAddDays(s,n){const d=moodD(s);d.setDate(d.getDate()+n);return localDate(d)}
function moodMonday(s){const d=moodD(s),w=(d.getDay()+6)%7;d.setDate(d.getDate()-w);return localDate(d)}
function moodWeekNo(s){const d=moodD(s);d.setDate(d.getDate()+3-((d.getDay()+6)%7));const y=new Date(d.getFullYear(),0,4);return 1+Math.round(((d-y)/864e5-3+((y.getDay()+6)%7))/7)}
function moodFmt(s,o){return moodD(s).toLocaleDateString('en-GB',o||{day:'numeric',month:'short'})}
function moodEnsure(){if(!Array.isArray(data.moodboard)||data.moodboard===defaults.moodboard)data.moodboard=Array.isArray(data.moodboard)?[...data.moodboard]:[];data.moodboard.forEach(p=>{if(!Array.isArray(p.tags))p.tags=[];if(!MOOD_STATUSES.some(s=>s[0]===p.status))p.status='idea'});if(!moodAnchor)moodAnchor=today()}
function moodPin(id){return (data.moodboard||[]).find(p=>p.id===id)}
function moodLabel(k){const s=MOOD_STATUSES.find(x=>x[0]===k);return s?s[1]:k}
function moodDrive(u){u=String(u||'').trim();if(!/drive\.google\.com|docs\.google\.com/i.test(u))return u;const m=u.match(/\/d\/([\w-]{15,})/)||u.match(/[?&]id=([\w-]{15,})/);return m?`https://drive.google.com/thumbnail?id=${m[1]}&sz=w1200`:u}
function moodSafeUrl(u){u=String(u||'').trim();return /^(https?:\/\/|data:image\/)/i.test(u)?u:''}
const MOOD_BROKEN="this.outerHTML='<div class=&quot;mood-broken&quot;>Image could not load. For Drive: share the file as Anyone with the link, or upload it.</div>'";
function moodImg(p){const u=moodSafeUrl(p.image);if(!u)return '<div class="mood-broken">No image</div>';return `<img src="${esc(u)}" alt="${esc(p.title||'')}" loading="lazy" referrerpolicy="no-referrer" onerror="${MOOD_BROKEN}">`}
function moodThumb(p){const u=moodSafeUrl(p.image);const t=esc((p.title||'Pin')+' · '+moodLabel(p.status));return u?`<img class="${p.status}" src="${esc(u)}" title="${t}" loading="lazy" referrerpolicy="no-referrer" onclick="moodOpenPin('${p.id}')" onerror="this.outerHTML='<div class=&quot;mood-x&quot; onclick=&quot;moodOpenPin(\\'${p.id}\\')&quot;>?</div>'">`:`<div class="mood-x ${p.status}" title="${t}" onclick="moodOpenPin('${p.id}')">?</div>`}
function moodCard(p){return `<div class="mood-pin" onclick="moodOpenPin('${p.id}')"><span class="mood-badge ${p.status}" title="Click: next status" onclick="event.stopPropagation();moodCycle('${p.id}')">${esc(moodLabel(p.status))}</span>${moodImg(p)}${p.title?`<div class="mood-meta"><b>${esc(p.title)}</b></div>`:''}</div>`}
function moodTags(){const s=new Set();(data.moodboard||[]).forEach(p=>p.tags.forEach(t=>s.add(t)));return [...s].sort()}
function moodVisible(){return data.moodboard.filter(p=>!moodTag||p.tags.includes(moodTag))}
function moodOn(day){return moodVisible().filter(p=>p.date===day).sort((a,b)=>(a.created||0)-(b.created||0))}
function moodWeekView(){const mon=moodMonday(moodAnchor),t=today();return `<div class="mood-week">${MOOD_DAYS.map((n,i)=>{const d=moodAddDays(mon,i),ps=moodOn(d);return `<div class="mood-day ${d===t?'today':''}"><div class="mood-dayhead"><span><b>${n}</b> ${moodFmt(d)}</span><button title="Add photo for this day" onclick="moodAdd('${d}')">+</button></div>${ps.map(moodCard).join('')}</div>`}).join('')}</div>`}
function moodMonthView(){const a=moodD(moodAnchor),first=localDate(new Date(a.getFullYear(),a.getMonth(),1)),start=moodMonday(first),t=today();let cells=[];for(let i=0;i<42;i++){const d=moodAddDays(start,i);if(i>=35&&moodD(d).getMonth()!==a.getMonth())break;cells.push(d)}
 return `<div class="mood-month">${MOOD_DAYS.map(n=>`<div class="mood-wd">${n}</div>`).join('')}${cells.map(d=>{const ps=moodOn(d),out=moodD(d).getMonth()!==a.getMonth();return `<div class="mood-day ${d===t?'today':''} ${out?'out':''}"><div class="mood-dayhead"><span>${moodD(d).getDate()}</span><button title="Add photo for this day" onclick="moodAdd('${d}')">+</button></div>${ps.length?`<div class="mood-thumbs">${ps.map(moodThumb).join('')}</div>`:''}</div>`}).join('')}</div>`}
function moodRangeLabel(){if(moodMode==='week'){const m=moodMonday(moodAnchor),e=moodAddDays(m,6);return `Week ${moodWeekNo(m)} · ${moodFmt(m)} – ${moodFmt(e,{day:'numeric',month:'short',year:'numeric'})}`}return moodFmt(moodAnchor,{month:'long',year:'numeric'})}
function moodRange(){if(moodMode==='week'){const m=moodMonday(moodAnchor);return [m,moodAddDays(m,6)]}const a=moodD(moodAnchor);return [localDate(new Date(a.getFullYear(),a.getMonth(),1)),localDate(new Date(a.getFullYear(),a.getMonth()+1,0))]}
function moodCalView(){
 const [r0,r1]=moodRange(),inR=moodVisible().filter(p=>p.date>=r0&&p.date<=r1),cnt=k=>inR.filter(p=>p.status===k).length,nodate=moodVisible().filter(p=>!p.date),tags=moodTags();
 return `<div class="mood"><div class="mood-top"><h3>Moodboard <small>· recreate plan for Instagram</small></h3><button class="mood-btn" onclick="moodAdd()">+ Add photos</button></div>
 <div class="mood-top"><div class="mood-nav"><button class="mood-btn" onclick="moodShift(-1)">‹</button><b>${esc(moodRangeLabel())}</b><button class="mood-btn" onclick="moodShift(1)">›</button><button class="mood-btn" onclick="moodToday()">Today</button></div>
 <div class="mood-filters"><button class="${moodMode==='week'?'on':''}" onclick="moodSetMode('week')">Week</button><button class="${moodMode==='month'?'on':''}" onclick="moodSetMode('month')">Month</button></div></div>
 <small>${inR.length} planned · ${MOOD_STATUSES.map(([k,l])=>l+' '+cnt(k)).join(' · ')}</small>
 ${tags.length?`<div class="mood-filters">${['',...tags].map(t=>`<button class="${moodTag===t?'on':''}" onclick="moodSetTag(${esc(JSON.stringify(t))})">${t?'#'+esc(t):'All tags'}</button>`).join('')}</div>`:''}
 ${moodMode==='week'?moodWeekView():moodMonthView()}
 ${nodate.length?`<h4>No date yet (${nodate.length})</h4><div class="mood-grid">${nodate.map(moodCard).join('')}</div>`:''}
 </div>`;
}
function moodDetailView(p){
 const src=moodSafeUrl(p.source);
 return `<div class="mood"><div class="mood-top"><button class="mood-btn" onclick="moodBack()">← Plan</button><div><button class="mood-btn" onclick="moodCycle('${p.id}')">Status: ${esc(moodLabel(p.status))} →</button> <button class="mood-btn" onclick="moodMove('${p.id}',7)">+1 week</button> <button class="mood-btn" onclick="moodEdit('${p.id}')">Edit</button> <button class="mood-btn" onclick="moodDel('${p.id}')">Delete</button></div></div>
 <div class="mood-detail"><div>${moodImg(p)}</div><div class="mood-info"><h3 style="margin:0">${esc(p.title||'Untitled photo')}</h3>
 <div><small>Planned for</small><br><b>${p.date?esc(moodFmt(p.date,{weekday:'long',day:'numeric',month:'long',year:'numeric'}))+' · week '+moodWeekNo(p.date):'No date yet'}</b></div>
 ${p.tags.length?`<div>${p.tags.map(t=>`<span class="mood-tag" onclick="moodSetTag(${esc(JSON.stringify(t))});moodBack()">#${esc(t)}</span>`).join('')}</div>`:''}
 ${src?`<div><small>Source</small><br><a href="${esc(src)}" target="_blank" rel="noopener">${esc(src)}</a></div>`:''}
 <div><small>Shot plan (props, outfit, location, light)</small><pre>${esc(p.plan||'—')}</pre></div>
 <div><small>Caption idea</small><pre>${esc(p.caption||'—')}</pre></div>
 ${p.posted?`<div><small>Posted</small><br>${esc(p.posted)}</div>`:''}
 </div></div></div>`;
}
function moodboardView(){moodEnsure();const p=moodOpen&&moodPin(moodOpen);if(!p){moodOpen=null;return moodCalView()}return moodDetailView(p)}
function moodSetMode(m){moodMode=m;render()}
function moodShift(n){if(moodMode==='week')moodAnchor=moodAddDays(moodMonday(moodAnchor),7*n);else{const a=moodD(moodAnchor);moodAnchor=localDate(new Date(a.getFullYear(),a.getMonth()+n,1))}render()}
function moodToday(){moodAnchor=today();render()}
function moodSetTag(t){moodTag=t;render()}
function moodOpenPin(id){moodOpen=id;render()}
function moodBack(){moodOpen=null;render()}
function moodCycle(id){const p=moodPin(id);if(!p)return;const i=MOOD_STATUSES.findIndex(x=>x[0]===p.status);p.status=MOOD_STATUSES[(i+1)%MOOD_STATUSES.length][0];if(p.status==='posted'&&!p.posted)p.posted=today();persist();render();toast(moodLabel(p.status))}
function moodMove(id,n){const p=moodPin(id);if(!p)return;p.date=moodAddDays(p.date||today(),n);moodAnchor=p.date;persist();render();toast('Moved to '+moodFmt(p.date))}
function moodDel(id){if(!confirm('Delete this photo from the plan?'))return;data.moodboard=data.moodboard.filter(p=>p.id!==id);moodOpen=null;persist();render();toast('Deleted')}
function moodResize(file){return new Promise((res,rej)=>{if(!file||!file.size)return res('');if(!/^image\//.test(file.type))return rej(new Error('Not an image'));const r=new FileReader();r.onerror=()=>rej(r.error);r.onload=()=>{const im=new Image();im.onerror=()=>rej(new Error('Bad image'));im.onload=()=>{const max=720,sc=Math.min(1,max/Math.max(im.width,im.height)),c=document.createElement('canvas');c.width=Math.round(im.width*sc);c.height=Math.round(im.height*sc);c.getContext('2d').drawImage(im,0,0,c.width,c.height);res(c.toDataURL('image/jpeg',0.68))};im.src=r.result};r.readAsDataURL(file)})}
function moodParseTags(s){return [...new Set(String(s||'').split(/[,\s#]+/).map(t=>t.trim().toLowerCase()).filter(Boolean))].slice(0,12)}
function moodForm(p,day){
 const isData=p&&/^data:/i.test(p.image||'');
 formDialog(p?'Edit photo':'Add photos to the plan',[
  ['date','Planned post date',p?(p.date||''):(day||today()),'date',true],
  ['image',p?'Image link (Google Drive share link or direct image URL)'+(isData?' — uploaded photo kept if empty':''):'Google Drive share links or image URLs, one per line (each becomes its own photo)',p&&!isData?(p.driveLink||p.image):'',p?'url':'textarea',false],
  ['file','…or upload photos from this device (several at once is fine)','','file',false],
  ['title','Title',p?p.title:'','text',false],
  ['tags','Tags (e.g. outfit, studio, reel)',p?p.tags.join(', '):'','text',false],
  ['source','Source / inspiration link',p?p.source||'':'','url',false],
  ['plan','Shot plan: props, outfit, location, light',p?p.plan||'':'','textarea',false],
  ['caption','Caption idea',p?p.caption||'':'','textarea',false]
 ],async v=>{
  const date=/^\d{4}-\d{2}-\d{2}$/.test(v.date||'')?v.date:today();
  const lines=String(v.image||'').split(/\s*\n\s*|\s+(?=https?:)/).map(x=>x.trim()).filter(Boolean);
  for(const l of lines)if(!moodSafeUrl(moodDrive(l))){toast('Links must start with https://');return}
  let uploads=[];try{const fs=modal.querySelector('input[type=file]');const files=fs&&fs.files?[...fs.files]:(v.file&&v.file.size?[v.file]:[]);for(const f of files.slice(0,12))uploads.push(await moodResize(f))}catch(e){toast('A photo could not be read');return}
  uploads=uploads.filter(Boolean);
  const base={date:date,title:String(v.title||'').trim(),tags:moodParseTags(v.tags),source:moodSafeUrl(v.source),plan:String(v.plan||''),caption:String(v.caption||'')};
  moodEnsure();
  if(p){let img=uploads[0]||(lines[0]?moodDrive(lines[0]):'');if(!img&&isData)img=p.image;if(!img){toast('Add an image link or upload a photo');return}Object.assign(p,base,{image:img,driveLink:lines[0]&&!uploads[0]&&lines[0]!==img?lines[0]:''});moodAnchor=date;persist();render();toast('Saved');return}
  const imgs=[...lines.map(l=>({image:moodDrive(l),driveLink:moodDrive(l)!==l?l:''})),...uploads.map(u=>({image:u,driveLink:''}))];
  if(!imgs.length){toast('Add a Drive link or upload a photo');return}
  imgs.forEach((x,i)=>data.moodboard.push(Object.assign({id:uid(),status:'idea',created:Date.now()+i},base,x)));
  moodAnchor=date;persist();render();toast(imgs.length+(imgs.length>1?' photos':' photo')+' added for '+moodFmt(date))
 },p?'Save':'Add');
 try{const f=modal.querySelector('input[type=file]');if(f){f.setAttribute('accept','image/*');if(!p)f.multiple=true}}catch(e){}
}
function moodAdd(day){moodForm(null,typeof day==='string'?day:'')}
function moodEdit(id){const p=moodPin(id);if(p)moodForm(p)}
try{if(typeof addQuick==='function'){const _moodAQ=addQuick;addQuick=function(){if(active===MOOD_IDX)return moodAdd();return _moodAQ.apply(this,arguments)}}}catch(e){console.warn('mood addQuick wrap',e)}
try{if(typeof render==='function'&&!render._mood){const _moodR=render;render=function(){if(active===MOOD_IDX){document.body.dataset.room=active;nav();$('#crumb').textContent='PRIVATE WORKSPACE / MOODBOARD';$('#view').innerHTML=moodboardView();return}return _moodR.apply(this,arguments)};render._mood=1;render._ecom=1}}catch(e){console.warn('mood render wrap',e)}
try{render()}catch(e){console.warn('mood render',e)}
