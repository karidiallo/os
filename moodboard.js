/* Mr. X OS: Moodboard section (section index 15) - Pinterest-style pins to recreate for Instagram */
const MOOD_STATUSES=[['idea','To recreate'],['doing','In progress'],['posted','Posted']];
let moodFilter='all',moodTag='',moodOpen=null;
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
@media(max-width:800px){.mood-detail{grid-template-columns:1fr}.mood-grid{columns:2 140px}}`;document.head.appendChild(st);})();
function moodEnsure(){if(!Array.isArray(data.moodboard)||data.moodboard===defaults.moodboard)data.moodboard=Array.isArray(data.moodboard)?[...data.moodboard]:[];data.moodboard.forEach(p=>{if(!Array.isArray(p.tags))p.tags=[];if(!MOOD_STATUSES.some(s=>s[0]===p.status))p.status='idea'})}
function moodPin(id){return (data.moodboard||[]).find(p=>p.id===id)}
function moodLabel(k){const s=MOOD_STATUSES.find(x=>x[0]===k);return s?s[1]:k}
function moodSafeUrl(u){u=String(u||'').trim();return /^(https?:\/\/|data:image\/)/i.test(u)?u:''}
function moodImg(p){const u=moodSafeUrl(p.image);if(!u)return '<div class="mood-broken">No image</div>';return `<img src="${esc(u)}" alt="${esc(p.title||'')}" loading="lazy" referrerpolicy="no-referrer" onerror="this.outerHTML='<div class=&quot;mood-broken&quot;>Image could not load. Edit the pin and paste a direct image link.</div>'">`}
function moodTags(){const s=new Set();(data.moodboard||[]).forEach(p=>p.tags.forEach(t=>s.add(t)));return [...s].sort()}
function moodGridView(){
 const all=data.moodboard;let pins=all.filter(p=>(moodFilter==='all'||p.status===moodFilter)&&(!moodTag||p.tags.includes(moodTag)));
 pins=[...pins].sort((a,b)=>(b.created||0)-(a.created||0));
 const cnt=k=>all.filter(p=>p.status===k).length;
 const filters=[['all','All '+all.length],...MOOD_STATUSES.map(([k,l])=>[k,l+' '+cnt(k)])];
 const tags=moodTags();
 return `<div class="mood"><div class="mood-top"><h3>Moodboard <small>· ideas to recreate for Instagram</small></h3><button class="mood-btn" onclick="moodAdd()">+ Add pin</button></div>
 <div class="mood-filters">${filters.map(([k,l])=>`<button class="${moodFilter===k?'on':''}" onclick="moodSetFilter('${k}')">${esc(l)}</button>`).join('')}</div>
 ${tags.length?`<div class="mood-filters">${['',...tags].map(t=>`<button class="${moodTag===t?'on':''}" onclick="moodSetTag(${esc(JSON.stringify(t))})">${t?'#'+esc(t):'All tags'}</button>`).join('')}</div>`:''}
 ${pins.length?`<div class="mood-grid">${pins.map(p=>`<div class="mood-pin" onclick="moodOpenPin('${p.id}')"><span class="mood-badge ${p.status}" title="Click: next status" onclick="event.stopPropagation();moodCycle('${p.id}')">${esc(moodLabel(p.status))}</span>${moodImg(p)}${p.title||p.tags.length?`<div class="mood-meta">${p.title?`<b>${esc(p.title)}</b>`:''}${p.tags.length?`<div>${p.tags.map(t=>`<span class="mood-tag">#${esc(t)}</span>`).join('')}</div>`:''}</div>`:''}</div>`).join('')}</div>`:`<p class="mood-empty">${all.length?'No pins match this filter.':'No pins yet. Click “+ Add pin” and paste a direct image link (or upload a photo).'}</p>`}
 </div>`;
}
function moodDetailView(p){
 const src=moodSafeUrl(p.source);
 return `<div class="mood"><div class="mood-top"><button class="mood-btn" onclick="moodBack()">← Moodboard</button><div><button class="mood-btn" onclick="moodCycle('${p.id}')">Status: ${esc(moodLabel(p.status))} →</button> <button class="mood-btn" onclick="moodEdit('${p.id}')">Edit</button> <button class="mood-btn" onclick="moodDel('${p.id}')">Delete</button></div></div>
 <div class="mood-detail"><div>${moodImg(p)}</div><div class="mood-info"><h3 style="margin:0">${esc(p.title||'Untitled pin')}</h3>
 ${p.tags.length?`<div>${p.tags.map(t=>`<span class="mood-tag" onclick="moodSetTag(${esc(JSON.stringify(t))});moodBack()">#${esc(t)}</span>`).join('')}</div>`:''}
 ${src?`<div><small>Source</small><br><a href="${esc(src)}" target="_blank" rel="noopener">${esc(src)}</a></div>`:''}
 <div><small>Shot plan (props, outfit, location, light)</small><pre>${esc(p.plan||'—')}</pre></div>
 <div><small>Caption idea</small><pre>${esc(p.caption||'—')}</pre></div>
 ${p.posted?`<div><small>Posted</small><br>${esc(p.posted)}</div>`:''}
 </div></div></div>`;
}
function moodboardView(){moodEnsure();const p=moodOpen&&moodPin(moodOpen);if(!p){moodOpen=null;return moodGridView()}return moodDetailView(p)}
function moodSetFilter(k){moodFilter=k;render()}
function moodSetTag(t){moodTag=t;render()}
function moodOpenPin(id){moodOpen=id;render()}
function moodBack(){moodOpen=null;render()}
function moodCycle(id){const p=moodPin(id);if(!p)return;const i=MOOD_STATUSES.findIndex(x=>x[0]===p.status);p.status=MOOD_STATUSES[(i+1)%MOOD_STATUSES.length][0];if(p.status==='posted'&&!p.posted)p.posted=localDate();persist();render();toast(moodLabel(p.status))}
function moodDel(id){if(!confirm('Delete this pin?'))return;data.moodboard=data.moodboard.filter(p=>p.id!==id);moodOpen=null;persist();render();toast('Pin deleted')}
function moodResize(file){return new Promise((res,rej)=>{if(!file||!file.size)return res('');if(!/^image\//.test(file.type))return rej(new Error('Not an image'));const r=new FileReader();r.onerror=()=>rej(r.error);r.onload=()=>{const im=new Image();im.onerror=()=>rej(new Error('Bad image'));im.onload=()=>{const max=720,sc=Math.min(1,max/Math.max(im.width,im.height)),c=document.createElement('canvas');c.width=Math.round(im.width*sc);c.height=Math.round(im.height*sc);c.getContext('2d').drawImage(im,0,0,c.width,c.height);res(c.toDataURL('image/jpeg',0.68))};im.src=r.result};r.readAsDataURL(file)})}
function moodParseTags(s){return [...new Set(String(s||'').split(/[,\s#]+/).map(t=>t.trim().toLowerCase()).filter(Boolean))].slice(0,12)}
function moodForm(p){
 const isData=p&&/^data:/i.test(p.image||'');
 formDialog(p?'Edit pin':'New pin',[
  ['image','Image link (direct .jpg/.png/.webp URL)'+(isData?' — uploaded photo kept if empty':''),p&&!isData?p.image:'','url',false],
  ['file','…or upload a photo (it is shrunk to save space)','','file',false],
  ['title','Title',p?p.title:'','text',false],
  ['tags','Tags (e.g. outfit, studio, reel)',p?p.tags.join(', '):'','text',false],
  ['source','Source link (Pinterest / Instagram post)',p?p.source||'':'','url',false],
  ['plan','Shot plan: props, outfit, location, light',p?p.plan||'':'','textarea',false],
  ['caption','Caption idea',p?p.caption||'':'','textarea',false]
 ],async v=>{
  let img=String(v.image||'').trim();
  try{if(v.file&&v.file.size)img=await moodResize(v.file)}catch(e){toast('That photo could not be read');return}
  if(!img&&isData)img=p.image;
  if(!img&&!p){toast('Add an image link or upload a photo');return}
  if(img&&!moodSafeUrl(img)){toast('The image link must start with https://');return}
  const fields={image:img,title:String(v.title||'').trim(),tags:moodParseTags(v.tags),source:moodSafeUrl(v.source),plan:String(v.plan||''),caption:String(v.caption||'')};
  moodEnsure();
  if(p){Object.assign(p,fields)}else{const n=Object.assign({id:uid(),status:'idea',created:Date.now()},fields);data.moodboard.push(n)}
  persist();render();toast(p?'Pin saved':'Pin added')
 },p?'Save':'Add pin');
 try{const f=modal.querySelector('input[type=file]');if(f)f.setAttribute('accept','image/*')}catch(e){}
}
function moodAdd(){moodForm(null)}
function moodEdit(id){const p=moodPin(id);if(p)moodForm(p)}
try{if(typeof addQuick==='function'){const _moodAQ=addQuick;addQuick=function(){if(active===MOOD_IDX)return moodAdd();return _moodAQ.apply(this,arguments)}}}catch(e){console.warn('mood addQuick wrap',e)}
try{if(typeof render==='function'&&!render._mood){const _moodR=render;render=function(){if(active===MOOD_IDX){document.body.dataset.room=active;nav();$('#crumb').textContent='PRIVATE WORKSPACE / MOODBOARD';$('#view').innerHTML=moodboardView();return}return _moodR.apply(this,arguments)};render._mood=1;render._ecom=1}}catch(e){console.warn('mood render wrap',e)}
try{render()}catch(e){console.warn('mood render',e)}
