/* Hallam FC demo site, shared script (Trabelo, Dec 2026).
   Builds the header, menus and footer, holds the club's data, and runs each
   page's interactive parts. Demo changes are kept in this browser only. */
(function(){
'use strict';
var D=document,html=D.documentElement;html.classList.add('anim');
var GFM='https://www.gofundme.com/f/help-hallam-fc';
var KEY='hallam-fc-site-v2';
var DEF={fund:{raised:7330,target:30000,donors:270,asof:'16 Dec 2026'},taken:{g2:1,g5:1,s1:1,b2:1},mine:{},heritage:{'1867':'Example: a family business'},interest:212,banner:''};
var S=(function(){try{var s=JSON.parse(localStorage.getItem(KEY));if(s&&s.fund)return s;}catch(e){}return JSON.parse(JSON.stringify(DEF));})();
function save(){try{localStorage.setItem(KEY,JSON.stringify(S));}catch(e){}}
function $(s,r){return (r||D).querySelector(s);}
function $$(s,r){return Array.prototype.slice.call((r||D).querySelectorAll(s));}
function esc(t){return String(t==null?'':t).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];});}
function gbp(n){return '£'+Number(n).toLocaleString('en-GB',{maximumFractionDigits:0});}
var RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
var ARR='<svg class="arr" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
var GO='<span class="go"><svg viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6"/></svg></span>';
var PAGE=D.body.getAttribute('data-page')||'';

/* ================= crest ================= */
var CREST='<svg viewBox="0 0 64 76" aria-hidden="true"><path d="M32 2 60 10v28c0 18-13 30-28 36C17 68 4 56 4 38V10Z" fill="#06122E"/><path d="M32 7.5 55 14v24c0 15-10.5 25-23 30.5C19.5 63 9 53 9 38V14Z" fill="#fff"/><path d="M32 11 51.5 16.5V38c0 13-9 21.6-19.5 26.6C21.5 59.6 12.5 51 12.5 38V16.5Z" fill="#1E4FD8"/><path d="M12.5 27h39v5h-39zM12.5 37h39v5h-39z" fill="#fff" opacity=".18"/><path d="M23 21h5.5v10h7V21H41v26h-5.5V36.5h-7V47H23Z" fill="#fff"/><text x="32" y="58.5" text-anchor="middle" font-family="JetBrains Mono,monospace" font-weight="700" font-size="6.4" fill="#fff" letter-spacing=".6">1860</text></svg>';

/* ================= line art (blueprint style) ================= */
var ART={};
ART.stadium=function(opts){opts=opts||{};var o=opts.op||.6,s='<svg viewBox="0 0 1600 600" preserveAspectRatio="xMidYMax slice" aria-hidden="true" fill="none" stroke="#fff" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round">';
  s+='<defs><radialGradient id="glA" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#DCE8FF" stop-opacity=".9"/><stop offset="1" stop-color="#DCE8FF" stop-opacity="0"/></radialGradient><linearGradient id="pitchG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3B7BFF" stop-opacity=".18"/><stop offset="1" stop-color="#3B7BFF" stop-opacity=".02"/></linearGradient></defs>';
  s+='<g opacity="'+(o*.5)+'"><path d="M0 330 C140 300 260 318 380 296 S640 262 780 286 S1080 300 1220 278 S1480 268 1600 290"/><path d="M0 352 C200 334 360 346 520 330 S860 318 1000 334 S1360 330 1600 322"/>';
  [90,150,1460,1530].forEach(function(x,i){s+='<path d="M'+x+' 352 C'+(x-26)+' 330 '+(x-20)+' 290 '+x+' 280 C'+(x+20)+' 290 '+(x+26)+' 330 '+x+' 352Z"/>';});s+='</g>';
  s+='<path d="M-60 600 L330 470 H1270 L1660 600Z" fill="url(#pitchG)" stroke-opacity="'+o+'"/>';
  s+='<g opacity="'+o+'"><path d="M800 470 V600"/><ellipse cx="800" cy="540" rx="150" ry="30"/><path d="M330 470 L170 523 H470 L560 470"/><path d="M1270 470 L1430 523 H1130 L1040 470"/></g>';
  s+='<g opacity="'+o+'"><path d="M430 470 V350 L470 318 H1130 L1170 350 V470"/><path d="M430 350 H1170"/>';
  for(var x=470;x<=1130;x+=82.5)s+='<path d="M'+x+' 350 V470"/>';
  for(var y=388;y<=462;y+=12)s+='<path d="M444 '+y+' H1156" stroke-opacity=".45"/>';
  s+='<rect x="700" y="326" width="200" height="18" rx="2"/><text x="800" y="339" text-anchor="middle" font-family="JetBrains Mono,monospace" font-size="10" fill="#fff" stroke="none" letter-spacing="3">MAIN STAND</text></g>';
  s+='<g opacity="'+o+'"><path d="M110 470 V398 L150 380 H360 V470"/><path d="M110 398 H360"/>';for(var i=0;i<5;i++)s+='<path d="M'+(130+i*55)+' 398 V470"/>';s+='<text x="235" y="392" text-anchor="middle" font-family="JetBrains Mono,monospace" font-size="9" fill="#fff" stroke="none" letter-spacing="3">SHED END</text></g>';
  s+='<g opacity="'+o+'"><path d="M1240 470 V392 L1340 352 L1440 392 V470Z"/><path d="M1240 392 H1440"/>';for(var j=0;j<4;j++)s+='<rect x="'+(1258+j*44)+'" y="408" width="26" height="22"/>';s+='<rect x="1326" y="440" width="28" height="30"/><text x="1340" y="384" text-anchor="middle" font-family="Cormorant,Georgia,serif" font-size="18" fill="#fff" stroke="none">1860</text></g>';
  [270,1520].forEach(function(px,k){var h='M'+px+' 470 L'+(px-10)+' 470 L'+(px-2)+' 150 L'+(px+2)+' 150 L'+(px+10)+' 470';s+='<g opacity="'+o+'"><path d="'+h+'"/>';for(var yy=170;yy<460;yy+=28)s+='<path d="M'+(px-2-(yy-150)/40)+' '+yy+' L'+(px+2+(yy+14-150)/40)+' '+(yy+14)+'" stroke-opacity=".6"/>';
    s+='<rect x="'+(px-34)+'" y="118" width="68" height="32" rx="3"/>';for(var a=0;a<4;a++)s+='<circle cx="'+(px-24+a*16)+'" cy="134" r="5"/>';s+='</g><ellipse class="pulse" cx="'+px+'" cy="134" rx="120" ry="70" fill="url(#glA)" stroke="none" opacity=".5"/>';});
  return s+'</svg>';};
ART.moment=function(k){var st='fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"',m='';
  var bg='<rect width="400" height="300" fill="url(#mg'+k+')"/><defs><radialGradient id="mg'+k+'" cx="35%" cy="25%" r="90%"><stop offset="0" stop-color="#2A5FE0"/><stop offset=".6" stop-color="#12307F"/><stop offset="1" stop-color="#081A47"/></radialGradient></defs>';
  var rings='<g fill="none" stroke="#fff" stroke-opacity=".08">'+[60,110,160,210].map(function(r){return '<circle cx="300" cy="80" r="'+r+'"/>';}).join('')+'</g>';
  if(k==='cricket')m='<g '+st+'><path d="M150 210 L235 75 L255 88 L170 222Z"/><path d="M170 222 L150 254 M150 210 L132 240"/><circle cx="285" cy="120" r="14"/><path d="M276 112 C284 120 286 126 282 134"/><path d="M80 120 V240 M100 120 V240 M120 120 V240 M76 120 H124"/></g>';
  if(k==='ball')m='<g '+st+'><circle cx="200" cy="140" r="78"/><path d="M200 62 V218 M132 104 C176 124 224 124 268 104 M132 176 C176 156 224 156 268 176"/><path d="M190 118 H210 M190 128 H210 M190 138 H210 M190 148 H210"/></g><text x="200" y="262" text-anchor="middle" font-family="JetBrains Mono,monospace" font-size="12" fill="#fff" opacity=".7" letter-spacing="4">26 · 12 · 1860</text>';
  if(k==='cup')m='<g '+st+'><path d="M150 60 H250 V100 C250 150 226 176 200 180 C174 176 150 150 150 100Z"/><path d="M150 76 H118 C118 116 134 134 158 138 M250 76 H282 C282 116 266 134 242 138"/><path d="M188 180 V214 H212 V180 M164 214 H236 V236 H164Z"/><path d="M176 96 C178 130 190 150 200 156"/></g>';
  if(k==='crowd'){m='<g fill="#fff">';for(var r=0;r<6;r++)for(var c=0;c<18;c++)m+='<circle cx="'+(18+c*22+(r%2)*11)+'" cy="'+(98+r*28)+'" r="'+(7+r*.6)+'" opacity="'+(.18+r*.12)+'"/>';m+='</g><path d="M0 268 H400" stroke="#fff" stroke-width="2"/>';}
  if(k==='trophy')m='<g '+st+'><path d="M160 70 H240 L232 140 C228 166 214 178 200 178 C186 178 172 166 168 140Z"/><path d="M192 178 V204 H208 V178 M166 204 H234 V224 H166Z"/><path d="M80 250 H320"/><path d="M200 40 V56 M178 46 L186 60 M222 46 L214 60"/></g>';
  if(k==='suite')m='<g '+st+'><path d="M90 240 V140 L200 84 L310 140 V240Z"/><path d="M90 140 H310"/><rect x="112" y="160" width="40" height="34"/><rect x="180" y="160" width="40" height="34"/><rect x="248" y="160" width="40" height="34"/><rect x="186" y="204" width="28" height="36"/></g><text x="200" y="128" text-anchor="middle" font-family="Cormorant,Georgia,serif" font-size="24" font-weight="600" fill="#fff">1860</text>';
  if(k==='crowd2'){m='<g fill="#fff">';for(var r2=0;r2<5;r2++)for(var c2=0;c2<18;c2++)m+='<circle cx="'+(18+c2*22+(r2%2)*11)+'" cy="'+(130+r2*26)+'" r="7" opacity="'+(.2+r2*.14)+'"/>';m+='</g><g '+st+'><path d="M120 60 L132 88 L162 90 L138 108 L146 138 L120 122 L94 138 L102 108 L78 90 L108 88Z"/><path d="M280 60 L292 88 L322 90 L298 108 L306 138 L280 122 L254 138 L262 108 L238 90 L268 88Z"/></g>';}
  if(k==='up')m='<g '+st+' stroke-width="3"><path d="M60 230 L150 160 L200 196 L330 80"/><path d="M290 78 H332 V120"/></g><g stroke="#fff" stroke-opacity=".25"><path d="M60 250 H340"/></g>';
  if(k==='cert')m='<g '+st+'><rect x="96" y="50" width="208" height="170" rx="4"/><rect x="108" y="62" width="184" height="146" rx="2" stroke-opacity=".5"/><path d="M130 100 H270 M130 124 H270 M130 148 H230"/><circle cx="262" cy="182" r="22"/><path d="M250 200 L244 228 L262 218 L280 228 L274 200"/></g>';
  if(k==='shed')m='<g '+st+'><path d="M60 230 V140 L120 110 H340 V230"/><path d="M60 140 H340"/><path d="M100 140V230 M160 140V230 M220 140V230 M280 140V230"/></g>';
  return '<svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true">'+bg+rings+m+'</svg>';};
function fillArt(){ $$('[data-art]').forEach(function(el){var a=el.getAttribute('data-art');el.innerHTML=a==='stadium'?ART.stadium({op:+(el.getAttribute('data-op')||.6)}):ART.moment(a);}); }

/* ================= club data ================= */
var NAV=[
 {t:'The club',k:'club',items:[['hallam-fc-story.html','story','Our story','Since 1860: the firsts, the Youdan Cup, the big days'],['hallam-fc-sandygate.html','sandygate','Sandygate','Explore the world\'s oldest football ground'],['hallam-fc-future.html','future','The future','A Hallam owned by its community'],['hallam-fc-news.html','news','News','Every update from the committee']],
  feat:['Own a piece of your club','The plan is to become a Community Benefit Society. Register your interest in community shares.','hallam-fc-future.html','Register interest','shed']},
 {t:'Back Hallam',k:'back',items:[['hallam-fc-sponsor.html','sponsor','Sponsorship','Every package, every price, one page','from £65'],['hallam-fc-boards.html','boards','Boards & naming rights','Tap the ground map, pick your spot','from £600'],['hallam-fc-squares.html','squares','Own a square','1,860 squares of Sandygate','£10'],['hallam-fc-heritage.html','heritage','Heritage wall','Put your name under a piece of history','£150'],['hallam-fc-support.html','support','Donate & Friends','The Recovery Fund and monthly giving','from £5']],
  feat:['Recovery Fund','','hallam-fc-support.html','Give now','cup','fund']},
 {t:'Matchday',k:'matchday',items:[['hallam-fc-whats-on.html','whats-on','What\'s on','Legends match, youth football, fans\' day'],['hallam-fc-fixtures.html','fixtures','Fixtures & table','Live from the league when Hallam returns'],['hallam-fc-visit.html','visit','Visiting Sandygate','Getting here, the bar, what to expect']],
  feat:['Legends v Icons','Hallam greats against Blades and Owls icons. January 2027.','hallam-fc-whats-on.html','Find out more','crowd']}
];
var SECTION_OF={};NAV.forEach(function(n){n.items.forEach(function(i){SECTION_OF[i[1]]=n.k;});});
var EVENTS=[
 {id:'legends',d:'JAN',dd:'2027',when:'January 2027 · date TBC',title:'Hallam Legends v Sheffield Icons',text:'Hallam greats take on former Sheffield United and Sheffield Wednesday players at the world\'s oldest ground. All proceeds to the Recovery Fund.',tag:'Fundraiser',spon:null,feature:true},
 {id:'syb',d:'TBC',dd:'',when:'Date TBC',title:'South Yorkshire Boys: Under-18s v Under-16s',text:'The county\'s best young players at Sandygate. The club has given the ground free of charge. Come down, fill the bar and back the next generation.',tag:'Youth football',spon:null},
 {id:'fans',d:'TBC',dd:'',when:'Date TBC',title:'Fans\' fundraiser day',text:'A day to get the Hallam crowd back through the gates, with all proceeds to the Recovery Fund. Details to follow from the committee.',tag:'Community',spon:null},
 {id:'season',d:'AUG',dd:'2027',when:'2027/28 season',title:'League football returns',text:'The club says the FA has confirmed it can apply to play at Step 5 next season. Every home game will be up for a match sponsor.',tag:'Next season',spon:null}
];
var NEWS=[
 ['10 Dec 2026','Supporters\' Q&A','Club'],['2 Dec 2026','Club Update: 2 December 2026','Club'],['1 Dec 2026','Volunteer Treasurer wanted','Volunteering'],['30 Nov 2026','A message from Hugo Warhurst','Club'],
 ['23 Nov 2026','Player sponsorship opportunities','Commercial'],['23 Oct 2026','Chairman\'s statement: a new beginning','Club'],['16 Oct 2026','Matchday sponsorship opportunities','Commercial'],['15 Oct 2026','AGM results','Governance'],
 ['12 Oct 2026','A message to all supporters and season ticket holders','Club'],['9 Oct 2026','Committee questions','Governance'],['4 Oct 2026','AGM agenda','Governance'],['28 Aug 2026','FA Trophy game to be played at Mossley AFC','Matchday']
];
var HERITAGE=[
 {y:'1804',k:'cricket',t:'Hallam Cricket Club formed',d:'Sandygate\'s story starts with cricket. Hallam CC still shares the ground today, which is why one end is still the Cricket Net End.'},
 {y:'1860',k:'ball',t:'The first inter-club match',d:'Hallam FC is born. On Boxing Day 1860 Hallam met Sheffield FC at Sandygate, still believed to be the first match ever played between two clubs. It became the Rules Derby.',w:1},
 {y:'1867',k:'cup',t:'Winners of the Youdan Cup',d:'Hallam won the first football competition ever held. The trophy was valued at £100,000 on Antiques Roadshow in 2014.'},
 {y:'1953',k:'crowd',t:'13,000 at Hillsborough',d:'An Amateur Cup tie with Dulwich Hamlet was moved to Hillsborough to fit everyone in. More than 13,000 came, a club record that still stands.',w:1},
 {y:'2004',k:'trophy',t:'NCEL League Cup winners',d:'Hallam beat Mickleover Sports to lift the Northern Counties East League Cup.'},
 {y:'2012',k:'suite',t:'The 1860 Suite opens',d:'Roger Bell\'s legacy to the club paid for the clubhouse to be rebuilt and reopened as the 1860 Suite.'},
 {y:'2022',k:'crowd2',t:'Champions, and 1,100+ crowds',d:'NCEL Division One champions and back in the Premier Division after ten seasons, with crowds of more than 1,100 at Sandygate.'},
 {y:'2025',k:'up',t:'Promoted through the play-offs',d:'A play-off win over Beverley Town took Hallam up into the Northern Premier League for the first time.'},
 {y:'GWR',k:'cert',t:'The oldest ground in the world',d:'Guinness World Records recognises Sandygate as the oldest football ground in the world.',w:1}
];
var TIERS={gold:{label:'Gold board',price:1500,col:'#FFFFFF',inc:['Your board up for 12 months','Two season tickets included','Pitchside, in every match photo']},
 silver:{label:'Silver board',price:1000,col:'#9CC2FF',inc:['Your board up for 12 months','One season ticket included','Every fan walks past it on the way in']},
 bronze:{label:'Bronze board',price:600,col:'#5B8CFF',inc:['Your board up for 12 months','Hospitality on two matchdays']},
 name:{label:'Naming rights',price:0,col:'#FFD98A',inc:['Your name on the stand, on this website, on tickets and in the programme','Usually agreed for several years','A new idea, so the price is up to the club']}};
var BOARDS=[];
(function(){for(var i=0;i<6;i++)BOARDS.push({id:'g'+(i+1),tier:'gold',name:'Pitchside board '+(i+1),where:'Far touchline, facing the Main Stand. Behind every throw-in and in every touchline photo.',x:212+i*98,y:116,w:86,h:12});
 BOARDS.push({id:'g7',tier:'gold',name:'Pitchside board 7',where:'Near touchline, to the left of the Main Stand.',x:212,y:510,w:110,h:12});
 BOARDS.push({id:'g8',tier:'gold',name:'Pitchside board 8',where:'Near touchline, to the right of the Main Stand.',x:678,y:510,w:110,h:12});
 BOARDS.push({id:'g9',tier:'gold',name:'Shed End: Sandygate Road side',where:'The rear of the Shed End, facing Sandygate Road. Everyone driving or walking past sees it every day, not only on matchdays.',x:64,y:206,w:12,h:228});
 BOARDS.push({id:'s1',tier:'silver',name:'Turnstile wall',where:'The entrance walls by the main turnstiles. Every fan walks past it on the way in.',x:96,y:548,w:96,h:12});
 BOARDS.push({id:'s2',tier:'silver',name:'Entrance fencing',where:'The fencing by the main turnstiles, right beside the queue.',x:96,y:574,w:96,h:12});
 BOARDS.push({id:'b1',tier:'bronze',name:'Back of the Main Stand (left)',where:'The back wall of the Main Stand.',x:345,y:594,w:150,h:11});
 BOARDS.push({id:'b2',tier:'bronze',name:'Back of the Main Stand (right)',where:'The back wall of the Main Stand.',x:505,y:594,w:150,h:11});
 BOARDS.push({id:'b3',tier:'bronze',name:'Inside the Shed End',where:'The back wall inside the Shed End terrace, seen by everyone standing behind the goal.',x:92,y:206,w:10,h:228});
 BOARDS.push({id:'n1',tier:'name',name:'Name the Shed End',where:'Naming rights for the covered terrace behind the goal: "The [your business] Shed End".',x:110,y:200,w:58,h:240,area:1});
 BOARDS.push({id:'n2',tier:'name',name:'Name the Main Stand',where:'Naming rights for the 250-seat Main Stand.',x:340,y:528,w:320,h:58,area:1});
})();
var PK=[
 {h:'Headline partnership'},
 {id:'partner',t:'check',name:'Official Club Partner',d:'12 months. Four entries to every home game, your logo on the home page and in every programme, partner events, and a match with pre-match drinks and a meal.',price:2000,vat:1,per:'+ VAT · 12 months'},
 {h:'Ground boards · 12 months'},
 {id:'gold',t:'check',name:'Gold board',d:'Pitchside, or the rear of the Shed End facing Sandygate Road. Two season tickets.',price:1500,st:2},
 {id:'silver',t:'check',name:'Silver board',d:'Entrance walls and fencing by the main turnstiles. One season ticket.',price:1000,st:1},
 {id:'bronze',t:'check',name:'Bronze board',d:'Back of the Main Stand or the Shed End. Hospitality on two matchdays.',price:600},
 {h:'Programme advert · per season'},
 {id:'prog',t:'radio',opts:[['none','No programme advert',0],['quarter','Quarter page',65],['half','Half page',125],['full','Full page',250]]},
 {h:'Matchday'},
 {id:'match',t:'qty',name:'Match sponsor',d:'Four tickets and programmes, pre-match meal and drink, website logo, programme advert, tannoy mentions, and you pick the Man of the Match.',price:200,tix:4,per:'per match'},
 {id:'ball',t:'qty',name:'Match ball sponsor',d:'Two tickets and programmes, plus a meal and drink.',price:100,tix:2,per:'per match'},
 {id:'player',t:'qty',name:'Player sponsor',d:'Two matchday tickets, a pin badge, and the chance to present Player of the Match.',price:100,tix:2,per:'per player'}
];

/* ================= header, menus, footer ================= */
function buildChrome(){
  var util='<div class="util"><div class="wrap"><a class="fundmini" href="hallam-fc-support.html"><span>Recovery Fund <b data-f="raised"></b> / <span data-f="target"></span></span><i><b data-f="barmini"></b></i></a><div class="r"><span class="demo hide-s">Demo site by Trabelo</span><a class="hide-s" href="hallam-fc.html">About this demo</a><a href="'+GFM+'" target="_blank" rel="noopener">Donate ↗</a></div></div></div>';
  var nav='';NAV.forEach(function(n,ix){var cur=SECTION_OF[PAGE]===n.k;
    nav+='<div class="ni'+(cur?' cur':'')+'"><button type="button" aria-expanded="false" aria-controls="mega'+ix+'">'+n.t+'<svg viewBox="0 0 10 10" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M1.5 3.5 5 7l3.5-3.5"/></svg></button><div class="mega" id="mega'+ix+'"><ul>'+
    n.items.map(function(i){return '<li><a href="'+i[0]+'"'+(PAGE===i[1]?' aria-current="page"':'')+'><b>'+i[2]+(i[4]?' <span class="p">'+i[4]+'</span>':'')+'</b><span>'+i[3]+'</span></a></li>';}).join('')+
    '</ul><div class="feat"><span class="bg" data-art="'+n.feat[4]+'" style="position:absolute;inset:0;opacity:.35"></span><span class="mono" style="color:var(--sky);position:relative">Featured</span><h4 style="position:relative">'+n.feat[0]+'</h4>'+(n.feat[5]==='fund'?'<div class="fund" style="position:relative"><div style="font:800 2rem/1 var(--display);color:#fff;letter-spacing:-.04em" data-f="raised"></div><div style="font-size:.8rem">raised of <span data-f="target"></span> · <span data-f="donors"></span> donations</div><div class="bar" style="background:rgba(255,255,255,.15);margin-top:.7rem;height:6px"><i data-f="bar"></i></div></div>':'<p>'+n.feat[1]+'</p>')+'<a class="btn b-white sm" href="'+n.feat[2]+'" style="position:relative">'+n.feat[3]+ARR+'</a></div></div></div>';});
  nav+='<div class="ni"><a href="hallam-fc-suite.html"'+(PAGE==='suite'?' aria-current="page"':'')+'>1860 Suite</a></div>';
  var hdr='<header class="hdr" id="hdr"><div class="wrap"><a class="logo" href="hallam-fc-index.html" aria-label="Hallam FC home">'+CREST+'<span><b>Hallam FC</b><small>EST. 1860 · SANDYGATE</small></span></a><nav class="nav" aria-label="Main">'+nav+'</nav><a class="btn b-blue sm cta" href="hallam-fc-sponsor.html">Sponsor Hallam'+ARR+'</a><button class="burger" type="button" aria-label="Menu" aria-expanded="false" aria-controls="mnav"><span></span><span></span><span></span></button></div></header>';
  var m='<nav class="mnav" id="mnav" aria-label="Mobile">';NAV.forEach(function(n){m+='<h5>'+n.t+'</h5>'+n.items.map(function(i){return '<a href="'+i[0]+'">'+i[2]+(i[4]?'<span>'+i[4]+'</span>':'')+'</a>';}).join('');});
  m+='<h5>More</h5><a href="hallam-fc-suite.html">Hire the 1860 Suite</a><a href="hallam-fc-index.html">Home</a><div style="padding:1.4rem 22px;display:grid;gap:.6rem"><a class="btn b-blue full" style="color:#fff;font:600 1rem/1 var(--sans);border:0" href="hallam-fc-sponsor.html">Sponsor Hallam</a><a class="btn b-ink full" style="color:#fff;font:600 1rem/1 var(--sans);border:0" href="'+GFM+'" target="_blank" rel="noopener">Donate to the Recovery Fund</a></div></nav>';
  var top=$('#top');if(top)top.outerHTML='<a class="skip" href="#main">Skip to content</a>'+util+hdr+m;
  var f=$('#foot');if(f)f.outerHTML='<footer class="ftr on-dark"><div class="wrap">'+
   '<div class="split" style="align-items:end"><div class="big" data-r>Sandygate.<br><span class="serif">Since 1860.</span></div><div data-r data-d="1"><h3>Be first to hear</h3><p style="margin:.5rem 0 1rem;font-size:.92rem">One email when it matters: the EGM date, ticket releases, the new season.</p><form class="inline-form js-form" data-kind="newsletter"><label class="sr" for="fEmail">Email</label><input id="fEmail" type="email" required placeholder="your@email.com" autocomplete="email"><button class="btn b-white" type="submit">Sign up</button></form></div></div>'+
   '<div class="cols"><div><h5>Hallam FC</h5><p style="font-size:.92rem">Sandygate Road, Crosspool<br>Sheffield S10 5SE</p><p style="font-size:.92rem;margin-top:.6rem">The world\'s oldest football ground. Home of The Countrymen.</p><div class="soc">'+
   '<a href="https://www.facebook.com/hallam1860/" target="_blank" rel="noopener" aria-label="Facebook"><svg viewBox="0 0 24 24"><path d="M14 8h3V4h-3c-2.8 0-4 1.7-4 4.3V10H7v4h3v8h4v-8h3l1-4h-4V8.6c0-.4.3-.6.6-.6Z"/></svg></a>'+
   '<a href="https://x.com/HallamFC1860" target="_blank" rel="noopener" aria-label="X"><svg viewBox="0 0 24 24"><path d="M17.8 3h3.1l-6.8 7.8L22 21h-6.2l-4.9-6.4L5.3 21H2.2l7.3-8.3L2 3h6.4l4.4 5.8Zm-1.1 16.2h1.7L7.4 4.7H5.6Z"/></svg></a>'+
   '<a href="https://www.instagram.com/hallamfc1860/" target="_blank" rel="noopener" aria-label="Instagram"><svg viewBox="0 0 24 24"><path d="M12 7.3A4.7 4.7 0 1 0 16.7 12 4.7 4.7 0 0 0 12 7.3Zm0 7.7a3 3 0 1 1 3-3 3 3 0 0 1-3 3Zm4.9-9.1a1.1 1.1 0 1 0 1.1 1.1 1.1 1.1 0 0 0-1.1-1.1ZM21 7.5a5.4 5.4 0 0 0-1.5-3.9A5.5 5.5 0 0 0 15.6 2C14 2 10 2 8.4 2a5.5 5.5 0 0 0-3.9 1.5A5.4 5.4 0 0 0 3 7.5C2.9 9 2.9 15 3 16.5a5.4 5.4 0 0 0 1.5 3.9A5.5 5.5 0 0 0 8.4 22c1.6.1 5.6.1 7.2 0a5.4 5.4 0 0 0 3.9-1.5 5.5 5.5 0 0 0 1.5-3.9c.1-1.5.1-7.5 0-9.1Z"/></svg></a>'+
   '<a href="https://www.youtube.com/channel/UCOsNTETKtPoHji3vyzi3uQA" target="_blank" rel="noopener" aria-label="YouTube"><svg viewBox="0 0 24 24"><path d="M23 7.2a3 3 0 0 0-2.1-2.1C19 4.6 12 4.6 12 4.6s-7 0-8.9.5A3 3 0 0 0 1 7.2 31 31 0 0 0 .5 12 31 31 0 0 0 1 16.8a3 3 0 0 0 2.1 2.1c1.9.5 8.9.5 8.9.5s7 0 8.9-.5a3 3 0 0 0 2.1-2.1 31 31 0 0 0 .5-4.8 31 31 0 0 0-.5-4.8ZM9.8 15V9l5.8 3Z"/></svg></a></div></div>'+
   NAV.map(function(n){return '<div><h5>'+n.t+'</h5><ul>'+n.items.map(function(i){return '<li><a href="'+i[0]+'">'+i[2]+'</a></li>';}).join('')+(n.k==='matchday'?'<li><a href="hallam-fc-suite.html">1860 Suite hire</a></li><li><a href="hallam-fc-hq.html">Club HQ (committee)</a></li>':'')+'</ul></div>';}).join('')+'</div>'+
   '<div class="partners"><a href="hallam-fc-sponsor.html">Official Club Partner · available</a><a href="hallam-fc-sponsor.html">Kit partner · available</a><a href="hallam-fc-sponsor.html">Website partner · available</a></div>'+
   '<div class="base"><span>© 2026 Hallam FC · Demo website, not the club\'s official site</span><span>Website demo by <a href="https://trabelo.com" target="_blank" rel="noopener">Trabelo</a>, Sheffield</span></div></div></footer>'+
   '<div class="mbar" id="mbar"><a class="btn b-white" href="'+GFM+'" target="_blank" rel="noopener">Donate</a><a class="btn b-blue" href="hallam-fc-sponsor.html">Sponsor us</a></div>'+
   '<div class="modal" id="modal" role="dialog" aria-modal="true" aria-labelledby="mT"><div class="mbox" id="mbox"></div></div><div class="toast" id="toast" role="status"></div><div class="peek" id="peek"></div>';
  // section sub-nav under the page hero + "next page" link above the footer
  var sec=null;NAV.forEach(function(n){if(n.k===SECTION_OF[PAGE])sec=n;});
  if(sec){var ph=$('.phero');if(ph)ph.insertAdjacentHTML('afterend','<nav class="subnav" aria-label="'+sec.t+'"><div class="wrap"><span class="lbl">'+sec.t+'</span>'+sec.items.map(function(i){return '<a href="'+i[0]+'"'+(PAGE===i[1]?' aria-current="page"':'')+'>'+i[2]+(i[4]?'<span class="p">'+i[4]+'</span>':'')+'</a>';}).join('')+'</div></nav>');
    var ix=-1;sec.items.forEach(function(i,k){if(i[1]===PAGE)ix=k;});var nx=sec.items[(ix+1)%sec.items.length],mn2=$('#main');
    if(mn2&&!D.body.hasAttribute('data-nonext'))mn2.insertAdjacentHTML('beforeend','<a class="nextpg" href="'+nx[0]+'"><div class="wrap"><div><span class="mono">Next · '+sec.t+'</span><b>'+nx[2]+'</b><p>'+nx[3]+'</p></div>'+GO+'</div></a>');}
  // menus
  $$('.ni>button').forEach(function(b){b.addEventListener('click',function(e){e.stopPropagation();var ni=b.parentNode,open=!ni.classList.contains('open');$$('.ni.open').forEach(function(x){x.classList.remove('open');x.firstChild.setAttribute('aria-expanded','false');});if(open){ni.classList.add('open');b.setAttribute('aria-expanded','true');}});});
  D.addEventListener('click',function(e){if(!e.target.closest('.ni'))$$('.ni.open').forEach(function(x){x.classList.remove('open');x.firstChild.setAttribute('aria-expanded','false');});});
  D.addEventListener('keydown',function(e){if(e.key==='Escape')$$('.ni.open').forEach(function(x){x.classList.remove('open');x.firstChild.setAttribute('aria-expanded','false');x.firstChild.focus();});});
  var bg=$('.burger'),mn=$('#mnav');if(bg)bg.addEventListener('click',function(){var o=!mn.classList.contains('open');mn.classList.toggle('open',o);bg.setAttribute('aria-expanded',o);D.body.style.overflow=o?'hidden':'';});
  var h=$('#hdr'),mb=$('#mbar');addEventListener('scroll',function(){var y=scrollY;if(h)h.classList.toggle('scrolled',y>10);if(mb)mb.classList.toggle('show',y>400);},{passive:true});
}

/* ================= fund everywhere ================= */
function renderFund(){
  var f=S.fund,pct=Math.min(100,f.raised/f.target*100);
  $$('[data-f]').forEach(function(el){var k=el.getAttribute('data-f');
    if(k==='raised'){if(el.hasAttribute('data-anim')&&!RM&&!el._done){el._done=1;countTo(el,f.raised,'£');}else el.textContent=gbp(f.raised);}
    else if(k==='target')el.textContent=gbp(f.target);
    else if(k==='donors')el.textContent=f.donors.toLocaleString('en-GB');
    else if(k==='pct')el.textContent=Math.round(pct)+'%';
    else if(k==='asof')el.textContent=f.asof;
    else if(k==='togo')el.textContent=gbp(Math.max(0,f.target-f.raised));
    else if(k==='bar'||k==='barmini')setTimeout(function(){el.style.width=Math.max(2,pct)+'%';},120);});
}
function countTo(el,n,pre){var t0=null,dur=1500;function st(t){if(!t0)t0=t;var p=Math.min(1,(t-t0)/dur),e=1-Math.pow(1-p,3);el.textContent=(pre||'')+Math.round(n*e).toLocaleString('en-GB');if(p<1)requestAnimationFrame(st);}requestAnimationFrame(st);}

/* ================= reveal + counters + split words ================= */
function reveal(){
  $$('.split-words').forEach(function(el){if(el._s)return;el._s=1;var out='';
    Array.prototype.slice.call(el.childNodes).forEach(function(n){if(n.nodeType===3){out+=n.textContent.split(/(\s+)/).map(function(w){return /^\s+$/.test(w)||!w?w:'<span class="w"><i>'+esc(w)+'</i></span>';}).join('');}else if(n.nodeName==='BR'){out+='<br>';}else{out+='<span class="w"><i>'+n.outerHTML+'</i></span>';}});
    el.innerHTML=out;$$('.w>i',el).forEach(function(i,ix){i.style.transitionDelay=(ix*.06)+'s';});});
  var els=$$('[data-r],.split-words,[data-count]');
  if(!('IntersectionObserver' in window)||RM){html.classList.remove('anim');els.forEach(function(e){e.classList.add('in');if(e.hasAttribute('data-count'))e.textContent=(e.getAttribute('data-pre')||'')+Number(e.getAttribute('data-count')).toLocaleString('en-GB')+(e.getAttribute('data-suf')||'');});return;}
  var io=new IntersectionObserver(function(es){es.forEach(function(en){if(!en.isIntersecting)return;var t=en.target;t.classList.add('in');io.unobserve(t);
    if(t.hasAttribute('data-count')){var n=+t.getAttribute('data-count'),pre=t.getAttribute('data-pre')||'',suf=t.getAttribute('data-suf')||'',t0=null;(function st(ts){if(!t0)t0=ts;var p=Math.min(1,(ts-t0)/1400),e=1-Math.pow(1-p,3);t.textContent=pre+Math.round(n*e).toLocaleString('en-GB')+suf;if(p<1)requestAnimationFrame(st);})(performance.now());}});},{rootMargin:'0px 0px -8% 0px',threshold:.08});
  els.forEach(function(e){io.observe(e);});
  setTimeout(function(){if(!$$('.in').length){html.classList.remove('anim');}},2500);
}

/* ================= peek on rows ================= */
function peek(){var pk=$('#peek');if(!pk)return;
  $$('[data-peek]').forEach(function(r){r.addEventListener('mouseenter',function(){pk.innerHTML=ART.moment(r.getAttribute('data-peek'));pk.classList.add('on');});
    r.addEventListener('mousemove',function(e){pk.style.left=(e.clientX+170)+'px';pk.style.top=e.clientY+'px';});
    r.addEventListener('mouseleave',function(){pk.classList.remove('on');});});}

/* ================= modal, toast, forms ================= */
var lastF=null;
function modal(h){lastF=D.activeElement;$('#mbox').innerHTML='<button class="x" type="button" data-act="close" aria-label="Close">×</button>'+h;$('#modal').classList.add('on');var f=$('#mbox input,#mbox .btn');(f||$('#mbox .x')).focus();}
function closeModal(){$('#modal').classList.remove('on');if(lastF&&lastF.focus)lastF.focus();}
function toast(t){var el=$('#toast');el.textContent=t;el.classList.add('on');clearTimeout(toast.t);toast.t=setTimeout(function(){el.classList.remove('on');},2600);}
var TICK='<div class="tickc"><svg viewBox="0 0 24 24"><path d="M5 12.5 10 17 19 7"/></svg></div>';
function done(t,m){return '<div class="done">'+TICK+'<h3 id="mT" style="padding:0">'+t+'</h3><p>'+m+'</p></div><p class="flag" style="text-align:left">Demo: nothing was sent. On the real site this goes straight to the right club inbox through a free form service, with no WordPress plugin to keep updated.</p>';}
function enquire(what,to){modal('<span class="kicker">Let\'s talk</span><h3 id="mT" style="margin-top:.6rem">Reserve it</h3><p>Leave your details and the club will come back to you. Nothing to pay yet.</p><div class="sum">'+esc(what)+'</div><form class="js-form" data-kind="enquiry"><div class="two"><label class="fld"><span>Your name</span><input required autocomplete="name"></label><label class="fld"><span>Business (optional)</span><input autocomplete="organization"></label></div><label class="fld"><span>Email or phone</span><input required></label><button class="btn b-blue full lg" style="margin-top:1.2rem" type="submit">Send to '+(to||'commercial@hallamfc.co.uk')+'</button></form>');}
var MSG={enquiry:['Sent to the club','The commercial team will be in touch, usually within a couple of days.'],hire:['Enquiry sent','The clubhouse team will check the date and come back to you.'],cbs:['You\'re on the list','We\'ll email you when community shares open. Thank you for backing Hallam.'],volunteer:['Thank you','The committee will be in touch about the role.'],newsletter:['You\'re signed up','One email when something important happens. No spam.'],remind:['We\'ll let you know','You\'ll get an email the moment the date and tickets are confirmed.'],friend:['Welcome, Friend','On the real site you\'d now be on Stripe\'s secure page to set up the monthly payment.']};
D.addEventListener('submit',function(e){var f=e.target;if(!f.classList.contains('js-form'))return;e.preventDefault();var k=f.getAttribute('data-kind'),m=MSG[k]||['Sent',''];
  if(k==='cbs'){S.interest++;save();$$('[data-interest]').forEach(function(el){el.textContent=S.interest.toLocaleString('en-GB');});}
  if(f.closest('#mbox'))$('#mbox').innerHTML='<button class="x" type="button" data-act="close" aria-label="Close">×</button>'+done(m[0],m[1]);else modal(done(m[0],m[1]));});
D.addEventListener('click',function(e){
  if(e.target.id==='modal'){closeModal();return;}
  var a=e.target.closest('[data-act],[data-enquire],[data-remind]');if(!a)return;
  if(a.hasAttribute('data-enquire')){enquire(a.getAttribute('data-enquire'),a.getAttribute('data-to'));return;}
  if(a.hasAttribute('data-remind')){modal('<span class="kicker">Get told first</span><h3 id="mT" style="margin-top:.6rem">'+esc(a.getAttribute('data-remind'))+'</h3><p>We\'ll email you the moment the date and tickets are confirmed.</p><form class="js-form" data-kind="remind"><label class="fld"><span>Email</span><input type="email" required autocomplete="email"></label><button class="btn b-blue full" style="margin-top:1rem" type="submit">Remind me</button></form>');return;}
  var act=a.getAttribute('data-act');
  if(act==='close')closeModal();
  if(act==='print')print();
  if(act==='friend'){var t=a.getAttribute('data-tier'),amt=+a.getAttribute('data-amt');modal('<span class="kicker">Friends of Sandygate</span><h3 id="mT" style="margin-top:.6rem">'+esc(t)+' · £'+amt+' a month</h3><p>Cancel whenever you like. On the real site this opens a Stripe page in the club\'s name, so the money goes straight to Hallam every month.</p><div class="sum">That\'s £'+amt*12+' a year the club can plan around.</div><form class="js-form" data-kind="friend"><label class="fld"><span>Name for the Friends board</span><input required></label><button class="btn b-blue full lg" style="margin-top:1.2rem" type="submit">Continue to secure payment</button></form>');}
});
addEventListener('keydown',function(e){if(e.key==='Escape'&&$('#modal')&&$('#modal').classList.contains('on'))closeModal();});

/* ================= page: ground map (boards) ================= */
var selB=null,crowd=1000,games=20;
function groundSVG(){
  var s='<rect width="1000" height="620" fill="none"/>';
  s+='<g fill="none" stroke="#fff" stroke-opacity=".75" stroke-width="1.5"><rect x="0" y="0" width="44" height="620" stroke-opacity=".25"/></g><text transform="translate(28 310) rotate(-90)" text-anchor="middle" font-size="12" fill="#9CC2FF" letter-spacing="5">SANDYGATE ROAD</text>';
  s+='<g fill="none" stroke="#fff" stroke-width="1.5"><rect x="200" y="30" width="190" height="62" rx="4" stroke-opacity=".7"/></g><text x="295" y="60" text-anchor="middle" font-family="Cormorant,Georgia,serif" font-size="22" font-weight="600" fill="#fff">1860 Suite</text><text x="295" y="80" text-anchor="middle" font-size="9" fill="#9CC2FF" letter-spacing="2">CLUBHOUSE · BAR</text>';
  s+='<rect x="180" y="140" width="640" height="356" fill="rgba(59,123,255,.14)"/>';
  for(var i=0;i<8;i++)s+='<rect x="'+(180+i*80)+'" y="140" width="40" height="356" fill="rgba(255,255,255,.035)"/>';
  s+='<g fill="none" stroke="#fff" stroke-opacity=".85" stroke-width="1.6"><rect x="190" y="150" width="620" height="336"/><path d="M500 150V486"/><circle cx="500" cy="318" r="52"/><rect x="190" y="228" width="80" height="180"/><rect x="730" y="228" width="80" height="180"/><rect x="190" y="282" width="28" height="72"/><rect x="782" y="282" width="28" height="72"/><path d="M270 290 A40 40 0 0 1 270 346 M730 290 A40 40 0 0 0 730 346"/></g><circle cx="500" cy="318" r="3.5" fill="#fff"/>';
  s+='<g fill="none" stroke="#fff" stroke-opacity=".7" stroke-width="1.5"><rect x="88" y="200" width="80" height="240" rx="3"/><rect x="340" y="526" width="320" height="62" rx="3"/><rect x="850" y="170" width="110" height="300" rx="3"/></g>';
  s+='<text transform="translate(140 320) rotate(-90)" text-anchor="middle" font-size="12" font-weight="700" fill="#fff" letter-spacing="4">THE SHED END</text><text x="500" y="562" text-anchor="middle" font-size="12" font-weight="700" fill="#fff" letter-spacing="4">MAIN STAND · 250 SEATS</text>';
  s+='<g stroke="#9CC2FF" stroke-opacity=".5">';for(var k=0;k<8;k++)s+='<path d="M862 '+(200+k*32)+'H948"/>';s+='</g><text transform="translate(912 320) rotate(90)" text-anchor="middle" font-size="12" font-weight="700" fill="#fff" letter-spacing="4">CRICKET NET END</text>';
  s+='<rect x="58" y="532" width="30" height="66" rx="3" fill="none" stroke="#fff"/><text x="73" y="612" text-anchor="middle" font-size="9" fill="#9CC2FF">IN</text><text x="200" y="614" font-size="9" fill="#9CC2FF" letter-spacing="2">MAIN TURNSTILES</text>';
  BOARDS.forEach(function(b){var tk=!!S.taken[b.id],c=TIERS[b.tier].col;
    if(b.area){s+='<g class="hot'+(tk?' taken':'')+'" data-board="'+b.id+'" tabindex="0" role="button" aria-label="'+esc(b.name)+'"><rect x="'+b.x+'" y="'+b.y+'" width="'+b.w+'" height="'+b.h+'" rx="6" fill="rgba(255,217,138,.1)" stroke="#FFD98A" stroke-width="1.6" stroke-dasharray="7 6"/></g>';return;}
    s+='<g class="hot'+(tk?' taken':'')+'" data-board="'+b.id+'" tabindex="0" role="button" aria-label="'+esc(b.name)+(tk?', taken':', available')+'"><rect x="'+(b.x-5)+'" y="'+(b.y-5)+'" width="'+(b.w+10)+'" height="'+(b.h+10)+'" fill="transparent"/><rect x="'+b.x+'" y="'+b.y+'" width="'+b.w+'" height="'+b.h+'" rx="2" fill="'+(tk?'transparent':c)+'" stroke="'+c+'" stroke-width="1.5"'+(tk?' stroke-dasharray="3 3"':'')+'/></g>';});
  s+='<text x="985" y="612" text-anchor="end" font-size="9" fill="#6F8BC9">DRAWN FOR THE DEMO · NOT TO SCALE</text>';
  return s;
}
function boardsPage(){var g=$('#ground');if(!g)return;
  function draw(){g.innerHTML=groundSVG();$$('.hot',g).forEach(function(h){h.classList.toggle('sel',h.getAttribute('data-board')===selB);});}
  function panel(){var p=$('#bPanel');
    if(!selB){var fr={gold:0,silver:0,bronze:0};BOARDS.forEach(function(b){if(fr[b.tier]!=null&&!S.taken[b.id])fr[b.tier]++;});
      p.innerHTML='<span class="kicker">Sponsor the ground</span><h3 style="margin-top:.7rem;font-size:1.9rem">Tap a board on the map</h3><p style="margin-top:.6rem;font-size:.94rem">See the price, what\'s included and what it works out at per fan.</p><div class="rows" style="margin-top:1.4rem">'+
      [['gold','Gold','Pitchside & Shed End road side',fr.gold],['silver','Silver','Turnstile entrance',fr.silver],['bronze','Bronze','Back of the stands',fr.bronze]].map(function(r){return '<div class="row" style="grid-template-columns:14px minmax(0,1fr) auto;padding:.9rem 0;gap:.8rem"><i style="width:14px;height:14px;border-radius:3px;background:'+(r[0]==='gold'?'var(--ink)':TIERS[r[0]].col)+'"></i><span><b>'+r[1]+' · '+gbp(TIERS[r[0]].price)+'</b><br><span style="font-size:.82rem;color:var(--muted)">'+r[2]+'</span></span><span class="tag ok">'+r[3]+' left</span></div>';}).join('')+'</div>'+
      '<p class="flag">Prices and what\'s included are from your own commercial page. Which boards are taken is made up for the demo, and you mark them sold in Club HQ.</p>';return;}
    var b=BOARDS.filter(function(x){return x.id===selB;})[0],t=TIERS[b.tier],tk=!!S.taken[b.id];
    var h='<div style="display:flex;gap:.5rem;align-items:center;flex-wrap:wrap"><span class="tag blue">'+t.label+'</span>'+(tk?'<span class="tag sold">Taken <span class="ex" style="margin-left:.3rem">Example</span></span>':b.tier!=='name'?'<span class="tag ok dot">Available</span>':'<span class="tag">New idea</span>')+'</div><h3 style="margin-top:.9rem;font-size:1.8rem">'+esc(b.name)+'</h3><p style="margin-top:.5rem;font-size:.92rem">'+esc(b.where)+'</p>';
    h+=b.tier==='name'?'<div class="price-l">Ask us<small> · price on request</small></div>':'<div class="price-l">'+gbp(t.price)+'<small> / 12 months</small></div>';
    h+='<ul class="ticks-l">'+t.inc.map(function(i){return '<li>'+i+'</li>';}).join('')+'</ul>';
    if(b.tier!=='name')h+='<div style="margin-top:1.4rem;padding-top:1.2rem;border-top:1px solid var(--line)"><span class="mono" style="color:var(--blue)">What it costs per fan</span><div class="range"><label for="vC">Average crowd <b id="vCo"></b></label><input type="range" id="vC" min="150" max="1665" step="25" value="'+crowd+'"></div><div class="range"><label for="vG">Games &amp; events a year <b id="vGo"></b></label><input type="range" id="vG" min="4" max="30" value="'+games+'"></div><div style="display:flex;align-items:baseline;gap:.7rem;margin-top:1rem"><span class="big-num" style="font-size:3rem;color:var(--blue)" id="vO"></span><span style="font-size:.84rem" id="vO2"></span></div></div>';
    else h+='<p class="flag">Naming rights aren\'t on your price list yet. Selling a stand\'s name for a few years can bring in more than all the boards together.</p>';
    h+='<div class="cta-row" style="margin-top:1.4rem">'+(tk?'<button class="btn b-line" type="button" data-enquire="Waiting list: '+esc(b.name)+'">Join the waiting list</button>':'<button class="btn b-blue" type="button" data-enquire="'+esc(b.name)+(b.tier==='name'?' (naming rights)':' · '+t.label+' · '+gbp(t.price))+'">Reserve this spot'+ARR+'</button>')+'<button class="btn b-line" type="button" data-act="ball">All boards</button></div>';
    p.innerHTML=h;
    if(b.tier!=='name'){var u=function(){crowd=+$('#vC').value;games=+$('#vG').value;$('#vCo').textContent=crowd.toLocaleString('en-GB');$('#vGo').textContent=games;var v=crowd*games,pp=t.price/v*100;$('#vO').textContent=(pp<10?pp.toFixed(1):Math.round(pp))+'p';$('#vO2').innerHTML='per fan who sees it.<br>'+v.toLocaleString('en-GB')+' fans a year, plus every photo and video.';};$('#vC').addEventListener('input',u);$('#vG').addEventListener('input',u);u();}}
  function pick(id){selB=id;draw();panel();if(innerWidth<980)$('#bPanel').scrollIntoView({behavior:'smooth',block:'start'});}
  g.addEventListener('click',function(e){var h=e.target.closest('.hot');if(h)pick(h.getAttribute('data-board'));});
  g.addEventListener('keydown',function(e){var h=e.target.closest('.hot');if(h&&(e.key==='Enter'||e.key===' ')){e.preventDefault();pick(h.getAttribute('data-board'));}});
  D.addEventListener('click',function(e){if(e.target.closest('[data-act=ball]')){selB=null;draw();panel();}});
  draw();panel();
  var nb=$('#namingCards');if(nb)nb.addEventListener('click',function(e){var c=e.target.closest('[data-pick]');if(c){pick(c.getAttribute('data-pick'));$('#ground').scrollIntoView({behavior:'smooth',block:'center'});}});
}

/* ================= page: squares ================= */
function squaresPage(){var cv=$('#sqCanvas');if(!cv)return;
  var COLS=60,ROWS=31,TOTAL=1860,sel=null,cell=10,seed={};
  (function(){var a=1860;function r(){a|=0;a=a+0x6D2B79F5|0;var t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;}for(var i=1;i<=TOTAL;i++)if(r()<.065)seed[i]=1;})();
  var NAMES=['The Walker family','Shed End since 1979','Grandad Jim','Crosspool Cricket Club','The Barnes boys','In memory of Dad','A Countryman for life','Sandygate regulars'];
  function taken(n){return seed[n]||S.mine[n];}
  function count(){var c=Object.keys(seed).length+Object.keys(S.mine).filter(function(k){return !seed[k];}).length;$$('[data-sq=count]').forEach(function(e){e.textContent=c.toLocaleString('en-GB');});$$('[data-sq=raised]').forEach(function(e){e.textContent=gbp(c*10);});$$('[data-sq=left]').forEach(function(e){e.textContent=(TOTAL-c).toLocaleString('en-GB');});}
  function draw(){if(!cv.offsetParent)return;var w=cv.clientWidth;cell=w/COLS;var h=cell*ROWS,dpr=devicePixelRatio||1;cv.style.height=h+'px';cv.width=Math.round(w*dpr);cv.height=Math.round(h*dpr);var c=cv.getContext('2d');c.setTransform(dpr,0,0,dpr,0,0);
    var gr=c.createLinearGradient(0,0,0,h);gr.addColorStop(0,'#1F4FD8');gr.addColorStop(1,'#0E2A6E');c.fillStyle=gr;c.fillRect(0,0,w,h);
    for(var s=0;s<12;s+=2){c.fillStyle='rgba(255,255,255,.04)';c.fillRect(s*w/12,0,w/12,h);}
    for(var n=1;n<=TOTAL;n++){var x=((n-1)%COLS)*cell,y=Math.floor((n-1)/COLS)*cell;
      if(S.mine[n]){c.fillStyle='#FFD98A';c.fillRect(x+.6,y+.6,cell-1.2,cell-1.2);}else if(seed[n]){c.fillStyle='rgba(255,255,255,.82)';c.fillRect(x+.6,y+.6,cell-1.2,cell-1.2);}}
    c.strokeStyle='rgba(255,255,255,.07)';c.lineWidth=1;c.beginPath();for(var i=1;i<COLS;i++){c.moveTo(i*cell,0);c.lineTo(i*cell,h);}for(var j=1;j<ROWS;j++){c.moveTo(0,j*cell);c.lineTo(w,j*cell);}c.stroke();
    c.strokeStyle='rgba(255,255,255,.9)';c.lineWidth=1.6;var m=cell*.6;c.strokeRect(m,m,w-2*m,h-2*m);c.beginPath();c.moveTo(w/2,m);c.lineTo(w/2,h-m);c.stroke();c.beginPath();c.arc(w/2,h/2,h*.16,0,Math.PI*2);c.stroke();
    var pw=w*.13,ph=h*.52;c.strokeRect(m,(h-ph)/2,pw,ph);c.strokeRect(w-m-pw,(h-ph)/2,pw,ph);var gw=w*.045,gh=h*.24;c.strokeRect(m,(h-gh)/2,gw,gh);c.strokeRect(w-m-gw,(h-gh)/2,gw,gh);
    if(sel){var sx=((sel-1)%COLS)*cell,sy=Math.floor((sel-1)/COLS)*cell;c.fillStyle='#FFD98A';c.fillRect(sx,sy,cell,cell);c.strokeStyle='#fff';c.lineWidth=2.5;c.strokeRect(sx-3,sy-3,cell+6,cell+6);}}
  function at(e){var r=cv.getBoundingClientRect(),col=Math.floor((e.clientX-r.left)/cell),row=Math.floor((e.clientY-r.top)/cell);if(col<0||row<0||col>=COLS||row>=ROWS)return null;return row*COLS+col+1;}
  function zone(n){var row=Math.floor((n-1)/COLS)+1,col=(n-1)%COLS+1;return col<=8?'in the Shed End penalty area':col>=53?'in the Cricket Net End penalty area':(col>=29&&col<=32&&row>=13&&row<=19)?'on the centre spot':col<=30?'in the Shed End half':'in the Cricket Net End half';}
  function panel(){var p=$('#sqPanel');
    if(!sel){p.innerHTML='<span class="kicker">Pick a square</span><h3 style="margin-top:.7rem;font-size:1.9rem">Tap any free square on the pitch</h3><p style="margin-top:.6rem;font-size:.94rem">Choose one that means something: the spot where you stand, the centre circle, the goalmouth. Or let us pick one for you.</p><div class="cta-row" style="margin-top:1.2rem"><button class="btn b-blue" type="button" data-sqa="lucky">Lucky dip'+ARR+'</button><button class="btn b-line" type="button" data-sqa="centre">The centre spot</button></div><div class="cert" style="margin-top:1.6rem"><span class="mono">Certificate preview</span><b>Your name here</b><small>Square № ___ · Sandygate · Hallam FC</small></div>';return;}
    var row=Math.floor((sel-1)/COLS)+1,col=(sel-1)%COLS+1,mine=S.mine[sel],tk=seed[sel],z=zone(sel);
    var h='<span class="kicker">Square</span><div class="big-num" style="font-size:4.4rem;margin-top:.4rem">№ '+sel+'</div><p style="font-size:.9rem;margin-top:.4rem">Row '+row+', column '+col+', '+z+'.</p>';
    if(mine)h+='<div class="cert" style="margin-top:1.2rem"><span class="mono">Owned by</span><b>'+esc(mine.name)+'</b><small>'+(mine.msg?esc(mine.msg):'Square № '+sel+' · Sandygate')+'</small></div><p style="font-size:.88rem;margin-top:1rem">It\'s yours: it shows gold on the pitch. Buy one next to it for a friend?</p><button class="btn b-line" style="margin-top:.8rem" type="button" data-sqa="lucky">Find one nearby</button>';
    else if(tk)h+='<div class="cert" style="margin-top:1.2rem;opacity:.85"><span class="mono">Already claimed <span class="ex">Example</span></span><b>'+NAMES[sel%NAMES.length]+'</b><small>Square № '+sel+'</small></div><button class="btn b-blue" style="margin-top:1rem" type="button" data-sqa="lucky">Find a free one nearby'+ARR+'</button>';
    else h+='<label class="fld"><span>Name on the square</span><input id="sqN" maxlength="28" placeholder="e.g. The Smith family"></label><label class="fld"><span>Short message (optional)</span><input id="sqM" maxlength="40" placeholder="e.g. Shed End since 1979"></label><div class="cert" style="margin-top:1.2rem"><span class="mono">Square № '+sel+' · Sandygate</span><b id="sqP">Your name here</b><small id="sqP2">Hallam FC · est. 1860</small></div><button class="btn b-blue full lg" style="margin-top:1.2rem" type="button" data-sqa="claim">Claim № '+sel+' for £10'+ARR+'</button>';
    p.innerHTML=h;var n=$('#sqN');if(n){var u=function(){$('#sqP').textContent=n.value||'Your name here';$('#sqP2').textContent=$('#sqM').value||'Hallam FC · est. 1860';};n.addEventListener('input',u);$('#sqM').addEventListener('input',u);}}
  function select(n){sel=n;draw();panel();if(innerWidth<980)$('#sqPanel').scrollIntoView({behavior:'smooth',block:'nearest'});}
  function lucky(){var b=null;if(sel){for(var d=1;d<TOTAL&&!b;d++){[sel+d,sel-d].forEach(function(k){if(!b&&k>=1&&k<=TOTAL&&!taken(k))b=k;});}}else{var t=0;do{b=Math.floor(Math.random()*TOTAL)+1;t++;}while(taken(b)&&t<4000);}if(b)select(b);}
  function feed(){var f=$('#sqFeed');if(!f)return;var mine=Object.keys(S.mine).map(function(k){return [S.mine[k].name,'№ '+k,'just now'];});var ex=[['The Walker family','№ 911','2h ago'],['Grandad Jim','№ 1,442','5h ago'],['Shed End since 1979','№ 64','yesterday'],['In memory of Dad','№ 930','yesterday'],['The Barnes boys','№ 1,207','2 days ago']];
    f.innerHTML=mine.concat(ex).slice(0,6).map(function(r,i){return '<li><b>'+esc(r[0])+'</b><span>'+r[1]+' · '+r[2]+(i>=mine.length?' · ex.':'')+'</span></li>';}).join('');}
  var tip=$('#sqTip');
  cv.addEventListener('click',function(e){var n=at(e);if(n)select(n);});
  cv.addEventListener('mousemove',function(e){var n=at(e);if(!n){tip.style.display='none';return;}var pr=cv.closest('.bp').getBoundingClientRect();tip.style.display='block';tip.style.left=(e.clientX-pr.left)+'px';tip.style.top=(e.clientY-pr.top)+'px';tip.textContent='№ '+n+' · '+(S.mine[n]?S.mine[n].name:seed[n]?'Claimed':'Free · £10');});
  cv.addEventListener('mouseleave',function(){tip.style.display='none';});
  addEventListener('resize',function(){clearTimeout(draw.t);draw.t=setTimeout(draw,120);});
  D.addEventListener('click',function(e){var b=e.target.closest('[data-sqa]');if(!b)return;var a=b.getAttribute('data-sqa');
    if(a==='lucky'){lucky();if(!b.closest('#pitch'))$('#pitch').scrollIntoView({behavior:'smooth',block:'start'});}if(a==="centre"){var c=15*COLS+30;if(taken(c)){sel=c;lucky();}else select(c);}
    if(a==='find'){var v=+$('#sqFind').value;if(v>=1&&v<=TOTAL)select(v);else toast('Pick a number from 1 to 1,860');}
    if(a==='claim'){var nm=($('#sqN').value||'').trim();if(!nm){$('#sqN').focus();toast('Add a name for the square first');return;}var msg=($('#sqM').value||'').trim(),n=sel;
      modal('<span class="kicker">Square № '+n+'</span><h3 id="mT" style="margin-top:.6rem">£10 to the club</h3><p>On the real site this opens the club\'s secure Stripe page: card, Apple Pay or Google Pay. The money goes straight into Hallam FC\'s bank account.</p><div class="sum">Square № '+n+'\nName: '+esc(nm)+(msg?'\nMessage: '+esc(msg):'')+'</div><button class="btn b-blue full lg" style="margin-top:1.2rem" type="button" data-sqa="pay" data-n="'+n+'" data-nm="'+esc(nm)+'" data-msg="'+esc(msg)+'">Pretend to pay £10</button>');}
    if(a==='pay'){var nn=+b.getAttribute('data-n');S.mine[nn]={name:b.getAttribute('data-nm'),msg:b.getAttribute('data-msg')};save();count();draw();panel();feed();$('#mbox').innerHTML='<button class="x" type="button" data-act="close" aria-label="Close">×</button>'+'<div class="done">'+TICK+'<h3 id="mT" style="padding:0">№ '+nn+' is yours</h3><p>It\'s gold on the pitch now. A receipt and a certificate to print would arrive by email.</p></div>';}
  });
  count();draw();panel();feed();
}

/* ================= page: heritage gallery ================= */
function heritagePage(){var g=$('#gal');if(!g)return;
  function draw(){g.innerHTML=HERITAGE.map(function(h,i){var sp=S.heritage[h.y];return '<button class="mo'+(h.w?' w':'')+'" type="button" data-mo="'+h.y+'" data-r="zoom" data-d="'+(i%3)+'"><span class="art">'+ART.moment(h.k)+'</span><span class="in"><span class="yr">'+(h.y==='GWR'?'Record':h.y)+'</span><h3>'+esc(h.t)+'</h3><span class="who'+(sp?'':' open')+'">'+(sp?'Sponsored by '+esc(sp):'Sponsor this moment · £150 a season')+'</span></span></button>';}).join('');}
  draw();
  g.addEventListener('click',function(e){var b=e.target.closest('[data-mo]');if(!b)return;var y=b.getAttribute('data-mo'),h=HERITAGE.filter(function(x){return x.y===y;})[0],sp=S.heritage[y];
    modal('<div style="border-radius:16px;overflow:hidden;margin:-.4rem 0 1.2rem;aspect-ratio:4/3">'+ART.moment(h.k)+'</div><span class="kicker">'+(y==='GWR'?'Guinness World Records':y)+'</span><h3 id="mT" style="margin-top:.6rem">'+esc(h.t)+'</h3><p>'+esc(h.d)+'</p>'+(sp?'<div class="sum">Sponsored by '+esc(sp)+' <span class="ex">Example</span></div><button class="btn b-line full" style="margin-top:1rem" type="button" data-enquire="Heritage wall waiting list: '+esc(h.t)+'">Join the waiting list</button>':'<div class="sum">£150 a season. Your name or business goes under this moment here, on the timeline, and on the heritage wall in the 1860 Suite.</div><button class="btn b-blue full lg" style="margin-top:1rem" type="button" data-enquire="Heritage wall: '+esc(h.y+' · '+h.t)+' (£150 a season)">Sponsor this moment'+ARR+'</button>'));});
}

/* ================= page: timeline (story) ================= */
function timelinePage(){var t=$('#tlItems');if(!t)return;
  t.innerHTML=HERITAGE.filter(function(h){return h.y!=='GWR';}).map(function(h){var sp=S.heritage[h.y];return '<article class="tli" data-y="'+h.y+'"><span class="mono">'+h.y+'</span><h3>'+esc(h.t)+'</h3><p>'+esc(h.d)+'</p><div class="art" style="aspect-ratio:16/9">'+ART.moment(h.k)+'</div><div class="spons">'+(sp?'<span class="tag">Moment sponsored by '+esc(sp)+'</span>':'<span class="tag ok dot">Available to sponsor</span><a class="link" href="hallam-fc-heritage.html">Put your name here →</a>')+'</div></article>';}).join('');
  var yr=$('#tlYear'),bar=$('#tlBar'),items=$$('.tli',t);
  function upd(){var mid=innerHeight*.45,act=items[0];items.forEach(function(i){if(i.getBoundingClientRect().top<mid)act=i;});items.forEach(function(i){i.classList.toggle('act',i===act);});
    if(yr.textContent!==act.getAttribute('data-y')){yr.style.opacity=0;setTimeout(function(){yr.textContent=act.getAttribute('data-y');yr.style.opacity=1;},150);}
    var r=t.getBoundingClientRect(),p=Math.min(1,Math.max(0,(mid-r.top)/r.height));bar.style.width=(p*100)+'%';}
  addEventListener('scroll',upd,{passive:true});upd();
}

/* ================= page: package builder ================= */
function builderPage(){var L=$('#pkList');if(!L)return;var Q={prog:'none',match:0,ball:0,player:0};
  L.innerHTML=PK.map(function(p){if(p.h)return '<div class="pkh">'+p.h+'</div>';
    if(p.t==='check')return '<label class="pk"><input type="checkbox" data-pk="'+p.id+'"><span><b>'+p.name+'</b><small>'+p.d+'</small></span><span class="pp">'+gbp(p.price)+(p.per?'<small><br>'+p.per+'</small>':'')+'</span></label>';
    if(p.t==='radio')return p.opts.map(function(o){return '<label class="pk"><input type="radio" name="prog" value="'+o[0]+'" data-pk="prog"'+(o[0]==='none'?' checked':'')+'><span><b>'+o[1]+'</b></span><span class="pp">'+(o[2]?gbp(o[2]):'·')+'</span></label>';}).join('');
    return '<div class="pk" style="cursor:default"><span class="qty"><button type="button" data-q="'+p.id+'" data-d="-1" aria-label="One fewer '+p.name+'">−</button><output id="q_'+p.id+'">0</output><button type="button" data-q="'+p.id+'" data-d="1" aria-label="One more '+p.name+'">+</button></span><span><b>'+p.name+'</b><small>'+p.d+'</small></span><span class="pp">'+gbp(p.price)+'<small><br>'+p.per+'</small></span></div>';}).join('');
  function bsk(){var lines=[],tot=0,vat=0,st=0,tix=0;PK.forEach(function(p){if(p.h)return;
      if(p.t==='check'&&Q[p.id]){lines.push([p.name,p.price]);tot+=p.price;if(p.vat){vat+=p.price*.2;tix+=4;}if(p.st)st+=p.st;}
      if(p.t==='qty'&&Q[p.id]){lines.push([Q[p.id]+' × '+p.name,p.price*Q[p.id]]);tot+=p.price*Q[p.id];tix+=p.tix*Q[p.id];}
      if(p.t==='radio'&&Q.prog!=='none'){var o=p.opts.filter(function(x){return x[0]===Q.prog;})[0];lines.push(['Programme: '+o[1].toLowerCase(),o[2]]);tot+=o[2];}});
    var b=$('#pkBasket');
    if(!lines.length){b.innerHTML='<p style="margin-top:.9rem;font-size:.92rem">Tick anything on the left. Your package builds here, with the price and everything you get.</p><p style="margin-top:.7rem;font-size:.86rem;color:#8FA4D3">Not sure where to start? Most local businesses begin with a Bronze board and a match sponsorship: £800 for a whole year on the ground.</p>';return;}
    var perks=[];if(st)perks.push('<b>'+st+'</b> season ticket'+(st>1?'s':''));if(tix)perks.push('<b>'+tix+'</b> matchday entr'+(tix>1?'ies':'y'));if(Q.partner)perks.push('your logo on the <b>home page</b>');if(Q.bronze)perks.push('<b>2</b> hospitality days');
    b.innerHTML='<ul>'+lines.map(function(l){return '<li><span>'+l[0]+'</span><b>'+gbp(l[1])+'</b></li>';}).join('')+(vat?'<li style="color:#8FA4D3"><span>VAT on Club Partner</span><span>'+gbp(vat)+'</span></li>':'')+'</ul><div class="tot"><span>Total</span><b>'+gbp(tot+vat)+'</b></div>'+(perks.length?'<div class="perks">You also get '+perks.join(', ')+'.</div>':'')+'<button class="btn b-white full lg" type="button" data-enquire="Partner package: '+esc(lines.map(function(l){return l[0];}).join(', '))+' = '+gbp(tot+vat)+'">Send this to the club'+ARR+'</button><p style="font-size:.76rem;color:#8FA4D3;margin-top:.7rem">Goes to commercial@hallamfc.co.uk. No payment yet: the club comes back to you.</p>';}
  L.addEventListener('change',function(e){var k=e.target.getAttribute('data-pk');if(!k)return;Q[k]=e.target.type==='radio'?e.target.value:e.target.checked;bsk();});
  L.addEventListener('click',function(e){var q=e.target.closest('[data-q]');if(!q)return;var k=q.getAttribute('data-q');Q[k]=Math.max(0,Math.min(20,Q[k]+(+q.getAttribute('data-d'))));$('#q_'+k).textContent=Q[k];bsk();});
  bsk();
}

/* ================= page: friends calc ================= */
function friendsCalc(){var n=$('#frN');if(!n)return;var a=$('#frA');function u(){$('#frNo').textContent=n.value;$('#frAo').textContent='£'+a.value;$('#frOut').textContent=gbp(n.value*a.value*12);}n.addEventListener('input',u);a.addEventListener('input',u);u();}

/* ================= events + news + fixtures ================= */
function eventsList(){var el=$('#evList');if(!el)return;
  el.innerHTML=EVENTS.map(function(e,i){return '<article class="ev" data-r data-d="'+(i%3)+'"><div class="d">'+e.d+'<b>'+(e.dd||'—')+'</b></div><div><span class="tag'+(e.feature?' blue':'')+'">'+e.tag+'</span><h3 style="margin-top:.7rem">'+esc(e.title)+'</h3><p>'+e.text+'</p></div><div class="side-acts"><button class="btn b-ink sm" type="button" data-remind="'+esc(e.title)+'">Tell me when it\'s announced</button><button class="btn b-line sm" type="button" data-enquire="Event sponsor: '+esc(e.title)+'">Sponsor this'+ARR+'</button><span class="spon">Event sponsor: <b>available</b></span></div></article>';}).join('');}
function newsList(){var el=$('#newsList');if(!el)return;var cat='All';
  function draw(){el.innerHTML=NEWS.filter(function(n){return cat==='All'||n[2]===cat;}).map(function(n){return '<a class="news" href="https://hallamfc.co.uk/news/" target="_blank" rel="noopener"><span class="mono">'+n[0]+'</span><h4>'+esc(n[1])+'</h4><span class="tag t">'+n[2]+'</span></a>';}).join('');}
  var ch=$('#newsChips');if(ch){var cats=['All'];NEWS.forEach(function(n){if(cats.indexOf(n[2])<0)cats.push(n[2]);});ch.innerHTML=cats.map(function(c){return '<button type="button" class="chip'+(c==='All'?' on':'')+'" data-cat="'+c+'">'+c+'</button>';}).join('');
    ch.addEventListener('click',function(e){var b=e.target.closest('[data-cat]');if(!b)return;cat=b.getAttribute('data-cat');$$('.chip',ch).forEach(function(x){x.classList.toggle('on',x===b);});draw();});}
  draw();}
function homeNews(){var el=$('#homeNews');if(!el)return;el.innerHTML=NEWS.slice(0,4).map(function(n){return '<a class="news" href="hallam-fc-news.html"><span class="mono">'+n[0]+'</span><h4>'+esc(n[1])+'</h4><span class="tag t">'+n[2]+'</span></a>';}).join('');}
function table(){var tb=$('#tbl tbody');if(!tb)return;var T=[['Example Town',22,26,51,'wwdwl'],['Example Rovers',22,19,46,'wwwdw'],['Example Athletic',22,15,42,'lwwdw'],['Hallam',22,12,40,'wdwww'],['Example United',22,6,35,'dlwlw'],['Example Wanderers',22,2,31,'ldwdl'],['Example Celtic',22,-4,28,'lldwd']];
  tb.innerHTML=T.map(function(r,i){return '<tr'+(r[0]==='Hallam'?' class="us"':'')+'><td class="num">'+(i+1)+'</td><td>'+r[0]+'</td><td class="r num">'+r[1]+'</td><td class="r num">'+(r[2]>0?'+':'')+r[2]+'</td><td class="r num"><b>'+r[3]+'</b></td><td class="r"><span class="form5">'+r[4].split('').map(function(c){return '<i class="'+c+'">'+c.toUpperCase()+'</i>';}).join('')+'</span></td></tr>';}).join('');}

/* ================= sandygate explorer ================= */
function explorer(){var ex=$('#explorer');if(!ex)return;
  var Z={shed:['The Shed End','A covered terrace behind the goal on the Sandygate Road side. It\'s where the noise comes from, and the rear wall faces one of the busiest roads in Crosspool.','Name it: naming rights available','hallam-fc-boards.html'],
   main:['The Main Stand','250 seats along the touchline: the only seats in a ground that holds 1,665. The best view of the slope.','Back-of-stand boards from £600','hallam-fc-boards.html'],
   nets:['The Cricket Net End','Hallam Cricket Club has shared Sandygate since 1804. The nets behind this goal are why it\'s called the Cricket Net End.','Sponsor the 1804 moment','hallam-fc-heritage.html'],
   suite:['The 1860 Suite','The clubhouse and bar, rebuilt with Roger Bell\'s legacy and reopened in 2012. Now the club\'s community space, available to hire.','Hire the 1860 Suite','hallam-fc-suite.html'],
   pitch:['The pitch','Football has been played on this field since 1860, the oldest football ground in the world according to Guinness World Records.','Own one of its 1,860 squares','hallam-fc-squares.html'],
   gate:['The turnstiles','Every supporter comes in here, past the entrance walls and fencing: prime spots for a Silver board.','Silver boards £1,000','hallam-fc-boards.html']};
  var p=$('#exPanel');
  function show(k){var z=Z[k];$$('#explorer .hot').forEach(function(h){h.classList.toggle('sel',h.getAttribute('data-z')===k);});p.innerHTML='<span class="kicker">Explore</span><h3 style="margin-top:.6rem;font-size:2rem;color:#fff">'+z[0]+'</h3><p style="margin-top:.7rem">'+z[1]+'</p><a class="btn b-white sm" style="margin-top:1.2rem" href="'+z[3]+'">'+z[2]+ARR+'</a>';}
  ex.addEventListener('click',function(e){var h=e.target.closest('[data-z]');if(h)show(h.getAttribute('data-z'));});
  ex.addEventListener('keydown',function(e){var h=e.target.closest('[data-z]');if(h&&(e.key==='Enter'||e.key===' ')){e.preventDefault();show(h.getAttribute('data-z'));}});
  show('pitch');}

/* ================= countdown ================= */
function countdowns(){$$('[data-countdown]').forEach(function(el){var iso=el.getAttribute('data-countdown');if(!iso){el.innerHTML='<div><b>TBC</b><small>Date</small></div><div><b>—</b><small>Hours</small></div><div><b>—</b><small>Mins</small></div>';return;}
  var d=new Date(iso);function t(){var ms=d-new Date();if(ms<0){el.innerHTML='<div><b>Today</b><small>Matchday</small></div>';return;}var s=Math.floor(ms/1000);el.innerHTML=[[Math.floor(s/86400),'Days'],[Math.floor(s%86400/3600),'Hours'],[Math.floor(s%3600/60),'Mins'],[s%60,'Secs']].map(function(x){return '<div><b>'+x[0]+'</b><small>'+x[1]+'</small></div>';}).join('');}t();setInterval(t,1000);});}

/* ================= HQ ================= */
function hq(){var r=$('#hqRaised');if(!r)return;
  r.value=S.fund.raised;$('#hqDonors').value=S.fund.donors;
  $('#hqBoards').innerHTML=BOARDS.filter(function(b){return b.tier!=='name';}).map(function(b){return '<label class="pk" style="grid-template-columns:minmax(0,1fr) auto;padding:.7rem 0"><span><b style="font-size:.92rem">'+esc(b.name)+'</b><small>'+TIERS[b.tier].label+'</small></span><input type="checkbox" data-hqb="'+b.id+'"'+(S.taken[b.id]?' checked':'')+' aria-label="Mark '+esc(b.name)+' as sold"></label>';}).join('');
  $('#hqBoards').addEventListener('change',function(e){var id=e.target.getAttribute('data-hqb');if(!id)return;if(e.target.checked)S.taken[id]=1;else delete S.taken[id];save();toast(e.target.checked?'Marked as sold: it\'s greyed out on the ground map':'Back on sale');});
  D.addEventListener('click',function(e){var a=e.target.closest('[data-hq]');if(!a)return;
    if(a.getAttribute('data-hq')==='save'){S.fund.raised=Math.max(0,+r.value||0);S.fund.donors=Math.max(0,+$('#hqDonors').value||0);S.fund.asof=new Date().toLocaleDateString('en-GB',{day:'numeric',month:'short',year:'numeric'});save();renderFund();toast('Saved: every page now shows '+gbp(S.fund.raised));}
    if(a.getAttribute('data-hq')==='reset'&&confirm('Reset the demo to how it started?')){localStorage.removeItem(KEY);location.reload();}});}

/* ================= boot ================= */
buildChrome();fillArt();renderFund();
$$('[data-interest]').forEach(function(el){el.textContent=S.interest.toLocaleString('en-GB');});
$$('.gfm').forEach(function(a){a.href=GFM;a.target='_blank';a.rel='noopener';});
boardsPage();squaresPage();heritagePage();timelinePage();builderPage();friendsCalc();eventsList();newsList();homeNews();table();explorer();countdowns();hq();
// jump bar: highlight the section in view
(function(){var links=$$('.jump a[href^="#"]');if(!links.length||!('IntersectionObserver' in window))return;var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting)links.forEach(function(l){l.classList.toggle('on',l.getAttribute('href')==='#'+e.target.id);});});},{rootMargin:'-40% 0px -55% 0px'});links.forEach(function(l){var t=$(l.getAttribute('href'));if(t)io.observe(t);});})();
reveal();peek();
})();
