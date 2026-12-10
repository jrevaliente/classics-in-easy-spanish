(function () {
  'use strict';
  const B = window.BOOK, root = document.body.dataset.root, route = document.body.dataset.route;
  const $ = s => document.querySelector(s);
  const h = s => String(s ?? '').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const url = p => root+p;
  const link = (p,t,cls='') => '<a class="'+cls+'" href="'+url(p)+'">'+h(t)+'</a>';
  const img = (name,alt,cls='') => '<img class="'+cls+'" src="'+url('assets/'+name)+'" alt="'+h(alt)+'" loading="lazy">';
  const page = (label,title,desc) => '<div class="crumb">'+link('index.html','Home')+' / '+h(label)+'</div><header class="page-title"><p class="eyebrow">Víctor Català · B1 · <span>Study companion</span></p><h1>'+h(title)+'</h1><p class="lead">'+h(desc)+'</p></header>';
  const routes = [
    ['start/','Before you begin','A reading routine to make the most of the bilingual book.','📖'],
    ['review/','After reading','Review vocabulary and check your understanding.','✅'],
    ['toolkit/','Catalan toolkit','Grammar and spelling in context.','🧰'],
    ['glossary/','Contextual glossary','Search Catalan and English, with IPA and flashcards.','📚'],
    ['timeline/','Historical timeline','Explore the milestones of Caterina Albert’s life.','⏳'],
    ['map/','Story map','Follow the places connected to the biography.','🗺️'],
    ['pronunciation/','Pronunciation lab','Practice Central Catalan sounds and reading aloud.','🎧']
  ];
  const pth = c=>'audio/'+c.id+'/index.html';
  const readStorage = () => {try{const s=JSON.parse(localStorage.getItem('gciec-book01-progress')||'{}');return s&&typeof s==='object'&&!Array.isArray(s)?s:{}}catch{return {}}};
  let progress = readStorage();
  function save(){try{localStorage.setItem('gciec-book01-progress',JSON.stringify(progress))}catch{}}
  function mark(id,field,val){progress[id]??={};progress[id][field]=val;save()}
  function card(c){let done=!!progress[c.id]?.studied;return '<article class="card chapter-card">'+img('c'+c.id+'.webp','Illustration of chapter '+Number(c.id))+'<div class="card-body"><span class="badge">Chapter '+c.id+'</span> '+(done?'<span class="tag">Studied</span>':'')+'<h3 lang="ca">'+h(c.title)+'</h3><p class="small">'+h(c.english)+'</p>'+link(pth(c),'Open chapter →','btn')+'</div></article>'}
  function wordList(c){return '<div class="word-list">'+c.words.map(w=>'<div class="word"><b lang="ca">'+h(w[0])+'</b> — '+h(w[1])+'</div>').join('')+'</div>'}
  function home(){
    const done=B.chapters.filter(c=>progress[c.id]?.studied).length;
    const last=B.chapters.find(c=>c.id===progress.lastChapter);
    return '<section class="hero"><div><p class="eyebrow welcome"><span lang="ca">Benvinguts</span> · Welcome</p><p class="hero-kicker">Great Catalans in Easy Catalan <span>01</span></p><span class="badge">B1 · Intermediate</span><h1>Víctor Català<br><em>in Easy Catalan</em></h1><div class="ornament" aria-hidden="true"><span></span>✦<span></span></div><p class="motto" lang="ca">Llegir. Escoltar. Aprendre.</p><p class="small translation">Read. Listen. Learn.</p><p class="lead">Discover the life and legacy of Caterina Albert through Catalan. Build your confidence — one chapter at a time.</p><div class="author-card"><a class="author-portrait-link" href="https://linktr.ee/JoseRevaliente" target="_blank" rel="noopener noreferrer"><img src="'+url('assets/author.webp')+'" alt="Engraved portrait of author Jose Revaliente" width="90" height="90" loading="lazy"></a><div><p class="author-role"><span lang="ca">L’autor</span> · The author</p><p class="author-name">Jose Revaliente</p><a class="author-link" href="https://linktr.ee/JoseRevaliente" target="_blank" rel="noopener noreferrer">Discover more books ↗</a></div></div><div class="actions">'+link(pth(last||B.chapters[0]),last?'🔖 Continue learning · Chapter '+last.id+' →':'Start chapter 01 →',last?'btn resume-chapter':'btn')+link('glossary/index.html','Explore vocabulary','btn alt')+'</div><p class="small">Free companion · No sign-up · English learner support. The book remains complete without this website.</p></div><div class="cover-stage">'+img('cover-pages.webp','Víctor Català in Easy Catalan, B1 book cover')+'<p class="cover-caption"><span lang="ca">L’Escala · Empordà</span><br>Catalan literature · 1869–1966</p></div></section><div class="coastal-strip">'+img('c02.webp','Approved chapter illustration depicting the world of Caterina Albert')+'<div class="strip-caption"><span lang="ca">La veu de Catalunya</span><small>A voice of Catalan literature</small></div></div><div class="stats"><div><b>12</b><span lang="ca">Capítols</span> · chapters</div><div><b>'+B.glossary.length+'</b><span lang="ca">Paraules</span> · glossary entries</div><div><b>'+B.timeline.length+'</b><span lang="ca">Història</span> · timeline events</div><div><b>7</b><span lang="ca">Recursos</span> · study rooms</div></div><section class="section" id="chapters"><div class="section-head"><div><p class="eyebrow" lang="ca">Escolta i aprèn · Listen & learn</p><h2>Your reading journey</h2></div><p class="small" id="reading-count" data-count="'+done+'">'+done+' of 12 marked studied</p></div><div class="progress"><span style="width:'+done/12*100+'%"></span></div><p class="small">Your study marks stay on this device. Audio is pending final editorial approval.</p><div class="grid">'+B.chapters.map(card).join('')+'</div></section><section class="section"><p class="eyebrow" lang="ca">Més enllà del llibre · Beyond the book</p><h2>Study rooms</h2><div class="grid">'+routes.map(r=>'<article class="card study-card'+(r[0]==='pronunciation/'?' featured-study':'')+'"><div class="card-body"><span class="study-icon" aria-hidden="true">'+h(r[3])+'</span><div class="study-copy"><h3>'+h(r[1])+'</h3><p>'+h(r[2])+'</p></div>'+link(r[0]+'index.html',r[0]==='pronunciation/'?'Practice pronunciation →':'Explore →',r[0]==='pronunciation/'?'btn':'')+'</div></article>').join('')+'</div></section>'
  }
  function chapter(c){
    const i=Number(c.id), prev=B.chapters[i-2],next=B.chapters[i], done=!!progress[c.id]?.studied;
    // A received Archive.org link can be tested only in this private build. Release requires verified recordings.
    const valid=typeof c.audio==='string'&&/^https:\/\/(?:archive\.org|[\w-]+\.us\.archive\.org)\//.test(c.audio);
    return page('Chapter '+i,c.title,c.english)+'<div class="reading">'+img('c'+c.id+'.webp','Chapter '+i+' illustration','banner')+
      '<section class="panel player"><p class="eyebrow" style="color:#b9d1f4">Listening room · Chapter '+c.id+'</p><h2>Listen in Catalan</h2>'+
      (valid?'<audio id="audio" controls preload="none" src="'+h(c.audio)+'" aria-label="Catalan chapter '+c.id+' recording">Your browser does not support audio.</audio><p id="audio-status" aria-live="polite"></p><p class="small">Private listening test · recording verification pending. <a href="'+h(c.audio)+'" target="_blank" rel="noopener noreferrer">Open MP3 at Archive.org ↗</a></p>':'<div class="pending">Recording pending final editorial approval. This independent page will play its Archive.org MP3 when the recording has been verified. No sample has been substituted for a chapter.</div><audio id="audio" controls preload="none" aria-label="Audio not yet available"></audio>')+
      '<div class="controls"><button id="back" '+(!valid?'disabled':'')+'>↶ 10 sec</button><label for="speed">Speed</label><select id="speed" '+(!valid?'disabled':'')+'><option value="0.75">0.75×</option><option value="0.9">0.90×</option><option selected value="1">1×</option><option value="1.1">1.10×</option><option value="1.25">1.25×</option></select><button id="repeat" aria-pressed="false" '+(!valid?'disabled':'')+'>Repeat chapter</button></div><p class="small">The audio speed is relative to the recording. Read along in your book; pause and repeat aloud.</p></section>'+
      '<section class="panel"><h2>Learning objectives</h2><ul>'+c.objectives.map(x=>'<li>'+h(x)+'</li>').join('')+'</ul></section><section class="panel"><h2>Story words</h2>'+wordList(c)+'<div class="actions">'+link('glossary/index.html','Open full glossary','btn alt')+'</div></section><section class="panel"><h2>'+h(c.pronTitle.replace('Pronunciation — ','Pronunciation: '))+'</h2>'+c.pron.map(x=>'<p>'+h(x)+'</p>').join('')+'<div class="actions">'+link('pronunciation/index.html','Visit the pronunciation lab','btn alt')+'</div></section><section class="panel"><h2>Study this chapter</h2><p>Read your book, listen when the recording is available, and try its activities before checking the answers.</p><button id="studied" class="btn" aria-pressed="'+done+'">'+(done?'✓ Marked studied — undo':'Mark chapter studied')+'</button></section><div class="links">'+(prev?link(pth(prev),'← Previous chapter','btn alt'):'')+link('index.html#chapters','All chapters','btn alt')+(next?link(pth(next),'Next chapter →','btn'):'')+'</div></div>';
  }
  function glossary(){return page('Glossary','Contextual glossary','Search in Catalan or English. Review meaning, IPA and contextual examples.')+'<div class="panel"><div class="filter"><label class="visually-hidden" for="search">Search words</label><input id="search" placeholder="Search, e.g. escriptora or writer" autocomplete="off"><button class="btn alt" id="csv">Download CSV for Anki</button></div><p class="small" id="count" aria-live="polite"></p><div id="entries"></div></div><section class="panel" id="flashcards"><h2>Flashcards</h2><div class="flash" aria-live="polite"><strong id="flash-word"></strong><p id="flash-answer" hidden></p></div><div class="actions"><button class="btn alt" id="flash-prev">← Previous</button><button class="btn" id="flip">Reveal answer</button><button class="btn alt" id="flash-next">Next →</button></div><p class="small" id="flash-count"></p></section>'}
  const dynamic=new Map();
  const labelKey=text=>window.VictorLabels?.[text];
  const translated=(text,params)=>labelKey(text)&&window.ReaderLanguage?window.ReaderLanguage.t(labelKey(text),params):text;
  function setDynamic(node,key,params,fallback) {
    dynamic.set(node,{key,params,fallback});
    refreshOne(node,dynamic.get(node));
  }
  function refreshOne(node,item) {
    const id=labelKey(item.key)||item.key;
    node.textContent=window.ReaderLanguage?.t(id,item.params)??item.fallback;
  }
  function uiText(node,key) {
    setDynamic(node,key,{},key);
  }
  function norm(s){return s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase()}
  function start(){return page('Before you begin','Start here','A simple routine for independent B1 study.')+'<div class="grid"><div class="panel"><h3>01 · Read</h3><p>Read the Catalan first. Use the English translation in the book when you need it.</p></div><div class="panel"><h3>02 · Listen</h3><p>Follow the recording. Replay short passages and repeat aloud at a comfortable speed.</p></div><div class="panel"><h3>03 · Remember</h3><p>Recall the story words, complete your book exercises and use the web flashcards.</p></div></div><div class="actions">'+link(pth(B.chapters[0]),'Begin chapter 01','btn')+'</div>'}
  function review(){return page('After reading','Recall and review','Test your memory with contextual vocabulary from the biography.')+'<section class="panel"><label for="review-ch">Choose chapter</label><select id="review-ch">'+B.chapters.map(c=>'<option value="'+c.id+'">'+c.id+' — '+h(c.title)+'</option>').join('')+'</select><div class="flash"><strong id="qword"></strong></div><div class="quiz-options" id="options"></div><p id="feedback" aria-live="polite"></p><button class="btn" id="next-q">Next word →</button></section><section class="panel"><h2>Read again challenge</h2><p>Return to the Catalan story and tell the main events without reading the English translation. Then check the book’s answers.</p>'+link('index.html#chapters','Choose a chapter','btn alt')+'</section>'}
  function toolkit(){return page('Catalan Toolkit','Grammar & spelling','A reference drawn from the current manuscript; return to the book to practice.')+B.toolkit.map(t=>'<details class="panel"><summary><strong>'+h(t.title)+'</strong></summary><p style="margin-top:12px">'+h(t.body)+'</p></details>').join('')}
  function timeline(){return page('Historical timeline','A life and legacy','Milestones from the biography, from childhood to the preservation of her work.')+'<div class="panel timeline">'+B.timeline.map(x=>{const i=x.indexOf(' — ');return '<div class="event"><b>'+h(x.slice(0,i))+'</b>'+h(x.slice(i+3))+'</div>'}).join('')+'</div>'}
  function map(){return page('Story map','Places of the story','A schematic illustrated map, not to scale. Explore the places as you read.')+'<section class="panel"><a href="'+url('assets/map.jpg')+'" target="_blank" rel="noopener">'+img('map.jpg','Schematic map of places associated with Caterina Albert’s life and work','map-img')+'</a><p class="small">Select the image to open a larger view.</p></section>'}
  function lab(){return page('Pronunciation lab','Make Catalan sound natural','Central Catalan is the learning model; other standard varieties are valid.')+'<div class="panel"><h2>Practice by chapter</h2><p>Listen when recordings are ready. Study the sound notes and repeat the model words in your book.</p></div>'+B.chapters.map(c=>'<details class="panel"><summary><strong>'+c.id+' · '+h(c.pronTitle.replace('Pronunciation — ',''))+'</strong></summary><div style="margin-top:14px">'+c.pron.map(x=>'<p>'+h(x)+'</p>').join('')+link(pth(c),'Go to chapter listening room','btn alt')+'</div></details>').join('')}
  const active=B.chapters.find(c=>c.id===route);
  if(active){progress.lastChapter=active.id;save()}
  const section=active?chapter(active):({home,start,review,toolkit,glossary,timeline,map,pronunciation:lab}[route]||home)();
  const navItem=(p,ca,en)=>'<a href="'+url(p)+'"><span lang="ca">'+h(ca)+'</span><small>'+h(en)+'</small></a>';
  $('#app').innerHTML='<a class="skip" href="#main">Skip to content</a><header class="site-head"><div class="senyera-line" aria-hidden="true"></div><div class="wrap"><a class="brand" href="'+url('index.html')+'"><span class="senyera-mark" aria-label="Senyera, Catalan flag"></span><span class="brand-text">GREAT CATALANS <small>IN EASY CATALAN</small></span></a><nav class="nav" aria-label="Main navigation">'+navItem('index.html#chapters','Capítols','Chapters')+navItem('glossary/index.html','Vocabulari','Vocabulary')+navItem('review/index.html','Pràctica','Practice')+navItem('pronunciation/index.html','Pronunciació','Pronunciation')+'<div class="reader-preferences"><button id="theme-toggle" class="theme-toggle" type="button" aria-pressed="false" aria-label="Switch color theme">🌙 Dark</button><select class="theme-toggle reader-language" id="reader-language" aria-label="Language" data-ui-label="language" hidden><option value="" data-ui="auto">Automatic</option><option value="en-US" lang="en-US">English (US)</option><option value="es" lang="es">Español</option><option value="ca" lang="ca">Català</option><option value="de" lang="de">Deutsch</option><option value="fr" lang="fr">Français</option><option value="it" lang="it">Italiano</option><option value="pt-BR" lang="pt-BR">Português (Brasil)</option><option value="pt-PT" lang="pt-PT">Português (Portugal)</option><option value="nl" lang="nl">Nederlands</option><option value="sv" lang="sv">Svenska</option><option value="ja" lang="ja">日本語</option><option value="nb" lang="nb">Norsk bokmål</option><option value="pl" lang="pl">Polski</option><option value="da" lang="da">Dansk</option><option value="fi" lang="fi">Suomi</option></select></div></nav></div></header><div class="draft">Private review build · Content and recordings pending final editorial QA · Not for distribution</div><main id="main" class="wrap">'+section+'</main><footer class="site-foot"><div class="wrap"><p class="footer-motto" lang="ca">Llegir · Escoltar · Aprendre</p>© <a class="author-link" href="https://linktr.ee/JoseRevaliente" target="_blank" rel="noopener noreferrer">Jose Revaliente · Author & more books ↗</a> · Great Catalans in Easy Catalan · B1 · Optional independent reading companion<br>'+link('index.html','Back to home')+' · No account required. Study marks are saved locally.</div></footer>';
  const themeController=window.GCIEC_THEME;
  function setTheme(t,persist=false){
    themeController.apply(t,persist);
    const b=$('#theme-toggle'), dark=t==='dark', fallback=dark?'Light mode':'Dark mode';
    const name=window.ReaderLanguage?.t(dark?'light':'dark')??fallback;
    b.textContent=(dark?'☀️ ':'🌙 ')+name;
    b.setAttribute('aria-pressed',String(dark));b.setAttribute('aria-label',name);
  }
  setTheme(themeController.get());$('#theme-toggle').onclick=()=>setTheme(themeController.get()==='dark'?'light':'dark',true);
  if(active){
    const a=$('#audio'), id=active.id;
    $('#back').onclick=()=>{a.currentTime=Math.max(0,a.currentTime-10)};
    $('#speed').onchange=e=>{a.playbackRate=Number(e.target.value)};
    $('#repeat').onclick=e=>{a.loop=!a.loop;e.currentTarget.setAttribute('aria-pressed',String(a.loop));uiText(e.currentTarget,a.loop?'Repeat on':'Repeat chapter')};
    a.addEventListener('loadedmetadata',()=>{const stamp=progress[id]?.position;if(Number.isFinite(stamp)&&stamp>0&&stamp<a.duration-3)a.currentTime=stamp});
    a.addEventListener('timeupdate',()=>{if(Math.floor(a.currentTime)%5===0)mark(id,'position',a.currentTime)});
    a.addEventListener('pause',()=>mark(id,'position',a.currentTime));
    a.addEventListener('ended',()=>mark(id,'position',0));
    a.addEventListener('error',()=>{if($('#audio-status'))uiText($('#audio-status'),'Audio unavailable. Please try again later.')});
    $('#studied').onclick=e=>{const val=!progress[id]?.studied;mark(id,'studied',val);uiText(e.currentTarget,val?'✓ Marked studied — undo':'Mark chapter studied');e.currentTarget.setAttribute('aria-pressed',String(val))};
  }
  if(route==='glossary'){
    function render(){let q=norm($('#search').value.trim()), items=B.glossary.filter(g=>norm(g.word+' '+g.definition).includes(q));setDynamic($('#count'),'entries',{n:items.length},items.length+' entries');$('#entries').innerHTML=items.map(g=>'<article class="glossary-card"><h3 lang="ca">'+h(g.word)+'</h3><p>'+h(g.definition)+'</p><p class="small">'+h(g.grammar)+'</p><p class="pron">'+h(g.pron)+'</p><p>'+h(g.example)+'</p></article>').join('')||'<p id="glossary-empty">'+h(translated('No results. Try another search.'))+'</p>';const empty=$('#glossary-empty');if(empty)empty.dataset.victorText='No results. Try another search.'}
    $('#search').oninput=render;render();
    $('#csv').onclick=()=>{const rows=[['Catalan','English and definition','Grammar','IPA and guide','Example'],...B.glossary.map(g=>[g.word,g.definition,g.grammar,g.pron,g.example])];const csv=rows.map(r=>r.map(s=>'"'+String(s??'').replace(/"/g,'""')+'"').join(',')).join('\r\n');const a=document.createElement('a');a.href=URL.createObjectURL(new Blob(['\ufeff'+csv],{type:'text/csv;charset=utf-8'}));a.download='GCIEC_BOOK01_GLOSSARY_DRAFT.csv';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000)};
    let k=0;function flash(){const g=B.glossary[k];$('#flash-word').textContent=g.word;$('#flash-answer').textContent=g.definition+' · '+g.pron;$('#flash-answer').hidden=true;uiText($('#flip'),'Reveal answer');$('#flash-count').textContent=(k+1)+' of '+B.glossary.length}
    $('#flash-prev').onclick=()=>{k=(k+B.glossary.length-1)%B.glossary.length;flash()};$('#flash-next').onclick=()=>{k=(k+1)%B.glossary.length;flash()};$('#flip').onclick=()=>{const el=$('#flash-answer');el.hidden=!el.hidden;uiText($('#flip'),el.hidden?'Reveal answer':'Hide answer')};flash();
  }
  if(route==='review'){
    let n=0,answered=false;function q(){const c=B.chapters.find(x=>x.id===$('#review-ch').value),w=c.words[n%c.words.length];$('#qword').textContent=w[0];$('#feedback').textContent='';dynamic.delete($('#feedback'));answered=false;const ds=c.words.filter(x=>x[1]!==w[1]).map(x=>x[1]).filter((x,i,a)=>a.indexOf(x)===i);const opts=[w[1],...ds.slice(n%4,n%4+3)].sort((a,b)=>a.localeCompare(b));$('#options').replaceChildren(...opts.map(s=>{const b=document.createElement('button');b.textContent=s;b.onclick=()=>{if(answered)return;answered=true;if(s===w[1])uiText($('#feedback'),'Correct!');else setDynamic($('#feedback'),'Answer: {answer}',{answer:w[1]},'Answer: '+w[1]);[...$('#options').children].forEach(x=>{x.disabled=true;if(x.textContent===w[1])x.style.borderColor='#205ba5'})};return b}))};$('#review-ch').onchange=()=>{n=0;q()};$('#next-q').onclick=()=>{n++;q()};q();
  }
  // Mark only known UI strings; never translate BOOK data (chapter text, examples, answers).
  function markInterface() {
    const labels=window.VictorLabels;
    const walker=document.createTreeWalker($('#app'),NodeFilter.SHOW_TEXT);
    const hits=[];
    for(let node=walker.nextNode();node;node=walker.nextNode()){
      const el=node.parentElement;
      if(dynamic.has(el)||el.closest('[lang="ca"],.glossary-card,#options,#flash-answer,#qword'))continue;
      const word=node.nodeValue.trim();
      if(labels[word])hits.push([node,labels[word],'','']);
      else if(word.startsWith('· ')&&labels[word.slice(2)])hits.push([node,labels[word.slice(2)],' · ','']);
      else if(word.endsWith(' ·')&&labels[word.slice(0,-2)])hits.push([node,labels[word.slice(0,-2)],'',' · ']);
    }
    for(const [node,id,before,after] of hits){
      // Use a marker span when a text node is next to proper nouns or uses punctuation.
      const span=document.createElement('span');span.dataset.ui=id;
      span.textContent=node.nodeValue.trim().replace(/^· | ·$/g,'');
      if(!before&&!after&&node.parentElement.tagName==='OPTION')node.parentElement.dataset.ui=id;
      else node.replaceWith(document.createTextNode(before),span,document.createTextNode(after));
    }
    for(const [attr,marker] of [['placeholder','uiPlaceholder'],['aria-label','uiLabel']]){
      for(const el of document.querySelectorAll('['+attr+']')){
        const id=labels[el.getAttribute(attr)];if(id)el.dataset[marker]=id;
      }
    }
    for(const el of document.querySelectorAll('.chapter-card .badge,.crumb')){
      const node=el.lastChild;
      const m=node?.nodeValue?.match(/^(\s*\/\s*)?Chapter (\d+)$/);
      if(m){const span=document.createElement('span');span.dataset.ui='chapterNum';span.dataset.n=m[2];span.textContent='Chapter '+m[2];node.replaceWith(document.createTextNode(m[1]||''),span);}
    }
    if(active){
      const room=$('.player .eyebrow');
      room.replaceChildren();
      const label=document.createElement('span'), number=document.createElement('span');
      label.dataset.ui=labels['Listening room'];label.textContent='Listening room';
      number.dataset.ui='chapterNum';number.dataset.n=active.id;number.textContent='Chapter '+active.id;
      room.append(label,' · ',number);
      const back=$('#back');back.dataset.ui='back';
      const chapterLinks=$('.reading .links');
      for(const el of chapterLinks.querySelectorAll('a')){
        const raw=el.textContent;
        if(raw==='← Previous chapter'||raw==='Next chapter →'){
          const w=raw.startsWith('←')?'Previous chapter':'Next chapter';
          const marker=document.createElement('span');marker.dataset.ui=labels[w];marker.textContent=w;
          el.replaceChildren(...(raw.startsWith('←')?['← ',marker]:[marker,' →']));
        }
      }
    }
  }
  function refreshVictor() {
    setTheme(themeController.get());
    for(const [node,item] of dynamic)refreshOne(node,item);
    const chapter=B.chapters.find(c=>c.id===progress.lastChapter);
    const resume=$('.resume-chapter');
    if(resume&&chapter)resume.textContent='🔖 '+translated('Continue learning · {chapter} →',{chapter:window.ReaderLanguage.t('chapterNum',{n:chapter.id})});
    const count=$('#reading-count');
    if(count)count.textContent=translated('{count} of 12 marked studied',{count:count.dataset.count});
    const empty=$('#glossary-empty');
    if(empty)empty.textContent=translated(empty.dataset.victorText);
  }
  const optionsCss=document.createElement('link');
  optionsCss.rel='stylesheet';optionsCss.href=url('assets/reader-preferences.css?v=1');document.head.append(optionsCss);
  const languages=document.createElement('script');
  languages.src=url('assets/language-data.js?v=1');
  languages.onload=()=>{
    if(!window.VictorLabels)return;
    markInterface();
    const runtime=document.createElement('script');
    runtime.src=url('../../shared/reader-language.js?v=1');
    runtime.onload=()=>{if(window.ReaderLanguage){refreshVictor();document.addEventListener('reader-language-change',refreshVictor);}};
    document.head.append(runtime);
  };
  document.head.append(languages);

}());
