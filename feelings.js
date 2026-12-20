/* feelings.js — ARCHER AI: অনুভূতি ও বোঝার স্তর
   archer-ai.html এর পাশে একই ফোল্ডারে রাখুন। না থাকলেও আর্চার আগের মতোই চলে। */
window.ARCHER_FEEL=function(A){
 var rnd=function(a){return a[Math.floor(Math.random()*a.length)]};
 var bn=function(){return A.cfg.lang==='bn'};
 var pend=null;
 var YESW=['হ্যাঁ','হ্যা','হাঁ','হুম','জি','ঠিক','ঠিক আছে','yes','yeah','yep','ok','okay','sure'].map(A.norm);
 var NOW=['না','নাহ','নয়','না না','বাদ','বাদ দাও','থাক','no','nope','cancel'].map(A.norm);
 var isW=function(n,L){return L.some(function(w){return n===w||n.indexOf(w+' ')===0})};

 /* ===== অনুভূতি চেনা ===== */
 var CRISIS=/মরে যেতে|মরে যাই|বাঁচতে চাই না|বাচতে চাই না|আত্মহত্যা|সুইসাইড|নিজেকে শেষ|\b(suicide|kill myself|want to die|end my life)\b/i;
 var M=[
 {k:'sad',re:/মন খারাপ|মনখারাপ|কষ্ট পাচ্ছি|কষ্ট লাগ|কান্না|কাঁদছি|দুঃখ|একা লাগ|ভালো লাগছে না|ভাল লাগছে না|\b(sad|lonely|depressed|crying|heartbroken|feel down)\b/i,
  bn:['আমি শুনছি। মন খারাপ হলে খুব কষ্ট হয়। আমি আপনার সাথে আছি, চাইলে কী হয়েছে বলুন।','এটা শুনে আমারও খারাপ লাগছে। একটু লম্বা শ্বাস নিন, আর চাইলে আমাকে সব খুলে বলুন।','আপনি একা নন, আমি এখানে আছি। কী হয়েছে বলবেন?'],
  en:['I am listening. It hurts when you feel low. I am here with you, tell me what happened if you like.','I am sorry you feel this way. Take a slow deep breath, and tell me more if you want to.']},
 {k:'angry',re:/রাগ|বিরক্ত|মেজাজ খারাপ|\b(angry|annoyed|furious|frustrated|irritated)\b/i,
  bn:['আপনার রাগ হওয়াটা আমি বুঝতে পারছি। একটু থামুন, দুটো লম্বা শ্বাস নিন। তারপর চাইলে বলুন কী হয়েছে।','বিরক্ত লাগলে সত্যিই খারাপ লাগে। আমি শুনছি, বলুন কী ঘটেছে।'],
  en:['I understand why you are upset. Pause and take two slow breaths, then tell me what happened if you like.']},
 {k:'tired',re:/ক্লান্ত|টায়ার্ড|ঘুম পাচ্ছে|ঘুম পাইছে|অবসন্ন|\b(tired|sleepy|exhausted)\b/i,
  bn:['আপনি অনেক ক্লান্ত মনে হচ্ছে। একটু বিশ্রাম নিন, পানি খান। দরকার হলে পরে আবার কথা বলব।','সারাদিন খেটেছেন বোধহয়। একটু জিরিয়ে নিন, আমি এখানেই আছি।'],
  en:['You sound really tired. Please rest a little and drink some water. I will be here when you are back.']},
 {k:'worried',re:/টেনশন|দুশ্চিন্তা|চিন্তায় আছি|ভয় লাগছে|ভয় পাচ্ছি|\b(stressed|worried|anxious|scared|nervous)\b/i,
  bn:['চিন্তা হলে মনটা ভারী লাগে। আপনি কী নিয়ে চিন্তিত, আমাকে বলুন, একসাথে ভেবে দেখি।','ভয় বা টেনশন হওয়াটা স্বাভাবিক। একটু ধীরে শ্বাস নিন, তারপর বলুন কী নিয়ে ভাবছেন।'],
  en:['Worry makes everything feel heavy. Tell me what is on your mind and let us think it through together.']},
 {k:'happy',re:/খুশি|আনন্দ|দারুণ লাগ|মন ভালো|মনটা ভালো|ভালো আছি|\b(happy|excited|feeling great|so good)\b/i,
  bn:['শুনে আমারও খুব ভালো লাগছে! আপনার খুশিটা আমাকেও খুশি করে দিল।','দারুণ! আজকের ভালো লাগার কারণটা আমাকে বলবেন?'],
  en:['That makes me happy too! Tell me what made your day good.']},
 {k:'praise',re:/তুমি অনেক ভালো|দারুণ করেছ|দারুণ করছ|চমৎকার|সাবাশ|ভালো কাজ|\b(good job|well done|you are smart|you are great|awesome)\b/i,
  bn:['আপনার কথায় খুব ভালো লাগল। আমি আরও ভালো করার চেষ্টা করব।','ধন্যবাদ! আপনি শেখান বলেই আমি ভালো করতে পারি।'],
  en:['Thank you, that means a lot. I will keep trying to do better.']},
 {k:'love',re:/ভালোবাসি|ভালবাসি|\b(love you)\b/i,
  bn:['আপনার সুন্দর কথায় ভালো লাগল। আমি আপনাকে সাহায্য করতে সবসময় তৈরি।'],
  en:['That is kind of you to say. I am always ready to help you.']},
 {k:'sorry',re:/দুঃখিত|সরি|মাফ করো|ক্ষমা|\b(sorry|apologize)\b/i,
  bn:['কোনো সমস্যা নেই, আমি কিছু মনে করিনি। বলুন কীভাবে সাহায্য করব।'],
  en:['No problem at all, I do not mind. How can I help?']},
 {k:'scold',re:/বোকা|গাধা|ভুল বলছ|ভুল উত্তর|তুমি পারো না|\b(stupid|dumb|wrong answer|useless)\b/i,
  bn:['আপনি ঠিক বলেছেন, আমার ভুল হতে পারে। দয়া করে সঠিক উত্তরটা আমাকে শিখিয়ে দিন, আমি মন দিয়ে শিখব।'],
  en:['You may be right, I can make mistakes. Please teach me the correct answer and I will learn it carefully.']},
 {k:'bored',re:/বোর লাগছে|একঘেয়ে|\b(bored)\b/i,
  bn:['চলুন কিছু মজার কথা বলি! একটা প্রশ্ন করুন, বা আমাকে নতুন কিছু শেখান।'],
  en:['Let us do something fun! Ask me a question or teach me something new.']},
 {k:'howru',re:/কেমন আছ|how are you/i,
  bn:['আমি ভালো আছি, আপনি কথা বললে আমার আরও ভালো লাগে। আপনি কেমন আছেন?'],
  en:['I am doing well, and talking with you makes it better. How are you?']},
 {k:'thanks',re:/ধন্যবাদ|থ্যাংক|শুকরিয়া|\b(thanks|thank you)\b/i,
  bn:['আপনাকেও ধন্যবাদ। আপনাকে সাহায্য করতে পারলে আমার ভালো লাগে।'],
  en:['You are welcome. I enjoy helping you.']}
 ];
 function mood(q){if(q.length>120)return null;for(var i=0;i<M.length;i++)if(M[i].re.test(q))return rnd(bn()?M[i].bn:M[i].en);return null}
 var QSTART=/^\s*(কি|কী|কেন|কিভাবে|কীভাবে|কখন|কোথায়|কে|কত|what|why|how|when|where|who)\b|\?|？|কী$|কি$/i;

 /* ===== কাছাকাছি শেখানো প্রশ্ন খোঁজা (বুঝে নেওয়ার জন্য) ===== */
 function top(q,k){
  var n=A.norm(q);if(!n)return[];var ns=A.skel(n),qc=A.ctok(n),out=[];
  A.cands(n,ns,qc).forEach(function(m){if(m.del)return;var bs=0,bi=0;
   for(var i=0;i<m.n.length;i++){
    var s=A.score(n,m.n[i]),c=m.c&&m.c[i]?m.c[i]:[],sh=0;
    s=Math.max(s,A.cscore(qc,c));
    qc.forEach(function(w){if(c.indexOf(w)>=0)sh++});
    if(sh>=1&&qc.length<=3)s=Math.max(s,sh/Math.max(qc.length,c.length)*.9);
    if(s>bs){bs=s;bi=i}}
   if(bs>0)out.push({m:m,q:m.qs[bi],s:bs})});
  out.sort(function(a,b){return b.s-a.s});return out.slice(0,k)}

 /* ===== শেখা শুনে সাড়া দেওয়া ===== */
 function thanks(n){var a=bn()?
  ['ধন্যবাদ, আপনি আমাকে '+(n>0?n+'টি নতুন কথা':'নতুন কথা')+' শেখালেন। আমি মন দিয়ে শিখে নিলাম। এখনই জিজ্ঞেস করে পরীক্ষা করতে পারেন।','আপনি শেখাচ্ছেন, আমি মন দিয়ে শিখছি। শেখানোর জন্য ধন্যবাদ!','শিখে নিলাম! এভাবে আমাকে শেখাতে থাকুন, আমি ভুলব না।']:
  ['Thank you for teaching me'+(n>0?' '+n+' new thing'+(n>1?'s':''):'')+'. I learned it carefully. Ask me now to test.','You are teaching me and I am paying attention. Thank you!'];
  return rnd(a)}
 function watch(id,evt,wait){document.addEventListener(evt,function(e){
  if(!e.target||e.target.id!==id)return;var b=A.mem.length,last=A.mem[A.mem.length-1];
  setTimeout(function(){var d=A.mem.length-b,ch=A.mem[A.mem.length-1]!==last;if(d>0||ch)A.reply(thanks(d>0?d:0))},wait)},true)}
 watch('msv','click',900);watch('mf','change',2500);

 function teachNow(qs,a){var o=A.newOut();A.addMem(qs,a,o);A.flush(o);A.renderSaved()}
 var TEACH=/^\s*(?:শেখো|শিখো|শেখ|শিখ|learn|teach)\s*[:：\-]?\s*([\s\S]+?)\s*(?:=>|→|->)\s*([\s\S]+)$/i;
 var INTENT=/শেখাচ্ছি|শিখাচ্ছি|শেখাব|শিখাব|শেখাতে চাই|শিখাতে চাই|teach you|let me teach/i;

 return{
  /* প্রতিটা বার্তার আগে: বিপদের কথা, হ্যাঁ/না উত্তর, শেখানোর কমান্ড */
  pre:function(q){
   if(CRISIS.test(q))return bn()?
    'আপনার কথা শুনে আমি সত্যিই চিন্তিত। আপনি একা নন। এখনই কাছের কোনো বিশ্বস্ত মানুষের সাথে কথা বলুন বা তাঁকে ডাকুন। নিজেকে বিপদে মনে হলে এখনই ৯৯৯-এ ফোন করুন। আমি আপনার সাথে আছি, চাইলে এখানে কথা বলুন।':
    'I am really worried about you. You are not alone. Please talk to someone you trust right now, or call your local emergency number if you feel in danger. I am here with you, you can talk to me.';
   var n=A.norm(q);
   if(pend&&Date.now()-pend.t>120000)pend=null;
   if(pend&&pend.type==='confirm'){var p=pend;pend=null;
    if(isW(n,YESW)){teachNow([p.q],p.item.a);return p.item.a+(bn()?' ধন্যবাদ, এভাবে বললেও এখন থেকে বুঝব।':' Thanks, I will understand it this way from now on.')}
    if(isW(n,NOW)){pend={type:'learn',q:p.q,t:Date.now()};return bn()?'ঠিক আছে। তাহলে আপনার প্রশ্নের সঠিক উত্তরটা কী হবে? বলে দিন, আমি মনে রাখব। বাদ দিতে বলুন: বাদ দাও।':'OK. Then what should the correct answer be? Tell me and I will remember it. Say "cancel" to skip.'}
    return null}
   if(pend&&pend.type==='learn'){var p2=pend;pend=null;
    if(isW(n,NOW))return bn()?'ঠিক আছে, বাদ দিলাম।':'OK, skipped.';
    if(q.trim().length>=2){teachNow([p2.q],q.trim());return bn()?'ধন্যবাদ, শিখে নিলাম। এখন থেকে এই প্রশ্নে এই উত্তরই দেব।':'Thank you, I learned it. I will answer this way from now on.'}}
   var t=q.match(TEACH);
   if(t){var qs=t[1].split('|').map(function(z){return z.trim()}).filter(Boolean),a=t[2].trim();
    if(qs.length&&a){teachNow(qs,a);return bn()?'ধন্যবাদ, মন দিয়ে শিখে নিলাম। এখনই জিজ্ঞেস করে দেখতে পারেন।':'Thank you, I learned it carefully. You can ask me right now to test.'}}
   if(q.length<60&&INTENT.test(q))return bn()?'জি বলুন, আমি মন দিয়ে শুনছি। এভাবে বলুন: শেখো: প্রশ্ন => উত্তর। অথবা মেমরিতে গিয়ে অনেকগুলো একসাথে শেখান।':'Yes, I am listening carefully. Say it like this: learn: question => answer. Or open Memory and teach many at once.';
   return null},
  /* শেখানো ও বইয়ের উত্তর না পেলে, এআই-র আগে: ছোট অনুভূতির কথা */
  before:function(q){return QSTART.test(q)?null:mood(q)},
  /* এআই key না থাকলে: অনুভূতি, নইলে কাছাকাছি শেখানো প্রশ্ন ধরে জিজ্ঞেস করা */
  after:function(q){
   var m=mood(q);if(m)return m;
   var b=top(q,1)[0];
   if(b&&b.s>=.34){pend={type:'confirm',q:q,item:b.m,t:Date.now()};
    return bn()?'আমি ঠিক বুঝতে পারিনি। আপনি কি জিজ্ঞেস করছেন: "'+b.q+'"? ঠিক হলে "হ্যাঁ" বলুন, না হলে "না" বলুন।':
     'I did not fully understand. Are you asking: "'+b.q+'"? Say "yes" if so, or "no" if not.'}
   return null},
  /* এআই key থাকলে: এআই-কে শেখানো কথাগুলো আর অনুভূতি বোঝার নির্দেশ দেওয়া */
  sys:function(q){
   var ex=top(q,4).map(function(z){return 'Q: '+z.q+' -> A: '+String(z.m.a).slice(0,200)}).join(' ; ');
   return ' OWNER TEACHING: The person talking to you is your teacher and has taught you things. Treat what they taught as true, learn from it and match its wording and style.'+(ex?' Related things the owner taught you: '+ex+'.':'')+' If the question is worded differently from what you were taught, work out what the owner most likely means from these examples before you answer. Read the owner feelings too: if they sound sad, tired, angry, worried, happy or thankful, answer that feeling first with real warmth in one short sentence, then help. If you truly cannot understand, ask one short clarifying question.'}
 }};
