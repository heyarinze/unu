/* Family trees, drawn as trees on a canvas.
   The oldest generation stands at the roots. A branch is parent and child, two trunks that join are a couple,
   one trunk that forks is brothers and sisters, and a vine marks any other kind of kin. */
window.TREES=(function(){
"use strict";
var KIND={
 baobab:{bark:["#5e4234","#94705a","#bd9a80"],leaf:["#3c5a2a","#567a35","#7a9c48","#9dba62"],w:1.75,fruit:"pod",long:1.15},
 ackee:{bark:["#4a2c18","#80502c","#b07a48"],leaf:["#1f4a2c","#2f6b3a","#4a8a48","#79ad5c"],w:1,fruit:"ackee",long:1.1},
 peach:{bark:["#472a1c","#7a4a30","#a87350"],leaf:["#2f5426","#4b7a32","#73a045","#a3c264"],w:.95,fruit:"peach",long:1.35},
 cacao:{bark:["#4b2e1a","#86582f","#b98549"],leaf:["#26502a","#3e7434","#66943c","#b0753a"],w:1,fruit:"cacao",long:1.5},
 plum:{bark:["#3d2a20","#6d4c38","#9a7558"],leaf:["#2c4a34","#44704a","#6a9560","#98b87a"],w:1,fruit:"plum",long:1}};
var CA=/Jamaica|Haiti|Grenada|Guyana|Croix|Virgin|Guadeloupe|Martinique|Lucia|Barbados|Bahamas|Trinidad|Dominica\b|Antigua/,LA=/Cuba|Brazil|Dominican Republic|Colombia|Mexico|Panama/,EU=/England|Greece|France|Germany|Kingdom|Sweden|Spain/;
function kind(f){var r=f.tree.split("|")[0].split(" ").filter(function(x){return/^\d$/.test(x)}),at=f.who[r[0]].at.split(/ and |, /)[0];return LA.test(at)?"cacao":CA.test(at)?"ackee":/United States/.test(at)?"peach":EU.test(at)?"plum":"baobab"}
function seed(s){var h=2166136261;for(var i=0;i<s.length;i++)h=Math.imul(h^s.charCodeAt(i),16777619);return function(){h=Math.imul(h^h>>>15,2246822507);h=Math.imul(h^h>>>13,3266489909);h^=h>>>16;return(h>>>0)/4294967296}}
var clamp=function(v,a,b){return Math.max(a,Math.min(b,v))},out=function(t){return 1-Math.pow(1-t,3)},pop=function(t){t-=1;return 1+2.2*t*t*t+1.2*t*t};

/* a way up from (x0,y0) to (x1,y1), round any people in between */
function curve(P,w0,w1,R){var a=[],n=26,bend=(R()-.5)*(P.length>3?5:13);for(var s=0;s<P.length-1;s++){var p=P[s],q=P[s+1],m=(p[1]+q[1])/2;for(var i=s?1:0;i<=n;i++){var t=i/n,u=1-t;a.push([u*u*u*p[0]+3*u*u*t*p[0]+3*u*t*t*q[0]+t*t*t*q[0]+Math.sin(t*Math.PI)*bend,u*u*u*p[1]+3*u*u*t*m+3*u*t*t*m+t*t*t*q[1]])}}
 a.forEach(function(v,i){v[2]=w0+(w1-w0)*i/(a.length-1)});return a}
function plan(f,S){var R=seed(f.id),K=KIND[kind(f)],B=S.box,W=S.w,z=S.z,G=S.ground,limbs=[],vines=[],leafy=[],arrive={},rows=[],held={},links=f.tree.split(" :: ")[1].split(" "),step=.62;
 Object.keys(B).forEach(function(k){var b=B[k];b.id=k;(rows[b.row]=rows[b.row]||[]).push(b)});
 function clear(x,row){var bad=function(v){return rows[row].some(function(b){return v>b.l-15*z&&v<b.r+15*z})};if(!bad(x))return x;var c=[];rows[row].forEach(function(b){c.push(b.l-20*z,b.r+20*z)});c=c.filter(function(v){return!bad(v)});if(!c.length)c=[x<W/2?8*z:W-8*z];return clamp(c.sort(function(a,b){return Math.abs(a-x)-Math.abs(b-x)})[0],7*z,W-7*z)}
 function via(from,to,x0,x1){var P=[],x=x1;for(var i=to-1;i>from;i--){x=clear(x,i);var r=rows[i],t=Math.min.apply(0,r.map(function(b){return b.t})),b=Math.max.apply(0,r.map(function(b){return b.b}));P.unshift([x,b],[x,t])}return P}
 function add(P,w0,w1,at,d,o){var L={p:curve(P,w0*z,w1*z,R),at:at,d:d,s:R()*9};for(var k in o||{})L[k]=o[k];limbs.push(L);return L}
 function trunk(x,y,row){var P=[[x,y]],w=(row?20:34)*K.w,v=via(-1,row,x,x);P=v.concat(P);var gx=v.length?v[0][0]:x+(R()-.5)*14*z;P.unshift([gx,G+6*z]);
  var L=add(P,w*1.25,w*.8,0,.55+row*step,{trunk:true}),n=L.p.length;L.p.forEach(function(q){var h=clamp((G-q[1])/(46*z),0,1);q[2]*=1+.85*Math.pow(1-h,2.4)});
  [-1,1].forEach(function(s){add([[gx+s*w*.3*z,G-20*z],[gx+s*(w*.75+18+R()*16)*z,G+9*z]],w*.42,3,.05,.4,{root:true})});return L}
 var into={},pairs={};links.forEach(function(l){var m=/[-~](\d)$/.exec(l);if(m&&B[m[1]].row>B[l[0]].row)into[m[1]]=(into[m[1]]||0)+1});
 /* brothers and sisters: one trunk that forks under them */
 links.forEach(function(l){if(!/^\d(=\d)+$/.test(l))return;var k=l.split("=").map(function(x){return B[x]}),r=k[0].row,x=k.reduce(function(s,b){return s+b.x},0)/k.length,y=Math.max.apply(0,k.map(function(b){return b.b}))+(r?34:50)*z,t=trunk(x,y,r);
  k.forEach(function(b){held[b.id]=1;add([[x,y+10*z],[b.x,b.b-14*z]],24*Math.min(K.w,1.4),15,t.at+t.d-.1,.4);arrive[b.id]=t.at+t.d+.3})});
 Object.keys(B).forEach(function(k){var b=B[k];if(held[k]||into[k])return;var t=trunk(b.x,b.b-14*z,b.row);arrive[k]=t.d});
 function up(px,py,a,c,dx,vine,t0){var row=c.row-a.row,w=clamp(21-a.row*3,11,21),P=[[px,py]].concat(via(a.row,c.row,px,c.x),[[c.x+dx,c.b-14*z]]);var L=add(P,w,w*.62,t0,step*Math.max(1,row*.8),{vine:vine});arrive[c.id]=Math.max(arrive[c.id]||0,L.at+L.d-.05);return L}
 function join(a,b){var k=[a.id,b.id].sort().join();if(pairs[k])return pairs[k];var x=(a.x+b.x)/2,y=Math.min(a.t,b.t)-24*z,t0=Math.max(arrive[a.id]||0,arrive[b.id]||0)-.05;[a,b].forEach(function(q){var s=q.x+(x-q.x)*.35;add([[s,q.t+14*z],[x+(q.x<x?-3:3)*z,y-7*z]],17,12,t0,.36)});return pairs[k]={x:x,y:y,t:t0+.3}}
 var order=links.slice().sort(function(a,b){var r=function(l){return B[l[0]].row};return r(a)-r(b)||(/\+/.test(a)?1:0)-(/\+/.test(b)?1:0)});
 order.forEach(function(l){var m,j;if(m=/^(\d)\+(\d)([-~])(\d)$/.exec(l)){j=join(B[m[1]],B[m[2]]);up(j.x,j.y,B[m[1]],B[m[4]],0,m[3]=="~",j.t)}
  else if(/\+/.test(l)){j=join(B[l[0]],B[l[2]]);if(!links.some(function(o){return o!=l&&o.indexOf(l)==0})){add([[j.x,j.y+4*z],[j.x+(R()-.5)*30*z,j.y-30*z]],13,4,j.t,.3);leafy.push([j.x,j.y-34*z,1,j.t+.2])}}
  else if(!/=/.test(l)){var a=B[l[0]],c=B[l[2]],v=l[1]=="~";if(a.row==c.row){var p=a.x<c.x?a:c,q=p==a?c:a;vines.push({a:[p.r-22*z,p.t+8*z],b:[q.l+22*z,q.t+8*z],at:Math.max(arrive[p.id]||.5,arrive[q.id]||.5)});return}
   var dx=into[c.id]>1&&Math.abs(a.x-c.x)>1?(a.x<c.x?-16:16)*z:0;up(a.x,a.t+14*z,a,c,dx,v,(arrive[a.id]||.5)-.02)}});
 /* leaves: round everyone up in the branches, and on twigs along the way */
 var last=rows.length-1,busy={};limbs.forEach(function(L){if(L.root||L.trunk)return;[.45,.72].forEach(function(u,i){if(R()<.25)return;var q=L.p[Math.floor(u*(L.p.length-1))],s=(i+(R()>.5))%2?1:-1,x=q[0]+s*(26+R()*26)*z,y=q[1]-(10+R()*18)*z;if(x<16*z||x>W-16*z)return;add([[q[0],q[1]],[x,y]],7,2.5,L.at+L.d*u,.28,{twig:1});leafy.push([x,y,.78+R()*.22,L.at+L.d*u+.2])})});
 Object.keys(B).forEach(function(k){var b=B[k],t=arrive[k]||.5,bw=b.r-b.l;if(b.row<last&&b.row==0)return;var topmost=b.row==last,n=Math.max(2,Math.round(bw/(46*z)));
  for(var i=0;i<=n;i++){var u=i/n,h=Math.sin(u*Math.PI);if(topmost){leafy.push([b.l+bw*u,b.t-(2+h*20)*z,1.15+R()*.25,t+.1+R()*.35]);if(h>.4)leafy.push([b.l+bw*u+(R()-.5)*30*z,b.t-(34+h*14)*z,1+R()*.25,t+.3+R()*.3])}else if(i==0||i==n)leafy.push([b.l+bw*u,b.t+4*z,1,t+.1+R()*.3],[b.l+bw*u+(i?6:-6)*z,(b.t+b.b)/2,.8,t+.1+R()*.3])}
  if(topmost){leafy.push([b.x+(R()-.5)*bw*.4,b.t-44*z,1.05,t+.4]);[0,1].forEach(function(s){leafy.push([s?b.r+6*z:b.l-6*z,b.t+(b.b-b.t)*.3,1.15,t+.15+R()*.2],[s?b.r+2*z:b.l-2*z,b.t+(b.b-b.t)*.7,1.05,t+.15+R()*.2],[s?b.r-8*z:b.l+8*z,b.b,.9,t+.05+R()*.2])})}});
 leafy.forEach(function(q){q[0]=clamp(q[0],20*z,W-20*z);q[4]=Math.floor(R()*4);q[5]=(R()-.5)*1.2});
 var end=0;limbs.forEach(function(L){end=Math.max(end,L.at+L.d)});leafy.forEach(function(q){end=Math.max(end,q[3]+.45)});
 /* fruit hangs where no one is standing */
 var fr=[],want=4+Object.keys(B).length*2,tries=0;while(leafy.length&&fr.length<want&&tries++<260){var q=leafy[Math.floor(R()*leafy.length)],x=q[0]+(R()-.5)*50*z*q[2],y=q[1]+(R()*30-8)*z*q[2];if(x<14*z||x>W-14*z||y<16*z)continue;var hit=Object.keys(B).some(function(k){var b=B[k];return x>b.l-13*z&&x<b.r+13*z&&y>b.t-30*z&&y<b.b+4*z})||fr.some(function(o){return Math.hypot(o[0]-x,o[1]-y)<40*z});if(!hit)fr.push([x,y,Math.max(q[3]+.4,end-.7)+fr.length*.07,R()])}
 fr.forEach(function(q){end=Math.max(end,q[2]+.45)});
 return{K:K,limbs:limbs,vines:vines,leafy:leafy,fruit:fr,end:end,arrive:arrive,s:R()*1e3,z:z,w:W,g:G,h:S.h}}

function strip(c,p,n,lo,hi){c.beginPath();var i,q;for(i=0;i<n;i++){q=p[i];c.lineTo(q[0]+q[3]*q[5]*lo,q[1]+q[4]*q[5]*lo)}for(i=n-1;i>=0;i--){q=p[i];c.lineTo(q[0]+q[3]*q[5]*hi,q[1]+q[4]*q[5]*hi)}c.closePath();c.fill()}
function limb(c,L,k,K,z){var p=L.p,N=p.length,n=Math.max(2,Math.ceil(k*N)),i,q;if(k<=0)return;
 for(i=0;i<n;i++){q=p[i];var a=p[Math.max(0,i-1)],b=p[Math.min(N-1,i+1)],dx=b[0]-a[0],dy=b[1]-a[1],d=Math.hypot(dx,dy)||1;q[3]=-dy/d;q[4]=dx/d;q[5]=q[2]/2*(k<1?Math.min(1,(n-i)/7):1)}
 c.fillStyle=K.bark[0];strip(c,p,n,-1,1);c.fillStyle=K.bark[1];strip(c,p,n,-.82,.66);if(L.twig)return;c.globalAlpha=.55;c.fillStyle=K.bark[2];strip(c,p,n,-.5,.06);
 var m=clamp(Math.round(p[0][2]/z/3.4),3,13);for(var j=0;j<m;j++){var f=-.82+1.6*(j+.5)/m;c.globalAlpha=j%3==1?.5:.34;c.strokeStyle=j%3==1?K.bark[2]:K.bark[0];c.lineWidth=(j%2?.8:1.3)*z;c.beginPath();for(i=0;i<n;i++){q=p[i];var o=f+.1*Math.sin(i*.42+L.s+j*1.9);c.lineTo(q[0]+q[3]*q[5]*o,q[1]+q[4]*q[5]*o)}c.stroke()}c.globalAlpha=1}
function leaf(c,x,y,r,l,col){c.save();c.translate(x,y);c.rotate(r);c.fillStyle=col;c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(l*.45,-l*.36,l,0);c.quadraticCurveTo(l*.45,l*.36,0,0);c.fill();c.strokeStyle="rgba(255,255,240,.2)";c.lineWidth=l*.05;c.beginPath();c.moveTo(l*.1,0);c.lineTo(l*.85,0);c.stroke();c.restore()}
var SPR={};
function sprites(name,px){var id=name+px;if(SPR[id])return SPR[id];var K=KIND[name],R=seed(name);return SPR[id]=[0,1,2,3].map(function(){var s=document.createElement("canvas");s.width=s.height=Math.ceil(120*px);var c=s.getContext("2d");c.scale(px,px);c.translate(60,60);
 for(var i=0;i<96;i++){var d=i/96,a=R()*6.283,r=(1-d*.55)*41*Math.sqrt(R()),x=Math.cos(a)*r,y=Math.sin(a)*r*.82,lit=clamp(d*2.6+(-y-x*.5)/40+R()*.7-.3,0,3);leaf(c,x,y-d*4,a+(R()-.5)*1.5,(13+R()*6)*K.long*.92,K.leaf[Math.floor(lit)])}return s})}
function ball(c,r,a,b,d){var g=c.createRadialGradient(-r*.35,-r*.4,r*.1,0,0,r*1.15);g.addColorStop(0,a);g.addColorStop(.55,b);g.addColorStop(1,d);return g}
function fruit(c,x,y,s,k,v){c.save();c.translate(x,y);c.rotate((v-.5)*.3);c.scale(s,s);c.strokeStyle="#4a3320";c.lineWidth=1.6;c.beginPath();c.moveTo(0,-13);c.quadraticCurveTo(2,-6,0,0);c.stroke();var g;
 if(k=="pod"){c.fillStyle=ball(c,15,"#d8c48c","#a58f56","#6a5730");c.beginPath();c.ellipse(0,13,7.5,14,0,0,7);c.fill();c.strokeStyle="rgba(70,55,25,.35)";c.lineWidth=1;[-3,1,4].forEach(function(o){c.beginPath();c.moveTo(o*.4,1);c.quadraticCurveTo(o*1.6,13,o*.4,26);c.stroke()})}
 else if(k=="ackee"){c.fillStyle=ball(c,12,"#ff8a5c","#dc3622","#8f1610");c.beginPath();c.moveTo(0,-1);c.bezierCurveTo(13,0,13,13,5,20);c.quadraticCurveTo(0,22,-5,20);c.bezierCurveTo(-13,13,-13,0,0,-1);c.fill();if(v>.4){c.fillStyle="#fbeec0";c.beginPath();c.moveTo(0,8);c.lineTo(5,20);c.lineTo(-5,20);c.fill();c.fillStyle="#1b1512";c.beginPath();c.arc(-2.2,18,2.1,0,7);c.arc(2.4,18.4,2.1,0,7);c.fill()}}
 else if(k=="cacao"){c.fillStyle=ball(c,15,"#ffd76a","#e79a24","#9c4f12");c.beginPath();c.moveTo(0,-1);c.bezierCurveTo(11,2,9,20,0,29);c.bezierCurveTo(-9,20,-11,2,0,-1);c.fill();c.strokeStyle="rgba(120,60,10,.45)";c.lineWidth=1.1;[-5,0,5].forEach(function(o){c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(o*1.5,13,0,28);c.stroke()})}
 else{var pe=k=="peach";c.fillStyle=pe?ball(c,11,"#ffe0a0","#f59a5c","#cf4f3f"):ball(c,11,"#b48ad0","#6b3a8c","#351a4c");c.beginPath();c.ellipse(0,10,pe?11:9,pe?10.5:11,0,0,7);c.fill();c.strokeStyle=pe?"rgba(170,50,40,.4)":"rgba(30,10,50,.45)";c.lineWidth=1.1;c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(5,9,1,20);c.stroke()}
 c.fillStyle="rgba(255,255,255,.38)";c.beginPath();c.ellipse(-3.4,6,1.7,3.2,.4,0,7);c.fill();c.restore()}
function vineOn(c,p,k,z,s,wrap){var n=Math.max(2,Math.floor(p.length*k)),i,q,side=[],a=[];for(i=0;i<n;i++){q=p[i];var b=p[Math.min(p.length-1,i+1)],e=p[Math.max(0,i-1)],dx=b[0]-e[0],dy=b[1]-e[1],d=Math.hypot(dx,dy)||1,o=Math.sin(i*.62+s)*(wrap?q[2]*.5+3.5*z:3*z);a.push([q[0]-dy/d*o,q[1]+dx/d*o,Math.cos(i*.62+s)])}
 c.lineCap="round";c.lineJoin="round";["#1f4a24","#6fae3e"].forEach(function(col,h){c.strokeStyle=col;c.lineWidth=(h?2.1:4)*z;c.beginPath();for(i=0;i<n;i++)if(wrap&&a[i][2]<-.35)c.moveTo(a[i][0],a[i][1]);else c.lineTo(a[i][0],a[i][1]);c.stroke()});
 for(i=2;i<n-1;i+=wrap?4:3)leaf(c,a[i][0],a[i][1],(i%2?-.5:2.6)+Math.sin(i+s)*.6,11*z,i%3?"#5c9a38":"#86bd52")}
function paint(c,T,t,px){var z=T.z,K=T.K,name=Object.keys(KIND).filter(function(k){return KIND[k]==K})[0],S=sprites(name,Math.max(.5,Math.min(3,Math.ceil(px*z*2)/2))),at=function(a,d){return clamp((t-a)/d,0,1)};c.clearRect(0,0,T.w,T.h);
 var g=T.g,gr=c.createLinearGradient(0,g-8*z,0,g+34*z);gr.addColorStop(0,"#7d9a45");gr.addColorStop(.35,"#5d7a35");gr.addColorStop(1,"#4a3521");c.fillStyle=gr;c.beginPath();c.moveTo(0,g+30*z);c.bezierCurveTo(T.w*.12,g+2*z,T.w*.3,g-5*z,T.w/2,g-5*z);c.bezierCurveTo(T.w*.7,g-5*z,T.w*.88,g+2*z,T.w,g+30*z);c.closePath();c.fill();
 T.limbs.filter(function(L){return L.twig}).concat(T.limbs.filter(function(L){return!L.twig})).forEach(function(L){var k=at(L.at,L.d);limb(c,L,k<1?1-Math.pow(1-k,1.7):1,K,z);if(L.vine&&t>L.at+L.d*.4)vineOn(c,L.p,at(L.at+L.d*.4,L.d),z,L.s,true)});
 var R=seed("g"+T.s);c.lineCap="round";for(var i=0;i<T.w/z/7;i++){var x=T.w*(.06+R()*.88),e=Math.abs(x/T.w-.5)*2,y=g+(2+e*e*17+R()*6)*z,h=(5+R()*8)*z;c.strokeStyle=R()>.5?"#8fae52":"#4f6d2e";c.lineWidth=1.6*z;c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(x+(R()-.5)*3*z,y-h*.6,x+(R()-.5)*9*z,y-h);c.stroke()}
 T.leafy.slice().sort(function(a,b){return b[2]-a[2]}).forEach(function(q){var k=at(q[3],.45);if(!k)return;var s=pop(k)*q[2]*120*z*.86;c.save();c.translate(q[0],q[1]);c.rotate(q[5]*(1.6-.6*k));c.drawImage(S[q[4]],-s/2,-s/2,s,s);c.restore()});
 T.vines.forEach(function(v){var k=at(v.at,.6);if(!k)return;var p=[],mx=(v.a[0]+v.b[0])/2,top=Math.min(v.a[1],v.b[1])-46*z;for(var i=0;i<=34;i++){var u=i/34,w=1-u;p.push([w*w*v.a[0]+2*w*u*mx+u*u*v.b[0],w*w*v.a[1]+2*w*u*top+u*u*v.b[1],4*z])}vineOn(c,p,out(k),z,2,false)});
 T.fruit.forEach(function(q){var k=at(q[2],.45);if(k)fruit(c,q[0],q[1],pop(k)*z*.95,K.fruit,q[3])})}
function fit(cv,w,h){var d=Math.min(2.5,window.devicePixelRatio||1);cv.width=Math.round(w*d);cv.height=Math.round(h*d);cv.style.width=w+"px";cv.style.height=h+"px";var c=cv.getContext("2d");c.setTransform(d,0,0,d,0,0);return{c:c,d:d}}

/* the big one, behind the people in an open family. Returns when each person's branch arrives */
var raf=0;
function grow(cv,f,S,play){cancelAnimationFrame(raf);var o=fit(cv,S.w,S.h),T=plan(f,S),t0=0;cv.dataset.done="";
 if(!play){cv.dataset.run="";paint(o.c,T,1e3,o.d);cv.dataset.done=1;return T.arrive}
 var over=false,stop=function(){over=true;cancelAnimationFrame(raf);if(cv.isConnected&&cv.dataset.run==id){paint(o.c,T,1e3,o.d);cv.dataset.done=1;cv.parentNode.classList.add("grown");if(S.climb)S.climb(1)}},id=cv.dataset.run=String(Math.random());
 paint(o.c,T,0,o.d);if(S.climb)S.climb(0);setTimeout(function(){if(!over&&!cv.dataset.done)stop()},T.end*1e3+900);
 raf=requestAnimationFrame(function go(n){t0=t0||n;var t=(n-t0)/1e3;if(over||!cv.isConnected||cv.dataset.run!=id)return;paint(o.c,T,t,o.d);if(S.climb)S.climb(clamp((t-.35)/(T.end*.62),0,1));if(t<T.end)raf=requestAnimationFrame(go);else{cv.dataset.done=1;cv.parentNode.classList.add("grown")}});return T.arrive}
/* a small one for the family's card */
function small(cv,f){var w=cv.clientWidth,h=cv.clientHeight;if(!w||!h)return;var rows=f.tree.split(" :: ")[0].split("|").map(function(r){return r.split(" ")}),most=Math.max.apply(0,rows.map(function(r){return r.length})),bw=most>2?104:118,bh=46,gx=26,gy=rows.length>3?56:66,H=74+rows.length*bh+(rows.length-1)*gy+(rows.length>1?84:104)+26,s=Math.min(h/H,.78,w/(most*(bw+gx)+96)),W=w/s,ox=0,box={};H=h/s;var G=H-28;
 rows.forEach(function(r,i){var tw=r.length*bw+(r.length-1)*gx,b=G-(rows.length>1?58:78)-i*(bh+gy);r.forEach(function(x,j){if(x==".")return;var l=W/2-tw/2+j*(bw+gx);box[x]={l:l,r:l+bw,x:l+bw/2,t:b-bh,b:b,row:i}})});
 var o=fit(cv,w,h),c=o.c;cv.style.width=cv.style.height="";c.scale(s,s);paint(c,plan(f,{w:W,h:H,ground:G,box:box,z:1}),1e3,o.d*s);
 Object.keys(box).forEach(function(k){var b=box[k];c.fillStyle="rgba(30,18,8,.28)";c.beginPath();c.roundRect(b.l+1,b.t+4,bw,bh,11);c.fill();c.fillStyle="#f8f1e4";c.strokeStyle="#54290f";c.lineWidth=3;c.beginPath();c.roundRect(b.l,b.t,bw,bh,11);c.fill();c.stroke();c.fillStyle="#54290f";c.beginPath();c.roundRect(b.l+15,b.t+14,bw*.62,7,3);c.roundRect(b.l+15,b.t+27,bw*.4,5,2);c.fill()})}
return{grow:grow,small:small,kind:kind,plan:plan,frame:function(cv,f,S,t){var o=fit(cv,S.w,S.h);paint(o.c,plan(f,S),t,o.d)}}})();
