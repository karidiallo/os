// Public Supabase configuration (not a secret).
localStorage.setItem(CFG, JSON.stringify({url:'https://rbejbioqkkcdtgdbujdf.supabase.co',key:'sb_publishable_fMFRAlSf18LkxzvRiJBBCQ_7wQPAZ3n'}));
const gate=document.querySelector('#gate');
function lock(){document.body.classList.add('locked');document.querySelector('#shell').inert=true;for(const d of document.querySelectorAll('dialog[open]:not(#settings)'))d.close()}
function unlock(){document.body.classList.remove('locked');document.querySelector('#shell').inert=false}
const originalConnect=connect;let connecting=false;
connect=async function(){if(connecting)return;connecting=true;unlock();try{await originalConnect();if(remote){unlock();$('#settings').close();}else $('#gateStatus').textContent=$('#syncLabel').textContent;}finally{connecting=false}};
$('#gateSettings').onclick=()=>$('#settingsBtn').click();
$('#signOutBtn').onclick=async()=>{if(cloudBusy||cloudPending){toast('Finish syncing or export backup before signing out');return}if(client){const {error}=await client.auth.signOut();if(error){toast(error.message);return}}remote=false;cloudUser=null;cloudVersion=null;clearTimeout(cloudTimer);localStorage.removeItem(KEY);data=JSON.parse(JSON.stringify(defaults));render();unlock();$('#settings').close();};
unlock();window.addEventListener('load',()=>connect(),{once:true});
