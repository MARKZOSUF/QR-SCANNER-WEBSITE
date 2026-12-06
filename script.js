'use strict';
const $ = s => document.querySelector(s);
const projects = [
 {name:'ZOSUF JARVIS',status:'In Development',description:'Personal AI assistant powered by LLMs, RAG, and AI automation workflows.',tech:['Python','LLM','RAG','AI Automation'],url:'https://github.com/MARKZOSUF',type:'jarvis'},
 {name:'INSANGRAM',status:'In Development',description:'Feature-rich Android social networking mobile application.',tech:['Android Development','Java/Kotlin','Database Management'],url:'https://github.com/MARKZOSUF/INSANGRAM-APP',type:'social'},
 {name:'ZOSUF CODE',status:'In Development',description:'Interactive web-based coding and development workspace.',tech:['HTML5','CSS3','JavaScript','React.js'],url:'https://github.com/MARKZOSUF/ZOSUF-CODE',extra:'https://github.com/MARKZOSUF',type:'code'},
 {name:'QR SCANNER WEBSITE',status:'Available',description:'Fast, lightweight browser-based QR code scanning web application.',tech:['HTML5','CSS3','JavaScript'],url:'https://github.com/MARKZOSUF/QR-SCANNER-WEBSITE',type:'camera'},
 {name:'AI CAMERA',status:'Planned / In Development',description:'Intelligent camera application integrating real-time AI and deep learning visual features.',tech:['AI','Deep Learning','Android Development'],url:'https://github.com/MARKZOSUF',type:'vision'},
 {name:'PERSONAL PORTFOLIO',status:'Available',description:'Interactive developer portfolio showcasing AI/ML, web, and software engineering projects.',tech:['HTML5','CSS3','JavaScript'],url:'https://github.com/MARKZOSUF/my-portfolio',live:'https://markzosuf.me',type:'portfolio'}
];
const rooms = [
 {name:'AI & LLMs',color:'#2B59C3',description:'AI, Machine Learning, Deep Learning, LLM, RAG & AI Automation',tags:['Python','LLM / RAG','AI Automation'],projects:[0]},
 {name:'Web Systems',color:'#6B689B',description:'HTML5, CSS3, JavaScript, React.js & Browser Dev Tools',tags:['JavaScript','React.js','Web Platforms'],projects:[2,3]},
 {name:'Android & Vision',color:'#95C7A8',description:'Android Development, Mobile Social Apps & Computer Vision',tags:['Android','Computer Vision','Social Apps'],projects:[1,4]},
 {name:'Tools & Portfolio',color:'#E8A87C',description:'Interactive Web Portfolios, Cybersecurity & Automation',tags:['Creative Web','Cybersecurity','Automation'],projects:[5]}
];
const skills = [ ['Languages','⌘',['Python','C','JavaScript']],['AI & ML','✳',['AI','Machine Learning','Deep Learning','LLM','RAG','AI Automation']],['Web','〈/〉',['HTML5','CSS3','JavaScript','React.js']],['Data','▤',['SQL','Database Management','Data Analytics']],['Tools','⚒',['Git','GitHub','VS Code','Linux','Android Development']],['Interests','↗',['Cybersecurity','Software Engineering','Automation','Emerging Technologies']] ];
const tags = items => items.map(t=>`<span class="tag">${t}</span>`).join('');
function preview(type){
 const top = (label,right='INTERFACE CONCEPT')=>`<div class="screen-top"><span>${label}</span><span>${right}</span></div>`;
 if(type==='jarvis')return top('ZOSUF / JARVIS','IN DEVELOPMENT')+'<div class="orb"></div><div class="screen-title">ZOSUF JARVIS</div><div class="screen-sub">PERSONAL AI ASSISTANT · INTERFACE CONCEPT</div><div class="wave">▁ ▂ ▄ ▆ ▃ ▂ ▅ ▇ ▄ ▂ ▁</div>';
 if(type==='code')return top('ZOSUF CODE','IN DEVELOPMENT')+'<div class="editor">01 &nbsp; <b>from</b> ideas <b>import</b> build<br>02<br>03 &nbsp; <b>def</b> create_something():<br>04 &nbsp; &nbsp; vision = <em>"make it useful"</em><br>05 &nbsp; &nbsp; <b>return</b> build(vision)<br>06<br>07 &nbsp; create_something()<div class="terminal">› Ready to build.<br>› Workspace interface concept ▌</div></div>';
 if(type==='social')return top('INSANGRAM','IN DEVELOPMENT')+'<div class="phone"><div class="phone-top">insangram &nbsp; ◉</div><div style="font-size:6px;margin-top:7px">● &nbsp; ZOSUF / a day of building</div><div class="feed-art"></div><div style="font-size:9px">♡ &nbsp; ◇ &nbsp; ↗</div><div class="feed-line"></div><div class="feed-line"></div></div>';
 if(type==='camera'||type==='vision')return top(type==='vision'?'AI CAMERA':'QR SCANNER & AI CAMERA')+`<div class="viewfinder"><span class="${type==='vision'?'vision-eye':'qr'}">${type==='vision'?'◎':'▦'}</span><div class="scanline"></div></div><div class="screen-sub">${type==='vision'?'VISION INTERFACE CONCEPT':'QR DECODING · INTERFACE CONCEPT'}</div>`;
 return '<div class="mini-site"><div style="font-size:6px">MZ &nbsp; MARK ZOSUF &nbsp; / &nbsp; WORKSHOPS</div><strong>Hi, I’m Monu.<br><span>Creative Builder.</span></strong><div style="font-size:5px">STUDENT • DEVELOPER • BUILDER</div><div class="tiny-doors"><i></i><i></i><i></i><i></i></div></div>';
}
const visualClass = type => ({social:'social-preview',code:'code-preview',camera:'camera-preview',vision:'camera-preview',portfolio:'portfolio-preview'}[type]||'');
const link = (url,text) => `<a href="${url}" target="_blank" rel="noopener noreferrer">${text} ↗</a>`;
function card(p){return `<article class="project"><div class="thumbnail ${visualClass(p.type)}" aria-hidden="true">${preview(p.type)}</div><div class="project-body"><span class="status ${p.status==='Available'?'available':p.status.startsWith('Planned')?'planned':''}">${p.status}</span><h3>${p.name}</h3><p>${p.description}</p><div class="tags">${tags(p.tech)}</div><div class="project-links">${link(p.url,p.url.endsWith('/MARKZOSUF')?'GitHub profile':'Repository')}${p.live?link(p.live,'Live site'):''}${p.extra?link(p.extra,'Profile'):''}</div></div></article>`;}
$('#projects').innerHTML=projects.map(card).join('');
$('#skill-grid').innerHTML=skills.map(([name,icon,list],i)=>`<article class="skill"><div class="skill-top"><span>${icon}</span><span>0${i+1}</span></div><h3>${name}</h3><div class="tags">${tags(list)}</div></article>`).join('');
$('#doors').innerHTML=rooms.map((room,i)=>`<div class="door-slot"><button class="door" style="--door:${room.color}" aria-label="Open ${room.name} workshop" aria-haspopup="dialog" data-room="${i}"><span class="door-num">WORKSHOP / 0${i+1}</span><span class="plaque">${room.name}</span><span class="handle" aria-hidden="true"></span><span class="door-bottom" aria-hidden="true"></span></button></div>`).join('');
function caption(i){$('#door-desc').textContent=rooms[i].description;$('#door-tags').innerHTML=tags(rooms[i].tags);}caption(0);
const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
let opening=false,lastDoor=null;
for(const door of document.querySelectorAll('.door')){
 const i=Number(door.dataset.room);
 door.addEventListener('mouseenter',()=>caption(i));door.addEventListener('focus',()=>caption(i));
 door.addEventListener('click',()=>{
 if(opening||$('#workshop').open)return;opening=true;lastDoor=door;door.classList.add('open');sound();
 setTimeout(()=>{const room=rooms[i];$('#room-title').textContent=room.name+'.';$('#room-number').textContent=`WORKSHOP / 0${i+1}`;$('#room-description').textContent=room.description;$('#room-projects').innerHTML=room.projects.map(n=>card(projects[n])).join('');$('#workshop').showModal();$('#workshop').scrollTop=0;document.body.style.overflow='hidden';$('#back').focus();opening=false;},reduced.matches?0:500);
 });
}
$('#back').addEventListener('click',()=>$('#workshop').close());
$('#workshop').addEventListener('close',()=>{document.body.style.overflow='';if(lastDoor){lastDoor.classList.remove('open');lastDoor.focus();}});
let index=0,paused=reduced.matches;
const slides=[{title:'AI & ML<br>Developer.',type:'jarvis'},{title:'Software<br>Developer.',type:'code'},{title:'Tech<br>Enthusiast.',type:'social'},{title:'Creative<br>Builder.',type:'camera'}];
function showSlide(n,animate=true){index=(n+slides.length)%slides.length;const s=slides[index];$('#flap').innerHTML=s.title;$('#flap').classList.remove('flipping');if(animate&&!reduced.matches){void $('#flap').offsetWidth;$('#flap').classList.add('flipping');}$('#screen').className='screen '+visualClass(s.type);$('#screen').innerHTML=preview(s.type);}
showSlide(0,false);
function pauseUI(){$('#pause').textContent=paused?'▶':'Ⅱ';$('#pause').setAttribute('aria-label',paused?'Resume automatic previews':'Pause automatic previews');$('#pause').setAttribute('aria-pressed',String(paused));}pauseUI();
let lastAdvance=Date.now();
function manual(n){showSlide(n);lastAdvance=Date.now();sound();}
$('#next').addEventListener('click',()=>manual(index+1));$('#prev').addEventListener('click',()=>manual(index-1));$('#flip').addEventListener('click',()=>manual(index+1));$('#pause').addEventListener('click',()=>{paused=!paused;lastAdvance=Date.now();pauseUI();});
setInterval(()=>{if(!paused&&!document.hidden&&!$('#workshop').open&&Date.now()-lastAdvance>4700){showSlide(index+1);lastAdvance=Date.now();}},500);
let audio;
function sound(){try{const Audio=window.AudioContext||window.webkitAudioContext;if(!Audio)return;audio ||= new Audio();if(audio.state==='suspended')audio.resume().catch(()=>{});const osc=audio.createOscillator(),gain=audio.createGain();osc.type='triangle';osc.frequency.setValueAtTime(600,audio.currentTime);osc.frequency.exponentialRampToValueAtTime(100,audio.currentTime+.04);gain.gain.setValueAtTime(.04,audio.currentTime);gain.gain.exponentialRampToValueAtTime(.001,audio.currentTime+.05);osc.connect(gain);gain.connect(audio.destination);osc.start();osc.stop(audio.currentTime+.06);}catch{}}
function theme(dark){document.body.classList.toggle('dark',dark);$('#cord').setAttribute('aria-pressed',String(dark));$('#cord').setAttribute('aria-label',`Pull to switch to ${dark?'light':'dark'} theme`);document.querySelector('meta[name="theme-color"]').content=dark?'#121211':'#F6F4EF';}
try{theme(localStorage.getItem('mz-theme')==='dark');}catch{}
function toggleTheme(){theme(!document.body.classList.contains('dark'));try{localStorage.setItem('mz-theme',document.body.classList.contains('dark')?'dark':'light');}catch{}$('#cord').classList.remove('bounce');void $('#cord').offsetWidth;$('#cord').classList.add('bounce');sound();}
let dragStart=null,suppressClick=false;
$('#cord').addEventListener('pointerdown',e=>{dragStart=e.clientY;suppressClick=false;$('#cord').setPointerCapture(e.pointerId);});
$('#cord').addEventListener('pointermove',e=>{if(dragStart!==null)$('#cord').style.transform=`translateY(${Math.max(0,Math.min(35,e.clientY-dragStart))}px)`;});
$('#cord').addEventListener('pointerup',e=>{const distance=dragStart===null?0:e.clientY-dragStart;dragStart=null;$('#cord').style.transform='';if(distance>12){suppressClick=true;toggleTheme();}});
$('#cord').addEventListener('pointercancel',()=>{dragStart=null;$('#cord').style.transform='';suppressClick=false;});
$('#cord').addEventListener('click',()=>{if(suppressClick){suppressClick=false;return;}toggleTheme();});
let toastTimer;
function toast(message){$('#toast').textContent=message;$('#toast').classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>$('#toast').classList.remove('show'),3000);}
$('#copy').addEventListener('click',async()=>{try{if(!navigator.clipboard)throw new Error('No clipboard');await navigator.clipboard.writeText('markzosuf@gmail.com');toast('Email copied!');}catch{const field=document.createElement('textarea');field.value='markzosuf@gmail.com';field.style.cssText='position:fixed;left:-9999px';document.body.append(field);field.select();let copied=false;try{copied=document.execCommand('copy');}catch{}field.remove();$('#copy').focus();toast(copied?'Email copied!':'Copy email: markzosuf@gmail.com');}});
const milestones=[...document.querySelectorAll('[data-year]')];let scheduled=false;
function updateYear(){const target=innerHeight*.4;let active=milestones[0];for(const entry of milestones){if(entry.getBoundingClientRect().top<target)active=entry;}$('#year').textContent=active.dataset.year;scheduled=false;}
addEventListener('scroll',()=>{if(!scheduled){scheduled=true;requestAnimationFrame(updateYear);}},{passive:true});updateYear();
