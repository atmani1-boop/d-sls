/* D-SLS — génération du fichier PDF du catalogue / de la fiche, directement dans le navigateur */
!function(){"use strict";
var FONTS='<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Montserrat:wght@500;600;700&family=Playfair+Display:wght@500;600&display=swap" rel="stylesheet">';
/* images converties en data: URL avant la capture → fonds de page toujours présents dans le PDF */
var DU={};function durl(u){if(!u||/^data:/.test(u))return Promise.resolve(u);if(DU[u])return DU[u];
 return DU[u]=fetch(u).then(function(r){if(!r.ok)throw 0;return r.blob()}).then(function(b){return new Promise(function(ok){var f=new FileReader();f.onload=function(){ok(f.result)};f.onerror=function(){ok(u)};f.readAsDataURL(b)})}).catch(function(){return u})}
function inline(d){var j=[];[].forEach.call(d.querySelectorAll(".cp"),function(p){var m=(p.style.backgroundImage||"").match(/url\(["']?(.*?)["']?\)/);if(m)j.push(durl(m[1]).then(function(x){p.style.backgroundImage="url('"+x+"')"}))});
 [].forEach.call(d.querySelectorAll("img"),function(i){j.push(durl(i.src).then(function(x){if(x!==i.src)i.src=x}))});return Promise.all(j)}
/* 2026-12-04 : PDF verrouillé — ouverture et impression libres ; modification, copie et extraction de pages interdites. Mot de passe propriétaire tiré au hasard pour chaque PDF, jamais gardé */
function lock(){var a=new Uint8Array(24),c=window.crypto||window.msCrypto;if(c&&c.getRandomValues)c.getRandomValues(a);else for(var i=0;i<24;i++)a[i]=Math.random()*256|0;var k="";for(var j=0;j<24;j++)k+=(a[j]<16?"0":"")+a[j].toString(16);return{userPassword:"",ownerPassword:k,userPermissions:["print"]}}
function wait(ms){return new Promise(function(r){setTimeout(r,ms)})}
/* iPhone / iPad / Safari (WebKit) : les images d'une page n'apparaissent qu'à partir de la 2e ou 3e capture → captures répétées, on garde la dernière */
var UA=navigator.userAgent||"",WK=/iPad|iPhone|iPod/.test(UA)||(/Macintosh/.test(UA)&&navigator.maxTouchPoints>1)||(/Safari/.test(UA)&&!/Chrome|Chromium|CriOS|Edg|OPR|Android/.test(UA));
function shot(f,n){if(!WK)return f();var k=0;function go(){return f().then(function(r){return ++k<n?wait(150).then(go):r})}return go()}
function imgs(d){var u=[].map.call(d.querySelectorAll(".cp"),function(p){var m=(p.style.backgroundImage||"").match(/url\(["']?(.*?)["']?\)/);return m?m[1]:""}).filter(Boolean)
  .concat([].map.call(d.querySelectorAll("img"),function(i){return i.src}));
 return Promise.all(u.map(function(s){return new Promise(function(r){var i=new Image();i.onload=i.onerror=r;i.src=s})}))}
/* o = {cat: options du catalogue | null, fb: HTML de la fiche simple | null, libs:[html-to-image, jspdf], lang, prog(n,N)} */
window.dslsCatPdf=function(o){
 var fr=document.createElement("iframe");fr.setAttribute("aria-hidden","true");fr.tabIndex=-1;
 fr.style.cssText="position:fixed;left:-14000px;top:0;width:1100px;height:1600px;border:0;opacity:0;pointer-events:none";
 document.body.appendChild(fr);var d=fr.contentDocument,w=fr.contentWindow,done=function(){setTimeout(function(){fr.remove()},50)};
 d.open();d.write(o.cat?'<!doctype html><html lang="'+(o.lang||"fr")+'"><head><meta charset="utf-8">'+FONTS+'<style>'+window.dslsCatCSS+'.cp{margin:0!important;box-shadow:none!important}</style></head><body></body></html>':o.fb);d.close();
 function load(u){return new Promise(function(r,j){var s=d.createElement("script");s.src=u;s.onload=r;s.onerror=function(){j(new Error("lib"))};d.head.appendChild(s)})}
 function fonts(){var n=0;return new Promise(function(r){(function chk(){var l=d.querySelector("link[rel=stylesheet]");if(l&&!l.sheet&&n++<40)return setTimeout(chk,100);r()})()}).then(function(){
  var fs=d.fonts;if(!fs||!fs.load)return;return Promise.all(["700 12px Montserrat","600 12px Montserrat","400 8px Inter","600 8px Inter","700 8px Inter","500 12px 'Playfair Display'"].map(function(x){return fs.load(x).catch(function(){})}))})}
 return o.libs.reduce(function(p,u){return p.then(function(){return load(u)})},Promise.resolve()).then(fonts).then(function(){
  if(o.cat)window.dslsCatRender(d,d.body,o.cat);else{d.body.style.width="794px";d.body.style.padding="44px 50px";d.body.style.boxSizing="border-box";d.body.style.background="#fff"}
  return inline(d)}).then(function(){return imgs(d)}).then(function(){return wait(250)}).then(function(){
  var H=w.htmlToImage,pdf=new w.jspdf.jsPDF({unit:"mm",format:"a4",compress:true,encryption:lock()});
  return H.getFontEmbedCSS(d.body).catch(function(){return""}).then(function(css){
   var Q={hd:[.93,2.3],wb:[.72,1.15],bl:[.86,1.6]}[o.q]||[.86,1.6],opt={quality:Q[0],pixelRatio:Q[1],fontEmbedCSS:css,skipAutoScale:true};
   if(o.cat){var P=[].slice.call(d.querySelectorAll(".cp")),N=P.length;
    return P.reduce(function(p,pg,i){return p.then(function(){o.prog&&o.prog(i+1,N);
      return shot(function(){return H.toJpeg(pg,Object.assign({backgroundColor:"#2a2d30"},opt))},i?2:3).then(function(u){if(i)pdf.addPage();pdf.addImage(u,"JPEG",0,0,210,297,undefined,"FAST")})})},Promise.resolve())}
   o.prog&&o.prog(1,1);
   return shot(function(){return H.toCanvas(d.body,Object.assign({backgroundColor:"#ffffff"},opt))},3).then(function(c){
    var ph=Math.round(c.width*297/210),y=0,k=0;
    while(y<c.height){var s=d.createElement("canvas");s.width=c.width;s.height=ph;var g=s.getContext("2d");g.fillStyle="#fff";g.fillRect(0,0,s.width,ph);g.drawImage(c,0,-y);
     if(k++)pdf.addPage();pdf.addImage(s.toDataURL("image/jpeg",.88),"JPEG",0,0,210,297,undefined,"FAST");y+=ph}})})
   .then(function(){var b=pdf.output("blob");done();return b})}).catch(function(e){done();throw e})};
}();
