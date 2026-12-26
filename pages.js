/* Todas as páginas. Cada uma devolve HTML; os cliques são tratados em script.js. */
const card=(h,body)=>`<div class="card"><h2>${h}</h2>${body}</div>`;
const P=t=>`<p>${t}</p>`;
const muted=t=>`<p class="muted">${t}</p>`;
const entry=(date,text,cls='')=>`<div class="diary-entry"><div class="date">${date}</div><p class="${cls}">${text}</p></div>`;
const tile=(page,icon,label)=>`<a class="link-tile" href="#${page}">${icon}<br>${label}</a>`;
const lockForm=(id,len,label)=>`<form data-lock="${id}"><label for="in-${id}">${label}</label><div class="lock"><input id="in-${id}" inputmode="numeric" maxlength="${len}" autocomplete="off" placeholder="${'•'.repeat(len)}"><button>OK</button></div></form>`;

function greeting(){
  const h=new Date().getHours();
  if(S.ending==='remember')return L('Obrigada por lembrar.','Thank you for remembering.','覚えていてくれて、ありがとう。');
  if(phase()>=2)return S.photos>2?L(`Você olhou minhas fotos ${S.photos} vezes. Procurando quem?`,`You looked at my photos ${S.photos} times. Looking for whom?`,`写真を${S.photos}回も見たね。だれを探してるの？`):L('Você voltou. Ele também viu.','You came back. It saw that too.','また来たね。あれも見てたよ。');
  if(S.visits<=1)return L('Obrigada por visitar minha homepage! Espero que goste daqui ♡','Thank you for visiting my homepage! I hope you like it ♡','ホームページに来てくれてありがとう！ゆっくりしていってね♡');
  if(h<5)return L('Ainda acordado? Não conte para a minha mãe ♡','Still awake? Don\'t tell my mom ♡','まだ起きてるの？お母さんにはないしょ♡');
  if(S.gap>864e5)return L('Faz um tempinho! Senti sua falta ♡','It\'s been a while! I missed you ♡','ひさしぶり！さみしかったよ♡');
  if(S.visits>3)return L(`Visita número ${S.visits}! Você já é de casa ♡`,`Visit number ${S.visits}! You're practically family ♡`,`${S.visits}回目だね！もう常連さん♡`);
  return L('Você voltou! Fiquei tão feliz ♡','You came back! I\'m so happy ♡','また来てくれた！うれしい♡');
}

const PAGES={
home(){
  if(phase()===3)return redHome();
  const restored=S.ending==='remember';
  return `<div class="hero-note"><div class="big">☆ こんにちは! ☆</div><b>${L('Oi! Eu sou a Mizuki!',"Hi! I'm Mizuki!",'こんにちは！みずきです！')}</b><p>${greeting()}</p><span>｡･:*:･ﾟ★,｡･:*:･ﾟ☆</span></div>`
  +card('♡ '+L('O que há de novo?',"What's new?",'お知らせ')+' ♡',
     (restored?P(L('Uma página foi restaurada: a da <b>Natsumi</b> ♡','A page was restored: <b>Natsumi\'s</b> ♡','<b>なつみ</b>のページがもどりました♡')):'')
    +(phase()===2?`<p class="odd">${L('??/??/2003 — Alguém atualizou o site. Não fui eu.','??/??/2003 — Someone updated the site. It was not me.','??/??/2003 — だれかがサイトを更新した。わたしじゃない。')}</p>`:'')
    +(S.visits>1?P(L('16/08/2003 — Oi de novo! Escrevi mais uma coisinha no diário.','08/16/2003 — Hi again! I wrote a little more in my diary.','2003/08/16 — また来てくれたね！日記を少し書き足したよ。')):'')
    +P(L('14/08/2003 — Fiz um desenho novo! Também fiz um <a href="#calendar">calendário</a>.','08/14/2003 — I made a new drawing! I also made a <a href="#calendar">calendar</a>.','2003/08/14 — 新しいお絵かきをしたよ！<a href="#calendar">カレンダー</a>も作ったよ。'))
    +muted(L('Não esqueça de assinar o livro de visitas!','Please sign my guestbook!','掲示板にも書いてね！')+' '+stamp('home')))
  +card('♡ '+L('Meu desenho novo!!','My new drawing!!','新しいお絵かき！！')+' ♡',P(L('15/08/2003 — aí gente. Tentei fazer um desenho e esse foi o melhor que eu fiz. Vou por na foto do site!!','08/15/2003 — sooo everyone. I tried to draw something and this is the best I could do. I am putting it as the site photo!!','2003/08/15 — みんなー。お絵かきしてみたけど、これが精一杯でした。サイトの写真にします！！'))+'<img class="drawing-post" src="mizuki.png" alt="Mizuki">')
  +card('☆ '+L('Explore!','Explore!','あそんでいってね')+' ☆',`<div class="link-grid">${tile('diary','📖',L('Diário','Diary','日記'))}${tile('guestbook','✉️',L('Visitas','Guestbook','掲示板'))}${tile('calendar','📅',L('Calendário','Calendar','カレンダー'))}${tile('music','🎵',L('Música','Music','おんがく'))}${tile('links','🔗',L('Links','Links','リンク'))}</div>`)
  +card('♡ '+L('Uma mensagem','A little message','ひとこと')+' ♡',P(restored?L('Agora eu não preciso mais da caneta vermelha.','I don\'t need the red pen anymore.','もう赤いペンはいらないよ。'):L('Se encontrar algum erro no site, me avise! Ah, e... alguém sabe onde posso comprar uma <a href="#diary">caneta vermelha</a>?','If you find any errors, tell me! Oh, and... does anyone know where I can buy a <a href="#diary">red pen</a>?','まちがいを見つけたら教えてね！あと…<a href="#diary">赤いペン</a>ってどこで買える？'))+muted('— Mizuki'));
},
profile(){return card('♡ PROFILE ♡',`<table class="log">
  <tr><td>${L('Nome','Name','なまえ')}</td><td>Mizuki Arai (荒井みずき)</td></tr>
  <tr><td>${L('Escola','School','学校')}</td><td>${L('2º ano do ginásio, turma 2-B','2nd year of junior high, class 2-B','中学2年B組')}</td></tr>
  <tr><td>${L('Gosto de','I like','すきなもの')}</td><td>${L('adesivos, a gata Momo, desenhar, a cor rosa','stickers, my cat Momo, drawing, pink','シール、ねこのモモ、お絵かき、ピンク')}</td></tr>
  <tr><td>${L('Não gosto','I dislike','にがて')}</td><td>${L('provas corrigidas em vermelho','tests marked in red','赤ペンで直されたテスト')}</td></tr>
  <tr><td>${L('Melhor amiga','Best friend','しんゆう')}</td><td>${phase()>=2&&!S.ending?'<span class="strike">██████</span>':'なつみ (Natsumi) ♡'}</td></tr></table>`+muted(stamp('profile')))},
diary(){
  const p=phase();
  return card('♡ MY DIARY ♡',
    entry('2003.08.03 / SUNDAY',L('Comprei <b>4</b> adesivos de estrela! Colei um em cada canto do caderno.','I bought <b>4</b> star stickers! I put one on each corner of my notebook.','星のシールを<b>4</b>まい買った！ノートの角に1まいずつ貼ったよ。'))
   +entry('2003.08.05 / TUESDAY',L('Li 6 páginas do dever de casa e desisti. A Natsumi riu.','I read 6 pages of homework and gave up. Natsumi laughed.','宿題を6ページ読んであきらめた。なつみに笑われた。'))
   +entry('2003.08.07 / THURSDAY',L('Aula de reforço. Alguém fica contando as carteiras da sala. Ele não fala muito. Escreve só "K." nas coisas dele.','Summer class. Someone keeps counting the desks. He doesn\'t talk much. He only writes "K." on his things.','補習。ずっと机を数えてる子がいる。あまりしゃべらない。持ち物には「K.」とだけ書いてある。'))
   +entry('2003.08.08 / FRIDAY',L('Fui ver os girassóis com a Natsumi. Contei <b>7</b> bem grandões, um pra cada dia da semana!','I went to see the sunflowers with Natsumi. I counted <b>7</b> big ones, one for each day of the week!','なつみとひまわりを見に行った。大きなのが<b>7</b>本、1週間の分！'))
   +entry('2003.08.12 / TUESDAY',L('Encontrei uma caneta vermelha na minha carteira. Não é minha. Meu nome estava escrito na tampa.','I found a red pen in my desk. It is not mine. My name was written on the cap.','机の中に赤いペンがあった。わたしのじゃない。ふたに、わたしの名前が書いてあった。'))
   +entry('2003.08.14 / THURSDAY',L('Hoje a Natsumi não veio à aula de reforço. A professora disse que não existe nenhuma aluna com esse nome. Todo mundo riu de mim.','Natsumi wasn\'t at summer class today. The teacher said there is no student by that name. Everyone laughed at me.','今日、なつみが補習に来なかった。先生は「そんな生徒はいない」って。みんなに笑われた。'))
   +(S.visits>1||p>0?entry('2003.08.16 / SATURDAY',L('Procurei nas fotos. Ela está lá. Não está? Você consegue ver, né? Por favor, olhe a foto de nós duas.','I searched the photos. She is there. Isn\'t she? You can see her, right? Please look at the picture of us.','写真をさがした。いる。いるよね？あなたには見えるよね？ふたりの写真を見て。')):'')
   +(p>0?entry('2003.08.?? / ???',L('A voz disse que eu inventei a Natsumi. Que o erro sou eu. Comecei a acreditar um pouquinho.','The voice said I made Natsumi up. That I am the mistake. I started to believe it a little.','声が言う。なつみはわたしの作り話だって。まちがいはわたしだって。少しだけ、信じそうになった。'),'odd'):'')
   +(S.ending==='remember'?entry('—  K.',L('Eu contei as carteiras todo dia para não esquecer que eram 32. Devia ter dito a ela que eu também lembrava. Se alguém ao seu lado parece sozinho, diga que você está vendo.','I counted the desks every day so I wouldn\'t forget there were 32. I should have told her I remembered too. If someone near you seems alone, tell them you see them.','32だったことを忘れないように、毎日机を数えた。ぼくも覚えてるって、言えばよかった。そばの人がひとりに見えたら、「見えてるよ」って伝えて。'))+(S.stickers.length>=CFG.stickers?entry('P.S.  K.',L('Você achou todos os meus adesivos. Eu os deixei para quem olhasse com cuidado. Obrigado por olhar.','You found all my stickers. I left them for someone who would look closely. Thank you for looking.','シール、ぜんぶ見つけたんだね。よく見てくれる人のために置いたんだ。見てくれて、ありがとう。')):''):'')
   +(S.ending?'':muted(L('Algumas linhas parecem ter sido apagadas...','Some lines seem to have been erased...','いくつかの行は消されたみたい…'))+`<p><button class="secret" data-act="secret">please give me a red pen</button></p>`));
},
guestbook(){
  const g=(n,m,d,c='')=>`<div class="guest"><b>${n}</b><p class="${c}">${m}</p><small>${d}</small></div>`;
  const p=phase();
  return card('✉ GUESTBOOK ✉',
    g('yuki_★','かわいいサイトですね！♡ '+L('(3 visitas minhas já!)','(my 3rd visit already!)','（もう3回目！）'),'2003.08.09')
   +g('momo88',L('Oi Mizuki!! Dei <b>2</b> latinhas de atum pra Momo-chan hoje ♡ atualiza logo!','Hi Mizuki!! I gave Momo-chan <b>2</b> cans of tuna today ♡ update soon!','みずきちゃん！今日モモちゃんにツナかんを<b>2</b>こあげたよ♡ 更新まってる！'),'2003.08.11')
   +g('zaki','site esquisito!!!'+(S.lang==='pt'?'':` <span class="muted">(${L('', 'weird website!!!','へんなサイト！！！')})</span>`),'2003.08.13')
   +g('K.',L('Você ainda está contando as carteiras? Eu estou.','Are you still counting the desks? I am.','まだ机を数えてる？ぼくは数えてる。')+' '+stamp('guest'),'2003.08.14','odd')
   +(p>=1?g('guest',L('Não existe uma sala atrás do prédio da escola.','There is no room behind the school building.','校舎の裏に部屋はありません。'),'????.??.??','odd'):'')
   +(p>=2?g('添削',L('× Comentário corrigido. ×','× Comment corrected. ×','× 添削済み ×'),'????.??.??','odd'):'')
   +S.guest.map(e=>g(esc(e.n),`<span class="${p>=2?'strike':''}">${esc(e.m)}</span>${p>=2?' <span class="odd">×</span>':''}`,esc(e.d))).join(''))
   +card('✎ '+L('Deixe uma mensagem!','Leave a message!','書きこむ'),`<form data-form="guest"><label for="g-n">${L('Nome ou apelido','Name or nickname','おなまえ')}</label><input id="g-n" maxlength="20" required><label for="g-m">${L('Mensagem','Message','メッセージ')}</label><textarea id="g-m" maxlength="200" required></textarea><button>${L('Enviar ♡','Send ♡','送信♡')}</button></form>`+muted(L('Fica salvo só neste navegador. Nada é enviado.','Saved only in this browser. Nothing is sent.','このブラウザだけに保存されます。送信はされません。')));
},
calendar(){
  const heart=[3,8,11];let cells=Array(5).fill('<td></td>'); // 1/8/2003 foi uma sexta
  for(let d=1;d<=31;d++){const x=d===14&&phase()>0;cells.push(`<td class="${heart.includes(d)?'heart':''}${x?' x':''}"><button data-day="${d}">${d}${heart.includes(d)?'<br>♡':x?'<br>×':''}</button></td>`)}
  while(cells.length%7)cells.push('<td></td>');
  const rows=[];for(let i=0;i<cells.length;i+=7)rows.push(`<tr>${cells.slice(i,i+7).join('')}</tr>`);
  return card('📅 2003 · 8月',`<table class="cal"><tr>${L('D S T Q Q S S','S M T W T F S','日 月 火 水 木 金 土').split(' ').map(d=>`<th>${d}</th>`).join('')}</tr>${rows.join('')}</table>`
   +P(L('♡ = dias da sorte! Nesses dias aconteceu um número especial no site. Junte os três, <b>na ordem das datas</b>, para abrir a página da minha escola ♡','♡ = lucky days! A special number happened on the site on each one. Put all three together, <b>in date order</b>, to open my school page ♡','♡＝ラッキーデー！その日の「数字」がサイトのどこかにあるよ。<b>日付の順</b>に3つならべると、学校のページがひらくよ♡'))+muted(L('Diário, guestbook... procure pela data.','Diary, guestbook... search by date.','日記、掲示板…日付でさがしてね。')));
},
music(){return card('🎵 '+L('Minhas músicas','My songs','おんがく'),`<div class="choices">${['♪ さくらんぼ (sakuranbo)','♪ ゆうやけ (yuuyake)','♪ ？？？'].map((n,i)=>`<button data-track="${i}">${n}</button>`).join('')}</div>`+muted(L('MIDIs que eu fiz no computador do meu pai.','MIDIs I made on my dad\'s computer.','お父さんのパソコンで作ったMIDIだよ。')))},
links(){return card('☆ MY FAVORITE LINKS ☆',`<div class="link-grid">${tile('school','🏫',L('Minha escola','My school','わたしの学校'))}${tile(S.chapter>=3||S.ending?'natsumi':'dead','🌻',"Natsumi's page")}${tile('downloads','💾','Downloads')}${tile('notebook','📓',L('Caderno','Notebook','ノート'))}</div>`+muted((S.chapter<3&&!S.ending?L('O link da Natsumi não abre.','Natsumi’s link does not open.','なつみのリンクはひらきません。'):'')+' <span class="secret">/secret/akai.html</span> '+stamp('links')))},
dead(){return card('404 — NOT FOUND',`<p class="odd">${L('Esta pessoa não existe.','This person does not exist.','この人は存在しません。')}</p>`+muted(L('Alguém riscou este endereço. Talvez exista outro caminho.','Someone crossed out this address. Maybe there is another way.','だれかがこのアドレスを消した。ほかの道があるかも。')))},
downloads(){return card('💾 DOWNLOADS',`<table class="log"><tr><td>wallpaper_sakura.bmp</td><td>${Art.canvas('garden',0)}</td></tr><tr><td>momo_icon.bmp</td><td>${Art.canvas('cat',0)}</td></tr><tr><td><span class="strike">natsumi.bmp</span></td><td class="odd">0 KB</td></tr><tr><td>readme.txt</td><td>${L('"Os adesivos ✿ não são meus. Alguém os colou no site. São 8."','"The ✿ stickers aren\'t mine. Someone stuck them on the site. There are 8."','「✿のシールはわたしのじゃない。だれかがサイトに貼った。ぜんぶで8まい。」')}</td></tr></table>`)},

school(){
  if(S.chapter<2&&!S.ending)return card('🏫 '+L('Página fechada','Closed page','閉鎖中'),P(L('O webmaster protegeu esta página.','The webmaster protected this page.','このページは保護されています。'))+lockForm('p1',3,L('Os três números da sorte','The three lucky numbers','ラッキーナンバー3つ')));
  const names=['Aoki','Ishida','Ueno','Endo','Ono','Kato','Kimura','Kudo','Kondo','Saito','Sato','Shimizu','Suzuki','Takagi','Tanaka','Nakano','Natsume','Nishida','Hara','Fujii','Fujita','Maeda','Matsui','Miura','Mori','Yamada','Yamato','Yoshida','Wada','Watanabe','Arai'];
  const roster=names.map((n,i)=>`<li>${i<16?i+1:i+2}. ${n}</li>`).join('');
  return `<div class="school">`+card('🏫 私立 こはる中学校 · Koharu Jr. High',P(L('Página oficial da turma 2-B.','Official page of class 2-B.','2年B組の公式ページ。'))+`<table class="log"><tr><td>7/24</td><td>${L('Festival de verão (夏祭り)! Venham de yukata.','Summer festival (夏祭り)! Wear your yukata.','夏祭り！ゆかたで来てね。')}</td></tr><tr><td>8/07</td><td>${L('Aula de reforço. Limpeza: 31 carteiras (uma quebrada, no depósito).','Summer class. Cleaning: 31 desks (one broken, in storage).','補習。そうじ：机31台（1台は修理で倉庫）。')}</td></tr><tr><td>8/12</td><td>${L('Limpeza: <b>32</b> carteiras. A quebrada voltou.','Cleaning: <b>32</b> desks. The broken one is back.','そうじ：机<b>32</b>台。修理した1台がもどった。')}</td></tr><tr><td>8/14</td><td class="odd">${L('Lista de presença corrigida com caneta vermelha.','Attendance list corrected in red pen.','出席簿は赤ペンで訂正されました。')}</td></tr></table>`)
  +card('📋 '+L('Lista de presença — 14/08','Attendance list — 08/14','出席簿 — 8/14'),`<ol class="roster">${roster}</ol>`+muted(stamp('school')))
  +card('✉ '+L('Bilhete colado no mural','Note pinned to the board','掲示板のメモ'),`<p class="odd">${L('"Conte as <b>carteiras</b> no dia em que a caneta apareceu. Conte os <b>nomes</b> no dia em que ela sumiu. Juntos, abrem a sala de trás." — K.','"Count the <b>desks</b> on the day the pen appeared. Count the <b>names</b> on the day she vanished. Together they open the back room." — K.','「ペンが現れた日の<b>机</b>を数えて。彼女が消えた日の<b>名前</b>を数えて。ならべると、裏の部屋がひらく。」 — K.')}</p>`
  +(S.chapter===2&&!S.ending?lockForm('p2',4,L('校舎の裏 (atrás da escola)','校舎の裏 (behind the school)','校舎の裏')):''))+`</div>`;
},
natsumi(){
  if(S.chapter<3&&!S.ending)return PAGES.dead();
  return card('🌻 なつみのへや · Natsumi\'s Room',P(L('Oii! Essa é a minha primeira homepage! A Mizu-chan me ensinou a fazer ♡','Hii! This is my first homepage! Mizu-chan taught me how ♡','はじめてのホームページだよ！みずちゃんが教えてくれた♡'))
   +P(L('Meu aniversário é <b>5 dias antes do festival de verão</b> da escola. Não esqueçam, hein!','My birthday is <b>5 days before the school summer festival</b>. Don\'t you forget!','たんじょうびは学校の<b>夏祭りの5日前</b>。わすれないでね！'))
   +Art.canvas('friends',0)+muted(L('Nós duas. Aqui ninguém apagou nada ainda.','The two of us. Nothing has been erased here yet.','ふたり。ここではまだ、なにも消されていない。')+' '+stamp('natsumi')));
},
red(){
  if(S.chapter<3&&!S.ending)return PAGES.home();
  return card('赤い部屋 · THE RED ROOM',`<div class="big-photo">${Art.canvas('entity',3,entity())}</div>`
   +P(L(`Chamam isso de <b>${entity()}</b>. Vive onde alguém tem medo de estar errado.`,`They call it <b>${entity()}</b>. It lives where someone is afraid of being wrong.`,`<b>${entity()}</b>と呼ばれている。まちがえるのがこわい人のそばにいる。`))
   +entry('I',L('Ele deixa uma caneta vermelha com o nome de alguém na tampa.','It leaves a red pen with someone\'s name on the cap.','だれかの名前を書いた赤ペンを置いていく。'))
   +entry('II',L('Depois risca as pessoas ao redor: dos registros, das fotos, das memórias.','Then it crosses out the people around them: from records, photos, memories.','そして周りの人を消していく。記録から、写真から、記憶から。'))
   +entry('III',L('Quando a pessoa fica sozinha, ele sussurra que o erro é ela. É mentira. É o único jeito que ele tem de vencer.','Once the person is alone, it whispers that they are the mistake. It is a lie. It is the only way it can win.','ひとりになると「まちがいは君だ」とささやく。うそだ。そうするしか勝てないから。'))
   +entry('IV',L('Ele não consegue riscar o que outra pessoa lembra em voz alta.','It cannot cross out what another person remembers out loud.','だれかが声に出して覚えているものは、消せない。'))
   +`<p><a href="#natsumi">🌻 ${L('O link da Natsumi voltou a funcionar.','Natsumi’s link works again.','なつみのリンクがまた使える。')}</a></p><p><a href="#correction">✎ ${L('Ir para a correção','Go to the correction','添削へすすむ')}</a></p>`);
},
correction(){
  if(S.chapter<3&&!S.ending)return PAGES.home();
  const Q=[
   [L('Quantas carteiras havia na sala em 12/08?','How many desks were in the room on 8/12?','8/12、教室の机は何台？'),['30','31','32'],2],
   [L('Qual número falta na lista de presença?','Which number is missing from the attendance list?','出席簿から抜けている番号は？'),['7','17','31'],1],
   [L('Por que as pessoas "esqueceram" a Natsumi?','Why did people "forget" Natsumi?','みんながなつみを「忘れた」理由は？'),[L('Porque não se importavam','Because they didn\'t care','どうでもよかったから'),L('Porque Mizuki a inventou','Because Mizuki made her up','みずきの作り話だから'),L('Porque foram riscadas por algo de fora','Because something from outside crossed it out','外から来たなにかが消したから')],2]];
  if(S.quiz<Q.length){const [q,o]=Q[S.quiz];return card(`✎ ${L('CORREÇÃO OBRIGATÓRIA','CORRECTION REQUIRED','要訂正')} ${S.quiz+1}/3`,P(q)+`<div class="choices">${o.map((x,i)=>`<button data-answer="${i}" data-ok="${i===Q[S.quiz][2]?1:0}">${x}</button>`).join('')}</div>`+muted(`<a href="#school">${L('Rever a escola','Check the school again','学校を見直す')}</a>`))}
  return card('✎ '+L('Última tranca','Last lock','さいごのかぎ'),P(L('Três páginas guardam três senhas. A última é a data que ele mais quis apagar: o dia em que <b>ela</b> nasceu (MMDD).','Three pages hold three passwords. The last one is the date it most wanted to erase: the day <b>she</b> was born (MMDD).','3つのページに3つのかぎ。さいごは、あれがいちばん消したかった日付——<b>彼女</b>が生まれた日（MMDD）。'))+(S.chapter<5&&!S.ending?lockForm('p3',4,'MMDD'):`<a href="#origin">→ ${L('A origem','The origin','はじまり')}</a>`));
},
origin(){
  if(S.chapter<5&&!S.ending)return PAGES.home();
  return card('THE ORIGIN · はじまり',
    P(L('Em agosto de 2003, Mizuki Arai tirou a própria vida. Antes disso, algo passou semanas convencendo-a de que ninguém se lembrava, de que ninguém a ouviria. Nada disso era verdade.','In August 2003, Mizuki Arai took her own life. Before that, something spent weeks convincing her that no one remembered, that no one would listen. None of it was true.','2003年8月、荒井みずきは自ら命を絶った。その前の何週間も、なにかが彼女に思いこませた。だれも覚えていない、だれも聞いてくれないと。ぜんぶ、うそだった。'))
   +P(L('K lembrava. Ele só não sabia como dizer. Desde então, mantém este site no ar para que o nome dela não seja riscado.','K remembered. He just didn\'t know how to say it. Ever since, he has kept this site online so her name won\'t be crossed out.','Kは覚えていた。ただ、言い方がわからなかった。それからずっと、彼女の名前が消されないように、このサイトを残している。'))
   +`<div class="help">${helpText()}</div>`)
  +(S.ending?'':card(L('Escreva em vermelho o que não pode ser apagado','Write in red what cannot be erased','消せないものを、赤で書いて'),`<form data-form="names"><label for="n1">${L('A amiga','The friend','ともだち')}</label><input id="n1" autocomplete="off"><label for="n2">${L('A dona desta página','The owner of this page','このページの持ち主')}</label><input id="n2" autocomplete="off"><button>✎ ${L('Lembrar','Remember','覚えている')}</button></form><p><button data-act="surrender">${L('…entregar a caneta para ele','…hand it the pen','…ペンをわたす')}</button></p>`));
},
notebook(){
  return card('📓 '+L('Meu caderno','My notebook','ノート'),`<label for="notes">${L('Anote os números aqui','Write your numbers here','数字をメモしてね')}</label><textarea id="notes">${esc(S.notes)}</textarea>`+P(`✿ ${S.stickers.length}/${CFG.stickers} · ${L('Capítulo','Chapter','章')} ${S.chapter}/5`))
   +card('💡 '+L('Precisa de ajuda?','Need a hint?','ヒント'),hints().map((h,i)=>`<details><summary>${L('Dica','Hint','ヒント')} ${i+1}</summary><p>${h}</p></details>`).join(''));
},
about(){return card('♡ '+L('Sobre este site','About this site','このサイトについて'),P(L('PLEASE GIVE ME A RED PEN... é uma história <b>de ficção</b>. Tem terror psicológico, sustos pontuais e fala sobre suicídio e perda, sem mostrar métodos.','PLEASE GIVE ME A RED PEN... is a work of <b>fiction</b>. It contains psychological horror, occasional scares, and deals with suicide and loss without showing methods.','PLEASE GIVE ME A RED PEN... は<b>フィクション</b>です。心理ホラー、ときどきおどろかす演出、自死と喪失の話があります（方法の描写はありません）。'))+`<div class="help">${helpText()}</div>`
  +`<p><button data-act="scares">${L('Sustos','Scares','おどかし')}: ${S.scares?'ON':'OFF'}</button> <button data-act="reset">${L('Apagar meu progresso','Erase my progress','データを消す')}</button></p>`)},
};

function helpText(){return L('Se você está passando por algo pesado, não precisa ficar sozinho. Brasil: <b>CVV 188</b> (24h) ou cvv.org.br. Outros países: findahelpline.com. Em perigo agora, ligue para a emergência (SAMU 192).','If you are going through something heavy, you don\'t have to be alone. US: call or text <b>988</b>. Elsewhere: findahelpline.com. If you are in danger now, call your local emergency number.','つらいときは、ひとりでかかえないで。<b>よりそいホットライン 0120-279-338</b>（24時間）。今あぶないときは119か110へ。')}

function redHome(){return card('赤いペンをください',`<p>${L('A homepage foi corrigida.','The homepage has been corrected.','ホームページは添削されました。')}</p>`+entry('× ×',L('Não sobrou nada de errado aqui.','There is nothing wrong left here.','まちがいは、もうありません。'))+`<p><a href="#red">→ ${L('A sala vermelha','The red room','赤い部屋')}</a></p><p><a href="#correction">→ ${L('Correção','Correction','添削')}</a></p>`)}

function hints(){
  if(S.ending)return [L('Acabou. Mas ainda pode haver adesivos.','It\'s over. But there may still be stickers.','おしまい。でもシールはまだあるかも。')];
  return [
   null,
   [L('Abra o calendário.','Open the calendar.','カレンダーを見て。'),L('Procure as datas 8/3, 8/8 e 8/11 no diário e no guestbook.','Look for 8/3, 8/8 and 8/11 in the diary and guestbook.','8/3・8/8・8/11を日記と掲示板でさがして。'),L('4, 7, 2. A escola está em Links.','4, 7, 2. The school is in Links.','4、7、2。学校はリンクにあるよ。')],
   [L('Leia o bilhete de K na escola.','Read K’s note on the school page.','学校のKのメモを読んで。'),L('A caneta apareceu em 8/12. Ela sumiu em 8/14. Olhe os números pulados.','The pen appeared 8/12. She vanished 8/14. Watch for skipped numbers.','ペンは8/12、消えたのは8/14。飛んでいる番号に注意。'),'32 + 31 = 3231'],
   [L('Entre na correção pela sala vermelha.','Enter the correction from the red room.','赤い部屋から添削へ。'),L('Visite a página da Natsumi e a escola.','Visit Natsumi’s page and the school.','なつみのページと学校を見て。'),L('Festival 24/07 menos 5 dias: 0719.','Festival 7/24 minus 5 days: 0719.','夏祭り7/24の5日前：0719。')],
   null,
   [L('Os nomes das duas amigas.','The names of the two friends.','ふたりの名前。'),'Natsumi / Mizuki (なつみ / みずき)']
  ][S.chapter===4?3:S.chapter]||[];
}
