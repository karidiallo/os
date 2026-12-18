/* Mr. X OS: Ecommerce section (section index 14) */
const ECOM_STATUSES=[['backlog','Backlog'],['todo','To do'],['doing','In progress'],['done','Done']];
const ECOM_AREAS=[
 ['products','Products',['Product list and variants','Photos and SEO descriptions','Prices and margins','Stock levels','Collections and categories']],
 ['orders','Orders',['New orders process','Packing and shipping flow','Returns and complaints','Order status emails']],
 ['suppliers','Suppliers & shipping',['Suppliers / wholesalers','Courier accounts and shipping rates','Delivery times on site','Packaging']],
 ['marketing','Marketing',['Instagram / TikTok / Facebook','Ads (Meta, Google, TikTok)','Email list and newsletter','Influencers and UGC','Discount codes and promotions']],
 ['payments','Payments & finance',['Payment gateway','Costs vs revenue tracking','Invoices and accounting','Taxes / VAT']],
 ['legal','Legal',['Terms of service','Privacy and cookie policy','Returns policy','GDPR / consent banner','Company details on site']],
 ['analytics','Analytics',['Google Analytics and Meta Pixel','Conversion rate and AOV','Weekly sales report']],
 ['support','Customer service',['Inbox / live chat','FAQ page','Customer reviews']],
 ['tech','Store & tech',['Domain and DNS','Platform / hosting','SSL','Speed and mobile check','Backups']]
];
let ecomOpen=null,ecomTab='kanban';
if(!SECTIONS.includes('Ecommerce')){SECTIONS.push('Ecommerce');ICONS.push('▦');}
if(!Array.isArray(defaults.stores))defaults.stores=[];
(function(){const st=document.createElement('style');st.textContent=`
.ecom{display:flex;flex-direction:column;gap:14px}
.ecom-top{display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap}
.ecom-top h3{margin:0}
.ecom-top a,.ecom-card a{color:inherit;opacity:.75;font-size:.85em}
.ecom-btn,.ecom-menu button,.ecom-actions button{background:transparent;border:1px solid color-mix(in srgb,currentColor 25%,transparent);color:inherit;border-radius:8px;padding:6px 10px;cursor:pointer;font:inherit}
.ecom-menu{display:flex;gap:6px;flex-wrap:wrap}
.ecom-menu button.on{background:color-mix(in srgb,currentColor 15%,transparent);border-color:color-mix(in srgb,currentColor 50%,transparent)}
.ecom-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(220px,1fr));gap:12px}
.ecom-card{display:flex;flex-direction:column;gap:6px;padding:14px;border:1px solid color-mix(in srgb,currentColor 18%,transparent);border-radius:12px;cursor:pointer}
.ecom-tag{display:inline-block;font-size:.72em;padding:2px 7px;border-radius:999px;background:color-mix(in srgb,currentColor 12%,transparent);margin-left:6px}
.ecom-bar{height:5px;border-radius:3px;background:color-mix(in srgb,currentColor 12%,transparent);overflow:hidden}
.ecom-bar i{display:block;height:100%;background:currentColor;opacity:.6}
.ecom-kanban{display:grid;grid-template-columns:repeat(4,minmax(180px,1fr));gap:10px;overflow-x:auto}
.ecom-col{border:1px solid color-mix(in srgb,currentColor 12%,transparent);border-radius:12px;padding:10px;min-height:120px}
.ecom-col h4,.ecom-area h4{margin:0 0 8px}
.ecom-task{display:flex;justify-content:space-between;gap:6px;margin-bottom:8px;cursor:pointer}
.ecom-actions{display:flex;gap:4px}
.ecom-actions button{padding:2px 6px}
.ecom-check{display:flex;gap:8px;align-items:center;padding:6px 0;cursor:pointer}
.ecom-empty,.ecom-notes{opacity:.65;font-size:.9em}
@media(max-width:700px){.ecom-kanban{grid-template-columns:repeat(4,80vw)}}`;document.head.appendChild(st);})();
function ecomNew(name,domain){return{id:uid(),name:name,domain:domain||'',stage:'build',notes:'',tasks:[],checks:{}}}
function ecomEnsure(){
 if(!Array.isArray(data.stores)||data.stores===defaults.stores)data.stores=Array.isArray(data.stores)?[...data.stores]:[];
 let changed=false;
 if(!data.ecomSeeded){if(!data.stores.some(s=>s.domain==='petdistric.shop'))data.stores.push(ecomNew('PetDistric','petdistric.shop'));data.ecomSeeded=true;changed=true}
 data.stores.forEach(s=>{if(!Array.isArray(s.tasks))s.tasks=[];if(!s.checks||typeof s.checks!=='object')s.checks={}});
 if(changed)setTimeout(persist,0);
}
function ecomStore(){return (data.stores||[]).find(s=>s.id===ecomOpen)}
function ecomTotal(){return ECOM_AREAS.reduce((n,a)=>n+a[2].length,0)}
function ecomProgress(s){let d=0;ECOM_AREAS.forEach(a=>a[2].forEach((x,i)=>{if(s.checks[a[0]+':'+i])d++}));return Math.round(d/ecomTotal()*100)}
function ecomAreaPct(s,k){const a=ECOM_AREAS.find(x=>x[0]===k);if(!a)return'';const d=a[2].filter((x,i)=>s.checks[k+':'+i]).length;return d+'/'+a[2].length}
function ecomCard(t){const a=ECOM_AREAS.find(x=>x[0]===t.area);return `<div class="taskcard ecom-task"><div onclick="ecomCycle('${t.id}')" title="Click: next status"><b>${esc(t.title)}</b>${a?`<span class="ecom-tag">${a[1]}</span>`:''}</div><div class="ecom-actions"><button onclick="ecomEditTask('${t.id}')">✎</button><button onclick="ecomDelTask('${t.id}')">✕</button></div></div>`}
function ecomListView(){
 return `<div class="ecom"><div class="ecom-top"><h3>Stores</h3><button class="ecom-btn" onclick="addStore()">+ New store</button></div><div class="ecom-grid">${data.stores.map(s=>{const open=s.tasks.filter(t=>t.status!=='done').length,p=ecomProgress(s);return `<div class="ecom-card" onclick="ecomOpenStore('${s.id}')"><b>${esc(s.name)}</b>${s.domain?`<a href="https://${esc(s.domain)}" target="_blank" rel="noopener" onclick="event.stopPropagation()">${esc(s.domain)}</a>`:''}<div><span class="ecom-tag" style="margin-left:0">${esc(s.stage||'')}</span></div><div class="ecom-bar"><i style="width:${p}%"></i></div><small>${p}% setup · ${open} open tasks</small></div>`}).join('')||'<p class="ecom-empty">No stores yet.</p>'}</div></div>`;
}
function ecomBoardView(s){
 const tabs=[['kanban','Kanban'],...ECOM_AREAS.map(a=>[a[0],a[1]])];let body;
 if(ecomTab==='kanban'){body=`<div class="ecom-kanban">${ECOM_STATUSES.map(([k,l])=>{const ts=s.tasks.filter(t=>t.status===k);return `<div class="ecom-col"><h4>${l} <small>${ts.length}</small></h4>${ts.map(ecomCard).join('')}</div>`}).join('')}</div>`}
 else{const a=ECOM_AREAS.find(x=>x[0]===ecomTab)||ECOM_AREAS[0];const ts=s.tasks.filter(t=>t.area===a[0]);body=`<div class="ecom-area"><h4>${a[1]} checklist</h4>${a[2].map((it,i)=>{const k=a[0]+':'+i;return `<label class="ecom-check"><input type="checkbox" ${s.checks[k]?'checked':''} onchange="ecomToggle('${k}')"> ${esc(it)}</label>`}).join('')}<h4 style="margin-top:14px">Tasks</h4>${ts.map(ecomCard).join('')||'<p class="ecom-empty">No tasks in this area yet.</p>'}</div>`}
 return `<div class="ecom"><div class="ecom-top"><button class="ecom-btn" onclick="ecomBack()">← Stores</button><div><h3>${esc(s.name)}</h3>${s.domain?`<a href="https://${esc(s.domain)}" target="_blank" rel="noopener">${esc(s.domain)}</a>`:''}<span class="ecom-tag">${esc(s.stage||'')}</span> <small>${ecomProgress(s)}% setup</small></div><div><button class="ecom-btn" onclick="ecomEditStore()">Edit</button> <button class="ecom-btn" onclick="ecomAddTask()">+ Task</button></div></div>${s.notes?`<p class="ecom-notes">${esc(s.notes)}</p>`:''}<div class="ecom-menu">${tabs.map(([k,l])=>`<button class="${ecomTab===k?'on':''}" onclick="ecomSetTab('${k}')">${l}${k==='kanban'?'':' <small>'+ecomAreaPct(s,k)+'</small>'}</button>`).join('')}</div>${body}</div>`;
}
function ecommerceView(){ecomEnsure();const s=ecomOpen&&ecomStore();if(!s){ecomOpen=null;return ecomListView()}return ecomBoardView(s)}
function ecomOpenStore(id){ecomOpen=id;ecomTab='kanban';render()}
function ecomBack(){ecomOpen=null;render()}
function ecomSetTab(k){ecomTab=k;render()}
function ecomToggle(k){const s=ecomStore();if(!s)return;s.checks[k]=!s.checks[k];persist();render()}
function ecomCycle(id){const s=ecomStore(),t=s&&s.tasks.find(x=>x.id===id);if(!t)return;const i=ECOM_STATUSES.findIndex(x=>x[0]===t.status);t.status=ECOM_STATUSES[(i+1)%ECOM_STATUSES.length][0];persist();render()}
function ecomDelTask(id){const s=ecomStore();if(!s||!confirm('Delete this task?'))return;s.tasks=s.tasks.filter(x=>x.id!==id);persist();render()}
function ecomClean(v,list,def){v=String(v||'').trim().toLowerCase();return list.includes(v)?v:def}
function ecomTaskForm(t){const s=ecomStore();if(!s)return;
 formDialog(t?'Edit task':'New task',[['title','Task',t?t.title:'','text',true],['area','Area: '+ECOM_AREAS.map(a=>a[0]).join(', '),t?(t.area||''):(ecomTab!=='kanban'?ecomTab:''),'text',false],['status','Status: backlog, todo, doing, done',t?t.status:'todo','text',false]],v=>{
  const area=ecomClean(v.area,ECOM_AREAS.map(a=>a[0]),''),status=ecomClean(v.status,ECOM_STATUSES.map(x=>x[0]),'todo');
  if(t){t.title=String(v.title).trim();t.area=area;t.status=status}else{s.tasks.push({id:uid(),title:String(v.title).trim(),area:area,status:status})}
  persist();render();toast(t?'Task saved':'Task added')},t?'Save':'Add')}
function ecomAddTask(){ecomTaskForm(null)}
function ecomEditTask(id){const s=ecomStore(),t=s&&s.tasks.find(x=>x.id===id);if(t)ecomTaskForm(t)}
function addStore(){ecomEnsure();
 formDialog('New store',[['name','Store name','','text',true],['domain','Domain','','text',false],['stage','Stage: idea, build, launch, live, paused','build','text',false]],v=>{
  const s=ecomNew(String(v.name).trim(),String(v.domain||'').trim().replace(/^https?:\/\//,'').replace(/\/$/,''));s.stage=ecomClean(v.stage,['idea','build','launch','live','paused'],'build');
  data.stores.push(s);persist();ecomOpen=s.id;ecomTab='kanban';render();toast('Store added')},'Add')}
function ecomEditStore(){const s=ecomStore();if(!s)return;
 formDialog('Edit store',[['name','Store name',s.name,'text',true],['domain','Domain',s.domain,'text',false],['stage','Stage: idea, build, launch, live, paused',s.stage,'text',false],['notes','Notes',s.notes||'','textarea',false]],v=>{
  s.name=String(v.name).trim();s.domain=String(v.domain||'').trim().replace(/^https?:\/\//,'').replace(/\/$/,'');s.stage=ecomClean(v.stage,['idea','build','launch','live','paused'],s.stage||'build');s.notes=String(v.notes||'');
  persist();render();toast('Store saved')},'Save')}
try{if(typeof addQuick==='function'){const _ecomAQ=addQuick;addQuick=function(){if(active===14)return ecomOpen?ecomAddTask():addStore();return _ecomAQ.apply(this,arguments)}}}catch(e){console.warn('ecom addQuick wrap',e)}
try{if(typeof render==='function'&&!render._ecom){const _ecomR=render;render=function(){if(active===14){document.body.dataset.room=active;nav();$('#crumb').textContent='PRIVATE WORKSPACE / ECOMMERCE';$('#view').innerHTML=ecommerceView();return}return _ecomR.apply(this,arguments)};render._ecom=1}}catch(e){console.warn('ecom render wrap',e)}
try{render()}catch(e){console.warn('ecom render',e)}/* Mr. X OS: Ecommerce section (section index 14) */
const ECOM_STATUSES=[['backlog','Backlog'],['todo','To do'],['doing','In progress'],['done','Done']];
const ECOM_AREAS=[
 ['products','Products',['Product list and variants','Photos and SEO descriptions','Prices and margins','Stock levels','Collections and categories']],
 ['orders','Orders',['New orders process','Packing and shipping flow','Returns and complaints','Order status emails']],
 ['suppliers','Suppliers & shipping',['Suppliers / wholesalers','Courier accounts and shipping rates','Delivery times on site','Packaging']],
 ['marketing','Marketing',['Instagram / TikTok / Facebook','Ads (Meta, Google, TikTok)','Email list and newsletter','Influencers and UGC','Discount codes and promotions']],
 ['payments','Payments & finance',['Payment gateway','Costs vs revenue tracking','Invoices and accounting','Taxes / VAT']],
 ['legal','Legal',['Terms of service','Privacy and cookie policy','Returns policy','GDPR / consent banner','Company details on site']],
 ['analytics','Analytics',['Google Analytics and Meta Pixel','Conversion rate and AOV','Weekly sales report']],
 ['support','Customer service',['Inbox / live chat','FAQ page','Customer reviews']],
 ['tech','Store & tech',['Domain and DNS','Platform / hosting','SSL','Speed and mobile check','Backups']]
];
let ecomOpen=null,ecomTab='kanban';
if(!SECTIONS.includes('Ecommerce')){SECTIONS.push('Ecommerce');ICONS.push('▦');}
if(!Array.isArray(defaults.stores))defaults.stores=[];
(function(){const st=document.createElement('style');st.textContent=`
.ecom{display:flex;flex-direction:column;gap:14px}
.ecom-top{display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap}
.ecom-top h3{margin:0}
.ecom-top a,.ecom-card a{color:inherit;opacity:.75;font-size:.85em}
.ecom-btn,.ecom-menu button,.ecom-actions button{background:transparent;border:1px solid color-mix(in srgb,currentColor 25%,transparent);color:inherit;border-radius:8px;padding:6px 10px;cursor:pointer;font:inherit}
.ecom-menu{display:flex;gap:6px;flex-wrap:wrap}
.ecom-menu button.on{background:color-mix(in srgb,currentColor 15%,transparent);border-color:color-mix(in srgb,currentColor 50%,transparent)}
.ecom-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(220px,1fr));gap:12px}
.ecom-card{display:flex;flex-direction:column;gap:6px;padding:14px;border:1px solid color-mix(in srgb,currentColor 18%,transparent);border-radius:12px;cursor:pointer}
.ecom-tag{display:inline-block;font-size:.72em;padding:2px 7px;border-radius:999px;background:color-mix(in srgb,currentColor 12%,transparent);margin-left:6px}
.ecom-bar{height:5px;border-radius:3px;background:color-mix(in srgb,currentColor 12%,transparent);overflow:hidden}
.ecom-bar i{display:block;height:100%;background:currentColor;opacity:.6}
.ecom-kanban{display:grid;grid-template-columns:repeat(4,minmax(180px,1fr));gap:10px;overflow-x:auto}
.ecom-col{border:1px solid color-mix(in srgb,currentColor 12%,transparent);border-radius:12px;padding:10px;min-height:120px}
.ecom-col h4,.ecom-area h4{margin:0 0 8px}
.ecom-task{display:flex;justify-content:space-between;gap:6px;margin-bottom:8px;cursor:pointer}
.ecom-actions{display:flex;gap:4px}
.ecom-actions button{padding:2px 6px}
.ecom-check{display:flex;gap:8px;align-items:center;padding:6px 0;cursor:pointer}
.ecom-empty,.ecom-notes{opacity:.65;font-size:.9em}
@media(max-width:700px){.ecom-kanban{grid-template-columns:repeat(4,80vw)}}`;document.head.appendChild(st);})();
function ecomNew(name,domain){return{id:uid(),name:name,domain:domain||'',stage:'build',notes:'',tasks:[],checks:{}}}
function ecomEnsure(){
 if(!Array.isArray(data.stores)||data.stores===defaults.stores)data.stores=Array.isArray(data.stores)?[...data.stores]:[];
 let changed=false;
 if(!data.ecomSeeded){if(!data.stores.some(s=>s.domain==='petdistric.shop'))data.stores.push(ecomNew('PetDistric','petdistric.shop'));data.ecomSeeded=true;changed=true}
 data.stores.forEach(s=>{if(!Array.isArray(s.tasks))s.tasks=[];if(!s.checks||typeof s.checks!=='object')s.checks={}});
 if(changed)setTimeout(persist,0);
}
function ecomStore(){return (data.stores||[]).find(s=>s.id===ecomOpen)}
function ecomTotal(){return ECOM_AREAS.reduce((n,a)=>n+a[2].length,0)}
function ecomProgress(s){let d=0;ECOM_AREAS.forEach(a=>a[2].forEach((x,i)=>{if(s.checks[a[0]+':'+i])d++}));return Math.round(d/ecomTotal()*100)}
function ecomAreaPct(s,k){const a=ECOM_AREAS.find(x=>x[0]===k);if(!a)return'';const d=a[2].filter((x,i)=>s.checks[k+':'+i]).length;return d+'/'+a[2].length}
function ecomCard(t){const a=ECOM_AREAS.find(x=>x[0]===t.area);return `<div class="taskcard ecom-task"><div onclick="ecomCycle('${t.id}')" title="Click: next status"><b>${esc(t.title)}</b>${a?`<span class="ecom-tag">${a[1]}</span>`:''}</div><div class="ecom-actions"><button onclick="ecomEditTask('${t.id}')">✎</button><button onclick="ecomDelTask('${t.id}')">✕</button></div></div>`}
function ecomListView(){
 return `<div class="ecom"><div class="ecom-top"><h3>Stores</h3><button class="ecom-btn" onclick="addStore()">+ New store</button></div><div class="ecom-grid">${data.stores.map(s=>{const open=s.tasks.filter(t=>t.status!=='done').length,p=ecomProgress(s);return `<div class="ecom-card" onclick="ecomOpenStore('${s.id}')"><b>${esc(s.name)}</b>${s.domain?`<a href="https://${esc(s.domain)}" target="_blank" rel="noopener" onclick="event.stopPropagation()">${esc(s.domain)}</a>`:''}<div><span class="ecom-tag" style="margin-left:0">${esc(s.stage||'')}</span></div><div class="ecom-bar"><i style="width:${p}%"></i></div><small>${p}% setup · ${open} open tasks</small></div>`}).join('')||'<p class="ecom-empty">No stores yet.</p>'}</div></div>`;
}
function ecomBoardView(s){
 const tabs=[['kanban','Kanban'],...ECOM_AREAS.map(a=>[a[0],a[1]])];let body;
 if(ecomTab==='kanban'){body=`<div class="ecom-kanban">${ECOM_STATUSES.map(([k,l])=>{const ts=s.tasks.filter(t=>t.status===k);return `<div class="ecom-col"><h4>${l} <small>${ts.length}</small></h4>${ts.map(ecomCard).join('')}</div>`}).join('')}</div>`}
 else{const a=ECOM_AREAS.find(x=>x[0]===ecomTab)||ECOM_AREAS[0];const ts=s.tasks.filter(t=>t.area===a[0]);body=`<div class="ecom-area"><h4>${a[1]} checklist</h4>${a[2].map((it,i)=>{const k=a[0]+':'+i;return `<label class="ecom-check"><input type="checkbox" ${s.checks[k]?'checked':''} onchange="ecomToggle('${k}')"> ${esc(it)}</label>`}).join('')}<h4 style="margin-top:14px">Tasks</h4>${ts.map(ecomCard).join('')||'<p class="ecom-empty">No tasks in this area yet.</p>'}</div>`}
 return `<div class="ecom"><div class="ecom-top"><button class="ecom-btn" onclick="ecomBack()">← Stores</button><div><h3>${esc(s.name)}</h3>${s.domain?`<a href="https://${esc(s.domain)}" target="_blank" rel="noopener">${esc(s.domain)}</a>`:''}<span class="ecom-tag">${esc(s.stage||'')}</span> <small>${ecomProgress(s)}% setup</small></div><div><button class="ecom-btn" onclick="ecomEditStore()">Edit</button> <button class="ecom-btn" onclick="ecomAddTask()">+ Task</button></div></div>${s.notes?`<p class="ecom-notes">${esc(s.notes)}</p>`:''}<div class="ecom-menu">${tabs.map(([k,l])=>`<button class="${ecomTab===k?'on':''}" onclick="ecomSetTab('${k}')">${l}${k==='kanban'?'':' <small>'+ecomAreaPct(s,k)+'</small>'}</button>`).join('')}</div>${body}</div>`;
}
function ecommerceView(){ecomEnsure();const s=ecomOpen&&ecomStore();if(!s){ecomOpen=null;return ecomListView()}return ecomBoardView(s)}
function ecomOpenStore(id){ecomOpen=id;ecomTab='kanban';render()}
function ecomBack(){ecomOpen=null;render()}
function ecomSetTab(k){ecomTab=k;render()}
function ecomToggle(k){const s=ecomStore();if(!s)return;s.checks[k]=!s.checks[k];persist();render()}
function ecomCycle(id){const s=ecomStore(),t=s&&s.tasks.find(x=>x.id===id);if(!t)return;const i=ECOM_STATUSES.findIndex(x=>x[0]===t.status);t.status=ECOM_STATUSES[(i+1)%ECOM_STATUSES.length][0];persist();render()}
function ecomDelTask(id){const s=ecomStore();if(!s||!confirm('Delete this task?'))return;s.tasks=s.tasks.filter(x=>x.id!==id);persist();render()}
function ecomClean(v,list,def){v=String(v||'').trim().toLowerCase();return list.includes(v)?v:def}
function ecomTaskForm(t){const s=ecomStore();if(!s)return;
 formDialog(t?'Edit task':'New task',[['title','Task',t?t.title:'','text',true],['area','Area: '+ECOM_AREAS.map(a=>a[0]).join(', '),t?(t.area||''):(ecomTab!=='kanban'?ecomTab:''),'text',false],['status','Status: backlog, todo, doing, done',t?t.status:'todo','text',false]],v=>{
  const area=ecomClean(v.area,ECOM_AREAS.map(a=>a[0]),''),status=ecomClean(v.status,ECOM_STATUSES.map(x=>x[0]),'todo');
  if(t){t.title=String(v.title).trim();t.area=area;t.status=status}else{s.tasks.push({id:uid(),title:String(v.title).trim(),area:area,status:status})}
  persist();render();toast(t?'Task saved':'Task added')},t?'Save':'Add')}
function ecomAddTask(){ecomTaskForm(null)}
function ecomEditTask(id){const s=ecomStore(),t=s&&s.tasks.find(x=>x.id===id);if(t)ecomTaskForm(t)}
function addStore(){ecomEnsure();
 formDialog('New store',[['name','Store name','','text',true],['domain','Domain','','text',false],['stage','Stage: idea, build, launch, live, paused','build','text',false]],v=>{
  const s=ecomNew(String(v.name).trim(),String(v.domain||'').trim().replace(/^https?:\/\//,'').replace(/\/$/,''));s.stage=ecomClean(v.stage,['idea','build','launch','live','paused'],'build');
  data.stores.push(s);persist();ecomOpen=s.id;ecomTab='kanban';render();toast('Store added')},'Add')}
function ecomEditStore(){const s=ecomStore();if(!s)return;
 formDialog('Edit store',[['name','Store name',s.name,'text',true],['domain','Domain',s.domain,'text',false],['stage','Stage: idea, build, launch, live, paused',s.stage,'text',false],['notes','Notes',s.notes||'','textarea',false]],v=>{
  s.name=String(v.name).trim();s.domain=String(v.domain||'').trim().replace(/^https?:\/\//,'').replace(/\/$/,'');s.stage=ecomClean(v.stage,['idea','build','launch','live','paused'],s.stage||'build');s.notes=String(v.notes||'');
  persist();render();toast('Store saved')},'Save')}
try{if(typeof addQuick==='function'){const _ecomAQ=addQuick;addQuick=function(){if(active===14)return ecomOpen?ecomAddTask():addStore();return _ecomAQ.apply(this,arguments)}}}catch(e){console.warn('ecom addQuick wrap',e)}
try{render()}catch(e){console.warn('ecom render',e)}
