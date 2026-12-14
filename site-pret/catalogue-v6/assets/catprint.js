/* D-SLS — fiche à la puissance exacte au format du catalogue 2026 (gabarits page A / page B) */
!function(){"use strict";
var CSS='@page{size:A4;margin:0}*{box-sizing:border-box;margin:0;padding:0}html,body{background:#2a2d30}'+
'.cp{position:relative;width:595.28pt;height:841.89pt;overflow:hidden;background-size:100% 100%;page-break-after:always;break-after:page;margin:0 auto 18pt;box-shadow:0 10pt 30pt rgba(0,0,0,.45)}'+
'.cp:last-child{page-break-after:auto;break-after:auto}'+
'@media print{html,body{background:none}.cp{margin:0;box-shadow:none}}'+
'.cp *{-webkit-print-color-adjust:exact;print-color-adjust:exact}.cp,.cp *{-webkit-print-color-adjust:exact;print-color-adjust:exact}'+
'.ab{position:absolute;white-space:nowrap;line-height:1}'+
'.mo{font-family:Montserrat,Arial,sans-serif;font-weight:700}.in{font-family:Inter,Arial,sans-serif}'+
'.kv{color:#F39C1B;text-shadow:0 0 1.2pt #F39C1B,0 0 3pt rgba(243,156,27,.45)}'+
'.pn{position:absolute;left:27pt;right:27pt;top:135pt;bottom:54pt;background:#383E42;border:.7pt solid rgba(255,255,255,.22);border-radius:7pt;box-shadow:0 2pt 6pt rgba(0,0,0,.55);padding:16pt 18pt 14pt;overflow:hidden}'+
'.pn h3{font:700 11pt Montserrat,Arial,sans-serif;color:#F39C1B;margin:0 0 4pt}.pn h3+i{display:block;width:26pt;height:1.6pt;background:#F39C1B;margin:0 0 8pt;border-radius:2pt}'+
'.pn table{width:100%;border-collapse:collapse;margin-bottom:12pt}'+
'.pn th,.pn td{font:7.6pt/1.35 Inter,Arial,sans-serif;padding:3.6pt 4pt;border-bottom:.5pt solid rgba(255,255,255,.10);vertical-align:top;text-align:start}'+
'.pn th{width:34%;color:#F39C1B;font-weight:700}.pn td{color:#fff}.pn td b{color:#fff}'+
'.pn tr.hl td{color:#F39C1B;font-weight:700}'+
'.pn .nt{font:6.6pt/1.4 Inter,Arial,sans-serif;color:#cfd6dd;margin-top:6pt}'+
'[dir=rtl] .ltr{direction:ltr;unicode-bidi:isolate}'+
'.lt .pn{background:#f4f5f6;border-color:rgba(0,0,0,.12);box-shadow:0 2pt 6pt rgba(0,0,0,.18)}.lt .pn th{color:#c47a0c}.lt .pn td,.lt .pn td b{color:#1a1f21}.lt .pn th,.lt .pn td{border-bottom-color:rgba(0,0,0,.09)}.lt .pn tr.hl td{color:#c47a0c}.lt .pn .nt{color:#4a5055}.lt .pn h3{color:#c47a0c}.lt .pn h3+i{background:#c47a0c}';
function el(d,tag,cls,txt,st){var e=d.createElement(tag);if(cls)e.className=cls;if(txt!=null)e.textContent=txt;if(st)e.setAttribute("style",st);return e}
function place(d,pg,box,txt,o){ // box = [x0,y0,x1,y1] en pt
 if(!box)return;var h=box[3]-box[1],e=el(d,"div","ab "+(o.cls||""),txt);
 var s="top:"+(box[1]+(o.dy||0))+"pt;font-size:"+(o.size||h*.82)+"pt;height:"+h+"pt;line-height:"+h+"pt;";
 if(o.center)s+="left:"+((box[0]+box[2])/2)+"pt;transform:translateX(-50%);";
 else if(o.rtl)s+="right:"+(o.W-box[2])+"pt;text-align:right;direction:"+(o.ltr?"ltr":"rtl")+";";
 else s+="left:"+box[0]+"pt;"+(o.ltr?"direction:ltr;":"");

 if(o.color)s+="color:"+o.color+";";if(o.ls)s+="letter-spacing:"+o.ls+";";if(o.max)s+="max-width:"+o.max+"pt;overflow:hidden;";
 e.setAttribute("style",s);pg.appendChild(e);return e}
function pad2(n){return("0"+n).slice(-2)}
function fullPage(d,root,o,i){var F=o.full,p=el(d,"div","cp");p.style.backgroundImage="url('"+F.pages[i]+"')";root.appendChild(p);
 F.rows.forEach(function(rw){if(rw.p!==i||rw.w!==o.pwn)return;var r=rw.r;p.appendChild(el(d,"div",null,null,"position:absolute;left:"+r[0]+"pt;top:"+r[1]+"pt;width:"+(r[2]-r[0])+"pt;height:"+(r[3]-r[1])+"pt;background:rgba(243,156,27,.26);box-shadow:inset 0 0 0 1.3pt #F39C1B,0 0 8pt rgba(243,156,27,.55);border-radius:5pt"))});
 var LMn=+o.pwn<=50?3:+o.pwn<=100?2:1,DMS={1:["922","362","140"],2:["738","289","118"],3:["621","286","118"]}[LMn];
 function tok(x){x=x.replace(/\{PW\}/g,o.pw+" W").replace(/\{FL\}(?=[^\s,.;)])/g,"{FL} ").replace(/\{FL\}/g,o.fl||"");
  return x.replace(/\{CCT\}/g,o.cct||"4000 K").replace(/\{IRCN\}/g,o.ircn||"70").replace(/\{DIM\}/g,o.dim||"").replace(/\{LM\}/g,LMn).replace(/\{DL\}/g,DMS[0]).replace(/\{DW\}/g,DMS[1]).replace(/\{DH\}/g,DMS[2]).replace(/\{CCTV\}/g,String(o.cct||"4000 K").replace(/\s*K$/,"")).replace(/\{CCTS\}/g,String(o.cct||"4000 K").split("").join(" ")).replace(/\{DIMA\}/g,String(o.dim||"").replace(/^(gradation|dimmerazione|regulación|التعتيم)\s+/i,"").replace(/\s+dimming$/i,""))}
 function fam(f){return f==="mo"?"Montserrat":f==="pf"?"'Playfair Display'":"Inter"}
 F.it.forEach(function(it){if(it.p!==i||it.k!=="txt")return;var r=it.pr;if(it.pi){var im=el(d,"img",null,null,"position:absolute;left:"+r[0]+"pt;top:"+r[1]+"pt;width:"+(r[2]-r[0])+"pt;height:"+(r[3]-r[1])+"pt");im.src=it.pi;p.appendChild(im)}
  var s="position:absolute;white-space:nowrap;line-height:1;font-size:"+it.sz+"pt;direction:ltr;unicode-bidi:isolate;top:"+(it.bl-.862*it.sz).toFixed(2)+"pt;"+(it.c&&it.cx?"left:"+it.cx+"pt;transform:translateX(-50%);":it.ra?"right:"+(F.w-it.x1)+"pt;":"left:"+it.x0+"pt;"),e=el(d,"div",null,null,s);
  it.segs.forEach(function(g){var c=el(d,"span",null,tok(g.t),"font-family:"+fam(g.f)+",Arial,sans-serif;font-weight:"+g.w+";font-size:"+g.sz+"pt;color:"+g.col+";"+(it.g?"text-shadow:0 0 1.2pt "+g.col+",0 0 3pt "+g.col+";":""));e.appendChild(c)});p.appendChild(e);
  if(it.fit){var fw=e.getBoundingClientRect().width*.75;if(fw>it.fit+.5){e.style.transformOrigin=it.ra?"right":"left";e.style.transform="scaleX("+(it.fit/fw).toFixed(3)+")"}}});
 F.it.forEach(function(it){if(it.p!==i||it.k==="txt"||it.k==="lot"||it.k==="dim"||it.k==="pln")return;var r=it.pr,im=el(d,"img",null,null,"position:absolute;left:"+r[0]+"pt;top:"+r[1]+"pt;width:"+(r[2]-r[0])+"pt;height:"+(r[3]-r[1])+"pt");im.src=it.pi;p.appendChild(im);
  var LM=+o.pwn<=50?3:+o.pwn<=100?2:1,tx=it.k==="ref"?o.ref:it.k==="lnm"?"LOTUS "+LM:it.k==="flx"?(o.fl||""):it.pre+o.pw+" W"+(it.post||""),fm=it.f==="mo"?"Montserrat":it.f==="pf"?"'Playfair Display'":"Inter",
   s="position:absolute;white-space:nowrap;line-height:1;direction:ltr;unicode-bidi:isolate;font-family:"+fm+",Arial,sans-serif;font-weight:"+it.w+";font-size:"+it.sz+"pt;color:"+it.col+";top:"+(it.bl-.862*it.sz).toFixed(2)+"pt;";
  if(it.c)s+="left:"+((it.r[0]+it.r[2])/2)+"pt;transform:translateX(-50%);";else if(it.ra)s+="right:"+(F.w-it.x1)+"pt;";else s+="left:"+it.x0+"pt;";
  if(it.g)s+="text-shadow:0 0 1.2pt "+it.col+",0 0 3pt "+it.col+";";
  var e=el(d,"div",null,tx,s);p.appendChild(e);var mx=(it.r[2]-it.r[0])+(it.k==="ref"?26:60),w=e.getBoundingClientRect().width*.75;if(w>mx)e.style.fontSize=(it.sz*mx/w).toFixed(2)+"pt"});
 /* D-SLS-14 : LOTUS 3 (≤ 50 W) · LOTUS 2 (≤ 100 W) · LOTUS 1 (> 100 W) — seule la photo du modèle choisi */
 if(F.lot){var P=+o.pwn||0,M=P<=50?3:P<=100?2:1;
  F.it.forEach(function(it){if(it.p!==i)return;var r=it.r;
   if(it.k==="lot"){var q=it.pr,a=el(d,"img",null,null,"position:absolute;left:"+q[0]+"pt;top:"+q[1]+"pt;width:"+(q[2]-q[0])+"pt;height:"+(q[3]-q[1])+"pt");a.src=it.pi;p.appendChild(a);
    var b=el(d,"img",null,null,"position:absolute;left:"+r[0]+"pt;top:"+r[1]+"pt;width:"+(r[2]-r[0])+"pt;height:"+(r[3]-r[1])+"pt;object-fit:contain;object-position:50% 50%");b.src=F.lot[M];p.appendChild(b)}
   else if(it.k==="pln"){var q2=it.pr,a2=el(d,"img",null,null,"position:absolute;left:"+q2[0]+"pt;top:"+q2[1]+"pt;width:"+(q2[2]-q2[0])+"pt;height:"+(q2[3]-q2[1])+"pt");a2.src=it.pi;p.appendChild(a2);
    if(F.plan){var b2=el(d,"img",null,null,"position:absolute;left:"+(r[0]+6)+"pt;top:"+(r[1]+4)+"pt;width:"+(r[2]-r[0]-12)+"pt;height:"+(r[3]-r[1]-8)+"pt;object-fit:contain");b2.src=F.plan[M];p.appendChild(b2)}}
   else if(it.k==="dim"){if(it.m===M)p.appendChild(el(d,"div",null,null,"position:absolute;left:"+r[0]+"pt;top:"+r[1]+"pt;width:"+(r[2]-r[0])+"pt;height:"+(r[3]-r[1])+"pt;border-radius:6pt;box-shadow:inset 0 0 0 1.4pt #F39C1B,0 0 10pt rgba(243,156,27,.55)"));
    else p.appendChild(el(d,"div",null,null,"position:absolute;left:"+r[0]+"pt;top:"+r[1]+"pt;width:"+(r[2]-r[0])+"pt;height:"+(r[3]-r[1])+"pt;border-radius:6pt;background:"+(F.light?"rgba(244,245,246,.9)":"rgba(40,44,48,.86)")))}})}
 return p}
window.dslsCatRender=function(d,root,o){
 /* LOTUS V6 : un catalogue par modèle — LOTUS 3 (≤ 50 W) · LOTUS 2 (≤ 100 W) · LOTUS 1 (> 100 W) */
 if(o.full&&o.full.mod){var P0=+o.pwn||0;o.full=o.full.mod[P0<=50?3:P0<=100?2:1]}
 /* catalogue complet : exactement les pages d'origine, dans le même ordre — seuls les paramètres changent */
 if(o.full){var all=[];for(var q=0;q<o.full.n;q++)all.push(fullPage(d,root,o,q));return all}
 var T=o.tpl,W=T.w,rtl=!!T.rtl,A=T.a,B=T.b,pages=[],LT=!!T.light,cW=LT?"#1a1f21":"#fff",cL=LT?"#353a3c":"#e6e9eb",cS=LT?"#3f4447":"#cce6f5";
 function page(img){var p=el(d,"div","cp"+(LT?" lt":""));p.style.backgroundImage="url('"+img+"')";if(rtl)p.setAttribute("dir","rtl");root.appendChild(p);pages.push(p);return p}
 var refTxt=(T.refT||"").split(/LOTUS|D-SLS|DÙSLS/)[0]+o.ref;
 // ---- page A
 var pa=page(o.imgA);
 place(d,pa,A.ref,refTxt,{cls:"mo",color:cW,size:9.4,rtl:rtl,W:W});
 A.kpi.forEach(function(k,i){var v=o.kpi[i];if(!v)return;
  place(d,pa,k[0],v[0],{cls:"mo kv",size:15,rtl:rtl,ltr:1,W:W});
  if(k[1])place(d,pa,rtl?[Math.min(k[1][0],k[0][2]-205),k[1][1],k[1][2],k[1][3]]:[k[1][0],k[1][1],Math.max(k[1][2],k[0][0]+205),k[1][3]],v[1],{cls:"in",color:cL,size:7.6,rtl:rtl,W:W,max:210})});
 // ---- pages B (données calculées + caractéristiques générales), paginées
 function pageB(){var p=page(o.imgB);
  place(d,p,B.ref,refTxt,{cls:"mo",color:cW,size:9.4,rtl:rtl,W:W});
  place(d,p,B.title,o.title,{cls:"mo",color:"#fff",size:12.2,center:true});
  place(d,p,B.sub,o.sub,{cls:"in",color:cL,size:8,center:true,dy:0});
  if(B.hdr)place(d,p,B.hdr,o.hdr,{cls:"in",color:cL,size:6.4,rtl:rtl,W:W});
  if(B.small)place(d,p,B.small,o.small,{cls:"mo",color:cS,size:5.4,rtl:rtl,W:W,ls:"1.6pt"});
  if(B.tab){var t=B.tab,e=el(d,"div","ab mo",o.tab,"left:"+((t[0]+t[2])/2)+"pt;top:"+((t[1]+t[3])/2)+"pt;font-size:5.4pt;color:"+cW+";letter-spacing:1.4pt;transform:translate(-50%,-50%) rotate(-90deg)");p.appendChild(e)}
  var pn=el(d,"div","pn");p.appendChild(pn);return pn}
 var blocks=[{h:o.h1,rows:o.calc,hl:1},{h:o.h2,rows:o.spec}],pn=pageB();
 blocks.forEach(function(b){
  var h=el(d,"h3",null,b.h),bar=el(d,"i"),tb=el(d,"table");pn.appendChild(h);pn.appendChild(bar);pn.appendChild(tb);
  b.rows.forEach(function(r,i){var tr=el(d,"tr",b.hl&&i===0?"hl":null),th=el(d,"th"),td=el(d,"td");th.innerHTML=r[0];td.innerHTML=r[1];if(/^[\d<>≥≤−+ .,]/.test(td.textContent))td.className="ltr";tr.appendChild(th);tr.appendChild(td);tb.appendChild(tr);
   if(pn.scrollHeight>pn.clientHeight+1){tb.removeChild(tr);if(!tb.rows.length){pn.removeChild(h);pn.removeChild(bar);pn.removeChild(tb)}
    pn=pageB();h=el(d,"h3",null,b.h+" (suite)".replace(" (suite)",o.cont||" ›"));bar=el(d,"i");tb=el(d,"table");pn.appendChild(h);pn.appendChild(bar);pn.appendChild(tb);tb.appendChild(tr)}})});
 var nt=el(d,"p","nt",o.note);pn.appendChild(nt);if(pn.scrollHeight>pn.clientHeight+1){pn.removeChild(nt);pn=pageB();pn.appendChild(nt)}
 var N=pages.length;pages.forEach(function(p,i){var b=i===0?A.pg:B.pg,tx=o.full?(i===0?"02":"02."+i)+" / "+pad2(o.full.n):pad2(i+1)+" / "+pad2(N);place(d,p,b,tx,{cls:"mo",color:cW,size:7.2,ltr:1,W:W})});
 if(o.full)for(var k=2;k<o.full.n;k++)fullPage(d,root,o,k);
 return pages};
window.dslsCatCSS=CSS;
}();
