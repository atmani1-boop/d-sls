/* D-SLS — accueil : cadran 2050 — hyperespace au cœur, jauges, couronne des 15 produits */
!function(){"use strict";
function init(){var S=document.querySelector(".c50");if(!S||S.__c)return;S.__c=1;
 var J=JSON.parse(S.querySelector(".c50-data").textContent),P=J.p,T=J.t,N=P.length,k=0,D=S.querySelector(".c50-d"),run=false,hov=false,stamp=0,tm=0;
 function pad(n){return("0"+n).slice(-2)}
 function arc(r,a0,a1){return"M"+(50+r*Math.sin(a0))+" "+(50-r*Math.cos(a0))+" A"+r+" "+r+" 0 "+((a1-a0)>Math.PI?1:0)+" 1 "+(50+r*Math.sin(a1))+" "+(50-r*Math.cos(a1))}
 var SEG=[[-150,-50],[-40,40],[50,150]].map(function(a){return[a[0]*Math.PI/180,a[1]*Math.PI/180]}),PCT=[.92,.78,.64];
 var ticks="";for(var i=0;i<72;i++){var a=i/72*2*Math.PI,l=i%6===0?2.2:1.1;ticks+='<line x1="'+(50+Math.sin(a)*39.5)+'" y1="'+(50-Math.cos(a)*39.5)+'" x2="'+(50+Math.sin(a)*(39.5-l))+'" y2="'+(50-Math.cos(a)*(39.5-l))+'" stroke="rgba(61,214,195,.35)" stroke-width=".22"/>'}
 D.innerHTML='<canvas></canvas><div class="c50-glass"></div><svg class="base" viewBox="0 0 100 100"><defs><linearGradient id="c50g" x1="0" x2="1"><stop offset="0" stop-color="#3DD6C3"/><stop offset="1" stop-color="#E8890A"/></linearGradient><filter id="c50f"><feGaussianBlur stdDeviation=".7" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs>'+
  '<circle cx="50" cy="50" r="45.5" fill="none" stroke="rgba(61,214,195,.18)" stroke-width=".3" stroke-dasharray=".8 1.2" class="spin"/><g class="spin" style="animation-duration:60s">'+ticks+'</g><g class="c50-gg"></g></svg>'+
  P.map(function(p,j){var a=j/N*2*Math.PI;return'<button type="button" class="c50-th" data-j="'+j+'" aria-label="'+p.n.replace(/"/g,"")+'" style="left:'+(50+Math.sin(a)*45.5)+'%;top:'+(50-Math.cos(a)*45.5)+'%"><img src="'+p.i+'" alt="" loading="lazy"></button>'}).join("")+
  '<div class="c50-p c50-sw"></div><div class="c50-t c50-sw"></div>';
 var gg=D.querySelector(".c50-gg"),pp=D.querySelector(".c50-p"),tt=D.querySelector(".c50-t"),TH=[].slice.call(D.querySelectorAll(".c50-th")),cv=D.querySelector("canvas"),g=cv.getContext("2d");
 TH.forEach(function(b){b.onclick=function(e){if(moved){e.preventDefault();return}show(+b.dataset.j)}});
 /* 2026-11-29 : anneau qu'on fait tourner au doigt (version 2 validée) — le produit choisi vient en haut */
 var rot=0,rotT=0,moved=false,drg=null,spinning=false;
 function place(){TH.forEach(function(b,j){var a=j/N*2*Math.PI+rot;b.style.left=(50+Math.sin(a)*45.5)+"%";b.style.top=(50-Math.cos(a)*45.5)+"%"})}
 function ease(){var d=rotT-rot;if(Math.abs(d)<.002){rot=rotT;place();spinning=false;return}rot+=d*.16;place();requestAnimationFrame(ease)}
 function goTo(j){var t=-((j%N+N)%N)/N*2*Math.PI;while(t-rot>Math.PI)t-=2*Math.PI;while(t-rot<-Math.PI)t+=2*Math.PI;rotT=t;if(!spinning){spinning=true;requestAnimationFrame(ease)}}
 D.style.touchAction="pan-y";D.addEventListener("dragstart",function(e){e.preventDefault()});TH.forEach(function(b){var im=b.querySelector("img");if(im){im.draggable=false}});
 D.addEventListener("pointerdown",function(e){if(e.target.closest(".c50-go"))return;drg={x:e.clientX,r0:rot,w:D.getBoundingClientRect().width};moved=false});
 addEventListener("pointermove",function(e){if(!drg)return;var dx=e.clientX-drg.x;if(Math.abs(dx)>6)moved=true;if(!moved)return;rotT=rot=drg.r0+dx/(drg.w*.45);place();hov=true});
 function up(){if(!drg)return;var was=moved;drg=null;hov=false;tm=performance.now();if(was){var j=Math.round(-rot/(2*Math.PI)*N);show(((j%N)+N)%N);setTimeout(function(){moved=false},50)}}
 addEventListener("pointerup",up);addEventListener("pointercancel",up);
 (function(){var st=document.createElement("style");st.textContent="html body .c50 .c50-go{border-radius:999px!important;padding:.45em 1.1em!important;max-width:82%;white-space:nowrap;letter-spacing:.08em!important}html body .c50 .c50-term{max-width:74%;margin-left:auto;margin-right:auto;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}";document.head.appendChild(st)})();
 D.addEventListener("mouseenter",function(){hov=true});D.addEventListener("mouseleave",function(){hov=false;tm=performance.now()});
 function gauges(p){var s="";SEG.forEach(function(gq,j){var L=(gq[1]-gq[0])*32,id="c50a"+j;
  s+='<path d="'+arc(32,gq[0],gq[1])+'" fill="none" stroke="rgba(255,255,255,.35)" stroke-width="1.2"/><path class="arc" d="'+arc(32,gq[0],gq[1])+'" fill="none" stroke="#F68A00" stroke-width="1.2" stroke-linecap="round" stroke-dasharray="'+L+'" stroke-dashoffset="'+L+'" data-to="'+(L*(1-PCT[j]))+'" />'+
  ''});return s}
 function ico(l,v){v=v||"";l=(l||"").toLowerCase();return /lm\/W/.test(v)?"⚡":/\blm\b/.test(v)?"💡":/\bW\b/.test(v)?"🔌":/mm\b/.test(v)?"🔩":/IP\d/.test(v)?"🛡️":/RGB|LED/.test(v)?"🌈":/fabric|produz|made|fabri|صنع/.test(l)?"🛠️":"✦"}
 function type(el,s){var i=0;(function ty(){if(!el.isConnected)return;if(i<=s.length){el.innerHTML=s.slice(0,i).replace(/</g,"&lt;")+'<i></i>';i++;setTimeout(ty,26)}})()}
 function show(j,now){k=(j+N)%N;var p=P[k];stamp=tm=performance.now();
  if(!now){[pp,tt].forEach(function(e){e.classList.add("out")});gg.style.opacity=0}
  (now?function(f){f()}:function(f){setTimeout(f,280)})(function(){gg.innerHTML=gauges(p);gg.style.opacity=1;pp.innerHTML='<img src="'+p.i+'" alt="">';
   tt.innerHTML='<div class="c50-k">'+p.s+'</div><h2>'+p.n+'</h2><ul class="c50-f">'+(p.k||[]).map(function(q){return'<li><b>'+ico(q[0],q[1])+'</b><span><strong>'+q[1]+'</strong><small>'+q[0]+'</small></span></li>'}).join("")+'</ul><a class="c50-go" href="'+p.u+'">'+T.go+'</a>';
   (function(){var gl=D.querySelector('.c50-glass'),K=[].slice.call(tt.children),lim=gl.offsetTop+gl.offsetHeight*.93;K.forEach(function(e){e.style.zoom=1});for(var z=1;z>.62&&tt.offsetTop+tt.offsetHeight>lim;z-=.04)K.forEach(function(e){e.style.zoom=z})})();TH.forEach(function(b,q){b.classList.toggle("on",q===k)});goTo(k);
   requestAnimationFrame(function(){requestAnimationFrame(function(){[pp,tt].forEach(function(e){e.classList.remove("out")});gg.querySelectorAll(".arc").forEach(function(a){a.style.strokeDashoffset=a.dataset.to});
    now||pp.firstChild.animate([{transform:"scale(.05)",opacity:0,filter:"blur(8px)"},{transform:"scale(1)",opacity:1,filter:"blur(0)"}],{duration:1000,easing:"cubic-bezier(.2,.8,.2,1)"});
    0})})})}
 var ST=[];for(var i2=0;i2<260;i2++)ST.push({x:(Math.random()-.5)*2,y:(Math.random()-.5)*2,z:Math.random()});
 function loop(n){if(!run)return;if(cv.width!==cv.clientWidth){cv.width=cv.clientWidth;cv.height=cv.clientHeight}var W=cv.width,H=cv.height,e=(n-stamp)/1000,v=e<1?.045*(1-e)+.009:.009;
  if(!g.__bg||g.__bw!==W){var rg=g.createRadialGradient(W/2,H*.35,0,W/2,H/2,W*.62);rg.addColorStop(0,"rgba(42,212,230,.30)");rg.addColorStop(.4,"rgba(15,127,148,.30)");rg.addColorStop(.75,"rgba(7,58,74,.30)");rg.addColorStop(1,"rgba(3,24,33,.30)");g.__bg=rg;g.__bw=W}if(0)ST.forEach(function(s){var pz=s.z;s.z-=v;if(s.z<=.02){s.x=(Math.random()-.5)*2;s.y=(Math.random()-.5)*2;s.z=1;pz=1}var a=Math.min(1,(1-s.z)*1.4);
   g.strokeStyle=Math.abs(s.x)<.1?"rgba(232,137,10,"+a+")":"rgba(170,240,255,"+a+")";g.lineWidth=(1-s.z)*2.2+.4;g.beginPath();g.moveTo(W/2+s.x/pz*W*.5,H/2+s.y/pz*H*.5);g.lineTo(W/2+s.x/s.z*W*.5,H/2+s.y/s.z*H*.5);g.stroke()});
  if(!hov&&n-tm>4200)show(k+1);requestAnimationFrame(loop)}
 show(0,1);
 if("IntersectionObserver"in window)new IntersectionObserver(function(es){var o=es[0].isIntersecting;if(o&&!run){run=true;tm=performance.now();requestAnimationFrame(loop)}else if(!o)run=false},{threshold:.2}).observe(S);else{run=true;requestAnimationFrame(loop)}
 document.addEventListener("visibilitychange",function(){if(document.hidden)run=false;else if(S.getBoundingClientRect().top<innerHeight&&!run){run=true;tm=performance.now();requestAnimationFrame(loop)}});
}
document.readyState==="loading"?document.addEventListener("DOMContentLoaded",init):init()}();
