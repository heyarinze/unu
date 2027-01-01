/* The talking part: live voice through Aethex, plus the actions that let the guide look things up and move the page.
   Connection steps follow Aethex's MIT-licensed SDK (github.com/aethexai/aethexai-typescript). */
(function(){
/* Aethex cuts live replies short (December 2026), so each reply is voiced through its direct speech service instead.
   Set DIRECT to false once Aethex fixes it. */
var DIRECT=true;
var D=null,by={},fam={},T=null,LIMIT=300;
function plain(s){return String(s||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase()}
function load(){return D?Promise.resolve(D):fetch("data/museum.json").then(function(r){return r.json()}).then(function(d){D=d;
 d.shared.forEach(function(t){by[t.id]=t;t.tgT=plain(t.title+" "+t.places.map(function(p){return p.name}).join(" "));t.tgL=plain(t.line+" "+t.topic+" "+t.places.map(function(p){return p.who+" "+land(p.c)}).join(" "));t.tgX=plain((t.long||"")+" "+t.places.map(function(p){return p.text}).join(" "))});
 d.family.forEach(function(f){fam["f-"+f.id]=f;f.tgT=plain(f.title);f.tgL=plain(f.line+" "+f.who.map(function(w){return w.n}).join(" "));f.tgX=plain(f.who.map(function(w){return w.what+" "+w.at}).join(" "))});return d})}
function land(c){return D&&D.countries[c]?D.countries[c][0]:c}
var ALSO={"dr congo":"CD","ivory coast":"CI","cote d'ivoire":"CI","usa":"US","america":"US","united states of america":"US","the united states":"US","uk":"GB","britain":"GB","england":"GB","cape verde":"CV"};
function code(n){n=plain(n).trim().replace(/^the /,"");if(ALSO[n]&&D.countries[ALSO[n]])return ALSO[n];var k=Object.keys(D.countries),x=k.filter(function(c){return plain(D.countries[c][0])==n});if(!x.length&&n.length>3)x=k.filter(function(c){var m=plain(D.countries[c][0]);return m.indexOf(n)>-1||n.indexOf(m)>-1});return x[0]||""}
function inC(t,c){return t.places.some(function(p){return p.c==c})}
var DULL=/^(the|a|an|of|in|and|or|to|from|for|about|with|story|history|black|culture|africa|african)$/;
function search(q,country){var c=country?code(country):"",w=plain(q).split(/[^a-z0-9']+/).filter(function(x){return x.length>1}),k=w.filter(function(x){return!DULL.test(x)});if(k.length)w=k;
 function hit(s,x){var i=s.indexOf(x);return i<0?0:(i==0||/[^a-z0-9]/.test(s[i-1]))?1:x.length>3?.3:0}
 function score(t){var s=0,m=0;w.forEach(function(x){var r=x.length>4?x.replace(/(es|s)$/,""):x,v=hit(t.tgT,r)*9+hit(t.tgL,r)*4+hit(t.tgX,r)*1.5;if(v)m++;s+=v});return m?s*m/w.length:0}
 var A=D.shared.filter(function(t){return!c||inC(t,c)}).map(function(t){return[score(t),t]}),B=c?[]:D.family.map(function(f){return[score(f)*.9,f]});
 return A.concat(B).filter(function(a){return a[0]>1}).sort(function(a,b){return b[0]-a[0]}).slice(0,6).map(function(a){return brief(a[1])})}
function brief(t){return t.places?{id:t.id,title:t.title,summary:t.line,countries:t.places.map(function(p){return land(p.c)}).filter(function(x,i,l){return l.indexOf(x)==i})}:{id:"f-"+t.id,title:t.title,summary:t.line,kind:"family tree"}}
function full(t){if(!t.places)return{title:t.title,summary:t.line,people:t.who.map(function(w){return{name:w.n,where:w.at,what:w.what,relation:w.rel}}).slice(0,14)};
 return{title:t.title,summary:t.line,text:t.long,places:t.places.map(function(p){return{country:land(p.c),people:p.who,name:p.name,text:p.text}}),grade:t.g,why_this_grade:t.because,connections:(t.joins||[]).slice(0,4).map(function(j){return{grade:j.g,what:j.rel,why:j.why}}),has_recording:!!t.voice}}
function go(h){if(location.hash.slice(1)!=h)location.hash=h}
var PAGES={home:"home",play:"play","ludi game":"ludi","ludo game":"ludi",listen:"listen",connect:"compare",compare:"compare","culture wall":"wall","family trees":"family","looted treasures":"looted",research:"workroom","for researchers":"workroom","for historians":"workroom",bibliography:"bibliography",about:"about"};
var DO={
 search_gallery:function(a){var r=search(a.query,a.country);return r.length?{matches:r}:{matches:[],note:"Nothing in the gallery matches that."}},
 open_artifact:function(a){var id=String(a.id||"").replace(/^s-/,""),t=by[id]||fam[id]||fam["f-"+id];if(!t)return{error:"No artifact has that id. Search first."};go(t.places?"s-"+t.id:"f-"+t.id);return full(t)},
 open_country:function(a){var c=code(a.country);if(!c)return{error:"The gallery has no page for that country."};var L=D.shared.filter(function(t){return inC(t,c)});if(!L.length)return{error:"Nothing there yet."};go("in-"+c.toLowerCase());return{country:land(c),how_many:L.length,some:L.slice().sort(function(){return Math.random()-.5}).slice(0,8).map(brief)}},
 open_page:function(a){var p=PAGES[plain(a.page)];if(!p)return{error:"No such page."};go(p);return{opened:a.page}},
 play_recording:function(a){var t=by[String(a.id||"").replace(/^s-/,"")];if(!t)return{error:"No artifact has that id."};if(!t.voice)return{error:"That one has no recording."};go("s-"+t.id);if(T)T.play=t.id;return{ok:"It will start when you stop speaking. Say only a few words, such as 'Here it is', then wait."}},
 current_page:function(){var h=decodeURIComponent(location.hash.slice(1))||"home",t=/^s-/.test(h)?by[h.slice(2)]:fam[h];if(t)return{looking_at:full(t),id:t.places?t.id:h};if(/^in-/.test(h))return{looking_at:"The page for "+land(h.slice(3).toUpperCase())};for(var k in PAGES)if(PAGES[k]==h)return{looking_at:"The "+k+" page"};return{looking_at:"The "+h.replace(/^room-/,"")+" page"}}};
var T_PASS="";function post(p,b){return fetch("api/guide/"+p,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(Object.assign({pass:T_PASS},b)),keepalive:p=="end"}).then(function(r){return r.json().then(function(j){if(!r.ok)throw Object.assign(new Error(j.error||"failed"),{code:r.status});return j})})}
var LOG=window.TGLOG=[];function log(k,v){LOG.push([Date.now(),k,v]);if(LOG.length>400)LOG.shift()}

/* one tour a day in one browser, counted once it has run for 30 seconds. The server keeps the same count in a cookie, and caps the whole site */
var MINE=1,MORE="You've had your tour for today. Come back tomorrow for another one.";function left(){var d=new Date();return Math.round((new Date(d.getFullYear(),d.getMonth(),d.getDate()+1)-d)/1000)}function used(){try{var u=JSON.parse(localStorage.getItem("unu-tours")||"{}");return u.d==new Date().toDateString()?u.n:0}catch(e){return 0}}
TG.used=function(){return used()>=MINE};
function count(){try{localStorage.setItem("unu-tours",JSON.stringify({d:new Date().toDateString(),n:used()+1}))}catch(e){}}
function start(){if(T)return;if(used()>=MINE){TG.set({s:"over",bad:false,you:"",say:MORE});return}var t=T={ice:[],over:false,play:"",say:"",done:"",tools:{}};log("start",0);TG.set({s:"wait",you:"",say:"One moment…",muted:false});
 var au=t.au=document.createElement("audio");au.autoplay=true;au.setAttribute("playsinline","");document.body.appendChild(au);
 var AC=window.AudioContext||window.webkitAudioContext;t.ac=new AC();t.ac.resume();
 if(!navigator.mediaDevices||!navigator.mediaDevices.getUserMedia)return stop("This browser can't use a microphone here. Try Chrome or Safari.");
 Promise.all([navigator.mediaDevices.getUserMedia({audio:{echoCancellation:{ideal:true},noiseSuppression:{ideal:true},autoGainControl:{ideal:true}}}).then(function(m){if(t.over)m.getTracks().forEach(function(x){x.stop()});t.mic=m;return m}),load()]).then(function(){if(t.over)throw 0;return post("start")}).then(function(s){log("session",s.ice_config);t.id=s.session_id;T_PASS=s.pass;if(t.over){post("end",{session:t.id}).catch(function(){});throw 0}
  var ic=s.ice_config&&s.ice_config.iceServers,pc=t.pc=new RTCPeerConnection({iceServers:ic&&ic.length?ic:[{urls:["stun:stun.cloudflare.com:3478"]}]});
  var a=pc.addTransceiver("audio",{direction:"sendrecv"});pc.addTransceiver("video",{direction:"sendrecv"});pc.addTransceiver("video",{direction:"sendonly"});
  var dc=t.dc=pc.createDataChannel("chat",{ordered:true});
  dc.onopen=function(){[true,false,false].forEach(function(on,i){dc.send(JSON.stringify({type:"signalling",message:{type:"trackStatus",receiver_index:i,enabled:on}}))});t.ka=setInterval(function(){if(dc.readyState=="open")dc.send("ping: "+performance.now())},5000)};
  dc.onmessage=function(e){heard(t,e.data)};
  pc.ontrack=function(e){if(e.track.kind!="audio")return;var st=e.streams[0]||new MediaStream([e.track]);au.srcObject=st;au.muted=DIRECT;au.play().catch(function(){});if(!DIRECT||!t.an){t.an=t.ac.createAnalyser();t.an.fftSize=512;if(!DIRECT)t.ac.createMediaStreamSource(st).connect(t.an)}t.me=t.ac.createAnalyser();t.me.fftSize=512;t.ac.createMediaStreamSource(t.mic).connect(t.me);meter(t)};
  pc.onicecandidate=function(e){if(e.candidate){t.ice.push({candidate:e.candidate.candidate,sdp_mid:e.candidate.sdpMid||"",sdp_mline_index:e.candidate.sdpMLineIndex||0});ice(t)}};
  pc.oniceconnectionstatechange=function(){log("ice",pc.iceConnectionState)};
  pc.onconnectionstatechange=function(){log("pc",pc.connectionState);if(t.over)return;if(pc.connectionState=="connected"&&!t.at){t.at=Date.now();clearTimeout(t.to);t.mine=setTimeout(function(){if(!t.over)count()},30000);TG.set({s:"listen",say:""});t.cap=setTimeout(function(){stop("That's your five minutes. Come back tomorrow for another tour.")},(LIMIT+5)*1000)}else if(/failed|closed/.test(pc.connectionState))stop(t.at?"The tour has ended. You can keep looking around.":"The connection didn't work. Please try again.")
   else if(pc.connectionState=="disconnected")setTimeout(function(){if(!t.over&&pc.connectionState=="disconnected")stop(used()>=MINE?"The tour has ended. Come back tomorrow for another one.":"The line dropped. Start again whenever you like.")},4000)};
  t.to=setTimeout(function(){stop("It took too long to connect. Please try again.")},25000);
  return a.sender.replaceTrack(t.mic.getAudioTracks()[0]).then(function(){return pc.createOffer()}).then(function(o){return pc.setLocalDescription(o)}).then(function(){return (log("offer",t.id.length),post("offer",{session:t.id,sdp:pc.localDescription.sdp}))}).then(function(r){log("answer",0);t.pcid=r.pc_id;return pc.setRemoteDescription({sdp:r.sdp,type:r.type})}).then(function(){ice(t)})
 }).catch(function(e){if(t.over||!e)return;log("fail",String(e.name||e));stop(e.name=="NotAllowedError"?"The tour needs your microphone. Allow it in your browser, then start again.":e.name=="NotFoundError"?"No microphone was found.":e.message=="yours"?MORE:e.code==429?"All of today's tours have been taken. Please come back tomorrow.":"The guide isn't available right now. Please try again soon.")})}
function ice(t){clearTimeout(t.it);if(!t.pcid)return;t.it=setTimeout(function(){var c=t.ice;t.ice=[];if(c.length&&!t.over)post("ice",{session:t.id,pc_id:t.pcid,candidates:c}).catch(function(){})},150)}
function vol(a){var b=new Uint8Array(a.fftSize),s=0;a.getByteTimeDomainData(b);for(var i=0;i<b.length;i++){var v=(b[i]-128)/128;s+=v*v}return Math.min(1,Math.sqrt(s/b.length)*5.5)}
function meter(t){if(t.over)return;var s=TG.state.s;TG.level(s=="speak"?vol(t.an):s=="listen"&&!TG.state.muted&&!t.playing?vol(t.me)*.45:0);t.mt=setTimeout(function(){meter(t)},50)}
function mic(t){var on=!TG.state.muted&&!t.playing;t.mic&&t.mic.getAudioTracks().forEach(function(x){x.enabled=on})}
function heard(t,raw){var m;try{m=JSON.parse(raw)}catch(e){log("text",String(raw).slice(0,300));return}if(t.over)return;if(m.label!="rtvi-ai"){log("raw",m);return}var d=m.data||{};log(m.type,d);
 if(m.type=="user-transcription"&&d.text){if(DIRECT){quiet(t);t.turn=true}TG.set({you:d.text})}
 else if(m.type=="bot-started-speaking"){if(!DIRECT)TG.set({s:"speak"})}
 else if(m.type=="bot-stopped-speaking"){if(!DIRECT)hush();function hush(){TG.set({s:"listen"});t.fresh=true;if(t.play)play(t)}}
 else if(m.type=="user-started-speaking"){if(!DIRECT)t.say="";else duck(t,true)}
 else if(m.type=="user-stopped-speaking"){if(DIRECT)setTimeout(function(){duck(t,false)},1500)}
 else if(m.type=="bot-output"&&d.text){if(DIRECT)voice(t,d.text);else words(t,d)}
 else if(m.type=="llm-function-call")tool(t,d)}
/* the captions keep the spelling; the voice needs it written the way it sounds, or it reads out U, N, U */
// How her voice should say names it gets wrong: "as written": "as it sounds". The captions keep the real spelling.
const SAY={"unu":"Oonoo","unuh":"Oonoo"};
const SAID=new RegExp("(^|[^\\p{L}\\p{M}])("+Object.keys(SAY).sort((a,b)=>b.length-a.length).join("|")+")(?![\\p{L}\\p{M}])","giu");
function aloud(s){return s.replace(SAID,(m,a,w)=>a+SAY[w.toLowerCase()])}
/* one reply can come in several parts: fetch each at once, play them in order, and stop if the visitor speaks */
function voice(t,text){var n=t.n=t.n||0;t.q=t.q||[];t.q.push({text:text,n:n,pcm:say(t,text,0)});if(!t.busy)next(t)}
function say(t,text,tries){var p=(t.last||Promise.resolve()).then(function(){return fetch("api/guide/say",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({session:t.id,pass:T_PASS,text:aloud(text),left:left()})})}).then(function(r){if(r.ok)return r.arrayBuffer();if(tries<3&&!t.over)return new Promise(function(k){setTimeout(k,350*(tries+1))}).then(function(){t.last=null;return say(t,text,tries+1)});return null}).catch(function(){return null});t.last=p.catch(function(){});return p}
function next(t){var it=t.q&&t.q.shift();if(!it||t.over){t.busy=false;t.src=null;if(!t.over){TG.set({s:"listen"});t.turn=true;if(t.play)play(t)}return}
 t.busy=true;it.pcm.then(function(b){if(t.over)return;if(it.n!=t.n){return}if(t.turn){t.say="";t.turn=false}t.say=(t.say+" "+it.text).trim();TG.set({s:"speak",say:t.say});follow(t,it.text);
  if(!b||b.byteLength<2){log("novoice",it.text.length);setTimeout(function(){if(it.n==t.n)next(t)},Math.min(9000,it.text.length*60));return}
  var i=new Int16Array(b,0,b.byteLength>>1),f=t.ac.createBuffer(1,i.length,24000),c=f.getChannelData(0);for(var k=0;k<i.length;k++)c[k]=i[k]/32768;
  if(!t.gain){t.gain=t.ac.createGain();t.gain.connect(t.ac.destination);t.an=t.ac.createAnalyser();t.an.fftSize=512;t.gain.connect(t.an)}t.gain.gain.value=1;
  var s=t.src=t.ac.createBufferSource();s.buffer=f;s.connect(t.gain);log("voice",[it.text.split(" ").length,f.duration]);s.onended=function(){if(t.src==s&&it.n==t.n)next(t)};s.start()})}
function duck(t,on){if(t.gain&&t.busy)t.gain.gain.setTargetAtTime(on?.25:1,t.ac.currentTime,.05)}
function quiet(t){t.n=(t.n||0)+1;t.q=[];t.busy=false;t.play="";if(t.src){var s=t.src;t.src=null;try{s.stop()}catch(e){}}TG.set({s:"listen"})}
function words(t,d){if(t.fresh){t.say="";t.fresh=false}t.say=(t.say+" "+d.text).trim();TG.set({say:t.say});follow(t,d.text)}
/* "Let's open Okra and gumbo." opens that page. Her words arrive just before she says them. */
function follow(t,text){String(text).split(/(?<=[.!?])\s+/).forEach(function(x){
 if(/\blet[’']?s (play|hear) (the|this|its) recording/i.test(x)){var h=decodeURIComponent(location.hash.slice(1));if(/^s-/.test(h)&&by[h.slice(2)]&&by[h.slice(2)].voice)t.play=h.slice(2);log("did",["play",h]);return}
 var m=/\blet[’']?s (?:open|go to|look at) (?:up )?(.+?)(?:\s*[:;]\s.*|\s+[—–-]+\s.*|[.!?]*)$/i.exec(x);if(!m){m=/\blet(?:[’']?s| me) (?:open|show you|pull up|look at|see) (.+?)(?:\s*[:;]\s.*|\s+[—–-]+\s.*|[.!?]*)$/i.exec(x);var k=m&&/ (?:from|in) (.+)$/i.exec(m[1]);if(k&&code(k[1]))m=[0,k[1]+' page']}if(!m)return;var r=where(m[1]);log("did",[m[1],r||"no match"]);if(r)go(r)})}
function where(n){var c,raw=plain(n).replace(/[“”"]/g,"").trim(),w=raw.replace(/^(the|our) /,""),bare=w.replace(/ (page|artifact|family tree)$/,"");
 if(PAGES[bare]&&!/artifact$/.test(w))return PAGES[bare];if(/ page$/.test(w)){c=code(bare);if(c)return"in-"+c.toLowerCase()}
 var low=n.toLowerCase().trim();function key(s){return plain(s).replace(/[“”"‘’',]/g,"").replace(/\s+/g," ").trim()}raw=key(raw);w=key(w);bare=key(bare);
 function same(s){s=key(s);return s==raw||s==w||s==bare||s.replace(/^the /,"")==bare}
 var t=D.shared.filter(function(t){return t.title.toLowerCase()==low})[0]||D.shared.filter(function(t){return same(t.title)})[0];if(t)return"s-"+t.id;var f=D.family.filter(function(f){return same(f.title)||same(f.title+" family")})[0];if(f)return"f-"+f.id;
 var L=D.shared.filter(function(t){var q=plain(t.title);return q.length>3&&(raw+" ").indexOf(q+" ")==0||raw.indexOf(q+",")==0}).sort(function(a,b){return b.title.length-a.title.length});if(L[0])return"s-"+L[0].id;
 if(c=code(bare),c&&plain(land(c))==bare)return"in-"+c.toLowerCase();var g=search(bare)[0];return g&&plain(g.title).split(/[^a-z0-9]+/).some(function(x){return x.length>3&&bare.indexOf(x)>-1})?(g.kind?g.id:"s-"+g.id):""}
function tool(t,d){var id=d.tool_call_id||d.function_call_id||"",n=d.function_name||d.name,a=d.args||d.arguments||{},r;if(t.tools[id])return;t.tools[id]=1;if(typeof a=="string")try{a=JSON.parse(a)}catch(e){a={}}
 try{r=DO.hasOwnProperty(n)?DO[n](a):{error:"Unknown action"}}catch(e){r={error:"That didn't work."}}
 log("did",[n,a,JSON.stringify(r).length]);post("tool",{session:t.id,tool_call_id:id,result:JSON.stringify(r)}).catch(function(e){log("toolfail",String(e))})}
/* the gallery's own recording: the guide and the microphone stay off until it finishes */
function play(t){var id=t.play;t.play="";var tries=0;(function find(){var b=document.querySelector('[data-audio="card-'+id+'"]');if(!b){if(++tries<20)setTimeout(find,100);return}
 t.playing=true;t.au.muted=true;mic(t);b.click();TG.set({s:"play",say:"Playing the gallery’s recording. Victoria will be back when it ends."});var begun=false,n=0;t.pl=setInterval(function(){var s=(document.querySelector('[data-audio="card-'+id+'"]')||{dataset:{}}).dataset.s;if(s=="p")begun=true;if(begun&&s!="p"||!begun&&++n>40)done(t)},200)})()}
function done(t){clearInterval(t.pl);t.playing=false;t.au.muted=DIRECT;mic(t);if(!t.over)TG.set({s:"listen",say:"What would you like to see next?"})}
function stop(why){var t=T;if(!t||t.over)return;t.over=true;T=null;[t.to,t.cap,t.it,t.mt].forEach(clearTimeout);clearInterval(t.ka);clearInterval(t.pl);if(t.mic)t.mic.getTracks().forEach(function(x){x.stop()});if(t.id)post("end",{session:t.id}).catch(function(){});try{t.pc&&t.pc.close()}catch(e){}try{t.ac.close()}catch(e){}t.au.remove();TG.level(0);TG.set({s:"over",you:"",bad:!t.at,say:why||"The tour has ended. You can keep looking around."})}
TG.on("open",function(){TG.set({s:"ask"});load()});TG.on("close",function(){TG.set({s:"off"})});TG.on("start",start);TG.on("end",function(){stop()});
TG.on("mute",function(){TG.set({muted:!TG.state.muted});if(T)mic(T)});
addEventListener("pagehide",function(){stop()});
window.TGDO=DO;
fetch("api/guide/status").then(function(r){return r.ok?r.json():{}}).then(function(j){if(j.on)TG.show()}).catch(function(){});
window.TGLOAD=load;window.TGWHERE=where;
})();
