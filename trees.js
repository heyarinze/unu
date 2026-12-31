/* Family trees, drawn as trees on a canvas.
   The oldest generation is at the top and the branches grow down. A branch is parent and child, a branch between two
   people is a couple, one that forks over them is brothers and sisters, and a vine marks any other kind of kin. */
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

/* a way down from (x0,y0) to (x1,y1), round any people in between */
function curve(P,w0,w1,R){var a=[],n=26,bend=(R()-.5)*6;for(var s=0;s<P.length-1;s++){var p=P[s],q=P[s+1],m=(p[1]+q[1])/2;for(var i=s?1:0;i<=n;i++){var t=i/n,u=1-t;a.push([u*u*u*p[0]+3*u*u*t*p[0]+3*u*t*t*q[0]+t*t*t*q[0]+Math.sin(t*Math.PI)*bend,u*u*u*p[1]+3*u*u*t*m+3*u*t*t*m+t*t*t*q[1]])}}
 a.forEach(function(v,i){v[2]=w0+(w1-w0)*i/(a.length-1)});return a}
function plan(f,S){var R=seed(f.id),K=KIND[kind(f)],B=S.box,W=S.w,z=S.z,limbs=[],vines=[],leafy=[],fr=[],arrive={},rows=[],into={},has={},pairs={},links=f.tree.split(" :: ")[1].split(" "),step=.6,thick=Math.min(K.w,1.25);
 Object.keys(B).forEach(function(k){var b=B[k];b.id=k;(rows[b.row]=rows[b.row]||[]).push(b);arrive[k]=.1+b.row*step});
 var low=rows.map(function(r){return Math.max.apply(0,r.map(function(b){return b.b}))}),high=rows.map(function(r){return Math.min.apply(0,r.map(function(b){return b.t}))});
 function clear(x,row){var bad=function(v){return rows[row].some(function(b){return v>b.l-9*z&&v<b.r+9*z})};if(!bad(x))return x;var c=[];rows[row].forEach(function(b){c.push(b.l-13*z,b.r+13*z)});c=c.filter(function(v){return!bad(v)&&v>5*z&&v<W-5*z});if(!c.length)c=[x<W/2?6*z:W-6*z];return c.sort(function(a,b){return Math.abs(a-x)-Math.abs(b-x)})[0]}
 function add(P,w0,w1,at,d,o){var L={p:curve(P,w0*z,w1*z,R),at:at,d:d,s:R()*9};for(var k in o||{})L[k]=o[k];limbs.push(L);return L}
 links.forEach(function(l){var m=/[-~](\d)$/.exec(l);if(m&&B[m[1]].row>B[l[0]].row){into[m[1]]=(into[m[1]]||0)+1;has[l[0]]=1;if(l[1]=="+")has[l[2]]=1}});
 function down(x,y,a,c,dx,vine,t0){var P=[[x,y]],px=x;if(low[a.row]>y+6)P.push([x,low[a.row]]);for(var i=a.row+1;i<c.row;i++){px=clear(px,i);P.push([px,high[i]],[px,low[i]])}P.push([c.x+dx,c.t+12*z]);add(P,22*thick,14*thick,t0,Math.max(.35,arrive[c.id]-t0),{vine:vine})}
 function join(a,b){var k=[a.id,b.id].sort().join();if(pairs[k])return pairs[k];var p=a.x<b.x?a:b,q=p==a?b:a,y=Math.max(p.t,q.t)+30,x=(p.r+q.l)/2,t0=arrive[a.id]+.1,w=17*thick*z,L=add([[p.r-8,y],[q.l+8,y]],17*thick,17*thick,t0,.3);L.p.forEach(function(v,i){v[0]=p.r-8+(q.l-p.r+16)*i/(L.p.length-1);v[1]=y;v[2]=w});return pairs[k]={x:x,y:y,t:t0+.15}}
 links.forEach(function(l){var m,j;if(m=/^(\d)\+(\d)([-~])(\d)$/.exec(l)){j=join(B[m[1]],B[m[2]]);down(j.x,j.y,B[m[1]],B[m[4]],0,m[3]=="~",j.t)}
  else if(/\+/.test(l))join(B[l[0]],B[l[2]]);
  /* brothers and sisters: one bough that forks over them */
  else if(/=/.test(l)){var k=l.split("=").map(function(x){return B[x]}).sort(function(a,b){return a.x-b.x}),x=(k[0].x+k[k.length-1].x)/2,y=k[0].t-27,t0=Math.max(0,arrive[k[0].id]-.35);k.forEach(function(b){add([[x,y],[b.x,b.t+12*z]],19*thick,13*thick,t0,.4)});leafy.push([x-9*z,y-4*z,1,t0+.2],[x+13*z,y,.9,t0+.3])}
  else{var a=B[l[0]],c=B[l[2]],v=l[1]=="~";if(a.row==c.row){var p=a.x<c.x?a:c,q=p==a?c:a;vines.push({a:[p.x+(p.r-p.x)*.4,p.t+6],b:[q.x-(q.x-q.l)*.4,q.t+6],at:arrive[p.id]+.2});return}
   down(a.x,a.b-12*z,a,c,into[c.id]>1&&Math.abs(a.x-c.x)>1?(a.x<c.x?-20:20)*z:0,v,arrive[a.id]+.12)}});
 /* leaves on short twigs beside the branches, and under everyone */
 var inside=function(x,y,e){return Object.keys(B).some(function(k){var b=B[k];return x>b.l-e&&x<b.r+e&&y>b.t-e&&y<b.b+e})};
 limbs.slice().forEach(function(L){[.3,.52,.74].forEach(function(u,i){var q=L.p[Math.floor(u*(L.p.length-1))];if(inside(q[0],q[1],1))return;var s=i%2?1:-1,x=q[0]+s*(17+R()*12)*z,y=q[1]-(2+R()*12)*z;add([[q[0],q[1]],[x,y]],6,2.5,L.at+L.d*u,.2,{twig:1});leafy.push([x,y,.62+R()*.2,L.at+L.d*u+.12])})});
 Object.keys(B).forEach(function(k){var b=B[k],t=arrive[k]+.15,bw=b.r-b.l;leafy.push([b.l+5*z,b.b-5*z,.85,t],[b.r-5*z,b.b-5*z,.85,t+.1]);if(has[k])return;
  [.27,.5,.74].forEach(function(u,i){var x=b.l+bw*u+(R()-.5)*14*z;leafy.push([x,b.b-(i==1?1:5)*z,.8+R()*.15,t+.1+R()*.2]);if(i!=1)fr.push([x+(R()-.5)*10*z,b.b+13*z,t+.45+i*.08,R()])})});
 leafy.forEach(function(q){q[0]=clamp(q[0],24*z,W-24*z);q[4]=Math.floor(R()*4);q[5]=(R()-.5)*1.2});
 var end=0;limbs.forEach(function(L){end=Math.max(end,L.at+L.d)});vines.forEach(function(v){end=Math.max(end,v.at+.6)});leafy.forEach(function(q){end=Math.max(end,q[3]+.45)});fr.forEach(function(q){end=Math.max(end,q[2]+.45)});
 return{K:K,limbs:limbs,vines:vines,leafy:leafy,fruit:fr,end:end,arrive:arrive,s:R()*1e3,z:z,w:W,h:S.h}}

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
 T.limbs.filter(function(L){return L.twig}).concat(T.limbs.filter(function(L){return!L.twig})).forEach(function(L){var k=at(L.at,L.d);limb(c,L,k<1?1-Math.pow(1-k,1.7):1,K,z);if(L.vine&&t>L.at+L.d*.4)vineOn(c,L.p,at(L.at+L.d*.4,L.d),z,L.s,true)});
 T.leafy.slice().sort(function(a,b){return b[2]-a[2]}).forEach(function(q){var k=at(q[3],.45);if(!k)return;var s=pop(k)*q[2]*120*z*.86;c.save();c.translate(q[0],q[1]);c.rotate(q[5]*(1.6-.6*k));c.drawImage(S[q[4]],-s/2,-s/2,s,s);c.restore()});
 T.vines.forEach(function(v){var k=at(v.at,.6);if(!k)return;var p=[],mx=(v.a[0]+v.b[0])/2,top=Math.min(v.a[1],v.b[1])-52;for(var i=0;i<=34;i++){var u=i/34,w=1-u;p.push([w*w*v.a[0]+2*w*u*mx+u*u*v.b[0],w*w*v.a[1]+2*w*u*top+u*u*v.b[1],4*z])}vineOn(c,p,out(k),z,2,false)});
 T.fruit.forEach(function(q){var k=at(q[2],.45);if(k)fruit(c,q[0],q[1],pop(k)*z*.95,K.fruit,q[3])})}
function fit(cv,w,h){var d=Math.min(2.5,window.devicePixelRatio||1);cv.width=Math.round(w*d);cv.height=Math.round(h*d);cv.style.width=w+"px";cv.style.height=h+"px";var c=cv.getContext("2d");c.setTransform(d,0,0,d,0,0);return{c:c,d:d}}

/* the big one, behind the people in an open family. Returns when each person's branch arrives */
var raf=0;
function grow(cv,f,S,play){cancelAnimationFrame(raf);var o=fit(cv,S.w,S.h),T=plan(f,S),t0=0;cv.dataset.done="";
 if(!play){cv.dataset.run="";paint(o.c,T,1e3,o.d);cv.dataset.done=1;return T.arrive}
 var over=false,stop=function(){over=true;cancelAnimationFrame(raf);if(cv.isConnected&&cv.dataset.run==id){paint(o.c,T,1e3,o.d);cv.dataset.done=1;cv.parentNode.classList.add("grown");}},id=cv.dataset.run=String(Math.random());
 paint(o.c,T,0,o.d);setTimeout(function(){if(!over&&!cv.dataset.done)stop()},T.end*1e3+900);
 raf=requestAnimationFrame(function go(n){t0=t0||n;var t=(n-t0)/1e3;if(over||!cv.isConnected||cv.dataset.run!=id)return;paint(o.c,T,t,o.d);if(t<T.end)raf=requestAnimationFrame(go);else{cv.dataset.done=1;cv.parentNode.classList.add("grown")}});return T.arrive}
return{grow:grow,kind:kind,plan:plan,frame:function(cv,f,S,t){var o=fit(cv,S.w,S.h);paint(o.c,plan(f,S),t,o.d)}}})();
