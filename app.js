'use strict';
const $=s=>document.querySelector(s),page=$('#page'),dlg=$('dialog'),modal=$('#modal'),num=n=>String(n).padStart(2,'0');
let stage=1,slide=0,sound=false,timer;
try{stage=Math.min(6,Math.max(1,Number(localStorage.btProgress)||1))}catch{}
function toast(t){$('#notice').textContent=t;clearTimeout(timer);timer=setTimeout(()=>$('#notice').textContent='',3000)}
function openBox(html){modal.innerHTML=html;if(!dlg.open)dlg.showModal();dlg.scrollTop=0}
function closeBox(){dlg.close();modal.innerHTML=''}
$('.close').onclick=closeBox;
dlg.oncancel=()=>modal.innerHTML='';
dlg.onclick=e=>{if(e.target===dlg&&e.clientX<dlg.getBoundingClientRect().left)closeBox()};
function menu(v){$('nav').classList.toggle('on',v);$('#menu').setAttribute('aria-expanded',v)}
$('#menu').onclick=()=>menu(!$('nav').classList.contains('on'));
$('#sound').onclick=async()=>{
 sound=!sound;let a=$('#ambient');a.volume=.26;
 if(sound)try{await a.play()}catch{sound=false;toast('Звук недоступен')}else a.pause();
 $('#sound').setAttribute('aria-pressed',sound);$('#sound').setAttribute('aria-label',sound?'Выключить звук':'Включить звук')
};
const go=(dest,t)=>`<a class="cta" href="#${dest}">${t}<span>↗</span></a>`;
const btn=(id,t)=>`<button class="cta" data-act="${id}">${t}<span>→</span></button>`;
const pic=(n,alt='')=>`<img src="img/${n}.webp" alt="${alt}">`;
const tag=t=>`<div class="tag">${t}</div>`;
function banner(){
 let [title,sub,text,link,id,photo,desc]=slides[slide];
 return `<section class="hero" style="--photo:url(img/${photo}.webp)"><div class="copy">${tag(sub)}<h1>${title}</h1><p>${text}</p>${go(id,link)}</div>
 <div class="rail"><button data-act="prev" aria-label="Предыдущий кадр">←</button><button data-act="next" aria-label="Следующий кадр">→</button><b>0${slide+1}</b><i style="--i:${slide}"></i>03 <em>${desc}</em><a href="#about" aria-label="К следующему разделу">↓</a></div></section>`
}
function home(){
 page.innerHTML=banner()+`<section class="wrap split" id="about"><div>${tag('01 / О компании')}<h2>Blackthorn PMC</h2>
 <p>Всё началось с ночной смены в доках. Один из грузчиков спросил, сколько стоит собрать собственную группу. Сегодня у Blackthorn есть полевой отряд, авиация и аналитики, которые остаются на связи с экипажем.</p><p>Мы работаем там, где есть угроза биотерроризма. В задачи компании входят поиск пропавших, эвакуация и сопровождение исследовательских групп.</p>
 <button class="plain" data-act="patch">Рассмотреть шеврон ＋</button></div>${pic(3,'Порт ночью')}</section>
 <section class="wrap split" id="board">${pic(0,'Адам Кромвель')}<div>${tag('02 / Руководство')}<h2>Адам Кромвель</h2><p>Полковник в отставке, ветеран 75-го полка рейнджеров. Представляет Blackthorn перед прессой и инвесторами.</p><blockquote>${news[2][2]}</blockquote><button class="plain" data-act="investor">Инвестор компании ＋</button></div></section>
 <section class="wrap" id="world">${tag('03 / География')}<h2>Зоны присутствия</h2><div class="cards">${[ ['Вашингтон','Представительство',0],['Швейцария','Финансирование',3],['Сибирь','Полевая группа',2] ].map(([n,d,i],k)=>`<button data-act="region${k}">${pic(i)}<small>${d}</small><strong>${n} ↗</strong></button>`).join('')}</div></section>
 <section class="wrap" id="press">${tag('04 / Пресс-центр')}<h2>Сводки компании</h2>${news.map(([n,d],i)=>`<button class="row" data-act="news${i}"><small>${d}</small>${n}<span>↗</span></button>`).join('')}</section>`
}
function unlock(n){
 if(n>stage){stage=n;try{localStorage.btProgress=n}catch{}toast(n===6?'Протокол «Призрак» · доступ открыт':'Получен допуск '+num(n))}
 location.hash='net/'+n
}
function network(n){
 page.innerHTML=`<section class="hub"><div class="top">${tag('Blackthorn / внутренняя сеть')}<small>Допуск · ${stage===6?'SPECTRUM':num(stage)}</small></div><div class="tabs">${levels.map((x,i)=>i<stage?`<a href="#net/${i+1}" class="${i+1===n?'active':''}">${num(i+1)} ${x}</a>`:`<span>${num(i+1)} ▪ ${x}</span>`).join('')}</div><div id="screen"></div><div class="low"><a href="#home">← На сайт компании</a><button data-act="clear">Начать заново</button></div></section>`;
 const s=$('#screen');
 if(n===1)s.innerHTML=`<div class="split">${pic('p15','Шеврон Blackthorn')}<div>${tag('Вход · гостевой терминал')}<h2>Пустая строка</h2><p>В полётном листе «Металла» нет имени командира. В графе «Подпись» стоит одно слово — SPECTRUM.</p><blockquote>«Я свела ведомости штаба и экипажа. Посмотри, кому докладывает Лесник. Только не закрывай старые дела, даже если на них стоит отметка о гибели».<br>— Зоя Дюбуа</blockquote>${btn('unlock2','Открыть личные дела')}<p class="hint">Это сюжетный архив. Прогресс сохраняется в этом браузере.</p></div></div>`;
 if(n===2)graph();
 if(n===3)ops();
 if(n===4)s.innerHTML=`<div class="split">${pic(3)}<div>${tag('Финансовый отдел / 03:15')}<h2>Цена имени</h2><p>В Швейцарии Кристина Руа получает сведения о смерти Уильяма. Взамен она финансирует Blackthorn. В приложении указан представитель компании — Бенджамин Пойндекстер.</p><blockquote>«Проверила имя. До работы в доках нашлась одна заметка. Кажется, тебе стоит взглянуть». — Кондор</blockquote>${btn('paper','Газетная вырезка')}</div></div>`;
 if(n===5)ghost();
 if(n===6)desktop()
}
const pos=[[49,42],[30,15],[68,13],[13,39],[31,61],[11,72],[24,88],[41,86],[68,60],[56,85],[73,88],[88,73],[86,32],[87,10],[50,16]];
function graph(){
 $('#screen').innerHTML=`<div class="top"><h2>Связи</h2><div class="controls"><button data-act="minus" aria-label="Уменьшить">−</button><button data-act="fit">Обзор</button><button data-act="plus" aria-label="Увеличить">＋</button></div></div>
 <p class="hint">Выбери досье. Найди командира «Металла», чтобы открыть полётный лист. Карту можно перетаскивать.</p>
 <div class="grid"><div id="viewport"><div id="boardnet"><svg viewBox="0 0 100 100" preserveAspectRatio="none">${crew.map((c,i)=>c[4].filter(k=>k>i).map(k=>`<line data-line="${i}-${k}" x1="${pos[i][0]}" y1="${pos[i][1]}" x2="${pos[k][0]}" y2="${pos[k][1]}"/>`).join('')).join('')}</svg>
 ${crew.map(([code],i)=>`<button class="node ${i>=12?'risk':''}" style="left:${pos[i][0]}%;top:${pos[i][1]}%" data-act="id${i}">${pic('p'+i)}${code}</button>`).join('')}</div></div><div id="file"></div></div>
 <div class="roster">${crew.map(([x],i)=>`<button data-act="id${i}">${x}</button>`).join('')}</div>`;
 profile(8);
 const board=$('#boardnet'),view=$('#viewport');
 let scale=1,x=0,y=0,drag;
 function sync(){let a=view.clientWidth*(scale-1)/2,b=view.clientHeight*(scale-1)/2;x=Math.min(a,Math.max(-a,x));y=Math.min(b,Math.max(-b,y));board.style.transform=`translate(${x}px,${y}px) scale(${scale})`}
 for(const [id,v] of [['minus',-.35],['plus',.35],['fit',0]])$(`[data-act="${id}"]`).onclick=()=>{scale=v?Math.max(1,Math.min(2.75,scale+v)):1;sync()};
 view.onpointerdown=e=>{if(e.target.closest('button'))return;drag=[e.clientX-x,e.clientY-y];view.setPointerCapture(e.pointerId)};
 view.onpointermove=e=>{if(!drag)return;x=e.clientX-drag[0];y=e.clientY-drag[1];sync()};view.onlostpointercapture=()=>drag=null
}
function profile(i){
 const [code,name,role,bio,links]=crew[i];
 document.querySelectorAll('.node').forEach((b,n)=>{b.classList.toggle('dim',n!==i&&!links.includes(n));b.setAttribute('aria-pressed',n===i)});
 document.querySelectorAll('line[data-line]').forEach(l=>l.classList.toggle('lit',l.dataset.line.split('-').includes(String(i))));
 $('#file').innerHTML=`${pic('p'+i,name)}<small>${code} / ${role}</small><h3>${name}</h3><p>${bio}</p><div class="roster">${links.map(k=>`<button data-act="id${k}">${crew[k][0]} ↗</button>`).join('')}</div>${i===0?btn('unlock3','Полётный лист'):''}`
}
const world=`<svg viewBox="0 0 100 60" aria-hidden="true"><path d="M2 14L7 9 18 9 24 6 36 9 31 13 35 16 29 21 27 24 23 23 25 28 20 25 14 18 11 13 4 16ZM25 28L30 27 38 32 35 39 31 44 29 52 26 45 27 38 23 33ZM35 5L48 4 41 14 37 13ZM45 19L48 15 51 14 53 9 58 11 64 7 75 8 80 6 96 11 91 17 86 16 84 22 78 26 80 31 73 25 69 29 65 23 61 26 58 22 54 19 51 20 50 17ZM46 21L54 21 59 27 63 27 58 32 57 38 52 43 49 35 49 31 42 30 42 25ZM80 37L85 34 89 35 92 40 91 44 86 43 84 41 79 42ZM96 44L98 46 94 49ZM76 32L81 34 86 32 83 30Z"/></svg>`;
function ops(){
 $('#screen').innerHTML=`<h2>Маршрут дела</h2><p class="hint">Схема событий · открой Сибирь, чтобы получить запись из лаборатории.</p><div class="grid"><div><div class="map">${world}${mapData.map(([n,d,t,x,y],i)=>`<button aria-label="${n}" data-act="map${i}" style="left:${x}%;top:${y}%">${i+1}</button>`).join('')}</div><div class="roster">${mapData.map(([n],i)=>`<button data-act="map${i}">${i+1} · ${n}</button>`).join('')}</div></div><div id="file"></div></div>`;region(0)
}
function region(i){
 const [n,d,t]=mapData[i];
 document.querySelectorAll('.map button').forEach((b,k)=>b.setAttribute('aria-pressed',k===i));
 $('#file').innerHTML=`${pic([2,0,3,'ink-letterBen',1][i])}${tag(d)}<h3>${n}</h3><p>${t}</p>${i===4?btn('radio','Запись «Чарли»'):''}`
}
function ghost(){
 $('#screen').innerHTML=`<div class="split"><div><div class="compare">${pic('p0','Пойндекстер')}${pic('p14','Кораблёв')}<i></i></div><input aria-label="Совместить снимки" type="range" min="0" max="100" value="100"><div class="low"><span>Спектр</span><span>Коршун</span></div></div><div>${tag('BSAA / Протокол «Призрак»')}<h2>Два дела</h2><p>Илья Кораблёв числится погибшим. Бенджамин Пойндекстер появляется после трёх лет плена. Между последней записью группы и первым контрактом осталась одна зацепка.</p><p>В Техасе Бен оставил письмо отцу одной из пленниц. Для кого оно было?</p><div class="roster">${['Маргарет','Лили','Кристины'].map((x,i)=>`<button data-act="answer${i}">${x}</button>`).join('')}</div><p id="result" role="status">Сдвинь ползунок под фотографией, чтобы сравнить лица.</p><button class="plain" data-act="clue">Посмотреть записку Зои</button></div></div>`;
 $('input').oninput=e=>$('.compare').style.setProperty('--split',e.target.value+'%')
}
function desktop(){
 $('#screen').innerHTML=`<div class="pc">${tag('SPECTRUM / Личный каталог')}<h2>Бенджамин Пойндекстер</h2><div class="folders">${['Входящие','Полётный журнал','Личный архив','Корзина','Без названия'].map((n,i)=>`<button data-act="folder${i}"><i></i>${n}</button>`).join('')}</div><div id="window"></div></div>`;folder(0)
}
function folder(i){
 $('#window').innerHTML=[
 '<h3>Кондор → Спектр</h3><p>Нашла два дела. Старое помечено как закрытое. Я оставила тебе копию в папке без названия. Решай сам, Илья.</p>',
 `<h3>За двадцать минут</h3><p>Зима. Каша на столе. Мама погладила меня по щеке. Я закрыл глаза, а когда открыл — уже сидел в классе.</p>${pic('ink-winter')}`,
 `<h3>Рисунки</h3><div class="thumbs">${['ink-pup','ink-cats','friends'].map((id,k)=>`<button data-act="photo${k}">${pic(id)}${['Найдёныш','Лили','Серёга'][k]}</button>`).join('')}</div>`,
 '<h3>Удалённый черновик · Папе</h3><blockquote>Пап, я сейчас под другим именем живу. Написал его на конверте и понял, что ты ведь не откроешь. Ты такого человека не знаешь.</blockquote><audio controls src="serg.mp3"></audio><small>Чуваш / Последний сеанс</small>',
 `<h3>Илья Андреевич Кораблёв</h3><p>Основатель Blackthorn. В документах BSAA — погиб. Личное дело сохранено.</p><a class="cta" href="https://k11gan31.github.io/korablev/index.html?rev=a391a5e1" target="_blank" rel="noopener">КОРШУН.html ↗</a>`][i]
}
function route(){
 closeBox();menu(false);let [id,k]=location.hash.slice(1).split('/');
 const net=id==='net';
 document.body.classList.toggle('internal',net);document.title=net?'Интранет · Blackthorn':'Blackthorn PMC';
 if(net)network(Math.max(1,Math.min(stage,parseInt(k,10)||1)));
 else if(!$('.hero'))home();
 if(['about','board','world','press'].includes(id))document.getElementById(id).scrollIntoView();else window.scrollTo(0,0)
}
document.addEventListener('click',e=>{
 const a=e.target.closest('a');if(a){menu(false);if(a.hash===location.hash&&!a.target)route();return}
 const key=e.target.closest('[data-act]')?.dataset.act;if(!key)return;
 if(sound){$('#click').volume=.12;$('#click').currentTime=0;$('#click').play().catch(()=>{})}
 const i=Number(key.at(-1));
 if(key.startsWith('unlock'))unlock(i);
 else if(key==='prev'||key==='next'){slide=(slide+(key==='prev'?2:1))%3;$('.hero').outerHTML=banner()}
 else if(key.startsWith('news')){let [n,d,t,p]=news[i];openBox(pic(p)+tag(d)+'<h3>'+n+'</h3><p>'+t+'</p>')}
 else if(key.startsWith('region'))openBox(['<h3>Вашингтон</h3><p>Переговоры с партнёрами и брифинги для прессы ведёт Адам Кромвель.</p>','<h3>Швейцария</h3><p>Кристина Руа представляет интересы инвесторов в Европе.</p>','<h3>Сибирь</h3><p>В район направлены «Металл» и экипаж UH-60. Точные координаты закрыты.</p>'][i]);
 else if(key==='patch')openBox(pic('p15')+'<h3>Терновник</h3><p>Ветвь чёрного терновника обвивает клинок. Стальной шеврон объединяет штаб, полевую группу и экипаж.</p>');
 else if(key==='investor')openBox(pic('p2')+'<h3>Кристина Руа</h3><p>Биолог, выпускница Оксфорда. Главный инвестор Blackthorn. Представляет интересы исследовательского сообщества.</p>');
 else if(key.startsWith('id')){profile(i);if(innerWidth<800)$('#file').scrollIntoView({block:'nearest'})}
 else if(key.startsWith('map')){region(i);if(innerWidth<800)$('#file').scrollIntoView({block:'nearest'})}
 else if(key==='radio')openBox(tag('Архив BSAA · Лаборатория')+'<h3>Последний эфир</h3><audio controls src="charlie.mp3"></audio><p>00:01 · Коршун вызывает «Альфу».<br>00:11 · Рук сообщает о Тиране.<br>00:31 · Удар. Сигнал пропадает.<br>00:35 · «Илья! Ты меня слышишь?»</p><p>Зоя отметила, что восстановление записи оплатили со счёта фонда Руа.</p>'+btn('unlock4','Открыть контракт'));
 else if(key==='paper')openBox('<div class="paper"><small>Местная хроника</small><h3>Рекорд штата</h3><p>Самую большую тыкву в штате вырастил Бенджамин Пойндекстер.</p><hr><blockquote>«Звучит как парень, который продаёт подержанные авто. Пойдёт».</blockquote></div><p>Эту строчку обвели карандашом. В архиве Крейвена нашёлся ещё один человек с таким же почерком.</p>'+btn('unlock5','Сравнить дела'));
 else if(key==='clue')openBox(pic('ink-letterBen')+'<p>Джозеф Вальре пропал в Раккун-Сити. Его дочь Лили искала его с 1998 года. Бен пообещал, что они увидятся.</p>');
 else if(key.startsWith('answer')){if(i!==1)$('#result').textContent='Фамилия адресата — Вальре. Проверь записку Зои.';else openBox(tag('Совпадение · 99,98 %')+'<h2>Призрак</h2><p>«Наша… точнее, ваша милая Лили». Только перед Джозефом Бен снял маску.</p><p>Илья Кораблёв. Коршун. Спектр.<br>Один человек.</p>'+btn('unlock6','Личный компьютер'))}
 else if(key.startsWith('folder'))folder(i);
 else if(key.startsWith('photo'))openBox(pic(['ink-pup','ink-cats','friends'][i]));
 else if(key==='clear')openBox('<h3>Начать заново?</h3><p>Все сюжетные допуски в этом браузере будут сброшены.</p>'+btn('reset','Сбросить прогресс'));
 else if(key==='reset'){stage=1;try{localStorage.removeItem('btProgress')}catch{}location.hash='net/1';route()}
});
window.onhashchange=route;route()
