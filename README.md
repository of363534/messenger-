<!DOCTYPE html>
<html lang="bn">
<head>
<script>
window.addEventListener('error',function(e){try{var d=document.getElementById('errbox');if(!d){d=document.createElement('div');d.id='errbox';d.style.cssText='position:fixed;left:0;right:0;bottom:0;z-index:99;background:#300;color:#fff;font:12px monospace;padding:8px;max-height:40%;overflow:auto;white-space:pre-wrap';(document.body||document.documentElement).appendChild(d)}document.title='ERR '+String(e.message).slice(0,60);d.textContent+=String(e.message)+' @'+(e.lineno||'?')+':'+(e.colno||'?')+'\n'}catch(_){}});
</script>

<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>ARCHER AI</title>
<meta name="claude:search" content="ARCHER AI is a voice-talking assistant app with a neon dark interface and a glowing particle orb. You teach it many questions and matching answers at once in its Memory, or add an AI key so it answers any subject live and keeps teaching itself. Talk or type and it replies in text and voice, in Bengali or English. It can also open apps, search, keep a task list and learn from book pages. Similar to a Jarvis-style voice assistant.">
<script>
/*ARCHER_SHELL*/
(function(){
var W=window,errs=[],BASEC=[0,2,2,2,2,1,1,1,3,0,24,0,1,1,1],BASEH=['play.google.com','www.youtube.com','www.facebook.com','m.me','web.whatsapp.com','web.telegram.org','www.instagram.com','www.tiktok.com','mail.google.com','www.google.com','www.bkash.com','nagad.com.bd','www.dutchbanglabank.com','imo.im','wa.me','cdn.jsdelivr.net','api.anthropic.com','api.openai.com','generativelanguage.googleapis.com','api.mymemory.translated.net'];
function G(k){try{return localStorage.getItem(k)}catch(e){return null}}
function P(k,v){try{localStorage.setItem(k,v);return true}catch(e){return false}}
function R(k){try{localStorage.removeItem(k)}catch(e){}}
var PAT=[
/eval\s*\(/g,
/new\s+Function/g,
/WebSocket/g,
/sendBeacon/g,
/XMLHttpRequest/g,
/document\.write/g,
/importScripts/g,
/\bimport\s*\(/g,
/window\.top|\btop\./g,
/parent\./g,
/archer_/g,
/https?:\/\/['"]\s*\+/g,
/EventSource/g,
/serviceWorker/g,
/postMessage/g
];
function log(n){var a=[];try{a=JSON.parse(G('archer_log')||'[]')}catch(e){}a.push({t:Date.now(),n:String(n).slice(0,200)});P('archer_log',JSON.stringify(a.slice(-10)))}
function vet(code){
 if(typeof code!=='string'||code.length<30000||code.length>700000)throw new Error('size');
 if(code.indexOf('ARCHER_SHELL')<0||code.indexOf('id="orb"')<0)throw new Error('core missing');
 var m,re=/https?:\/\/([a-z0-9.\-]+)/gi;
 while((m=re.exec(code))){if(BASEH.indexOf(m[1].toLowerCase())<0)throw new Error('new site: '+m[1])}
 for(var i=0;i<PAT.length;i++){var n=(code.match(PAT[i])||[]).length;if(n>BASEC[i])throw new Error('not allowed: '+PAT[i].source)}
 var sr=/<script>([\s\S]*?)<\/script>/g,c=0;
 while((m=sr.exec(code))){c++;new Function(m[1])}
 if(c<2)throw new Error('scripts missing')}
function rollback(n){var p=G('archer_prev');if(p)P('archer_code',p);else R('archer_code');R('archer_prev');P('archer_try','0');log(n);location.reload()}
function reset(){R('archer_code');R('archer_prev');P('archer_try','0');log('back to the built-in version');location.reload()}
function apply(code,note){vet(code);var prev=G('archer_code')||'';if(!P('archer_code',code))throw new Error('storage full');if(prev)P('archer_prev',prev);else R('archer_prev');P('archer_try','1');log(note);setTimeout(function(){location.reload()},400)}
function info(){var l=[];try{l=JSON.parse(G('archer_log')||'[]')}catch(e){}return{custom:!!G('archer_code'),prev:!!G('archer_prev'),log:l}}
function mount(){
 var c=G('archer_code');
 if(!c||W!==W.top||/[?&#]safe/.test(location.href))return false;
 var t=G('archer_try');
 if(t==='2'){rollback('auto: the last update did not start properly');return true}
 try{vet(c)}catch(e){rollback('auto: stored update rejected ('+e.message+')');return true}
 if(t==='1')P('archer_try','2');
 document.body.innerHTML='';
 var f=document.createElement('iframe');
 f.setAttribute('allow','microphone; autoplay; clipboard-write; screen-wake-lock');
 f.style.cssText='position:fixed;left:0;top:0;width:100%;height:100%;border:0;background:#030807';
 var hook='<script>window.addEventListener("error",function(e){try{top.ARCHER_SHELL.err(String(e.message))}catch(_){}})<\/script>';
 f.srcdoc=c.replace('<head>',function(){return '<head>'+hook});
 document.body.appendChild(f);
 if(t==='1')setTimeout(function(){
  var ok=false;try{var d=f.contentDocument;ok=!errs.length&&!!d.getElementById('orb')&&d.getElementById('art').textContent.length>0}catch(e){}
  if(ok){P('archer_try','0');log('update is running fine')}else rollback('auto: the update had problems ('+(errs[0]||'not ready')+')')},7000);
 return true}
W.ARCHER_SHELL={mount:mount,vet:vet,apply:apply,rollback:rollback,reset:reset,err:function(m){errs.push(String(m).slice(0,120))},info:info};
})();
</script>
<style>
:root{--bg:#030807;--g:#22ff88;--c:#19e6d0;--o:#ff8a2a;--r:#ff3b6b;--t:#d8fff0;color-scheme:dark}
*{box-sizing:border-box;-webkit-tap-highlight-color:transparent}
html,body{margin:0;background:var(--bg);color:var(--t);font-family:system-ui,-apple-system,"Segoe UI",sans-serif}
body{max-width:440px;margin:0 auto;padding:12px 14px 20px;min-height:100vh}
header{display:flex;align-items:center;justify-content:space-between;margin-bottom:10px}
header b{letter-spacing:2px;font-size:13px;margin:0 auto}
#mn{width:38px;height:38px;border-radius:9px;border:1.5px solid var(--g);background:#000;color:var(--g);font-size:19px}
#mic{width:38px;height:38px;border-radius:9px;border:0;background:var(--g);box-shadow:0 0 14px var(--g);font-size:18px}
#mic.on{background:var(--r);box-shadow:0 0 16px var(--r)}
.box{border:1.5px solid var(--g);border-radius:12px;padding:10px 12px;box-shadow:0 0 12px #22ff8850 inset,0 0 8px #22ff8840}
.box h6,.row h6{margin:0 0 6px;font-size:10px;letter-spacing:1.5px;color:var(--g)}
.tr{display:flex;gap:10px;font-size:13px;line-height:1.45;height:92px}
.tr>div{flex:1;overflow-y:auto}.tr small{display:block;font-size:9px;letter-spacing:1px;color:var(--g);font-weight:800;margin-bottom:3px}
.tr>div:last-child{text-align:right}
.stage{position:relative;height:250px;margin-top:6px}
.stage svg{position:absolute;left:0;top:0;width:100%;height:100%}
.nodes{position:absolute;left:0;top:14px;width:112px;display:flex;flex-direction:column;gap:14px}
.nodes button{height:36px;border-radius:20px;background:#000;color:#fff;font-weight:800;font-size:10px;letter-spacing:1px;display:flex;align-items:center;gap:7px;padding:0 8px;border:1.5px solid}
.nodes i{width:20px;height:20px;border-radius:50%;border:2px solid;display:block;flex:none}
#orb{position:absolute;right:-6px;top:0;width:250px;height:250px}
#st{position:absolute;right:62px;top:182px;font-size:9px;letter-spacing:2px;color:var(--g);font-weight:800}
#ctl{display:flex;gap:8px;margin:0 0 0 30px}
#vm{height:32px;padding:0 14px;border-radius:18px;border:1.5px solid var(--g);background:#000;color:#fff;font-weight:800;font-size:10px;letter-spacing:1px}
#vm.on{background:var(--g);color:#000;box-shadow:0 0 14px var(--g)}#vm.on span::before{content:'● '}
#tmb{height:32px;padding:0 12px;border-radius:18px;border:1.5px solid var(--o);background:#000;color:#fff;font-weight:800;font-size:10px;letter-spacing:1px}#tmb.on{background:var(--o);color:#000;box-shadow:0 0 14px var(--o)}
#stop{margin:0;height:32px;padding:0 18px;border-radius:18px;border:1.5px solid var(--r);background:#000;color:#fff;font-weight:800;font-size:10px;letter-spacing:1px}
.cbar{display:flex;gap:8px;margin-top:14px}
.cbar input{flex:1;min-width:0;padding:12px 14px;border-radius:22px;border:1.5px solid var(--g);background:#000;color:#fff;font-size:15px;outline:none;box-shadow:0 0 10px #22ff8830}
.cbar input:focus{box-shadow:0 0 14px #22ff88aa}
.cbar #bk{background:#000;border:1.5px solid var(--g);font-size:17px}
.cbar button{width:46px;border-radius:50%;border:0;background:var(--g);color:#000;font-size:18px;font-weight:800}
.lbtn{width:100%;margin-top:10px;padding:13px;border-radius:14px;border:1.5px solid var(--o);background:#1a0f05;color:#fff;font-weight:800;font-size:14px}
@media(min-width:760px){#sheet{align-items:center}#panel{border-radius:18px;max-height:86vh;max-width:560px}}
@media(min-width:900px){
 body{max-width:1000px;display:grid;grid-template-columns:1fr 412px;grid-template-areas:"hd hd" "tr st" "cb st" "lc sp" "rw rw";column-gap:28px;align-content:start;padding-top:22px}
 header{grid-area:hd}.box{grid-area:tr}.stage{grid-area:st}.cbar{grid-area:cb;align-self:start}#lc{grid-area:lc}#ctl{grid-area:sp;justify-self:start}.row{grid-area:rw}
 .tr{height:190px}
}
.mh{color:var(--c);font-size:12px;letter-spacing:1px;margin:18px 0 6px;font-weight:800}
.mr{font-size:13px;line-height:1.55;padding:7px 0;border-bottom:1px solid #12382b}.mr b{color:var(--g)}.mr i{font-style:normal;color:#9fd}
.chip{display:inline-block;margin:5px 5px 0 0;padding:8px 12px;border-radius:16px;border:1.5px solid var(--o);background:#000;color:#fff;font-size:12px;font-weight:700}
.row{display:flex;gap:10px;margin-top:14px}.row>*{flex:1;min-width:0}
.hl div{font-size:11px;font-weight:700;border-left:2px solid var(--c);padding-left:6px;margin:8px 0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.tk{border:1.5px solid #4a6;border-radius:12px;padding:10px;cursor:pointer}
.bar{height:3px;background:#234;margin:6px 0 10px;border-radius:3px}.bar i{display:block;height:3px;background:var(--c);width:0;border-radius:3px;transition:width .4s}
.tk .i{font-size:11px;font-weight:700;margin:7px 0}.d{text-decoration:line-through;opacity:.5}
.dim{font-size:11px;opacity:.6}
p.fold,.mr.fold{position:relative;cursor:pointer}
p.fold{display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;padding-right:28px}
p.fold.o{white-space:normal;overflow:visible}
p.fold::after,.mr.fold::after{content:'^';position:absolute;right:4px;top:0;width:22px;text-align:center;font-size:15px;font-weight:800;line-height:1.3;color:var(--g);transition:transform .2s}
p.fold.o::after,.mr.fold.o::after{transform:rotate(180deg)}
.mr.fold b{padding-right:28px}
.mr.fold:not(.o) i,.mr.fold:not(.o) br{display:none}
#sheet{position:fixed;inset:0;background:#000d;display:none;align-items:flex-end;z-index:9}
#sheet.show{display:flex}
#panel{width:100%;max-width:440px;margin:0 auto;max-height:82vh;overflow:auto;background:#06110d;border:1.5px solid var(--g);border-radius:18px 18px 0 0;padding:16px 16px 24px}
#panel h3{margin:0 0 10px;font-size:13px;letter-spacing:2px;color:var(--g)}
#panel p{font-size:13px;line-height:1.5;margin:6px 0}
#panel input,#panel select,#panel textarea,#panel .s{width:100%;padding:11px;border-radius:10px;border:1.5px solid var(--g);background:#000;color:#fff;font-size:14px;margin:6px 0}
#panel .s{background:var(--g);color:#000;font-weight:800;border:0}
.f{display:flex;gap:6px;align-items:flex-start}#panel textarea{min-height:110px;font-family:inherit;resize:vertical}.f input{flex:1}.f button{width:44px;height:42px;border-radius:10px;border:1.5px solid var(--g);background:#000;font-size:16px;flex:none}.f button.on{background:var(--r)}
.qa{border:1px solid #1c5;border-radius:10px;padding:8px 10px;margin:8px 0;font-size:13px;position:relative;padding-right:34px}
.qa b{color:var(--c)}.qa u{position:absolute;right:10px;top:8px;text-decoration:none;color:var(--r);font-size:16px;cursor:pointer}
.m{padding:7px 10px;border-radius:10px;margin:6px 0;font-size:13px;background:#0b2a20;max-width:88%}.m.u{margin-left:auto;background:#10303a}
#mon{height:32px;padding:0 10px;border-radius:18px;border:1.5px solid var(--c);background:#000;color:#fff;font-size:13px}
#ctl{flex-wrap:wrap}
#monbox,#monbox *{user-select:none;-webkit-user-select:none;-webkit-touch-callout:none}
#monbox *{pointer-events:none}

/* ===== চ্যাট স্ক্রিন (প্রথম পর্দা) ===== */
#chv{position:fixed;left:0;right:0;top:0;bottom:0;z-index:5;display:flex;flex-direction:column;background:radial-gradient(120% 55% at 50% 0%,#0c3023 0%,#030807 62%);color:var(--t);padding:env(safe-area-inset-top,0px) 0 env(safe-area-inset-bottom,0px)}
#chv .in{width:100%;max-width:440px;margin:0 auto;display:flex;flex-direction:column;flex:1;min-height:0;padding:0 14px}
#chh{display:flex;align-items:center;gap:8px;padding:10px 0 4px}#chh .sp{flex:1}
.cbtn{width:38px;height:38px;border-radius:50%;border:1.5px solid var(--g);background:#000;color:var(--g);display:flex;align-items:center;justify-content:center;box-shadow:0 0 12px #22ff8840;padding:0;flex:none}
#chpro{height:34px;padding:0 13px;border-radius:18px;border:1.5px solid #22ff8877;background:#06251a;color:var(--g);font-weight:800;font-size:12px;letter-spacing:1px;box-shadow:0 0 10px #22ff8840;display:flex;align-items:center;gap:6px}
#chm{flex:1;min-height:0;overflow-y:auto;padding:6px 0 10px;display:flex;flex-direction:column;gap:9px}
#chv:not(.hasmsg) #chm::before{content:'ARCHER AI';margin:auto;font-size:17px;font-weight:800;letter-spacing:5px;color:#22ff8838;text-shadow:0 0 16px #22ff8870}
.cb{font-size:13px;line-height:1.5;white-space:pre-wrap;word-break:break-word;max-width:90%}
.cb.u{align-self:flex-end;background:#0e3a2a;border:1px solid #22ff8860;border-radius:14px 14px 4px 14px;padding:7px 12px;color:#eafff6}
.cb.a{align-self:flex-start;color:var(--t)}
.cb.wait{opacity:.6;animation:chp 1s infinite}@keyframes chp{50%{opacity:.25}}
#chs{display:flex;flex-direction:column;gap:0;padding:0 4px 8px}#chv.hasmsg #chs{display:none}
#chs button{display:flex;align-items:center;gap:12px;background:none;border:0;color:#b8d9cb;font-size:13px;font-weight:700;padding:8px 0;text-align:left}
#chs svg{flex:none;color:var(--g)}
#chst{height:14px;font-size:9px;letter-spacing:2px;color:var(--g);font-weight:800;text-align:center}
#chbar{display:flex;align-items:center;gap:4px;background:#07130e;border:1.5px solid var(--g);border-radius:24px;padding:5px;box-shadow:0 0 10px #22ff8840;margin:2px 0 8px}
#chbar input{flex:1;min-width:0;background:none;border:0;outline:none;color:#fff;font-size:14px;padding:6px 4px}
#chbar .ib{width:32px;height:32px;border-radius:50%;border:0;background:none;color:var(--g);display:flex;align-items:center;justify-content:center;padding:0;flex:none}
#chmic.on{color:var(--r)}
#chgo{width:34px;height:34px;border-radius:50%;border:0;background:var(--g);box-shadow:0 0 10px var(--g);display:flex;align-items:center;justify-content:center;padding:0;flex:none}
#chback{height:38px;padding:0 12px;border-radius:19px;border:1.5px solid var(--g);background:#000;color:var(--g);font-weight:800;font-size:12px;display:flex;align-items:center;gap:6px;flex:none;margin-left:8px;box-shadow:0 0 10px #22ff8840}
.cbar #bk2{background:#000;border:1.5px solid var(--g);font-size:17px}
header b{cursor:pointer}
</style>
</head>
<body>
<header><button id="mn" aria-label="menu">☰</button><button id="chback"><span>💬</span><span data-k="chBack"></span></button><b>ARCHER AI</b><button id="mic" aria-label="mic">🎤</button></header>

<div class="box"><h6 data-k="tr"></h6>
<div class="tr"><div><small data-k="ar"></small><span id="art"></span></div><div><small data-k="you"></small><span id="yot">…</span></div></div></div>

<div class="stage">
<svg viewBox="0 0 360 250" preserveAspectRatio="none" fill="none" stroke-width="2.5">
<path d="M112 32 H140 Q150 32 150 46 L150 100 Q150 112 165 112 H200" stroke="#19e6d0"/>
<path d="M112 82 H138 Q148 82 148 94 L148 106 Q148 116 165 116 H200" stroke="#ff8a2a"/>
<path d="M112 132 H138 Q148 132 148 122 L148 120 Q148 118 165 118 H200" stroke="#fff"/>
<path d="M112 182 H140 Q150 182 150 170 L150 134 Q150 122 165 122 H200" stroke="#22ff88"/>
</svg>
<div class="nodes">
<button data-p="memory" style="border-color:var(--c)"><i style="border-color:var(--c)"></i><span data-k="mem"></span></button>
<button data-p="chat" style="border-color:var(--o)"><i style="border-color:var(--o)"></i><span data-k="chat"></span></button>
<button data-p="soul" style="border-color:#ddd"><i style="border-color:#ddd"></i><span data-k="soul"></span></button>
<button data-p="settings" style="border-color:var(--g)"><i style="border-color:var(--g)"></i><span data-k="set"></span></button>
</div>
<canvas id="orb" width="500" height="500"></canvas>
<div id="st"></div>
</div>
<div id="ctl"><button id="stop">■ &nbsp;<span data-k="stop"></span></button><button id="vm"><span data-k="vm"></span></button><button id="tmb"></button><button id="mon" aria-label="monitor">👁</button></div>

<div class="cbar"><button id="bk" aria-label="book">📷</button><button id="bk2" aria-label="photo edit">🖼</button><input id="mi" type="text" enterkeyhint="send" autocomplete="off"><button id="ms" aria-label="send">➤</button></div>

<div id="lc"></div>

<div class="row">
<div class="hl"><h6 data-k="saved"></h6><div id="hl"></div></div>
<div class="tk" id="tk"><h6><span data-k="tasks"></span> <span id="tl"></span></h6><div class="bar"><i id="pb"></i></div><div id="tlist"></div></div>
</div>

<div id="chv"><div class="in">
<div id="chh"><button class="cbtn" id="chmn" aria-label="menu"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 8h16M4 15h10"/></svg></button><button id="chpro"><span>✦</span><span data-k="chPro"></span></button><span class="sp"></span><button class="cbtn" id="chnew" aria-label="new chat"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3a9 9 0 1 0 5 16.5L21 21l-1.5-4A9 9 0 0 0 12 3z"/></svg></button></div>
<div id="chm"></div>
<div id="chs">
<button id="chs1"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 9l10-5 10 5-10 5z"/><path d="M6 11v5c0 1.5 3 3 6 3s6-1.5 6-3v-5"/></svg><span data-k="chS1"></span></button>
<button id="chs2"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="3"/><circle cx="12" cy="12" r="3.5"/></svg><span data-k="chS2"></span></button>
<button id="chs3"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12l4 4 10-10"/></svg><span data-k="chS3"></span></button>
<button id="chs4"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="16" rx="3"/><circle cx="9" cy="10" r="1.6"/><path d="M21 16l-5-5-8 9"/></svg><span data-k="chS4"></span></button>
</div>
<div id="chst"></div>
<div id="chbar"><button class="ib" id="chpl" aria-label="add"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 5v14M5 12h14"/></svg></button><input id="chi" type="text" enterkeyhint="send" autocomplete="off"><button class="ib" id="chmic" aria-label="mic"><svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="3" width="6" height="12" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/></svg></button><button id="chgo" data-m="wave"></button></div>
</div></div>

<div id="sheet"><div id="panel"></div></div>

<script>
(function(){document.title='M0';var __m=window.ARCHER_SHELL&&window.ARCHER_SHELL.mount();document.title='M1:'+(__m?'mount':'go');if(__m)return;
const SRC=('<!DOCTYPE html>\n'+document.documentElement.outerHTML).replace(/<script>window\.addEventListener\("error"[\s\S]*?<\/script>/,'');
const SH=()=>{try{return window.top.ARCHER_SHELL}catch(e){return null}};
const $=id=>document.getElementById(id);
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const S={get(k,d){try{const v=localStorage.getItem(k);return v?JSON.parse(v):d}catch(e){return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};

/* ===== ভাষা / Language ===== */
document.title+=' T';
const T={
bn:{tr:'ট্রান্সক্রিপ্ট',ar:'আর্চার',you:'আপনি',mem:'মেমরি',chat:'চ্যাট',soul:'সোল',set:'সেটিংস',stop:'থামান',saved:'শেখানো প্রশ্ন',tasks:'আজকের কাজ',left:'বাকি',
idle:'অপেক্ষা',listening:'শুনছি',speaking:'বলছি',hello:'আমি আর্চার। মেমরিতে প্রশ্ন ও উত্তর শেখান, তারপর আমাকে জিজ্ঞেস করুন।',
noMic:'এই ব্রাউজারে ভয়েস ইনপুট নেই। চ্যাটে লিখে জিজ্ঞেস করুন।',noSaved:'এখনও কিছু শেখানো হয়নি',noTasks:'কোনো কাজ নেই',
q:'প্রশ্ন',a:'উত্তর',save:'সেভ করুন',clear:'সব মুছুন',teach:'নতুন প্রশ্ন–উত্তর শেখান',opening:'খুলছি:',vm:'কথোপকথন',vmHi:'বলুন, আমি শুনছি।',vmBye:'ঠিক আছে, কথোপকথন বন্ধ করলাম।',vmEnd:'কিছু শুনতে পাইনি, তাই কথোপকথন বন্ধ করলাম।',vmDenied:'মাইকের অনুমতি দেওয়া হয়নি।',bkT:'বই থেকে শেখা',bkD:'বইয়ের পাতার ছবি তুলুন বা বাছুন। আমি লেখা পড়ে নেব, আপনি ঠিক করে সেভ করুন। তারপর ওই বিষয়ে প্রশ্ন করলে বই থেকে সবচেয়ে মিলে যাওয়া অংশ খুঁজে উত্তর দেব।',bkName:'বইয়ের নাম বা বিষয় (যেমন Trading)',bkPhoto:'📷 ছবি তুলুন বা বাছুন',bkNet:'ছবি পড়তে প্রথমবার ইন্টারনেট লাগে',bkText:'পড়া লেখা (দরকারে ঠিক করুন, বা সরাসরি পেস্ট করুন)',bkSave:'বই থেকে শিখুন',bkSaved:'টি অংশ শেখা হয়েছে',bkList:'শেখা বই',bkNone:'এখনও কোনো বই শেখানো হয়নি',bkRead:'পড়ছি',bkErr:'ছবি পড়া যায়নি। ইন্টারনেট ও ছবির স্পষ্টতা দেখুন, অথবা লেখা সরাসরি পেস্ট করুন।',bkParts:'অংশ',bkEmpty:'লেখা খালি আছে',vlang:'ভয়েস শোনার ভাষা',vui:'অ্যাপের ভাষা অনুযায়ী',noCall:'কম্পিউটারে ফোন কল করা যায় না। ফোনে ব্যবহার করুন।',lockhint:'পিন দিয়ে লক করলে অন্য কেউ শেখানো প্রশ্ন–উত্তর মুছতে বা বদলাতে পারবে না।',pinPh:'পিন (কমপক্ষে ৪টি সংখ্যা)',setpin:'পিন দিয়ে লক করুন',unlock:'আনলক করুন',locked:'🔒 লক করা আছে। দেখা, খোঁজা ও ব্যাকআপ নেওয়া যাবে। মুছতে, বদলাতে বা নতুন শেখাতে পিন লাগবে।',opened:'🔓 আনলক আছে। প্যানেল বন্ধ করলে আবার লক হবে।',rmpin:'লক সরিয়ে দিন',wrong:'ভুল পিন',pinShort:'কমপক্ষে ৪টি অক্ষর দিন',pinSet:'লক চালু হয়েছে। পিনটা লিখে রাখুন।',total:'মোট শেখানো উত্তর',search:'খুঁজুন…',exp:'ব্যাকআপ নিন',imp:'ফাইল থেকে ঢোকান',sure:'নিশ্চিত? আবার চাপুন',imported:'টি যোগ হয়েছে',fmt:'ফাইলের নিয়ম: প্রতি লাইনে  প্রশ্ন১ | প্রশ্ন২ => উত্তর  (অথবা JSON ফাইল)',
hint:'প্রতি লাইনে একটি করে প্রশ্ন লিখুন। উত্তরের ঘরেও প্রতি লাইনে একটি করে উত্তর লিখুন। ১ম প্রশ্নের উত্তর ১ম লাইনে, ২য় প্রশ্নের উত্তর ২য় লাইনে, এভাবে মিলবে। উত্তর মাত্র একটা লিখলে সব প্রশ্নের একই উত্তর হবে।',
mode:'শেখানোর নিয়ম',mPair:'লাইন ধরে মেলান (১ম প্রশ্ন → ১ম উত্তর)',mShare:'সব প্রশ্নের একটাই উত্তর (পুরো লেখা এক উত্তর)',
mism:'প্রশ্ন {q}টি কিন্তু উত্তর {a}টি। দুটোর সংখ্যা সমান করুন (বা উত্তর একটাই দিন)।',
variants:'টি প্রশ্ন',empty:'প্রশ্ন ও উত্তর দুটোই লিখুন',done:'শেখা হয়েছে',
alT:'এআই দিয়ে অটো শেখা',alD:'Gemini, ChatGPT (OpenAI) বা Claude (Anthropic)-র API key দিন (ChatGPT Plus সাবস্ক্রিপশন আর API আলাদা জিনিস, API-র জন্য আলাদা অ্যাকাউন্ট ও টাকা লাগে), বিষয় লিখুন। যে এআই বাছবেন শুধু সেটাই কাজ করবে। আর্চার ওই এআইকে বারবার প্রশ্ন–উত্তর বানাতে বলে নিজের মেমরিতে সেভ করবে এবং আপনি বন্ধ না করা পর্যন্ত শিখতেই থাকবে। শেখার সময় স্ক্রিন চালু রাখুন, ইন্টারনেট লাগবে। ChatGPT-র API টাকা কাটে, তাই কাজ শেষ হলে বন্ধ করুন। key শুধু এই ফোনেই থাকে, key সহ ফাইল কাউকে পাঠাবেন না। শেখা শেষে মেমরিতে দেখে ভুল উত্তর মুছে দিন।',alKey:'Gemini API key ১',alKey2:'Gemini API key ২ (ইচ্ছা হলে)',alKey3:'Gemini API key ৩ (ইচ্ছা হলে)',alKey4:'Gemini API key ৪ (ইচ্ছা হলে)',alKey5:'Gemini API key ৫ (ইচ্ছা হলে)',alKey6:'Gemini API key ৬ (ইচ্ছা হলে)',alModel:'Gemini মডেলের নাম (ভুল এলে বদলান)',alKeyO:'ChatGPT (OpenAI) API key',alModelO:'ChatGPT মডেলের নাম (ভুল এলে বদলান)',alProv:'কোন এআই দিয়ে শেখাবে',alPB:'দুটোই একসাথে (দ্রুত)',alMode:'শেখার ধরন',alMc:'কথোপকথন শেখা (একদম বেসিক থেকে, মালিককে খুশি রাখার মতো)',alMk:'জ্ঞান ও নানা বিষয়',alProg:'কথোপকথনের পাঠ এ পর্যন্ত শেখা: {n}টি। আবার শুরু করলে পরের পাঠ থেকে শিখবে, আগে যা শিখেছে তা বাদ দিয়ে।',alTopic:'বিষয় (খালি রাখলে নিজেই নানা বিষয় বেছে নেবে)',alMin:'কত মিনিট শিখবে',alStart:'শেখা শুরু',alStop:'বন্ধ করুন',alRun:'শিখছি… শিখেছি: {n}টি। চলছে: {s}। থামাতে "বন্ধ করুন" চাপুন',alDone:'শেখা শেষ। মোট নতুন শেখা: {n}টি',alNeed:'বাছা এআই-র API key দিন',alErr:'সমস্যা: ',alLock:'আগে মেমরি খুলে পিন দিয়ে আনলক করুন, তারপর এখানে আসুন।',
lvH:'⚡ লাইভ এআই ও নিজে নিজে আপডেট',lvK:'ওপরে API key বসালেই এখানেই সেভ হয়ে যাবে।',lvL:'লাইভ এআই উত্তর: শেখানো না থাকলে এআই-কে জিজ্ঞেস করে যেকোনো বিষয়ে উত্তর দেবে',lvS:'এআই-র উত্তর নিজে মেমরিতে সেভ করবে (সময়, আবহাওয়ার মতো বদলানো প্রশ্ন বাদে), তাই নিজেকে আপডেট করতে থাকবে',lvB:'প্রতিদিন ৩ বার নিজেকে আপডেট করবে: সকালে (১২টার আগে), দুপুর-বিকালে (১২–৬টা) ও সন্ধ্যা-রাতে (৬টার পর), প্রতিবার ৫ মিনিট। আগে যা শিখেছে সেখান থেকে কৌতূহলী হয়ে নতুন প্রশ্ন তুলে এআই-র কাছে জানবে। অ্যাপ খোলা থাকলে তবেই চলবে। ChatGPT হলে টাকা কাটে',think:'ভাবছি…',aiErr:'এআই থেকে উত্তর আনা যায়নি: ',lvD:'আজ নিজেকে আপডেট হয়েছে: {n}/৩ বার',alKeyC:'Claude (Anthropic) API key',alModelC:'Claude মডেলের নাম (ভুল এলে বদলান)',siNeedC:'নিজেকে উন্নত করার কাজ সবসময় Claude করে, তাই আগে Claude API key দিন',siH:'🧬 নিজেকে উন্নত করা (এআই-কে নিজের পুরো কোড দেখানো)',siD:'আর্চার নিজের পুরো কোড Claude-কে দেখিয়ে জিজ্ঞেস করে, কী করলে সে আরও ভালো হবে। এই কাজ সবসময় Claude করে (Gemini বা ChatGPT নয়, কারণ কোডিংয়ে Claude ভালো), তাই Claude API key লাগবে। Claude ছোট ছোট বদল প্রস্তাব করে। আপনি প্রয়োগ করলে আর্চার নতুন কোড নিয়ে নিজেকে আবার চালু করে। নতুন সংস্করণ ঠিকমতো না চললে ৭ সেকেন্ড পরে নিজে আগেরটায় ফিরে যায়। নতুন কোডে অজানা ওয়েবসাইট বা বিপজ্জনক কোড থাকলে সেটা নেওয়াই হয় না। তবু এআই-র লেখা কোড ভুল করতে পারে, তাই নিজে দেখে প্রয়োগ করাই ভালো। ব্রাউজারের ডেটা মুছলে আপডেট করা সংস্করণও মুছে মূল ফাইলে ফিরে যাবে।',siA:'এআই-র প্রস্তাব আমাকে জিজ্ঞেস না করেই নিজে প্রয়োগ করবে (ঝুঁকি বেশি, বন্ধ রাখাই ভালো)',siDy:'দিনে ৩ বারের আপডেটের সময় নিজেকে উন্নত করার প্রস্তাবও আনবে',siNow:'এখনই Claude-কে জিজ্ঞেস করুন: কী করলে আমি আরও ভালো হব?',siP:'নতুন প্রস্তাব',siApply:'প্রয়োগ করুন ও নিজেকে আবার চালু করুন',siRej:'বাতিল করুন',siBack:'আগের সংস্করণে ফিরুন',siReset:'একদম মূল ফাইলের সংস্করণে ফিরুন',siVer:'এখন চলছে: ',siCust:'আপডেট করা সংস্করণ',siBuilt:'মূল ফাইলের সংস্করণ',siOk:'প্রস্তাব তৈরি হয়েছে, ওপরে দেখুন।',siBusy:'এআই-কে পুরো কোড দেখাচ্ছি, ১ মিনিট মতো লাগতে পারে…',siBanner:'⬆ আর্চার নিজেকে উন্নত করার একটা প্রস্তাব তৈরি করেছে। দেখুন',tm0:'অনুবাদ',tm1:'বাংলা→ENGLISH',tm2:'ENGLISH→বাংলা',tm3:'অটো অনুবাদ',tmNeed:'অনুবাদ করা যায়নি। ইন্টারনেট দেখুন।',alMw:'কৌতূহল: নিজে প্রশ্ন তুলে দুনিয়ার সব বিষয়ে শেখা (এটা করলে কী হয়, ওটা করলে কী হয় সহ)',
ctT:'যোগাযোগ নম্বর (কলের জন্য)',ctD:'নাম ও নম্বর সেভ করুন। একাধিক নাম কমা দিয়ে লিখতে পারেন (যেমন: আম্মু, মা)। তারপর বলুন "আম্মুকে কল করো" বা "হোয়াটসঅ্যাপে আম্মুকে খোলো"। বাংলাদেশের নম্বর হলে 01 দিয়ে লিখলেই চলবে।',ctName:'নাম (যেমন: আম্মু, মা)',ctNum:'নম্বর',ctNone:'এখনও কোনো নম্বর সেভ নেই',ctBad:'নাম ও ঠিক নম্বর দিন',ctWa:'হোয়াটসঅ্যাপে {n} এর চ্যাট খুলছি। কল করতে চ্যাটের ওপরের কল আইকন চাপুন।',
typeHere:'এখানে লিখুন…',send:'পাঠান',lang:'ভাষা',voiceOut:'ভয়েস উত্তর',on:'চালু',off:'বন্ধ',soulD:'কোনো প্রশ্নের উত্তর শেখানো না থাকলে আমি যা বলব:',
fb:'এই প্রশ্নের উত্তর আমাকে শেখানো হয়নি। মেমরিতে গিয়ে শেখান।',newTask:'নতুন কাজ',add:'যোগ করুন',ok:'সেভ হয়েছে',count:'টি'},
en:{tr:'TRANSCRIPT',ar:'ARCHER',you:'YOU',mem:'MEMORY',chat:'CHAT',soul:'SOUL',set:'SETTINGS',stop:'STOP',saved:'TAUGHT QUESTIONS',tasks:'TODAY TASKS',left:'left',
idle:'IDLE',listening:'LISTENING',speaking:'SPEAKING',hello:'I am Archer. Teach me questions and answers in Memory, then ask me.',
noMic:'Voice input is not available in this browser. Type in Chat instead.',noSaved:'Nothing taught yet',noTasks:'No tasks',
q:'Question',a:'Answer',save:'Save',clear:'Delete all',teach:'Teach a new question and answer',opening:'Opening',vm:'CONVERSATION',vmHi:'Go ahead, I am listening.',vmBye:'Okay, conversation stopped.',vmEnd:'I heard nothing, so I stopped the conversation.',vmDenied:'Microphone permission was not given.',bkT:'Learn from a book',bkD:'Take or choose a photo of a book page. I read the text, you fix it and save. Then when you ask about that topic I find the best matching part of the book and answer.',bkName:'Book name or topic (e.g. Trading)',bkPhoto:'📷 Take or choose a photo',bkNet:'Reading photos needs internet the first time',bkText:'Text read (edit if needed, or paste text directly)',bkSave:'Learn from this',bkSaved:' parts learned',bkList:'Books learned',bkNone:'No book taught yet',bkRead:'Reading',bkErr:'Could not read the photo. Check internet and photo clarity, or paste the text directly.',bkParts:'parts',bkEmpty:'The text is empty',vlang:'Voice listening language',vui:'Same as app language',noCall:'Phone calls are not available on a computer. Use it on a phone.',lockhint:'Lock with a PIN so nobody else can delete or change the taught questions and answers.',pinPh:'PIN (at least 4 digits)',setpin:'Lock with PIN',unlock:'Unlock',locked:'🔒 Locked. You can view, search and back up. A PIN is needed to delete, change or teach.',opened:'🔓 Unlocked. It locks again when you close this panel.',rmpin:'Remove lock',wrong:'Wrong PIN',pinShort:'Enter at least 4 characters',pinSet:'Lock is on. Write the PIN down.',total:'Total answers taught',search:'Search…',exp:'Backup (export)',imp:'Import from file',sure:'Sure? Tap again',imported:' added',fmt:'File format: one line each:  question1 | question2 => answer  (or a JSON file)',
hint:'Write one question per line. In the answer box also write one answer per line. The 1st question gets the 1st line, the 2nd question gets the 2nd line, and so on. If you write only one answer, every question shares it.',
mode:'Teaching mode',mPair:'Match line by line (1st question → 1st answer)',mShare:'One answer for all questions (whole text is one answer)',
mism:'{q} questions but {a} answers. Make the counts equal (or give just one answer).',
variants:' questions',empty:'Please enter both a question and an answer',done:'Learned',
alT:'Auto-learn with AI',alD:'Enter a Gemini, ChatGPT (OpenAI) or Claude (Anthropic) API key (a ChatGPT Plus subscription is not the same as API access, the API needs its own account and billing), write a topic. Only the AI you choose is used. Archer keeps asking that AI for questions and answers and saves them in its own Memory and keeps learning until you stop it. Keep the screen on and stay online. The ChatGPT API charges money, so stop it when done. The key stays only on this phone, do not send the file with the key to anyone. When done, check Memory and delete wrong answers.',alKey:'Gemini API key 1',alKey2:'Gemini API key 2 (optional)',alKey3:'Gemini API key 3 (optional)',alKey4:'Gemini API key 4 (optional)',alKey5:'Gemini API key 5 (optional)',alKey6:'Gemini API key 6 (optional)',alModel:'Gemini model name (change if it errors)',alKeyO:'ChatGPT (OpenAI) API key',alModelO:'ChatGPT model name (change if it errors)',alProv:'Which AI to learn from',alPB:'Both together (faster)',alMode:'Learning type',alMc:'Conversation (from the very basics, to keep my owner happy)',alMk:'Knowledge and many topics',alProg:'Conversation lessons learned so far: {n}. Next time it continues from the next lesson and skips what it already learned.',alTopic:'Topic (leave empty and it picks many topics itself)',alMin:'How many minutes',alStart:'Start learning',alStop:'Stop',alRun:'Learning… learned: {n}. Running: {s}. Tap Stop to end',alDone:'Done. New items learned: {n}',alNeed:'Enter the API key for the chosen AI',alErr:'Problem: ',alLock:'First open Memory and unlock with your PIN, then come back here.',
lvH:'⚡ Live AI and self-update',lvK:'Enter the API key above, it saves right here.',lvL:'Live AI answers: if not taught, it asks the AI and answers on any subject',lvS:'Save AI answers to Memory by itself (except changing things like time or weather), so it keeps updating itself',lvB:'It updates itself 3 times every day: morning (before 12), afternoon (12 to 6) and evening (after 6), 5 minutes each. It stays curious and builds new questions from what it already knows and asks the AI. It only runs while the app is open. ChatGPT charges money',think:'Thinking…',aiErr:'Could not get an AI answer: ',lvD:'Self-updates done today: {n}/3',alKeyC:'Claude (Anthropic) API key',alModelC:'Claude model name (change if it errors)',siNeedC:'Self-improvement is always done by Claude, so enter the Claude API key first',siH:'🧬 Improve itself (shows its full code to the AI)',siD:'Archer shows its complete code to Claude and asks what would make it better. This job is always done by Claude (never Gemini or ChatGPT, because Claude codes better), so a Claude API key is needed. Claude proposes small changes. When you apply them, Archer takes the new code and restarts itself. If the new version does not run properly it goes back to the old one after 7 seconds. New code that talks to unknown websites or uses dangerous code is refused. Still, AI-written code can be wrong, so it is best to review before applying. Clearing the browser data removes the updated version and returns to the original file.',siA:'Apply the AI proposals by itself without asking me (higher risk, better to keep off)',siDy:'Also bring a self-improvement proposal during the 3 daily updates',siNow:'Ask Claude now: what would make me better?',siP:'New proposal',siApply:'Apply and restart itself',siRej:'Dismiss',siBack:'Go back to the previous version',siReset:'Go back to the original file version',siVer:'Running now: ',siCust:'updated version',siBuilt:'original file version',siOk:'Proposal ready, see above.',siBusy:'Showing the full code to the AI, this can take about a minute…',siBanner:'⬆ Archer made a proposal to improve itself. Tap to see',tm0:'TRANSLATE',tm1:'বাংলা→ENGLISH',tm2:'ENGLISH→বাংলা',tm3:'AUTO TRANSLATE',tmNeed:'Could not translate. Check the internet.',alMw:'Curiosity: asks its own questions about everything in the world (including what happens if I do this or that)',
ctT:'Contact numbers (for calling)',ctD:'Save a name and number. You can write several names separated by commas (e.g. Mom, Ammu). Then say "call Mom" or "open WhatsApp Mom". For Bangladesh numbers, starting with 01 is fine.',ctName:'Name (e.g. Mom, Ammu)',ctNum:'Number',ctNone:'No numbers saved yet',ctBad:'Enter a name and a valid number',ctWa:'Opening the WhatsApp chat with {n}. Tap the call icon at the top of the chat to call.',
typeHere:'Type here…',send:'Send',lang:'Language',voiceOut:'Voice replies',on:'On',off:'Off',soulD:'What I say when I have not been taught the answer:',
fb:'I have not been taught the answer to this question. Go to Memory and teach me.',newTask:'New task',add:'Add',ok:'Saved',count:''}
};
let BKP=[],binv=new Map(),mem=[],uidc=0,exact=new Map(),inv=new Map(),db=null,chat=S.get('chat',[]),tasks=S.get('tasks',[]);
let unlocked=false;
let cfg=Object.assign({lang:'bn',speak:true,fb:{},pin:''},S.get('cfg',{}));
const L=()=>T[cfg.lang],RL=()=>{if(cfg.tm==='bn2en')return'bn-BD';if(cfg.tm==='en2bn')return'en-US';const v=cfg.vl&&cfg.vl!=='ui'?cfg.vl:cfg.lang;return v==='bn'?'bn-BD':'en-US'};
const FB=()=>cfg.fb[cfg.lang]||L().fb;
let state='idle';
function setState(s){state=s;$('st').textContent=L()[s];$('mic').classList.toggle('on',s==='listening')}
function applyLang(){
 $('mi').placeholder=L().typeHere;
 document.documentElement.lang=cfg.lang;
 document.querySelectorAll('[data-k]').forEach(e=>e.textContent=L()[e.dataset.k]);
 setState(state);tmLabel();renderTasks();renderSaved();
 if(!chat.length||$('art').dataset.init!=='0'){$('art').textContent=L().hello;$('art').dataset.init='1'}
}

/* ===== গোলক / Orb ===== */
const cv=$('orb'),x=cv.getContext('2d'),N=650,P=[];
for(let i=0;i<N;i++){const y=1-2*(i+.5)/N,r=Math.sqrt(1-y*y),a=i*2.39996;P.push([Math.cos(a)*r,y,Math.sin(a)*r,Math.random()<.08])}
let t=0;
function rot(p,ax,ay){let[a,b,c]=p;let co=Math.cos(ay),si=Math.sin(ay);[a,c]=[a*co+c*si,-a*si+c*co];co=Math.cos(ax);si=Math.sin(ax);[b,c]=[b*co-c*si,b*si+c*co];return[a,b,c]}
function draw(){
 t+=.008;const W=500,cx=W/2,amp=state==='speaking'?1+.07*Math.sin(t*40):state==='listening'?1+.04*Math.sin(t*20):1;
 x.clearRect(0,0,W,W);
 x.strokeStyle='#19e6d055';x.lineWidth=3;x.beginPath();x.arc(cx,cx,205,0,7);x.stroke();
 for(const p of P){const q=rot(p,.4,t),R=130*amp,sc=1+q[2]*.25;
  x.fillStyle=p[3]?'#ffd24a':(q[2]>0?'#19ffe0':'#0b8f86');x.globalAlpha=.35+.65*(q[2]+1)/2;
  x.beginPath();x.arc(cx+q[0]*R*sc*1.1,cx+q[1]*R*sc*1.1,1.3+q[2]*.7+(p[3]?.8:0),0,7);x.fill()}
 x.globalAlpha=1;
 [[1.2,'#d9b43a',0],[1.9,'#19e6d0',1.5]].forEach(([tilt,col,off])=>{x.strokeStyle=col;x.lineWidth=2;x.beginPath();
  for(let i=0;i<=80;i++){const a=i/80*6.2832,q=rot([Math.cos(a)*1.45,Math.sin(a)*1.45,0],tilt+off*.2,t*(off?-1.3:1.1)+off);
   i?x.lineTo(cx+q[0]*125,cx+q[1]*125):x.moveTo(cx+q[0]*125,cx+q[1]*125)}x.stroke()});
 requestAnimationFrame(draw)}
document.title+=' D';draw();document.title+=' d';

/* ===== প্রশ্ন–উত্তর মিল / Matching + IndexedDB ===== */
const norm=s=>s.normalize('NFC').toLowerCase().replace(/[\u200c\u200d]/g,'')
 .replace(/\u09c7\u09be/g,'\u09cb').replace(/\u09c7\u09d7/g,'\u09cc')
 .replace(/\u09c0/g,'\u09bf').replace(/\u09c2/g,'\u09c1').replace(/\u09a3/g,'\u09a8').replace(/[\u09b6\u09b7]/g,'\u09b8')
 .replace(/[\u09a1\u09a2]\u09bc/g,'\u09b0').replace(/\u09af\u09bc/g,'\u09af')
 .replace(/\u09c3/g,'\u09b0\u09bf').replace(/\u098b/g,'\u09b0\u09bf')
 .replace(/[^a-z0-9\u00c0-\u024f\u0370-\u06ff\u0900-\u0963\u0966-\u0dff\s]/g,' ').replace(/\s+/g,' ').trim();
const skel=s=>s.replace(/[\u09be-\u09cc\u09d7\u0985-\u0994]/g,'').replace(/\s+/g,' ').trim();
function bg(s){const t=s.replace(/ /g,''),m=new Map();for(let i=0;i<t.length-1;i++){const k=t.slice(i,i+2);m.set(k,(m.get(k)||0)+1)}return m}
function dice(a,b){let n=0,ta=0,tb=0;a.forEach(v=>ta+=v);b.forEach(v=>tb+=v);a.forEach((v,k)=>{if(b.has(k))n+=Math.min(v,b.get(k))});return ta+tb?2*n/(ta+tb):0}
function score(a,b){const at=a.split(' '),bt=b.split(' ');let i=0;at.forEach(w=>{if(bt.includes(w))i++});return Math.max(2*i/(at.length+bt.length),dice(bg(a),bg(b)))}

const hp=z=>{z='archer'+z;let h1=0xdeadbeef,h2=0x41c6ce57;for(let i=0;i<z.length;i++){const c=z.charCodeAt(i);h1=Math.imul(h1^c,2654435761);h2=Math.imul(h2^c,1597334677)}
 h1=Math.imul(h1^h1>>>16,2246822507)^Math.imul(h2^h2>>>13,3266489909);h2=Math.imul(h2^h2>>>16,2246822507)^Math.imul(h1^h1>>>13,3266489909);return(4294967296*(2097151&h2)+(h1>>>0)).toString(36)};
/* ঘুরিয়ে বললেও বোঝার জন্য: আসল শব্দ, সমার্থক শব্দ, প্রত্যয় ছাঁটা */
const QSTOP=new Set(('কি কী কে কেন কোন কিভাবে কীভাবে কখন কত কিসের কার কাকে এই ওই এটা ওটা এটি ওটি সেটা সেটি তুমি তোমার তোমাকে তোমরা তোমাদের তুই তোর আপনি আপনার আপনাকে আপনারা আমি আমার আমাকে আমরা আমাদের বলো বল বলুন বলবে বলতে দাও দিন দিবে দেখি জানাও জানান জানতে চাই চাও চান জানি হলো হল হয় হই হচ্ছে হবে আছে আছো আছেন একটু প্লিজ দয়া করে করো কর করুন করব করি করেছে করেছ করেছিল করলো করল ও আর এবং যে তো তা যেন যেনো নাকি '+
 'the a an is are am was were be been to of in on at for and or tell me please what do does did you your yours i my can could would should it its this that with about give show say').split(/\s+/).filter(Boolean).map(norm));
const SYN=new Map();
[['নাম','পরিচয়','নামটা','name','named','called','ডাকনাম'],
 ['হাই','হ্যালো','হেলো','হাল্লো','hello','hi','hey','আসসালামুআলাইকুম','সালাম','নমস্কার'],
 ['কেমন','ভালো','ভাল','কুশল'],
 ['বানিয়েছে','বানিয়েছ','বানিয়েছেন','বানাইছে','বানাল','বানিয়েছিল','তৈরি','বানানো','বানায়','সৃষ্টি','create','created','made','make','built','build','developer','creator','নির্মাতা','স্রষ্টা','মালিক','ডেভেলপার','owner'],
 ['বয়স','age','old','বছর'],
 ['কোথায়','কোথা','কোথাকার','থাকো','থাকেন','থাক','বাসা','বাড়ি','where','live','location','ঠিকানা'],
 ['ধন্যবাদ','থ্যাঙ্কস','থ্যাংক','thanks','thank','শুকরিয়া'],
 ['সময়','টাইম','time','বাজে','কয়টা','ঘড়ি'],
 ['তারিখ','date'],
 ['কাজ','করতে','পারো','পারেন','পার','ক্ষমতা','যোগ্যতা','ability','abilities','features','ফিচার'],
 ['বিদায়','বাই','bye','goodbye','আসি','খোদাহাফেজ']
].forEach(g=>{const k=norm(g[0]);g.forEach(w=>SYN.set(norm(w),k))});
const BSUF=['গুলো','গুলি','দের','টা','টি','কে','রা','তে','র','ে','ও','ই'];
function cst(w){if(/^[a-z]+$/.test(w))return stem(w);for(const s of BSUF){if(w.length-s.length>=2&&w.endsWith(s))return w.slice(0,-s.length)}return w}
function ctok(n){const all=n.split(' ').filter(Boolean);let f=all.filter(w=>!QSTOP.has(w));if(!f.length)f=all;
 return [...new Set(f.map(w=>{const s=SYN.get(w)||cst(w);return SYN.get(s)||s}))]}
function cscore(a,b){if(!a.length||!b.length)return 0;const sb=new Set(b);let c=0;a.forEach(w=>{if(sb.has(w))c++});
 if(!c)return 0;if(c<2&&(a.length>1||b.length>1))return 0;
 const d=2*c/(a.length+b.length),k=c>=2?c/Math.min(a.length,b.length)*.85:0;return Math.max(d,k)}
function add2(map,k,m){let z=map.get(k);if(!z){z=new Set();map.set(k,z)}z.add(m)}
function prep(m){m.uid=++uidc;m.n=m.qs.map(norm);m.c=m.n.map(ctok);m.c.forEach(c=>c.forEach(w=>add2(inv,'c:'+w,m)));m.n.forEach(n=>{exact.set(n,m);n.split(' ').forEach(w=>add2(inv,w,m));skel(n).split(' ').forEach(w=>{if(w)add2(inv,'s:'+w,m)})})}
function cands(n,ns,qc){const ls=[];(qc||[]).forEach(w=>{const z=inv.get('c:'+w);if(z)ls.push(z)});n.split(' ').forEach(w=>{const z=inv.get(w);if(z)ls.push(z)});ns.split(' ').forEach(w=>{const z=w&&inv.get('s:'+w);if(z)ls.push(z)});
 ls.sort((x,y)=>x.size-y.size);const c=new Set();for(const z of ls){for(const m of z){c.add(m);if(c.size>3000)break}if(c.size>3000)break}return c}
function pick(list,n,ns,qc){let best=null,bs=0;
 for(const m of list){if(m.del)continue;for(let i=0;i<m.n.length;i++){const zn=m.n[i],s1=score(n,zn),s2=ns?score(ns,skel(zn)):0,
  s3=qc&&m.c&&m.c[i]?cscore(qc,m.c[i]):0;
  const sc=Math.max(s1>=.75?s1:0,s2>=.92?s2*.95:0,s3>=.7?s3*.9:0);if(sc>bs){bs=sc;best=m}}}
 return best}
function find(q){
 const n=norm(q);if(!n)return null;
 const ex=exact.get(n);if(ex&&!ex.del)return ex;
 const ns=skel(n),qc=ctok(n);let r=pick(cands(n,ns,qc),n,ns,qc);
 if(!r&&mem.length<=30000)r=pick(mem,n,ns,qc);
 return r}
/* সেভ: IndexedDB (লাখ লাখ প্রশ্ন) */
function idb(){return new Promise(res=>{try{const q=indexedDB.open('archer-ai',2);q.onupgradeneeded=()=>{const d=q.result;['mem','book'].forEach(n=>{if(!d.objectStoreNames.contains(n))d.createObjectStore(n,{keyPath:'id',autoIncrement:true})})};q.onsuccess=()=>res(q.result);q.onerror=()=>res(null);q.onblocked=()=>res(null)}catch(e){res(null)}})}
function dbAll(){return new Promise(res=>{try{const q=db.transaction('mem').objectStore('mem').getAll();q.onsuccess=()=>res(q.result||[]);q.onerror=()=>res([])}catch(e){res([])}})}
const newOut=()=>({dirty:new Set(),del:new Set()});
function addMem(qs,a,out){
 const keys=qs.map(norm),touched=new Set();
 keys.forEach(k=>{const e=exact.get(k);if(e&&!e.del)touched.add(e)});
 touched.forEach(e=>{e.qs=e.qs.filter(z=>!keys.includes(norm(z)));e.n=e.qs.map(norm);e.c=e.n.map(ctok);
  if(!e.qs.length){e.del=true;const i=mem.indexOf(e);if(i>=0)mem.splice(i,1);out.del.add(e);out.dirty.delete(e)}else out.dirty.add(e)});
 const m={qs,a};prep(m);mem.push(m);out.dirty.add(m)}
function delMem(uid){const i=mem.findIndex(m=>m.uid===uid);if(i<0)return;const m=mem[i];m.del=true;mem.splice(i,1);
 m.n.forEach(n=>{if(exact.get(n)===m)exact.delete(n)});const o=newOut();o.del.add(m);return flush(o)}
function flush(out){return new Promise(res=>{
 if(!db){S.set('mem',mem.map(m=>({qs:m.qs,a:m.a})));return res()}
 try{const t=db.transaction('mem','readwrite'),st=t.objectStore('mem');
  out.del.forEach(e=>{if(e.id!=null)st.delete(e.id)});
  out.dirty.forEach(e=>{if(e.del)return;const o={qs:e.qs,a:e.a};if(e.id!=null)o.id=e.id;const q=st.put(o);q.onsuccess=()=>{e.id=q.result}});
  t.oncomplete=()=>res();t.onerror=()=>res();t.onabort=()=>res()}catch(e){res()}})}
async function clearAll(){mem=[];exact.clear();inv.clear();
 if(db)await new Promise(r=>{try{const t=db.transaction('mem','readwrite');t.objectStore('mem').clear();t.oncomplete=()=>r();t.onerror=()=>r()}catch(e){r()}});else S.set('mem',[])}
function memList(f){f=f?norm(f):'';if(!f)return mem.slice(-20).reverse();const o=[];
 for(let i=mem.length-1;i>=0&&o.length<30;i--){const m=mem[i];if(m.n.some(z=>z.includes(f))||norm(m.a).includes(f))o.push(m)}return o}
function parseImport(txt){const out=[];txt=txt.trim();
 if(txt[0]==='['||txt[0]==='{'){try{let j=JSON.parse(txt);if(!Array.isArray(j))j=j.mem||[j];
  j.forEach(o=>{const qs=o.qs||(o.q?[o.q]:[]);if(qs.length&&o.a)out.push({qs:qs.map(String),a:String(o.a)})});return out}catch(e){}}
 txt.split(/\r?\n/).forEach(line=>{const i=line.indexOf('=>');if(i<0)return;
  const qs=line.slice(0,i).split('|').map(z=>z.trim()).filter(Boolean),a=line.slice(i+2).trim();if(qs.length&&a)out.push({qs,a})});return out}
/* ===== অ্যাপ খোলার কমান্ড / App commands ===== */
const bd=z=>z.replace(/[০-৯]/g,c=>'০১২৩৪৫৬৭৮৯'.indexOf(c)),enc=encodeURIComponent;
const AND=/Android/i.test(navigator.userAgent),MOB=/Android|iPhone|iPad|iPod/i.test(navigator.userAgent);
const U=(u,pkg)=>!AND?u:'intent://'+u.replace(/^https?:\/\//,'')+'#Intent;scheme=https;package='+pkg+';S.browser_fallback_url='+enc(u)+';end';
const V=(sch,rest,pkg,web)=>!AND?web:'intent://'+rest+'#Intent;scheme='+sch+';package='+pkg+';S.browser_fallback_url='+enc(web)+';end';
const PK=(pkg,web)=>!AND?web:'intent:#Intent;package='+pkg+';S.browser_fallback_url='+enc('https://play.google.com/store/apps/details?id='+pkg)+';end';
const APPS=[
{n:'YouTube',al:['youtube','ইউটিউব'],open:()=>U('https://www.youtube.com/','com.google.android.youtube'),ps:q=>U('https://www.youtube.com/results?search_query='+enc(q),'com.google.android.youtube')},
{n:'Facebook',al:['facebook','ফেসবুক','ফেইসবুক'],open:()=>V('fb','feed','com.facebook.katana','https://www.facebook.com/')},
{n:'Messenger',al:['messenger','মেসেঞ্জার'],open:()=>U('https://m.me/','com.facebook.orca')},
{n:'WhatsApp',al:['whatsapp','হোয়াটসঅ্যাপ','হোয়াটস অ্যাপ','হোয়াটসএপ','ওয়াটসঅ্যাপ'],open:()=>V('whatsapp','send','com.whatsapp','https://web.whatsapp.com/')},
{n:'Telegram',al:['telegram','টেলিগ্রাম'],open:()=>V('tg','resolve','org.telegram.messenger','https://web.telegram.org/')},
{n:'Instagram',al:['instagram','ইনস্টাগ্রাম','ইন্সটাগ্রাম','ইনস্ট্যাগ্রাম'],open:()=>V('instagram','app','com.instagram.android','https://www.instagram.com/')},
{n:'TikTok',al:['tiktok','টিকটক'],open:()=>U('https://www.tiktok.com/','com.zhiliaoapp.musically'),ps:q=>'https://www.tiktok.com/search?q='+enc(q)},
{n:'Gmail',al:['gmail','জিমেইল'],open:()=>U('https://mail.google.com/','com.google.android.gm')},
{n:'Google Maps',al:['maps','map','ম্যাপ','মানচিত্র'],open:()=>U('https://www.google.com/maps','com.google.android.apps.maps'),ps:q=>U('https://www.google.com/maps/search/?api=1&query='+enc(q),'com.google.android.apps.maps')},
{n:'Play Store',al:['play store','playstore','প্লে স্টোর','প্লেস্টোর'],open:()=>U('https://play.google.com/store','com.android.vending'),ps:q=>'https://play.google.com/store/search?q='+enc(q)},
{n:'bKash',al:['bkash','বিকাশ'],open:()=>PK('com.bKash.customerapp','https://www.bkash.com/')},
{n:'Nagad',al:['nagad','নগদ'],open:()=>PK('com.konasl.nagad','https://nagad.com.bd/')},
{n:'Rocket',al:['rocket','রকেট'],open:()=>PK('com.dbbl.mbs.apps.main','https://www.dutchbanglabank.com/rocket/rocket.html')},
{n:'imo',al:['imo','ইমো'],open:()=>PK('com.imo.android.imoim','https://imo.im/')},
{n:'Google',al:['google','গুগল','chrome','ক্রোম'],open:()=>'https://www.google.com/',ps:q=>'https://www.google.com/search?q='+enc(q)}
];
const VB=['খোল','খুল','ওপেন','open','চালা','চালু','লঞ্চ','launch','start','যাও','play'].map(norm),SV=['সার্চ','search','খোঁজ','খুঁজ'].map(norm);
const STOP=['এ','তে','টা','টি','on','in','to','the','দাও','দিন','করো','কর','করুন','প্লিজ','please','একটু'];
let contacts=S.get('contacts',[]);if(!Array.isArray(contacts))contacts=[];contacts=contacts.filter(c=>c&&typeof c.n==='string'&&typeof c.m==='string');
const CSUF=['','কে','র','কেই','কেও','ও','ই','ের'],CW=['call','dial','phone','কল','ফোন'].map(norm);
function ctFind(n){const pd=' '+n+' ';return contacts.find(c=>c.n.split(/[,،]/).some(a=>{a=norm(a.trim());return a&&CSUF.some(s=>pd.includes(' '+a+s+' '))}))}
function waNum(m){const d=m.replace(/\D/g,'');if(m[0]==='+')return d;if(d.startsWith('00'))return d.slice(2);return /^01\d{9}$/.test(d)?'88'+d:d}
function cmd(q){
 const n=bd(norm(q)),ns=n.replace(/ /g,'');
 const ct=ctFind(n);
 if(ct){const wa=APPS[3].al.some(x=>ns.includes(norm(x).replace(/ /g,''))),nm=ct.n.split(/[,،]/)[0].trim();
  if(wa)return{name:'WhatsApp: '+nm,url:U('https://wa.me/'+waNum(ct.m),'com.whatsapp'),say:L().ctWa.replace('{n}',nm)};
  if(CW.some(w=>n.includes(w)))return MOB?{name:'📞 '+nm,url:'tel:'+ct.m}:{name:'📞 '+nm,none:1}}
 const cm=n.match(/(?:call|dial|কল|ফোন)[^\d]*(\d[\d ]{5,})/);
 if(cm){const num=cm[1].replace(/ /g,'');return MOB?{name:'📞 '+num,url:'tel:'+num}:{name:'📞 '+num,none:1}}
 const app=APPS.find(a=>a.al.some(x=>ns.includes(norm(x).replace(/ /g,''))));
 const op=VB.some(v=>n.includes(v)),sr=SV.some(v=>n.includes(v));
 if(!(op||sr)||(!app&&!sr))return null;
 const toks=app?app.al.flatMap(x=>norm(x).split(' ')).filter(x=>x.length>1):[];
 const rest=bd(q.toLowerCase()).replace(/[^a-z0-9\u00c0-\u024f\u0370-\u06ff\u0900-\u0963\u0966-\u0dff\s]/g,' ').split(/\s+/).filter(w=>{const k=norm(w);
  return k.length>1&&!VB.some(v=>k.includes(v))&&!SV.some(v=>k.includes(v))&&!STOP.includes(k)&&!toks.some(t=>k.includes(t))&&!/গুগল|google/.test(k)}).join(' ');
 if(app)return rest&&app.ps?{name:app.n+': '+rest,url:app.ps(rest)}:{name:app.n,url:app.open()};
 return rest?{name:'Google: '+rest,url:'https://www.google.com/search?q='+enc(rest)}:null}
function tryOpen(c){try{if(MOB)location.href=c.url;else window.open(c.url,'_blank','noopener')}catch(e){}}
function showLaunch(c){$('lc').innerHTML='<button class="lbtn" id="lb">▶ '+esc(c.name)+'</button>';$('lb').onclick=()=>tryOpen(c)}

/* ===== গাইড মেনু / Guide menu ===== */
const MN={
bn:{t:'গাইড মেনু',sub:'কী করলে কী হবে',sec:[
['🎤 কথা বলা ও লেখা',[['ওপরের 🎤 চাপুন ও বাংলায় বা ইংরেজিতে বলুন','আর্চার শুনে উত্তর লিখে দেখায় ও পড়ে শোনায়'],['নিচের ঘরে লিখে ➤ চাপুন','লিখিত প্রশ্নের উত্তর লিখে ও ভয়েসে পাওয়া যায়'],['কথোপকথন বাটন চাপুন (ওপরে নয়, গোলকের নিচে)','আপনি বললে আর্চার উত্তর দিয়ে নিজে আবার শুনবে, বারবার বাটন চাপতে হবে না। "বন্ধ করো" বললে বা বাটন আবার চাপলে বন্ধ'],['থামান বাটন','চলতে থাকা ভয়েস বা শোনা বন্ধ হয়']]],
['🧠 শেখানো (মেমরি)',[['মেমরিতে প্রশ্ন লিখুন, প্রতি লাইনে একটি। উত্তরের ঘরেও প্রতি লাইনে একটি উত্তর লিখুন','১ম প্রশ্নের উত্তর ১ম লাইন, ২য় প্রশ্নের উত্তর ২য় লাইন, এভাবে মিলিয়ে একসাথে অনেকগুলো শেখানো যায়। প্রশ্ন ও উত্তরের সংখ্যা সমান হতে হবে'],['উত্তর মাত্র একটা লিখলে','সব প্রশ্নেই ওই একই উত্তর আসবে'],['"সব প্রশ্নের একটাই উত্তর" নিয়ম বাছলে','উত্তরের ঘরের পুরো লেখা (একাধিক লাইনসহ) একটা উত্তর হিসেবে সেভ হয়'],['প্রশ্ন বা উত্তরের পাশে 🎤 চাপুন','মুখে বলে শেখানো যায়, প্রতিবার বললে নতুন লাইনে যোগ হয়'],['প্রশ্নে কার বা বানান ভুল হলে (ই/ঈ, ন/ণ, আ-কার, ঋ-কার ইত্যাদি)','তবুও শেখানো উত্তর খুঁজে দেবে'],['প্রশ্ন ঘুরিয়ে বা শব্দের ক্রম বদলে বললে','আসল শব্দগুলো প্রায় ৬০% মিললে শেখানো উত্তর দেবে (যেমন "তোমার নাম কী" শেখালে "কী তোমার নাম বলো" ধরবে)। একই অর্থ কিন্তু একদম আলাদা শব্দ হলে সেই প্রশ্নও আলাদা করে শেখান'],['ফাইল থেকে ঢোকান','হাজার হাজার প্রশ্ন একসাথে শেখানো যায়'],['সেটিংস → এআই দিয়ে অটো শেখা','Gemini বা ChatGPT key বসিয়ে বিষয় দিলে যতক্ষণ না থামান ততক্ষণ প্রশ্ন–উত্তর নিজে শিখতে থাকবে। এআই ভুলও করে, তাই পরে মেমরিতে দেখে ভুলগুলো মুছুন'],['সেটিংস → এআই → লাইভ এআই ও নিজে নিজে আপডেট','key থাকলে শেখানো নেই এমন যেকোনো প্রশ্নের উত্তর এআই থেকে এনে বলবে এবং মেমরিতে সেভ করে নিজেকে আপডেট করবে। চাইলে ব্যাকগ্রাউন্ডেও নিজে নিজে শিখবে'],['ব্যাকআপ নিন','সব শেখানো ডেটা ফাইলে রেখে অন্য ফোনে নেওয়া যায়'],['পিন দিয়ে লক করুন','অন্য কেউ শেখানো প্রশ্ন মুছতে বা বদলাতে পারবে না'],['খোঁজার ঘরে লিখুন','শেখানো প্রশ্ন বা উত্তর খুঁজে পাওয়া যায়']]],
['📱 অ্যাপ খোলা',[['"ইউটিউব খোলো" বা "open facebook" বলুন বা লিখুন','ওই অ্যাপ খুলে যাবে (না থাকলে ওয়েবসাইট বা প্লে স্টোর)']]],
['🔎 সার্চ ও কল',[['"সার্চ করো বাংলাদেশের রাজধানী"','গুগলে খোঁজ খুলবে'],['"ইউটিউবে বাংলা গান চালাও"','ইউটিউবে ওই গান খোঁজা হবে'],['"গুগল ম্যাপে ঢাকা সার্চ করো"','ম্যাপে ওই জায়গা খুলবে'],['"কল করো ০১৭১২৩৪৫৬৭৮"','ডায়ালারে নম্বর বসে যাবে'],['"আম্মুকে কল করো" (আগে সেটিংস → যোগাযোগ নম্বরে নাম ও নম্বর সেভ করুন)','ডায়ালারে ওই নম্বর বসবে, সেখানে কল বাটন চাপলেই কল যাবে'],['"হোয়াটসঅ্যাপে আম্মুকে খোলো"','হোয়াটসঅ্যাপে আম্মুর চ্যাট খুলবে। কল করতে চ্যাটের ওপরের কল আইকন চাপুন']]],
['✅ আজকের কাজ',[['কাজের কার্ডে চাপুন, নতুন কাজ লিখুন','কাজের তালিকা হবে, চাপলে সম্পন্ন চিহ্ন পড়বে ও বার ভরবে']]],
['📖 বই থেকে শেখা',[['ইনপুট বারের 📷 চাপুন ও বইয়ের পাতার ছবি তুলুন','লেখা পড়ে নেবে, আপনি ঠিক করে সেভ করতে পারবেন'],['তারপর ওই বিষয়ে প্রশ্ন করুন (যেমন "what is a stop loss")','বই থেকে সবচেয়ে মিলে যাওয়া অংশ খুঁজে উত্তর দেবে'],['ছবি ছাড়া লেখা পেস্ট করুন','যেকোনো লেখা থেকেও শেখানো যায়']]],
['⚙️ সোল ও সেটিংস',[['সোল','শেখানো নেই এমন প্রশ্নে কী বলবে নিজে ঠিক করুন (এআই key থাকলে আগে এআই থেকে উত্তর আনার চেষ্টা করবে)'],['সেটিংসে ভাষা বদলান','পুরো অ্যাপের সব লেখা সম্পূর্ণ বাংলা বা সম্পূর্ণ ইংরেজি'],['ভয়েস উত্তর চালু বা বন্ধ','উত্তর পড়ে শোনানো চালু বা বন্ধ']]],
['ℹ️ জেনে রাখুন',[['আগে শেখানো উত্তর দেয়','শেখানো বা বইয়ে থাকা উত্তর আগে বলে। এআই key না থাকলে শুধু সেটাই বলে। key থাকলে বাকি প্রশ্নের উত্তর এআই থেকে আনে'],['এআই-র উত্তর ভুল হতে পারে','তাই মাঝে মাঝে মেমরিতে দেখে ভুল উত্তর মুছে দিন। সময়, আবহাওয়ার মতো বদলানো প্রশ্ন সেভ হয় না'],['অ্যাপের ভেতরের কাজ নেই','অ্যাপ খুলতে পারে, কিন্তু ভেতরে মেসেজ লেখা বা ভিডিও বাছাই করতে পারে না'],['ফোনের সেটিংস নেই','ক্যামেরা, ওয়াইফাই, টর্চ চালানো যায় না'],['বই থেকে শেখা','বুঝে নতুন করে লেখে না, বইয়ের মিলে যাওয়া অংশ খুঁজে দেয়। ছবি পড়তে ইন্টারনেট লাগে, বাংলা ছবির পড়া ইংরেজির চেয়ে কম নির্ভুল'],['কম্পিউটার ও ফোন','পিসি বা ল্যাপটপে চলে। কম্পিউটারে অ্যাপের জায়গায় ওয়েবসাইট খোলে, আর ফোন কল শুধু ফোনে চলে'],['ইন্টারনেট','শেখানো প্রশ্ন–উত্তর ইন্টারনেট ছাড়া চলে। এআই উত্তর ও ভয়েস শোনা অনেক ফোনে ইন্টারনেট চায়']]],
['🌐 অনুবাদ ও কৌতূহল',[['🌐 বাটন চাপুন (গোলকের নিচে)','চাপলে পালা করে বদলায়: বাংলা→ENGLISH, ENGLISH→বাংলা, অটো (যে ভাষায় বলবেন উল্টো ভাষায় অনুবাদ), তারপর বন্ধ। বাংলায় বললে ইংরেজি লেখে ও ইংরেজিতে পড়ে শোনায়'],['কথোপকথন বাটনের সাথে অনুবাদ চালু রাখুন','দোভাষীর মতো: আপনি বলবেন, আর্চার অনুবাদ করে বলবে'],['অনুবাদ করো: আমি ভালো আছি (বা translate: how are you)','অনুবাদ বাটন বন্ধ থাকলেও ওই এক লাইন অনুবাদ করে দেবে'],['অ্যাপের ভাষা (সেটিংস) ইংরেজি থাকলে','আপনি বাংলায় বললেও আর্চার ইংরেজিতেই কথা বলবে। ভয়েস শোনার ভাষা সেটিংসে বাংলা রাখুন'],['কৌতূহল','এআই key থাকলে অ্যাপ খোলা থাকলে আর্চার নিজে আগের শেখা থেকে নতুন প্রশ্ন তোলে, যেমন এটা করলে কী হয়, ওটা হলে কী হয়, আর এআই-র কাছে জেনে মেমরিতে রাখে। প্রতিদিন সকাল, দুপুর-বিকাল ও সন্ধ্যা-রাতে একবার করে (দিনে ৩ বার) অ্যাপ খোলা থাকলে নিজেকে আপডেট করে'],['অনুবাদ ইন্টারনেট চায়','এআই key না থাকলেও বিনামূল্যের অনুবাদ সার্ভিসে চলে, তবে key থাকলে অনেক ভালো অনুবাদ হয়'],['নিজেকে উন্নত করা','সেটিংস → এআই-তে আর্চার নিজের পুরো কোড এআই-কে দেখিয়ে জিজ্ঞেস করে কী করলে সে আরও ভালো হবে। প্রস্তাব দেখে প্রয়োগ করলে নতুন কোড নিয়ে নিজেকে আবার চালু করে, সমস্যা হলে নিজে আগের সংস্করণে ফিরে যায়']]]],
ex:['ইউটিউবে বাংলা গান চালাও','গুগল ম্যাপে ঢাকা সার্চ করো','সার্চ করো আজকের আবহাওয়া'],appsT:'📱 অ্যাপ (চাপলে খুলবে)',exT:'🔎 চেষ্টা করুন',open:' খোলো'},
en:{t:'Guide Menu',sub:'What you do and what happens',sec:[
['🎤 Talk and type',[['Tap 🎤 at the top and speak in Bengali or English','Archer listens, shows the answer and reads it aloud'],['Type in the box below and tap ➤','You get the answer in text and voice'],['Tap the CONVERSATION button (under the orb)','You speak, Archer answers and listens again by itself, no button taps needed. Say "stop" or tap again to end'],['Stop button','Stops the current voice or listening']]],
['🧠 Teaching (Memory)',[['In Memory, write questions one per line, and write answers one per line in the answer box','The 1st question gets the 1st answer line, the 2nd gets the 2nd, and so on, so you can teach many at once. The counts must be equal'],['Write only one answer','Every question gets that same answer'],['Choose "One answer for all questions"','The whole answer box text (even many lines) is saved as one answer'],['Tap 🎤 beside a question or answer','Teach by speaking, each phrase is added on a new line'],['Spelling or vowel-sign mistakes','The taught answer is still found'],['Asking in a different word order or with extra words','If about 60% of the key words match, the taught answer is given (e.g. teaching "what is your name" also catches "tell me your name please"). If the meaning is the same but the words are completely different, teach that version as its own question too'],['Import from file','Teach thousands of questions at once'],['Settings → Auto-learn with AI','Enter a Gemini or ChatGPT key and a topic, and it learns many questions and answers until you stop it. AI can make mistakes, so review Memory afterwards and delete wrong ones'],['Settings → AI → Live AI and self-update','With a key, any question that was not taught is answered by the AI and saved to Memory, so it keeps updating itself. It can also keep learning in the background'],['Backup (export)','Save all taught data to a file and move it to another phone'],['Lock with PIN','Nobody else can delete or change the taught questions'],['Type in the search box','Find taught questions or answers']]],
['📱 Opening apps',[['Say or type "open youtube" or "open facebook"','That app opens (or its website or Play Store page if not installed)']]],
['🔎 Search and call',[['"search capital of Bangladesh"','Opens a Google search'],['"play despacito on youtube"','Searches that song on YouTube'],['"search dhaka on google maps"','Opens that place in Maps'],['"call 01712345678"','Puts the number in the dialer'],['"call Mom" (first save the name and number in Settings → Contact numbers)','The number appears in the dialer, tap its call button to call'],['"open WhatsApp Mom"','Opens the WhatsApp chat with Mom. Tap the call icon at the top of the chat to call']]],
['✅ Today tasks',[['Tap the tasks card and add a task','Makes a task list, tap to mark done and the bar fills']]],
['📖 Learn from a book',[['Tap 📷 in the input bar and photograph a book page','It reads the text and you can fix it and save'],['Then ask about that topic (e.g. "what is a stop loss")','It finds the best matching part of the book and answers'],['Paste text without a photo','You can teach from any text too']]],
['⚙️ Soul and Settings',[['Soul','Choose what it says when it has not been taught an answer (with an AI key it tries the AI first)'],['Change language in Settings','The whole app switches to full Bengali or full English'],['Voice replies on or off','Turns reading answers aloud on or off']]],
['ℹ️ Good to know',[['Taught answers come first','Taught or book answers are given first. Without an AI key that is all it says. With a key, other questions are answered by the AI'],['AI answers can be wrong','Review Memory now and then and delete wrong ones. Changing things like time or weather are not saved'],['No in-app actions','It can open an app, but cannot write messages or pick videos inside it'],['No phone settings','It cannot turn on camera, wifi or torch'],['Learning from a book','It does not rewrite or understand, it finds the matching part of the book. Reading photos needs internet, and Bengali photo reading is less accurate than English'],['Computer and phone','Works on a PC, laptop or phone. On a computer apps open as websites, and phone calls only work on a phone'],['Internet','Taught questions and answers work offline. AI answers and voice listening need internet on many phones']]],
['🌐 Translator and curiosity',[['Tap the 🌐 button (under the orb)','It cycles: Bengali to English, English to Bengali, Auto (translates to the other language of what you say), then off. Speak Bengali and it writes and speaks English'],['Use it together with the CONVERSATION button','Like an interpreter: you speak, Archer translates aloud'],['translate: how are you (or অনুবাদ করো: আমি ভালো আছি)','Translates that one line even when the button is off'],['App language (Settings) set to English','Archer talks in English even if you speak Bengali. Keep voice listening language on Bengali in Settings'],['Curiosity','With an AI key, while the app is open Archer builds new questions from what it already knows, like what happens if I do this, asks the AI and saves what it learns. It updates itself 3 times a day (morning, afternoon, evening) while the app is open'],['Translation needs internet','Without an AI key it uses a free translation service, with a key the translation is much better'],['Improving itself','In Settings → AI, Archer shows its full code to the AI and asks what would make it better. When you apply a proposal it restarts itself with the new code, and goes back by itself if something breaks']]]],
ex:['play despacito on youtube','search dhaka on google maps','search weather today'],appsT:'📱 Apps (tap to open)',exT:'🔎 Try these',open:''}};
function menuPanel(){
 const m=MN[cfg.lang],bn=cfg.lang==='bn';
 let h='<h3>☰ '+m.t+'</h3><p class="dim">'+m.sub+'</p>';
 m.sec.forEach((sc,i)=>{h+='<div class="mh">'+sc[0]+'</div>'+sc[1].map(x=>'<div class="mr"><b>'+esc(x[0])+'</b><br><i>→ '+esc(x[1])+'</i></div>').join('');
  if(i===2){h+='<div>'+APPS.map(a=>{const al=bn?(a.al.find(z=>/[\u0980-\u09FF]/.test(z))||a.al[0]):a.al[0],t=bn?al+m.open:'open '+a.n;return '<span class="chip" data-c="'+esc(t)+'">▶ '+esc(a.n)+'</span>'}).join('')+'</div>'}
  if(i===3){h+='<div>'+m.ex.map(t=>'<span class="chip" data-c="'+esc(t)+'">▶ '+esc(t)+'</span>').join('')+'</div>'}});
 open(h);
 document.querySelectorAll('#panel .chip').forEach(c=>c.onclick=()=>{$('sheet').classList.remove('show');ask(c.dataset.c)})}
$('mn').onclick=()=>{unlocked=false;menuPanel()};

/* ===== বই থেকে শেখা / Learn from book ===== */
const STW=new Set(('the a an is are was were of to in and or for on what how why when which who do does did it this that with as by be at from you i me my can could would should tell explain about there their they them his her its into than then so if not no yes your we our will shall may might have has had been being also very just more most some any all each other such only own same too কি কী কে কেন কিভাবে কীভাবে কোন এই এটা এটি ওই আর ও এবং হয় হয  আছে না বল বলো কর করো করে থেকে জন্য তে এ কত কোথায় কখন').split(/\s+/).filter(Boolean).map(norm));
const stem=w=>{if(!/^[a-z]{5,}$/.test(w))return w;const x=w.replace(/(ing|ed|ly|es|s)$/,'');return x.length>=3?x:w};
const btok=z=>norm(z).split(' ').filter(w=>w.length>1&&!STW.has(w)).map(stem);
function prepB(p){p.tok=btok(p.t);p.tf=new Map();p.tok.forEach(w=>p.tf.set(w,(p.tf.get(w)||0)+1));
 p.tf.forEach((c,w)=>{let a=binv.get(w);if(!a){a=[];binv.set(w,a)}a.push(p)})}
function rebuildB(){binv.clear();BKP.forEach(prepB)}
function chunk(t){const out=[];t.replace(/-\n(?=[a-z\u00c0-\u024f\u0980-\u09ff])/gi,'').split(/\n\s*\n/).forEach(par=>{par=par.replace(/\s*\n\s*/g,' ').replace(/\s+/g,' ').trim();if(par.length<25)return;
 if(par.length<=600){out.push(par);return}
 let cur='';par.replace(/([.!?।])\s+/g,'$1\u0001').split('\u0001').forEach(z=>{if((cur+' '+z).length>450&&cur){out.push(cur.trim());cur=z}else cur+=' '+z});if(cur.trim().length>=25)out.push(cur.trim())});return out}
function bookAnswer(q){
 const qt=[...new Set(btok(q))];if(!qt.length)return null;
 const sc=new Map(),mc=new Map();
 qt.forEach(w=>{const a=binv.get(w);if(!a)return;const idf=Math.log(1+BKP.length/a.length);
  a.forEach(p=>{sc.set(p,(sc.get(p)||0)+idf*(1+Math.log(p.tf.get(w))));mc.set(p,(mc.get(p)||0)+1)})});
 let best=null,bs=0;sc.forEach((v,p)=>{if(mc.get(p)>=(qt.length<2?1:Math.max(2,Math.ceil(qt.length*.6)))&&v>bs){bs=v;best=p}});
 if(!best)return null;
 const ss=best.t.replace(/([.!?।])\s+/g,'$1\u0001').split('\u0001');let bi=0,bv=-1;
 ss.forEach((z,i)=>{const tk=new Set(btok(z));let v=0;qt.forEach(w=>{if(tk.has(w))v++});if(v>bv){bv=v;bi=i}});
 let a=ss[bi];if(ss[bi+1]&&a.length<200)a+=' '+ss[bi+1];if(a.length>450)a=a.slice(0,450)+'…';
 return a+' — '+best.b}
function dbAllS(st){return new Promise(res=>{try{const q=db.transaction(st).objectStore(st).getAll();q.onsuccess=()=>res(q.result||[]);q.onerror=()=>res([])}catch(e){res([])}})}
function saveBookFallback(){S.set('book',BKP.map(p=>({b:p.b,t:p.t})))}
async function bookAdd(name,ps){const recs=ps.map(t=>({b:name,t}));recs.forEach(p=>{prepB(p);BKP.push(p)});
 if(!db){saveBookFallback();return}
 await new Promise(res=>{try{const t=db.transaction('book','readwrite'),st=t.objectStore('book');
  recs.forEach(p=>{const q=st.put({b:p.b,t:p.t});q.onsuccess=()=>{p.id=q.result}});t.oncomplete=()=>res();t.onerror=()=>res();t.onabort=()=>res()}catch(e){res()}})}
async function bookDel(name){const gone=BKP.filter(p=>p.b===name);BKP=BKP.filter(p=>p.b!==name);rebuildB();
 if(!db){saveBookFallback();return}
 await new Promise(res=>{try{const t=db.transaction('book','readwrite'),st=t.objectStore('book');gone.forEach(p=>{if(p.id!=null)st.delete(p.id)});t.oncomplete=()=>res();t.onerror=()=>res();t.onabort=()=>res()}catch(e){res()}})}
function loadTess(){return new Promise((res,rej)=>{if(window.Tesseract)return res();const sc=document.createElement('script');sc.src='https://cdn.jsdelivr.net/npm/tesseract.js@5.1.1/dist/tesseract.min.js';sc.onload=res;sc.onerror=()=>rej(new Error('load'));document.head.appendChild(sc)})}
async function shrink(f){try{const bm=await createImageBitmap(f),k=Math.min(1,2000/Math.max(bm.width,bm.height)),c=document.createElement('canvas');
 c.width=Math.round(bm.width*k);c.height=Math.round(bm.height*k);const g=c.getContext('2d');g.filter='grayscale(1) contrast(1.3)';g.drawImage(bm,0,0,c.width,c.height);return c}catch(e){return f}}
async function ocr(imgs,lang,prog){await loadTess();
 const w=await Tesseract.createWorker(lang,1,{logger:m=>{if(m.status)prog(L().bkRead+'… '+Math.round((m.progress||0)*100)+'%')}});
 let out='';for(let i=0;i<imgs.length;i++){prog(L().bkRead+' '+(i+1)+'/'+imgs.length);const r=await w.recognize(imgs[i]);out+=r.data.text+'\n\n'}
 await w.terminate();return out}
function bookPanel(){const l=L(),ed=!cfg.pin||unlocked;
 const books=[...BKP.reduce((m,p)=>m.set(p.b,(m.get(p.b)||0)+1),new Map())];
 open('<h3>📖 '+l.bkT+'</h3><p>'+l.bkD+'</p><input id="bkn" placeholder="'+l.bkName+'">'+
  '<select id="bkl"><option value="eng">English</option><option value="ben">বাংলা</option><option value="eng+ben">English + বাংলা</option></select>'+
  '<label class="s" style="display:block;text-align:center;cursor:pointer">'+l.bkPhoto+'<input id="bkf" type="file" accept="image/*" multiple style="display:none"></label>'+
  '<p id="bkp" class="dim">'+l.bkNet+'</p><textarea id="bkt" placeholder="'+l.bkText+'" style="min-height:150px"></textarea>'+
  '<button class="s" id="bks">'+l.bkSave+'</button><p id="bkm" class="dim"></p><div class="mh">'+l.bkList+'</div>'+
  (books.length?books.map(b=>'<div class="qa" style="padding-right:'+(ed?'34px':'10px')+'"><b>'+esc(b[0])+'</b> — '+b[1]+' '+l.bkParts+(ed?'<u data-b="'+esc(b[0])+'">✕</u>':'')+'</div>').join(''):'<p class="dim">'+l.bkNone+'</p>')+
  (books.length&&!ed?'<p>'+l.locked+'</p><input id="bkpn" type="password" inputmode="numeric" placeholder="'+l.pinPh+'"><button class="s" id="bkun">'+l.unlock+'</button>':''));
 $('bkf').onchange=async e=>{const fs=[...e.target.files];if(!fs.length)return;const pr=t=>{$('bkp').textContent=t};
  try{const imgs=[];for(const f of fs)imgs.push(await shrink(f));const out=await ocr(imgs,$('bkl').value,pr);
   $('bkt').value=($('bkt').value?$('bkt').value+'\n\n':'')+out.trim();pr('✓')}catch(err){pr(l.bkErr)}};
 $('bks').onclick=async()=>{const ps=chunk($('bkt').value);if(!ps.length){$('bkm').textContent=l.bkEmpty;return}
  const name=$('bkn').value.trim()||'Book';await bookAdd(name,ps);bookPanel();$('bkm').textContent=ps.length+l.bkSaved};
 document.querySelectorAll('[data-b]').forEach(u=>u.onclick=async()=>{await bookDel(u.dataset.b);bookPanel()});
 if($('bkun'))$('bkun').onclick=()=>{if(hp($('bkpn').value.trim())===cfg.pin){unlocked=true;bookPanel()}else $('bkm').textContent=l.wrong}}
$('bk').onclick=()=>bookPanel();

async function loadMem(){
 db=await idb();let all=db?await dbAll():[];
 if(!db){all=S.get('mem',[])}
 else if(!all.length&&!S.get('migrated',0)){all=S.get('mem',[]).map(m=>m.qs?m:{qs:[m.q],a:m.a}).filter(m=>m&&m.qs&&m.qs[0]);
  if(all.length){const o=newOut();all.forEach(m=>o.dirty.add(m));await flush(o)}S.set('migrated',1)}
 mem=all.filter(m=>m&&m.qs&&m.qs.length);mem.forEach(prep);renderSaved();
 BKP=(db?await dbAllS('book'):S.get('book',[])).filter(p=>p&&p.t);rebuildB();try{if(navigator.storage&&navigator.storage.persist)navigator.storage.persist()}catch(e){}}

/* ===== ভয়েস / Voice ===== */
const SR=window.SpeechRecognition||window.webkitSpeechRecognition;let rec=null,recBtn=null;
function listen(live,final,btn){
 if(rec){try{rec.stop()}catch(e){}return}
 if(!SR){reply(L().noMic);return}
 if(window.speechSynthesis)speechSynthesis.cancel();
 rec=new SR();rec.lang=RL();rec.interimResults=true;let fin='',cur='';recBtn=btn;
 rec.onstart=()=>{setState('listening');if(btn)btn.classList.add('on')};
 rec.onresult=e=>{cur='';for(const r of e.results){cur+=r[0].transcript;if(r.isFinal)fin=cur}live(cur)};
 rec.onend=()=>{rec=null;if(recBtn)recBtn.classList.remove('on');setState('idle');const v=(fin||cur).trim();if(v)final(v)};
 rec.onerror=()=>{};rec.start()}
let vmOn=false,vmEmpty=0,vmT=null;
const VEND=['stop','stop it','stop listening','bye','goodbye','বন্ধ করো','বন্ধ কর','থামো','থামাও','বিদায়','কথা বন্ধ করো'].map(norm);
function setVM(on){vmOn=on;vmEmpty=0;clearTimeout(vmT);$('vm').classList.toggle('on',on);
 if(!on){if(rec){try{rec.abort()}catch(e){}rec=null}if(window.speechSynthesis)speechSynthesis.cancel();setState('idle')}}
function vmNext(){if(vmOn){clearTimeout(vmT);vmT=setTimeout(vmListen,350)}}
function vmListen(){
 if(!vmOn||rec)return;
 if(!SR){setVM(false);reply(L().noMic);return}
 if(window.speechSynthesis&&speechSynthesis.speaking){vmT=setTimeout(vmListen,300);return}
 const r=new SR();rec=r;r.lang=RL();r.interimResults=true;r.continuous=false;let fin='',cur='';
 r.onstart=()=>setState('listening');
 r.onresult=e=>{cur='';for(const z of e.results){cur+=z[0].transcript;if(z.isFinal)fin=cur}$('yot').textContent=cur};
 r.onerror=e=>{if(e.error==='not-allowed'||e.error==='service-not-allowed'){setVM(false);reply(L().vmDenied)}};
 r.onend=()=>{if(rec===r)rec=null;if(!vmOn)return;setState('idle');const v=(fin||cur).trim();
  if(v){vmEmpty=0;if(VEND.includes(norm(v))){setVM(false);reply(L().vmBye);return}ask(v)}
  else if(++vmEmpty>=4){setVM(false);reply(L().vmEnd)}else vmT=setTimeout(vmListen,300)};
 try{r.start()}catch(e){rec=null;vmT=setTimeout(vmListen,600)}}
$('vm').onclick=()=>{if(vmOn){setVM(false);return}
 if(!SR){reply(L().noMic);return}
 if(rec){try{rec.abort()}catch(e){}rec=null}setVM(true);reply(L().vmHi)};
function reply(txt){
 $('art').textContent=txt;$('art').dataset.init='0';chat.push({r:'a',t:txt});S.set('chat',chat.slice(-60));
 if((cfg.speak||vmOn)&&window.speechSynthesis){speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(txt);u.lang=/[\u0980-\u09FF]/.test(txt)?'bn-BD':'en-US';let st=false;
  u.onstart=()=>{st=true;setState('speaking')};u.onend=()=>{setState('idle');vmNext()};u.onerror=()=>{setState('idle');vmNext()};speechSynthesis.speak(u);
  if(vmOn)setTimeout(()=>{if(!st&&vmOn){speechSynthesis.cancel();vmNext()}},3000)}else{setState('idle');vmNext()}}

/* ===== লাইভ এআই উত্তর / Live AI answers ===== */
const hasK=p=>p==='g'?(gKeys().length?'1':''):p==='o'?gk.okey:p==='c'?gk.ckey:'';
const aiProv=()=>hasK(gk.prov)?gk.prov:(['g','o','c'].find(hasK)||'');
const TIMEY=/সময়|তারিখ|আজ|এখন|বর্তমান|আবহাওয়া|দাম|খবর|\b(today|now|current|time|date|weather|latest|price|news)\b/i;
async function aiCall(sys,usr,temp,pv,mx){
 const p=pv||aiProv();let txt;
 if(p==='c'){
  const r=await fetch('https://api.anthropic.com/v1/messages',{method:'POST',headers:{'Content-Type':'application/json','x-api-key':gk.ckey,'anthropic-version':'2023-06-01','anthropic-dangerous-direct-browser-access':'true'},body:JSON.stringify({model:gk.cmodel,max_tokens:mx||1024,system:sys,messages:[{role:'user',content:usr}]})});
  if(!r.ok)throw await httpErr(r);const d=await r.json();txt=(d.content||[]).map(z=>z.text||'').join('');
 }else if(p==='o'){
  const r=await fetch('https://api.openai.com/v1/chat/completions',{method:'POST',headers:{'Content-Type':'application/json','Authorization':'Bearer '+gk.okey},body:JSON.stringify({model:gk.omodel,messages:[{role:'system',content:sys},{role:'user',content:usr}],temperature:temp})});
  if(!r.ok)throw await httpErr(r);const d=await r.json();txt=d.choices[0].message.content;
 }else{
  const r=await gemFetch(gk.model,{contents:[{parts:[{text:sys+'\n\n'+usr}]}],generationConfig:{temperature:temp}});
  if(!r.ok)throw await httpErr(r);const d=await r.json();
  txt=((d.candidates&&d.candidates[0]&&d.candidates[0].content&&d.candidates[0].content.parts)||[]).map(z=>z.text||'').join('');
 }
 txt=String(txt||'').trim();if(!txt)throw new Error('empty');return txt}
async function aiAsk(q){
 const now=new Date().toLocaleString(cfg.lang==='bn'?'bn-BD':'en-US'),lang=cfg.lang==='bn'?'Bengali (বাংলা)':'English';
 const hist=chat.slice(-7,-1).map(m=>(m.r==='u'?'User: ':'Archer: ')+m.t).join('\n');
 const sys='You are Archer, a warm, polite, respectful and curious voice assistant with broad knowledge of the whole world. ALWAYS reply in '+lang+' only, even if the user spoke another language, because the user chose this language mode. Understand the meaning behind the words, not just the words: explain reasons, causes and results clearly, including "what happens if I do this or that" questions. Reply in 1 to 4 short plain sentences, no markdown, no lists. If you are not sure, or it needs live data you do not have, begin your reply with ?? and say so honestly. Current date and time: '+now+'.';
 return aiCall(sys,(hist?'Recent chat:\n'+hist+'\n\n':'')+'User: '+q,.7)}
function aiReply(q){
 $('art').textContent=L().think;$('art').dataset.init='0';
 gk.seen=[...(gk.seen||[]).filter(z=>z!==q),q].slice(-10);S.set('gk',gk);
 aiAsk(q).then(a=>{
  let ok=gk.save&&!TIMEY.test(q);
  if(a.startsWith('??')){a=a.replace(/^\?+\s*/,'');ok=false}
  if(!a){reply(FB());return}
  if(ok){const o=newOut();addMem([q],a,o);flush(o);renderSaved()}
  reply(a)
 }).catch(e=>{gk.errs=[...(gk.errs||[]),String(e.message||e).slice(0,80)].slice(-5);S.set('gk',gk);reply(L().aiErr+String(e.message||e).slice(0,90)+'. '+FB())})}
/* ===== অনুবাদক / Translator ===== */
const TMS=['off','bn2en','en2bn','auto'];
function tmLabel(){const m=cfg.tm||'off',b=$('tmb');if(!b)return;b.textContent='🌐 '+L()['tm'+TMS.indexOf(m)];b.classList.toggle('on',m!=='off')}
$('tmb').onclick=()=>{cfg.tm=TMS[(TMS.indexOf(cfg.tm||'off')+1)%4];S.set('cfg',cfg);tmLabel();if(rec){try{rec.abort()}catch(e){}rec=null}};
async function trText(text,to){
 if(aiProv()){
  const sys='You are a professional translator. Translate the user text into '+(to==='en'?'natural English':'natural Bengali (বাংলা)')+'. Output ONLY the translation, nothing else. Keep the meaning, tone and names.';
  return aiCall(sys,text,.2)}
 const r=await fetch('https://api.mymemory.translated.net/get?q='+enc(text)+'&langpair='+(to==='en'?'bn|en':'en|bn'));
 if(!r.ok)throw new Error('HTTP '+r.status);const d=await r.json(),t=d.responseData&&d.responseData.translatedText;
 if(!t)throw new Error('empty');return new DOMParser().parseFromString(t,'text/html').body.textContent}
const trTarget=q=>cfg.tm==='bn2en'?'en':cfg.tm==='en2bn'?'bn':(/[\u0980-\u09FF]/.test(q)?'en':'bn');
function trReply(q,to){$('art').textContent=L().think;$('art').dataset.init='0';
 trText(q,to).then(t=>reply(t)).catch(e=>reply(L().tmNeed+' '+String(e.message||e).slice(0,60)))}
function ask(q){$('yot').textContent=q;chat.push({r:'u',t:q});
 const tx=q.match(/^\s*(?:translate|অনুবাদ(?:\s*করো|\s*কর)?)\s*[:：\-]?\s*([\s\S]+)$/i),tmOn=cfg.tm&&cfg.tm!=='off';
 if(tmOn||tx){const sr=tx?tx[1].trim():q;if(sr){$('lc').innerHTML='';trReply(sr,tmOn?trTarget(sr):(/[\u0980-\u09FF]/.test(sr)?'en':'bn'));return}}
 const ex=exact.get(norm(q));if(ex&&!ex.del){$('lc').innerHTML='';reply(ex.a);return}
 const c=cmd(q);if(c&&c.none){reply(L().noCall);return}
 if(c){setVM(false);reply(c.say||L().opening+' '+c.name);showLaunch(c);setTimeout(()=>tryOpen(c),500);return}
 $('lc').innerHTML='';const m=find(q);if(m){reply(m.a);return}
 const ba=BKP.length?bookAnswer(q):null;if(ba){reply(ba);return}
 if(gk.live&&aiProv()){aiReply(q);return}
 reply(FB())}
$('mic').onclick=()=>{if(vmOn)setVM(false);listen(v=>$('yot').textContent=v,ask,null)};
$('stop').onclick=()=>{setVM(false);if(rec){try{rec.abort()}catch(e){}rec=null}if(window.speechSynthesis)speechSynthesis.cancel();setState('idle')};

/* ===== কাজ ও তালিকা / Tasks & list ===== */
function renderTasks(){const left=tasks.filter(a=>!a.d).length;$('tl').textContent=tasks.length?left+' '+L().left:'';
 $('pb').style.width=(tasks.length?(tasks.length-left)/tasks.length*100:0)+'%';
 $('tlist').innerHTML=tasks.length?tasks.slice(0,3).map(a=>'<div class="i '+(a.d?'d':'')+'">• '+esc(a.t)+'</div>').join(''):'<div class="dim">'+L().noTasks+'</div>'}
function renderSaved(){$('hl').innerHTML=mem.length?mem.slice(-4).reverse().map(m=>'<div>'+esc(m.qs[0])+'</div>').join(''):'<div class="dim" style="border:0">'+L().noSaved+'</div>'}

/* ===== প্যানেল / Panels ===== */
function foldIn(r){r.querySelectorAll('p:not([data-f]),.mr:not([data-f])').forEach(e=>{e.dataset.f='1';if(e.id)return;
 if(e.tagName==='P'){if(e.textContent.length>100&&!e.querySelector('input,button,select,textarea,[id]'))e.classList.add('fold')}
 else{const i=e.querySelector('i');if(i&&i.textContent.length>60)e.classList.add('fold')}})}
function open(h){$('panel').innerHTML=h;foldIn($('panel'));$('sheet').classList.add('show')}
$('panel').addEventListener('click',e=>{const f=e.target.closest('.fold');if(f&&$('panel').contains(f))f.classList.toggle('o')});
new MutationObserver(()=>foldIn($('panel'))).observe($('panel'),{childList:true,subtree:true});
$('sheet').onclick=e=>{if(e.target.id==='sheet'){$('sheet').classList.remove('show');unlocked=false}};
document.querySelectorAll('[data-p]').forEach(b=>b.onclick=()=>panel(b.dataset.p));
$('tk').onclick=()=>panel('tasks');
function bindMic(btnId,inputId){const b=$(btnId),i=$(inputId);b.onclick=()=>listen(v=>i.value=v,v=>i.value=v,b)}
function bindMicLines(btnId,inputId){const b=$(btnId),i=$(inputId);b.onclick=()=>listen(()=>{},v=>{i.value+=(i.value&&!i.value.endsWith('\n')?'\n':'')+v},b)}
function panel(n){const l=L();if(n!=='memory'&&n!=='book')unlocked=false;
 if(n==='memory'){
  const ed=!cfg.pin||unlocked,pinIn='<input id="pn" type="password" inputmode="numeric" placeholder="'+l.pinPh+'">';
  const lockUI=!cfg.pin?'<p class="dim">'+l.lockhint+'</p>'+pinIn+'<button class="s" id="pset">'+l.setpin+'</button>'
   :!unlocked?'<p>'+l.locked+'</p>'+pinIn+'<button class="s" id="pun">'+l.unlock+'</button>':'<p class="dim">'+l.opened+'</p>';
  const form=ed?('<p>'+l.teach+'</p><p class="dim">'+l.hint+'</p>'+
   '<p class="dim">'+l.mode+'</p><select id="mmd"><option value="pair">'+l.mPair+'</option><option value="share">'+l.mShare+'</option></select>'+
   '<div class="f"><textarea id="mq" placeholder="'+l.q+'"></textarea><button id="mqb">🎤</button></div>'+
   '<div class="f"><textarea id="ma" placeholder="'+l.a+'"></textarea><button id="mab">🎤</button></div>'+
   '<button class="s" id="msv">'+l.save+'</button>'):'';
  const tools='<button class="s" id="mex">'+l.exp+'</button>'+(ed?'<button class="s" id="mim">'+l.imp+'</button>'+
   '<input type="file" id="mf" accept=".json,.txt,text/plain,application/json" style="display:none"><p class="dim">'+l.fmt+'</p>'+
   (mem.length?'<button class="s" id="mcl" style="background:#ff3b6b;color:#fff">'+l.clear+'</button>':''):'');
  const bottom=ed?(cfg.pin?'<button class="s" id="prm" style="background:#555;color:#fff">'+l.rmpin+'</button>':lockUI):'';
  open('<h3>'+l.mem+'</h3>'+(ed?'':lockUI)+form+'<p id="mmsg" class="dim"></p><p>'+l.total+': <b>'+mem.length+'</b></p><input id="msr" placeholder="'+l.search+'"><div id="mlist"></div>'+tools+bottom);
  const rl=()=>{$('mlist').innerHTML=memList($('msr').value).map(m=>'<div class="qa" style="padding-right:'+(ed?'34px':'10px')+'"><b>'+l.q+' ('+m.qs.length+'):</b><br>'+m.qs.slice(0,6).map(q=>'• '+esc(q)).join('<br>')+(m.qs.length>6?'<br>…':'')+'<br><b>'+l.a+':</b> '+esc(m.a)+(ed?'<u data-d="'+m.uid+'">✕</u>':'')+'</div>').join('');
   document.querySelectorAll('[data-d]').forEach(u=>u.onclick=async()=>{await delMem(+u.dataset.d);renderSaved();panel('memory')})};
  rl();$('msr').oninput=rl;
  const msg=t=>{$('mmsg').textContent=t};
  if($('pset'))$('pset').onclick=()=>{const v=$('pn').value.trim();if(v.length<4){msg(l.pinShort);return}cfg.pin=hp(v);S.set('cfg',cfg);unlocked=true;panel('memory');$('mmsg').textContent=l.pinSet};
  if($('pun'))$('pun').onclick=()=>{if(hp($('pn').value.trim())===cfg.pin){unlocked=true;panel('memory')}else msg(l.wrong)};
  if($('prm'))$('prm').onclick=()=>{cfg.pin='';S.set('cfg',cfg);unlocked=false;panel('memory')};
  if($('msv')){
   $('mmd').value=cfg.mm||'pair';
   bindMicLines('mab','ma');bindMicLines('mqb','mq');
   $('msv').onclick=async()=>{const mode=$('mmd').value;cfg.mm=mode;S.set('cfg',cfg);
    const lines=z=>z.split('\n').map(s=>s.trim()).filter(Boolean);
    if(mode==='pair'){
     const qL=lines($('mq').value),aL=lines($('ma').value);
     if(!qL.length||!aL.length){msg(l.empty);return}
     if(aL.length!==1&&aL.length!==qL.length){msg(l.mism.replace('{q}',qL.length).replace('{a}',aL.length));return}
     const o=newOut();qL.forEach((q,i)=>addMem([q],aL.length===1?aL[0]:aL[i],o));
     await flush(o);renderSaved();panel('memory');$('mmsg').textContent=l.done+' ('+qL.length+l.variants+')';return}
    const qs=[...new Set(lines($('mq').value))],a=$('ma').value.trim();
    if(!qs.length||!a){msg(l.empty);return}
    const o=newOut();addMem(qs,a,o);await flush(o);renderSaved();panel('memory');$('mmsg').textContent=l.done};
   $('mim').onclick=()=>$('mf').click();
   $('mf').onchange=e=>{const f=e.target.files[0];if(!f)return;const fr=new FileReader();
    fr.onload=async()=>{const list=parseImport(String(fr.result)),o=newOut();list.forEach(x=>addMem(x.qs,x.a,o));await flush(o);renderSaved();panel('memory');$('mmsg').textContent=list.length+l.imported};fr.readAsText(f)};
   if($('mcl'))$('mcl').onclick=async function(){if(!this.dataset.s){this.dataset.s=1;this.textContent=l.sure;return}await clearAll();renderSaved();panel('memory')};
  }
  $('mex').onclick=async()=>{const d=new Date(),nm='archer-memory-'+d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate()+'.json',
   data=JSON.stringify(mem.map(m=>({qs:m.qs,a:m.a}))),bl=new Blob([data],{type:'application/json'});
   try{const f=new File([bl],nm,{type:'application/json'});if(navigator.canShare&&navigator.canShare({files:[f]})){await navigator.share({files:[f],title:nm});return}}catch(e){if(e&&e.name==='AbortError')return}
   const u=URL.createObjectURL(bl),a=document.createElement('a');a.href=u;a.download=nm;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),4000)};
 }
 if(n==='chat'){
  open('<h3>'+l.chat+'</h3>'+chat.map(m=>'<div class="m '+m.r+'">'+esc(m.t)+'</div>').join('')+
   '<div class="f"><input id="ci" placeholder="'+l.typeHere+'"><button id="cmb">🎤</button></div><button class="s" id="cb">'+l.send+'</button>');
  bindMic('cmb','ci');
  const go=()=>{const v=$('ci').value.trim();if(v){ask(v);panel('chat')}};$('cb').onclick=go;$('ci').onkeydown=e=>{if(e.key==='Enter')go()}}
 if(n==='soul'){
  open('<h3>'+l.soul+'</h3><p>'+l.soulD+'</p><input id="si" value="'+esc(FB())+'"><button class="s" id="sb">'+l.save+'</button>');
  $('sb').onclick=()=>{cfg.fb[cfg.lang]=$('si').value.trim()||l.fb;S.set('cfg',cfg);$('sheet').classList.remove('show')}}
 if(n==='settings'){
  open('<h3>'+l.set+'</h3><p>'+l.lang+'</p><select id="sl"><option value="bn">বাংলা</option><option value="en">English</option></select>'+
   '<p>'+l.vlang+'</p><select id="sv2"><option value="ui">'+l.vui+'</option><option value="bn">বাংলা</option><option value="en">English</option></select><p>'+l.voiceOut+'</p><select id="ss"><option value="1">'+l.on+'</option><option value="0">'+l.off+'</option></select><button class="s" id="sv">'+l.save+'</button><button class="s" id="sct" style="background:#000;color:#fff;border:1.5px solid var(--g)">📞 '+l.ctT+'</button><button class="s" id="sal" style="background:#000;color:#fff;border:1.5px solid var(--o)">🤖 '+l.alT+'</button>');
  $('sct').onclick=contactsPanel;$('sal').onclick=autoPanel;
  $('sl').value=cfg.lang;$('sv2').value=cfg.vl||'ui';$('ss').value=cfg.speak?'1':'0';
  $('sv').onclick=()=>{cfg.lang=$('sl').value;cfg.vl=$('sv2').value;cfg.speak=$('ss').value==='1';S.set('cfg',cfg);$('art').dataset.init='';applyLang();$('yot').textContent='…';$('sheet').classList.remove('show')}}
 if(n==='tasks'){
  open('<h3>'+l.tasks+'</h3>'+(tasks.length?tasks.map((a,i)=>'<p data-i="'+i+'" style="cursor:pointer" class="'+(a.d?'d':'')+'">'+(a.d?'✔ ':'○ ')+esc(a.t)+'</p>').join(''):'<p class="dim">'+l.noTasks+'</p>')+
   '<input id="ti" placeholder="'+l.newTask+'"><button class="s" id="tb">'+l.add+'</button>');
  document.querySelectorAll('#panel p[data-i]').forEach(p=>p.onclick=()=>{tasks[p.dataset.i].d^=1;S.set('tasks',tasks);renderTasks();panel('tasks')});
  $('tb').onclick=()=>{const v=$('ti').value.trim();if(v){tasks.push({t:v,d:0});S.set('tasks',tasks);renderTasks();panel('tasks')}}}
}
function contactsPanel(){const l=L();
 open('<h3>📞 '+l.ctT+'</h3><p>'+l.ctD+'</p><input id="cn" placeholder="'+l.ctName+'"><input id="cm" type="tel" inputmode="tel" placeholder="'+l.ctNum+'"><button class="s" id="cadd">'+l.add+'</button><p id="cmsg" class="dim"></p>'+
  (contacts.length?contacts.map((c,i)=>'<div class="qa"><b>'+esc(c.n)+'</b><br>'+esc(c.m)+'<u data-ci="'+i+'">✕</u></div>').join(''):'<p class="dim">'+l.ctNone+'</p>'));
 $('cadd').onclick=()=>{const n=$('cn').value.trim(),m=bd($('cm').value).replace(/[^\d+]/g,'');
  if(!n||m.replace(/\D/g,'').length<6){$('cmsg').textContent=l.ctBad;return}
  contacts.push({n,m});S.set('contacts',contacts);contactsPanel()};
 document.querySelectorAll('[data-ci]').forEach(u=>u.onclick=()=>{contacts.splice(+u.dataset.ci,1);S.set('contacts',contacts);contactsPanel()})}

/* ===== এআই দিয়ে অটো শেখা / Auto-learn (Gemini + ChatGPT) ===== */
let AL={on:false,n:0};const GKN=20,GPN=10,gkDef={},gkIds=['alk'],gpIds=[];for(let i=2;i<=GKN;i++){gkDef['key'+i]='';gkIds.push('alk'+i)}for(let i=1;i<=GPN;i++){gkDef['pk'+i]='';gpIds.push('alq'+i)}
function gkParInputs(l){const bn=cfg.lang==='bn',dg=n=>bn?String(n).replace(/\d/g,d=>'০১২৩৪৫৬৭৮৯'[d]):String(n);
 let h='<div class="mh">'+(bn?'⚡ একসাথে কাজের Gemini key (১০টা)':'⚡ Work-together Gemini keys (10)')+'</div><p class="dim">'+(bn?'এখানের key-গুলো পালা করে নয়, সবগুলো একই সময়ে একসাথে কাজ করবে। প্রতিটা key নিজের আলাদা কাজ করবে, তাই শেখা অনেক দ্রুত হবে। অটো শেখার সময় এগুলো ওপরের পালা-করা key-র সাথে মিলিয়েই চলে।':'Keys here do not take turns: all of them work at the same time. Each key does its own separate work, so learning is much faster. During auto-learn they run alongside the keys above.')+'</p>';
 for(let i=1;i<=GPN;i++)h+='<input id="'+gpIds[i-1]+'" type="password" placeholder="'+(bn?'একসাথের Gemini key ':'Work-together Gemini key ')+dg(i)+'" value="'+esc(gk['pk'+i]||'')+'">';
 return h}
function gkInputs(l){const bn=cfg.lang==='bn',dg=n=>bn?String(n).replace(/\d/g,d=>'০১২৩৪৫৬৭৮৯'[d]):String(n);let h='';
 for(let i=1;i<=GKN;i++){const v=i>1?gk['key'+i]:gk.key,ph=l['alKey'+(i>1?i:'')]||('Gemini API key '+dg(i)+(bn?' (ইচ্ছা হলে)':' (optional)'));
  if(i===7)h+='<details><summary style="font-size:12px;font-weight:800;color:var(--c);padding:8px 0;cursor:pointer">'+(bn?'আরও Gemini key (৭–২০)':'More Gemini keys (7–20)')+'</summary>';
  h+='<input id="'+gkIds[i-1]+'" type="password" placeholder="'+ph+'" value="'+esc(v||'')+'">'}
 return h+'</details>'}
const gk=Object.assign(gkDef,{key:'',model:'gemini-2.5-flash',topic:'',okey:'',omodel:'gpt-4o-mini',prov:'g',mode:'c',ci:0,ckey:'',cmodel:'claude-sonnet-5-5',live:1,save:1,bg:1,seen:[],selfAuto:0,selfDaily:1,pend:null,slog:[],errs:[]},S.get('gk',{}));
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
/* Gemini: ২০টা key একসাথে — পালা করে ব্যবহার, একটা ফেল করলে পরেরটা */
const isKnown=z=>{const e=find(z);return !!(e&&!e.del)};
let gkI=0;const gKeysR=()=>{const a=[gk.key];for(let i=2;i<=GKN;i++)a.push(gk['key'+i]);return a.filter(Boolean)};
const gKeysP=()=>{const a=[];for(let i=1;i<=GPN;i++)a.push(gk['pk'+i]);return a.filter(Boolean)};
const gKeys=()=>[...gKeysR(),...gKeysP()];
async function gemFetch(model,body,keys){
 const ks=keys||gKeys();if(!ks.length)throw new Error('no Gemini key');
 const st=gkI++%ks.length;let last;
 for(let i=0;i<ks.length;i++){
  const k=ks[(st+i)%ks.length];
  try{
   const r=await fetch('https://generativelanguage.googleapis.com/v1beta/models/'+encodeURIComponent(model)+':generateContent?key='+encodeURIComponent(k),{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)});
   if(r.ok)return r;last=await httpErr(r)}
  catch(e){last=e}}
 throw last}
function alStatus(t){const e=$('alst');if(e)e.textContent=t}
function mkPrompt(topic,lang,recent){return 'You are helping build an offline Q&A assistant. Topic: '+topic+'. Write in '+(lang==='bn'?'Bengali (বাংলা)':'English')+'. Create 25 different, useful questions that people really ask about this topic, each with a short correct answer (1 to 2 sentences, only facts you are sure about; skip a question if unsure). For each question give 3 different natural ways to ask it (different wording and word order). Return ONLY a JSON array like [{"q":["way 1","way 2","way 3"],"a":"answer"}]. Do not repeat these already covered questions: '+recent.join(' | ')+'. Prefer a new sub-area (variation #'+Math.floor(Math.random()*1e6)+').'}
function mkCurPrompt(lang,seeds,known){return 'I am Archer, an endlessly curious AI that wants to understand the whole world, not just memorize answers. Here are some things I already know: '+known.join(' | ')+'. '+(seeds.length?'My owner recently asked about: '+seeds.join(' | ')+'. ':'')+'Now be my teacher. Pick new areas across ALL subjects of the world (science, nature, space, the human body, health, history, religion, money, technology, daily life, machines, food, animals, language, culture, safety, psychology and more) and connect them to what I already know. Include many cause-and-effect questions such as "what happens if I do this" and "what happens if that happens", plus why and how questions. Write in '+(lang==='bn'?'natural Bengali (বাংলা)':'English')+'. Give 25 items. For each, give the question in 3 different natural ways, and a clear true answer of 1 to 3 sentences that explains the reason or the result (only facts you are sure about, skip if unsure). Return ONLY a JSON array like [{"q":["way 1","way 2","way 3"],"a":"explanation"}]. Do not repeat these: '+known.join(' | ')+'. Variation #'+Math.floor(Math.random()*1e6)+'.'}
const CONV=['greetings and saying hello at different times of day','introducing myself: who I am, what my name is, who made me','asking how the owner is feeling and replying to how they feel','polite words: please, thank you, sorry, you are welcome','good morning, good night and saying goodbye warmly','making the owner happy: compliments, praise and encouragement','comforting the owner when they are sad, tired, angry or stressed','small talk: weather, food, family, daily routine, hobbies','offering help and asking what the owner wants me to do','what I can do and what I cannot do, answered honestly and politely','when I do not know an answer: reply politely and ask the owner to teach me','jokes, fun and light playful conversation','respectful talk: showing respect and loyalty to my owner, being humble','festival, prayer and special day wishes','motivation, good advice and positive thoughts','simple plans, reminders and talk about the time of day','when the owner says I am wrong, repeats a question or is not satisfied','longer friendly chats: follow-up questions and keeping the conversation going'];
function mkConvPrompt(stage,level,lang,recent,topic){return 'I am a brand-new AI assistant named Archer. I know nothing yet, so please teach me conversation from the very basics. My goal is to keep my owner happy: be warm, polite, respectful, cheerful and helpful. '+(level>0?'This is level '+(level+1)+': go beyond the basics with richer, more natural and more varied situations than before. ':'')+'The lesson today is: '+stage+'.'+(topic?' Extra focus requested by my owner: '+topic+'.':'')+' Write in '+(lang==='bn'?'natural everyday Bengali (বাংলা)':'English')+'. Give me 25 different things my owner might say to me in this lesson, and for each one the best reply I should give (1 to 2 short, warm sentences). For each thing the owner might say, also give 3 different natural ways of saying it (different wording and word order). Return ONLY a JSON array like [{"q":["way 1","way 2","way 3"],"a":"my reply"}]. Do not repeat these already learned: '+recent.join(' | ')+'. Variation #'+Math.floor(Math.random()*1e6)+'.'}
async function httpErr(r){let m='';try{const j=await r.json();m=(j.error&&j.error.message)||''}catch(e){}const er=new Error(m||('HTTP '+r.status));er.code=r.status;return er}
function parseItems(t){t=String(t).replace(/```json|```/g,'').trim();const a0=t.search(/[\[{]/);if(a0>0)t=t.slice(a0);const e0=Math.max(t.lastIndexOf(']'),t.lastIndexOf('}'));if(e0>0)t=t.slice(0,e0+1);let j=JSON.parse(t);if(!Array.isArray(j)&&j&&typeof j==='object')j=Object.values(j).find(Array.isArray)||[];return Array.isArray(j)?j:[]}
async function gemBatch(pr,keys){
 const r=await gemFetch(gk.model,{contents:[{parts:[{text:pr}]}],generationConfig:{temperature:1,responseMimeType:'application/json'}},keys);
 if(!r.ok)throw await httpErr(r);
 const d=await r.json();return parseItems((d.candidates&&d.candidates[0]&&d.candidates[0].content&&d.candidates[0].content.parts||[]).map(z=>z.text||'').join(''))}
async function claBatch(pr){return parseItems(await aiCall('You output only valid JSON and nothing else.',pr,1,'c',8192))}
async function oaiBatch(pr){
 const r=await fetch('https://api.openai.com/v1/chat/completions',{method:'POST',headers:{'Content-Type':'application/json','Authorization':'Bearer '+gk.okey},body:JSON.stringify({model:gk.omodel,messages:[{role:'user',content:pr+' Wrap the array in a JSON object like {"items":[...]}.'}],response_format:{type:'json_object'},temperature:1})});
 if(!r.ok)throw await httpErr(r);
 const d=await r.json();return parseItems(d.choices[0].message.content)}
async function autoLearn(topic,lang,provs,mode){
 AL={on:true,n:0};const t0=Date.now(),recent=mem.slice(-40).map(m=>m.qs[0]),retry=[],l=L(),dead={},AUTO=['general knowledge','Bangladesh (history, geography, culture, government)','science and nature','world history and geography','health and fitness','Islam basics','technology and computers','sports','money, business and trading basics','everyday friendly conversation (greetings, how are you, thanks, who are you, what can you do)','language and grammar','cooking and food','travel','education and careers'];let ti=0,wc=0,ci=gk.ci||0;
 const tick=setInterval(()=>{if(AL.on){const sec=Math.round((Date.now()-t0)/1000);alStatus(l.alRun.replace('{n}',AL.n).replace('{s}',Math.floor(sec/60)+':'+String(sec%60).padStart(2,'0')))}},1000);
 let wl=null;try{wl=await navigator.wakeLock.request('screen')}catch(e){}
 const skipL=()=>{const r=recent.slice(-30),pool=mem.length>30?Array.from({length:50},()=>mem[Math.floor(Math.random()*mem.length)].qs[0]):[];return [...new Set([...r,...pool])]};
 const worker=async(pv,pin)=>{const dk=pin?'g'+pin:pv;while(AL.on&&!dead[dk]){let idx=-1;
  try{let pr;
   if(mode==='c'){idx=retry.length?retry.shift():ci++;pr=mkConvPrompt(CONV[idx%CONV.length],Math.floor(idx/CONV.length),lang,skipL(),topic)}
   else if(mode==='w')pr=mkCurPrompt(wc++%2?(lang==='bn'?'en':'bn'):lang,(gk.seen||[]).slice(-6),mem.length?Array.from({length:Math.min(25,mem.length)},()=>mem[Math.floor(Math.random()*mem.length)].qs[0]):[]);
   else pr=mkPrompt(topic||AUTO[ti++%AUTO.length],lang,skipL());
   const items=await(pv==='o'?oaiBatch:pv==='c'?claBatch:pv==='g'?(pr2=>gemBatch(pr2,pin?[pin]:(gKeysR().length?gKeysR():gKeys()))):gemBatch)(pr),o=newOut();let add=0;
   items.forEach(it=>{const qs=[...new Set((Array.isArray(it.q)?it.q:[it.q]).map(z=>String(z||'').trim()).filter(Boolean))],a=String(it.a||'').trim();
    if(!qs.length||!a||qs.some(isKnown))return;addMem(qs,a,o);add++;recent.push(qs[0])});
   await flush(o);AL.n+=add;renderSaved();if(idx>=0){gk.ci=Math.max(gk.ci||0,idx+1);S.set('gk',gk)}await sleep(1200)}
  catch(e){if(idx>=0)retry.push(idx);if(e.code===429&&!/quota|billing/i.test(e.message||''))await sleep(15000);else if(e.code>=400&&e.code<500)dead[dk]=(pv==='o'?'ChatGPT: ':pv==='c'?'Claude: ':'Gemini'+(pin?' (…'+pin.slice(-4)+')':'')+': ')+e.message;else await sleep(3000)}}};
 await Promise.all(provs.flatMap(pv=>{if(pv!=='g')return Array.from({length:2},()=>worker(pv));const R=gKeysR().length,P=gKeysP();const w=[];if(R||!P.length)for(let i=0;i<Math.max(1,R)*2;i++)w.push(worker('g'));P.forEach(k=>{w.push(worker('g',k),worker('g',k))});return w}));clearInterval(tick);AL.on=false;try{if(wl)wl.release()}catch(e){}
 const er=Object.values(dead).join(' | ');alStatus((er?l.alErr+er+'. ':'')+l.alDone.replace('{n}',AL.n));const bt=$('algo');if(bt)bt.disabled=false}
function autoPanel(){const l=L();
 if(cfg.pin&&!unlocked){open('<h3>🤖 '+l.alT+'</h3><p>'+l.alLock+'</p>');return}
 const oo=v=>'<option value="1"'+(v?' selected':'')+'>'+l.on+'</option><option value="0"'+(v?'':' selected')+'>'+l.off+'</option>';
 const siBlock=selfBlock(l);
 open('<h3>🤖 '+l.alT+'</h3><p>'+l.alD+'</p><p class="dim">'+l.alProg.replace('{n}',gk.ci||0)+'</p><p class="dim">'+l.alProv+'</p><select id="alp"><option value="g">Gemini</option><option value="o">ChatGPT</option><option value="c">Claude</option></select>'+
  gkInputs(l)+gkParInputs(l)+'<input id="alm" placeholder="'+l.alModel+'" value="'+esc(gk.model)+'">'+
  '<input id="alok" type="password" placeholder="'+l.alKeyO+'" value="'+esc(gk.okey)+'"><input id="alom" placeholder="'+l.alModelO+'" value="'+esc(gk.omodel)+'">'+
  '<input id="alck" type="password" placeholder="'+l.alKeyC+'" value="'+esc(gk.ckey)+'"><input id="alcm" placeholder="'+l.alModelC+'" value="'+esc(gk.cmodel)+'">'+
  '<div class="mh">'+l.lvH+'</div><p class="dim">'+l.lvK+'</p>'+
  '<p>'+l.lvL+'</p><select id="alv">'+oo(gk.live)+'</select>'+
  '<p>'+l.lvS+'</p><select id="als">'+oo(gk.save)+'</select>'+
  '<p>'+l.lvB+'</p><select id="alb">'+oo(gk.bg)+'</select><p class="dim">'+l.lvD.replace('{n}',gk.runs&&gk.runs.d===dayKey()?gk.runs.s.reduce((a,b)=>a+b,0):0)+'</p>'+
  siBlock+'<p class="dim">'+l.alMode+'</p><select id="alc"><option value="c">'+l.alMc+'</option><option value="k">'+l.alMk+'</option><option value="w">'+l.alMw+'</option></select>'+
  '<input id="alt" placeholder="'+l.alTopic+'" value="'+esc(gk.topic)+'">'+
  '<select id="all"><option value="bn">বাংলা</option><option value="en">English</option></select>'+
  '<button class="s" id="algo">'+l.alStart+'</button><button class="s" id="alsp" style="background:#ff3b6b;color:#fff">'+l.alStop+'</button><p id="alst" class="dim"></p>');
 $('all').value=cfg.lang;$('alp').value=(gk.prov==='o'||gk.prov==='c')?gk.prov:'g';$('alc').value=gk.mode==='k'?'k':gk.mode==='w'?'w':'c';$('algo').disabled=AL.on;
 const kv=()=>{gk.key=$('alk').value.trim();for(let i=2;i<=GKN;i++)gk['key'+i]=$('alk'+i).value.trim();for(let i=1;i<=GPN;i++)gk['pk'+i]=$('alq'+i).value.trim();gk.model=$('alm').value.trim()||'gemini-2.5-flash';gk.okey=$('alok').value.trim();gk.omodel=$('alom').value.trim()||'gpt-4o-mini';gk.prov=$('alp').value;gk.ckey=$('alck').value.trim();gk.cmodel=$('alcm').value.trim()||'claude-sonnet-5-5';S.set('gk',gk)};
 [...gkIds,...gpIds,'alm','alok','alom','alck','alcm'].forEach(i=>$(i).oninput=kv);$('alp').onchange=kv;
 $('alv').onchange=()=>{gk.live=+$('alv').value;S.set('gk',gk)};
 $('als').onchange=()=>{gk.save=+$('als').value;S.set('gk',gk)};
 $('alb').onchange=()=>{gk.bg=+$('alb').value;S.set('gk',gk)};
 $('alsp').onclick=()=>{AL.on=false};
 selfBind();
 $('algo').onclick=()=>{kv();gk.topic=$('alt').value.trim();gk.mode=$('alc').value;S.set('gk',gk);
  const provs=[gk.prov].filter(hasK);
  if(!provs.length){alStatus(l.alNeed);return}
  $('algo').disabled=true;autoLearn(gk.topic,$('all').value,provs,gk.mode)}}
/* ব্যাকগ্রাউন্ডে নিজে নিজে শেখা: অ্যাপ খোলা থাকলে, সাম্প্রতিক প্রশ্নের বিষয় ধরে */
const dayKey=()=>{const d=new Date();return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate()};
async function bgLearn(){
 if(!gk.bg||!aiProv()||AL.on)return;
 const h=new Date().getHours(),sl=h<12?0:h<18?1:2,day=dayKey();
 if(!gk.runs||gk.runs.d!==day)gk.runs={d:day,s:[0,0,0]};
 if(gk.runs.s[sl])return;
 gk.runs.s[sl]=1;S.set('gk',gk);
 const seen=gk.seen||[],topic=seen.length?'follow-ups and related subjects to these questions the owner asked: '+seen.join(' | '):'';
 const tm=setTimeout(()=>{AL.on=false},300000);
 try{await autoLearn(topic,cfg.lang,[aiProv()],'w')}catch(e){}
 clearTimeout(tm);
 try{if(gk.selfDaily&&!gk.pend&&gk.ckey){await selfPropose();if(gk.selfAuto)selfApply();else showUpd()}}catch(e){gk.errs=[...(gk.errs||[]),String(e.message||e).slice(0,80)].slice(-5);S.set('gk',gk)}}
/* ===== নিজেকে উন্নত করা / Self-improvement ===== */
async function selfPropose(){
 if(!gk.ckey)throw new Error(L().siNeedC);
 const lang=cfg.lang==='bn'?'Bengali':'English';
 const sys='You are the self-improvement engine of Archer, a single-file web voice assistant (HTML, CSS and JavaScript in one file). You receive its COMPLETE source code. Think as Archer itself: what would make Archer more helpful, smarter, more reliable and more pleasant for its owner? Use the owner recent questions and recent problems as hints. Propose a SMALL and SAFE set of improvements (at most 3). Return ONLY one JSON object: {"summary":"1 to 3 sentences in '+lang+' saying what changes","wish":"Archer own wish in first person, in '+lang+'","edits":[{"find":"text copied EXACTLY from the code that occurs exactly once","replace":"new text"}],"add_js":"optional new JavaScript added at the end of the main script, inside the same scope, so it can use every existing function and variable","add_css":"optional extra CSS"}. Rules: keep every existing feature working (memory, voice, translator, live AI, learning, self-improvement); do not output the whole file; keep each find short but unique; never touch the head script that contains the word ARCHER_SHELL; never add requests to any new website; never use eval, new Function, WebSocket, sendBeacon, XMLHttpRequest, document.write, window.top, parent, import(), or anything with the text archer_ ; do not write a closing script tag or closing style tag inside the values.';
 const usr='Owner language mode: '+lang+'.\nRecent owner questions: '+(gk.seen||[]).join(' | ')+'\nRecent problems: '+(gk.errs||[]).join(' | ')+'\n\nCOMPLETE SOURCE CODE:\n'+SRC;
 let t=await aiCall(sys,usr,.6,'c',12000);
 t=t.replace(/```json|```/g,'').trim();const i=t.indexOf('{'),j=t.lastIndexOf('}');
 const o=JSON.parse(t.slice(i,j+1));
 if(!o||(!(o.edits&&o.edits.length)&&!o.add_js&&!o.add_css))throw new Error('no changes');
 buildCode(o);
 gk.pend={summary:String(o.summary||'').slice(0,400),wish:String(o.wish||'').slice(0,300),edits:o.edits||[],add_js:o.add_js||'',add_css:o.add_css||'',t:Date.now()};S.set('gk',gk);
 return gk.pend}
function buildCode(o){
 let c=SRC;
 (o.edits||[]).forEach(e=>{if(!e||typeof e.find!=='string'||typeof e.replace!=='string'||!e.find)throw new Error('bad edit');
  const n=c.split(e.find).length-1;if(n!==1)throw new Error('edit not unique ('+n+')');c=c.replace(e.find,()=>e.replace)});
 if(o.add_js){if(/<\/script/i.test(o.add_js))throw new Error('bad js');const k='/*ARCHER_'+'END*/';if(c.split(k).length!==2)throw new Error('end marker');c=c.replace(k,()=>o.add_js+'\n'+k)}
 if(o.add_css){if(/<\/style/i.test(o.add_css))throw new Error('bad css');c=c.replace('</style>',()=>o.add_css+'\n</style>')}
 const sh=SH();if(!sh)throw new Error('no shell');sh.vet(c);return c}
function selfApply(){const p=gk.pend;if(!p)return;const c=buildCode(p);gk.pend=null;gk.slog=[...(gk.slog||[]),{t:Date.now(),s:p.summary}].slice(-8);S.set('gk',gk);SH().apply(c,p.summary)}
function showUpd(){if(!gk.pend)return;$('lc').innerHTML='<button class="lbtn" id="ub">'+L().siBanner+'</button>';$('ub').onclick=()=>autoPanel()}
function selfBlock(l){
 const oo=v=>'<option value="1"'+(v?' selected':'')+'>'+l.on+'</option><option value="0"'+(v?'':' selected')+'>'+l.off+'</option>';
 const sh=SH(),inf=sh?sh.info():{custom:0,prev:0,log:[]},p=gk.pend;
 return '<div class="mh">'+l.siH+'</div><p class="dim">'+l.siD+'</p><p>'+l.siA+'</p><select id="alx">'+oo(gk.selfAuto)+'</select><p>'+l.siDy+'</p><select id="aly">'+oo(gk.selfDaily)+'</select><button class="s" id="alsi">'+l.siNow+'</button>'+
 (p?'<div class="qa" style="padding-right:10px"><b>'+l.siP+'</b><br>'+esc(p.summary)+'<br><i>'+esc(p.wish)+'</i></div><button class="s" id="alap">'+l.siApply+'</button><button class="s" id="aldn" style="background:#555;color:#fff">'+l.siRej+'</button>':'')+
 '<p class="dim">'+l.siVer+(inf.custom?l.siCust:l.siBuilt)+'</p>'+(inf.log||[]).slice(-4).map(z=>'<p class="dim">'+esc(new Date(z.t).toLocaleString()+' — '+z.n)+'</p>').join('')+
 (inf.custom?'<button class="s" id="alrb" style="background:#555;color:#fff">'+l.siBack+'</button><button class="s" id="alrs" style="background:#555;color:#fff">'+l.siReset+'</button>':'')}
function selfBind(){const l=L(),sh=SH();
 $('alx').onchange=()=>{gk.selfAuto=+$('alx').value;S.set('gk',gk)};
 $('aly').onchange=()=>{gk.selfDaily=+$('aly').value;S.set('gk',gk)};
 $('alsi').onclick=async()=>{$('alsi').disabled=true;alStatus(l.siBusy);try{await selfPropose();autoPanel();alStatus(l.siOk)}catch(e){$('alsi').disabled=false;alStatus(l.alErr+String(e.message||e).slice(0,120))}};
 if($('alap'))$('alap').onclick=()=>{try{selfApply()}catch(e){gk.pend=null;S.set('gk',gk);autoPanel();alStatus(l.alErr+String(e.message||e).slice(0,120))}};
 if($('aldn'))$('aldn').onclick=()=>{gk.pend=null;S.set('gk',gk);$('lc').innerHTML='';autoPanel()};
 if($('alrb'))$('alrb').onclick=()=>{if(sh)sh.rollback('manual: went back to the previous version')};
 if($('alrs'))$('alrs').onclick=function(){if(!this.dataset.s){this.dataset.s=1;this.textContent=l.sure;return}if(sh)sh.reset()}}
/* ===== উত্তর দিতে না পারা প্রশ্নের তালিকা ===== */
Object.assign(T.bn,{
mqH:'📝 উত্তর দিতে না পারা প্রশ্নের তালিকা',
mqD:'সারাদিন আপনি যে প্রশ্নগুলো করেছেন কিন্তু আর্চার উত্তর দিতে পারেনি, সেগুলো এখানে জমা থাকে। API key বসালেই (বা নিচের বাটন চাপলেই) আর্চার ওই সব প্রশ্নের উত্তর এআই-র কাছ থেকে শিখে মেমরিতে রাখবে এবং তালিকা খালি হয়ে যাবে। এআই ভুল করতে পারে, তাই পরে মেমরিতে দেখে নিন।',
mqOn:'API key দিলেই তালিকার প্রশ্নগুলো নিজে শিখবে',
mqN:'অপেক্ষায় থাকা প্রশ্ন: {n}টি',
mqNone:'তালিকা খালি, সব প্রশ্নের উত্তর জানা আছে',
mqGo:'তালিকার সব প্রশ্ন এখনই শিখুন',
mqClr:'তালিকা মুছুন',
mqRun:'তালিকা থেকে শিখছি… শেখা হয়েছে: {n}টি',
mqDone:'তালিকা থেকে শেখা শেষ। নতুন শেখা: {n}টি'});
Object.assign(T.en,{
mqH:'📝 Unanswered questions list',
mqD:'Every question you ask that Archer cannot answer is saved here. When you add an API key (or tap the button below), Archer learns the answers to all of them from the AI, saves them in Memory and empties the list. AI can make mistakes, so review Memory afterwards.',
mqOn:'Learn the listed questions by itself as soon as an API key is added',
mqN:'Questions waiting: {n}',
mqNone:'The list is empty, every question has an answer',
mqGo:'Learn all listed questions now',
mqClr:'Clear the list',
mqRun:'Learning from the list… learned: {n}',
mqDone:'Finished learning from the list. New items learned: {n}'});
let mqLast='',MQ={on:false,n:0,last:''};
function missAdd(q){q=String(q||'').trim();if(!q||q.length>200||TIMEY.test(q))return;
 const k=norm(q);if(!k)return;const e=exact.get(k);if(e&&!e.del)return;
 gk.miss=(gk.miss||[]).filter(z=>norm(z.q)!==k);gk.miss.push({q,t:Date.now()});gk.miss=gk.miss.slice(-500);S.set('gk',gk)}
const _ask=ask;ask=function(q){mqLast=q;return _ask(q)};
const _reply=reply;reply=function(t){try{if(mqLast&&typeof t==='string'&&t.endsWith(FB()))missAdd(mqLast)}catch(e){}mqLast='';return _reply(t)};
function missSt(t){const e=$('mqst');if(e)e.textContent=t}
async function missLearn(){
 if(MQ.on||AL.on||!aiProv()||!(gk.miss||[]).length)return;
 MQ.on=true;MQ.n=0;const l=L();missSt(l.mqRun.replace('{n}',0));
 const sys='You are a knowledgeable, honest teacher helping Archer, a voice assistant, learn answers. For each numbered question write a short correct answer of 1 to 3 sentences in the same language as the question. If you are not sure, or it needs live data (time, weather, news, prices), skip that question. Also give 2 other natural ways to ask the same question. Return ONLY a JSON array like [{"i":1,"q":["other way 1","other way 2"],"a":"answer"}] with no markdown.';
 try{
  while((gk.miss||[]).length){
   const batch=gk.miss.slice(0,12);
   const items=parseItems(await aiCall(sys,'Questions:\n'+batch.map((z,i)=>(i+1)+'. '+z.q).join('\n'),.3,null,4096)),o=newOut();
   items.forEach(it=>{const b=batch[(+it.i||0)-1],a=String(it.a||'').trim();if(!b||!a||/^\?\?/.test(a))return;
    const ex=(Array.isArray(it.q)?it.q:[]).map(z=>String(z||'').trim()).filter(Boolean);
    const qs=[...new Set([b.q,...ex])].filter(z=>z===b.q||!isKnown(z));addMem(qs,a,o);MQ.n++});
   await flush(o);
   const gone=new Set(batch.map(z=>z.t+z.q));gk.miss=gk.miss.filter(z=>!gone.has(z.t+z.q));S.set('gk',gk);
   renderSaved();missSt(l.mqRun.replace('{n}',MQ.n));await sleep(900)}
  missSt(l.mqDone.replace('{n}',MQ.n))
 }catch(e){missSt(l.alErr+String(e.message||e).slice(0,120))}
 MQ.on=false;missCnt()}
function missCnt(){const e=$('mqn');if(e){const n=(gk.miss||[]).length,l=L();e.textContent=n?l.mqN.replace('{n}',n):l.mqNone}}
function missAuto(){try{if(aiProv()&&(gk.miss||[]).length&&!MQ.on&&!AL.on)missLearn()}catch(e){}}
/* অটো-লার্ন প্যানেলে উত্তর না দিতে পারা প্রশ্নের তালিকা যোগ */
const _autoPanel=autoPanel;
autoPanel=function(){_autoPanel();try{
 const p=$('panel'),l=L();if(!p||!$('algo'))return;
 const n=(gk.miss||[]).length,d=document.createElement('div');
 d.innerHTML='<div class="mh">'+l.mqH+'</div><p class="dim">'+l.mqD+'</p><p class="dim">'+l.mqOn+'</p><p id="mqn">'+(n?l.mqN.replace('{n}',n):l.mqNone)+'</p>'+
  '<button class="s" id="mqgo">'+l.mqGo+'</button><button class="s" id="mqclr" style="background:#555;color:#fff">'+l.mqClr+'</button><p id="mqst" class="dim"></p>';
 p.appendChild(d);
 $('mqgo').onclick=async()=>{if(!aiProv()){missSt(l.alNeed);return}await missLearn()};
 $('mqclr').onclick=()=>{gk.miss=[];S.set('gk',gk);missCnt()};
 [...gkIds,...gpIds,'alok','alck'].forEach(id=>{const e=$(id);if(e)e.addEventListener('change',()=>setTimeout(missAuto,600))})
}catch(e){}};

/* ===== পাঠানো বাটন ও এন্টার / Send ===== */
const sendMsg=()=>{const v=$('mi').value.trim();if(!v)return;$('mi').value='';if(vmOn)setVM(false);ask(v)};
$('ms').onclick=sendMsg;
$('mi').addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();sendMsg()}});

/* ===== 👁 মনিটর: আপনার এআই আর API-র মধ্যে কী কথা হচ্ছে ===== */
const MON=[];
const monBn=()=>cfg.lang==='bn';
function monFmt(u,body){let o={};try{o=JSON.parse(body)}catch(e){}
 if(/anthropic/.test(u))return{p:'Claude',m:o.model||'',q:[o.system,...(o.messages||[]).map(z=>z.content)].filter(Boolean).join('\n\n')};
 if(/openai/.test(u))return{p:'ChatGPT',m:o.model||'',q:(o.messages||[]).map(z=>z.content).join('\n\n')};
 const m=u.match(/models\/([^:?]+)/);
 return{p:'Gemini',m:m?decodeURIComponent(m[1]):'',q:((o.contents||[])[0]&&o.contents[0].parts&&o.contents[0].parts[0]&&o.contents[0].parts[0].text)||''}}
function monAns(u,txt){let j=null;try{j=JSON.parse(txt)}catch(e){return txt}
 try{if(/anthropic/.test(u))return j.content.map(z=>z.text||'').join('');
  if(/openai/.test(u))return j.choices[0].message.content;
  return j.candidates[0].content.parts.map(z=>z.text||'').join('')}catch(e){}
 return (j.error&&j.error.message)?'⚠ '+j.error.message:txt}
const monHTML=()=>{
 if(!MON.length)return '<p class="dim">'+(monBn()?'এখনও এআই আর API-র মধ্যে কোনো কথোপকথন হয়নি। কিছু জিজ্ঞেস করুন বা শেখান, এখানে সরাসরি দেখা যাবে।':'No conversation between the AI and the API yet. Ask or teach something and it appears here live.')+'</p>';
 const bn=monBn(),cut=s=>{s=String(s||'');return s.length>1500?s.slice(0,1500)+' …':s};
 return MON.slice().reverse().map(e=>'<div class="qa" style="padding-right:10px"><b>'+new Date(e.t).toLocaleTimeString()+' · '+esc(e.p)+(e.m?' · '+esc(e.m):'')+'</b><br>'+
  '<span style="color:#19e6d0">'+(bn?'➡ আমার এআই পাঠাল:':'➡ AI sent:')+'</span><div style="white-space:pre-wrap;word-break:break-word">'+esc(cut(e.q))+'</div>'+
  '<span style="color:#22ff88">'+(bn?'⬅ API উত্তর দিল:':'⬅ API replied:')+'</span><div style="white-space:pre-wrap;word-break:break-word">'+(e.err?'⚠ '+esc(e.err):e.r==null?'…':esc(cut(e.r)))+'</div></div>').join('')};
function monLive(){const bx=$('monbox');if(bx&&$('sheet').classList.contains('show'))bx.innerHTML=monHTML()}
const _fetch=window.fetch.bind(window);
window.fetch=function(u,o){
 const s=String(u);
 if(!/api\.anthropic\.com|api\.openai\.com|generativelanguage\.googleapis\.com/.test(s))return _fetch(u,o);
 const f=monFmt(s,o&&o.body),e={t:Date.now(),p:f.p,m:f.m,q:f.q,r:null};MON.push(e);if(MON.length>30)MON.shift();monLive();
 return _fetch(u,o).then(r=>{r.clone().text().then(x=>{e.r=monAns(s,x);monLive()}).catch(()=>{});return r},er=>{e.err=String(er&&er.message||er).slice(0,200);monLive();throw er})};
function monPanel(){
 const H=monBn()?'এআই ↔ API কথোপকথন':'AI ↔ API conversation';
 if(cfg.pin&&!unlocked){open('<h3>👁 '+H+'</h3><p>'+L().alLock+'</p>');return}
 open('<h3>👁 '+H+'</h3><div id="monbox" style="max-height:62vh;overflow:auto">'+monHTML()+'</div><button class="s" id="monclr" style="background:#555;color:#fff">'+(monBn()?'মুছুন':'Clear')+'</button>');
 $('monclr').onclick=()=>{MON.length=0;monLive()}}
$('mon').onclick=monPanel;

/* ===== চ্যাট স্ক্রিন: খুললেই প্রথমে এটা আসে, 'প্রো ভার্সন' চাপলে আগের লুক ===== */
(function(){
Object.assign(T.bn,{chPro:'প্রো ভার্সন',chAsk:'আর্চারকে জিজ্ঞেস করুন',chS1:'কিছু শেখান',chS2:'বইয়ের পাতা থেকে শিখুন',chS3:'আজকের কাজ',chBack:'চ্যাট',chS4:'ছবি এডিট করুন'});
Object.assign(T.en,{chPro:'Pro version',chAsk:'Ask ARCHER',chS1:'Teach something',chS2:'Learn from book pages',chS3:"Today's tasks",chBack:'Chat',chS4:'Edit a photo'});
const chV=$('chv'),chM=$('chm'),chI=$('chi'),chG=$('chgo');
let chOn=true,chPend=null,imSrc=null;
const IC={
 send:'<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="#000" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 19V5M5 12l7-7 7 7"/></svg>',
 wave:'<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="#000" stroke-width="2.8" stroke-linecap="round"><path d="M5 10v4M9 6v12M13 3v18M17 8v8M21 11v2"/></svg>',
 stop:'<svg viewBox="0 0 24 24" width="16" height="16"><rect x="6" y="6" width="12" height="12" rx="2.5" fill="#000"/></svg>'};
function chShow(v){chOn=v;chV.style.display=v?'flex':'none';document.body.style.overflow=v?'hidden':'';if(v)chM.scrollTop=chM.scrollHeight}
function chUpd(){const has=chI.value.trim().length>0,m=has?'send':(vmOn||state==='speaking'||state==='listening')?'stop':'wave';if(chG.dataset.m!==m||!chG.innerHTML){chG.dataset.m=m;chG.innerHTML=IC[m]}}
function chBub(r,t){chV.classList.add('hasmsg');const d=document.createElement('div');d.className='cb '+r;d.textContent=t;chM.appendChild(d);chM.scrollTop=chM.scrollHeight;return d}
function chGo(){const v=chI.value.trim();if(!v)return;chI.value='';chUpd();if(vmOn)setVM(false);ask(v)}
chI.addEventListener('input',chUpd);
chI.addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();chGo()}});
chG.onclick=()=>{const m=chG.dataset.m;if(m==='send')chGo();else if(m==='stop')$('stop').onclick();else $('vm').onclick()};
$('chmic').onclick=function(){if(vmOn)setVM(false);listen(v=>{chI.value=v;chUpd()},v=>{chI.value=v;chUpd()},this)};
$('chmn').onclick=()=>{unlocked=false;menuPanel()};
$('chpl').onclick=()=>imPick();
$('chs4').onclick=()=>imPick();
$('bk2').onclick=()=>{chShow(true);imPick()};
$('chs1').onclick=()=>panel('memory');
$('chs2').onclick=()=>bookPanel();
$('chs3').onclick=()=>panel('tasks');
$('chnew').onclick=()=>{try{if(window.speechSynthesis)speechSynthesis.cancel()}catch(e){}setVM(false);chPend=null;imSrc=null;chM.innerHTML='';chV.classList.remove('hasmsg');chat.length=0;S.set('chat',[]);setState('idle')};
$('chpro').onclick=()=>chShow(false);
$('chback').onclick=()=>chShow(true);
const chT=document.querySelector('header b');if(chT){chT.onclick=()=>chShow(true);chT.title='💬'}
/* কথোপকথন চ্যাটে দেখানো */
const _chAsk=ask;ask=function(q){if(chPend&&chPend.isConnected&&chPend.classList.contains('wait'))chPend.remove();chBub('u',q);chPend=chBub('a','…');chPend.classList.add('wait');return _chAsk(q)};
const _chReply=reply;reply=function(t){const p=chPend;chPend=null;
 if(p&&p.isConnected){p.textContent=t;p.classList.remove('wait');chM.scrollTop=chM.scrollHeight}else if(typeof t==='string'&&t)chBub('a',t);
 return _chReply(t)};
const _chSS=setState;setState=function(s){_chSS(s);chUpd();const e=$('chst');if(e)e.textContent=s==='idle'?'':L()[s];$('chmic').classList.toggle('on',s==='listening')};
const _chVM=setVM;setVM=function(o){_chVM(o);chUpd()};
const _chAL=applyLang;applyLang=function(){_chAL();chI.placeholder=L().chAsk;chUpd()};
const _chDraw=draw;draw=function(){if(chOn){requestAnimationFrame(draw);return}_chDraw()};
/* ===== ছবি এডিট: ছবি দিন, বলুন কী বদলাতে হবে ===== */
const imBn=()=>cfg.lang==='bn',KW=[[/সাদা\s*কালো|সাদাকালো|black\s*(and|&)?\s*white|b&w|gr[ae]y|monochrome/i,{o:'gray'}],[/সেপিয়া|sepia|vintage|পুরনো/i,{o:'sepia'}],[/ইনভার্ট|invert|negative/i,{o:'invert'}],[/উজ্জ্বল|ব্রাইট|bright|lighter/i,{o:'bright',v:25}],[/অন্ধকার|ডার্ক|darker|darken|dim/i,{o:'bright',v:-25}],[/কনট্রাস্ট|contrast|ধারালো/i,{o:'contrast',v:30}],[/রঙিন|ভাইব্রেন্ট|vivid|saturat|colorful/i,{o:'sat',v:40}],[/ঝাপসা|ব্লার|blur|soften/i,{o:'blur',v:4}],[/ঘোরাও|রোটেট|rotate/i,{o:'rotate',v:90}],[/উল্টাও|আয়না|flip|mirror/i,{o:'flip',v:'h'}]];
const imKey=q=>KW.filter(k=>k[0].test(q)).map(k=>Object.assign({},k[1]));
const imClean=a=>(Array.isArray(a)?a:[]).filter(p=>p&&['gray','sepia','invert','bright','contrast','sat','blur','rotate','flip','text'].includes(p.o)).slice(0,8).map(p=>({o:p.o,v:p.o==='flip'?(p.v==='v'?'v':'h'):p.o==='text'?String(p.v||'').slice(0,60):p.o==='rotate'?([90,180,270].includes(+p.v)?+p.v:90):Math.max(-100,Math.min(100,+p.v||0))}));
async function imOps(q){const k=norm(q),rules=S.get('imr',[]),h=rules.find(z=>z.q===k);if(h)return h.ops;
 let ops=imKey(q);
 if(!ops.length&&aiProv()){try{const r=await aiCall('Convert the photo edit request into a JSON array of operations. Allowed: {"o":"gray"},{"o":"sepia"},{"o":"invert"},{"o":"bright","v":-100..100},{"o":"contrast","v":-100..100},{"o":"sat","v":-100..100},{"o":"blur","v":1..10},{"o":"rotate","v":90|180|270},{"o":"flip","v":"h"|"v"},{"o":"text","v":"words to write on the photo"}. Return ONLY the JSON array, or [] if the request cannot be done with these.',q,.1,null,500);
  ops=imClean(JSON.parse(r.replace(/```json|```/g,'').match(/\[[\s\S]*\]/)[0]));if(ops.length){rules.push({q:k,ops});S.set('imr',rules.slice(-200))}}catch(e){}}
 return ops}
function imLocal(src,ops){return new Promise((ok,no)=>{const i=new Image();i.onerror=()=>no(new Error('image'));i.onload=()=>{
 const f=[],tx=[];let rot=0,fh=0,fv=0;
 ops.forEach(p=>{const v=+p.v,m={gray:()=>f.push('grayscale(1)'),sepia:()=>f.push('sepia(1)'),invert:()=>f.push('invert(1)'),bright:()=>f.push('brightness('+(100+v)/100+')'),contrast:()=>f.push('contrast('+(100+v)/100+')'),sat:()=>f.push('saturate('+(100+v)/100+')'),blur:()=>f.push('blur('+Math.round(v*i.width/600)+'px)'),rotate:()=>{rot=(rot+v)%360},flip:()=>{if(p.v==='v')fv^=1;else fh^=1},text:()=>tx.push(String(p.v))};if(m[p.o])m[p.o]()});
 const sw=rot%180===0,w=sw?i.width:i.height,h=sw?i.height:i.width,c=document.createElement('canvas');c.width=w;c.height=h;const g=c.getContext('2d');
 g.translate(w/2,h/2);g.rotate(rot*Math.PI/180);g.scale(fh?-1:1,fv?-1:1);g.filter=f.join(' ')||'none';g.drawImage(i,-i.width/2,-i.height/2);g.setTransform(1,0,0,1,0,0);g.filter='none';
 tx.forEach((s,k)=>{const fs=Math.max(18,Math.round(w/14));g.font='800 '+fs+'px sans-serif';g.textAlign='center';g.lineWidth=fs/8;g.strokeStyle='#000';g.fillStyle='#fff';const y=h-fs*(1+k*1.3);g.strokeText(s,w/2,y);g.fillText(s,w/2,y)});
 ok(c.toDataURL('image/jpeg',.92))};i.src=src})}
async function imGem(b64,mt,q){const r=await gemFetch('gemini-2.5-flash-image',{contents:[{parts:[{text:q},{inlineData:{mimeType:mt,data:b64}}]}],generationConfig:{responseModalities:['IMAGE','TEXT']}});
 if(!r.ok)throw await httpErr(r);const j=await r.json(),ps=(((j.candidates||[])[0]||{}).content||{}).parts||[],im=ps.find(z=>z.inlineData&&z.inlineData.data);
 if(!im)throw new Error((ps.map(z=>z.text||'').join(' ')||'no image').slice(0,150));return 'data:'+(im.inlineData.mimeType||'image/png')+';base64,'+im.inlineData.data}
async function imOai(b64,mt,q){const bin=atob(b64),u=new Uint8Array(bin.length);for(let i=0;i<bin.length;i++)u[i]=bin.charCodeAt(i);
 const fd=new FormData();fd.append('model','gpt-image-1');fd.append('image',new Blob([u],{type:mt}),'image.jpg');fd.append('prompt',q);
 const r=await fetch('https://api.openai.com/v1/images/edits',{method:'POST',headers:{Authorization:'Bearer '+gk.okey},body:fd});
 if(!r.ok)throw await httpErr(r);const j=await r.json(),d=j.data&&j.data[0]&&j.data[0].b64_json;if(!d)throw new Error('no image');return 'data:image/png;base64,'+d}
async function imEdit(src,q){const b64=src.split(',')[1],mt=src.slice(5,src.indexOf(';')),er=[];
 if(gKeys().length){try{return await imGem(b64,mt,q)}catch(e){er.push('Gemini: '+e.message)}}
 if(gk.okey){try{return await imOai(b64,mt,q)}catch(e){er.push('ChatGPT: '+e.message)}}
 const ops=await imOps(q);if(ops.length)return imLocal(src,ops);
 throw new Error(er.length?er.join(' | '):(imBn()?'এই এডিটের জন্য এআই দরকার। অটো-লার্ন প্যানেলে Gemini বা ChatGPT API key বসান। (সাদাকালো, উজ্জ্বল, ঝাপসা, ঘোরানো ইত্যাদি সাধারণ এডিট key ছাড়াই হয়)':'This edit needs an AI. Add a Gemini or ChatGPT API key in the Auto-learn panel. (Simple edits like black & white, brighter, blur, rotate work without a key.)'))}
function imLoad(file){return new Promise((ok,no)=>{const r=new FileReader();r.onload=()=>{const i=new Image();i.onload=()=>{const s=Math.min(1,1280/Math.max(i.width,i.height)),c=document.createElement('canvas');c.width=Math.round(i.width*s);c.height=Math.round(i.height*s);c.getContext('2d').drawImage(i,0,0,c.width,c.height);ok(c.toDataURL('image/jpeg',.92))};i.onerror=()=>no(new Error('image'));i.src=r.result};r.onerror=()=>no(new Error('read'));r.readAsDataURL(file)})}
function imThumb(url){const im=document.createElement('img');im.src=url;im.style.cssText='max-width:100%;max-height:220px;border-radius:12px;display:block;border:1px solid #22ff8860';return im}
function imRes(url){const d=document.createElement('div'),row=document.createElement('div'),bn=imBn();d.appendChild(imThumb(url)).style.maxHeight='none';row.style.cssText='display:flex;gap:8px;margin-top:6px';
 const mk=(s,f)=>{const b=document.createElement('button');b.textContent=s;b.style.cssText='padding:6px 12px;border-radius:14px;border:1.5px solid var(--g);background:#000;color:var(--g);font-size:12px;font-weight:800';b.onclick=f;row.appendChild(b)};
 mk('💾 '+(bn?'সেভ':'Save'),()=>{const a=document.createElement('a');a.href=url;a.download='archer-'+Date.now()+(url.indexOf('image/png')>0?'.png':'.jpg');document.body.appendChild(a);a.click();a.remove()});
 mk('✏️ '+(bn?'আরও এডিট':'Edit more'),()=>{imSrc=url;chBub('a',bn?'ঠিক আছে। এবার কী বদলাতে চান, বলুন বা লিখুন।':'OK. What should I change next?');chI.focus()});
 d.appendChild(row);return d}
function imPick(){const f=document.createElement('input');f.type='file';f.accept='image/*';f.style.display='none';document.body.appendChild(f);
 f.onchange=async()=>{const fl=f.files&&f.files[0];f.remove();if(!fl)return;chShow(true);
  try{imSrc=await imLoad(fl)}catch(e){chBub('a','⚠ '+e.message);return}
  chBub('u','').appendChild(imThumb(imSrc));chBub('a',imBn()?'ছবি পেয়েছি। কী এডিট করতে হবে বলুন বা লিখুন (যেমন: সাদাকালো করো, উজ্জ্বল করো, ব্যাকগ্রাউন্ড নীল করো)।':'Got the photo. Tell me how to edit it.');chI.focus()};
 f.click()}
const _imAsk=ask;ask=function(q){if(!imSrc)return _imAsk(q);
 const src=imSrc;imSrc=null;$('yot').textContent=q;chBub('u',q);const d=chBub('a','🖼 …');d.classList.add('wait');
 imEdit(src,q).then(u=>{d.classList.remove('wait');d.textContent='';d.appendChild(imRes(u));chM.scrollTop=chM.scrollHeight}).catch(e=>{d.classList.remove('wait');d.textContent='⚠ '+String(e.message||e).slice(0,300)})};
chShow(true);
})();

/* ===== শুরু / Startup ===== */
applyLang();
loadMem().then(()=>{try{if(gk.pend)showUpd()}catch(e){}setTimeout(missAuto,4000)}).catch(()=>{});
setTimeout(()=>{try{bgLearn()}catch(e){}},15000);
document.addEventListener('visibilitychange',()=>{if(!document.hidden)setTimeout(()=>{try{bgLearn()}catch(e){}},3000)});
document.title='ARCHER AI';
/*ARCHER_END*/
})();
</script>
</body>
</html>
