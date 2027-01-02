/* Small drawings tucked around the gallery, each tied to the page it sits on. One comes out when somebody has stayed on a page for a few seconds, moves now and then, and moves again when it's pointed at or tapped.
   They take up no room, say nothing to screen readers and keep still when motion is paused. Pages about loss, looting and the sacred are left alone on purpose. */
(function(){
var H={k:"var(--ink)",y:"#f7c62f",r:"#c9301c",g:"#1f7a4d",b:"#8a5a3a",d:"#5a3b28",w:"#fff8ea",o:"#e8862e",p:"#dd4a83",s:"#a79d90"};
function p(c,d){return'<path fill="'+H[c]+'" d="'+d+'"/>'}
function s(c,w,d){return'<path fill="none" stroke="'+H[c]+'" stroke-width="'+w+'" stroke-linecap="round" stroke-linejoin="round" d="'+d+'"/>'}
function c(q,x,y,r){return'<circle fill="'+H[q]+'" cx="'+x+'" cy="'+y+'" r="'+r+'"/>'}
function e(q,x,y,a,b){return'<ellipse fill="'+H[q]+'" cx="'+x+'" cy="'+y+'" rx="'+a+'" ry="'+b+'"/>'}
function g(a,x,y,h){return'<g class="h-'+a+'" style="transform-origin:'+x+"px "+y+'px">'+h+"</g>"}
var steam=function(x,y){return g("rise",x,y,s("s",2,"M"+x+" "+y+"c-3-3 3-5 0-9"))+g("rise hd2",x+8,y,s("s",2,"M"+(x+8)+" "+y+"c-3-3 3-5 0-9"))},
stick=function(x,a){return g("tap"+a,x<24?6:42,6,s("d",2.6,"M"+(x<24?"6 6L":"42 6L")+x+" 15")+c("y",x,15,2.4))},
note=function(x,y,d){return g("rise"+d,x,y,e("k",x,y,2.6,2)+s("k",1.6,"M"+(x+2.3)+" "+y+"V"+(y-8)+"l4 2"))},
pot=function(q){return p(q,"M8 24H40V34a12 12 0 0 1-12 12H20A12 12 0 0 1 8 34Z")+s(q,3,"M8 29H4M40 29h4")+p("k","M6 21H42v4H6Z")};
var D={
drum:p("b","M11 16H37L31 32l4 14H13l4-14Z")+s("y",1.8,"M12 18 18 31 22 18 24 31 27 18 31 31 36 18")+e("w",24,16,13,4)+stick(19,"")+stick(29," hd1"),
talkdrum:p("r","M12 20H36L28 31 36 42H12L20 31Z")+s("w",1.3,"M15 20 21.500 31 15 42M20 20 23 31 20 42M28 20 25 31 28 42M33 20 26.500 31 33 42")+e("w",24,20,12,3.500)+e("d",24,42,12,3.500)+g("tap",43,10,s("k",2.800,"M43 10 31 9 28 17")),
conga:p("r","M8 18H22L20 46H10ZM26 18H40L38 46H28Z")+s("y",2,"M8.500 24H21.500M26.500 24H39.500")+e("w",15,18,7,2.600)+e("w",33,18,7,2.600)+g("hop",15,12,s("b",5,"M6 6 13 12"))+g("hop hd1",33,12,s("b",5,"M42 6 35 12")),
pan:p("s","M5 22H43A19 16 0 0 1 5 22Z")+e("w",24,22,19,6)+g("glint",15,21,e("y",15,21.500,4,1.700))+g("glint hd1",25,24,e("y",25,24.500,4,1.600))+g("glint hd2",34,21,e("y",34,21,4,1.600))+s("k",2.400,"M12 46 16 36M36 46 32 36")+stick(30," hd1"),
kora:s("d",3,"M24 4V32")+c("b",24,35,11)+c("w",24,35,2.400)+g("pluck",24,20,s("k",1,"M21 8 19 37M24 8 23 37M27 8 29 37"))+s("y",2,"M17 40H31"),
banjo:s("d",3.400,"M35 5 23 25")+c("w",19,33,12)+'<circle cx="19" cy="33" r="12" fill="none" stroke="var(--ink)" stroke-width="2.600"/>'+g("pluck",25,20,s("k",1,"M34 8 16 36M37 9 19 38"))+c("r",35.500,4.500,2.600),
guitar:s("d",3.400,"M36 4 24 24")+p("o","M27 20c6 4 3 8 1 11s0 13-10 14S4 38 9 31s8-4 10-7 4-7 8-4Z")+c("k",18,33,3.400)+g("pluck",25,20,s("w",1,"M34.500 7 15 39M37 8 18 40")),
mbira:p("b","M10 12H38V42a4 4 0 0 1-4 4H14a4 4 0 0 1-4-4Z")+c("d",24,37,4)+[14,18,22,26,30,34].map(function(x,i){return g("press"+(i%3?" hd"+i%3:""),x,10,s("w",2.400,"M"+x+" 9V"+(28-Math.abs(i-2.500)*2.400)))}).join("")+s("k",2.400,"M12 16H36"),
marimba:[8,16,24,32,40].map(function(x,i){return s("b",5,"M"+x+" "+(18+i)+"V"+(42-i))+e("y",x,45-i,2.400,2)}).join("")+s("k",1.600,"M5 24H43M5 36H43")+g("tap",36,4,s("d",2,"M36 4 27 16")+c("r",27,16,3)),
shaker:g("swing",24,8,s("b",5,"M24 5V18")+c("o",24,31,13)+s("w",1.600,"M12 27 24 36 36 27M13 37 24 27 35 37")+c("r",18,31.500,2)+c("r",30,31.500,2)+c("r",24,27,2)+c("r",24,36.500,2)),
rattle:g("swing",24,8,s("d",3,"M17 16a7 9 0 0 1 14 0")+p("y","M14 16H34L38 42a14 4 0 0 1-28 0Z")+s("r",2,"M13 24H35M12 32H36")),
bell:g("swing",24,6,s("k",3,"M20 14V9a4 4 0 0 1 8 0v5")+p("k","M17 13H24L26 32H10Z")+p("o","M26 17H34L39 40H23Z")),
horn:p("b","M4 20c12-10 28-8 40 6-4 8-10 12-16 12 2-8-8-14-22-14Z")+p("w","M36 20a8 9 30 0 1-8 18c6 0 12-4 16-12Z")+note(38,12,""),
bow:s("d",3,"M14 4C40 12 40 36 14 46")+g("pluck",14,25,s("k",1.200,"M14 4V46"))+c("o",30,33,7)+c("d",33,33,3.600),
clap:g("open",8,24,p("k","M5 20a6 6 0 0 1 12-1h14a6 6 0 1 1 0 8H17A6 6 0 0 1 5 20Z"))+p("s","M7 36a6 6 0 0 1 11-3h14a6 6 0 1 1 0 8H18a6 6 0 0 1-11-5Z"),
claves:s("b",6,"M8 38 38 30")+g("tap",40,8,s("o",6,"M16 14 38 25")),
trumpet:p("y","M4 24H30c5 0 8-4 12-9V37c-4-5-7-9-12-9H4Z")+s("y",3,"M12 27v5a4 4 0 0 0 4 4h8a4 4 0 0 0 4-4v-5")+s("k",2.400,"M15 19v8M20 19v8M25 19v8")+note(38,12,""),
fiddle:g("slide",24,24,s("d",2,"M8 14 44 26"))+c("o",18,36,10)+s("d",3,"M24 28 38 6")+s("k",1,"M17 38 37 8"),
piano:p("k","M5 20H43V44H5Z")+[8,14.500,21,27.500,34].map(function(x,i){return g(i%2?"press":"press hd1",x,24,'<rect x="'+x+'" y="24" width="5.500" height="17" rx="1" fill="'+H.w+'"/>')}).join("")+p("k","M12 24h3.400v9H12zM18.500 24h3.400v9h-3.400zM31.500 24h3.400v9h-3.400z"),
vinyl:g("spin",24,26,c("k",24,26,19)+'<circle cx="24" cy="26" r="13.500" fill="none" stroke="#8d8799" stroke-width=".8"/><circle cx="24" cy="26" r="10" fill="none" stroke="#8d8799" stroke-width=".8"/>'+c("r",24,26,6.500)+c("y",27,23.500,1.600)+c("w",24,26,1.300)),
tape:p("r","M4 14H44V42H4Z")+p("w","M9 19H39V32H9Z")+g("spin",17,25.500,c("k",17,25.500,4.600)+p("w","M16.200 21h1.600v9h-1.600z"))+g("spin",31,25.500,c("k",31,25.500,4.600)+p("w","M30.200 21h1.600v9h-1.600z"))+p("k","M14 42l2-6H32l2 6Z"),
speaker:p("k","M10 6H38V46H10Z")+g("pulse",24,33,c("w",24,33,9)+c("r",24,33,4))+g("pulse hd1",24,15,c("y",24,15,5)),
mic:g("swing",24,44,s("k",5,"M22 28 16 45")+p("s","M15 15a10 10 0 1 1 19 6l-4 7-13-5Z")+s("y",3,"M16 24 31 30")),
shoe:g("toe",8,42,p("k","M5 22H18c3 8 10 10 20 12a6 6 0 0 1 6 8H5Z")+p("w","M5 42H44v3H5Z")+s("y",2,"M19 28l4-3M24 31l3-3")),
boot:g("toe",12,44,p("k","M10 4H27V28c3 4 16 2 17 12v5H10Z")+p("y","M10 9H27v3H10Z")+g("hop",18,20,s("r",2,"M31 14l5-3M31 19h6"))),
whistle:g("swing",8,24,s("y",7,"M6 32 40 16")+[16,22,28].map(function(x){return c("k",x,35-x*.47,1.500)}).join(""))+note(40,11,""),
lion:g("nod",24,40,c("b",24,26,17)+c("o",24,27,11.500)+c("k",20,25,1.700)+c("k",28,25,1.700)+p("d","M21 29h6l-3 3.500Z")+s("d",1.500,"M24 32v2m0 0c-2 2-4 1-4 0m4 0c2 2 4 1 4 0")),
jukebox:p("r","M9 46V20a15 15 0 0 1 30 0V46Z")+p("w","M14 24V20a10 10 0 0 1 20 0v4Z")+g("glint",24,34,s("y",2.400,"M15 29H33M15 34H33"))+g("glint hd2",24,40,s("o",2.400,"M15 39H33")),
tambourine:g("swing",24,24,c("o",24,26,17)+c("w",24,26,12.500)+[[24,9],[41,26],[24,43],[7,26]].map(function(q){return c("k",q[0],q[1],2.600)}).join("")),
pole:s("b",3,"M7 8V46M41 8V46")+g("dip",24,20,s("r",3,"M5 20H43"))+c("o",24,40,0),
umbrella:g("twirl",24,24,p("y","M4 24a20 18 0 0 1 40 0Z")+p("r","M16 24c0-10 4-16 8-18 4 2 8 8 8 18Z")+s("k",1.600,"M24 6V3"))+s("k",2.600,"M24 24V41a4 4 0 0 1-8 0"),
pot:pot("r")+steam(20,16),
fishpot:pot("o")+g("hop",24,18,p("s","M14 17c6-7 14-6 18-1l6-4v9l-6-4c-4 5-12 6-18 0Z")+c("k",19,16.500,1.200)),
bowl:g("glint",24,20,p("w","M10 24a14 10 0 0 1 28 0Z")+c("r",19,20,2)+c("g",27,18,2)+c("o",32,21.500,1.800))+p("k","M4 24H44A20 19 0 0 1 30 44H18A20 19 0 0 1 4 24Z")+steam(20,11),
cup:p("w","M8 20H34V34a10 10 0 0 1-10 10H18A10 10 0 0 1 8 34Z")+s("w",3.600,"M34 24h3a5 5 0 0 1 0 10h-3")+p("d","M10 20H32v3H10Z")+s("r",2,"M9 31H33")+steam(17,15),
teapot:g("pour",36,30,p("g","M14 22H32l4 20H10Z")+p("y","M14 22a9 7 0 0 1 18 0Z")+c("k",23,13.500,2.200)+s("g",3.400,"M12 34C6 32 7 25 3 23")+s("k",2.600,"M34 27c9-2 9 12 2 12")),
mortar:g("pound",24,20,s("o",5,"M24 3V26"))+p("d","M9 24H39L33 38H15Z")+p("d","M18 38H30l4 8H14Z")+s("y",1.800,"M12.500 29H35.500"),
gourd:g("rock",24,45,p("o","M20 5c8-1 6 8 7 13s13 7 13 16-6 12-16 12S8 42 8 34s10-9 11-15 -2-11 1-14Z")+s("d",1.600,"M11 32c8 5 18 5 26 0")),
chili:g("swing",30,6,s("g",3,"M30 4c1 3 0 5-2 7")+p("r","M20 12c5-4 13-3 13 4 0 14-12 24-26 26 9-6 9-24 13-30Z")+s("w",1.800,"M28 17c0 6-3 11-6 14")),
okra:g("open",24,44,p("g","M20 8h8c6 12 5 26-4 38-9-12-10-26-4-38Z")+s("y",1.300,"M24 12V40M20 14c-3 8-2 16 2 24M28 14c3 8 2 16-2 24")+p("d","M19 5h10v4H19Z")),
banana:g("rock",24,44,p("y","M10 6c-4 24 10 38 32 34-16-4-24-16-26-34Z")+p("d","M10 3h6v4h-6ZM41 37l4 2-3 4Z")),
ackee:g("nod",24,44,s("g",2.600,"M24 40v6")+e("k",14,11,4,4.500)+e("k",34,11,4,4.500)+e("k",24,8,4,4.500)+p("y","M8 20c0-8 12-8 12 0v12H8Z")+p("y","M28 20c0-8 12-8 12 0v12H28Z")+p("y","M18 18c0-9 12-9 12 0v14H18Z")+p("r","M3 17c6 1 11 6 13 12 1-5 4-9 8-12 4 3 7 7 8 12 2-6 7-11 13-12 1 15-7 25-21 25S2 32 3 17Z")),
nut:g("open",24,24,p("o","M18 5c8-1 12 6 8 14s8 8 7 16-9 11-16 9-9-10-4-17-8-7-7-13 6-9 12-9Z"))+s("b",1.500,"M14 11c4 2 8 2 12 0M13 20c4 2 7 2 11 0M14 33c5 3 11 3 16 0"),
bean:g("hop",15,40,e("w",15,36,8,5.600)+c("k",15,35,2.200))+g("hop hd1",32,40,e("w",32,39,8,5.600)+c("k",32,38,2.200))+g("hop hd2",26,26,e("w",26,24,8,5.600)+c("k",26,23,2.200)),
yam:g("rock",24,44,p("b","M8 28c2-12 14-8 20-12s14 0 14 10-8 18-20 18S7 38 8 28Z")+s("w",1.600,"M14 28l4 1M24 22l5 1M22 36l5-1M34 30l4 1"))+s("g",2.400,"M36 15c0-5 2-7 6-8"),
grain:g("sway",24,46,s("g",2.600,"M24 46V20")+p("g","M24 38c-8 0-12-5-12-10 7 0 12 4 12 10Z")+[[24,6],[19,10],[29,10],[18,16],[30,16],[24,12],[24,18],[20,21],[28,21]].map(function(q){return c("o",q[0],q[1],3.200)}).join("")),
parcel:g("rock",24,44,p("g","M6 22 24 14 42 22 38 44H10Z")+s("y",2,"M10 44 24 14 38 44M6 22 24 30 42 22"))+steam(21,12),
dough:g("hop",14,40,c("o",14,37,8))+g("hop hd1",33,40,c("o",33,37,8.500))+g("hop hd2",24,24,c("o",24,23,8.500)+c("w",21,20,1.400))+c("w",11,34,1.400)+c("w",30,34,1.400),
flat:p("k","M4 36H36v5H8a4 4 0 0 1-4-5ZM36 36h9v3h-9Z")+g("flip",20,26,e("o",20,33,14,3)+c("b",14,32.500,1.300)+c("b",24,33.500,1.300)),
bottle:g("pop",24,8,p("y","M20 4h8v6h-8Z"))+p("g","M20 11h8v8c6 3 7 6 7 10V46H13V29c0-4 1-7 7-10Z")+p("w","M13 30H35v9H13Z"),
coconut:p("d","M6 24H42A18 20 0 0 1 6 24Z")+e("w",24,24,18,6)+g("drip",24,24,e("s",24,24.500,10,2.600)),
flower:g("sway",24,46,s("g",2.600,"M24 46V24")+p("g","M24 40c7 0 10-4 10-8-6 0-10 3-10 8Z")+[0,72,144,216,288].map(function(a){return'<ellipse fill="'+H.r+'" cx="24" cy="10" rx="6" ry="8" transform="rotate('+a+' 24 18)"/>'}).join("")+c("y",24,18,4)),
leaf:g("sway",24,46,p("g","M24 4c16 8 18 26 0 38C6 30 8 12 24 4Z")+s("w",1.500,"M24 12V40M24 22l7-5M24 22l-7-5M24 31l7-5M24 31l-7-5")+s("g",2.800,"M24 40v6")),
palm:g("sway",24,46,s("b",4,"M22 46c2-10 4-18 2-28")+p("g","M24 18C18 6 8 8 4 16c8-3 14-2 20 2ZM24 18c6-12 16-10 20-2-8-3-14-2-20 2ZM24 18c-10-2-16 6-14 14 4-7 8-11 14-14ZM24 18c10-2 16 6 14 14-4-7-8-11-14-14Z")+c("r",22,21,2.400)+c("r",27,21,2.400)),
baobab:p("b","M14 46c4-8 3-16 2-22H32c-1 6-2 14 2 22Z")+s("b",3,"M18 26 8 14M22 26V10M27 26l4-16M30 26 41 15")+g("sway",24,26,c("g",8,12,5)+c("g",21,8,6)+c("g",32,8,5.500)+c("g",41,13,5)),
birdtree:s("b",5,"M24 46V26")+c("g",24,18,15)+g("hop",32,14,p("y","M25 15c2-6 10-6 11-1l4 1-4 2c-2 5-10 5-11-2Z")+c("k",34,13.500,1.100)),
spider:g("drop",24,0,s("k",1.400,"M24 0V20")+s("k",2,"M16 22C8 18 6 26 5 32M16 26c-6 0-6 6-6 12M32 22c8-4 10 4 11 10M32 26c6 0 6 6 6 12M17 19C12 12 8 14 6 18M31 19c5-7 9-5 11-1")+e("k",24,27,8.500,8)+c("y",21,29,1.800)+c("y",27,29,1.800)),
tortoise:g("peek",30,36,p("g","M34 34c2-6 10-6 10 0s-6 6-10 4Z")+c("k",41,32.500,1.200))+p("g","M10 40h6v6h-6zM28 40h6v6h-6z")+p("b","M5 41a17 17 0 0 1 34 0Z")+s("y",1.800,"M14 41l4-9h8l4 9M18 32l-3-5M26 32l3-5"),
chameleon:s("b",3,"M2 40H46")+g("tint",24,28,'<path fill="currentColor" d="M36 20c6 0 9 4 9 7s-4 4-8 4c-4 6-14 7-20 6-5-1-9 3-6 6-6-1-7-8-2-11 3-10 16-14 27-12Z"/>')+c("w",38,25,2.800)+c("k",39,25,1.300)+s("k",2,"M18 37v3M31 35v5"),
snake:g("slide",24,40,s("g",5,"M6 40c5-8 9-8 13 0s9 8 13 0c2-5 2-12 7-14")+c("k",40.500,25,1.200)+s("r",1.400,"M43 26l4-2")),
cow:g("nod",24,40,s("w",4,"M14 16C4 14 5 4 9 3M34 16c10-2 9-12 5-13")+p("b","M12 14H36L32 38a8 8 0 0 1-16 0Z")+p("w","M21 14h6v14h-6z")+p("p","M16 34H32l-1 6a7 6 0 0 1-14 0Z")+c("k",17,24,1.800)+c("k",31,24,1.800)+c("k",21,38,1.200)+c("k",27,38,1.200)),
fish:g("swim",24,26,p("o","M5 26C13 13 27 13 34 24L45 15V37L34 28C27 39 13 39 5 26Z")+c("k",13,24,2)+s("w",1.800,"M21 18c3 5 3 11 0 16M28 20c2 4 2 8 0 12")),
bird:g("back",26,22,s("k",5,"M30 27C34 20 30 11 23 11")+c("k",22,12,5)+p("r","M18 9.500 9 13 18 15Z")+c("y",21,11,1.300))+p("k","M4 20c6 2 8 6 14 5 6-2 14-4 19 1 6 6 0 16-10 17C14 44 7 34 4 20Z")+p("y","M15 30c6 3 12 1 15-2 0 8-9 10-15 2Z")+s("r",2,"M21 42v5M27 42v5"),
fowl:p("k","M6 30C8 18 24 20 30 14l6 2c2 16-6 26-16 26S5 38 6 30Z")+[[14,30],[20,26],[26,24],[18,36],[25,32],[31,25]].map(function(q){return c("w",q[0],q[1],1.300)}).join("")+g("peck",32,16,c("s",35,11,4.600)+p("r","M39 10l6 2-6 2ZM33 7l2-5 3 5Z")+c("k",36,10.500,1.100))+s("o",2,"M18 42v4M25 41v5"),
bee:g("hover",24,24,e("w",19,15,6,8)+e("w",29,15,6,8)+e("y",24,27,13,9)+s("k",3,"M20 19v16M27 19v16")+c("k",34,25,1.400)),
mouse:g("slide",24,44,p("s","M8 44c0-14 10-20 20-18 8 2 14 10 16 18Z")+c("p",28,23,5)+c("k",36,35,1.500)+s("p",2,"M8 43C2 42 2 34 6 32")),
bat:g("flap",24,20,p("k","M24 18l4-6 1 6c8-4 14 0 17 8-6-2-9 0-10 4-4-3-8-1-12 6-4-7-8-9-12-6-1-4-4-6-10-4 3-8 9-12 17-8l1-6Z")+c("y",22,22,1)+c("y",26,22,1)),
worm:g("slide",24,42,s("p",5,"M6 42c4-12 10-12 14 0s10 4 14-4 6-6 8-4")+c("k",42,33,1.100)),
hare:g("nod",24,44,g("ear",19,20,e("b",18,11,3.600,10)+e("p",18,12,1.600,7))+e("b",29,11,3.600,10)+e("p",29,12,1.600,7)+c("b",24,31,13)+c("k",19,29,1.700)+c("k",29,29,1.700)+p("p","M22 33h4l-2 2.500Z")),
elephant:c("s",28,26,15)+p("s","M18 34H24V46H18ZM34 34H40V46H34Z")+g("trunk",15,24,s("s",6,"M16 24C6 24 6 32 7 40"))+c("k",18,21,1.500)+e("w",27,24,6,8),
cloth:g("ripple",6,24,p("y","M6 8H42V40H6Z")+p("r","M6 16H42v5H6ZM6 30H42v4H6Z")+p("k","M13 8h4v32h-4zM31 8h4v32h-4z"))+s("b",3,"M4 8H44"),
shuttle:s("r",2,"M4 12H44M4 20H44")+s("y",2,"M4 16H44M4 24H44")+g("slide",24,34,p("b","M4 35c10-9 30-9 40 0-10 9-30 9-40 0Z")+e("w",24,35,8,3)+s("r",1.500,"M18 35h12")),
comb:g("comb",24,24,p("o","M8 8H40V20H8Z")+[10,16.500,23,29.500,36].map(function(x){return p("o","M"+x+" 18h3.400v25l-1.700 3-1.700-3Z")}).join("")+c("k",16,14,1.800)+c("k",24,14,1.800)+c("k",32,14,1.800)),
beads:g("swing",24,4,s("k",1.600,"M6 8C8 46 40 46 42 8")+[[6.500,14,"r"],[9,23,"y"],[14,31,"g"],[20,36,"r"],[28,36,"y"],[34,31,"r"],[39,23,"g"],[41.500,14,"y"]].map(function(q){return c(q[2],q[0],q[1],3.800)}).join("")),
broom:g("sweep",24,2,s("b",3,"M24 2V24")+p("y","M17 24H31L37 46H11Z")+s("r",2.400,"M16.500 27.500H31.500")+s("o",1.400,"M20 33 18 45M24 33V45M28 33 30 45")),
basket:g("lid",38,20,p("o","M6 21a18 12 0 0 1 36 0Z")+c("k",24,8,2))+p("y","M6 22H42L37 46H11Z")+s("b",1.800,"M8 29H40M9 36H39M11 42H37"),
stamp:g("stamp",24,24,s("b",5,"M24 4V16")+p("d","M12 16H36v8H12Z"))+s("k",2.400,"M14 44c0-10 10-10 10-4 0-6 10-6 10 4M24 40v4"),
hat:p("k","M10 38a14 12 0 0 1 28 0v8H10Z")+g("tip",38,30,p("r","M10 14H38V32H10Z")+s("y",2,"M10 20l5 5 4.500-5 4.500 5 4.500-5 4.500 5 5-5M10 29H38")),
die:g("tumble",24,28,'<rect x="9" y="13" width="30" height="30" rx="6" fill="'+H.r+'"/>'+[[17,21],[31,21],[24,28],[17,35],[31,35]].map(function(q){return c("w",q[0],q[1],2.700)}).join("")),
seeds:p("b","M4 30H44a20 14 0 0 1-40 0Z")+e("d",24,30,17,4.600)+g("fall",18,26,c("s",18,27,3.400))+g("fall hd1",25,26,c("s",25,28,3.400))+g("fall hd2",31,26,c("s",31,27,3.400)),
cricket:g("bat",34,6,s("k",3.600,"M36 4 31 15")+p("o","M27 14l9 4-10 24-9-4Z"))+g("hop",10,42,c("r",9,41,4.600)+s("w",1,"M6 39l6 4")),
ball:g("roll",24,30,c("w",24,30,15)+'<circle cx="24" cy="30" r="15" fill="none" stroke="var(--ink)" stroke-width="2"/>'+p("k","M24 23l6 4.500-2.300 7h-7.400L18 27.500Z")+s("k",1.800,"M24 23V16M30 27.500l8-3M27.700 34.500l5 7M20.300 34.500l-5 7M18 27.500l-8-3")),
glove:g("jab",10,30,p("r","M14 12c8-6 26-5 28 6 1 9-4 16-12 16H18c-6 0-9-5-8-10s0-9 4-12Z")+s("w",2,"M18 24c3-4 9-4 12-1")+p("w","M14 34H34v9H14Z")),
candle:p("w","M17 20H31V46H17Z")+s("s",1.600,"M21 20v6M27 20v9")+s("k",1.800,"M24 20v-4")+g("flame",24,16,p("o","M24 2c6 7 6 14 0 14s-6-7 0-14Z")+p("y","M24 8c3 4 3 8 0 8s-3-4 0-8Z")),
candles:[8,15,24,33,40].map(function(x,i){var q=i<2?"r":i==2?"k":"g";return s(q,4,"M"+x+" "+(22-(i==2?3:0))+"V38")+g("flame"+(i%3?" hd"+i%3:""),x,18-(i==2?3:0),p("o","M"+x+" "+(10-(i==2?3:0))+"c3.500 4 3 8 0 8s-3.500-4 0-8Z"))}).join("")+p("b","M3 38H45v4H3ZM18 42H30v4H18Z"),
fire:s("b",5,"M10 44 38 38M10 38 38 44")+g("flame",24,38,p("r","M24 6c12 12 14 30 0 32C8 36 12 22 18 18c0 4 2 5 3 5 2-6-1-11 3-17Z")+p("y","M24 22c6 7 5 15 0 16-6-1-5-9 0-16Z")),
lantern:g("swing",24,2,s("k",2,"M16 12a8 8 0 0 1 16 0")+p("k","M14 12H34v4H14ZM12 42H36v4H12Z")+p("w","M14 16H34V42H14Z")+g("glint",24,30,p("o","M24 20c6 8 6 18 0 18s-6-10 0-18Z"))),
book:p("r","M4 14c8-4 14-3 20 1V42c-6-4-12-5-20-1Z")+p("r","M44 14c-8-4-14-3-20 1V42c6-4 12-5 20-1Z")+p("w","M7 15c6-2 11-2 16 2V38c-5-3-10-4-16-2ZM41 15c-6-2-11-2-16 2V38c5-3 10-4 16-2Z")+g("page",24,24,p("w","M41 15c-6-2-11-2-16 2V38c5-3 10-4 16-2Z")+s("s",1.400,"M29 22c3-1 6-1 9-1M29 27c3-1 6-1 9-1M29 32c3-1 6-1 9-1")),
pen:s("s",2,"M6 44H30")+g("write",20,42,p("y","M36 4l8 7L24 36l-8 4 2-9Z")+p("k","M18 31l6 5-8 4Z")),
envelope:p("w","M4 16H44V44H4Z")+s("k",2,"M4 16H44V44H4Z")+g("rise",24,18,p("r","M24 16c-4-7-12-3-8 3l8 8 8-8c4-6-4-10-8-3Z"))+s("k",2,"M4 44 20 31M44 44 28 31M4 17 24 34 44 17"),
globe:c("g",24,24,16)+g("slide",24,24,p("y","M18 12c6-2 10 2 9 6s4 6 1 11-5 6-7 3 0-6-3-9-5-9 0-11Z"))+s("k",2.400,"M36 8a20 20 0 0 1-24 32M24 42v4M16 46H32"),
phone:g("swing",24,46,'<rect x="13" y="3" width="22" height="42" rx="4" fill="'+H.k+'"/><rect x="16" y="8" width="16" height="30" fill="'+H.w+'"/>'+g("glint",24,23,s("r",2.600,"M19 16v5a4 4 0 0 0 8 0v-5")+s("y",2.600,"M19 28h10M19 33h6"))),
lens:g("search",24,24,'<circle cx="20" cy="20" r="12" fill="'+H.w+'" stroke="var(--ink)" stroke-width="4"/>'+s("k",6,"M30 30 42 42")+s("y",2.400,"M14 18a7 7 0 0 1 6-5")),
ask:g("hop",24,44,s("r",6,"M14 15a10 9 0 1 1 15 8c-4 2-5 4-5 9")+c("r",24,42,3.600)),
key:g("turn",14,24,'<circle cx="13" cy="24" r="8" fill="none" stroke="'+H.y+'" stroke-width="5"/>'+s("y",5,"M21 24H43M36 25v7M42 25v5")),
ship:g("sail",24,40,p("w","M22 6V30H8ZM26 10 40 30H26Z")+s("k",2,"M24 4V34")+p("b","M5 33H43L37 42H11Z"))+s("s",2,"M3 45c4-3 6-3 10 0s6 3 10 0 6-3 10 0 6 3 10 0"),
radio:s("k",2,"M34 16 42 3")+p("r","M5 16H43V44H5Z")+g("pulse",17,30,c("w",17,30,8)+c("k",17,30,3))+p("w","M29 22H39v5H29Z")+g("turn",34,36,c("y",34,36,4)+s("k",1.600,"M34 36v-3.500")),
reel:g("spin",24,24,c("k",24,24,18)+[0,72,144,216,288].map(function(a){return'<circle fill="'+H.w+'" cx="24" cy="13.500" r="4.600" transform="rotate('+a+' 24 24)"/>'}).join("")+c("y",24,24,3))+s("k",3,"M24 42H46"),
phones:g("nod",24,44,s("k",4,"M8 30V24a16 16 0 0 1 32 0v6")+p("r","M4 28h9v14H8a4 4 0 0 1-4-4ZM35 28h9V38a4 4 0 0 1-4 4h-5Z")),
eye:p("w","M3 24C12 9 36 9 45 24 36 39 12 39 3 24Z")+s("k",3,"M3 24C12 9 36 9 45 24 36 39 12 39 3 24Z")+g("look",24,24,c("b",24,24,8)+c("k",24,24,4)),
hand:g("wave",24,44,s("b",5.400,"M15 26V13M21 24V8M27 24V8M33 26V12M12 32 7 25")+p("b","M12 24H36V34c0 8-5 12-12 12s-10-4-12-12Z")),
bubble:g("pulse",24,40,p("y","M6 8H42V32H24L14 42V32H6Z")+c("k",16,20,2.400)+c("k",24,20,2.400)+c("k",32,20,2.400)),
star:g("twinkle",24,24,p("y","M24 3l6 14 15 1.500-11.500 10L37 44 24 36 11 44l3.500-15.500L3 18.500 18 17Z")),
moon:p("y","M30 5a20 20 0 1 0 13 28A17 17 0 0 1 30 5Z")+g("twinkle",38,14,p("o","M38 8l1.800 4.200L44 14l-4.200 1.800L38 20l-1.800-4.200L32 14l4.200-1.800Z")),
sun:g("spin",24,24,[0,45,90,135,180,225,270,315].map(function(a){return'<path fill="'+H.o+'" d="M21 9h6l-3-7Z" transform="rotate('+a+' 24 24)"/>'}).join(""))+c("y",24,24,12),
sunrain:c("y",16,16,9)+p("s","M14 32a8 8 0 0 1 2-15c3-7 15-7 17 1 9 0 10 13 1 14Z")+g("drip",18,36,s("k",2.400,"M18 36v5"))+g("drip hd1",26,36,s("k",2.400,"M26 36v5"))+g("drip hd2",34,36,s("k",2.400,"M34 36v5")),
cloud:p("s","M12 30a9 9 0 0 1 2-17c3-8 17-8 19 1 10 0 11 15 1 16Z")+g("drip",15,34,s("k",2.400,"M15 34v6"))+g("drip hd1",24,34,s("k",2.400,"M24 34v6"))+g("drip hd2",33,34,s("k",2.400,"M33 34v6")),
drop:g("drip",24,20,p("g","M24 5c9 12 12 16 12 22a12 12 0 0 1-24 0c0-6 3-10 12-22Z")+s("w",2.400,"M17 28a7 7 0 0 0 5 6"))+s("s",2,"M10 45H38"),
tooth:g("hop",24,44,p("w","M10 14c0-9 9-8 14-5 5-3 14-4 14 5 0 10-4 12-5 22-1 8-6 8-7-1-1-5-3-5-4 0-1 9-6 9-7 1-1-10-5-12-5-22Z")+s("k",1.800,"M10 14c0-9 9-8 14-5 5-3 14-4 14 5 0 10-4 12-5 22-1 8-6 8-7-1-1-5-3-5-4 0-1 9-6 9-7 1-1-10-5-12-5-22Z"))+g("twinkle",38,10,p("y","M38 4l1.700 4.300L44 10l-4.300 1.700L38 16l-1.700-4.300L32 10l4.300-1.700Z")),
coin:g("flipx",24,24,c("y",24,24,16)+'<circle cx="24" cy="24" r="12" fill="none" stroke="'+H.o+'" stroke-width="2"/>'+s("o",3,"M19 18v6a5 5 0 0 0 10 0v-6")),
tree:s("b",5,"M24 46V24")+g("sway",24,40,c("g",24,16,13)+c("g",14,23,8)+c("g",34,23,8)+c("r",20,14,2)+c("r",29,19,2)),
tag:g("swing",10,10,s("k",1.800,"M10 10C6 6 4 8 3 3")+p("o","M8 8H24L44 28 28 44 8 24Z")+c("w",14,14,2.600)+s("w",2.400,"M22 26l6 6M26 22l6 6")),
pipe:p("d","M4 22H28c0 0 2 0 2-3h12v12c0 9-16 9-17-3H4Z")+steam(33,15),
door:p("d","M10 4H38V46H10Z")+p("y","M14 8H34V46H14Z")+g("door",14,26,p("r","M14 8H34V46H14Z")+c("y",30,28,1.800)),
calendar:p("w","M6 10H42V44H6Z")+p("r","M6 8H42v9H6Z")+s("k",2.600,"M14 4v8M34 4v8")+[[14,24],[24,24],[34,24],[14,34],[24,34]].map(function(q){return c("s",q[0],q[1],2.600)}).join("")+g("pulse",34,34,c("r",34,34,4)),
feet:g("step",15,30,e("b",15,32,6,9)+c("b",10,19,1.800)+c("b",14,17.500,1.900)+c("b",18,18,1.900)+c("b",21.500,20,2.200))+g("step hd1",33,20,e("d",34,20,6,9)+c("d",28.500,8,2.200)+c("d",32,6,1.900)+c("d",36,5.500,1.900)+c("d",39.500,7,1.800)),
box:p("o","M9 8H39V46H9Z")+c("d",24,20,6)+g("tap",42,4,s("b",5,"M43 6 34 14"))+s("b",1.800,"M9 32H39"),
arch:p("b","M5 46V22a19 18 0 0 1 38 0V46H32V28a8 8 0 0 0-16 0V46Z")+g("glint",24,40,p("y","M16 46V28a8 8 0 0 1 16 0V46Z"))+s("w",1.400,"M9 20a16 14 0 0 1 30 0")
};
/* where each one lives: artifact pages, country pages, then the tabs */
var A="drum:djembe big-drum zabumba cuica bomba printing-drum slit-drum tambo-tobago|talkdrum:talking-drum bata|conga:conga bembe|pan:steelpan soca|kora:kora griots|banjo:banjo akonting xalam mento|guitar:highlife congo-rumba benga makossa desert-blues morna blues kompa|mbira:kisanji marimbula|marimba:marimba-pacific balafon marimba-word|shaker:shekere|rattle:caxixi|bell:agogo agogo-bell bell-pattern|horn:abeng|bow:berimbau mouth-bow|clap:krakebs|claves:clave son-cubano|trumpet:jazz ska ethio-jazz|fiddle:goje|piano:boogie amapiano|vinyl:hip-hop jungle|tape:lovers-rock zouk|speaker:dub reggae gqom|mic:calypso grime|shoe:charleston tap juba azonto|boot:gumboot|whistle:kwela night-whistling|lion:mbube|jukebox:jukebox|tambourine:samba|pole:limbo|umbrella:second-line|pot:jollof pepperpot couscous|fishpot:moqueca|bowl:rice waakye hoppin-john|cup:coffee rooibos|teapot:attaya|mortar:fufu tuwo funge|gourd:gourd paki palm-wine|chili:piri-piri|okra:okra-gumbo okra-soup quiabo|banana:banana-plant mangu banana|ackee:ackee|nut:goober groundnut|bean:black-eyed-pea pigeon-pea|yam:guinea-yam yam-word|grain:sorghum pearl-millet finger-millet|parcel:kenkey abara|dough:puff-puff mandazi akara|flat:chapati injera johnnycake|bottle:mauby cachaca|coconut:rundown|flower:hibiscus|leaf:callaloo ewedu cassava-leaves|palm:oil-palm date-palm dende|baobab:baobab boab|spider:anansi carriacou-anansi anansi-names|tortoise:cooter|chameleon:late-chameleon|snake:bantu-snake|cow:cattle lobola|fish:fish-dream|bird:sankofa|fowl:guinea-fowl|bee:marimbondo|mouse:camundongo|bat:sar-bat|worm:minhoca|hare:leuk|elephant:jumbo|cloth:kanga kitenge ankara shweshwe|shuttle:kente strips|comb:cornrows box-braids|beads:waist-beads|broom:broom night-sweeping|basket:sweetgrass|stamp:adinkra|hat:kofia liberia-hats|die:ludi|seeds:mancala dara|cricket:worrell|ball:afcon|glove:dambe|candle:cumbia|candles:kwanzaa|fire:bantu-fire|book:lengalenga|radio:radio-cairo|reel:nollywood|eye:bantu-eye kohl|hand:henna|bubble:dozens make-we|moon:bantu-moon|sunrain:sun-and-rain|cloud:bantu-rain|drop:bantu-water|tooth:milk-tooth bantu-tooth|coin:itchy-palm kilwa-coins|tree:bantu-tree|tag:bantu-name|pipe:cachimbo|door:door-mouth|calendar:day-names|box:cajon|arch:nubian-vault",
L="ackee:JM|pan:TT|shuttle:GH|talkdrum:NG|teapot:SN MA|kora:ML|cup:ET|bow:BR|claves:CU|trumpet:US|umbrella:GB|mbira:ZW|marimba:MZ|boot:ZA|chameleon:MG|guitar:CV CD|bowl:SL|seeds:AG HT|palm:SD|box:PE|cricket:BB|candle:CO|ship:EG|drum:GN",
T="feet:about/Origin|eye:about/Vision|phone:about/Why Digital|cloth:about/The Logo|broom:about/The Broom|hand:about/Who|bubble:about/Collaborators|star:about/AI Use|book:workroom/Bibliography|lens:workroom/Cultural Claims|seeds:workroom/Oware and Warri|pen:workroom/Bible Verse|ship:workroom/Provenance|ask:workroom/Open Questions|key:workroom/Use UNU in Your Research|globe:workroom/Data|phones:listen/|birdtree:family/|shuttle:compare/|envelope:contribute/|reel:film/|lantern:find/|die:play/Ludi|seeds:play/Play oware|sun:home/|moon:home/2";
var AT={},CT={},TT=[];
A.split("|").forEach(function(r){r=r.split(":");r[1].split(" ").forEach(function(i){AT[i]=r[0]})});
L.split("|").forEach(function(r){r=r.split(":");r[1].split(" ").forEach(function(i){CT[i]=r[0]})});
T.split("|").forEach(function(r){r=r.split(":");var q=r[1].split("/");TT.push([q[0],q[1],r[0]])});
window.HIDDEN={art:AT,land:CT,tabs:TT,draw:D};
var main=document.getElementById("main"),root=document.documentElement,tm=0,key=null,done=false,busy=0;
function calm(){return root.classList.contains("calm")}
/* would it touch anything written nearby? */
function hits(w,b){return[].some.call(main.querySelectorAll("h1,h2,p,a,button,summary"),function(x){if(x.contains(w)||!x.offsetParent)return false;var r=document.createRange();r.selectNodeContents(x);return[].some.call(r.getClientRects(),function(c){return c.width&&Math.min(c.right,b.right)-Math.max(c.left,b.left)>2&&Math.min(c.bottom,b.bottom)-Math.max(c.top,b.top)>2})})}
function put(el,d){if(!el||el.querySelector(".hid"))return false;
 var w=document.createElement("span");w.className="hid";w.setAttribute("aria-hidden","true");w.innerHTML='<svg viewBox="0 0 48 48">'+D[d]+"</svg>";el.appendChild(w);
 var v=w.firstChild,b=v.getBoundingClientRect();if(b.right>root.clientWidth-8||hits(w,b)){w.remove();return false}
 /* once, a moment after you reach it: it turns up, moves once and goes, and never while another is showing */
 var tick=0,io=new IntersectionObserver(function(E){clearTimeout(tick);if(E[E.length-1].isIntersecting)tick=setTimeout(go,1200)});
 function go(){if(!w.isConnected)return io.disconnect();if(document.hidden||Date.now()<busy){tick=setTimeout(go,1500);return}
  io.disconnect();busy=Date.now()+6000;w.classList.add("in");setTimeout(function(){if(!calm())w.classList.add("hmv")},600);setTimeout(function(){w.classList.remove("in")},2800);setTimeout(function(){w.remove()},3700)}
 io.observe(v);return true}
function heads(n){return[].filter.call(main.querySelectorAll("h1,h2"),function(h){return h.textContent.trim().indexOf(n)==0&&h.getBoundingClientRect().width>2})}
function look(){var h=decodeURIComponent(location.hash.slice(1))||"home",m;
 if(m=/^s-([^~]+)$/.exec(h)){var d=AT[m[1]];if(d){var i=Object.keys(AT).indexOf(m[1]),S=main.querySelectorAll(".srcs h2"),ac=main.querySelector(".acts .line");ac=ac&&ac.parentNode;[i%3==0?ac:S[i%3==1?0:S.length-1],ac,S[0]].some(function(q){return put(q,d)})}}
 else if(m=/^in-(\w\w)$/.exec(h)){if(CT[m[1].toUpperCase()])put(main.querySelector("h1"),CT[m[1].toUpperCase()])}
 else{if(h=="ludi")h="play";TT.forEach(function(q){if(q[0]!=h)return;var E=/^\d?$/.test(q[1])?[].filter.call(main.querySelectorAll("h1,h2"),function(e){return e.getBoundingClientRect().width>2}):heads(q[1]);put(E[q[1]=="2"?1:0],q[2])})}}
function wait(){var k=location.hash;if(k!=key)done=false;key=k;clearTimeout(tm);if(!done)tm=setTimeout(function(){done=true;look()},6500)}
new MutationObserver(wait).observe(main,{childList:true});window.addEventListener("hashchange",wait);wait();
})();
