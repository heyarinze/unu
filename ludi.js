/* Ludi rules. A piece's place: -1 in the yard, 0-50 round the track from its own start, 51-55 up its lane, 56 home */
var LR=(function(){
var ST={R:0,G:13,Y:26,K:39},HOME=56;
function abs(c,p){return p>=0&&p<51?(ST[c]+p)%52:-1}
function start(rule,cols,n){return{rule:rule,P:cols.map(function(c){return{c:c,m:Array(n).fill(-1)}}),t:0,d:[],six:0,over:false}}
/* everybody else's pieces on a square of the track */
function foes(g,t,a){var o=[];if(a>=0)g.P.forEach(function(p,i){if(i!=t)p.m.forEach(function(v,k){if(abs(p.c,v)==a)o.push([i,k])})});return o}
function wall(g,t,a){return g.P.some(function(p,i){return i!=t&&p.m.filter(function(v){return abs(p.c,v)==a}).length>1})}
/* every move this player can make with the dice still to play: {k piece, i which die, n its number, to, path, hit} */
function moves(g){var t=g.t,p=g.P[t],o=[],seen={};g.d.forEach(function(n,i){if(!n||seen[n])return;seen[n]=1;p.m.forEach(function(v,k){
 if(v==HOME)return;var to=v<0?(n==6?0:-9):v+n,path=[],j,a;
 if(to>=0&&to<=HOME){var ok=true;for(j=v<0?0:v+1;j<=to;j++){path.push(j);a=abs(p.c,j);if(g.rule=="J"&&a>=0&&wall(g,t,a))ok=false}
  /* in Ghana two of your own can't share a square */
  if(g.rule=="G"&&to<HOME&&p.m.indexOf(to)>-1)ok=false;
  if(ok)o.push({k:k,i:i,n:n,to:to,path:path,hit:foes(g,t,abs(p.c,to))})}
 if(g.rule=="G"&&v>=0&&v<51&&v-n>=0){var h=foes(g,t,abs(p.c,v-n));if(h.length&&p.m.indexOf(v-n)<0){path=[];for(j=v-1;j>=v-n;j--)path.push(j);o.push({k:k,i:i,n:n,to:v-n,path:path,hit:h,back:true})}}
 })});return o}
function play(g,m){var p=g.P[g.t];p.m[m.k]=m.to;m.hit.forEach(function(h){g.P[h[0]].m[h[1]]=-1});if(m.hit.length&&g.rule=="N"){p.m[m.k]=HOME;m.fly=true}g.d[m.i]=0;if(p.m.every(function(v){return v==HOME}))g.over=true;return g}
function ndice(g){return g.rule=="G"?1:2}
/* does this throw earn another? Ghana: a third six in a row ends the turn */
function again(g,d){if(g.rule=="N")return d[0]==6&&d[1]==6;return d.indexOf(6)>-1}
function danger(g,t,v){var a=abs(g.P[t].c,v),n=0;if(a<0)return 0;g.P.forEach(function(p,i){if(i!=t)p.m.forEach(function(w){var b=abs(p.c,w);if(b>=0){var q=(a-b+52)%52;if(q>0&&q<7)n++}})});return n}
function think(g,L){var p=g.P[g.t],best=null,bs=-1e9;L.forEach(function(m){var v=p.m[m.k],s=Math.random()*3+m.to*.12;
 if(m.hit.length){s+=34;m.hit.forEach(function(h){s+=g.P[h[0]].m[h[1]]*.5});if(g.rule=="N")s+=(HOME-m.to)*.5}
 if(v<0)s+=24;if(m.to==HOME)s+=28;else if(m.to>50)s+=14;
 var mate=p.m.some(function(w,k){return k!=m.k&&w==m.to&&w<51&&w>=0});if(g.rule=="J"&&mate)s+=13;
 if(v>=0)s+=danger(g,g.t,v)*6;if(!(g.rule=="J"&&mate)&&!(m.hit.length&&g.rule=="N"))s-=danger(g,g.t,m.to)*7;
 if(s>bs){bs=s;best=m}});return best}
return{ST:ST,HOME:HOME,abs:abs,start:start,moves:moves,play:play,again:again,think:think,ndice:ndice,foes:foes}})();
if(typeof module!="undefined")module.exports=LR;
var LudiArt=(function(){
var C={R:["#c62f1d","#8d1c10","#ec6a4d"],G:["#1f7a48","#0f5230","#53ad78"],Y:["#f2bd2c","#b98306","#ffe08a"],K:["#1d1917","#050404","#6b625b"]},CR="#f4e7cd";
var T=[];function add(x,y){T.push([x,y])}var i;
for(i=13;i>8;i--)add(6,i);for(i=5;i>=0;i--)add(i,8);add(0,7);for(i=0;i<6;i++)add(i,6);for(i=5;i>=0;i--)add(6,i);add(7,0);for(i=0;i<6;i++)add(8,i);for(i=9;i<15;i++)add(i,6);add(14,7);for(i=14;i>8;i--)add(i,8);for(i=9;i<15;i++)add(8,i);add(7,14);add(6,14);
var U=60,YD={R:[0,9],G:[0,0],Y:[9,0],K:[9,9]},ST={R:0,G:13,Y:26,K:39},LANE={R:[7,13,0,-1],G:[1,7,1,0],Y:[7,1,0,1],K:[13,7,-1,0]};
function R(x,y,w,h,f,o){return'<rect x="'+x*U+'" y="'+y*U+'" width="'+w*U+'" height="'+h*U+'" fill="'+f+'" '+(o||"")+"/>"}
function seat(c,k){var y=YD[c];return[y[0]+2+(k%2)*2,y[1]+2+(k>>1)*2]}
function arch(x,y,s,f,rot){return'<path transform="translate('+x*U+" "+y*U+") rotate("+rot+" "+s*U/2+" "+s*U/2+')" d="M0 0H'+s*U+"V"+s*U+"H"+s*U*.82+"V"+s*U*.5+"a"+s*U*.32+" "+s*U*.32+" 0 0 0 "+-s*U*.64+" 0V"+s*U+'H0Z" fill="'+f+'"/>'}
function yard(c){var y=YD[c],k=C[c],s=R(y[0],y[1],6,6,k[0]),j;
 for(j=0;j<12;j++)[[0,1],[1,1],[0,-1],[1,-1]].forEach(function(e){var a=y[0]+.0+j*.5,b=y[1]+j*.5,p;
  if(e[0]==0){var yy=e[1]>0?y[1]:y[1]+6;p=[[a,yy],[a+.5,yy],[a+.25,yy+e[1]*.42]]}else{var xx=e[1]>0?y[0]:y[0]+6;p=[[xx,b],[xx,b+.5],[xx+e[1]*.42,b+.25]]}
  s+='<polygon points="'+p.map(function(q){return q[0]*U+","+q[1]*U}).join(" ")+'" fill="'+(c=="Y"?C.R[0]:c=="K"?C.Y[0]:C.Y[0])+'"/>'});
 for(j=0;j<4;j++){var q=seat(c,j),x=q[0]-1,z=q[1]-1;s+=R(x,z,2,2,j==0||j==3?CR:k[1]);s+='<circle cx="'+q[0]*U+'" cy="'+q[1]*U+'" r="'+U*.8+'" fill="'+(j==0||j==3?k[0]:CR)+'"/><circle cx="'+q[0]*U+'" cy="'+q[1]*U+'" r="'+U*.56+'" fill="'+(j==0||j==3?CR:k[2])+'"/>'}
 return s+'<rect x="'+(y[0]+1)*U+'" y="'+(y[1]+1)*U+'" width="'+4*U+'" height="'+4*U+'" fill="none" stroke="'+CR+'" stroke-width="5"/>'}
function man(c){var k=C[c],r=U*.39;return'<ellipse class="sh" cx="5" cy="12" rx="'+r*1.06+'" ry="'+r*.98+'" fill="#1a0d04" opacity=".45"/><g class="bod"><circle class="halo" r="'+r*1.34+'"/><circle cy="5" r="'+r+'" fill="'+k[1]+'"/><circle r="'+r+'" fill="'+k[0]+'" stroke="'+(c=="K"?"#8f857c":k[1])+'" stroke-width="2"/><circle r="'+r*.62+'" fill="none" stroke="'+k[2]+'" stroke-width="4"/><path d="M'+(-r*.74)+" "+(-r*.3)+"a"+r*.8+" "+r*.8+" 0 0 1 "+r*.95+" "+-r*.5+'" fill="none" stroke="#fff" stroke-opacity=".55" stroke-width="5" stroke-linecap="round"/></g>'}
function at(c){return[c[0]*U+U/2,c[1]*U+U/2]}
function board(){var s="",W=15*U,F=46,j;
 s+='<defs><filter id="wd" x="0" y="0" width="1" height="1"><feTurbulence type="fractalNoise" baseFrequency=".006 .11" numOctaves="4" seed="7"/><feColorMatrix values="0 0 0 0 .2  0 0 0 0 .09  0 0 0 0 .03  1.9 0 0 0 -.62"/><feComposite in2="SourceGraphic" operator="in"/><feMerge><feMergeNode in="SourceGraphic"/><feMergeNode/></feMerge></filter><filter id="pt" x="0" y="0" width="1" height="1"><feTurbulence type="fractalNoise" baseFrequency=".012 .2" numOctaves="3" seed="3"/><feColorMatrix values="0 0 0 0 .16  0 0 0 0 .07  0 0 0 0 .02  .62 0 0 0 -.3"/><feComposite in2="SourceGraphic" operator="in"/></filter><linearGradient id="wg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#b87a4c"/><stop offset=".5" stop-color="#8f5730"/><stop offset="1" stop-color="#6d3e20"/></linearGradient></defs>';
 s+='<rect x="'+-F+'" y="'+(-F+16)+'" width="'+(W+2*F)+'" height="'+(W+2*F)+'" rx="30" fill="#3d210f"/><rect x="'+-F+'" y="'+-F+'" width="'+(W+2*F)+'" height="'+(W+2*F)+'" rx="30" fill="url(#wg)" filter="url(#wd)"/>';
 var n=42,tw=(W+20)/n;for(j=0;j<n;j++){var a=-10+j*tw;s+='<path d="M'+a+" "+-33+"h"+tw*.8+"l"+-tw*.4+" 13zM"+a+" "+(W+33)+"h"+tw*.8+"l"+-tw*.4+" -13zM"+-33+" "+a+"v"+tw*.8+"l13 "+-tw*.4+"zM"+(W+33)+" "+a+"v"+tw*.8+"l-13 "+-tw*.4+'z" fill="#4a2710"/>'}
 s+='<rect x="-9" y="-9" width="'+(W+18)+'" height="'+(W+18)+'" fill="#2b150a"/>'+R(0,0,15,15,CR);
 T.forEach(function(t){s+=R(t[0],t[1],1,1,CR,'stroke="#2c1a10" stroke-width="3"')});
 Object.keys(LANE).forEach(function(c){var l=LANE[c],t=T[ST[c]],k;s+=R(t[0],t[1],1,1,C[c][0],'stroke="#2c1a10" stroke-width="3"');for(k=0;k<5;k++)s+=R(l[0]+l[2]*k,l[1]+l[3]*k,1,1,C[c][0],'stroke="'+(c=="K"?"#8f857c":"#2c1a10")+'" stroke-width="3"')
  var p=at(t),ro={R:-90,G:0,Y:90,K:180}[c];s+='<path transform="translate('+p[0]+" "+p[1]+") rotate("+ro+')" d="M-13 -13L10 0L-13 13Z" fill="'+CR+'"/>'});
 [["G","6,6 6,9 7.5,7.5"],["Y","6,6 9,6 7.5,7.5"],["K","9,6 9,9 7.5,7.5"],["R","6,9 9,9 7.5,7.5"]].forEach(function(h){s+='<polygon points="'+h[1].split(" ").map(function(q){return q.split(",").map(function(v){return v*U}).join(",")}).join(" ")+'" fill="'+C[h[0]][0]+'" stroke="#2c1a10" stroke-width="3"/>'});
 s+='<circle cx="'+7.5*U+'" cy="'+7.5*U+'" r="'+U*.62+'" fill="'+CR+'" stroke="#2c1a10" stroke-width="3"/><path transform="translate('+(7.5*U-27)+" "+(7.5*U-9)+') scale(.1055)" d="M0 0H30V60a50 50 0 0 0 100 0V0H160V160H0ZM176 160V0H336V160H306V100a50 50 0 0 0 -100 0V160ZM352 0H382V60a50 50 0 0 0 100 0V0H512V160H352Z" fill="#1c1631"/>';
 Object.keys(YD).forEach(function(c){s+=yard(c)});
 s+=R(0,0,15,15,"#fff",'filter="url(#pt)"');
 return'<svg viewBox="'+(-F-4)+" "+(-F-4)+" "+(W+2*F+8)+" "+(W+2*F+26)+'" role="img" aria-label="A hand-painted Ludi board">'+s+"</svg>"}
var VB=(function(){var F=46,W=15*U;return[-F-4,-F-4,W+2*F+8,W+2*F+26]})();
return{C:C,CR:CR,T:T,U:U,YD:YD,LANE:LANE,seat:seat,man:man,board:board,VB:VB}})();
/* Ludi: pick a color, shake the cup, see the total, move a seed */
var Ludi=(function(){
var A=LudiArt,U=A.U,NAME={R:"Red",G:"Green",Y:"Gold",K:"Black"},RING=["R","G","Y","K"],W=["zero","one","two","three","four","five","six"];
var V={J:{c:"Jamaica",n:"ludi",t:"Two seeds on a square block everyone else.",r:["You roll two dice, and any six earns another roll.","A seed that comes out is \"born\". If somebody lands on it, it goes back to be born again.","Two of your seeds on one square make a block. Nobody else can land there or pass."]},
N:{c:"Nigeria",n:"ludo",t:"Land on a rival and your seed goes straight home.",r:["You roll two dice, and only a double six earns another roll.","Land on somebody's seed and it goes back to their yard, while yours goes straight home."]},
G:{c:"Ghana",n:"ludu",t:"One die, and you can kick backwards.",r:["You roll one die, and a six earns another roll. A third six in a row ends your turn.","If a rival is exactly that many squares behind you, you can go back and kick it to its yard.","You get three tries while none of your seeds are out. Two of your own can't share a square."]}};
var seen=null,rule="J",ppl=1,picks=[],short=false,chose=false,snd=true,g=null,run=0,el=null,me=null,tap=null,cl=[],ac=null;try{snd=localStorage.getItem("unu-snd")!="0"}catch(e){}
function q(s){return el.querySelector(s)}
function calm(){return document.documentElement.classList.contains("calm")||matchMedia("(prefers-reduced-motion:reduce)").matches}
function wait(ms){var r=run;return new Promise(function(ok,no){setTimeout(function f(){if(r!=run||!el.isConnected)return no("stop");if(el.hidden)return setTimeout(f,400);ok()},calm()?Math.min(ms,ms>600?ms:60):ms)})}
/* a soft wooden knock: a short low tone under a little muffled noise */
function knock(t,f,v){if(!snd||!el||!el.isConnected||el.hidden||document.hidden)return;try{ac=ac||new(window.AudioContext||webkitAudioContext)();if(ac.state=="suspended")ac.resume();var T=ac.currentTime+t,o=ac.createOscillator(),a=ac.createGain(),n=Math.round(ac.sampleRate*.05),b=ac.createBuffer(1,n,ac.sampleRate),d=b.getChannelData(0),i,s=ac.createBufferSource(),l=ac.createBiquadFilter(),h=ac.createGain();
 o.type="sine";o.frequency.setValueAtTime(f,T);o.frequency.exponentialRampToValueAtTime(f*.72,T+.09);a.gain.setValueAtTime(.0001,T);a.gain.linearRampToValueAtTime(v,T+.006);a.gain.exponentialRampToValueAtTime(.0001,T+.11);o.connect(a);a.connect(ac.destination);o.start(T);o.stop(T+.13);
 for(i=0;i<n;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/n,4);s.buffer=b;l.type="lowpass";l.frequency.value=900;h.gain.value=v*.55;s.connect(l);l.connect(h);h.connect(ac.destination);s.start(T)}catch(e){}}
/* the dice: short clips of real-sounding dice, fetched once and played once per roll */
var clip={};["shake","roll1","roll2"].forEach(function(n){clip[n]={}});
function load(){Object.keys(clip).forEach(function(n){var c=clip[n];if(!c.raw)c.raw=fetch("sfx/"+n+".m4a").then(function(r){if(!r.ok)throw 0;return r.arrayBuffer()}).catch(function(){c.raw=null})})}
function ready(){if(!snd)return;try{ac=ac||new(window.AudioContext||webkitAudioContext)();if(ac.state=="suspended")ac.resume();Object.keys(clip).forEach(function(n){var c=clip[n];if(c.buf||c.dec||!c.raw)return;c.dec=c.raw.then(function(a){return a&&ac.decodeAudioData(a)}).then(function(b){c.buf=b}).catch(function(){})})}catch(e){}}
function sample(n,t,v){var c=clip[n];if(!snd||!ac||!c.buf||!el.isConnected||el.hidden||document.hidden)return;var s=ac.createBufferSource(),a=ac.createGain();s.buffer=c.buf;a.gain.value=v;s.connect(a);a.connect(ac.destination);s.start(ac.currentTime+t)}
function shakeS(){sample("shake",0,1)}
function rollS(n,v){sample(n>1?"roll2":"roll1",.1,v)}
function landS(){knock(0,240,.08)}
function hopS(){knock(0,330,.035)}
/* where a seed sits */
function spot(c,k,v){if(v<0){var s=A.seat(c,k);return[s[0]*U,s[1]*U-3]}if(v==56){var l=A.LANE[c];return[7.5*U-l[2]*U*1.05+(l[3]?(k-1.5)*25:0),7.5*U-l[3]*U*1.05+(l[2]?(k-1.5)*25:0)]}
 var t;if(v>50){var L=A.LANE[c];t=[L[0]+L[2]*(v-51),L[1]+L[3]*(v-51)]}else t=A.T[LR.abs(c,v)];return[t[0]*U+U/2,t[1]*U+U/2-2]}
function place(pi,k,v,ms){var p=g.P[pi],e=q('[data-s="'+pi+"-"+k+'"]'),s=spot(p.c,k,v),mates=0,n=0;if(!e)return;if(v>=0&&v<56)p.m.forEach(function(w,j){if(w==v){n++;if(j<k)mates++}});if(n>1){s=[s[0]-8+mates*(18/(n-1)),s[1]+7-mates*(15/(n-1))]}
 e.style.transitionDuration=(calm()?0:ms||0)+"ms";e.style.transform="translate("+s[0]+"px,"+s[1]+"px)"+(v==56?" scale(.55)":"")}
function settle(){g.P.forEach(function(p,i){p.m.forEach(function(v,k){place(i,k,v,160)})});plates()}
function you(t){return picks.indexOf(g.P[t].c)>-1}
function who(t){return ppl==1&&you(t)?"You":NAME[g.P[t].c]}
function say(a,b){q(".lsay").innerHTML="<b>"+a+"</b>"+(b?"<span>"+b+"</span>":"")}
function plates(){q(".lplay").innerHTML=g.P.map(function(p,i){var h=p.m.filter(function(v){return v==56}).length,d="";for(var k=0;k<p.m.length;k++)d+='<s class="'+(k<h?"f":"")+'"></s>';
 return'<li class="'+(i==g.t&&!g.over?"on":"")+'"><i style="background:'+A.C[p.c][0]+'"></i>'+"<em>"+NAME[p.c]+"<small>"+(you(i)?ppl==1?"You":"Player "+(picks.indexOf(p.c)+1):"Computer")+'</small></em><span aria-label="'+h+" of "+p.m.length+' home">'+d+"</span></li>"}).join("")}
function pips(n){var P={1:[4],2:[0,8],3:[0,4,8],4:[0,2,6,8],5:[0,2,4,6,8],6:[0,2,3,5,6,8]}[n];return P.map(function(k){return'<u style="left:'+(24+k%3*26)+"%;top:"+(24+(k/3|0)*26)+'%"></u>'}).join("")}
var FACE={1:"",6:"rotateY(180deg)",3:"rotateY(90deg)",4:"rotateY(-90deg)",2:"rotateX(90deg)",5:"rotateX(-90deg)"},SHOW={1:"",6:"rotateY(180deg)",3:"rotateY(-90deg)",4:"rotateY(90deg)",2:"rotateX(-90deg)",5:"rotateX(90deg)"};
function cube(i){var s="";for(var n=1;n<7;n++)s+='<div class="fc6" style="transform:'+FACE[n]+' translateZ(calc(var(--s)/2))">'+pips(n)+"</div>";return'<div class="cb" data-d="'+i+'"><div class="cbi">'+s+"</div></div>"}
var CUP='<svg viewBox="0 0 120 140" aria-hidden="true"><defs><linearGradient id="cg" x1="0" x2="1"><stop offset="0" stop-color="#5a2c12"/><stop offset=".35" stop-color="#b36a35"/><stop offset="1" stop-color="#4a220c"/></linearGradient></defs><ellipse cx="62" cy="128" rx="46" ry="10" fill="#000" opacity=".4"/><path d="M12 22L24 122a36 11 0 0 0 72 0L108 22Z" fill="url(#cg)"/><path d="M15.500 50L20.500 92a40 12 0 0 0 79 0L104.500 50a46 13 0 0 1-89 0Z" fill="#f2bd2c"/><path d="M24 72l9 22 9-17 9 20 9-19 9 19 9-20 9 17 9-22" fill="none" stroke="#1d1917" stroke-width="6" stroke-linejoin="round"/><ellipse cx="60" cy="22" rx="48" ry="14" fill="#d08a4e"/><ellipse cx="60" cy="23" rx="41" ry="10.500" fill="#2a1206"/></svg>';
/* the hand: points at each place you can tap, one after another */
var HAND='<svg viewBox="0 0 100 120" aria-hidden="true"><path d="M22 12a11 11 0 0 1 22 0V52l4-3a10 10 0 0 1 15 4 10 10 0 0 1 15 5 10 10 0 0 1 16 8V86c0 17-12 29-30 29H52c-12 0-19-5-25-14L7 71c-5-9 5-18 13-11l2 3Z" fill="#fffaf0" stroke="#1c1631" stroke-width="6" stroke-linejoin="round"/><path d="M48 52V68M63 55V70M78 60V72" stroke="#1c1631" stroke-width="5" stroke-linecap="round"/><path d="M52 115H64c18 0 30-12 30-29V80" fill="none" stroke="#c62f1d" stroke-width="6" stroke-linecap="round"/></svg>',hT=0;
function point(L){clearInterval(hT);var h=q(".lhand");if(!h)return;if(!L||!L.length){h.hidden=true;return}var i=0;function at(){h.style.left=(L[i][0]-A.VB[0])/A.VB[2]*100+"%";h.style.top=(L[i][1]-A.VB[1])/A.VB[3]*100+"%"}
 if(h.hidden){h.style.transition="none";at();h.hidden=false;h.offsetWidth;h.style.transition=""}else at();if(L.length>1)hT=setInterval(function(){if(!h.isConnected)return clearInterval(hT);i=(i+1)%L.length;at()},1800)}
function html(){var v=V[rule];return'<h2>Play '+v.n+'</h2><div class="rls">'+Object.keys(V).map(function(k,n){return'<button type="button" class="rl" data-v="'+k+'" aria-pressed="'+(k==rule)+'"><span class="rc">'+(cl[[2,1,0][n]]||"")+'</span><span class="rt"><i>'+V[k].c+"</i><b>"+V[k].n+"</b><em>"+V[k].t+"</em></span></button>"}).join("")+'</div><p class="lrl">'+v.t+'</p><div class="lgrid"><p class="lsay" role="status"></p><div class="lbd"><div class="lst">'+A.board()+'</div><svg class="lov" viewBox="'+A.VB.join(" ")+'"></svg><div class="ldi"></div><button type="button" class="lcup" aria-label="'+ROLL()+'" hidden>'+CUP+'<span>Roll</span></button><div class="ltot" hidden></div><div class="lhand" hidden><i></i>'+HAND+'</div></div><div class="lp"><div class="lact"></div><ul class="lplay"></ul><div class="lop"><div class="lset"><p>How many people?</p><div class="chips lpp">'+[1,2,3,4].map(function(m){return'<button type="button" class="chip" data-ppl="'+m+'" aria-label="'+m+(m>1?" people":" person")+'" aria-pressed="'+(m==ppl)+'">'+m+'</button>'}).join("")+'</div><p class="lno">'+(ppl==4?"One color each.":"The computer plays the other "+["","three colors","two colors","color"][ppl]+".")+'</p><p>Seeds each</p><div class="chips"><button type="button" class="chip" data-short="0" aria-pressed="'+!short+'">Four</button><button type="button" class="chip" data-short="1" aria-pressed="'+short+'">Two, for a short game</button></div></div><div class="chips"><button type="button" class="chip rs" data-fresh>Start over</button><button type="button" class="chip" data-lsnd aria-pressed="'+snd+'">Sound</button></div></div><details class="lru"><summary>How '+v.c+' plays</summary><ul><li>You need a six to bring a seed out of your yard.</li>'+v.r.map(function(x){return"<li>"+x+"</li>"}).join("")+"<li>Go once round the board, then up your own color. You need the exact number to get home. The first to get every seed home wins.</li><li>These are common ways to play in "+v.c+", and plenty of families have their own.</li></ul></details></div></div><p class=\"lor\">Ludo comes from Pachisi, a game from India, and was first sold in England in 1896. People in Jamaica, Nigeria and Ghana each play it their own way. <a href=\"#s-ludi\">See the Ludi artifact</a></p>"}
/* 1: everybody picks a color, and the computer takes what's left */
function pick(){run++;g=null;tap=null;picks=[];el.innerHTML=html();el.classList.add("picking");offer()}
function offer(){var n=picks.length,L=RING.filter(function(c){return picks.indexOf(c)<0});say(ppl==1?"Pick your color":"Player "+(n+1)+", pick a color","Tap a corner of the board.");
 q(".lov").innerHTML=RING.map(function(c){var y=A.YD[c],k=picks.indexOf(c);return'<g class="yd'+(k<0?"":" took")+'"'+(k<0?' data-pick="'+c+'"':"")+'><rect x="'+(y[0]*U+5)+'" y="'+(y[1]*U+5)+'" width="'+(6*U-10)+'" height="'+(6*U-10)+'" rx="8"/><rect class="ytg" x="'+((y[0]+3)*U-(k<0?100:125))+'" y="'+((y[1]+3)*U-40)+'" width="'+(k<0?200:250)+'" height="80" rx="40"/><text x="'+(y[0]+3)*U+'" y="'+((y[1]+3)*U+15)+'">'+(k<0?NAME[c]:"Player "+(k+1))+"</text></g>"}).join("");
 q(".lact").innerHTML='<div class="lcl" role="group" aria-label="Pick a color">'+RING.map(function(c){var k=picks.indexOf(c);return'<button type="button"'+(k<0?' data-pick="'+c+'"':" disabled")+'><i style="background:'+A.C[c][0]+'"></i>'+NAME[c]+(k<0?"":"<small>Player "+(k+1)+"</small>")+"</button>"}).join("")+"</div>";
 point(L.map(function(c){var y=A.YD[c];return[(y[0]+3)*U+40,(y[1]+3)*U+26]}))}
function took(c){if(picks.indexOf(c)>-1)return;picks.push(c);if(picks.length<ppl)offer();else begin()}
function begin(){run++;point();var i=RING.indexOf(picks[0]);g=LR.start(rule,[0,1,2,3].map(function(k){return RING[(i+k)%4]}),short?2:4);el.classList.remove("picking");
 var s="";g.P.forEach(function(p,a){p.m.forEach(function(v,k){s+='<g class="sd6" data-s="'+a+"-"+k+'">'+A.man(p.c)+"</g>"})});q(".lov").innerHTML='<g class="tr"></g><g class="sds6">'+s+'</g><g class="ds"></g>';settle();
 var b=q(".lbd").getBoundingClientRect(),y=q(".lsay").getBoundingClientRect().top;if(innerWidth<821)scrollTo({top:scrollY+y-12,behavior:calm()?"auto":"smooth"});
 turns().catch(function(e){if(e!="stop")throw e})}
/* 2: the cup */
function ROLL(){return rule=="G"?"Roll the die":"Roll the dice"}
function cup(){return new Promise(function(ok){var c=q(".lcup"),b=q(".lact");c.hidden=false;c.className="lcup idle";b.innerHTML='<button type="button" class="lroll">'+ROLL()+"</button>";var f=function(){c.onclick=null;q(".lroll").disabled=true;point();ok()};point([[7.5*U+22,7.5*U+2]]);c.onclick=f;q(".lroll").onclick=f})}
async function toss(d,mine){var c=q(".lcup"),t=q(".ltot"),box=q(".ldi"),B=q(".lbd").clientWidth,slow=calm()?0:mine?1000:220;
 c.hidden=false;c.className="lcup shake";if(mine)say(who(g.t)=="You"?"Here goes":NAME[g.P[g.t].c]+" rolls","");if(slow&&mine)shakeS();await wait(slow);c.className="lcup tip";await wait(slow?220:0);rollS(d.length,mine?1:.3);
 box.innerHTML=d.map(function(n,i){return cube(i)}).join("");var s=B*.115;box.style.setProperty("--s",s+"px");
 [].forEach.call(box.children,function(e,i){var x=d.length>1?(i?s*.85:-s*.85):0,y=i?s*.12:-s*.08,inn=e.firstChild,end="rotateX(-14deg) rotateY("+(i?-13:13)+"deg) "+SHOW[d[i]],z=(i?9:-8);
  e.style.transform="translate("+x+"px,"+y+"px) rotate("+z+"deg)";inn.style.transform=end;if(!slow)return;var o={duration:760+i*130,easing:"cubic-bezier(.16,.72,.3,1)",fill:"backwards"};
  e.animate([{transform:"translate("+-B*.3+"px,"+-B*.1+"px) rotate(-90deg) scale(1.2)"},{transform:"translate("+(x*.4-B*.06)+"px,"+(y+B*.07)+"px) rotate(-28deg) scale(1.07)",offset:.5},{transform:e.style.transform}],o);
  inn.animate([{transform:"rotateX("+(-380-i*60)+"deg) rotateY("+(300+i*70)+"deg) "+SHOW[d[i]]},{transform:end}],o)});
 await wait(slow?(mine?950:700):0);c.hidden=true;t.innerHTML=d.length>1?"<small>"+d[0]+" + "+d[1]+"</small>"+(d[0]+d[1]):""+d[0];t.hidden=false;if(mine)say((who(g.t)=="You"?"You":NAME[g.P[g.t].c])+" rolled "+(d[0]+(d[1]||0)),"");await wait(mine?1000:480);
 t.hidden=true;box.classList.add("off");await wait(mine?200:80);box.innerHTML="";box.classList.remove("off");tray(d)}
function tray(d){q(".lact").innerHTML='<div class="ltr">'+d.map(function(n,i){return'<span class="fd'+(g.d[i]?"":" used")+'">'+pips(n)+"</span>"}).join("")+(d.length>1?"<b>"+(d[0]+d[1])+"</b>":"")+"</div>"}
/* 3: choices. One seed may take one die, or both */
function choices(){var L=LR.moves(g),o=L.map(function(m){return{k:m.k,to:m.to,n:m.n,seq:[m],hit:m.hit.length,back:m.back}});
 L.forEach(function(m){if(g.d.filter(Boolean).length<2||m.hit.length&&rule=="N")return;var h=JSON.parse(JSON.stringify(g));LR.play(h,m);if(h.over)return;LR.moves(h).forEach(function(x){if(x.k!=m.k||o.some(function(y){return y.k==x.k&&y.to==x.to}))return;o.push({k:x.k,to:x.to,n:m.n+x.n,seq:[m,x],hit:x.hit.length})})});return o}
function choose(O,keep){return new Promise(function(ok){var t=g.t,c=g.P[t].c,sel=null,P=g.P[t];
 /* seeds in the yard are all alike, so light up just one */
 var yard=-1;O=O.filter(function(o){if(P.m[o.k]>=0)return true;if(yard<0)yard=o.k;return o.k==yard});
 var ks=O.map(function(o){return o.k}).filter(function(k,i,a){return a.indexOf(k)==i});
 function show(){el.querySelectorAll(".sd6").forEach(function(e){var z=e.dataset.s.split("-"),can=z[0]==t&&ks.indexOf(+z[1])>-1;e.classList.toggle("can",can&&sel===null);e.classList.toggle("sel",can&&sel==+z[1]);if(can){e.setAttribute("role","button");e.setAttribute("tabindex",0);e.setAttribute("aria-label",P.m[z[1]]<0?"Bring this seed out":"Move this seed")}else{e.removeAttribute("role");e.removeAttribute("tabindex");e.removeAttribute("aria-label")}});
  var D=sel===null?[]:O.filter(function(o){return o.k==sel}),fin=D.reduce(function(a,o){return!o.back&&(!a||o.to>a.to)?o:a},null),s="",w=function(p,c){var t=p.map(function(z){return z[0]+","+z[1]}).join(" ");return'<polyline class="lnb" points="'+t+'"/><polyline class="ln'+(c?" bk":"")+'" points="'+t+'"/>'},v,from=sel===null?null:P.m[sel],L;
  if(fin){L=[spot(c,sel,from)];for(v=Math.max(0,from+1);v<=fin.to;v++)L.push(spot(c,sel,v));s+=w(L)}
  D.forEach(function(o){if(!o.back)return;L=[];for(v=from;v>=o.to;v--)L.push(spot(c,sel,v));s+=w(L,1)});q(".tr").innerHTML=s;
  q(".ds").innerHTML=D.map(function(o,i){var z=spot(c,o.k,o.to);return'<g class="dt'+(o.hit?" hit":"")+(o==fin?" fin":"")+'" data-o="'+O.indexOf(o)+'" role="button" tabindex="0" aria-label="'+(o.to==56?"Go home":"Move "+o.n)+(o.hit?", and send a rival back":"")+'" transform="translate('+z[0]+" "+z[1]+')"><circle r="'+(o==fin?33:25)+'"/><text y="'+(o.to==0?7:11)+'"'+(o.to==0?' class="o"':"")+'>'+(o.to==56?"⌂":o.back?"↩":o.to==0?"Out":o.n)+"</text></g>"}).join("");
  if(sel===null)say(ks.length>1?"Tap a glowing seed":"Tap the glowing seed",ks.length==1&&P.m[ks[0]]<0?"It's ready to come out.":"");else{var h=D.some(function(o){return o.hit}),left=g.d.reduce(function(a,b){return a+b},0),more=ks.length>1;
   if(sel===keep)say(left+" left to move","Tap the end of the dotted line"+(more?", or another seed.":"."));
   else say("Now tap where it goes",h?"Red circles land on a rival."+(D.some(function(o){return o.back})?" The arrow kicks backwards.":""):D.length>1?(P.m[sel]<0?"Go to "+(fin&&fin.n)+" to use the whole roll, or just bring it out.":"Go to "+(fin&&fin.n)+" to use the whole roll, or stop on the way."):"It's at the end of the dotted line.")}
  point(sel===null?ks.map(function(k){var z=spot(c,k,P.m[k]);return[z[0]+6,z[1]+8]}):[fin||D[0]].map(function(o){var z=spot(c,o.k,o.to);return[z[0]+19,z[1]+29]}))}
 function done(o){tap=null;point();el.querySelectorAll(".sd6").forEach(function(e){e.classList.remove("can","sel")});q(".tr").innerHTML=q(".ds").innerHTML="";ok(o)}
 tap=function(x,y,e){var d=e&&e.closest&&e.closest("[data-o]");if(d)return done(O[+d.dataset.o]);var best=null,bd=U*1.25;
  if(sel!==null)O.forEach(function(o){if(o.k!=sel)return;var z=spot(c,o.k,o.to),r=Math.hypot(z[0]-x,z[1]-y);if(r<bd){bd=r;best=o}});
  var bk=null;ks.forEach(function(k){if(k==sel)return;var z=spot(c,k,P.m[k]),r=Math.hypot(z[0]-x,z[1]-y);if(r<bd*.9){bd=r;bk=k}if(P.m[k]<0){var Y=A.YD[c];if(x>Y[0]*U&&x<(Y[0]+6)*U&&y>Y[1]*U&&y<(Y[1]+6)*U){bd=0;bk=k}}});
  if(bk!==null){sel=bk;var D=O.filter(function(o){return o.k==sel});if(D.length==1)return done(D[0]);show()}else if(best)done(best);else if(sel!==null&&O.filter(function(o){return o.k==sel}).length==1&&Math.hypot(spot(c,sel,P.m[sel])[0]-x,spot(c,sel,P.m[sel])[1]-y)<U*.9)done(O.filter(function(o){return o.k==sel})[0]);else if(sel!==null&&ks.length>1){sel=null;show()}};
 if(ks.indexOf(keep)>-1)sel=keep;else if(ks.length==1)sel=ks[0];show()})}
async function go(m,d){var t=g.t,c=g.P[t].c,e=q('[data-s="'+t+"-"+m.k+'"]');q(".sds6").appendChild(e);for(var i=0;i<m.path.length;i++){var z=spot(c,m.k,m.path[i]);e.style.transitionDuration=(calm()?0:you(t)?130:75)+"ms";e.style.transform="translate("+z[0]+"px,"+z[1]+"px)";if(you(t))hopS();await wait(you(t)?145:80)}
 var hit=m.hit.map(function(h){return h[0]});LR.play(g,m);if(m.hit.length){landS();m.hit.forEach(function(h){place(h[0],h[1],-1,420)})}settle();if(m.fly)place(t,m.k,56,500);tray(d);
 if(hit.length){var v=who(hit[0]);say(who(t)=="You"?(rule=="G"?"Kicked!":"Got one!"):v=="You"?"That was one of yours":NAME[c]+" landed on "+NAME[g.P[hit[0]].c],(v=="You"?"Your seed goes":"Their seed goes")+" back to the yard."+(m.fly?(who(t)=="You"?" Yours goes straight home.":" The other goes straight home."):""));await wait(you(t)||you(hit[0])?1500:750)}
 else if(m.to==56){say(who(t)=="You"?"Home!":NAME[c]+" got one home");await wait(you(t)?900:600)}}
async function turns(){var R=function(){return 1+Math.floor(Math.random()*6)};for(;;){var sixes=0,tries=0,t=g.t,me1=you(t),solo=who(t)=="You",nm=solo?"You":NAME[g.P[t].c];plates();el.style.setProperty("--tc",A.C[g.P[t].c][0]);
 for(;;){if(me1){say(solo?(sixes?"You rolled a six. Go again":"Your turn"):nm+"'s turn"+(sixes?" again":""),"Tap the cup to roll the "+(rule=="G"?"die":"dice")+".");await cup()}else{say(nm+(sixes?" goes again":"'s turn"),"");q(".lact").innerHTML="";await wait(150)}
  var d=rule=="G"?[R()]:[R(),R()];g.d=d.slice();tries++;await toss(d,me1);var ag=LR.again(g,d);sixes=ag?sixes+1:0;
  if(rule=="G"&&sixes==3){say("Three sixes in a row",solo?"Your turn is over.":"Their turn is over.");await wait(1600);break}
  var moved=false,O,last=-1;while(!g.over&&(O=choices()).length){moved=true;if(me1){var o=await choose(O,last);last=o.k;for(var i=0;i<o.seq.length;i++)await go(o.seq[i],d)}else{say(nm+" is moving","");await wait(160);await go(LR.think(g,LR.moves(g)),d)}}
  if(g.over)return end();var none=g.P[t].m.every(function(v){return v<0||v==56}),more=rule=="G"&&!ag&&!moved&&none&&tries<3;
  if(!moved){say(none?"No six, so nothing comes out":"No seed can move",more?(solo?"Try again. ":"")+"That was try "+tries+" of 3.":ag?"But a six goes again.":"");await wait(me1?1500:420)}
  if(ag||more)continue;break}
 g.t=(g.t+1)%g.P.length}}
function end(){plates();var w=who(g.t);say(w=="You"?"You win!":NAME[g.P[g.t].c]+" wins!","Every seed is home.");q(".lact").innerHTML='<button type="button" class="lroll" data-fresh>Play again</button>'}
function onclick(e){ready();var b=e.target.closest("button,[data-pick]");if(b&&el.contains(b)){var D=b.dataset;if(D.pick&&!g)return took(D.pick);if(D.v){rule=D.v;if(!chose)short=rule=="G";return pick()}if(D.ppl){ppl=+D.ppl;return pick()}if("fresh"in D)return pick();if("short"in D){chose=true;short=D.short=="1";return pick()}if("lsnd"in D){snd=!snd;try{localStorage.setItem("unu-snd",snd?"1":"0")}catch(x){}b.setAttribute("aria-pressed",snd);return}}
 var o=q(".lov");if(tap&&q(".lbd").contains(e.target)){var r=o.getBoundingClientRect();tap((e.clientX-r.left)/r.width*A.VB[2]+A.VB[0],(e.clientY-r.top)/r.height*A.VB[3]+A.VB[1],e.target)}}
function onkey(e){if((e.key=="Enter"||e.key==" ")&&e.target.closest){var d=e.target.closest("[data-o],.sd6.can,.sd6.sel");if(d&&tap){e.preventDefault();if(d.dataset.o)return tap(0,0,d);var z=d.dataset.s.split("-"),p=g.P[z[0]],s=spot(p.c,+z[1],p.m[z[1]]);tap(s[0],s[1],null)}}}
return{mount:function(n,c){el=n;cl=c||[];load();el.addEventListener("click",onclick);el.addEventListener("keydown",onkey);var f=function(){var b=el.isConnected&&q(".lbd"),r=b&&b.getBoundingClientRect();document.documentElement.classList.toggle("lbehind",!!r&&r.height>0&&innerWidth<821&&r.top<innerHeight-20&&r.bottom>innerHeight-90)};if(seen)seen.f=f;else{seen={f:f};addEventListener("scroll",function(){seen.f()},{passive:true});addEventListener("resize",function(){seen.f()});addEventListener("hashchange",function(){setTimeout(function(){seen.f()},60)})}pick();setTimeout(f,300)},stop:function(){run++}}})();

/* the switch between oware and Ludi at the top of the Play page */
function ludiTab(on){var s=document.querySelector(".game");if(!s)return;if(!s.dataset.m){s.dataset.m=1;
 var pad='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="6" width="20" height="12" rx="4"/><g fill="currentColor" stroke="none"><circle cx="7" cy="10" r="1.5"/><circle cx="12" cy="10" r="1.5"/><circle cx="17" cy="10" r="1.5"/><circle cx="7" cy="14" r="1.5"/><circle cx="12" cy="14" r="1.5"/><circle cx="17" cy="14" r="1.5"/></g></svg>',lud='<svg viewBox="0 0 24 24" fill="currentColor"><path d="M2 2h7v7H2zM15 2h7v7h-7zM2 15h7v7H2zM15 15h7v7h-7zM10.500 2h3v8.500H22v3h-8.500V22h-3v-8.500H2v-3h8.500z"/></svg>',w=s.querySelector(".wrap"),cl=[].map.call(s.querySelectorAll(".rc"),function(e){return e.innerHTML}),n=document.createElement("div"),b=document.createElement("div");n.className="wrap ludi";n.hidden=true;b.className="wrap";b.innerHTML='<div class="gsw" role="group" aria-label="Choose a game"><button type="button">'+pad+'Oware</button><button type="button">'+lud+"Ludi</button></div>";s.insertBefore(n,w);s.insertBefore(b,n);
 var B=b.querySelectorAll("button"),set=function(i){B[0].setAttribute("aria-pressed",!i);B[1].setAttribute("aria-pressed",!!i);w.hidden=!!i;n.hidden=!i;if(i&&!n.firstChild)Ludi.mount(n,cl);dispatchEvent(new Event("resize"))};s.ludi=set;B.forEach(function(x,i){x.onclick=function(){set(i);history.replaceState(history.state,"",i?"#ludi":"#play")}})}
 s.ludi(on?1:0)}
