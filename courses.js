/* Mr. X OS: Courses section - certificates and courses to complete */
const CRS_CATS=['Web dev','Marketing & SEO','E-commerce','UX & Design','AI & Data','Career'];
const CRS_CAT_PL={'Web dev':'Web dev','Marketing & SEO':'Marketing i SEO','E-commerce':'E-commerce','UX & Design':'UX i design','AI & Data':'AI i dane','Career':'Kariera'};
const CRS_STATUSES=[['todo','Do zrobienia'],['doing','W trakcie'],['paused','Wstrzymane'],['done','Ukończone'],['skipped','Pominięte']];
const CRS_SEED_V=1;
const CRS_SEED=[
{name:'Responsive Web Design (certyfikat)',provider:'freeCodeCamp',category:'Web dev',cost:'Darmowe',duration:'ok. 300 h, we własnym tempie',cert:true,priority:5,why:'Podstawa HTML/CSS pod strony dla klientów. Darmowy certyfikat do CV i portfolio.',url:'https://www.freecodecamp.org/learn'},
{name:'JavaScript (certyfikat)',provider:'freeCodeCamp',category:'Web dev',cost:'Darmowe',duration:'ok. 300 h, we własnym tempie',cert:true,priority:4,why:'JS do poprawek stron i własnych narzędzi (jak ten dashboard).',url:'https://www.freecodecamp.org/learn'},
{name:'Meta Front-End Developer Professional Certificate',provider:'Meta / Coursera',category:'Web dev',cost:'Płatne: Coursera Plus 199 USD/rok (darmowy podgląd)',duration:'9 kursów, poziom początkujący',cert:true,priority:4,why:'Rozpoznawalny certyfikat front-end do CV i LinkedIn.',url:'https://www.coursera.org/professional-certificates/meta-front-end-developer'},
{name:'Webflow University + certyfikaty',provider:'Webflow',category:'Web dev',cost:'Darmowe kursy',duration:'Ścieżki po kilka godzin',cert:true,priority:3,why:'Szybkie buildy stron dla firm usługowych bez kodu.',url:'https://university.webflow.com/certifications'},
{name:'Web accessibility: Foundations',provider:'W3C WAI',category:'Web dev',cost:'Sprawdź (audyt zwykle darmowy)',duration:'Sprawdź',cert:true,priority:3,why:'Dostępność (WCAG) jako dodatkowa usługa przy poprawkach stron.',url:'https://www.w3.org/WAI/courses/foundations-course/'},
{name:'Google Analytics Certification',provider:'Google Skillshop',category:'Marketing & SEO',cost:'Darmowe',duration:'Kilka godzin',cert:true,priority:5,why:'Pokażesz klientom, ile leadów daje nowa strona.',url:'https://skillshop.withgoogle.com/'},
{name:'Google Ads Search Certification',provider:'Google Skillshop',category:'Marketing & SEO',cost:'Darmowe',duration:'Kilka godzin',cert:true,priority:3,why:'Firmy usługowe w NJ często płacą za reklamy; możesz doradzić.',url:'https://skillshop.withgoogle.com/'},
{name:'SEO Certification',provider:'HubSpot Academy',category:'Marketing & SEO',cost:'Darmowe',duration:'Kilka godzin',cert:true,priority:5,why:'SEO i local SEO to najczęstszy problem stron klientów.',url:'https://academy.hubspot.com/'},
{name:'Inbound Marketing Certification',provider:'HubSpot Academy',category:'Marketing & SEO',cost:'Darmowe',duration:'Kilka godzin',cert:true,priority:3,why:'Lepszy outreach i strony, które zamieniają ruch w leady.',url:'https://academy.hubspot.com/'},
{name:'Content Marketing Certification',provider:'HubSpot Academy',category:'Marketing & SEO',cost:'Darmowe',duration:'Kilka godzin',cert:true,priority:2,why:'Treści na LinkedIn (personal branding) i strony klientów.',url:'https://academy.hubspot.com/'},
{name:'Kursy SEO',provider:'Semrush Academy',category:'Marketing & SEO',cost:'Sprawdź (zwykle darmowe)',duration:'Sprawdź',cert:true,priority:3,why:'Praktyczne SEO i audyty stron do ofert "fix".',url:'https://www.semrush.com/academy/'},
{name:'Google Digital Marketing & E-commerce Certificate',provider:'Google / Coursera',category:'E-commerce',cost:'Płatne (Coursera), sprawdź cenę',duration:'Sprawdź',cert:true,priority:4,why:'Marketing i sklep online: przyda się przy PetDistrict.',url:'https://grow.google/certificates/digital-marketing-ecommerce/'},
{name:'Shopify Academy',provider:'Shopify',category:'E-commerce',cost:'Darmowe',duration:'Krótkie kursy',cert:false,priority:4,why:'Budowa i prowadzenie sklepu (PetDistrict) oraz sklepy dla klientów.',url:'https://www.shopify.com/academy'},
{name:'Google UX Design Certificate',provider:'Google / Coursera',category:'UX & Design',cost:'Płatne (Coursera), sprawdź cenę',duration:'Sprawdź',cert:true,priority:3,why:'Strony, które lepiej zamieniają odwiedzających w klientów.',url:'https://grow.google/certificates/ux-design/'},
{name:'Google AI Essentials',provider:'Google',category:'AI & Data',cost:'Sprawdź',duration:'Krótki kurs',cert:true,priority:4,why:'AI w codziennej pracy i w CV.',url:'https://grow.google/ai-essentials/'},
{name:'Google Project Management Certificate',provider:'Google / Coursera',category:'Career',cost:'Płatne (Coursera), sprawdź cenę',duration:'Sprawdź',cert:true,priority:2,why:'Mocny punkt w CV przy szukaniu pracy.',url:'https://grow.google/certificates/project-management/'},
{name:'AWS Certified Cloud Practitioner',provider:'Amazon Web Services',category:'Career',cost:'Płatny egzamin, sprawdź cenę',duration:'Sprawdź',cert:true,priority:2,why:'Podstawy chmury; plus w CV technicznym.',url:'https://aws.amazon.com/certification/certified-cloud-practitioner/'}
];
if(!SECTIONS.includes('Courses')){SECTIONS.push('Courses');ICONS.push('🎓');}
const CRS_IDX=SECTIONS.indexOf('Courses');
if(!Array.isArray(defaults.courses))defaults.courses=[];
let crsCat='all',crsStat='active',crsSort='priority',crsQ='';
(function(){const st=document.createElement('style');st.textContent=`
.crs-prog{height:6px;border-radius:99px;background:color-mix(in srgb,currentColor 12%,transparent);overflow:hidden}
.crs-prog i{display:block;height:100%;background:currentColor;opacity:.6}
.opp-card.done{border-color:#2e7d32}
.crs-badge{font-size:.72em;padding:2px 7px;border-radius:999px;border:1px solid color-mix(in srgb,currentColor 25%,transparent)}
`;document.head.appendChild(st)})();
function crsEnsure(){
 if(!Array.isArray(data.courses)||data.courses===defaults.courses)data.courses=Array.isArray(data.courses)?[...data.courses]:[];
 if((data.crsSeedV||0)<CRS_SEED_V){const have=new Set(data.courses.map(o=>String(o.name).toLowerCase()));let n=0;CRS_SEED.forEach((s,i)=>{if(have.has(String(s.name).toLowerCase()))return;data.courses.push(Object.assign({id:uid(),status:'todo',progress:0,target:'',notes:'',added:today(),created:Date.now()+i},s));n++});data.crsSeedV=CRS_SEED_V;if(n)try{persist()}catch(e){}}
 data.courses.forEach(o=>{if(!CRS_STATUSES.some(s=>s[0]===o.status))o.status='todo';o.priority=Math.max(0,Math.min(5,Number(o.priority)||0));o.progress=Math.max(0,Math.min(100,Number(o.progress)||0))});
}
function crsGet(id){return (data.courses||[]).find(o=>o.id===id)}
function crsLabel(k){const s=CRS_STATUSES.find(x=>x[0]===k);return s?s[1]:k}
function crsSafe(u){u=String(u||'').trim();return /^https?:\/\//i.test(u)?u:''}
function crsDate(o){return /^\d{4}-\d{2}-\d{2}$/.test(o.target||'')?o.target:''}
function crsDays(o){const d=crsDate(o);if(!d)return null;return Math.round((new Date(d+'T12:00:00')-new Date(today()+'T12:00:00'))/864e5)}
function crsTgt(o){const d=crsDate(o),n=crsDays(o);if(!d)return '';const cls=o.status==='done'?'':n<0?'urgent':n<=14?'soon':'';const lab=o.status==='done'?'':n<0?' · po terminie':n===0?' · dziś':' · za '+n+' dni';const f=new Date(d+'T12:00:00').toLocaleDateString('pl-PL',{day:'numeric',month:'short',year:'numeric'});return `<span class="opp-dl ${cls}">🎯 ${esc(f)}${lab}</span>`}
function crsList(){
 let l=(data.courses||[]).slice();
 if(crsCat!=='all')l=l.filter(o=>o.category===crsCat);
 if(crsStat==='active')l=l.filter(o=>o.status==='todo'||o.status==='doing');
 else if(crsStat!=='all')l=l.filter(o=>o.status===crsStat);
 if(crsQ){const q=crsQ.toLowerCase();l=l.filter(o=>[o.name,o.provider,o.why,o.cost,o.notes].join(' ').toLowerCase().includes(q))}
 const so={doing:0,todo:1,paused:2,done:3,skipped:4};
 const tk=o=>{const n=crsDays(o);return n===null?99999:n};
 if(crsSort==='priority')l.sort((a,b)=>so[a.status]-so[b.status]||b.priority-a.priority||tk(a)-tk(b));
 else if(crsSort==='target')l.sort((a,b)=>tk(a)-tk(b)||b.priority-a.priority);
 else l.sort((a,b)=>b.progress-a.progress||b.priority-a.priority);
 return l;
}
function crsCard(o){
 const u=crsSafe(o.url);
 return `<div class="opp-card ${o.status}"><div class="opp-head"><b>${esc(o.name)}</b><span class="opp-cat">${esc(CRS_CAT_PL[o.category]||o.category||'')}</span></div>
 <div class="opp-row"><span>🏫 ${esc(o.provider||'')}</span>${o.cert?'<span class="crs-badge">🎓 certyfikat</span>':''}<span title="Priorytet">${"★".repeat(o.priority)+"☆".repeat(5-o.priority)}</span></div>
 ${o.why?`<div class="opp-desc">${esc(o.why)}</div>`:''}
 <div class="opp-row">${o.cost?`<span>💰 ${esc(o.cost)}</span>`:''}${o.duration?`<span>⏱ ${esc(o.duration)}</span>`:''}${crsTgt(o)}</div>
 <div class="opp-row"><span>Postęp ${o.progress}%</span></div><div class="crs-prog"><i style="width:${o.progress}%"></i></div>
 ${o.notes?`<div class="opp-notes">${esc(o.notes)}</div>`:''}
 <div class="opp-actions"><button class="st" title="Kliknij: następny status" onclick="crsCycle('${o.id}')">${esc(crsLabel(o.status))} ›</button><button onclick="crsStep('${o.id}',-10)">−10%</button><button onclick="crsStep('${o.id}',10)">＋10%</button>${u?`<a href="${esc(u)}" target="_blank" rel="noopener noreferrer">Otwórz ↗</a>`:''}<button onclick="crsTask('${o.id}')">＋ Zadanie</button><button onclick="crsEdit('${o.id}')">Edytuj</button>${o.status!=='skipped'?`<button onclick="crsSet('${o.id}','skipped')">Pomiń</button>`:''}</div></div>`;
}
function coursesView(){
 crsEnsure();
 const all=data.courses,l=crsList(),cnt=k=>all.filter(o=>o.status===k).length;
 const act=all.filter(o=>o.status==='doing');const avg=act.length?Math.round(act.reduce((s,o)=>s+o.progress,0)/act.length):0;
 const catB=[['all','Wszystko'],...CRS_CATS.map(c=>[c,CRS_CAT_PL[c]])].map(([k,l2])=>`<button class="${crsCat===k?'on':''}" onclick="crsSetCat('${k}')">${esc(l2)} (${k==='all'?all.length:all.filter(o=>o.category===k).length})</button>`).join('');
 const stB=[['active','Aktywne'],['todo','Do zrobienia'],['doing','W trakcie'],['paused','Wstrzymane'],['done','Ukończone'],['skipped','Pominięte'],['all','Wszystkie']].map(([k,l2])=>`<button class="${crsStat===k?'on':''}" onclick="crsSetStat('${k}')">${l2}</button>`).join('');
 const soB=[['priority','Priorytet'],['target','Termin'],['progress','Postęp']].map(([k,l2])=>`<button class="${crsSort===k?'on':''}" onclick="crsSetSort('${k}')">${l2}</button>`).join('');
 return `<div class="opp"><div class="opp-top"><div><div class="eyebrow">PRIVATE WORKSPACE / COURSES</div><h3>Certyfikaty i kursy do zrobienia</h3></div><button class="opp-btn" onclick="crsAdd()">＋ Dodaj</button></div>
 <div class="opp-stats"><span>${all.length} łącznie</span><span>Do zrobienia ${cnt('todo')}</span><span>W trakcie ${cnt('doing')}${act.length?' · śr. '+avg+'%':''}</span><span>Ukończone ${cnt('done')}</span><span>🎓 ${all.filter(o=>o.status==='done'&&o.cert).length} certyfikatów zdobytych</span></div>
 <div class="opp-filters">${catB}</div>
 <div class="opp-filters">${stB}<span style="opacity:.5">|</span>Sortuj: ${soB}<input placeholder="Szukaj…" value="${esc(crsQ)}" oninput="crsSearch(this.value)" id="crsq"></div>
 <div class="opp-grid">${l.map(crsCard).join('')||'<div class="opp-empty">Nic tu nie ma dla tego filtra.</div>'}</div></div>`;
}
function crsSetCat(k){crsCat=k;render()}
function crsSetStat(k){crsStat=k;render()}
function crsSetSort(k){crsSort=k;render()}
let crsT=null;function crsSearch(v){crsQ=v;clearTimeout(crsT);crsT=setTimeout(()=>{render();const i=document.getElementById('crsq');if(i){i.focus();i.setSelectionRange(i.value.length,i.value.length)}},250)}
function crsSet(id,s){const o=crsGet(id);if(!o)return;o.status=s;if(s==='done'){o.progress=100;o.finished=today()}persist();render();toast(crsLabel(s))}
function crsCycle(id){const o=crsGet(id);if(!o)return;const order=['todo','doing','done'];const i=order.indexOf(o.status);crsSet(id,order[(i+1)%order.length])}
function crsStep(id,d){const o=crsGet(id);if(!o)return;o.progress=Math.max(0,Math.min(100,(Number(o.progress)||0)+d));if(o.progress>0&&o.status==='todo')o.status='doing';if(o.progress===100&&o.status!=='done'){o.status='done';o.finished=today();toast('Ukończone! 🎓')}persist();render()}
function crsTask(id){const o=crsGet(id);if(!o)return;try{if(!Array.isArray(data.items))data.items=[];const it={id:uid(),title:'Kurs: '+o.name,status:'todo',kind:'task',created:Date.now(),notes:(o.url||''),date:today()};if(crsDate(o))it.due=o.target;data.items.push(it);if(o.status==='todo')o.status='doing';persist();render();toast('Dodano zadanie')}catch(e){console.warn(e);toast('Nie udało się dodać zadania')}}
function crsForm(o){
 formDialog(o?'Edytuj kurs':'Nowy kurs / certyfikat',[
  ['name','Nazwa',o?o.name:'','text',true],
  ['provider','Platforma / organizator',o?o.provider||'':'','text',false],
  ['category','Kategoria: Web dev / Marketing i SEO / E-commerce / UX i design / AI i dane / Kariera',o?(CRS_CAT_PL[o.category]||o.category):'Web dev','text',false],
  ['why','Po co mi to',o?o.why||'':'','textarea',false],
  ['cost','Koszt',o?o.cost||'':'','text',false],
  ['duration','Czas trwania',o?o.duration||'':'','text',false],
  ['target','Planowane ukończenie (RRRR-MM-DD)',o?o.target||'':'','text',false],
  ['progress','Postęp % (0-100)',o?String(o.progress):'0','number',false],
  ['priority','Priorytet 0-5',o?String(o.priority):'3','number',false],
  ['url','Link',o?o.url||'':'','url',false],
  ['notes','Notatki',o?o.notes||'':'','textarea',false]
 ],v=>{
  crsEnsure();
  const c=String(v.category||'').trim().toLowerCase();
  const cat=CRS_CATS.find(x=>x.toLowerCase()===c)||CRS_CATS.find(x=>CRS_CAT_PL[x].toLowerCase()===c)||'Web dev';
  const prog=Math.max(0,Math.min(100,Number(v.progress)||0));
  const rec={name:String(v.name||'').trim(),provider:String(v.provider||'').trim(),category:cat,why:String(v.why||''),cost:String(v.cost||'').trim(),duration:String(v.duration||'').trim(),target:String(v.target||'').trim(),progress:prog,priority:Math.max(0,Math.min(5,Number(v.priority)||0)),url:crsSafe(v.url),notes:String(v.notes||'')};
  if(o){Object.assign(o,rec);if(prog===100)o.status='done';else if(prog>0&&o.status==='todo')o.status='doing'}
  else data.courses.push(Object.assign({id:uid(),status:prog===100?'done':prog>0?'doing':'todo',cert:true,added:today(),created:Date.now()},rec));
  persist();render();toast(o?'Zapisano':'Dodano')
 },o?'Zapisz':'Dodaj');
 try{const f=modal.querySelector('input[name=priority]');if(f)f.max='5'}catch(e){}
}
function crsAdd(){crsForm(null)}
function crsEdit(id){const o=crsGet(id);if(o)crsForm(o)}
try{if(typeof addQuick==='function'){const _crsAQ=addQuick;addQuick=function(){if(active===CRS_IDX)return crsAdd();return _crsAQ.apply(this,arguments)}}}catch(e){console.warn('crs addQuick wrap',e)}
try{if(typeof render==='function'&&!render._course){const _crsR=render;render=function(){if(active===CRS_IDX){document.body.dataset.room=active;nav();$('#crumb').textContent='PRIVATE WORKSPACE / COURSES';$('#view').innerHTML=coursesView();return}return _crsR.apply(this,arguments)};render._course=1;render._opp=1;render._mood=1;render._ecom=1}}catch(e){console.warn('crs render wrap',e)}
try{render()}catch(e){console.warn('crs render',e)}
