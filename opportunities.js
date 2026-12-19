/* Mr. X OS: Opportunities section - grants, competitions, programs, online offers, growth */
const OPP_CATS=['Grant','Competition','Program','Online offer','Growth'];
const OPP_CAT_PL={'Grant':'Granty','Competition':'Konkursy','Program':'Programy','Online offer':'Oferty online','Growth':'Rozwój'};
const OPP_STATUSES=[['new','Nowe'],['saved','Zapisane'],['applying','W trakcie'],['applied','Wysłane'],['won','Wygrane'],['skipped','Pominięte']];
const OPP_SEED_V=1;
const OPP_SEED=[{"name": "NJSBDC – darmowe doradztwo biznesowe", "category": "Program", "desc": "Bezpłatne, poufne doradztwo 1:1 dla małych firm w NJ (strategia, finanse, marketing, dostęp do kapitału). Dobry punkt startu do grantów i konkursów.", "value": "Bezpłatne", "deadline": "rolling", "eligibility": "Małe firmy i startujący przedsiębiorcy w New Jersey", "fit": 5, "url": "https://njsbdc.com/request-counseling/"}, {"name": "NJSBDC AI on AWS Pitch Competition", "category": "Competition", "desc": "Konkurs pitchowy NJSBDC dla firm z pomysłem na rozwiązanie AI na AWS. Wygrana to wsparcie w budowie rozwiązania.", "value": "Do $25,000 wsparcia AWS AI", "deadline": "2027-01-28", "eligibility": "Małe firmy z NJ (szczegółowe kryteria do potwierdzenia na stronie)", "fit": 4, "url": "https://clients.njsbdc.com/workshop.aspx?ekey=21470001"}, {"name": "Shopify Partner Program", "category": "Online offer", "desc": "Darmowy program dla twórców stron: sklepy dla klientów, prowizje za polecenia, dostęp do sklepów deweloperskich. Pasuje do PetDistrict i e-commerce dla klientów.", "value": "Bezpłatny; udział w przychodach z poleceń", "deadline": "rolling", "eligibility": "Każdy, kto buduje sklepy lub poleca Shopify", "fit": 5, "url": "https://partners.shopify.com/signup?locale=en"}, {"name": "Verizon Small Business Digital Ready – granty", "category": "Grant", "desc": "Darmowe kursy online Verizon Digital Ready; ukończenie kursów daje szansę na grant. Rundy na 2027 jeszcze nieogłoszone.", "value": "$10,000 (rundy 2027 do ogłoszenia)", "deadline": "cyklicznie, daty TBA", "eligibility": "Małe firmy w USA zarejestrowane w Digital Ready", "fit": 4, "url": "https://digitalready.verizonwireless.com/funding"}, {"name": "Galaxy Grant (Hidden Star)", "category": "Grant", "desc": "Grant dla małych firm prowadzonych przez kobiety lub osoby z mniejszości.", "value": "$3,500", "deadline": "2027-01-31", "eligibility": "TYLKO firmy prowadzone przez kobiety lub osoby z mniejszości – sprawdź, czy się kwalifikujesz", "fit": 4, "url": "https://galaxyofstars.org/galaxy-grants/"}, {"name": "Hey Helen Grant (Visionaries)", "category": "Grant", "desc": "Comiesięczny grant dla właścicielek firm. Opłata aplikacyjna $15. Kolejne terminy co miesiąc (29 sty, 26 lut 2027…).", "value": "$10,000 miesięcznie; opłata $15", "deadline": "2026-12-31", "eligibility": "TYLKO kobiety/osoby niebinarne z min. 50% udziałów", "fit": 4, "url": "https://visionaries.co/helen-grant/"}, {"name": "Amber Grant (WomensNet)", "category": "Grant", "desc": "Comiesięczny grant dla firm prowadzonych przez kobiety; laureatki miesięczne walczą o grant roczny. Opłata ok. $15.", "value": "$15,000 miesięcznie; $75,000 na koniec roku", "deadline": "2026-12-31", "eligibility": "TYLKO kobiety z min. 50% udziałów", "fit": 4, "url": "https://ambergrantsforwomen.com/get-an-amber-grant/apply-now/"}, {"name": "WCEC – eCommerce/AI (Women's Business Center)", "category": "Program", "desc": "Darmowe lub tanie szkolenia z e-commerce i AI dla małych firm w NJ. Mężczyźni również przyjmowani.", "value": "Bezpłatne / niski koszt", "deadline": "rolling", "eligibility": "Firmy w 14 hrabstwach NJ (Middlesex/Ocean do potwierdzenia)", "fit": 4, "url": "https://www.wcecnj.org/ecommerce/"}, {"name": "Webflow Certified Partners", "category": "Online offer", "desc": "Status certyfikowanego partnera Webflow: profil w katalogu i leady od klientów szukających twórców stron.", "value": "Leady od klientów", "deadline": "rolling", "eligibility": "Agencje i freelancerzy z portfolio Webflow", "fit": 4, "url": "https://webflow.com/certified-partners/apply"}, {"name": "Framer Partners / Creators", "category": "Online offer", "desc": "Sprzedaż szablonów Framer i 50% prowizji z poleceń przez 12 miesięcy; katalog partnerów dla klientów.", "value": "Sprzedaż szablonów + 50% prowizji przez 12 mies.", "deadline": "rolling", "eligibility": "Twórcy stron we Framerze", "fit": 4, "url": "https://www.framer.com/partners/"}, {"name": "Squarespace Circle", "category": "Online offer", "desc": "Darmowy program dla twórców stron na Squarespace: dłuższe triale, zniżki i narzędzia dla klientów.", "value": "Darmowe benefity", "deadline": "rolling", "eligibility": "Osoby budujące strony na Squarespace", "fit": 3, "url": "https://account.squarespace.com/circle-application"}, {"name": "Grow with Google – certyfikaty", "category": "Growth", "desc": "Certyfikaty online Google (np. UX Design, Digital Marketing & E-commerce). Wzmacniają CV i ofertę.", "value": "Certyfikaty online (zwykle płatne przez Coursera)", "deadline": "rolling", "eligibility": "Każdy", "fit": 4, "url": "https://grow.google/"}, {"name": "Google Skillshop – certyfikaty Google Ads", "category": "Program", "desc": "Darmowe certyfikaty Google Ads, Analytics i innych narzędzi. Przydatne przy ofercie marketingu dla klientów.", "value": "Bezpłatne", "deadline": "rolling", "eligibility": "Każdy", "fit": 4, "url": "https://skillshop.withgoogle.com/"}, {"name": "HubSpot Academy", "category": "Program", "desc": "Darmowe kursy i certyfikaty z marketingu, sprzedaży i SEO.", "value": "Bezpłatne", "deadline": "rolling", "eligibility": "Każdy", "fit": 3, "url": "https://academy.hubspot.com/"}, {"name": "Per Scholas Newark", "category": "Growth", "desc": "Bezpłatne bootcampy IT (np. IT support, cybersecurity) z pomocą w znalezieniu pracy.", "value": "Bootcampy IT bez opłat", "deadline": "rolling", "eligibility": "Mieszkańcy okolic Newark spełniający kryteria programu", "fit": 3, "url": "https://perscholas.org/locations/newark"}, {"name": "SkillUp NJ (NJ DOL)", "category": "Growth", "desc": "Darmowa platforma kursów online od Departamentu Pracy NJ.", "value": "Bezpłatne", "deadline": "rolling", "eligibility": "Mieszkańcy New Jersey", "fit": 3, "url": "https://www.nj.gov/labor/career-services/education-training/skillup-nj/"}, {"name": "NJ DOL Career Services / One-Stop", "category": "Growth", "desc": "Pomoc w karierze i możliwe finansowanie szkoleń. Aplikacje online chwilowo niedostępne.", "value": "Bezpłatne; możliwe finansowanie szkoleń", "deadline": "rolling", "eligibility": "Mieszkańcy NJ szukający pracy lub szkoleń", "fit": 3, "url": "https://www.nj.gov/labor/career-services/"}, {"name": "Brick Township Chamber of Commerce", "category": "Growth", "desc": "Izba handlowa w Brick: networking z lokalnymi firmami, w tym home-service – Twoją grupą docelową.", "value": "Płatne członkostwo; networking", "deadline": "rolling", "eligibility": "Firmy z okolic Brick", "fit": 4, "url": "https://www.brickchamber.com/"}, {"name": "Middlesex County Regional Chamber (MCRCC)", "category": "Growth", "desc": "Izba regionalna obejmująca Woodbridge: wydarzenia i kontakty biznesowe.", "value": "Członkostwo", "deadline": "rolling", "eligibility": "Firmy z hrabstwa Middlesex", "fit": 3, "url": "https://www.mcrcc.org/"}, {"name": "Rising Tide Capital", "category": "Program", "desc": "Darmowe lub tanie szkolenia przedsiębiorczości i coaching.", "value": "Bezpłatne / niski koszt", "deadline": "rolling", "eligibility": "Głównie przedsiębiorcy z Jersey City/Newark", "fit": 3, "url": "https://programs.risingtidecapital.org/inquire/"}, {"name": "Women Founders Grant", "category": "Grant", "desc": "Grant + mentor dla założycielek firm. Opłata ok. $25. Informacje tylko z agregatora – zweryfikuj przed wpłatą.", "value": "$5,000 + mentor; opłata ok. $25", "deadline": "2026-12-31", "eligibility": "TYLKO kobiety z min. 51% udziałów", "fit": 3, "url": "https://www.womenfoundersgrant.com/"}, {"name": "Contra", "category": "Online offer", "desc": "Platforma dla freelancerów bez prowizji: portfolio i zlecenia na strony.", "value": "Freelancing bez prowizji", "deadline": "rolling", "eligibility": "Freelancerzy", "fit": 3, "url": "https://contra.com/"}, {"name": "CSS Design Awards", "category": "Competition", "desc": "Nagrody za design stron; zgłoszenie płatne. Dobre do portfolio po mocnym projekcie.", "value": "Wyróżnienie (zgłoszenie płatne)", "deadline": "rolling", "eligibility": "Każdy twórca stron", "fit": 2, "url": "https://www.cssdesignawards.com/"}, {"name": "Framer Awards – Site of the Year", "category": "Competition", "desc": "Nagroda Framera dla najlepszych stron zrobionych we Framerze. Termin do potwierdzenia.", "value": "$10,000", "deadline": "do potwierdzenia", "eligibility": "Strony zbudowane we Framerze", "fit": 2, "url": "https://www.framer.com/awards/"}, {"name": "Webflow Affiliate Program", "category": "Online offer", "desc": "Prowizja za polecanie Webflow.", "value": "Prowizja", "deadline": "rolling", "eligibility": "Każdy z odbiorcami", "fit": 2, "url": "https://webflow.com/affiliates"}, {"name": "AWS Activate Founders", "category": "Program", "desc": "Kredyty AWS dla startupów. Prawdopodobnie nie spełniasz kryteriów (dla startupów technologicznych).", "value": "$1,000 (do $5,000) kredytów", "deadline": "rolling", "eligibility": "Startupy technologiczne bez wcześniejszych kredytów AWS", "fit": 2, "url": "https://aws.amazon.com/startups/credits"}, {"name": "Stripe Atlas – pakiet perków", "category": "Program", "desc": "Zakładanie spółki w USA za $500 z pakietem zniżek i kredytów Stripe.", "value": "Koszt $500; $2.5K kredytów Stripe", "deadline": "rolling", "eligibility": "Zakładający firmę (C-Corp/LLC)", "fit": 2, "url": "https://stripe.com/atlas"}, {"name": "HackerOne – bug bounty", "category": "Online offer", "desc": "Nagrody za znajdowanie luk bezpieczeństwa w stronach. Wymaga umiejętności security.", "value": "Zmienne nagrody", "deadline": "rolling", "eligibility": "Każdy z umiejętnościami security", "fit": 2, "url": "https://www.hackerone.com/hackers"}, {"name": "UPitchNJ 2027", "category": "Competition", "desc": "Konkurs pitchowy w NJ, głównie dla studentów. Rejestracja w kwietniu 2027.", "value": "Do ogłoszenia", "deadline": "maj 2027 (rejestracja kwiecień)", "eligibility": "Głównie studenci uczelni w NJ", "fit": 1, "url": "https://upitchnj.net/"}, {"name": "Kosciuszko Foundation – stypendia na studia magisterskie", "category": "Growth", "desc": "Stypendia dla osób polskiego pochodzenia na studia magisterskie w USA. Termin niezweryfikowany (ok. styczeń 2027).", "value": "Różne kwoty", "deadline": "do potwierdzenia (ok. sty 2027)", "eligibility": "Osoby polskiego pochodzenia studiujące w USA", "fit": 2, "url": "https://thekf.org/scholarship/tuition-scholarships/tuition-scholarships-for-graduate-studies/"}, {"name": "SCORE – mentoring (Princeton NJ)", "category": "Program", "desc": "Darmowy mentoring biznesowy od doświadczonych przedsiębiorców. Strona niezweryfikowana.", "value": "Bezpłatne", "deadline": "rolling", "eligibility": "Małe firmy", "fit": 3, "url": "https://www.score.org/nj/princeton/"}, {"name": "NASE Growth Grant", "category": "Grant", "desc": "Grant dla członków NASE (płatne członkostwo). Niezweryfikowane.", "value": "Ok. $4,000", "deadline": "kwartalnie", "eligibility": "Członkowie NASE", "fit": 2, "url": "https://www.nase.org/"}];
if(!SECTIONS.includes('Opportunities')){SECTIONS.push('Opportunities');ICONS.push('✦');}
const OPP_IDX=SECTIONS.indexOf('Opportunities');
if(!Array.isArray(defaults.opportunities))defaults.opportunities=[];
let oppCat='all',oppStat='active',oppSort='deadline',oppQ='';
(function(){const st=document.createElement('style');st.textContent=`
.opp{display:flex;flex-direction:column;gap:14px}
.opp-top{display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap}
.opp-top h3{margin:0}
.opp-btn,.opp-filters button{background:transparent;border:1px solid color-mix(in srgb,currentColor 25%,transparent);color:inherit;border-radius:8px;padding:6px 10px;cursor:pointer;font:inherit}
.opp-filters{display:flex;gap:6px;flex-wrap:wrap;align-items:center}
.opp-filters button.on{background:color-mix(in srgb,currentColor 15%,transparent);border-color:color-mix(in srgb,currentColor 50%,transparent)}
.opp-filters input{background:transparent;border:1px solid color-mix(in srgb,currentColor 25%,transparent);color:inherit;border-radius:8px;padding:6px 10px;font:inherit;min-width:180px}
.opp-stats{display:flex;gap:10px;flex-wrap:wrap;font-size:.88em;opacity:.85}
.opp-stats span{padding:4px 10px;border-radius:999px;background:color-mix(in srgb,currentColor 7%,transparent)}
.opp-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(290px,1fr));gap:12px}
.opp-card{border:1px solid color-mix(in srgb,currentColor 14%,transparent);border-radius:14px;padding:12px 14px;display:flex;flex-direction:column;gap:8px;background:color-mix(in srgb,currentColor 3%,transparent);min-width:0}
.opp-card.skipped{opacity:.5}
.opp-card.won{border-color:#2e7d32}
.opp-head{display:flex;justify-content:space-between;gap:8px;align-items:flex-start}
.opp-head b{font-size:1.02em;line-height:1.25}
.opp-cat{font-size:.72em;padding:2px 8px;border-radius:999px;background:color-mix(in srgb,currentColor 12%,transparent);white-space:nowrap}
.opp-desc{font-size:.9em;opacity:.9}
.opp-row{display:flex;gap:8px;flex-wrap:wrap;font-size:.82em;opacity:.85}
.opp-row span{white-space:nowrap}
.opp-dl.soon{color:#e0a100;font-weight:600}.opp-dl.urgent{color:#e05050;font-weight:700}.opp-dl.past{opacity:.5;text-decoration:line-through}
.opp-elig{font-size:.8em;opacity:.7}
.opp-notes{font-size:.82em;white-space:pre-wrap;opacity:.85;border-left:2px solid color-mix(in srgb,currentColor 25%,transparent);padding-left:8px}
.opp-actions{display:flex;gap:6px;flex-wrap:wrap;margin-top:auto}
.opp-actions a,.opp-actions button{font-size:.8em;background:transparent;border:1px solid color-mix(in srgb,currentColor 22%,transparent);color:inherit;border-radius:7px;padding:4px 8px;cursor:pointer;text-decoration:none;font-family:inherit}
.opp-actions .st{background:color-mix(in srgb,currentColor 12%,transparent)}
.opp-empty{opacity:.65;font-size:.9em}
`;document.head.appendChild(st)})();
function oppEnsure(){
 if(!Array.isArray(data.opportunities)||data.opportunities===defaults.opportunities)data.opportunities=Array.isArray(data.opportunities)?[...data.opportunities]:[];
 if((data.oppSeedV||0)<OPP_SEED_V){const have=new Set(data.opportunities.map(o=>String(o.url||o.name).toLowerCase()));let n=0;OPP_SEED.forEach((s,i)=>{const k=String(s.url||s.name).toLowerCase();if(have.has(k))return;data.opportunities.push(Object.assign({id:uid(),status:'new',notes:'',added:today(),created:Date.now()+i},s));n++});data.oppSeedV=OPP_SEED_V;if(n)try{persist()}catch(e){}}
 data.opportunities.forEach(o=>{if(!OPP_STATUSES.some(s=>s[0]===o.status))o.status='new';o.fit=Math.max(0,Math.min(5,Number(o.fit)||0))});
}
function oppGet(id){return (data.opportunities||[]).find(o=>o.id===id)}
function oppLabel(k){const s=OPP_STATUSES.find(x=>x[0]===k);return s?s[1]:k}
function oppSafe(u){u=String(u||'').trim();return /^https?:\/\//i.test(u)?u:''}
function oppDate(o){return /^\d{4}-\d{2}-\d{2}$/.test(o.deadline||'')?o.deadline:''}
function oppDays(o){const d=oppDate(o);if(!d)return null;const a=new Date(d+'T12:00:00'),b=new Date(today()+'T12:00:00');return Math.round((a-b)/864e5)}
function oppDl(o){const d=oppDate(o),n=oppDays(o);if(!d)return `<span class="opp-dl">⏳ ${esc(o.deadline||'brak terminu')}</span>`;const cls=n<0?'past':n<=7?'urgent':n<=30?'soon':'';const lab=n<0?'po terminie':n===0?'dziś!':n===1?'jutro':'za '+n+' dni';const f=new Date(d+'T12:00:00').toLocaleDateString('pl-PL',{day:'numeric',month:'short',year:'numeric'});return `<span class="opp-dl ${cls}">⏳ ${esc(f)} · ${lab}</span>`}
function oppStars(n){return '★'.repeat(n)+'☆'.repeat(5-n)}
function oppList(){
 let l=(data.opportunities||[]).slice();
 if(oppCat!=='all')l=l.filter(o=>o.category===oppCat);
 if(oppStat==='active')l=l.filter(o=>o.status!=='skipped'&&o.status!=='won'&&!(oppDays(o)!==null&&oppDays(o)<0&&o.status==='new'));
 else if(oppStat!=='all')l=l.filter(o=>o.status===oppStat);
 if(oppQ){const q=oppQ.toLowerCase();l=l.filter(o=>[o.name,o.desc,o.eligibility,o.value,o.notes].join(' ').toLowerCase().includes(q))}
 const dk=o=>{const n=oppDays(o);return n===null?99999:(n<0?100000+(-n):n)};
 if(oppSort==='deadline')l.sort((a,b)=>dk(a)-dk(b)||b.fit-a.fit);
 else if(oppSort==='fit')l.sort((a,b)=>b.fit-a.fit||dk(a)-dk(b));
 else l.sort((a,b)=>(b.created||0)-(a.created||0));
 return l;
}
function oppCard(o){
 const u=oppSafe(o.url);
 return `<div class="opp-card ${o.status}"><div class="opp-head"><b>${esc(o.name)}</b><span class="opp-cat">${esc(OPP_CAT_PL[o.category]||o.category||'')}</span></div>
 ${o.desc?`<div class="opp-desc">${esc(o.desc)}</div>`:''}
 <div class="opp-row">${oppDl(o)}${o.value?`<span>💰 ${esc(o.value)}</span>`:''}<span title="Dopasowanie">${oppStars(o.fit)}</span></div>
 ${o.eligibility?`<div class="opp-elig">Kto może: ${esc(o.eligibility)}</div>`:''}
 ${o.notes?`<div class="opp-notes">${esc(o.notes)}</div>`:''}
 <div class="opp-actions"><button class="st" title="Kliknij: następny status" onclick="oppCycle('${o.id}')">${esc(oppLabel(o.status))} ›</button>${u?`<a href="${esc(u)}" target="_blank" rel="noopener noreferrer">Otwórz ↗</a>`:''}<button onclick="oppTask('${o.id}')">＋ Zadanie</button><button onclick="oppEdit('${o.id}')">Edytuj</button>${o.status!=='skipped'?`<button onclick="oppSet('${o.id}','skipped')">Pomiń</button>`:''}</div></div>`;
}
function opportunitiesView(){
 oppEnsure();
 const all=data.opportunities,l=oppList();
 const soon=all.filter(o=>{const n=oppDays(o);return n!==null&&n>=0&&n<=30&&o.status!=='skipped'&&o.status!=='won'}).length;
 const cnt=k=>all.filter(o=>o.status===k).length;
 const catB=[['all','Wszystko'],...OPP_CATS.map(c=>[c,OPP_CAT_PL[c]])].map(([k,l2])=>`<button class="${oppCat===k?'on':''}" onclick="oppSetCat('${k}')">${esc(l2)} (${k==='all'?all.length:all.filter(o=>o.category===k).length})</button>`).join('');
 const stB=[['active','Aktywne'],['saved','Zapisane'],['applying','W trakcie'],['applied','Wysłane'],['won','Wygrane'],['skipped','Pominięte'],['all','Wszystkie']].map(([k,l2])=>`<button class="${oppStat===k?'on':''}" onclick="oppSetStat('${k}')">${l2}</button>`).join('');
 const soB=[['deadline','Termin'],['fit','Dopasowanie'],['new','Najnowsze']].map(([k,l2])=>`<button class="${oppSort===k?'on':''}" onclick="oppSetSort('${k}')">${l2}</button>`).join('');
 return `<div class="opp"><div class="opp-top"><div><div class="eyebrow">PRIVATE WORKSPACE / OPPORTUNITIES</div><h3>Szanse: granty, konkursy, programy, oferty</h3></div><button class="opp-btn" onclick="oppAdd()">＋ Dodaj</button></div>
 <div class="opp-stats"><span>${all.length} łącznie</span><span>⏳ ${soon} z terminem w 30 dni</span><span>W trakcie ${cnt('applying')}</span><span>Wysłane ${cnt('applied')}</span><span>Wygrane ${cnt('won')}</span></div>
 <div class="opp-filters">${catB}</div>
 <div class="opp-filters">${stB}<span style="opacity:.5">|</span>Sortuj: ${soB}<input placeholder="Szukaj…" value="${esc(oppQ)}" oninput="oppSearch(this.value)" id="oppq"></div>
 <div class="opp-grid">${l.map(oppCard).join('')||'<div class="opp-empty">Nic tu nie ma dla tego filtra.</div>'}</div></div>`;
}
function oppSetCat(k){oppCat=k;render()}
function oppSetStat(k){oppStat=k;render()}
function oppSetSort(k){oppSort=k;render()}
let oppT=null;function oppSearch(v){oppQ=v;clearTimeout(oppT);oppT=setTimeout(()=>{render();const i=document.getElementById('oppq');if(i){i.focus();i.setSelectionRange(i.value.length,i.value.length)}},250)}
function oppSet(id,s){const o=oppGet(id);if(!o)return;o.status=s;persist();render();toast(oppLabel(s))}
function oppCycle(id){const o=oppGet(id);if(!o)return;const order=['new','saved','applying','applied','won'];const i=order.indexOf(o.status);o.status=order[(i+1)%order.length];persist();render();toast(oppLabel(o.status))}
function oppTask(id){const o=oppGet(id);if(!o)return;try{if(!Array.isArray(data.items))data.items=[];const it={id:uid(),title:'Aplikuj: '+o.name,status:'todo',kind:'task',created:Date.now(),notes:(o.url||'')};if(oppDate(o)){const n=oppDays(o);it.date=n>3?new Date(new Date(o.deadline+'T12:00:00').getTime()-3*864e5).toISOString().slice(0,10):today();it.due=o.deadline}data.items.push(it);if(o.status==='new'||o.status==='saved')o.status='applying';persist();render();toast('Dodano zadanie')}catch(e){console.warn(e);toast('Nie udało się dodać zadania')}}
function oppForm(o){
 formDialog(o?'Edytuj szansę':'Nowa szansa',[
  ['name','Nazwa',o?o.name:'','text',true],
  ['category','Kategoria: Grant / Competition / Program / Online offer / Growth',o?o.category:'Grant','text',false],
  ['desc','Opis',o?o.desc||'':'','textarea',false],
  ['value','Wartość / kwota',o?o.value||'':'','text',false],
  ['deadline','Termin (RRRR-MM-DD albo tekst, np. rolling)',o?o.deadline||'':'','text',false],
  ['eligibility','Kto może aplikować',o?o.eligibility||'':'','text',false],
  ['fit','Dopasowanie 0-5',o?String(o.fit):'3','number',false],
  ['url','Link',o?o.url||'':'','url',false],
  ['notes','Notatki',o?o.notes||'':'','textarea',false]
 ],v=>{
  oppEnsure();
  const cat=OPP_CATS.find(c=>c.toLowerCase()===String(v.category||'').trim().toLowerCase())||Object.keys(OPP_CAT_PL).find(c=>OPP_CAT_PL[c].toLowerCase()===String(v.category||'').trim().toLowerCase())||'Program';
  const rec={name:String(v.name||'').trim(),category:cat,desc:String(v.desc||''),value:String(v.value||'').trim(),deadline:String(v.deadline||'').trim(),eligibility:String(v.eligibility||'').trim(),fit:Math.max(0,Math.min(5,Number(v.fit)||0)),url:oppSafe(v.url),notes:String(v.notes||'')};
  if(o)Object.assign(o,rec);else data.opportunities.push(Object.assign({id:uid(),status:'new',added:today(),created:Date.now()},rec));
  persist();render();toast(o?'Zapisano':'Dodano')
 },o?'Zapisz':'Dodaj');
 try{const f=modal.querySelector('input[name=fit]');if(f)f.max='5'}catch(e){}
}
function oppAdd(){oppForm(null)}
function oppEdit(id){const o=oppGet(id);if(o)oppForm(o)}
try{if(typeof addQuick==='function'){const _oppAQ=addQuick;addQuick=function(){if(active===OPP_IDX)return oppAdd();return _oppAQ.apply(this,arguments)}}}catch(e){console.warn('opp addQuick wrap',e)}
try{if(typeof render==='function'&&!render._opp){const _oppR=render;render=function(){if(active===OPP_IDX){document.body.dataset.room=active;nav();$('#crumb').textContent='PRIVATE WORKSPACE / OPPORTUNITIES';$('#view').innerHTML=opportunitiesView();return}return _oppR.apply(this,arguments)};render._opp=1;render._mood=1;render._ecom=1}}catch(e){console.warn('opp render wrap',e)}
try{render()}catch(e){console.warn('opp render',e)}
