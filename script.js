/* Navegação, moldura do site e interações. */
const content=$('#page-content');
const page=()=>{const p=location.hash.slice(1);return PAGES[p]?p:'home'};

function chrome(){
  const p=phase(),cur=page();
  document.documentElement.lang={pt:'pt-BR',en:'en',ja:'ja'}[S.lang];
  document.body.className=p?'p'+p:'';
  const menu=[['home',L('INÍCIO','HOME','ホーム')],['profile',L('PERFIL','PROFILE','プロフィール')],['diary',L('DIÁRIO','DIARY','日記')],['guestbook',L('VISITAS','GUESTBOOK','掲示板')],['calendar',L('CALENDÁRIO','CALENDAR','カレンダー')],['music',L('MÚSICA','MUSIC','おんがく')],['links',L('LINKS','LINKS','リンク')],['notebook',L('CADERNO','NOTEBOOK','ノート')]];
  if(S.chapter>=3&&!S.ending)menu.push(['red','赤い部屋']);
  $('#sidebar').innerHTML=`<section class="panel profile-mini"><div class="panel-title">♡ PROFILE ♡</div><div class="avatar"><img class="profile-photo" src="mizuki.png" alt="Mizuki Arai" onerror="this.remove()">${Art.canvas('avatar',p)}</div><strong>${p===3?'██████':'Mizuki Arai'}</strong><small>中学2年生 · 14 y.o.</small></section>
  <nav class="panel"><div class="panel-title">☆ MENU ☆</div>${menu.map(([id,n])=>`<a class="side-link${id===cur?' now':''}" href="#${id}">♡ ${n}</a>`).join('')}</nav>
  <section class="panel tiny"><div class="panel-title">お知らせ!</div><p>${L('Atualizado em','Updated','更新日')} ${p>=2?'2003/??/??':'2003/08/14'}</p><p class="blink">★ NEW! ★</p></section>`;
  $('#title').innerHTML=p===3?'PLEASE GIVE ME A RED PEN...':"Mizuki's Little World <span>♡</span>";
  $('#tagline').textContent=p===3?'赤いペンをください':L('Bem-vindo à minha pequena homepage!','Welcome to my little homepage!','ようこそ！わたしのホームページへ！');
  $('#welcome').textContent=p===3?'× × ×':'✿　✿　✿　'+L('BEM-VINDO!!','WELCOME!!','ようこそ!!')+'　✿　✿　✿';
  $('#marquee').textContent=p>=2?L('não é um erro · não é um erro · você lembra dela? ·','it is not a mistake · it is not a mistake · do you remember her? ·','まちがいじゃない・まちがいじゃない・彼女を覚えてる？・'):L('★ Assine o guestbook! ★ Link livre! ★ Hoje está muito calor ★','★ Sign my guestbook! ★ Link free! ★ It is so hot today ★','★ 掲示板に書いてね！★ リンクフリー！★ 今日はあついね ★');
  $('#visitor-count').textContent='VISITOR No. '+(p===3?'000××':String((p===2?32:420)+S.visits).padStart(5,'0'));
  $('#address').textContent='http://mizuki-room.ne.jp/'+(cur==='home'?'index':cur)+'.html';
  $('#about-link').textContent=L('sobre / ajuda','about / help','このサイトについて');
  $('#music-btn').textContent='♪ '+(Sound.on?'ON':'OFF');$('#music-btn').setAttribute('aria-pressed',Sound.on);
  $('#corner').textContent=p>=2?'×':'♡';
  $$('[data-lang]').forEach(b=>b.classList.toggle('active',b.dataset.lang===S.lang));
  Art.paint($('#sidebar'));
}
function render(){chrome();content.innerHTML=PAGES[page()]();Art.paint(content);if(page()==='dead')shake()}
function go(p){page()===p?render():location.hash=p}

function scare(){
  if(!S.scares||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  const o=$('#overlay');o.className='scare';o.innerHTML=Art.canvas('entity',3);Art.paint(o);o.hidden=false;
  Sound.blip(90);setTimeout(()=>{o.hidden=true;o.className=''},650);
}
function advance(ch,dest){S.chapter=ch;save();shake();scare();go(dest)}
function wrong(){shake();say(L('× Errado. Compare as datas.','× Wrong. Compare the dates.','× ちがう。日付をくらべて。'))}

function onLock(id,v){
  if(v!==CFG['pass'+id[1]])return wrong();
  if(id==='p1')advance(2,'school');
  if(id==='p2')advance(3,'red');
  if(id==='p3')advance(5,'origin');
}
function finish(kind){
  S.ending=kind;S.chapter=5;save();history.replaceState(null,'','#home');render();window.scrollTo(0,0);
  modal(kind==='remember'
    ?`<h2>♡ ${L('FINAL: Lembrança','ENDING: Remembrance','エンド：きおく')}</h2><p>${L('Os nomes ficaram. Elas não voltam, mas ninguém mais pode dizer que nunca existiram. Leia o diário.','The names stayed. They don\'t come back, but no one can ever say they didn\'t exist. Read the diary.','名前は残った。ふたりはもどらない。でも「いなかった」とは、もうだれにも言えない。日記を読んで。')}</p><div class="help">${helpText()}</div>`
    :`<h2>× ${L('FINAL: Tudo certo','ENDING: All correct','エンド：まる')}</h2><p>${L('O site está fofo de novo. Nenhum erro. Nenhuma Natsumi. Nenhuma... quem?','The site is cute again. No errors. No Natsumi. No... who?','サイトはまたかわいくなった。まちがいはない。なつみもいない。…だれ？')}</p><p><button data-act="undo">${L('Não. Eu lembro. (voltar)','No. I remember. (go back)','いや、覚えてる。（もどる）')}</button></p>`);
}
function modal(html){const o=$('#overlay');o.className='';o.innerHTML=`<div class="box" role="dialog" aria-modal="true">${html}<p><button data-act="close">OK ♡</button></p></div>`;o.hidden=false;o.querySelector('button').focus()}
function welcomeBox(){
  modal(`<h2>♡ ${L('Antes de entrar','Before you come in','入る前に')} ♡</h2><p>${L('Esta é uma história de ficção com terror psicológico, sustos pontuais e o tema do suicídio, sem mostrar métodos. Informações de apoio ficam em "sobre / ajuda" no rodapé.','This is a fictional story with psychological horror, occasional scares and the theme of suicide, without showing methods. Support information is under "about / help" in the footer.','これはフィクションです。心理ホラー、ときどきおどかし演出、自死というテーマがあります（方法の描写なし）。相談先はページ下の「このサイトについて」にあります。')}</p><p><button data-act="scares">${L('Sustos','Scares','おどかし')}: ${S.scares?'ON':'OFF'}</button> <button data-mlang="pt">PT</button> <button data-mlang="en">EN</button> <button data-mlang="ja">日本語</button></p>`);
}

let titleClicks=0;
document.addEventListener('click',e=>{
  const el=e.target.closest('button,a,h1');if(!el)return;const d=el.dataset;
  if(el.id==='title'&&++titleClicks===7){S.anomaly=true;save();render();shake();say('赤いペンをください')}
  if(d.lang){S.lang=d.lang;save();render()}
  if(d.mlang){S.lang=d.mlang;save();render();welcomeBox()}
  if(el.id==='music-btn'){Sound.toggle();chrome()}
  if(d.track){Sound.play(+d.track);chrome();if(d.track==='2')sticker('music')}
  if(d.sticker)sticker(d.sticker);
  if(d.day){
    if(d.day==='14'&&(phase()>0||S.ending)){say(L('× O dia em que ela sumiu.','× The day she vanished.','× 彼女が消えた日。'));sticker('cal')}
    else say(['3','8','11'].includes(d.day)?L('♡ Dia da sorte! Procure essa data no site.','♡ Lucky day! Look for this date around the site.','♡ ラッキーデー！この日付をさがして。'):L('Nada marcado.','Nothing marked.','予定なし。'));
  }
  if(d.photo){
    S.photos++;if(d.photo==='untitled'){S.anomaly=true}save();chrome();
    const msg=d.photo==='summer'?L('7 girassóis. Eu contei!','7 sunflowers. I counted!','ひまわり7本。数えたよ！'):d.photo==='untitled'?L('Eu não tirei esta foto.','I didn\'t take this photo.','この写真、わたしは撮ってない。'):L('Uma lembrança de 2003.','A memory from 2003.','2003年の思い出。');
    modal(`<div class="big-photo">${Art.canvas(d.photo,d.photo==='untitled'?Math.max(1,phase()):phase())}</div><p><b>${d.cap}</b></p><p>${msg}</p>`);Art.paint($('#overlay'));
  }
  if(d.answer){if(d.ok==='1'){S.quiz++;if(S.quiz===3)S.chapter=Math.max(S.chapter,4);save();say('○');render()}else wrong()}
  if(d.act==='secret'){S.anomaly=true;save();chrome();el.textContent='赤いペンをください';el.className='odd';say(L('Você encontrou palavras por baixo da tinta.','You found words beneath the ink.','インクの下の言葉を見つけた。'))}
  if(d.act==='surrender')finish('erase');
  if(d.act==='undo'){S.ending='';save();$('#overlay').hidden=true;history.replaceState(null,'','#origin');render()}
  if(d.act==='close'){$('#overlay').hidden=true;if(!S.warned){S.warned=true;save()}}
  if(d.act==='scares'){S.scares=!S.scares;save();el.textContent=el.textContent.replace(/ON|OFF/,S.scares?'ON':'OFF')}
  if(d.act==='reset'&&confirm(L('Apagar todo o progresso?','Erase all progress?','データをすべて消しますか？'))){try{localStorage.removeItem(KEY);sessionStorage.removeItem(KEY)}catch(x){}location.hash='';location.reload()}
});
document.addEventListener('submit',e=>{
  e.preventDefault();const f=e.target;
  if(f.dataset.lock)onLock(f.dataset.lock,f.querySelector('input').value.trim());
  if(f.dataset.form==='guest'){
    const n=$('#g-n').value.trim(),m=$('#g-m').value.trim();if(!n||!m)return;
    S.guest=[...S.guest,{n,m,d:new Date().toISOString().slice(0,10)}].slice(-10);save();render();say(L('Obrigada ♡','Thank you ♡','ありがとう♡'));
  }
  if(f.dataset.form==='names'){
    const ok=(id,list)=>list.includes($(id).value.trim().toLowerCase());
    if(ok('#n1',['natsumi','なつみ'])&&ok('#n2',['mizuki','mizuki arai','みずき','荒井みずき']))finish('remember');else wrong();
  }
});
document.addEventListener('input',e=>{if(e.target.id==='notes'){S.notes=e.target.value;save()}});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!$('#overlay').hidden&&$('#overlay').className!=='scare')$('#overlay').hidden=true});
window.addEventListener('hashchange',()=>{$('#overlay').hidden=true;render();window.scrollTo(0,0)});
let oldTitle=document.title;
document.addEventListener('visibilitychange',()=>{document.title=document.hidden&&phase()>=2?L('ainda está aí?','still there?','まだそこにいる？'):oldTitle});

/* Familiaridade: conta uma visita por sessão do navegador. */
let seen=false;try{seen=sessionStorage.getItem(KEY);sessionStorage.setItem(KEY,'1')}catch(e){}
if(!seen){const now=Date.now();S.gap=S.last?now-S.last:0;S.visits++;S.last=now;save()}
render();
if(!S.warned)welcomeBox();
