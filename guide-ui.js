/* What the visitor sees. TG.set({s:"off|ask|wait|listen|speak|over", you, say, muted}); TG.level(0..1) moves the cloth. */
window.TG=(function(){var ready=false;
var MIC='<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.500 11.500a6.500 6.500 0 0 0 13 0M12 18v3"/></svg>',
 U='<svg viewBox="0 0 160 160" aria-hidden="true"><path fill="#f7c62f" d="M0 0H30V60a50 50 0 0 0 100 0V0H160V160H0Z"/></svg>',
 S={wait:["Connecting","#f7c62f"],listen:["Listening","#0f8a5a"],speak:["Speaking","#c9301c"],play:["Playing","#e0a800"]},
 el=document.createElement("div"),st={s:"off",you:"",say:"",muted:false},cb={},lv=0,cur=0,raf=0,still=matchMedia("(prefers-reduced-motion:reduce)").matches;
el.id="tg";document.body.appendChild(el);
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
function room(){var r=document.documentElement.classList,h=location.hash.slice(1);r.toggle('touring',st.s!='off'&&st.s!='ask');r.toggle('at-home',!h||h=='home'||h=='browse'||h=='wall')}
addEventListener('hashchange',room);
function draw(){if(!ready)return;room();var s=st.s;
 if(s=="off"){el.innerHTML='<button type="button" class="tg-go" data-tg="open">'+U+"Take a tour</button>";return}
 var ask=s=="ask",over=s=="over";
 el.innerHTML='<section class="tg-p" aria-label="Voice tour"><canvas class="tg-c" aria-hidden="true"></canvas><div class="tg-b"><div class="tg-h"><h2>'+(ask?"Take a tour with Victoria":over?(st.bad?"That didn’t work":"Thanks for visiting"):"Victoria")+"</h2>"+(S[s]?'<span class="tg-s" role="status" style="--d:'+S[s][1]+'"><i></i>'+(st.muted&&s=="listen"?"Muted":S[s][0])+"</span>":"")+"</div>"+
 (ask?'<p class="tg-one">One guided tour a day</p><p class="tg-t" style="min-height:0;max-height:none">Get around UNU Gallery with just your voice, without lifting a finger. Ask about a food, a word or a country and Victoria opens the page and tells you about it.</p><h3>Before you start</h3><ul><li>Victoria is an AI. She can mishear you or get things wrong, so check the sources on the page.</li><li>Your voice goes to <a href="https://aethexai.com/privacy" target="_blank" rel="noopener">Aethex</a> so she can answer. Recordings are off and Aethex doesn’t store transcripts, but don’t tell her anything private.</li><li>If you’re under 18, ask a parent or guardian first.</li><li>A tour lasts up to five minutes. A cookie remembers you’ve had today’s until midnight. Your microphone turns off when the tour ends.</li></ul>':
  over?'<p class="tg-t" style="min-height:0">'+esc(st.say||"The tour has ended. You can keep looking around.")+"</p>":
  (st.you?'<p class="tg-y">You: '+esc(st.you)+"</p>":"")+'<p class="tg-t" aria-live="polite">'+esc(st.say)+"</p>")+
 '</div><div class="tg-f">'+(ask||over?(over&&TG.used&&TG.used()?"":'<button type="button" class="k" data-tg="start">'+MIC+(over?(st.bad?"Try again":"Talk again"):"Start talking")+'</button>')+'<button type="button" class="o" data-tg="close">'+(over?"Close":"Not now")+"</button>":
  '<button type="button" class="o" data-tg="mute" aria-pressed="'+st.muted+'">'+MIC+(st.muted?"Unmute":"Mute")+'</button><button type="button" class="e" data-tg="end">End tour</button>')+'</div><p class="tg-a">Voice agent powered by <a href="https://aethexai.com" target="_blank" rel="noopener">Aethex</a></p></section>';
 paint()}
// 34 narrow strips, each a stack of blocks. Quiet: a flat woven band. Loud: strips slide apart like threads on a loom.
var C=["#f7c62f","#c9301c","#5b7cf0","#f3f0fb","#f0563a","#2b3a9b"];
function paint(){var cv=el.querySelector("canvas");if(!cv)return;var w=cv.clientWidth,h=cv.clientHeight,d=Math.min(devicePixelRatio||1,2);if(cv.width!=w*d){cv.width=w*d;cv.height=h*d}
 var x=cv.getContext("2d");x.setTransform(d,0,0,d,0,0);x.fillStyle="#1c1631";x.fillRect(0,0,w,h);
 var n=34,g=w/n,t=performance.now()/1000;
 for(var i=0;i<n;i++){var e=Math.sin((i+.5)/n*Math.PI),k=.5+.5*Math.sin(t*5.1+i*1.7)*Math.sin(t*3.3+i*.63),len=h*(.2+(.16+.6*k)*e*cur),y=(h-len)/2,a=i%4,bw=g*.72,bx=i*g+(g-bw)/2,parts=[.3,.14,.12,.14,.3],cs=[C[a%2],C[3],C[(a+1)%2?1:4],C[3],C[a%2]];
  if(a==2){cs=[C[2],C[0],C[5],C[0],C[2]]}if(a==3){cs=[C[4],C[3],C[0],C[3],C[4]]}
  for(var j=0;j<5;j++){x.fillStyle=cs[j];x.fillRect(bx,y,bw,len*parts[j]+.6);y+=len*parts[j]}}}
function loop(){cur+=(lv-cur)*.18;paint();raf=st.s=="off"?0:requestAnimationFrame(loop)}
el.addEventListener("click",function(e){var b=e.target.closest("[data-tg]");if(b&&cb[b.dataset.tg])cb[b.dataset.tg]()});
draw();
return{show:function(){ready=true;document.documentElement.classList.add("has-vg");draw()},on:function(k,f){cb[k]=f},state:st,level:function(v,now){lv=still?0:v;if(now){cur=v;paint()}},set:function(o){var focus=o.s&&o.s!=st.s&&el.contains(document.activeElement);for(var k in o)st[k]=o[k];draw();if(focus){var b=el.querySelector(".tg-f button,.tg-go");if(b)b.focus()}if(!raf&&st.s!="off"&&!still)raf=requestAnimationFrame(loop)}};
})();
