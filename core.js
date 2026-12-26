/* Estado salvo, idiomas e utilidades. */
const KEY='redpen.v1';
const fresh=()=>({lang:'pt',visits:0,last:0,gap:0,chapter:1,anomaly:false,stickers:[],notes:'',guest:[],scares:true,warned:false,quiz:0,photos:0,ending:''});
let S=fresh();
try{S=Object.assign(S,JSON.parse(localStorage.getItem(KEY))||{})}catch(e){}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};

/* Todo texto é [português, inglês, japonês]: nada fica sem tradução. */
const L=(pt,en,ja)=>({pt,en,ja})[S.lang];
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

/* Senhas e nomes provisórios: mude tudo aqui. */
const CFG={
  pass1:'472', pass2:'3231', pass3:'0719',
  stickers:8,
  entity:['Corretor','the Corrector','添削者'] // nome PROVISÓRIO
};
const entity=()=>L(...CFG.entity);

/* 0 pastel · 1 falhas · 2 corrompido · 3 preto e vermelho */
function phase(){
  if(S.ending) return 0;
  if(S.chapter>=3) return 3;
  if(S.chapter===2) return 2;
  return (S.anomaly||S.visits>2)?1:0;
}
let toastTimer;
function say(m){const t=$('#toast');t.textContent=m;t.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>t.classList.remove('show'),3200)}
function shake(){const b=$('.browser');b.classList.remove('glitch');void b.offsetWidth;b.classList.add('glitch')}
function sticker(id){
  if(S.stickers.includes(id))return say(L('Você já pegou este adesivo.','You already have this sticker.','そのシールはもう持っています。'));
  S.stickers.push(id);save();
  say(L('✿ Adesivo de K encontrado','✿ K sticker found','✿ Kのシールを見つけた')+` ${S.stickers.length}/${CFG.stickers}`);
  Sound.blip(880);chrome();
}
const stamp=id=>`<button class="stamp" data-sticker="${id}" aria-label="✿">✿</button>`;
