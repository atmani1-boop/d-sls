/* D-SLS — langue affichée : celle choisie par le visiteur (dsls_ui_lang), même sur les pages qui n'existent qu'en français */
window.__dslsLg=function(){var R=/^(fr|it|en|es|ar)$/,m=/^\/(fr|it|en|es|ar)\//.exec(location.pathname),p=m&&m[1],s=null;if(p&&p!=="fr")return p;try{s=localStorage.getItem("dsls_ui_lang")}catch(e){}if(R.test(s||""))return s;var h=(document.documentElement.lang||"").slice(0,2);return R.test(h)?h:(p||"fr")};
/* CMS TALQ fluide (2026-11-01) : les retouches (couleurs, 3D, marges, ajustement à l'écran) s'appliquent juste avant l'affichage de chaque image, dès que la page change, au lieu d'attendre la minuterie : plus de clignotement ni de saut. Les animations continues (ligne de balayage, aiguilles) ne relancent rien. */
(function () { var H = [], seen = []; window.__dsHook = function (f) { if (H.indexOf(f) < 0) H.push(f); };
  function quiet(t) { if (t.__dsQ !== undefined) return t.__dsQ; var q = false; try { q = (t.classList && t.classList.contains('h-px') && t.classList.contains('fixed')) || (t.style && t.style.transformOrigin !== '' && /rotate/.test(t.style.transform)) || !!(t.closest && t.closest('#dsTip,.vmtr')); } catch (e) {} t.__dsQ = q; return q; }
  function attach(d) { if (seen.indexOf(d) >= 0) return; seen.push(d); if (seen.length > 12) seen.shift(); var pend = false, mo, w = d.defaultView;
    function go() { pend = false; for (var i = 0; i < H.length; i++) { try { H[i](); } catch (e) {} }
      /* changement de page : fondu très court (0,17 s) au lieu d'un remplacement brusque */ try { var pa = w.location.pathname; if (d.__dsP && d.__dsP !== pa) { var mn = d.querySelector('main'); if (mn && mn.animate && !w.matchMedia('(prefers-reduced-motion: reduce)').matches) mn.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 170, easing: 'ease-out' }); } d.__dsP = pa; } catch (e) {}
      if (mo) mo.takeRecords(); }
    mo = new MutationObserver(function (ms) { if (pend) return; for (var i = 0; i < ms.length; i++) { var m = ms[i]; if (m.type === 'attributes' && m.target.nodeType === 1 && quiet(m.target)) continue; pend = true; (w || window).requestAnimationFrame(go); return; } });
    mo.observe(d.documentElement, { subtree: true, childList: true, attributes: true, attributeFilter: ['style', 'class'] }); }
  setInterval(function () { var f = document.querySelectorAll('#dsPlat iframe'); for (var i = 0; i < f.length; i++) { try { var d = f[i].contentDocument; if (d && d.documentElement && /^\/lidarmesh\//.test(d.defaultView.location.pathname)) { attach(d); pre(d); } } catch (e) {} } }, 250);
  /* PC : quelques secondes après l'ouverture de la CMS TALQ, toutes ses pages sont téléchargées en arrière-plan → chaque changement de page est immédiat */
  var PRE = 0; function pre(d) { if (PRE || (window.innerWidth || 0) < 1024) return; var cn = navigator.connection; if (cn && (cn.saveData || /2g|3g/.test(cn.effectiveType || ''))) return; PRE = 1;
    setTimeout(function () { var sc = [].filter.call(d.querySelectorAll('script[src]'), function (s) { return /\/assets\/index-[^/]+\.js/.test(s.src); })[0]; if (!sc) { PRE = 0; return; }
      fetch(sc.src, { credentials: 'same-origin' }).then(function (r) { return r.text(); }).then(function (t) { var L = [], m, re = /assets\/([A-Za-z0-9_.-]+-v\d+\.js)/g; while ((m = re.exec(t))) if (L.indexOf(m[1]) < 0) L.push(m[1]);
        var base = sc.src.replace(/[^/]+$/, ''), i = 0; (function batch() { setTimeout(function () { for (var k = 0; k < 10 && i < L.length; k++, i++) { var l = d.createElement('link'); l.rel = 'modulepreload'; l.href = base + L[i]; d.head.appendChild(l); } if (i < L.length) setTimeout(batch, 150); }, 0); })(); }).catch(function () { PRE = 0; }); }, 3500); } })();
function __flash(o){var c=o.closest&&o.closest(".catv-card,.card,.tile,section")||o;c.classList.remove("t50-flash");void c.offsetWidth;c.classList.add("t50-flash");setTimeout(function(){c.classList.remove("t50-flash")},2400)}
!function(){"use strict";var e=window.matchMedia("(prefers-reduced-motion: reduce)").matches,t=document.querySelector(".burger"),n=document.querySelector(".menu");function o(e){document.documentElement.setAttribute("data-theme",e);try{localStorage.setItem("dsls-theme",e)}catch(e){}}function r(e,t){return window.__TITLES?location.href.split("#")[0].split("?")[0]+t+"#"+(document.documentElement.lang||"fr")+"/"+e:e+t}function i(){var e=document.querySelector("#search-data");if(e){var t=JSON.parse(e.textContent),n=document.getElementById("searchmodal");n||((n=document.createElement("div")).id="searchmodal",n.className="modal-bg",n.innerHTML='<div class="modal search"><input id="s-in" type="search" autocomplete="off"><ul id="s-res"></ul></div>',document.body.appendChild(n),n.addEventListener("click",function(e){e.target===n&&n.classList.remove("on")}));var o=n.querySelector("#s-in"),r=n.querySelector("#s-res");o.placeholder=t.ph,o.value="",o.oninput=function(){a(o.value)},o.onkeydown=function(e){var t=[].slice.call(r.querySelectorAll("li:not(.empty)")),o=-1;if(t.forEach(function(e,t){e.classList.contains("sel")&&(o=t)}),"ArrowDown"===e.key||"ArrowUp"===e.key)e.preventDefault(),o>=0&&t[o].classList.remove("sel"),t[o=(o+("ArrowDown"===e.key?1:-1)+t.length)%Math.max(1,t.length)]&&t[o].classList.add("sel");else if("Enter"===e.key){var i=r.querySelector("li.sel a");i&&i.click()}else"Escape"===e.key&&n.classList.remove("on")},a(""),n.classList.add("on"),setTimeout(function(){o.focus()},60)}function i(e){return(e||"").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"")}function a(e){var o=i(e),a=t.items.filter(function(e){return!o||i(e.t+" "+(e.s||"")).indexOf(o)>=0}).slice(0,8);r.innerHTML=a.length?a.map(function(e,t){return"<li"+(0===t?' class="sel"':"")+'><a href="'+e.u+'"><b>'+e.t+"</b><small>"+(e.s||"")+"</small></a></li>"}).join(""):'<li class="empty">'+t.empty+"</li>",r.querySelectorAll("a").forEach(function(e){e.addEventListener("click",function(){n.classList.remove("on")})})}}t&&n&&(t.addEventListener("click",function(){n.classList.toggle("open"),t.setAttribute("aria-expanded",n.classList.contains("open"))}),n.addEventListener("click",function(e){e.target.closest("a")&&!e.defaultPrevented&&n.classList.remove("open")})),window.__init=function(t){t=t||document,function(){if(window.__thmInit)return;window.__thmInit=1;var e=null;try{e=localStorage.getItem("dsls-theme")}catch(e){}var t=(new Date).getHours();o(e||(t>=19||t<7?"night":"day")),document.addEventListener("click",function(e){e.target.closest(".theme-btn")&&o("day"===document.documentElement.getAttribute("data-theme")?"night":"day")})}(),function(){if(window.__torchInit)return;window.__torchInit=1;var t=document.createElement("div");t.id="torch",document.body.appendChild(t);var n=innerWidth/2,o=.35*innerHeight,r=n,i=o,a=0;function c(e){var t=e.touches?e.touches[0]:e;n=t.clientX,o=t.clientY,a||(a=requestAnimationFrame(l))}function l(){a=0,r+=(n-r)*(e?1:.22),i+=(o-i)*(e?1:.22),t.style.setProperty("--tx",r+"px"),t.style.setProperty("--ty",i+"px"),Math.abs(n-r)+Math.abs(o-i)>.5&&(a=requestAnimationFrame(l))}addEventListener("pointermove",c,{passive:!0}),addEventListener("touchmove",c,{passive:!0}),t.style.setProperty("--tx",r+"px"),t.style.setProperty("--ty",i+"px")}(),function(){if(window.__plInit)return;window.__plInit=1;var t=document.getElementById("preloader");if(!t)return;function n(){t.classList.add("gone"),setTimeout(function(){t.style.display="none"},700)}if(e)return void n();var o=performance.now();function r(){var e=Math.max(0,1100-(performance.now()-o));setTimeout(n,e)}"complete"===document.readyState?r():window.addEventListener("load",r);setTimeout(n,2600)}(),function(){if(window.__curInit)return;if(window.__curInit=1,e||window.matchMedia("(hover:none)").matches)return;var t=document.createElement("div");t.id="cursor-dot";var n=document.createElement("div");n.id="cursor-ring",document.body.appendChild(t),document.body.appendChild(n);var o=innerWidth/2,r=innerHeight/2,i=o,a=r;function c(){i+=.18*(o-i),a+=.18*(r-a),n.style.transform="translate("+i+"px,"+a+"px)",requestAnimationFrame(c)}addEventListener("pointermove",function(e){o=e.clientX,r=e.clientY,t.style.transform="translate("+o+"px,"+r+"px)"},{passive:!0}),c(),document.addEventListener("mouseover",function(e){e.target.closest("a,button,.fam-tile,.card,.tile,input,select,textarea,.rail-item,.chipbtn")?n.classList.add("big"):n.classList.remove("big")}),document.addEventListener("mousedown",function(){n.classList.add("down")}),document.addEventListener("mouseup",function(){n.classList.remove("down")})}(),function(t){t.querySelectorAll(".fam-tile,.card,.tile,.cat-card,.post").forEach(function(t){t.__tilt||e||(t.__tilt=1,t.addEventListener("pointermove",function(e){var n=t.getBoundingClientRect(),o=(e.clientX-n.left)/n.width-.5,r=(e.clientY-n.top)/n.height-.5;t.style.transform="perspective(800px) rotateY("+(5*o).toFixed(2)+"deg) rotateX("+(5*-r).toFixed(2)+"deg) translateY(-4px)"}),t.addEventListener("pointerleave",function(){t.style.transform=""}))})}(t),function(t){var n=t.querySelector("#livemap");if(!n)return;if(!e){var o=n.closest(".hero-visual");o&&o.classList.add("lit")}}(t),t.querySelectorAll(".subnav a[href^='#']").forEach(function(e){e.__s||(e.__s=1,e.addEventListener("click",function(n){var o=e.getAttribute("href").slice(1),r=document.getElementById(o);if(r){n.preventDefault(),r.querySelectorAll(".reveal").forEach(function(e){e.classList.add("in")}),r.classList.contains("reveal")&&r.classList.add("in");var i=(document.querySelector(".subnav")||{offsetHeight:0}).offsetHeight+12,a=r.getBoundingClientRect().top+window.pageYOffset-i;window.scrollTo({top:a,behavior:"smooth"}),t.querySelectorAll(".subnav a").forEach(function(t){t.classList.toggle("active",t===e)})}}))}),function(){var e=window.matchMedia("(min-width:1081px)"),t=document.querySelectorAll(".menu-disano>li"),n=null;function o(e){t.forEach(function(t){t!==e&&t.classList.remove("open")})}t.forEach(function(t){!t.__dyn&&t.querySelector(".drop,.megamenu")&&(t.__dyn=1,t.addEventListener("mouseenter",function(){e.matches&&(clearTimeout(n),o(t),t.classList.add("open"))}),t.addEventListener("mouseleave",function(){e.matches&&(clearTimeout(n),n=setTimeout(function(){t.classList.remove("open")},180))}),t.querySelector("a.mlink").addEventListener("click",function(){e.matches&&o(null)}))}),document.addEventListener("click",function(t){e.matches&&!t.target.closest(".menu-disano")&&o(null)}),window.addEventListener("scroll",function(){e.matches&&o(null)},{passive:!0}),document.addEventListener("keydown",function(e){"Escape"===e.key&&o(null)})}(),document.__supmv||(document.__supmv=1,document.addEventListener("mousemove",function(e){document.querySelectorAll(".menu-disano>li.suppress").forEach(function(t){var n=t.getBoundingClientRect();e.clientX>=n.left&&e.clientX<=n.right&&e.clientY>=n.top&&e.clientY<=n.bottom||t.classList.remove("suppress")})},{passive:!0})),document.querySelectorAll(".menu-disano>li").forEach(function(e){if(!e.__dyn){e.__dyn=1,e.addEventListener("click",function(t){t.target.closest("a")&&(window.matchMedia("(max-width:1080px)").matches||e.classList.add("suppress"))});var t=e.querySelector(".drop,.megamenu");t&&t.addEventListener("click",function(t){t.target.closest("a")&&e.classList.add("suppress")})}}),t.querySelectorAll(".pcat").forEach(function(e){e.__c||(e.__c=1,e.addEventListener("click",function(){var n=e.getAttribute("data-cat");t.querySelectorAll(".pcat").forEach(function(t){t.classList.toggle("active",t===e)}),t.querySelectorAll(".prod-tile").forEach(function(e){e.classList.toggle("hide","all"!==n&&e.getAttribute("data-cat")!==n)})}))});var n=t.querySelector("#cat-bar");if(n&&!n.__c){function N(e){n.querySelectorAll(".cat-chip").forEach(function(t){t.classList.toggle("active",t.getAttribute("data-cat")===e)});var o=0;t.querySelectorAll(".prod-tile").forEach(function(t){var n="all"===e||(","+t.getAttribute("data-cats")+",").indexOf(","+e+",")>=0;t.classList.toggle("hide",!n),n&&o++});var r=t.querySelector("#prod-empty");r&&(r.hidden=o>0),"all"!==e&&history.replaceState(null,"","#c="+e)}n.__c=1,n.querySelectorAll(".cat-chip").forEach(function(e){e.addEventListener("click",function(){N(e.getAttribute("data-cat")),e.scrollIntoView({inline:"center",block:"nearest",behavior:"smooth"})})}),(q=location.hash.match(/#c=(\d+)/))&&N(q[1])}var c=t.querySelector("#prod-data");if(c&&!c.__p){c.__p=1;var h=JSON.parse(c.textContent),p=h.ui,w=document.getElementById("flip"),y=document.getElementById("pdfm"),g=null,_="FR",E=1,L=w.querySelector(".flip-stage"),b=w.querySelector("#flip-count");function O(e){return h.items.find(function(t){return t.id===e})}function z(e){w.querySelector("#flip-langs").innerHTML=h.langs.map(function(t){var n=e.indexOf(t[0])>=0;return'<button class="lang-tab'+(t[0]===_?" active":"")+(n?"":" soon")+'" type="button" data-l="'+t[0]+'"'+(n?"":" disabled")+">"+t[1]+"</button>"}).join(""),w.querySelectorAll("#flip-langs .lang-tab").forEach(function(e){e.addEventListener("click",function(){_=e.getAttribute("data-l"),w.querySelectorAll("#flip-langs .lang-tab").forEach(function(t){t.classList.toggle("active",t===e)}),B()})})}function P(){var e=L.querySelectorAll(".vpage"),t=new IntersectionObserver(function(e){e.forEach(function(e){e.isIntersecting&&(b.textContent=p.page+" "+e.target.getAttribute("data-n")+" "+p.of+" "+E,e.target.__load&&e.target.__load())})},{root:L,threshold:.5});e.forEach(function(e){t.observe(e)}),w.__io=t}function B(){if(w.__io&&w.__io.disconnect(),L.innerHTML="",L.scrollTop=0,window.__SINGLE_FLIP)R();else{E=g.langs[_];for(var e=document.createDocumentFragment(),t=[],n=1;n<=E;n++){var o=document.createElement("div");o.className="vpage loading",o.setAttribute("data-n",n);var r=document.createElement("img");r.alt="",r.decoding="async",o.appendChild(r),e.appendChild(o),t.push([o,r,n])}L.appendChild(e),b.textContent=p.page+" 1 "+p.of+" "+E,function e(n){if(!(n>=t.length||w.hidden)){var o,r=t[n][0],i=t[n][1];i.onload=function(){r.classList.remove("loading"),e(n+1)},i.onerror=function(){e(n+1)},i.src=h.base+g.rad+"_"+_+"/p-"+(o=t[n][2],(E>99?("000"+o).slice(-3):("00"+o).slice(-2))+".webp?hq=4")}}(0),P()}}function D(e){for(var t=atob(e.split(",")[1]),n=new Uint8Array(t.length),o=0;o<t.length;o++)n[o]=t.charCodeAt(o);return n}function R(){b.textContent="…",(window.pdfjsLib?Promise.resolve():new Promise(function(e,t){var n=document.createElement("script");n.src="https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js",n.onload=function(){window.pdfjsLib.GlobalWorkerOptions.workerSrc="https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js",e()},n.onerror=t,document.head.appendChild(n)})).then(function(){return window.pdfjsLib.getDocument({data:D(window.__CATS[g.rad+"_"+_+"_WEB.pdf"])}).promise}).then(function(e){E=e.numPages;for(var t=Math.min(L.clientWidth-24,900),n=window.devicePixelRatio||1,o=1;o<=E;o++)(function(e){var n=document.createElement("div");n.className="vpage",n.setAttribute("data-n",e);var o=document.createElement("canvas");n.appendChild(o),n.style.minHeight=1.414*t+"px",n.__load=null,L.appendChild(n)})(o);b.textContent=p.page+" 1 "+p.of+" "+E,P();var r=[].slice.call(L.querySelectorAll(".vpage"));r.forEach(function(e){e.classList.add("loading")}),function o(i){if(!(i>=r.length||w.hidden)){var a=r[i];a.__done?o(i+1):(a.__done=1,e.getPage(i+1).then(function(e){var o=a.querySelector("canvas"),r=e.getViewport({scale:1}),i=t/r.width,c=e.getViewport({scale:i*n});return o.width=c.width,o.height=c.height,o.style.width=t+"px",o.style.height=c.height/n+"px",a.style.minHeight="",e.render({canvasContext:o.getContext("2d"),viewport:c}).promise}).then(function(){a.classList.remove("loading"),setTimeout(function(){o(i+1)},10)}).catch(function(){o(i+1)}))}}(0)}).catch(function(){Y(g.id)})}function W(e,t){if(g=O(e)){var n=window.__SINGLE_FLIP?h.langs.map(function(e){return e[0]}).filter(function(e){return window.__CATS&&window.__CATS[g.rad+"_"+e+"_WEB.pdf"]}):Object.keys(g.langs);n.length?(_=t&&n.indexOf(t)>=0?t:n.indexOf("FR")>=0?"FR":n[0],w.querySelector("#flip-name").textContent=g.name,w.querySelector("#flip-ref").textContent=g.ref,z(n),w.hidden=!1,document.body.style.overflow="hidden",B(),history.replaceState(null,"","#p="+e+"&l="+_)):Y(e)}}function K(){w.hidden=!0,document.body.style.overflow="",w.__io&&w.__io.disconnect(),L.innerHTML=""}function Y(e){var t=O(e);t&&(y.querySelector("#pdfm-name").textContent=t.name+" · "+t.ref,y.querySelector("#pdfm-grid").innerHTML=h.langs.map(function(e){var n=t.pdfs[e[0]]||[];return'<div class="pdf-lang"><b>'+e[1]+"</b>"+(n.length?n.map(function(n){var o=t.rad+"_"+e[0]+"_"+n+".pdf";return window.__CATS&&window.__CATS[o]?'<a href="#" data-doc="'+o+'" download="'+o+'">'+h.varlabels[n]+"</a>":'<a href="'+h.docs+o+'" download>'+h.varlabels[n]+"</a>"}).join(""):'<span class="soon">'+p.nolang+"</span>")+"</div>"}).join(""),y.hidden=!1)}t.querySelectorAll("[data-open]").forEach(function(e){e.addEventListener("click",function(t){t.stopPropagation(),W(e.getAttribute("data-open"))})}),t.querySelectorAll("[data-pdf]").forEach(function(e){e.addEventListener("click",function(t){t.stopPropagation(),t.preventDefault(),Y(e.getAttribute("data-pdf"))})}),w.querySelector(".flip-back").addEventListener("click",K),w.querySelector(".flip-close").addEventListener("click",K),w.querySelector(".flip-pdf").addEventListener("click",function(){Y(g.id)}),document.addEventListener("keydown",function(e){w.hidden||"Escape"!==e.key||(K(),y.hidden=!0)}),y.addEventListener("click",function(e){(e.target===y||e.target.hasAttribute("data-close"))&&(y.hidden=!0)});var S=location.hash.match(/#p=([a-z0-9_-]+)(?:&l=([A-Z]{2}))?/);S&&O(S[1])&&W(S[1],S[2])}var q,A=window.matchMedia("(max-width:1080px)");document.querySelectorAll(".menu-disano>li>a.mlink").forEach(function(e){e.__acc||(e.__acc=1,e.addEventListener("click",function(t){if(A.matches){var n=e.parentNode;if(n.classList.contains("open")&&t.target.closest("i")){t.preventDefault();t.stopPropagation();n.classList.remove("open");return}n.querySelector(".megamenu,.drop")&&(n.classList.contains("open")||(t.preventDefault(),document.querySelectorAll(".menu-disano>li.open").forEach(function(e){e!==n&&e.classList.remove("open")}),n.classList.add("open")))}}))}),(q=document.querySelector(".menu-close"))&&!q.__c&&(q.__c=1,q.addEventListener("click",function(){var b=this;b.classList.add("off");setTimeout(function(){document.querySelector(".menu").classList.remove("open");var e=document.querySelector(".burger");e&&e.setAttribute("aria-expanded","false");setTimeout(function(){b.classList.remove("off")},300)},280)})),window.__initNFC&&window.__initNFC(t);var x=t.querySelector(".hero-slider");if(x&&!x.__s){x.__s=1;var k,C=x.querySelectorAll(".slide"),M=x.querySelectorAll(".sdot");g=0;function V(e){g=(e+C.length)%C.length,C.forEach(function(e,t){e.classList.toggle("on",t===g)}),M.forEach(function(e,t){e.classList.toggle("on",t===g)})}function X(){clearInterval(k),e||(k=setInterval(function(){V(g+1)},6e3))}M.forEach(function(e){e.addEventListener("click",function(){V(+e.getAttribute("data-i")),X()})}),X()}t.querySelectorAll(".lang-tab").forEach(function(e){e.__lt||(e.__lt=1,e.addEventListener("click",function(){var t=e.closest(".catv-card"),n=e.getAttribute("data-lang");t.querySelectorAll(".lang-tab").forEach(function(t){t.classList.toggle("active",t===e)}),t.querySelectorAll(".lang-panel").forEach(function(e){e.hidden=e.getAttribute("data-lang")!==n})}))}),t.querySelectorAll("[data-wechat]").forEach(function(e){e.__wc||(e.__wc=1,e.addEventListener("click",function(){var t=e.getAttribute("data-wechat"),n=document.getElementById("wechat-modal");n||((n=document.createElement("div")).id="wechat-modal",n.className="wechat-modal",n.innerHTML='<div class="wechat-box"><h4>WeChat</h4><p>'+({fr:"Scannez pour ouvrir le catalogue",it:"Scansiona per aprire il catalogo",en:"Scan to open the catalogue",ar:"امسح لفتح الكتالوج"}[document.documentElement.lang]||"Scan")+'</p><div class="qr"></div><button class="wc-close">OK</button></div>',document.body.appendChild(n),n.addEventListener("click",function(e){e.target!==n&&"wc-close"!==e.target.className||n.classList.remove("on")}));var o=n.querySelector(".qr");function r(){new QRCode(o,{text:t,width:200,height:200,colorDark:"#0E1520",colorLight:"#fff"}),n.classList.add("on")}if(o.innerHTML="",window.QRCode)r();else{var i=document.createElement("script");i.src="https://cdnjs.cloudflare.com/ajax/libs/qrcodejs/1.0.0/qrcode.min.js",i.onload=r,document.head.appendChild(i)}}))}),t.querySelectorAll("[data-count-to]").forEach(function(t){var n=t.getAttribute("data-count-to"),o=parseFloat(String(n).replace(/[^0-9.-]/g,""));if(isNaN(o))t.textContent=n;else{var r=0===String(n).indexOf("-")||0===String(n).indexOf("−");if(e)t.textContent=n;else{var i=new IntersectionObserver(function(e){e.forEach(function(e){if(e.isIntersecting){i.disconnect();var a=performance.now();!function e(i){var c=Math.min(1,(i-a)/1600),l=1-Math.pow(1-c,3),s=Math.round(Math.abs(o)*l).toLocaleString("ar"===document.documentElement.lang?"ar-MA":document.documentElement.lang);t.textContent=(r?"−":"")+s,c<1?requestAnimationFrame(e):t.textContent=n}(a)}})},{threshold:.4});i.observe(t)}}});var T=document.querySelector("[data-loader]");if(T&&!T.textContent){T.textContent={fr:"Chargement",it:"Caricamento",en:"Loading",ar:"جارٍ التحميل"}[document.documentElement.lang]||"D-SLS"}var I=document.querySelector(".rail-toggle"),F=document.querySelector(".rail");I&&F&&!I.__b&&(I.__b=1,I.addEventListener("click",function(){F.classList.toggle("open")}),F.querySelectorAll(".rail-item").forEach(function(e){e.addEventListener("click",function(){F.classList.remove("open")})}));var j="IntersectionObserver"in window?new IntersectionObserver(function(e){e.forEach(function(e){e.isIntersecting&&(e.target.classList.add("in"),j.unobserve(e.target))})},{threshold:.12}):null;t.querySelectorAll(".reveal").forEach(function(e){e.classList.remove("in"),j?j.observe(e):e.classList.add("in")}),t.querySelectorAll("[data-count]").forEach(function(t){var n=parseFloat(t.getAttribute("data-count"));if(e)t.textContent=Math.round(n);else{var o=new IntersectionObserver(function(e){e.forEach(function(e){if(e.isIntersecting){o.disconnect();var r=performance.now();!function e(o){var i=Math.min(1,(o-r)/1400),a=1-Math.pow(1-i,3);t.textContent=Math.round(n*a),i<1&&requestAnimationFrame(e)}(r)}})},{threshold:.4});o.observe(t)}}),t.querySelectorAll("[data-lotus]").forEach(function(e){e.addEventListener("click",function(){t.querySelectorAll("[data-lotus]").forEach(function(e){e.classList.remove("active")}),e.classList.add("active"),t.querySelectorAll("[data-mode]").forEach(function(t){t.hidden=t.getAttribute("data-mode")!==e.getAttribute("data-lotus")})})});/* formulaire de contact : envoi en arrière-plan vers contact.php, message affiché sur la page (succès ou erreur) */var H=t.querySelector("#contact-form");H&&!H.__cf&&(H.__cf=1)&&H.addEventListener("submit",function(e){e.preventDefault();var n=t.querySelector(".form-ok"),q=t.querySelector(".form-err"),b=H.querySelector("button[type=submit]");function s(o,k){o&&(o.style.display=k?"block":"none")}s(n,0),s(q,0);if("file:"===location.protocol||"blob:"===location.protocol||""===location.hostname||"localhost"===location.hostname){s(n,1),H.reset();return}b&&(b.disabled=!0);fetch(H.action,{method:"POST",body:new FormData(H),headers:{Accept:"application/json"},credentials:"same-origin"}).then(function(r){return r.json().catch(function(){return{ok:!1}})}).then(function(j){j&&j.ok?(s(n,1),H.reset(),n&&n.scrollIntoView&&n.scrollIntoView({block:"nearest"})):s(q,1)},function(){s(q,1)}).then(function(){b&&(b.disabled=!1)})}),t.querySelectorAll(".garc[data-arc]").forEach(function(t){var n=parseFloat(t.getAttribute("data-arc")),o=2*Math.PI*50;if(e)t.setAttribute("stroke-dasharray",n+" "+(o-n));else{t.setAttribute("stroke-dasharray","0 "+o),t.style.transition="stroke-dasharray 1.1s ease";var r=new IntersectionObserver(function(e){e.forEach(function(e){e.isIntersecting&&(r.disconnect(),requestAnimationFrame(function(){t.setAttribute("stroke-dasharray",n+" "+(o-n))}))})},{threshold:.4});r.observe(t)}}),function(t){var n=t.querySelector("#livemap");if(cancelAnimationFrame(d),!n)return;var o=n.querySelector("#lmCar"),r=n.querySelector("#lmPed"),i=n.querySelector("#lmHalo"),a=n.querySelector("#lmPool"),c=n.querySelector("#lmTag");if(!o)return;if(e)return i.setAttribute("opacity",".45"),a.setAttribute("opacity",".3"),void(c.textContent="LIDAR · ONLINE");var l=performance.now();function s(e){return 342-e/560*42}function u(e){var t=(e-l)/1e3,n=95*t%700-70,f=560-22*t%680+60;o.setAttribute("transform","translate("+n+","+(s(Math.max(0,Math.min(560,n)))-8)+")"),r.setAttribute("transform","translate("+f+","+(s(Math.max(0,Math.min(560,f)))+13)+")");var m=Math.abs(n-258),v=Math.abs(f-258),h="day"===document.documentElement.getAttribute("data-theme"),p=Math.max(0,1-Math.min(m,v)/170),w=h?0:.14+.55*p;i.setAttribute("opacity",w.toFixed(3)),a.setAttribute("opacity",(h?.04:.1+.35*p).toFixed(3));var y=m<=v?{d:m,l:"VEH"}:{d:v,l:"PED"};c.textContent=h?"SOLAR · CHARGE 96%":y.d<170?y.l+" · "+Math.round(y.d/4)+" m · 100%":"LIDAR · SCAN · 10%",d=requestAnimationFrame(u)}d=requestAnimationFrame(u)}(t),function(t){var n=t.querySelector("#scrolly");if(window.__scEl=n||null,!n)return;var o=n.querySelector("#scSky"),r=n.querySelector("#scSun"),i=n.querySelector("#scStars"),a=n.querySelector("#scHalo"),c=n.querySelector("#scPool"),l=n.querySelector("#scCar"),s=n.querySelector("#scKpi"),d=n.querySelectorAll(".sc-cap");function f(e,t,n){return e<t?t:e>n?n:e}function m(e,t,n){return f((e-t)/(n-t),0,1)}function v(){var t=n.getBoundingClientRect(),u=t.height-innerHeight,v=u>0?f(-t.top/u,0,1):1;e&&(v=1);var h=m(v,0,.35),p=m(v,.25,.55),w=m(v,.5,.85),y=m(v,.82,1);o.style.opacity=h,r.setAttribute("transform","translate(0,"+150*h+")"),r.style.opacity=1-p,i.style.opacity=p;var g=760*w-120;l.setAttribute("transform","translate("+g+",0)");var _=Math.max(0,1-Math.abs(g-300)/180),E=.16*p;a.setAttribute("opacity",(E+.5*_*p).toFixed(3)),c.setAttribute("opacity",(.08*p+.3*_*p).toFixed(3)),s.style.opacity=y,s.style.transform="translateY("+24*(1-y)+"px)",d.forEach(function(e,t){var n=0===t&&v<.38||1===t&&v>=.38&&v<.62||2===t&&v>=.62;e.classList.toggle("on",n)})}window.__scBound||(window.__scBound=1,addEventListener("scroll",function(){window.__scEl&&requestAnimationFrame(function(){window.__scEl&&u()})},{passive:!0}),addEventListener("resize",function(){window.__scEl&&u()}));window.__scTick=v,v()}(t),function(t){var n=t.querySelector("#ctrlroom");if(cancelAnimationFrame(f),clearInterval(m),!n)return;var o=JSON.parse(t.querySelector("#sup-data").textContent),r=n.querySelector("svg"),i=[70,230,390,550,150,470],a=[120,120,120,120,268,268],c=i.map(function(e,t){return r.querySelector("#sh"+t)}),l=i.map(function(e,t){return r.querySelector("#sp"+t)}),s=[{el:r.querySelector("#sm0"),y:150,v:120,x:-60},{el:r.querySelector("#sm1"),y:150,v:70,x:-300},{el:r.querySelector("#sm2"),y:298,v:-38,x:700},{el:r.querySelector("#sm3"),y:298,v:-90,x:960}],d=t.querySelector("#sup-kwh"),u=t.querySelector("#sup-det"),v=t.querySelector("#sup-upt"),h=t.querySelector("#sup-alr"),p=t.querySelector("#sup-feed"),w=o.kwh0,y=o.det0,g=performance.now(),_=0,E="ar"===document.documentElement.lang?"ar-MA":document.documentElement.lang;function L(e){return Math.round(e).toLocaleString(E)}function b(){var e=document.createElement("li");for(e.className="feeditem",e.textContent=o.feed[_%o.feed.length],_++,p.insertBefore(e,p.firstChild);p.children.length>6;)p.removeChild(p.lastChild)}v.textContent="99,7 %",h.textContent="1";for(var S=0;S<4;S++)b();function q(t){var n=Math.min(.05,(t-g)/1e3);g=t,w+=o.rate*n,d.textContent=L(w),s.forEach(function(t){t.x+=t.v*(e?0:n),t.v>0&&t.x>720&&(t.x=-80),t.v<0&&t.x<-80&&(t.x=720),t.el.setAttribute("transform","translate("+t.x+","+t.y+")")}),c.forEach(function(e,t){var n=1e9;s.forEach(function(e){Math.abs(e.y-8-a[t])<60&&(n=Math.min(n,Math.abs(e.x-i[t])))});var o=Math.max(0,1-n/120);e.setAttribute("opacity",(.12+.55*o).toFixed(3)),l[t].setAttribute("opacity",(.07+.3*o).toFixed(3))}),f=requestAnimationFrame(q)}m=setInterval(function(){b(),y+=1+Math.floor(3*Math.random()),u.textContent=L(y)},e?8e3:3400),u.textContent=L(y),f=requestAnimationFrame(q)}(t),function(e){var t=e.querySelector("#scene3d");window.__3d&&window.__3d.stop&&window.__3d.stop();if(!t)return;(window.THREE?Promise.resolve():v||(v=new Promise(function(e,t){var n=document.createElement("script");n.src="https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js",n.onload=e,n.onerror=t,document.head.appendChild(n)}))).then(function(){window.__mount3d&&window.__mount3d(e)}).catch(function(){var e=t.closest(".scene-wrap");e&&(e.innerHTML='<p class="dl-note" style="padding:18px">'+(e.getAttribute("data-fallback")||"3D —")+"</p>")})}(t),t.querySelectorAll(".epart").forEach(function(e){var n=e.getAttribute("data-idx");function o(){t.querySelectorAll(".expl-layer").forEach(function(e){e.classList.toggle("dim",e.getAttribute("data-idx")!==n)}),e.classList.add("on")}e.addEventListener("mouseenter",o),e.addEventListener("mouseleave",function(){t.querySelectorAll(".expl-layer").forEach(function(e){e.classList.remove("dim")}),e.classList.remove("on")}),e.addEventListener("click",o)}),t.querySelectorAll(".proj-filter").forEach(function(e){e.__pf||(e.__pf=1,e.addEventListener("click",function(){var n=e.getAttribute("data-filter");t.querySelectorAll(".proj-filter").forEach(function(t){t.classList.toggle("active",t===e)}),t.querySelectorAll(".proj-card").forEach(function(e){e.classList.toggle("hide","all"!==n&&e.getAttribute("data-cat")!==n)})}))}),function(e){e.querySelectorAll(".cmp").forEach(function(e){var t=e.querySelector("input[type=range]");function n(){e.style.setProperty("--cmp",t.value+"%")}t&&(t.addEventListener("input",n),n())})}(t),function(e){e.querySelectorAll(".wiz-open").forEach(function(t){t.addEventListener("click",function(){var t=e.querySelector("#wiz-data")||document.querySelector("#wiz-data");t&&function(e){var t=function(){var e=document.getElementById("wizmodal");return e||(e=document.createElement("div"),e.id="wizmodal",e.className="modal-bg",e.innerHTML='<div class="modal" role="dialog" aria-modal="true"><div class="modal-head"><div class="eyebrow" id="wiz-title"></div><button class="btn ghost" id="wiz-x" type="button">✕</button></div><div id="wiz-body"></div></div>',document.body.appendChild(e),e.addEventListener("click",function(t){t.target===e&&e.classList.remove("on")}),e.querySelector("#wiz-x").addEventListener("click",function(){e.classList.remove("on")}),e)}(),n=t.querySelector("#wiz-body");t.querySelector("#wiz-title").textContent=e.t.title;var o={};function i(t,o,r,i){n.innerHTML="";var a=document.createElement("h3");a.className="wiz-q",a.textContent=t,n.appendChild(a);var c=document.createElement("div");if(c.className="chips",o.forEach(function(e){var t=document.createElement("button");t.type="button",t.className="chipbtn",t.textContent=e[1],t.addEventListener("click",function(){r(e[0])}),c.appendChild(t)}),n.appendChild(c),i){var l=document.createElement("button");l.type="button",l.className="btn ghost wiz-back",l.textContent=e.t.back,l.addEventListener("click",i),n.appendChild(l)}}function a(){i(e.t.q1,e.t.q1o,function(e){o.fam=e,"voirie"===e?c():d()})}function c(){i(e.t.q2,e.t.q2o,function(e){o.sun=e,l()},a)}function l(){var t=e.shp.map(function(e){return[String(e),"SHP "+e+" W"]});t.push(["led",e.t.q3led],["new",e.t.q3new]),i(e.t.q3,t,function(e){o.w=e,s()},c)}function s(){i(e.t.q4,e.t.q4o,function(e){o.n=e,d()},l)}function d(){n.innerHTML="";var i=document.createElement("div");i.className="eyebrow",i.textContent=e.t.reco_t,n.appendChild(i);var c=document.createElement("p");c.className="wiz-reco";var l=document.createElement("div");function s(e,n,o){var r=document.createElement("a");r.className="btn"+(o?" primary":""),r.textContent=e,r.href=n,r.addEventListener("click",function(){t.classList.remove("on")}),l.appendChild(r)}if(l.className="hero-ctas","voirie"!==o.fam){var d=null;e.fams.forEach(function(e){e.id===o.fam&&(d=e)}),c.textContent=e.t.reco_alt.replace("{name}",d?d.name:""),s(e.t.go_range,"collections.html#"+o.fam,!0)}else{var u=e.map[o.w]||80,f=u<=50?"LOTUS3":u<=110?"LOTUS2":"LOTUS1";c.textContent=e.t.reco_p.replace("{model}",f).replace("{w}",u)+("solaire"===o.sun?e.t.reco_sol:"");var m=f+"-"+("000"+u).slice(-3)+"-740-AS-LD";s(e.t.go_cfg,r("configurateur","?cfg="+m+"&q="+(o.n||10)),!0),/^\d+$/.test(o.w||"")&&s(e.t.go_sim,r("simulateur","?sim=1&w="+o.w+"&n="+(o.n||500)),!1)}n.appendChild(c),n.appendChild(l);var v=document.createElement("button");v.type="button",v.className="btn ghost wiz-back",v.textContent=e.t.back,v.addEventListener("click",a),n.appendChild(v)}a(),t.classList.add("on")}(JSON.parse(t.textContent))})})}(t),function(){if(window.__srchInit)return;window.__srchInit=1,document.addEventListener("click",function(e){e.target.closest(".search-btn")&&i()}),document.addEventListener("keydown",function(e){!e.ctrlKey&&!e.metaKey||"k"!==e.key&&"K"!==e.key||(e.preventDefault(),i())})}(),function(){if(window.__kioskInit)return;window.__kioskInit=1,document.addEventListener("click",function(e){if(e.target.closest(".kiosk-btn")){a=!0,document.body.classList.add("kiosk");var t,n,o=document.createElement("div");o.id="kioskqr",o.innerHTML='<div class="qr"></div><div class="kq-t">www.d-sls.it</div>',document.body.appendChild(o),(t="https://cdnjs.cloudflare.com/ajax/libs/qrcodejs/1.0.0/qrcode.min.js",n=function(){return window.QRCode},window.__libs=window.__libs||{},n()?Promise.resolve():(window.__libs[t]||(window.__libs[t]=new Promise(function(e,o){var r=document.createElement("script");r.src=t,r.onload=function(){n()?e():o()},r.onerror=o,document.head.appendChild(r)})),window.__libs[t])).then(function(){new QRCode(o.querySelector(".qr"),{text:window.__BASE||"https://www.d-sls.it",width:132,height:132,colorDark:"#0A0F1C",colorLight:"#ffffff"})}).catch(function(){}),document.documentElement.requestFullscreen&&document.documentElement.requestFullscreen().catch(function(){}),s()}}),document.addEventListener("keydown",function(e){"Escape"===e.key&&l()}),document.addEventListener("fullscreenchange",function(){document.fullscreenElement||l()})}()};var a=!1,c=[];function l(){if(a){a=!1,c.forEach(clearTimeout),c=[],document.body.classList.remove("kiosk");var e=document.getElementById("kioskqr");e&&e.remove(),document.fullscreenElement&&document.exitFullscreen().catch(function(){})}}function s(){a&&(window.__go&&window.__go("index"),c.push(setTimeout(function(){var e,t;a&&(e=22e3,function n(o){if(a){var r=document.documentElement.scrollHeight-innerHeight,i=Math.min(1,(o-t)/e);scrollTo(0,r*(i*i*(3-2*i))),i<1&&requestAnimationFrame(n)}}(t=performance.now()))},1500)),c.push(setTimeout(function(){a&&(window.__go&&window.__go("supervision"),scrollTo(0,0),c.push(setTimeout(s,15e3)))},25e3)))}var d=0;function u(){window.__scTick&&window.__scTick()}var f=0,m=0;var v=null;function h(){var e=location.pathname.split("/").pop();return e&&"/"!==e?e.replace(/\.html$/,""):"./"}function p(t){var n=t.indexOf("#");if(n<0)window.scrollTo(0,0);else{var o=document.getElementById(t.slice(n+1));o&&(o.scrollIntoView({behavior:e?"auto":"smooth",block:"start"}),__flash(o))}}var w={};function y(t,n){var _u=new URL(t,location.href);if(_u.pathname===location.pathname&&_u.hash){p(_u.hash);return}var o=t.split("#")[0],r=w[o]||fetch(o,{credentials:"same-origin"}).then(function(e){if(!e.ok)throw 0;return e.text()});w[o]=r,r.then(function(o){if(null==o)throw 0;var r=(new DOMParser).parseFromString(o,"text/html"),i=r.querySelector("main#page"),a=document.querySelector("main#page");if([].some.call(r.querySelectorAll("link[rel=stylesheet][href],script[src]"),function(x){var u=(x.getAttribute("href")||x.getAttribute("src")).split("?")[0];return!document.querySelector('link[href^="'+u+'"],script[src^="'+u+'"]')})){document.documentElement.classList.add("nav-ld");location.href=t;return}function c(){var n=document.querySelector(".page-sweep");n&&!e&&(n.classList.remove("run"),n.offsetWidth,n.classList.add("run")),a.innerHTML=i.innerHTML,document.title=r.title,function(e){var t=e.split("#")[0].split("/").pop();document.querySelectorAll(".menu a.mlink").forEach(function(e){var n=(e.getAttribute("href")||"").split("#")[0],o=n===t||"./"===n&&""===t||"configurateur"===n&&/^(simulateur|supervision)$/.test(t)&&e.parentElement.querySelector(".drop");e.classList.toggle("active",!!o)}),document.querySelectorAll(".langs a").forEach(function(t){t.setAttribute("href",t.getAttribute("href").replace(/[^\/]*$/,e.replace(/^\.\//,"")))})}(t),window.__init(a),window.__initTools&&window.__initTools(a),window.dslsPwrInit&&window.dslsPwrInit(),window.__initBiz&&window.__initBiz(a),p(t)}i&&a?(n&&history.pushState({u:t},"",t),!e&&document.startViewTransition?document.startViewTransition(c):(a.classList.add("leave"),setTimeout(function(){c(),a.classList.remove("leave"),a.classList.add("enter"),setTimeout(function(){a.classList.remove("enter")},380)},e?0:170))):location.href=t}).catch(function(){document.documentElement.classList.add("nav-ld");location.href=t})}window.__go=function(e){y(e,!0)},document.addEventListener("click",function(e){if(!(e.defaultPrevented||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||0!==e.button)){var t=e.target.closest("a");if(t){var n=t.getAttribute("href")||"";if(/^([a-z-]+|\.\/)(#[\w-]*)?$/.test(n)&&"file:"!==location.protocol&&"blob:"!==location.protocol){e.preventDefault();var o=h();if(n.split("#")[0]===o)return history.pushState({u:n},"",n),void p(n);y(n,!0)}}}}),document.addEventListener("mouseover",function(e){var t=e.target.closest("a");if(t){var n=t.getAttribute("href")||"";/^([a-z-]+|\.\/)$/.test(n)&&!w[n]&&"file:"!==location.protocol&&"blob:"!==location.protocol&&(w[n]=fetch(n).then(function(e){return e.ok?e.text():null}).catch(function(){return null}))}},{passive:!0}),window.addEventListener("popstate",function(){y(h()+location.hash,!1)}),"serviceWorker"in navigator&&/^https?:$/.test(location.protocol)&&"localhost"!==location.hostname&&addEventListener("load",function(){navigator.serviceWorker.register("../sw.js").catch(function(){})}),document.addEventListener("DOMContentLoaded",function(){window.__init(document),window.__initBiz&&window.__initBiz(document)})}();

window.addEventListener("pageshow",function(){document.documentElement.classList.remove("nav-ld")});
document.addEventListener("DOMContentLoaded",function(){var h=location.hash.slice(1),o=h&&document.getElementById(decodeURIComponent(h));o&&setTimeout(function(){o.scrollIntoView({block:"start"});__flash(o)},300)});
/* D-SLS — menu mobile : panneau du bas en tuiles (5 plateformes + site), interrupteur ON/OFF */
!function(){"use strict";
var MQ=window.matchMedia?matchMedia("(max-width:1080px)"):{matches:false};
var L={fr:{pf:"Nos plateformes",dc:"Découvrir",call:"Appeler",tag:"DIGITAL SMART LIGHTING SOLUTIONS",t:[["Calcul photométrique","Gratuit · EN 13201"],["CMS TALQ","LidarMesh · TALQ 2.7"],["Gestion d'entreprise","Devis · factures · stock"],["Marchés publics","Appels d'offres · gratuit"],["Produits","Catalogue 2026"],["Projets","Réalisations · carte"],["Solutions","Communes · solaire"],["Télécharger","Catalogues · IES · LDT"],["Agence","Milan · Italie"],["Communication","Actualités"],["Contacts","Réponse sous 24 h"]]},
 it:{pf:"Le nostre piattaforme",dc:"Scopri",call:"Chiama",tag:"DIGITAL SMART LIGHTING SOLUTIONS",t:[["Calcolo fotometrico","Gratuito · EN 13201"],["CMS TALQ","LidarMesh · TALQ 2.7"],["Gestione aziendale","Preventivi · fatture · magazzino"],["Appalti pubblici","Gare · gratuito"],["Prodotti","Catalogo 2026"],["Progetti","Realizzazioni · mappa"],["Soluzioni","Comuni · solare"],["Scarica","Cataloghi · IES · LDT"],["Agenzia","Milano · Italia"],["Comunicazione","Notizie"],["Contatti","Risposta in 24 h"]]},
 en:{pf:"Our platforms",dc:"Discover",call:"Call",tag:"DIGITAL SMART LIGHTING SOLUTIONS",t:[["Photometric study","Free · EN 13201"],["CMS TALQ","LidarMesh · TALQ 2.7"],["Business management","Quotes · invoices · stock"],["Public tenders","Free tender search"],["Products","2026 catalogue"],["Projects","References · map"],["Solutions","Cities · solar"],["Downloads","Catalogues · IES · LDT"],["Company","Milan · Italy"],["News","Latest updates"],["Contact","Reply within 24 h"]]},
 es:{pf:"Nuestras plataformas",dc:"Descubrir",call:"Llamar",tag:"DIGITAL SMART LIGHTING SOLUTIONS",t:[["Cálculo fotométrico","Gratis · EN 13201"],["CMS TALQ","LidarMesh · TALQ 2.7"],["Gestión empresarial","Presupuestos · facturas · stock"],["Licitaciones públicas","Búsqueda gratuita"],["Productos","Catálogo 2026"],["Proyectos","Referencias · mapa"],["Soluciones","Municipios · solar"],["Descargas","Catálogos · IES · LDT"],["Agencia","Milán · Italia"],["Comunicación","Noticias"],["Contacto","Respuesta en 24 h"]]},
 ar:{pf:"منصاتنا",dc:"اكتشف",call:"اتصال",tag:"DIGITAL SMART LIGHTING SOLUTIONS",t:[["الحساب الضوئي","مجانية · EN 13201"],["CMS TALQ","LidarMesh · TALQ 2.7"],["تدبير المقاولة","عروض الأسعار · الفواتير · المخزون"],["الصفقات العمومية","طلبات العروض · مجانًا"],["المنتجات","كتالوج 2026"],["المشاريع","الإنجازات · الخريطة"],["الحلول","الجماعات · الطاقة الشمسية"],["تحميل","الكتالوجات · IES · LDT"],["الوكالة","ميلانو · إيطاليا"],["التواصل","الأخبار"],["اتصل بنا","رد خلال 24 ساعة"]]}};
var H=["etude-photometrique","plateforme-lidarmesh","gestion-dslsg","/fr/appels-offres","produits","realisations","solutions","catalogues","entreprise","realisations","contact"];
var G=[["#FFC066","#E8890A","#9A5206"],["#7CC6CF","#2E8C99","#185A63"],["#C9C1B3","#8D8476","#55504A"],["#8FD3A6","#2F9A5E","#1A5E38"],["#A9B3BF","#6B7684","#414A55"],["#A9B3BF","#6B7684","#414A55"],["#A9B3BF","#6B7684","#414A55"],["#A9B3BF","#6B7684","#414A55"],["#A9B3BF","#6B7684","#414A55"],["#A9B3BF","#6B7684","#414A55"],["#A9B3BF","#6B7684","#414A55"]];
var IC=['<path d="M3 20h18"/><path d="M7 20V9l5-5 5 5v11"/><circle cx="12" cy="13" r="2.5"/>','<path d="M5 20V8a2 2 0 0 1 2-2h10"/><path d="M15 9l3 3-3 3"/><circle cx="5" cy="20" r="1.5"/>','<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M8 8h8M8 12h8M8 16h5"/>','<path d="M12 3l8 4v2H4V7z"/><path d="M6 9v8M10 9v8M14 9v8M18 9v8"/><path d="M4 20h16"/>','<path d="M6 21V7a3 3 0 0 1 3-3h7"/><path d="M14 4h4l1 2h-6z"/>','<path d="M12 21s-6-5.5-6-11a6 6 0 0 1 12 0c0 5.5-6 11-6 11z"/><circle cx="12" cy="10" r="2"/>','<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2"/>','<path d="M12 4v11"/><path d="M7 10l5 5 5-5"/><path d="M5 20h14"/>','<path d="M4 21V9l8-5 8 5v12"/><path d="M9 21v-6h6v6"/>','<path d="M4 5h16v11H8l-4 4z"/>','<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/>'];
var ov,sh,sw;
function lang(){return window.__dslsLg()}
function build(){var lg=lang(),T=L[lg]||L.fr,rtl=lg==="ar";
  function tile(i){var g=G[i];return'<a class="dsm-t'+(i<4?" pf":"")+'" style="--pc:'+g[1]+'" href="'+H[i]+'"><span class="dsm-i" style="--c1:'+g[0]+';--c2:'+g[1]+';--c3:'+g[2]+'"><svg viewBox="0 0 24 24" aria-hidden="true">'+IC[i]+'</svg></span><span class="dsm-x"><b>'+T.t[i][0]+'</b><small>'+T.t[i][1]+'</small></span></a>'}
  ov=document.createElement("div");ov.className="dsm-ov";
  sh=document.createElement("div");sh.className="dsm notranslate";sh.__lg=lg;sh.setAttribute("role","dialog");sh.setAttribute("aria-modal","true");sh.setAttribute("aria-label","Menu");if(rtl)sh.setAttribute("dir","rtl");
  sh.innerHTML='<div class="dsm-grab"></div><div class="dsm-hd"><div class="dsm-brand"><img class="dsls-lg" src="/assets/logo/dsls-logo-2026-clair.webp" alt="D-SLS — '+T.tag+'" style="display:block;height:30px;width:auto;max-width:62vw"></div><button type="button" class="dsm-sw" aria-label="OFF">ON<i></i></button></div>'+
   '<div class="dsm-bd"><div class="dsm-lbl">'+T.pf+'</div><div class="dsm-g">'+[3,0,2,1].map(tile).join("")+'</div><div class="dsm-lbl">'+T.dc+'</div><div class="dsm-g">'+[4,5,6,7,8,9,10].map(tile).join("")+'</div></div>'+
   '<div class="dsm-cta"><a href="tel:+393337650586"><svg viewBox="0 0 24 24">'+IC[10]+'</svg>'+T.call+'</a><a class="wa" href="https://wa.me/393337650586" target="_blank" rel="noopener"><svg viewBox="0 0 24 24"><path d="M4 20l1.4-4A8 8 0 1 1 8 18.6z"/></svg>WhatsApp</a></div>';
  document.body.appendChild(ov);document.body.appendChild(sh);sw=sh.querySelector(".dsm-sw");
  ov.addEventListener("click",close);sw.addEventListener("click",function(){sw.classList.add("off");sw.firstChild.nodeValue="OFF";setTimeout(close,260)});
  sh.addEventListener("click",function(e){var a=e.target.closest(".dsm-t");if(!a||e.metaKey||e.ctrlKey||e.shiftKey)return;e.preventDefault();e.stopPropagation();go(a)},true);sh.addEventListener("pointerdown",function(e){var a=e.target.closest(".dsm-t");if(a)pf(a.href)},{passive:true});
  var y0=null;sh.addEventListener("touchstart",function(e){if(e.target.closest(".dsm-bd")&&sh.querySelector(".dsm-bd").scrollTop>0)return;y0=e.touches[0].clientY},{passive:true});
  sh.addEventListener("touchmove",function(e){if(y0==null)return;var dy=e.touches[0].clientY-y0;if(dy>0)sh.style.transform="translateY("+dy+"px)"},{passive:true});
  sh.addEventListener("touchend",function(e){if(y0==null)return;var dy=(e.changedTouches[0].clientY-y0);y0=null;sh.style.transform="";if(dy>90)close()});
  document.addEventListener("keydown",function(e){if(e.key==="Escape"&&sh.classList.contains("on"))close()})}
var tcOld=null;function tc(on){var m=document.querySelector('meta[name="theme-color"]');if(!m){m=document.createElement("meta");m.name="theme-color";document.head.appendChild(m)}if(on){if(tcOld===null)tcOld=m.getAttribute("content")||"";m.setAttribute("content",document.documentElement.getAttribute("data-theme")==="day"?"#FFFFFF":"#424850")}else if(tcOld!==null){m.setAttribute("content",tcOld);tcOld=null}}
/* passage fluide vers la page choisie : la tuile s'enfonce, un voile de la couleur de la page recouvre l'écran, puis la page s'ouvre (préchargée) */
var PF={};function pf(u){if(!u||PF[u])return;PF[u]=1;try{var l=document.createElement("link");l.rel="prefetch";l.href=u;document.head.appendChild(l)}catch(e){}}
function go(a){if(a.classList.contains("dsm-go"))return;a.classList.add("dsm-go");pf(a.href);var c=document.querySelector(".dsm-cover");if(!c){c=document.createElement("div");c.className="dsm-cover";document.body.appendChild(c)}
 var bg=getComputedStyle(document.body).backgroundColor;c.style.background=(!bg||bg==="rgba(0, 0, 0, 0)")?(document.documentElement.getAttribute("data-theme")==="day"?"#E9EDF1":"#3A4047"):bg;
 requestAnimationFrame(function(){c.classList.add("on")});setTimeout(function(){location.href=a.href},190)}
window.addEventListener("pageshow",function(e){var c=document.querySelector(".dsm-cover");if(c)c.classList.remove("on");if(sh){[].forEach.call(sh.querySelectorAll(".dsm-go"),function(x){x.classList.remove("dsm-go")});if(e.persisted)close()}});
function open(){if(sh&&sh.__lg!==lang()){sh.remove();ov.remove();sh=null}if(!sh)build();[].forEach.call(sh.querySelectorAll(".dsm-t.pf"),function(a){pf(a.href)});sw.classList.remove("off");sw.firstChild.nodeValue="ON";document.documentElement.classList.add("dsm-lock");tc(1);ov.style.display="block";requestAnimationFrame(function(){ov.classList.add("on");sh.classList.add("on")});var b=document.querySelector(".burger");b&&b.setAttribute("aria-expanded","true");setTimeout(function(){sw.focus({preventScroll:true})},320)}
function close(){if(!sh)return;sh.classList.remove("on");ov.classList.remove("on");document.documentElement.classList.remove("dsm-lock");tc(0);setTimeout(function(){if(!sh.classList.contains("on"))ov.style.display="none"},320);var b=document.querySelector(".burger");b&&b.setAttribute("aria-expanded","false")}
document.addEventListener("click",function(e){var b=e.target.closest&&e.target.closest(".burger");if(!b||!MQ.matches)return;e.preventDefault();e.stopImmediatePropagation();var m=document.querySelector(".menu");m&&m.classList.remove("open");sh&&sh.classList.contains("on")?close():open()},true);
window.addEventListener("pageshow",function(){close()});
}();
/* D-SLS — barre du haut PC : boutons « touches » avec icône 3D (Graphite ambre, proposition 1 du 2026-10-28) */
!function(){"use strict";
var IC={calc:'<path d="M4 20h16"/><path d="M7 20V10l5-5 5 5v10"/><circle cx="12" cy="13.5" r="2.4"/>',tele:'<path d="M5 20V8a2 2 0 0 1 2-2h10"/><path d="M15 9l3 3-3 3"/><circle cx="5" cy="20" r="1.5"/>',gest:'<rect x="5" y="3.5" width="14" height="17" rx="2"/><path d="M8.5 8h7M8.5 12h7M8.5 16h4"/>',ao:'<path d="M12 3l8 4v2H4V7z"/><path d="M6 9v8M10 9v8M14 9v8M18 9v8"/><path d="M4 20h16"/>',agence:'<path d="M4 21V9l8-5 8 5v12"/><path d="M9 21v-6h6v6"/>',com:'<path d="M4 5h16v11H9l-5 4z"/>',contact:'<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a1 1 0 0 1-1 1A16 16 0 0 1 4 5a1 1 0 0 1 1-1z"/>',home:'<path d="M4 11l8-7 8 7"/><path d="M6 10v10h12V10"/>',dom:'<path d="M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z"/>'};
var C={calc:"#FFC066,#E8890A,#9A5206",tele:"#7CC6CF,#2E8C99,#185A63",gest:"#C9C1B3,#8D8476,#55504A",ao:"#8FD3A6,#2F9A5E,#1A5E38",site:"#A9B3BF,#6B7684,#414A55",home:"#FFC066,#E8890A,#9A5206",dom:"#8FB5EA,#2F6FC0,#1B447A"};
function key(k,c){c=c.split(",");return'<span class="ubk" aria-hidden="true" style="--c1:'+c[0]+';--c2:'+c[1]+';--c3:'+c[2]+'"><svg viewBox="0 0 24 24">'+IC[k]+'</svg></span>'}
function kind(a){var c=a.className,h=(a.getAttribute("href")||"").split(/[?#]/)[0].replace(/\.html$/,"").split("/").pop();
 if(/ub-calc/.test(c)||h==="etude-photometrique")return["calc",1];if(/ub-tg/.test(c)||h==="plateforme-lidarmesh")return["tele",1];
 if(/ub-ges/.test(c)||h==="gestion-dslsg")return["gest",1];if(/ub-ao/.test(c)||h==="appels-offres")return["ao",1];if(/ub-dom/.test(c)||h==="plateforme-domotique")return["dom",1];
 if(h==="entreprise")return["agence",0];if(h==="realisations")return["com",0];if(h==="contact")return["contact",0];return null}
function run(){var L=document.querySelectorAll(".utilbar .ub-links>a");if(!L.length)return;document.documentElement.classList.add("ub3d");
 [].forEach.call(L,function(a){if(a.__k3||/ub-photo-m|ub-cms|ub-home/.test(a.className))return;var k=kind(a);if(!k)return;a.__k3=1;a.classList.add("k3d");if(k[1])a.classList.add("k3pf");a.classList.add("k3-"+k[0]);[].slice.call(a.childNodes).forEach(function(n){if(n.nodeType===3&&n.nodeValue.trim()){var sp=document.createElement("span");sp.className="k3t";sp.textContent=n.nodeValue.trim();a.replaceChild(sp,n)}});if(!a.title)a.title=a.textContent.trim();var SH={fr:{calc:"Calcul photométrique",tele:"CMS TALQ",gest:"Gestion d'entreprise",ao:"Marchés publics",dom:"Domotique"},it:{calc:"Calcolo fotometrico",tele:"CMS TALQ",gest:"Gestione aziendale",ao:"Appalti pubblici",dom:"Domotica"},en:{calc:"Photometric study",tele:"CMS TALQ",gest:"Business management",ao:"Public tenders",dom:"Home automation"},es:{calc:"Cálculo fotométrico",tele:"CMS TALQ",gest:"Gestión empresarial",ao:"Licitaciones públicas",dom:"Domótica"},ar:{calc:"الحساب الضوئي",tele:"CMS TALQ",gest:"تدبير المقاولة",ao:"الصفقات العمومية",dom:"المنزل الذكي"}},lg=window.__dslsLg(),sh=SH[lg]&&SH[lg][k[0]],tt=a.querySelector(".k3t");if(sh&&tt){tt.textContent=sh;tt.classList.add("notranslate")}a.__k3k=k[0];window.__dslsSH=SH;a.insertAdjacentHTML("afterbegin",key(k[0],C[k[1]?k[0]:"site"]))});
 var h=document.querySelector(".utilbar .ub-home");if(h&&!h.__k3){h.__k3=1;h.classList.add("k3d");h.insertAdjacentHTML("afterbegin",key("home",C.home))}}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",function(){run();setTimeout(run,400)});else{run();setTimeout(run,400)}
window.addEventListener("load",run);window.__dsK3Run=run;
}();
/* D-SLS — bouton « retour » (page précédente) dans la barre du haut sur téléphone */
!function(){"use strict";
function add(){var u=document.querySelector(".utilbar .ub-links")||document.querySelector(".utilbar .utilbar-in");if(!u||document.querySelector(".utilbar .ub-back"))return;
 var p=location.pathname.replace(/\/index(\.html)?$/,"/"),home=/^\/(fr|it|en|es|ar)?\/?$/.test(p); if(home)return; /* pas de bouton Retour sur l'accueil (2026-10-30) */
 var lg=window.__dslsLg(),T={fr:"Retour",it:"Indietro",en:"Back",es:"Atrás",ar:"رجوع"},rtl=lg==="ar";
 var b=document.createElement("button");b.type="button";b.className="ub-back";b.setAttribute("aria-label",T[lg]);b.title=T[lg];
 b.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+(rtl?"M9 5l7 7-7 7":"M15 5l-7 7 7 7")+'"/></svg>';
 b.addEventListener("click",function(){var same=false;try{same=document.referrer&&new URL(document.referrer).host===location.host}catch(e){}
  if(same&&history.length>1)history.back();else if(!home)location.href="/"+lg+"/";else{b.style.opacity=".55";setTimeout(function(){b.style.opacity=""},400)}});
 u.insertBefore(b,u.firstChild)}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",add);else add();
}();

/* D-SLS — bouton Exit lisible jour et nuit (prioritaire sur les anciennes versions en cache) */
(function () { function add() { if (document.getElementById('xExitCss2')) return; var s = document.createElement('style'); s.id = 'xExitCss2'; s.textContent = 'html body .x-exit,html body .ao-btn.al-exit{width:auto!important;height:auto!important;min-width:0!important;min-height:0!important;padding:5px 14px!important;font:700 13px/1.2 system-ui,-apple-system,"Segoe UI",sans-serif!important;letter-spacing:.02em!important;text-transform:none!important;border-radius:9px!important;border:1px solid rgba(255,255,255,.3)!important;background:linear-gradient(180deg,#3E4757,#232A35)!important;color:#fff!important;-webkit-text-fill-color:#fff!important;text-shadow:0 -1px 0 rgba(0,0,0,.35)!important;opacity:1!important;filter:none!important;cursor:pointer;display:inline-flex!important;align-items:center;justify-content:center;flex:none!important;box-shadow:inset 0 1px 0 rgba(255,255,255,.2),0 3px 0 #0F131A,0 5px 8px -3px rgba(0,0,0,.45)!important;transform:translateY(-1px);transition:transform .1s,box-shadow .1s;white-space:nowrap}html body .x-exit:hover,html body .ao-btn.al-exit:hover{background:linear-gradient(180deg,#FFB24A,#E8890A)!important;border-color:#E8890A!important;box-shadow:inset 0 1px 0 rgba(255,255,255,.45),0 3px 0 #9A5206,0 5px 8px -3px rgba(0,0,0,.4)!important}html body .x-exit:active,html body .ao-btn.al-exit:active{transform:translateY(2px);box-shadow:inset 0 1px 0 rgba(255,255,255,.2),0 1px 0 #0F131A!important}'; (document.head || document.documentElement).appendChild(s); } if (document.head) add(); else document.addEventListener('DOMContentLoaded', add); })();
/* D-SLS — boutons de fermeture « ✕ » affichés « Exit » sur toutes les pages et plateformes */
(function () {
  'use strict';
  if (window.__dslsExitX) return; window.__dslsExitX = 1;
  var GLY = /^(✕|✖|×|╳)$/, FER = /^(✕|✖|×)\s*(Fermer|Close|Chiudi|Cerrar|إغلاق)$/i;
  var CW = /ferm|close|chiud|cerrar|إغلاق|dismiss/i;
  var CC = /(^|[\s_-])(modal-close|btn-close|close-btn|closer|close)([\s_-]|$)|close$/i;
  var CTX = /modal|overlay|dialog|popup|sheet|drawer|lightbox|panel|banner|toast|chat|ai-|hud|-ov\b|Ov\b/i;
  var SEL = 'button,[role=button],[data-x],[class*=close],[class*=Close],[id*=close],[id*=Close],[aria-label],[data-h-click],[onclick],a';
  function cls(e) { var c = e.className; return typeof c === 'string' ? c : (c && c.baseVal) || ''; }
  function isX(e) {
    if (e.__xx || e.nodeType !== 1) return false;
    var c = cls(e); if (/\b(x-exit|al-exit)\b/.test(c)) return false;
    if (e.closest('table,.al-h,[data-rh],[data-no-exit],select,option')) return false;
    if (e.closest('.menu-close-li,.menu-close') || e.querySelector('button,[role=button],a,input')) return false; /* menu du site : garder l'interrupteur ON/OFF, ne jamais convertir un conteneur */
    var t = (e.textContent || '').replace(/\s+/g, ' ').trim();
    if (FER.test(t)) return true;
    var glyph = GLY.test(t), svgOnly = !t && e.children.length === 1 && /^svg$/i.test(e.children[0].tagName);
    if (!glyph && !svgOnly && t !== 'x' && t !== 'X') return false;
    var lab = (e.getAttribute('aria-label') || '') + ' ' + (e.getAttribute('title') || '');
    if (CC.test(c) || /close/i.test(e.id || '') || CW.test(lab) || e.hasAttribute('data-x')) return true;
    if (!glyph) return false;
    for (var p = e.parentElement, n = 0; p && p !== document.body && n < 10; p = p.parentElement, n++) {
      if (CTX.test(cls(p) + ' ' + (p.id || ''))) return true;
      try { if (getComputedStyle(p).position === 'fixed') return true; } catch (_) {}
    }
    return false;
  }
  function conv(e) { e.__xx = 1; var t = { ar: 'خروج', it: 'Esci', es: 'Salir' }[(document.documentElement.lang || '').slice(0, 2)] || 'Exit'; e.textContent = t; e.classList.add('x-exit'); e.setAttribute('aria-label', t); }
  function scan(r) {
    if (!r || r.nodeType !== 1) return;
    if (r.matches && r.matches(SEL) && isX(r)) conv(r);
    var L = r.querySelectorAll(SEL); for (var i = 0; i < L.length; i++) if (isX(L[i])) conv(L[i]);
  }
  function css() {
    if (document.getElementById('xExitCss')) return;
    var s = document.createElement('style'); s.id = 'xExitCss';
    s.textContent = '.x-exit,.ao-btn.al-exit{width:auto!important;height:auto!important;min-width:0!important;min-height:0!important;padding:5px 14px!important;font:700 13px/1.2 system-ui,-apple-system,"Segoe UI",sans-serif!important;letter-spacing:.02em!important;text-transform:none!important;border-radius:9px!important;border:1px solid rgba(255,255,255,.3)!important;background:linear-gradient(180deg,#3E4757,#232A35)!important;color:#fff!important;-webkit-text-fill-color:#fff!important;text-shadow:0 -1px 0 rgba(0,0,0,.35)!important;opacity:1!important;filter:none!important;cursor:pointer;display:inline-flex!important;align-items:center;justify-content:center;flex:none!important;box-shadow:inset 0 1px 0 rgba(255,255,255,.2),0 3px 0 #0F131A,0 5px 8px -3px rgba(0,0,0,.45)!important;transform:translateY(-1px);transition:transform .1s,box-shadow .1s;white-space:nowrap}.x-exit:hover,.ao-btn.al-exit:hover{background:linear-gradient(180deg,#FFB24A,#E8890A)!important;border-color:#E8890A!important;box-shadow:inset 0 1px 0 rgba(255,255,255,.45),0 3px 0 #9A5206,0 5px 8px -3px rgba(0,0,0,.4)!important}.x-exit:active,.ao-btn.al-exit:active{transform:translateY(2px);box-shadow:inset 0 1px 0 rgba(255,255,255,.2),0 1px 0 #0F131A!important}';
    (document.head || document.documentElement).appendChild(s);
  }
  var Q = [], T = 0;
  function flush() { T = 0; var q = Q; Q = []; for (var i = 0; i < q.length; i++) scan(q[i]); }
  function boot() {
    css(); scan(document.body);
    new MutationObserver(function (M) {
      for (var i = 0; i < M.length; i++) { var m = M[i];
        for (var j = 0; j < m.addedNodes.length; j++) if (m.addedNodes[j].nodeType === 1) Q.push(m.addedNodes[j]);
        if (m.target.nodeType === 1 && !m.target.__xx) Q.push(m.target);
      }
      if (Q.length && !T) T = requestAnimationFrame(flush);
    }).observe(document.body, { childList: true, subtree: true });
  }
  if (document.body) boot(); else document.addEventListener('DOMContentLoaded', boot);
})();

/* D-SLS — compte : bouton Déconnexion / Connexion dans la barre du haut et dans le menu (2026-10-28) */
(function () {
  'use strict';
  if (window.__dslsAcct) return; window.__dslsAcct = 1;
  var L = window.__dslsLg();
  if (['fr', 'it', 'en', 'es', 'ar'].indexOf(L) < 0) L = 'fr';
  var T = {
    fr: { out: 'Déconnexion', outS: 'Gestion · Appels d\'offres', inn: 'Connexion', innS: 'Mon compte Gestion', ask: 'Se déconnecter ?', askT: 'Vous allez quitter la Gestion d\'entreprise et les Appels d\'offres sur cet appareil. Vos données restent enregistrées dans le Cloud D-SLS.', yes: 'Se déconnecter', no: 'Annuler', done: 'Vous êtes déconnecté' },
    it: { out: 'Esci', outS: 'Gestione · Gare d\'appalto', inn: 'Accedi', innS: 'Il mio account', ask: 'Disconnettersi?', askT: 'Uscirai dalla Gestione aziendale e dalle Gare d\'appalto su questo dispositivo. I tuoi dati restano salvati nel Cloud D-SLS.', yes: 'Disconnetti', no: 'Annulla', done: 'Disconnesso' },
    en: { out: 'Log out', outS: 'Management · Tenders', inn: 'Log in', innS: 'My account', ask: 'Log out?', askT: 'You will leave Business management and Tenders on this device. Your data stays saved in the D-SLS Cloud.', yes: 'Log out', no: 'Cancel', done: 'You are logged out' },
    es: { out: 'Cerrar sesión', outS: 'Gestión · Licitaciones', inn: 'Acceder', innS: 'Mi cuenta', ask: '¿Cerrar sesión?', askT: 'Saldrá de la Gestión empresarial y de las Licitaciones en este dispositivo. Sus datos siguen guardados en el Cloud D-SLS.', yes: 'Cerrar sesión', no: 'Cancelar', done: 'Sesión cerrada' },
    ar: { out: 'تسجيل الخروج', outS: 'الإدارة · الصفقات', inn: 'تسجيل الدخول', innS: 'حسابي', ask: 'تسجيل الخروج؟', askT: 'ستغادر إدارة المقاولة والصفقات العمومية على هذا الجهاز. تبقى بياناتك محفوظة في سحابة D-SLS.', yes: 'تسجيل الخروج', no: 'إلغاء', done: 'تم تسجيل الخروج' }
  }[L];
  var ME = { fr: ['Mon compte', 'Nom, téléphone, e-mail, mot de passe'], it: ['Il mio account', 'Nome, telefono, e-mail, password'], en: ['My account', 'Name, phone, e-mail, password'], es: ['Mi cuenta', 'Nombre, teléfono, e-mail, contraseña'], ar: ['حسابي', 'الاسم، الهاتف، البريد، كلمة المرور'] }[L];
  var RM = { fr: ['Rester connecté sur cet appareil', 'Désactivé : la connexion se ferme avec le navigateur (12 h max).', 'Vous resterez connecté', 'Connexion fermée à la sortie du navigateur'], it: ['Resta connesso su questo dispositivo', 'Disattivato: la sessione si chiude con il browser (max 12 h).', 'Resterai connesso', 'Sessione chiusa all\'uscita dal browser'], en: ['Stay signed in on this device', 'Off: you are signed out when the browser closes (12 h max).', 'You will stay signed in', 'Signed out when the browser closes'], es: ['Mantener la sesión en este dispositivo', 'Desactivado: la sesión se cierra con el navegador (12 h máx.).', 'Seguirá conectado', 'Sesión cerrada al salir del navegador'], ar: ['البقاء متصلاً على هذا الجهاز', 'عند التعطيل: تُغلق الجلسة مع إغلاق المتصفح (12 ساعة كحد أقصى).', 'ستبقى متصلاً', 'تُغلق الجلسة عند إغلاق المتصفح'] }[L];
  function openMe(e) { if (e) { e.preventDefault(); e.stopPropagation(); } try { localStorage.setItem('dslsg_open_profile', '1'); } catch (x) {} location.href = loginUrl(); }
  var PWR = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v9"/><path d="M6.3 6.3a8 8 0 1 0 11.4 0"/></svg>';
  var USR = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/></svg>';
  function ls(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function signed() { if (typeof srvIn === 'boolean') return srvIn; return ls('dslsg_cloud_seen') === '1' && ls('dslsg_logged_out') !== '1'; }
  function loginUrl() { return '/' + L + '/gestion-dslsg'; }
  function css() {
    if (document.getElementById('acctCss')) return;
    var s = document.createElement('style'); s.id = 'acctCss';
    s.textContent = '.ub-acct{display:inline-flex;align-items:center;justify-content:center;gap:6px;height:34px;min-width:34px;padding:0 10px;margin:0 6px;border-radius:17px;border:1px solid rgba(128,128,128,.45);background:rgba(128,128,128,.12);color:inherit;font:700 12.5px/1 system-ui,-apple-system,"Segoe UI",sans-serif;cursor:pointer;text-decoration:none!important;flex:0 0 auto;white-space:nowrap}'
      + '.ub-acct svg,.dsm-acct svg{width:18px;height:18px;fill:none;stroke:currentColor;stroke-width:2.2;stroke-linecap:round;stroke-linejoin:round}'
      + '.ub-me{display:inline-flex;align-items:center;justify-content:center;gap:6px;height:34px;min-width:34px;padding:0 12px;margin:0 6px;border-radius:10px;border:1px solid #B86A00;background:linear-gradient(180deg,#F6B04A,#D97A06);color:#1E1407!important;font:700 12.5px/1 system-ui,-apple-system,"Segoe UI",sans-serif;cursor:pointer;flex:0 0 auto;white-space:nowrap;box-shadow:0 3px 0 #8A4F00,inset 0 1px 0 rgba(255,255,255,.4)}.ub-me:active{transform:translateY(2px);box-shadow:0 1px 0 #8A4F00}.ub-me svg{width:18px;height:18px;fill:none;stroke:currentColor;stroke-width:2.2;stroke-linecap:round;stroke-linejoin:round}.ub-me+.ub-acct{margin-left:0!important}'
      + '@media(max-width:760px){.ub-me{padding:0;width:38px;height:38px;margin:0 6px 0 auto}.ub-me span{display:none}}'
      + '.ub-acct.on{background:#991B1B;border-color:#7F1D1D;color:#fff!important;box-shadow:0 2px 0 #5E1212}'
      + '@media(max-width:760px){.ub-acct{padding:0;width:34px;margin:0 8px 0 auto}.ub-acct span{display:none}}'
      + '@media(max-width:760px){html body .utilbar .lg-hud .lgh-btn,html .utilbar .lgh-btn,html .utilbar .ub-photo-m,html .utilbar .ub-me,html .utilbar .ub-acct,html .utilbar #dslsFsBtn,html .utilbar .theme-btn{position:relative!important;width:42px!important;min-width:42px!important;height:42px!important;padding:0!important;margin:0!important;border-radius:12px!important;display:inline-grid!important;place-items:center!important;flex:0 0 42px!important;background:linear-gradient(180deg,rgba(255,255,255,.22),rgba(255,255,255,.07))!important;border:1px solid rgba(255,255,255,.38)!important;color:#fff!important;box-shadow:0 4px 0 rgba(0,0,0,.45),inset 0 1px 0 rgba(255,255,255,.55)!important;-webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px);outline:0!important;transform:none}'
      + 'html .utilbar .lgh-btn:active,html .utilbar .ub-photo-m:active,html .utilbar .ub-me:active,html .utilbar .ub-acct:active,html .utilbar #dslsFsBtn:active,html .utilbar .theme-btn:active{transform:translateY(3px)!important;box-shadow:0 1px 0 rgba(0,0,0,.45),inset 0 1px 0 rgba(255,255,255,.55)!important}'
      + 'html .utilbar .lgh-btn *,html .utilbar .ub-photo-m *,html .utilbar .ub-me *,html .utilbar .ub-acct *,html .utilbar #dslsFsBtn *,html .utilbar .theme-btn *{background:none!important;box-shadow:none!important;border:0!important;color:#fff!important}'
      + 'html .utilbar .lgh-btn svg,html .utilbar .ub-photo-m svg,html .utilbar .ub-me svg,html .utilbar .ub-acct svg,html .utilbar #dslsFsBtn svg,html .utilbar .theme-btn svg{width:22px!important;height:22px!important;stroke:#fff!important;stroke-width:2!important;margin:0!important}'
      + 'html .utilbar .ub-photo-m .uph-ic,html .utilbar .lgh-cell{display:grid!important;place-items:center;width:auto!important;height:auto!important;padding:0!important;margin:0!important}'
      + 'html .utilbar .lgh-txt,html .utilbar .lgh-chev,html .utilbar .ub-me span,html .utilbar .ub-acct span{display:none!important}'
      + 'html .utilbar .lgh-code{position:absolute!important;bottom:-7px;left:50%;transform:translateX(-50%);font:800 9.5px/1 system-ui,sans-serif;letter-spacing:.04em;background:#15171A!important;color:#F3A33A!important;padding:2px 4px;border-radius:5px;border:1px solid #F3A33A!important}'
      + 'html .utilbar .ub-photo-m::before,html .utilbar .ub-photo-m::after,html .utilbar .ub-me::before,html .utilbar .ub-me::after,html .utilbar .ub-acct::before,html .utilbar .ub-acct::after,html .utilbar #dslsFsBtn::before,html .utilbar #dslsFsBtn::after,html .utilbar .theme-btn::before,html .utilbar .theme-btn::after,html .utilbar .lgh-btn::before,html .utilbar .lgh-btn::after{display:none!important}html[data-theme=day] body body .utilbar .lg-hud .lgh-btn,html[data-theme=day] body .utilbar .lgh-btn,html[data-theme=day] body .utilbar .ub-photo-m,html[data-theme=day] body .utilbar .ub-me,html[data-theme=day] body .utilbar .ub-acct,html[data-theme=day] body .utilbar #dslsFsBtn,html[data-theme=day] body .utilbar .theme-btn{background:linear-gradient(180deg,rgba(255,255,255,.95),rgba(226,231,237,.85))!important;border-color:rgba(30,37,44,.22)!important;box-shadow:0 4px 0 rgba(30,37,44,.22),inset 0 1px 0 #fff!important;color:#1E252C!important}html[data-theme=day] body .utilbar .lgh-btn *,html[data-theme=day] body .utilbar .ub-photo-m *,html[data-theme=day] body .utilbar .ub-me *,html[data-theme=day] body .utilbar .ub-acct *,html[data-theme=day] body .utilbar #dslsFsBtn *,html[data-theme=day] body .utilbar .theme-btn *{color:#1E252C!important}html[data-theme=day] body .utilbar .lgh-btn svg,html[data-theme=day] body .utilbar .ub-photo-m svg,html[data-theme=day] body .utilbar .ub-me svg,html[data-theme=day] body .utilbar .ub-acct svg,html[data-theme=day] body .utilbar #dslsFsBtn svg,html[data-theme=day] body .utilbar .theme-btn svg{stroke:#1E252C!important}'
      + 'html body .utilbar .ub-links > button.ub-acct > svg,html body .utilbar .ub-links > button.ub-acct.on > svg,html body .utilbar .lgh-cell svg{padding:0!important;border-radius:0!important;animation:none!important;width:22px!important;height:22px!important}html body .utilbar .lgh-cell::after,html body .utilbar .lgh-cell::before{display:none!important}html body .utilbar .lgh-cell{border:0!important;background:none!important;overflow:visible!important}html body .utilbar .ub-links > button.ub-acct > svg *{stroke:#fff!important}html[data-theme=day] body .utilbar .ub-links > button.ub-acct > svg *,html[data-theme=day] body .utilbar .ub-links > button.ub-acct.on > svg *{stroke:#1E252C!important}html[data-theme=day] body .utilbar .lgh-code{color:#F3A33A!important}'
      + 'html .utilbar .utilbar-in{gap:6px!important;justify-content:space-between!important}html .utilbar .ub-links,html .utilbar .lg-hud{width:auto!important;min-width:0!important;flex:0 0 auto!important;margin:0!important;padding:0!important;background:none!important;border:0!important;box-shadow:none!important}'
      + 'html body .utilbar .utilbar-in{display:flex!important}html body .utilbar .ub-links{display:flex!important;flex:1 1 auto!important;gap:8px!important;width:100%!important}html body .utilbar .lg-hud{display:flex!important;flex:1 1 0!important;min-width:0!important}html body .utilbar .lg-hud .lgh-btn,html body .utilbar .ub-photo-m,html body .utilbar .ub-links > .ub-me,html body .utilbar .ub-links > button.ub-acct,html body .utilbar #dslsFsBtn,html body .utilbar .theme-btn{flex:1 1 0!important;width:auto!important;min-width:0!important;height:54px!important;border-radius:14px!important}html body .utilbar .ub-me,html body .utilbar .ub-acct{flex:1 1 0!important;width:auto!important;min-width:0!important;height:54px!important}html body .utilbar .utilbar-in svg{width:26px!important;height:26px!important}html body .utilbar .utilbar-in{height:auto!important;padding:8px 0 12px!important}'
      + '}'
      + '.dsm-band{grid-column:1/-1;display:grid;gap:8px;padding:8px;border-radius:16px;border:1px solid rgba(255,255,255,.12);background:rgba(255,255,255,.04)}'
      + '.dsm-band>.dsm-t{grid-column:auto!important;width:auto!important;min-width:0!important;min-height:0!important;height:auto!important;padding:10px 4px 9px!important;display:flex!important;flex-direction:column!important;align-items:center!important;justify-content:center!important;gap:7px!important;text-align:center!important;margin:0!important}'
      + '.dsm-band>.dsm-t .dsm-i{margin:0!important;width:42px!important;height:42px!important}.dsm-band>.dsm-t .dsm-x{display:block;width:100%}.dsm-band>.dsm-t b{font-size:13px!important;line-height:1.15;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;display:block}.dsm-band>.dsm-t small{display:none!important}'
      + '.dsm-acct:not(.on) .dsm-i{background:linear-gradient(#2FB16B,#1F8A50)!important;box-shadow:0 4px 0 #145C35!important}.dsm-acct:not(.on) .dsm-i svg{stroke:#fff;fill:none;stroke-width:2.2;stroke-linecap:round;stroke-linejoin:round}'
      + '.dsm-me .dsm-i{background:linear-gradient(#F3A33A,#D97A06)!important;box-shadow:0 4px 0 #8A4F00!important}.dsm-me .dsm-i svg{stroke:#1E1407}'
      + 'button.dsm-acct,button.dsm-me{font:inherit;text-align:left;cursor:pointer;width:100%}'
      + '.dsm-acct.on .dsm-i{background:linear-gradient(#DC2626,#991B1B)!important;box-shadow:0 4px 0 #5E1212!important}.dsm-acct.on .dsm-i svg{stroke:#fff}'
      + '.acct-ov{position:fixed;inset:0;z-index:2147483000;background:rgba(0,0,0,.45);display:flex;align-items:center;justify-content:center;padding:16px}'
      + '.acct-bx{max-width:360px;width:100%;background:#F4F6F8;color:#1E252C;border-radius:16px;padding:18px;box-shadow:0 20px 50px rgba(0,0,0,.4);font:14px/1.45 system-ui,-apple-system,"Segoe UI",sans-serif}'
      + 'html[data-theme=night] .acct-bx{background:#454B53;color:#fff}'
      + '.acct-bx>b{display:block;font-size:17px;margin-bottom:6px}.acct-rm{display:flex;gap:10px;align-items:flex-start;margin-top:12px;padding:10px;border-radius:12px;border:1px solid rgba(128,128,128,.35);cursor:pointer;font-size:13px}.acct-rm input{width:20px;height:20px;margin:1px 0 0;accent-color:#1F9D63;flex:none}.acct-rm b{display:block;font-size:14px;margin:0 0 2px}.acct-bx .r{display:flex;gap:8px;justify-content:flex-end;margin-top:14px}'
      + '.acct-bx button{border-radius:10px;padding:9px 14px;font:700 14px system-ui,sans-serif;cursor:pointer;border:1px solid rgba(128,128,128,.45);background:transparent;color:inherit}.acct-bx button.y{background:#991B1B;border-color:#7F1D1D;color:#fff}'
      + '.acct-toast{position:fixed;left:50%;bottom:max(24px,env(safe-area-inset-bottom));transform:translateX(-50%);z-index:2147483001;background:#1F9D63;color:#fff;border-radius:999px;padding:10px 18px;font:700 14px system-ui,sans-serif;box-shadow:0 8px 24px rgba(0,0,0,.3)}';
    (document.head || document.documentElement).appendChild(s);
  }
  function toast(t) { var d = document.createElement('div'); d.className = 'acct-toast'; d.textContent = t; document.body.appendChild(d); setTimeout(function () { d.remove(); }, 2600); }
  function logout() {
    try { var o0 = JSON.parse(localStorage.getItem('dsBackTo') || 'null'); if (!(o0 && Date.now() - o0.t < 3000)) { var mk = window.__dsPlatCur && window.__dsPlatCur(); localStorage.setItem('dsBackTo', JSON.stringify({ k: mk || '', p: location.pathname, t: Date.now() })); } } catch (e) {}
    var p = [];
    try { p.push(fetch('/api/saas/api/auth/logout/', { method: 'POST', credentials: 'include' }).catch(function () {})); } catch (e) {}
    try { p.push(fetch('/api/ao-public.php?a=logout', { method: 'POST', credentials: 'include', headers: { 'Content-Type': 'application/json' }, body: '{}' }).catch(function () {})); } catch (e) {}
    try { localStorage.removeItem('dslsg_cloud_seen'); localStorage.setItem('dslsg_logged_out', '1'); localStorage.removeItem('dsls_session'); sessionStorage.removeItem('dsls_qr_ok'); } catch (e) {}
    /* 2026-11-02 : « Sortir » ferme TOUT — CMS TALQ (lm-gate), accès « 5 plateformes » de la visite (dsPlatOk), Gestion et TALQ rechargées ; à la prochaine entrée le mot de passe (ou Face ID) est redemandé */
    try { sessionStorage.removeItem('dsPlatOk'); sessionStorage.removeItem('dsAskLogin'); sessionStorage.removeItem('dsAfterLogin'); sessionStorage.removeItem('dsDemo'); } catch (e) {}
    try { if (window.__dsLogout) window.__dsLogout(); } catch (e) {}
    srvIn = false; Promise.all(p).then(function () { srvIn = false; paint(); toast('✔ ' + T.done); });
  }
  function ask() {
    var o = document.createElement('div'); o.className = 'acct-ov';
    var rm = !window.__dsRm || window.__dsRm.on();
    o.innerHTML = '<div class="acct-bx" role="dialog" aria-modal="true"><b>⏻ ' + T.ask + '</b>' + T.askT + '<label class="acct-rm"><input type="checkbox" class="rmc"' + (rm ? ' checked' : '') + '><span><b>' + RM[0] + '</b>' + RM[1] + '</span></label><div class="r"><button type="button" class="n">' + T.no + '</button><button type="button" class="y">' + T.yes + '</button></div></div>';
    o.querySelector('.rmc').addEventListener('change', function (e) { var on = e.target.checked; if (window.__dsRm) window.__dsRm.set(on);
      fetch('/api/saas/api/auth/remember/', { method: 'POST', credentials: 'include', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ on: on }) }).catch(function () {}); toast('✔ ' + (on ? RM[2] : RM[3])); });
    o.addEventListener('click', function (e) { if (e.target === o || e.target.closest('.n')) o.remove(); else if (e.target.closest('.y')) { o.remove(); logout(); } });
    document.body.appendChild(o);
  }
  function act(e) { e.preventDefault(); e.stopPropagation(); if (signed()) ask(); else location.href = loginUrl(); }
  window.__dsAcctLogout = function () { logout(); };
  window.__dsAcctAct = function () { if (signed()) ask(); else location.href = loginUrl(); }; window.__dsAcctSigned = function () { return signed(); };
  /* 2026-11-01 : l'état connecté vient du serveur (session), pas seulement de l'appareil */
  var srvIn = null; function srv() { fetch('/api/sso-state.php', { credentials: 'include', cache: 'no-store' }).then(function (r) { return r.json(); }).then(function (j) { var v = !!(j && j.in); if (v === srvIn) return; srvIn = v;
      try { if (v) { localStorage.setItem('dslsg_cloud_seen', '1'); localStorage.removeItem('dslsg_logged_out'); } } catch (e) {} if (window.__dsNm !== (j && j.nom)) window.__dsNm = j && j.nom; paint(); }).catch(function () {}); }
  window.__dsAcctSrv = function () { srvIn = null; srv(); }; setTimeout(srv, 400); window.addEventListener('focus', srv); window.addEventListener('message', function (e) { if (e.origin === location.origin && e.data && e.data.dsLoggedIn) setTimeout(srv, 300); });
  function paintBtn(b) {
    var on = signed(); b.classList.toggle('on', on);
    b.innerHTML = (on ? PWR : '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 4h4a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-4"/><path d="M10 17l5-5-5-5"/><path d="M15 12H4"/></svg>') + '<span>' + (on ? T.out : T.inn) + '</span>';
    b.setAttribute('aria-label', on ? T.out : T.inn); b.title = on ? T.out + ' — ' + T.outS : T.inn;
  }
  function bar() {
    var host = document.querySelector('.utilbar .utilbar-in'); if (!host) return;
    var b = host.querySelector('.ub-acct');
    if (!b) { b = document.createElement('button'); b.type = 'button'; b.className = 'ub-acct'; b.addEventListener('click', act);
      var th = host.querySelector('.theme-btn'); if (th && th.parentNode) th.parentNode.insertBefore(b, th); else host.appendChild(b); }
    paintBtn(b);
    var lb = host.querySelector('.lgh-btn'); if (lb) { var lc = lb.querySelector('.lgh-code'); if (!lc) { lc = document.createElement('b'); lc.className = 'lgh-code'; lb.appendChild(lc); } var lt = (lb.querySelector('.lgh-txt') || {}).textContent || L; lc.textContent = (lt.trim().slice(0, 2) || L).toUpperCase(); }
    var m = host.querySelector('.ub-me');
    if (true) { /* toujours 6 boutons : Mon compte même déconnecté (mène à la connexion puis au profil) */
      if (!m) { m = document.createElement('button'); m.type = 'button'; m.className = 'ub-me'; m.addEventListener('click', openMe); b.parentNode.insertBefore(m, b); }
      m.innerHTML = USR + '<span>' + ME[0] + '</span>'; m.setAttribute('aria-label', ME[0]); m.title = ME[0] + ' — ' + ME[1];
    } else if (m) m.remove();
  }
  function tile() {
    var sh = document.querySelector('.dsm'); if (!sh) return;
    var tiles = sh.querySelectorAll('.dsm-t:not(.pf):not(.dsm-acct)'); if (!tiles.length) return;
    var ref = tiles[tiles.length - 1], on = signed(), t = sh.querySelector('.dsm-acct');
    var want = on ? 'BUTTON' : 'A';
    if (t && t.tagName !== want) { t.remove(); t = null; }
    if (!t) { t = document.createElement(on ? 'button' : 'a'); if (on) t.type = 'button'; t.className = ref.className + ' dsm-acct'; t.innerHTML = ref.innerHTML; ref.parentNode.insertBefore(t, ref.nextSibling); }
    t.classList.toggle('on', on);
    var ic = t.querySelector('.dsm-i') || t.querySelector('svg') && t.querySelector('svg').parentNode;
    var sv = t.querySelector('svg'); if (sv) sv.outerHTML = on ? PWR : '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 4h4a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-4"/><path d="M10 17l5-5-5-5"/><path d="M15 12H4"/></svg>';
    var bb = t.querySelector('b'), sm = t.querySelector('small'); if (bb) bb.textContent = on ? T.out : T.inn; if (sm) sm.textContent = on ? T.outS : T.innS;
    if (!on) t.setAttribute('href', loginUrl());
    var me = sh.querySelector('.dsm-me');
    if (true) { /* toujours visible : déconnecté, il mène à la connexion puis ouvre « Mon Profil » */
      if (!me) { me = document.createElement('button'); me.type = 'button'; me.className = ref.className + ' dsm-me'; me.innerHTML = ref.innerHTML; me.addEventListener('click', openMe); t.parentNode.insertBefore(me, t); }
      var ms = me.querySelector('svg'); if (ms) ms.outerHTML = USR;
      var mb = me.querySelector('b'), mm = me.querySelector('small'); if (mb) mb.textContent = ME[0]; if (mm) mm.textContent = ME[1];
    }
    band(sh);
  }
  /* bandeau unique : 👤 Mon compte · Contacts · ⏻ Déconnexion (Connexion si déconnecté) */
  function band(sh) {
    var acc = sh.querySelector('.dsm-acct'); if (!acc) return;
    var g = acc.closest('.dsm-g') || acc.parentNode;
    var bd = sh.querySelector('.dsm-band');
    if (!bd) { bd = document.createElement('div'); bd.className = 'dsm-band'; g.appendChild(bd); }
    var ct = null; [].forEach.call(sh.querySelectorAll('.dsm-t:not(.dsm-me):not(.dsm-acct)'), function (a) { if (/(^|\/)contact(\b|$)/.test(a.getAttribute('href') || '')) ct = a; });
    var me = sh.querySelector('.dsm-me');
    [me, ct, acc].forEach(function (x) { if (x) bd.appendChild(x); });
    bd.style.gridTemplateColumns = 'repeat(' + bd.children.length + ',1fr)';
  }
  function paint() { css(); bar(); tile(); }
  var Tm = 0;
  function boot() {
    paint();
    new MutationObserver(function () { if (Tm) return; Tm = requestAnimationFrame(function () { Tm = 0; var sh = document.querySelector('.dsm'); if ((sh && !sh.querySelector('.dsm-acct')) || !document.querySelector('.utilbar .ub-acct')) paint(); }); }).observe(document.body, { childList: true, subtree: true });
    document.addEventListener('click', function (e) { var m = e.target.closest && e.target.closest('.dsm-me'); if (m) { e.preventDefault(); e.stopImmediatePropagation(); openMe(); return; } var t = e.target.closest && e.target.closest('.dsm-acct.on'); if (!t) return; e.preventDefault(); e.stopImmediatePropagation(); ask(); }, true);
    window.addEventListener('storage', function (e) { if (/dslsg_/.test(e.key || '')) paint(); });
    window.addEventListener('pageshow', paint);
  }
  if (document.body) boot(); else document.addEventListener('DOMContentLoaded', boot);
})();

/* changement de langue sans recharger : libellés des plateformes de la barre du haut */
window.addEventListener("dsls-lang",function(){var SH=window.__dslsSH;if(!SH)return;var T=SH[window.__dslsLg()]||SH.fr;[].forEach.call(document.querySelectorAll("a"),function(a){var k=a.__k3k,t=k&&a.querySelector(".k3t");if(t&&T[k])t.textContent=T[k]})});

/* D-SLS — menu ☰ téléphone : tout le menu tient dans l'écran, sans glisser vers le bas.
   On compacte par paliers (cases en ligne, puis sans sous-titre, puis plus petites) jusqu'à ce que tout soit visible. (2026-10-30) */
(function () {
  'use strict';
  if (window.__dsmFit) return; window.__dsmFit = 1;
  var C = '.dsm.dsm-f1 .dsm-g>.dsm-t{display:flex!important;flex-direction:row!important;align-items:center!important;gap:10px!important;min-height:0!important;height:auto!important;padding:9px 10px!important;border-radius:14px!important}'
    + '.dsm.dsm-f1 .dsm-g>.dsm-t .dsm-i{width:40px!important;height:40px!important;flex:0 0 40px!important;margin:0!important}.dsm.dsm-f1 .dsm-g>.dsm-t .dsm-i svg{width:20px!important;height:20px!important}'
    + '.dsm.dsm-f1 .dsm-g>.dsm-t .dsm-x{min-width:0;flex:1}.dsm.dsm-f1 .dsm-g>.dsm-t b{font-size:15px!important;line-height:1.15!important;display:block}.dsm.dsm-f1 .dsm-g>.dsm-t small{font-size:11.5px!important;line-height:1.2!important;display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}'
    + '.dsm.dsm-f1 .dsm-g{gap:8px!important;margin-bottom:6px!important}.dsm.dsm-f1 .dsm-lbl{margin:6px 2px 6px!important}.dsm.dsm-f1 .dsm-hd{padding-top:4px!important;padding-bottom:4px!important}.dsm.dsm-f1 .dsm-band{padding:6px!important}.dsm.dsm-f1 .dsm-band>.dsm-t{padding:7px 4px 6px!important;gap:5px!important}.dsm.dsm-f1 .dsm-band>.dsm-t .dsm-i{width:36px!important;height:36px!important}'
    + '.dsm.dsm-f2 .dsm-g>.dsm-t small{display:none!important}.dsm.dsm-f2 .dsm-g>.dsm-t{padding:7px 9px!important}.dsm.dsm-f2 .dsm-g>.dsm-t .dsm-i{width:34px!important;height:34px!important;flex-basis:34px!important}.dsm.dsm-f2 .dsm-g>.dsm-t b{font-size:14px!important}'
    + '.dsm.dsm-f3 .dsm-g>.dsm-t{padding:5px 8px!important;gap:8px!important}.dsm.dsm-f3 .dsm-g>.dsm-t .dsm-i{width:28px!important;height:28px!important;flex-basis:28px!important;border-radius:8px!important}.dsm.dsm-f3 .dsm-g>.dsm-t .dsm-i svg{width:16px!important;height:16px!important}.dsm.dsm-f3 .dsm-g>.dsm-t b{font-size:13px!important}.dsm.dsm-f3 .dsm-g{gap:6px!important}.dsm.dsm-f3 .dsm-lbl{margin:3px 2px 4px!important;font-size:10px!important}.dsm.dsm-f3 .dsm-band>.dsm-t .dsm-i{width:30px!important;height:30px!important}.dsm.dsm-f3 .dsm-band>.dsm-t b{font-size:12px!important}.dsm.dsm-f3 .dsm-cta a{padding-top:9px!important;padding-bottom:9px!important}';
  C += '.dsm.dsm-fill .dsm-bd{display:flex!important;flex-direction:column!important}.dsm.dsm-fill .dsm-bd>.dsm-lbl{flex:none}.dsm.dsm-fill .dsm-bd>.dsm-g{flex-basis:0!important;min-height:0;grid-auto-rows:1fr!important;align-content:stretch!important}.dsm.dsm-fill .dsm-g>.dsm-t,.dsm.dsm-fill .dsm-band{height:100%!important;box-sizing:border-box}.dsm.dsm-fill .dsm-band>.dsm-t{height:100%!important}';
  function css() { if (document.getElementById('dsmFitCss')) return; var s = document.createElement('style'); s.id = 'dsmFitCss'; s.textContent = C; (document.head || document.documentElement).appendChild(s); }
  function over(sh) { var bd = sh.querySelector('.dsm-bd'); if (bd && bd.scrollHeight > bd.clientHeight + 2) return true; return sh.scrollHeight > sh.clientHeight + 2; }
  /* bouton « Appeler » : gardé visible mais les appels sont désactivés (2026-10-30) */
  var WX = { fr: ['WeChat', 'Scannez avec WeChat : la discussion avec D-SLS s\'ouvre directement', 'Pas de WeChat ? Écrivez-nous ici, sur le site.', 'Ouvrir WeChat', 'Écrire ici'],
    it: ['WeChat', 'Scansiona con WeChat: la chat con D-SLS si apre subito', 'Niente WeChat? Scrivici qui, sul sito.', 'Apri WeChat', 'Scrivi qui'],
    en: ['WeChat', 'Scan with WeChat: the chat with D-SLS opens directly', 'No WeChat? Write to us here, on the site.', 'Open WeChat', 'Write here'],
    es: ['WeChat', 'Escanee con WeChat: el chat con D-SLS se abre directamente', '¿Sin WeChat? Escríbanos aquí, en el sitio.', 'Abrir WeChat', 'Escribir aquí'],
    ar: ['WeChat', 'امسح عبر WeChat: تُفتح المحادثة مع D-SLS مباشرة', 'لا تملك WeChat؟ راسلنا هنا على الموقع.', 'فتح WeChat', 'اكتب هنا'] };
  var WXI = '<svg viewBox="0 0 24 24" aria-hidden="true" style="fill:currentColor;stroke:none"><path d="M9.2 4C5.2 4 2 6.7 2 10c0 1.9 1 3.6 2.7 4.7L4 17l2.6-1.3c.8.2 1.7.4 2.6.4h.5a5.6 5.6 0 0 1-.2-1.5c0-3.4 3.2-6.1 7.2-6.1h.3C16.4 5.9 13.1 4 9.2 4zM6.8 8.2a1 1 0 1 1 0 2 1 1 0 0 1 0-2zm4.8 0a1 1 0 1 1 0 2 1 1 0 0 1 0-2zM16.7 10c-3.2 0-5.8 2.2-5.8 4.9s2.6 4.9 5.8 4.9c.7 0 1.3-.1 2-.3L21 20.6l-.6-2c1.4-.9 2.2-2.2 2.2-3.7 0-2.7-2.6-4.9-5.9-4.9zm-2 2.6a.8.8 0 1 1 0 1.6.8.8 0 0 1 0-1.6zm4 0a.8.8 0 1 1 0 1.6.8.8 0 0 1 0-1.6z"/></svg>';
  function wxOpen() {
    try { css(); } catch (e) {}
    var L = (window.__dslsLg && window.__dslsLg()) || 'fr', T = WX[L] || WX.fr;
    var o = document.createElement('div'); o.className = 'wx-ov';
    o.innerHTML = '<div class="wx-bx" role="dialog" aria-modal="true"><b>' + WXI + ' WeChat — D-SLS</b><p>' + T[1] + '</p><img src="/assets/img/wecom-kf-qr.webp?v=1" alt="QR WeChat D-SLS" width="260" height="260"><small>' + T[2] + '</small><div class="wx-r"><a class="wx-go" href="https://work.weixin.qq.com/kfid/kfc407d0a5b3ff2f824" target="_blank" rel="noopener">' + T[3] + '</a><button type="button" class="wx-x wx-site">' + T[4] + '</button></div></div>';
    o.addEventListener('click', function (e) { if (e.target.closest('.wx-site')) { o.remove(); if (window.dslsChat) window.dslsChat.open(); return; } if (e.target === o) o.remove(); });
    document.body.appendChild(o);
  }
  C += '.dsm-cta a.dsm-wx{background:#07C160!important;color:#fff!important;border-color:#05A653!important;opacity:1!important;cursor:pointer}.dsm-cta a.dsm-wx svg{width:20px;height:20px}'
    + '.wx-ov{position:fixed;inset:0;z-index:2147483000;background:rgba(0,0,0,.55);display:flex;align-items:center;justify-content:center;padding:16px}'
    + '.wx-bx{width:100%;max-width:340px;background:#2D3239;color:#fff;border-radius:18px;padding:16px;text-align:center;box-shadow:0 20px 50px rgba(0,0,0,.5);font:14px/1.4 system-ui,-apple-system,sans-serif}'
    + '.wx-bx b{display:flex;align-items:center;justify-content:center;gap:8px;font-size:17px;color:#2BD47A}.wx-bx b svg{width:24px;height:24px}.wx-bx p{margin:6px 0 10px}'
    + '.wx-bx img{display:block;width:min(260px,70vw);height:auto;margin:0 auto 10px;border-radius:12px;background:#fff;-webkit-touch-callout:default}.wx-bx small{display:block;color:#C3C9D1;font-size:12px}'
    + '.wx-r{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:12px}.wx-r a,.wx-r button{border-radius:12px;padding:11px;font:800 14px system-ui,sans-serif;text-decoration:none;cursor:pointer}'
    + '.wx-go{background:#07C160;color:#fff;box-shadow:0 4px 0 #04803F}.wx-x{background:linear-gradient(180deg,#5A6472,#3A424D);color:#fff;border:1px solid #2A3038;box-shadow:0 4px 0 #1E232A}';
  window.__wxOpen = wxOpen;
  function noCall(sh) {
    [].forEach.call(sh.querySelectorAll('.dsm-cta a[href^="tel:"], .dsm-cta a.dsm-nocall'), function (a) {
      if (a.classList.contains('dsm-wx')) return;
      a.removeAttribute('href'); a.classList.remove('dsm-nocall'); a.classList.add('dsm-wx'); a.setAttribute('role', 'button'); a.innerHTML = WXI + 'WeChat';
      a.addEventListener('click', function (e) { e.preventDefault(); e.stopPropagation();
        /* téléphone : ouvre directement le profil WeChat de D-SLS (lien officiel du QR) ; ordinateur : affiche le QR à scanner */
        /* téléphone : ouvre directement la discussion WeChat avec le service client D-SLS (WeCom) ; ordinateur : QR à scanner + « Écrire ici » */
        var mob = /iPhone|iPad|iPod|Android|Mobile/i.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
        if (mob) { location.href = 'https://work.weixin.qq.com/kfid/kfc407d0a5b3ff2f824'; return; }
        try { document.querySelector('.dsm-sw').click(); } catch (x) {} setTimeout(wxOpen, 280); }, true);
    });
  }
  function noCallOld(sh) {
    [].forEach.call(sh.querySelectorAll('.dsm-cta a[href^="tel:"]'), function (a) {
      a.removeAttribute('href'); a.setAttribute('aria-disabled', 'true'); a.classList.add('dsm-nocall');
      a.addEventListener('click', function (e) { e.preventDefault(); e.stopPropagation();
        var L = (window.__dslsLg && window.__dslsLg()) || 'fr', M = { fr: 'Appels désactivés — écrivez-nous sur WhatsApp', it: 'Chiamate disattivate — scriveteci su WhatsApp', en: 'Calls disabled — message us on WhatsApp', es: 'Llamadas desactivadas — escríbanos por WhatsApp', ar: 'المكالمات معطلة — راسلونا عبر واتساب' };
        var d = document.createElement('div'); d.textContent = M[L] || M.fr; d.style.cssText = 'position:fixed;left:50%;bottom:calc(90px + env(safe-area-inset-bottom,0px));transform:translateX(-50%);z-index:2147483001;background:#20252B;color:#fff;border:1px solid rgba(255,255,255,.2);border-radius:999px;padding:10px 16px;font:700 13.5px system-ui,sans-serif;box-shadow:0 8px 24px rgba(0,0,0,.4);max-width:90vw;text-align:center';
        document.body.appendChild(d); setTimeout(function () { d.remove(); }, 2600); }, true);
    });
  }
  C += '.dsm-cta a.dsm-nocall{opacity:.55;cursor:default}';
  function fit() {
    var sh = document.querySelector('.dsm'); if (!sh || !sh.classList.contains('on')) return;
    noCall(sh);
    css(); sh.classList.remove('dsm-f1', 'dsm-f2', 'dsm-f3', 'dsm-fill');
    var lv = ['dsm-f1', 'dsm-f2', 'dsm-f3'];
    for (var i = 0; i < lv.length && over(sh); i++) sh.classList.add(lv[i]);
    /* puis on étire les cases pour occuper tout l'écran (pas d'espace vide en bas) */
    if (sh.classList.contains('dsm-f1') || true) { if (!sh.classList.contains('dsm-f1')) sh.classList.add('dsm-f1');
      [].forEach.call(sh.querySelectorAll('.dsm-bd>.dsm-g'), function (g) { var r = Math.round(g.getBoundingClientRect().height) || 1; g.style.flexGrow = String(r); });
      sh.classList.add('dsm-fill'); if (over(sh)) { sh.classList.remove('dsm-fill'); } }
  }
  var W = 0;
  function watch() {
    var sh = document.querySelector('.dsm'); if (!sh || sh.__fitW) return; sh.__fitW = 1;
    var was = false; new MutationObserver(function () { var on = sh.classList.contains('on'); if (on && !was) { fit(); setTimeout(fit, 120); setTimeout(fit, 400); } was = on; }).observe(sh, { attributes: true, attributeFilter: ['class'] });
    fit();
  }
  setInterval(watch, 700);
  window.addEventListener('resize', function () { clearTimeout(W); W = setTimeout(fit, 150); });
})();


/* D-SLS — messagerie du site : le visiteur écrit tout de suite à D-SLS (bouton WeChat du menu).
   Les messages arrivent par e-mail à sa@d-sls.it et dans www.d-sls.it/chat/ ; les réponses s'affichent ici. (2026-10-30) */
(function () {
  'use strict';
  if (window.dslsChat) return;
  var API = '/api/chat.php?a=';
  var L = (window.__dslsLg && window.__dslsLg()) || 'fr'; if (['fr', 'it', 'en', 'es', 'ar'].indexOf(L) < 0) L = 'fr';
  var T = {
    fr: { t: 'Écrire à D-SLS', s: 'Réponse rapide · français, italiano, english, العربية, 中文', n: 'Votre nom', c: 'E-mail ou téléphone', w: 'ID WeChat (facultatif)', m: 'Votre message…', send: 'Envoyer', hi: 'Bonjour 👋 Écrivez votre message : nous vous répondons ici et par e-mail.', wx: 'Ou sur WeChat', sent: 'Envoyé', err: 'Envoi impossible, réessayez', me: 'Vous', them: 'D-SLS' },
    it: { t: 'Scrivi a D-SLS', s: 'Risposta rapida · italiano, français, english, العربية, 中文', n: 'Il tuo nome', c: 'E-mail o telefono', w: 'ID WeChat (facoltativo)', m: 'Il tuo messaggio…', send: 'Invia', hi: 'Ciao 👋 Scrivi il tuo messaggio: ti rispondiamo qui e via e-mail.', wx: 'Oppure su WeChat', sent: 'Inviato', err: 'Invio non riuscito, riprova', me: 'Tu', them: 'D-SLS' },
    en: { t: 'Write to D-SLS', s: 'Quick reply · English, français, italiano, العربية, 中文', n: 'Your name', c: 'E-mail or phone', w: 'WeChat ID (optional)', m: 'Your message…', send: 'Send', hi: 'Hello 👋 Write your message: we reply here and by e-mail.', wx: 'Or on WeChat', sent: 'Sent', err: 'Could not send, try again', me: 'You', them: 'D-SLS' },
    es: { t: 'Escribir a D-SLS', s: 'Respuesta rápida · español, français, english, العربية, 中文', n: 'Su nombre', c: 'E-mail o teléfono', w: 'ID WeChat (opcional)', m: 'Su mensaje…', send: 'Enviar', hi: 'Hola 👋 Escriba su mensaje: le respondemos aquí y por e-mail.', wx: 'O por WeChat', sent: 'Enviado', err: 'No se pudo enviar, inténtelo de nuevo', me: 'Usted', them: 'D-SLS' },
    ar: { t: 'راسل D-SLS', s: 'رد سريع · العربية، français، english، 中文', n: 'اسمك', c: 'البريد أو الهاتف', w: 'معرف WeChat (اختياري)', m: 'رسالتك…', send: 'إرسال', hi: 'مرحباً 👋 اكتب رسالتك: نرد عليك هنا وعبر البريد.', wx: 'أو عبر WeChat', sent: 'تم الإرسال', err: 'تعذر الإرسال، أعد المحاولة', me: 'أنت', them: 'D-SLS' }
  }[L];
  var K = 'dsls_chat_tok';
  function get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function set(k, v) { try { if (v === null) localStorage.removeItem(k); else localStorage.setItem(k, v); } catch (e) {} }
  try { var q = new URLSearchParams(location.search).get('dslschat'); if (q && /^[a-f0-9]{32}$/.test(q)) { set(K, q); setTimeout(function () { open(); }, 900); } } catch (e) {}
  var tok = get(K), last = 0, box = null, timer = 0, seen = +(get(K + '_seen') || 0);
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function api(a, b) { return fetch(API + a, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(b || {}) }).then(function (r) { return r.json(); }); }
  function css() {
    if (document.getElementById('dchCss')) return; var s = document.createElement('style'); s.id = 'dchCss';
    s.textContent = '.dch-ov{position:fixed;left:0;top:0;width:100vw;height:100dvh;max-width:100%;overflow:hidden;z-index:2147482990;background:rgba(0,0,0,.45);display:flex;align-items:flex-end;justify-content:center}'
      + '@media(min-width:700px){.dch-ov{align-items:center}}'
      + '.dch{width:100%;max-width:min(440px,100vw);box-sizing:border-box;height:min(640px,calc(100dvh - 30px));background:#2D3239;color:#fff;border-radius:20px 20px 0 0;display:flex;flex-direction:column;box-shadow:0 -10px 40px rgba(0,0,0,.5);font:15px/1.4 system-ui,-apple-system,"Segoe UI",sans-serif;overflow:hidden;padding-bottom:env(safe-area-inset-bottom,0px)}'
      + '@media(min-width:700px){.dch{border-radius:20px}}'
      + '.dch-h{display:flex;align-items:center;gap:10px;padding:12px 14px;background:linear-gradient(180deg,#07C160,#05A653);color:#fff}.dch-h svg{width:28px;height:28px;flex:none;fill:#fff}.dch-h b{display:block;font-size:16px}.dch-h small{display:block;font-size:11.5px;opacity:.9}.dch-h .dch-x{margin-left:auto;width:36px;height:36px;border-radius:10px;border:1px solid rgba(255,255,255,.45);background:rgba(255,255,255,.18);color:#fff;font-size:20px;cursor:pointer;flex:none}'
      + '.dch-l{flex:1;overflow-y:auto;padding:12px;display:flex;flex-direction:column;gap:8px;background:#23272D}'
      + '.dch-m{max-width:82%;padding:9px 12px;border-radius:14px;white-space:pre-wrap;word-wrap:break-word;font-size:14.5px}.dch-m.c{align-self:flex-end;background:#07C160;color:#fff;border-bottom-right-radius:4px}.dch-m.a{align-self:flex-start;background:#3A424D;border-bottom-left-radius:4px}.dch-m.sys{align-self:center;background:transparent;color:#AEB5BF;font-size:13px;text-align:center}.dch-m i{display:block;font-style:normal;font-size:10.5px;opacity:.75;margin-top:3px}'
      + '.dch-f{display:flex;flex-direction:column;gap:8px;padding:10px 12px;background:#2D3239;border-top:1px solid rgba(255,255,255,.08)}'
      + '.dch-f input,.dch-f textarea{width:100%;box-sizing:border-box;border:1px solid #1C2026;border-bottom-color:#5E6875;border-radius:12px;padding:10px 12px;background:linear-gradient(180deg,#363D47,#48505C);color:#fff;font:600 16px system-ui,sans-serif;box-shadow:inset 0 3px 6px rgba(0,0,0,.5);resize:none}.dch-f input::placeholder,.dch-f textarea::placeholder{color:#C3C9D1}.dch-f input:focus,.dch-f textarea:focus{outline:none;border-color:#2BD47A}'
      + '.dch-row{display:flex;gap:8px;align-items:flex-end}.dch-row textarea{flex:1;min-height:44px;max-height:120px}'
      + '.dch-go{flex:none;height:44px;padding:0 16px;border-radius:12px;border:1px solid #05A653;background:linear-gradient(180deg,#2BD47A,#07A653);color:#fff;font:800 15px system-ui,sans-serif;box-shadow:0 4px 0 #04803F;cursor:pointer}.dch-go:active{transform:translateY(3px);box-shadow:0 1px 0 #04803F}.dch-go[disabled]{opacity:.6}'
      + '.dch-wx{font-size:12.5px;color:#9FE7BF;text-align:center;cursor:pointer;text-decoration:underline;background:none;border:0;padding:0}'
      + '.dch-hp{position:absolute;left:-9999px;width:1px;height:1px;opacity:0}';
    document.head.appendChild(s);
  }
  function add(m) {
    if (!box) return; var l = box.querySelector('.dch-l'), d = document.createElement('div');
    d.className = 'dch-m ' + m.who; var t = ''; try { t = new Date(m.at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }); } catch (e) {}
    d.innerHTML = esc(m.body) + (m.who === 'sys' ? '' : '<i>' + (m.who === 'c' ? T.me : T.them) + (t ? ' · ' + t : '') + '</i>');
    l.appendChild(d); l.scrollTop = l.scrollHeight;
    if (m.id) { last = Math.max(last, m.id); if (m.who === 'a') { seen = Math.max(seen, m.id); set(K + '_seen', String(seen)); badge(0); } }
  }
  function poll() { if (!tok) return; api('poll', { tok: tok, after: last }).then(function (d) { if (d && d.gone) { tok = null; set(K, null); return; } (d.msgs || []).forEach(add); }).catch(function () {}); }
  function form() {
    var f = box.querySelector('.dch-f'), first = !tok;
    f.innerHTML = (first ? '<input class="dch-n" autocomplete="name" placeholder="' + T.n + '"><input class="dch-c" autocomplete="email" inputmode="email" placeholder="' + T.c + '"><input class="dch-w" autocomplete="off" autocapitalize="off" placeholder="' + T.w + '">' : '')
      + '<input class="dch-hp" name="website" tabindex="-1" autocomplete="off"><div class="dch-row"><textarea class="dch-t" rows="1" placeholder="' + T.m + '"></textarea><button type="button" class="dch-go">' + T.send + '</button></div>'
      + '<button type="button" class="dch-wx">' + T.wx + '</button>';
    var ta = f.querySelector('.dch-t'), go = f.querySelector('.dch-go');
    ta.addEventListener('input', function () { ta.style.height = 'auto'; ta.style.height = Math.min(120, ta.scrollHeight) + 'px'; });
    ta.addEventListener('keydown', function (e) { if (e.key === 'Enter' && !e.shiftKey && !('ontouchstart' in window)) { e.preventDefault(); go.click(); } });
    f.querySelector('.dch-wx').onclick = function () { var mob = /iPhone|iPad|iPod|Android|Mobile/i.test(navigator.userAgent); if (mob) location.href = 'https://work.weixin.qq.com/kfid/kfc407d0a5b3ff2f824'; else { close(); if (window.__wxOpen) window.__wxOpen(); } };
    go.onclick = function () {
      var text = ta.value.trim(); if (!text) { ta.focus(); return; }
      var body = { tok: tok, text: text, after: last, lang: L, page: location.pathname, website: f.querySelector('.dch-hp').value };
      if (!tok) { body.name = (f.querySelector('.dch-n').value || '').trim(); var wid = (f.querySelector('.dch-w').value || '').trim(); body.contact = (f.querySelector('.dch-c').value || '').trim(); if (wid) body.contact = (body.contact ? body.contact + ' · ' : '') + 'WeChat: ' + wid; if (!body.name) { f.querySelector('.dch-n').focus(); return; } if (!body.contact) { f.querySelector('.dch-c').focus(); return; } }
      go.disabled = true;
      api('send', body).then(function (d) {
        go.disabled = false; if (!d || !d.ok) { add({ who: 'sys', body: (d && d.error) || T.err }); return; }
        if (!tok && d.tok) { tok = d.tok; set(K, tok); }
        ta.value = ''; ta.style.height = ''; (d.msgs || []).forEach(add); if (first) { first = false; form(); }
      }).catch(function () { go.disabled = false; add({ who: 'sys', body: T.err }); });
    };
    setTimeout(function () { (first ? f.querySelector('.dch-n') : ta).focus(); }, 60);
  }
  function open() {
    css(); if (box) return; last = 0;
    var o = document.createElement('div'); o.className = 'dch-ov';
    o.innerHTML = '<div class="dch" role="dialog" aria-modal="true" dir="' + (L === 'ar' ? 'rtl' : 'ltr') + '"><div class="dch-h"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9.2 4C5.2 4 2 6.7 2 10c0 1.9 1 3.6 2.7 4.7L4 17l2.6-1.3c.8.2 1.7.4 2.6.4h.5a5.6 5.6 0 0 1-.2-1.5c0-3.4 3.2-6.1 7.2-6.1h.3C16.4 5.9 13.1 4 9.2 4zM6.8 8.2a1 1 0 1 1 0 2 1 1 0 0 1 0-2zm4.8 0a1 1 0 1 1 0 2 1 1 0 0 1 0-2zM16.7 10c-3.2 0-5.8 2.2-5.8 4.9s2.6 4.9 5.8 4.9c.7 0 1.3-.1 2-.3L21 20.6l-.6-2c1.4-.9 2.2-2.2 2.2-3.7 0-2.7-2.6-4.9-5.9-4.9zm-2 2.6a.8.8 0 1 1 0 1.6.8.8 0 0 1 0-1.6zm4 0a.8.8 0 1 1 0 1.6.8.8 0 0 1 0-1.6z"/></svg><div><b>' + T.t + '</b><small>' + T.s + '</small></div><button type="button" class="dch-x" aria-label="✕">✕</button></div><div class="dch-l"></div><div class="dch-f"></div></div>';
    o.addEventListener('click', function (e) { if (e.target === o || e.target.closest('.dch-x')) close(); });
    document.body.appendChild(o); box = o;
    add({ who: 'sys', body: T.hi }); form(); poll();
    clearInterval(timer); timer = setInterval(function () { if (!document.hidden) poll(); }, 5000);
  }
  function close() { if (box) box.remove(); box = null; clearInterval(timer); }
  function badge(n) { [].forEach.call(document.querySelectorAll('.dsm-wx'), function (b) { var x = b.querySelector('.dch-bd'); if (n > 0) { if (!x) { x = document.createElement('span'); x.className = 'dch-bd'; x.style.cssText = 'margin-left:6px;min-width:18px;height:18px;border-radius:9px;background:#D9442B;color:#fff;font:800 11px/18px system-ui;display:inline-block;text-align:center;padding:0 5px'; b.appendChild(x); } x.textContent = n; } else if (x) x.remove(); }); }
  /* au chargement : signale une réponse non lue sur le bouton WeChat */
  if (tok) setTimeout(function () { api('poll', { tok: tok, after: seen }).then(function (d) { var n = (d.msgs || []).filter(function (m) { return m.who === 'a'; }).length; if (n) { var t = setInterval(function () { if (document.querySelector('.dsm-wx')) { badge(n); clearInterval(t); } }, 1000); setTimeout(function () { clearInterval(t); }, 60000); } }).catch(function () {}); }, 2500);
  window.dslsChat = { open: open, close: close };
})();

/* D-SLS — en-tête téléphone : loupe en carré verre 3D + bouton « ☰ Menu » en verre (choix n° 3, 2026-10-30) */
(function () {
  'use strict';
  if (window.__hdrGlass) return; window.__hdrGlass = 1;
  var L = (window.__dslsLg && window.__dslsLg()) || 'fr', MW = { fr: 'Menu', it: 'Menu', en: 'Menu', es: 'Menú', ar: 'القائمة' }[L] || 'Menu';
  var MI = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg>';
  var G = 'background:linear-gradient(180deg,rgba(255,255,255,.22),rgba(255,255,255,.07))!important;border:1px solid rgba(255,255,255,.38)!important;color:#fff!important;box-shadow:0 4px 0 rgba(0,0,0,.45),inset 0 1px 0 rgba(255,255,255,.55)!important;-webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px)';
  var GD = 'background:linear-gradient(180deg,rgba(255,255,255,.95),rgba(226,231,237,.85))!important;border-color:rgba(30,37,44,.22)!important;color:#1E252C!important;box-shadow:0 4px 0 rgba(30,37,44,.22),inset 0 1px 0 #fff!important';
  var C = '@media(max-width:900px){'
    + 'html body .topbar .utils .search-btn,html body .topbar .burger{' + G + ';height:46px!important;min-height:46px!important;border-radius:12px!important;display:inline-flex!important;align-items:center!important;justify-content:center!important;gap:7px!important;margin:0!important;cursor:pointer;transition:transform .08s}'
    + 'html body .topbar .utils .search-btn{width:46px!important;min-width:46px!important;padding:0!important}html body .topbar .utils .search-btn span{display:none!important}'
    + 'html body .topbar .burger{width:auto!important;padding:0 14px!important;font:800 15px/1 system-ui,-apple-system,sans-serif!important;letter-spacing:0!important}'
    + 'html body .topbar .utils .search-btn svg,html body .topbar .burger svg{width:22px!important;height:22px!important;fill:none;stroke:currentColor!important;stroke-width:2.1!important;stroke-linecap:round;stroke-linejoin:round;flex:none}'
    + 'html body .topbar .utils .search-btn:active,html body .topbar .burger:active{transform:translateY(3px)!important;box-shadow:0 1px 0 rgba(0,0,0,.45)!important}'
    + 'html[data-theme=day] body .topbar .utils .search-btn,html[data-theme=day] body .topbar .burger{' + GD + '}'
    + 'html body .topbar .utils{gap:8px!important}}';
  function css() { if (document.getElementById('hdrGlassCss')) return; var s = document.createElement('style'); s.id = 'hdrGlassCss'; s.textContent = C; (document.head || document.documentElement).appendChild(s); }
  function burger() { var b = document.querySelector('.topbar .burger') || document.querySelector('.burger'); if (!b || b.getAttribute('data-glass')) return; b.setAttribute('data-glass', '1'); b.innerHTML = MI + '<span>' + MW + '</span>'; }
  function run() { css(); burger(); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run); else run();
  setTimeout(run, 800);
})();

/* D-SLS — barre du haut téléphone : mot doré sous chaque bouton + flèche Retour en verre (choix n° 5, 2026-10-30) */
(function () {
  'use strict';
  if (window.__ubLabels) return; window.__ubLabels = 1;
  var L = (window.__dslsLg && window.__dslsLg()) || 'fr';
  var W = { fr: ['Retour', 'Étude', 'Compte', 'Sortir', 'Entrer', 'Écran', 'Jour', 'Nuit'], it: ['Indietro', 'Studio', 'Account', 'Esci', 'Accedi', 'Schermo', 'Giorno', 'Notte'], en: ['Back', 'Study', 'Account', 'Log out', 'Log in', 'Screen', 'Day', 'Night'], es: ['Volver', 'Estudio', 'Cuenta', 'Salir', 'Entrar', 'Pantalla', 'Día', 'Noche'], ar: ['رجوع', 'دراسة', 'حسابي', 'خروج', 'دخول', 'الشاشة', 'نهار', 'ليل'] }[L] || null;
  if (!W) W = ['Retour', 'Étude', 'Compte', 'Quitter', 'Entrer', 'Écran', 'Jour', 'Nuit'];
  var Q = ['.ub-back', '.lgh-btn', '.ub-photo-m', '.ub-me', '.ub-acct', '#dslsFsBtn', '.theme-btn'];
  var G = 'background:linear-gradient(180deg,rgba(255,255,255,.22),rgba(255,255,255,.07))!important;border:1px solid rgba(255,255,255,.38)!important;color:#fff!important;box-shadow:0 4px 0 rgba(0,0,0,.45),inset 0 1px 0 rgba(255,255,255,.55)!important';
  var C = '@media(max-width:760px){'
    + 'html body .utilbar .utilbar-in{padding-bottom:20px!important;overflow:visible!important}html body .utilbar,html body .utilbar .ub-links,html body .utilbar .lg-hud{overflow:visible!important}'
    + 'html body .utilbar .ub-links > .ub-back,html body .utilbar .ub-back{' + G + ';position:relative!important;flex:1 1 0!important;width:auto!important;min-width:0!important;height:54px!important;border-radius:14px!important;display:inline-grid!important;place-items:center!important;padding:0!important;margin:0!important}'
    + 'html body .utilbar .ub-back svg{width:26px!important;height:26px!important;stroke:#fff!important;fill:none!important}html body .utilbar .ub-back *{background:none!important;box-shadow:none!important;border:0!important;color:#fff!important}html body .utilbar .ub-back span{display:none!important}'
    + 'html[data-theme=day] body .utilbar .ub-back{background:linear-gradient(180deg,rgba(255,255,255,.95),rgba(226,231,237,.85))!important;border-color:rgba(30,37,44,.22)!important;color:#1E252C!important;box-shadow:0 4px 0 rgba(30,37,44,.22),inset 0 1px 0 #fff!important}html[data-theme=day] body .utilbar .ub-back svg{stroke:#1E252C!important}html[data-theme=day] body .utilbar .ub-back *{color:#1E252C!important}'
    + 'html body .utilbar .lgh-code{display:none!important}'
    + Q.map(function (q) { return 'html body .utilbar ' + q + '[data-lb]::after'; }).join(',') + '{content:attr(data-lb)!important;display:block!important;position:absolute!important;left:50%!important;top:100%!important;right:auto!important;bottom:auto!important;width:auto!important;height:auto!important;margin:7px 0 0!important;transform:translateX(-50%)!important;font:800 10.5px/1 system-ui,-apple-system,sans-serif!important;letter-spacing:0!important;color:#F3A33A!important;white-space:nowrap!important;pointer-events:none!important;background:none!important;border:0!important;box-shadow:none!important;opacity:1!important;filter:none!important;animation:none!important}'
    + Q.map(function (q) { return 'html[data-theme=day] body .utilbar ' + q + '[data-lb]::after'; }).join(',') + '{color:#B86A00!important}'
    + '}';
  function css() { if (document.getElementById('ubLbCss')) return; var s = document.createElement('style'); s.id = 'ubLbCss'; s.textContent = C; (document.head || document.documentElement).appendChild(s); }
  function set(q, t) { var e = document.querySelector('.utilbar ' + q); if (e && e.getAttribute('data-lb') !== t) e.setAttribute('data-lb', t); }
  function paint() {
    css();
    var night = document.documentElement.getAttribute('data-theme') !== 'day';
    var acc = document.querySelector('.utilbar .ub-acct'), on = acc && acc.classList.contains('on');
    var lc = ((document.querySelector('.utilbar .lgh-txt') || {}).textContent || L).trim().slice(0, 2).toUpperCase();
    set('.ub-back', W[0]); set('.lgh-btn', lc); if (!(document.querySelector('.ub-photo-m.ub-plat'))) set('.ub-photo-m', W[1]); set('.ub-me', on ? ({ fr: 'Connecté', it: 'Connesso', en: 'Signed in', es: 'Conectado', ar: 'متصل' }[L] || W[2]) : W[2]); var me0 = document.querySelector('.utilbar .ub-me'); if (me0) me0.classList.toggle('in', !!on); set('.ub-acct', on ? W[3] : W[4]); set('#dslsFsBtn', W[5]); set('.theme-btn', night ? W[6] : W[7]);
  }
  var T = 0; function later() { if (T) return; T = setTimeout(function () { T = 0; paint(); }, 120); }
  function boot() { paint(); new MutationObserver(later).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] }); var u = document.querySelector('.utilbar'); if (u) new MutationObserver(later).observe(u, { childList: true, subtree: true, attributes: true, attributeFilter: ['class'] }); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
  setTimeout(paint, 900);
})();

/* D-SLS — pas d'horloge dans le pied de page (2026-10-30) */
(function () { if (document.getElementById('ftNoClk')) return; var s = document.createElement('style'); s.id = 'ftNoClk'; s.textContent = 'html footer .hc-wrap,html.hc-ready footer .brand .hc-wrap{display:none!important}'; (document.head || document.documentElement).appendChild(s); })();

/* D-SLS — barre du haut + loupe/Menu en « Mini 3D » : Graphite la nuit, blanc en relief le jour (choix n° 2, 2026-10-30) */
(function () {
  'use strict';
  if (window.__mini3dBar) return; window.__mini3dBar = 1;
  var R = 'html:root:root body ', D = 'html:root:root[data-theme=day] body ';
  var B = ['.utilbar .ub-back', '.utilbar .lgh-btn', '.utilbar .ub-photo-m', '.utilbar .ub-me', '.utilbar .ub-acct', '.utilbar #dslsFsBtn', '.utilbar .theme-btn', '.topbar .utils .search-btn', '.topbar .burger'];
  function sel(p, suf) { return B.map(function (q) { return p + q + (suf || ''); }).join(','); }
  var N = 'background:linear-gradient(180deg,#4A525C,#353B43)!important;border:1px solid #262B31!important;color:#fff!important;box-shadow:0 4px 0 #1B1F24,inset 0 1px 0 rgba(255,255,255,.18)!important;-webkit-backdrop-filter:none!important;backdrop-filter:none!important;border-radius:12px!important';
  var W = 'background:linear-gradient(180deg,#fff,#E9ECEF)!important;border:1px solid #C9CED6!important;color:#1E252C!important;box-shadow:0 4px 0 #AEB5BF!important';
  var C = '@media(max-width:900px){'
    + sel(R) + '{' + N + '}'
    + sel(R, ' svg') + '{stroke:#fff!important}'
    + sel(R, ':active') + '{transform:translateY(3px)!important;box-shadow:0 1px 0 #1B1F24!important}'
    + sel(D) + '{' + W + '}'
    + sel(D, ' svg') + '{stroke:#1E252C!important}'
    + sel(D, ':active') + '{box-shadow:0 1px 0 #AEB5BF!important}'
    + '}'
    + 'html:root:root body footer .btn.primary,html:root:root body .footer .btn.primary{background:linear-gradient(180deg,#4A525C,#353B43)!important;border:1px solid #262B31!important;color:#fff!important;-webkit-text-fill-color:#fff!important;box-shadow:0 4px 0 #1B1F24,inset 0 1px 0 rgba(255,255,255,.18)!important;border-radius:12px!important;padding:11px 20px!important;font-weight:800!important;text-shadow:none!important}html:root:root[data-theme=day] body footer .btn.primary,html:root:root[data-theme=day] body .footer .btn.primary{background:linear-gradient(180deg,#fff,#E9ECEF)!important;border-color:#C9CED6!important;color:#1E252C!important;-webkit-text-fill-color:#1E252C!important;box-shadow:0 4px 0 #AEB5BF!important}html:root:root body footer .btn.primary:active{transform:translateY(3px)}html body .topbar .brand .hc-wrap{display:none!important}html body .topbar .brand{margin-left:0!important;padding-left:0!important;gap:0!important}' /* horloge retirée de l\'en-tête, logo à gauche (2026-10-30) */;
  function css() { if (document.getElementById('mini3dBarCss')) return; var s = document.createElement('style'); s.id = 'mini3dBarCss'; s.textContent = C; (document.head || document.documentElement).appendChild(s); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', css); else css();
  setTimeout(function () { var s = document.getElementById('mini3dBarCss'); if (s && s.parentNode) s.parentNode.appendChild(s); else css(); }, 1200);
})();

/* D-SLS — page Gestion : l'assistant IA du site est masqué tant que l'écran de connexion est affiché (2026-10-30) */
(function () {
  if (window.__dslsgAiHide) return; window.__dslsgAiHide = 1;
  var st = document.createElement('style'); st.textContent = 'html.dslsg-login #dai,html.dslsg-login #dai-fab,html.dslsg-login #dfl,html.dslsg-login [id^="dai-"]{display:none!important}'; (document.head || document.documentElement).appendChild(st);
  window.addEventListener('message', function (e) { if (e.origin !== location.origin || !e.data || typeof e.data.dslsgLogin !== 'boolean') return; document.documentElement.classList.toggle('dslsg-login', e.data.dslsgLogin); });
})();

/* D-SLS — barre du haut sur PC en « Mini 3D » (choix n° 3, 2026-10-30) : plateformes en tuiles, icônes avec mots dorés, menu sans lampadaires */
(function () {
  'use strict';
  if (window.__pc3) return; window.__pc3 = 1;
  var L = (window.__dslsLg && window.__dslsLg()) || 'fr', HOME = { fr: 'Accueil', it: 'Home', en: 'Home', es: 'Inicio', ar: 'الرئيسية' }[L] || 'Accueil';
  var MI = [['<path d="M12 3c-3 0-5 2.5-5 5.5 0 2 1 3.3 2 4.5V16h6v-3c1-1.2 2-2.5 2-4.5C17 5.5 15 3 12 3zM10 19h4M10.5 21h3"/>', '#FACC15'], ['<path d="M3 20h18M6 20V9l6-5 6 5v11M10 20v-6h4v6"/>', '#60A5FA'], ['<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M5 19l2-2M17 7l2-2"/>', '#F97316'], ['<path d="M12 4v11M7 10l5 5 5-5M5 20h14"/>', '#A78BFA']];
  var R = 'html:root:root:not(#z1):not(#z2) body ', D = 'html:root:root[data-theme=day]:not(#z1):not(#z2) body ';
  var N = 'background:linear-gradient(180deg,#4A525C,#353B43)!important;border:1px solid #262B31!important;color:#fff!important;box-shadow:0 4px 0 #1B1F24,inset 0 1px 0 rgba(255,255,255,.18)!important;border-radius:12px!important';
  var W = 'background:linear-gradient(180deg,#fff,#E9ECEF)!important;border:1px solid #C9CED6!important;color:#1E252C!important;box-shadow:0 4px 0 #AEB5BF!important';
  var IB = 'background:linear-gradient(180deg,#5D6670,#434A53)!important;box-shadow:0 2px 0 rgba(0,0,0,.28),inset 0 1px 0 rgba(255,255,255,.35)!important;border:0!important';
  var IBD = 'background:linear-gradient(180deg,#fff,#E3E7EB)!important;box-shadow:0 2px 0 rgba(0,0,0,.18),inset 0 1px 0 #fff!important';
  var T = ['.lgh-btn', '.ub-me', '.ub-acct', '.ub-home', '#dslsFsBtn', '.theme-btn'].map(function (q) { return R + '.utilbar ' + q; });
  var TD = T.map(function (q) { return q.replace(R, D); });
  var C = '@media(min-width:901px){'
    + R + '.utilbar .utilbar-in{padding-bottom:22px!important;overflow:visible!important}' + R + '.utilbar,' + R + '.utilbar .ub-links{overflow:visible!important}'
    + R + '.utilbar .ub-langs{display:none!important}'
    + R + '.topbar > .wrap{max-width:none!important;width:auto!important;margin:0!important;padding-left:16px!important;padding-right:16px!important}' + R + '.utilbar .ub-links{justify-content:flex-start!important;flex:1 1 auto!important;width:100%!important}' + R + '.utilbar .k3pf{margin:0!important}'
    + R + '.utilbar .ub-acct svg,' + R + '.utilbar .ub-acct *{background:none!important;box-shadow:none!important;border:0!important}' + R + '.utilbar .lg-hud,' + R + '.utilbar .ub-me,' + R + '.utilbar .ub-acct,' + R + '.utilbar .ub-home,' + R + '.utilbar #dslsFsBtn,' + R + '.utilbar .theme-btn{margin-left:6px!important}'
    + R + '.utilbar .ub-links{gap:8px!important;align-items:center!important}'
    + R + '.utilbar .k3pf{' + N + ';height:44px!important;padding:0 14px 0 5px!important;display:inline-flex!important;align-items:center!important;gap:9px!important;font:800 14px/1 system-ui,-apple-system,sans-serif!important;text-shadow:none!important}'
    + R + '.utilbar .k3pf .ubk{width:32px!important;height:32px!important;border-radius:8px!important;' + IB + '}'
    + R + '.utilbar .k3pf .k3t{color:inherit!important;-webkit-text-fill-color:currentColor!important}'
    + R + '.utilbar .ub-ao{order:1}' + R + '.utilbar .ub-calc{order:2}' + R + '.utilbar .ub-ges{order:3}' + R + '.utilbar .ub-tg{order:4}' + R + '.utilbar .lg-hud{order:6;margin-left:auto!important}' + R + '.utilbar .ub-me{order:7}' + R + '.utilbar .ub-acct{order:8}' + R + '.utilbar .ub-home{order:9}' + R + '.utilbar #dslsFsBtn{order:10}' + R + '.utilbar .theme-btn{order:11}'
    + T.join(',') + '{' + N + ';position:relative!important;width:44px!important;min-width:44px!important;height:44px!important;padding:0!important;margin:0!important;display:inline-grid!important;place-items:center!important;overflow:visible!important}'
    + T.map(function (q) { return q + ' > span:not(.lgh-cell):not(.ubk),' + q + ' .lgh-txt,' + q + ' .lgh-chev,' + q + ' .lgh-code'; }).join(',') + '{display:none!important}'
    + T.map(function (q) { return q + ' svg'; }).join(',') + '{width:21px!important;height:21px!important;stroke:#fff!important;color:#fff!important}'
    + R + '.utilbar .lgh-cell{display:grid!important;place-items:center!important;background:none!important;border:0!important;box-shadow:none!important;width:auto!important;height:auto!important;padding:0!important}'
    + R + '.utilbar .ub-home .ubk{background:none!important;box-shadow:none!important;width:auto!important;height:auto!important}'
    + T.map(function (q) { return q + '[data-lb]::after'; }).join(',') + '{content:attr(data-lb)!important;display:block!important;position:absolute!important;left:50%!important;top:100%!important;margin-top:6px!important;transform:translateX(-50%)!important;font:800 10.5px/1 system-ui,-apple-system,sans-serif!important;color:#F3A33A!important;white-space:nowrap!important;pointer-events:none!important;background:none!important;border:0!important;box-shadow:none!important;width:auto!important;height:auto!important}'
    + T.map(function (q) { return q + ':active'; }).join(',') + ',' + R + '.utilbar .k3pf:active{transform:translateY(3px)!important;box-shadow:0 1px 0 #1B1F24!important}'
    + D + '.utilbar .k3pf,' + TD.join(',') + '{' + W + '}'
    + D + '.utilbar .k3pf .ubk{' + IBD + '}' + R + '.utilbar .k3pf .ubk svg{stroke:#fff!important;color:#fff!important;fill:none!important}' + D + '.utilbar .k3pf .ubk svg{stroke:#1E252C!important;color:#1E252C!important}' + R + '.utilbar .ub-acct svg *{stroke:#fff!important}' + D + '.utilbar .ub-acct svg *{stroke:#1E252C!important}' + TD.map(function (q) { return q + ' svg'; }).join(',') + '{stroke:#1E252C!important;color:#1E252C!important}'
    + TD.map(function (q) { return q + '[data-lb]::after'; }).join(',') + '{color:#B86A00!important}'
    /* menu : plus de lampadaires, icône 3D à gauche */
    + R + '.menu .mlink.rue .rp,' + R + '.menu .mlink.rue .rc,' + R + '.menu .mlink.rue .ra,' + R + '.menu .mlink.rue .rn{display:none!important}'
    + R + '.menu .mlink.rue{display:inline-flex!important;align-items:center!important;gap:9px!important;padding:4px 10px 4px 4px!important;font-weight:800!important}'
    + R + '.menu .mlink.rue > i{font-style:normal;color:#F3A33A}'
    + R + '.pc3k{flex:none;width:34px;height:34px;border-radius:9px;display:grid;place-items:center;' + IB + '}' + R + '.pc3k svg{width:19px;height:19px;fill:none;stroke-width:2.1;stroke-linecap:round;stroke-linejoin:round}'
    + D + '.pc3k{' + IBD + '}'
    + R + '.topbar .utils .s5in{' + N + ';height:44px!important;padding:0 12px!important}' + R + '.topbar .utils .s5in input{color:#fff!important;background:transparent!important}' + R + '.topbar .utils .s5in svg{stroke:#fff!important}'
    + D + '.topbar .utils .s5in{' + W + '}' + D + '.topbar .utils .s5in input{color:#1E252C!important}' + D + '.topbar .utils .s5in svg{stroke:#1E252C!important}'
    + '}';
  function css() { if (document.getElementById('pc3Css')) return; var s = document.createElement('style'); s.id = 'pc3Css'; s.textContent = C; (document.head || document.documentElement).appendChild(s); }
  function icons() { var ls = document.querySelectorAll('.menu > li:not(.m-util):not(.menu-close-li) > .mlink.rue'); [].forEach.call(ls, function (a, i) { if (i > 3 || a.querySelector('.pc3k')) return; var k = document.createElement('span'); k.className = 'pc3k'; k.setAttribute('aria-hidden', 'true'); k.innerHTML = '<svg viewBox="0 0 24 24" style="stroke:' + MI[i][1] + '">' + MI[i][0] + '</svg>'; a.insertBefore(k, a.firstChild); }); var h = document.querySelector('.utilbar .ub-home'); if (h && !h.getAttribute('data-lb')) h.setAttribute('data-lb', HOME); }
  function run() { css(); icons(); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run); else run();
  setTimeout(run, 1200); setTimeout(run, 3000);
})();

/* D-SLS — PC : barre latérale « Outils » cachée ; un bouton « Outils » dans la barre du haut l'ouvre / la ferme (2026-10-30) */
(function () {
  'use strict';
  if (window.__railTg) return; window.__railTg = 1;
  var L = (window.__dslsLg && window.__dslsLg()) || 'fr', LB = { fr: 'Outils', it: 'Strumenti', en: 'Tools', es: 'Herram.', ar: 'أدوات' }[L] || 'Outils';
  var R = 'html:root:root:not(#z1):not(#z2) body ', D = 'html:root:root[data-theme=day]:not(#z1):not(#z2) body ';
  var C = '@media(min-width:901px){'
    + R + 'aside.rail{position:fixed!important;top:118px!important;right:16px!important;left:auto!important;bottom:auto!important;transform:none!important;width:290px!important;max-height:calc(100vh - 140px);overflow:auto;display:block!important;padding:10px!important;border-radius:16px!important;background:#353B43!important;border:2px solid transparent!important;background:linear-gradient(#353B43,#353B43) padding-box,linear-gradient(135deg,#F6B04A,#D97A06) border-box!important;box-shadow:0 18px 40px rgba(0,0,0,.45)!important;z-index:9000!important;opacity:0;visibility:hidden;translate:0 -8px;transition:opacity .18s,translate .18s,visibility 0s .18s}'
    + R + 'aside.rail .rail-toggle{display:none!important}'
    + 'html.rail-on:root:root:not(#z1):not(#z2) body aside.rail{opacity:1;visibility:visible;translate:0 0;transition:opacity .18s,translate .18s}'
    + R + 'aside.rail .rail-items{display:flex!important;flex-direction:column!important;gap:7px!important;width:auto!important;padding:0!important;background:none!important;border:0!important;box-shadow:none!important;transform:none!important;opacity:1!important;visibility:visible!important;position:static!important}'
    + R + 'aside.rail .rail-item{display:flex!important;align-items:center!important;gap:10px!important;width:auto!important;height:auto!important;padding:5px 10px 5px 5px!important;border-radius:12px!important;background:linear-gradient(180deg,#4A525C,#353B43)!important;border:1px solid #262B31!important;box-shadow:0 4px 0 #1B1F24,inset 0 1px 0 rgba(255,255,255,.18)!important;color:#fff!important;text-decoration:none!important}'
    + R + 'aside.rail .rail-item svg{flex:none;width:34px!important;height:34px!important;padding:8px;border-radius:9px;background:linear-gradient(180deg,#5D6670,#434A53);box-shadow:0 2px 0 rgba(0,0,0,.28);stroke:#fff!important;color:#fff!important;box-sizing:border-box}'
    + R + 'aside.rail .rail-item span{display:block!important;position:static!important;opacity:1!important;visibility:visible!important;transform:none!important;background:none!important;box-shadow:none!important;border:0!important;padding:0!important;font:800 13.5px/1.2 system-ui,-apple-system,sans-serif!important;color:inherit!important;white-space:normal!important;width:auto!important;pointer-events:none}'
    + R + 'aside.rail .rail-item .rail-tx{display:block!important;min-width:0}' + R + 'aside.rail .rail-item .rail-ds{display:block!important;margin-top:2px;font:500 11.5px/1.25 system-ui,-apple-system,sans-serif!important;color:#B9C0C9!important;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}' + D + 'aside.rail .rail-item .rail-ds{color:#6B7480!important}' + R + 'aside.rail .rail-item:active{transform:translateY(3px)!important;box-shadow:0 1px 0 #1B1F24!important}'
    + D + 'aside.rail{background:linear-gradient(#fff,#fff) padding-box,linear-gradient(135deg,#F6B04A,#D97A06) border-box!important;box-shadow:0 18px 40px rgba(30,37,44,.25)!important}'
    + D + 'aside.rail .rail-item{background:linear-gradient(180deg,#fff,#E9ECEF)!important;border-color:#C9CED6!important;box-shadow:0 4px 0 #AEB5BF!important;color:#1E252C!important}'
    + D + 'aside.rail .rail-item svg{background:linear-gradient(180deg,#fff,#E3E7EB);stroke:#1E252C!important;color:#1E252C!important}'
    + R + '.utilbar .ub-tools{order:5;margin-left:auto!important;position:relative!important;width:44px!important;min-width:44px!important;height:44px!important;padding:0!important;display:inline-grid!important;place-items:center!important;cursor:pointer;background:linear-gradient(180deg,#4A525C,#353B43)!important;border:1px solid #262B31!important;color:#fff!important;box-shadow:0 4px 0 #1B1F24,inset 0 1px 0 rgba(255,255,255,.18)!important;border-radius:12px!important}'
    + R + '.utilbar .lg-hud{margin-left:6px!important}'
    + R + '.utilbar .ub-tools svg{width:21px;height:21px;fill:none;stroke:#fff;stroke-width:2.1;stroke-linecap:round;stroke-linejoin:round}'
    + R + '.utilbar .ub-tools::after{content:attr(data-lb);position:absolute;left:50%;top:100%;margin-top:6px;transform:translateX(-50%);font:800 10.5px/1 system-ui,-apple-system,sans-serif;color:#F3A33A;white-space:nowrap;pointer-events:none}'
    + 'html.rail-on:root:root:not(#z1):not(#z2) body .utilbar .ub-tools{background:linear-gradient(180deg,#F6B04A,#D97A06)!important;border-color:#B86A00!important;box-shadow:0 4px 0 #8A4F00!important}'
    + 'html.rail-on:root:root:not(#z1):not(#z2) body .utilbar .ub-tools svg{stroke:#1E1407}'
    + D + '.utilbar .ub-tools{background:linear-gradient(180deg,#fff,#E9ECEF)!important;border-color:#C9CED6!important;box-shadow:0 4px 0 #AEB5BF!important}' + D + '.utilbar .ub-tools svg{stroke:#1E252C}' + D + '.utilbar .ub-tools::after{color:#B86A00}'
    + '}'
    + '@media(max-width:900px){.utilbar .ub-tools{display:none!important}}';
  function css() { if (document.getElementById('railTgCss')) return; var s = document.createElement('style'); s.id = 'railTgCss'; s.textContent = C; (document.head || document.documentElement).appendChild(s); }
  function set(on) { document.documentElement.classList.toggle('rail-on', on); var b = document.querySelector('.utilbar .ub-tools'); if (b) b.setAttribute('aria-expanded', String(on)); }
  function btn() { var u = document.querySelector('.utilbar .ub-links'); if (!u || u.querySelector('.ub-tools') || !document.querySelector('aside.rail')) return;
    var b = document.createElement('button'); b.type = 'button'; b.className = 'ub-tools'; b.setAttribute('data-lb', LB); b.title = LB; b.setAttribute('aria-label', LB); b.setAttribute('aria-expanded', 'false');
    b.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-2.5 2.5-2.4-.6-.6-2.4z"/></svg>';
    b.addEventListener('click', function (e) { e.stopPropagation(); set(!document.documentElement.classList.contains('rail-on')); });
    u.appendChild(b); }
  document.addEventListener('click', function (e) { if (!document.documentElement.classList.contains('rail-on')) return; if (e.target.closest && (e.target.closest('aside.rail') || e.target.closest('.ub-tools'))) return; set(false); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') set(false); });
  /* sous-titre sous chaque outil (choix n° 2, 2026-10-30) */
  var DS = { fr: { configurateur: 'Composez votre luminaire', simulateur: 'kWh et MAD économisés', comparateur: 'Luminaires côte à côte', implantation: 'Entraxe et hauteur', 'etude-photometrique': 'EN 13201 · rapport PDF', cctp: 'Générateur CCTP', 'carte-projet': 'Implantation sur carte', supervision: 'Supervision en direct', 'lidarmesh-app': 'App installateur' },
    it: { configurateur: 'Componi il tuo apparecchio', simulateur: 'kWh e risparmio', comparateur: 'Apparecchi a confronto', implantation: 'Interdistanza e altezza', 'etude-photometrique': 'EN 13201 · report PDF', cctp: 'Generatore capitolato', 'carte-projet': 'Progetto su mappa', supervision: 'Supervisione live', 'lidarmesh-app': 'App installatore' },
    en: { configurateur: 'Build your luminaire', simulateur: 'kWh and money saved', comparateur: 'Luminaires side by side', implantation: 'Spacing and height', 'etude-photometrique': 'EN 13201 · PDF report', cctp: 'Specification generator', 'carte-projet': 'Layout on a map', supervision: 'Live supervision', 'lidarmesh-app': 'Installer app' },
    es: { configurateur: 'Componga su luminaria', simulateur: 'kWh y ahorro', comparateur: 'Luminarias lado a lado', implantation: 'Interdistancia y altura', 'etude-photometrique': 'EN 13201 · informe PDF', cctp: 'Generador de pliego', 'carte-projet': 'Proyecto en el mapa', supervision: 'Supervisión en vivo', 'lidarmesh-app': 'App instalador' },
    ar: { configurateur: 'صمّم مصباحك', simulateur: 'التوفير بالكيلوواط والدرهم', comparateur: 'مقارنة المصابيح', implantation: 'المسافة والارتفاع', 'etude-photometrique': 'EN 13201 · تقرير PDF', cctp: 'مولّد دفتر الشروط', 'carte-projet': 'المشروع على الخريطة', supervision: 'مراقبة مباشرة', 'lidarmesh-app': 'تطبيق المركّب' } }[L] || null;
  function desc() { if (!DS) return; [].forEach.call(document.querySelectorAll('aside.rail .rail-item'), function (a) { if (a.querySelector('.rail-ds')) return; var h = (a.getAttribute('href') || '').replace(/^.*\//, '').replace(/[#?].*$/, ''), t = DS[h]; if (!t) return; var sp = a.querySelector('span'); if (!sp) return; var w = document.createElement('span'); w.className = 'rail-tx'; sp.parentNode.insertBefore(w, sp); w.appendChild(sp); var d = document.createElement('small'); d.className = 'rail-ds'; d.textContent = t; w.appendChild(d); }); }
  function run() { css(); btn(); desc(); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run); else run();
  setTimeout(run, 1200); setTimeout(run, 3000);
})();

/* D-SLS — PC : bandeaux des menus (Projets, Solutions, Télécharger) en grille 5 × 2 de tuiles 3D, cadre orange du logo D (choix n° 4, 2026-10-30) */
(function () {
  'use strict';
  if (window.__drop4) return; window.__drop4 = 1;
  var IC = [[/catalogues#/, '📖'], [/catalogues/, '📚'], [/cctp/, '📝'], [/configurateur|outils/, '🔦'], [/photometries/, '📐'], [/lidarmesh-app/, '📱'], [/gestion/, '🧾'], [/appels-offres|marches/, '🏛️'], [/plateforme-lidarmesh|telegestion|supervision/, '📡'], [/installer|dt8/, '🛠️'], [/realisations/, '🖼️'], [/carte-projet/, '🗺️'], [/applications/, '🏟️'], [/communes/, '🤝'], [/etude-photometrique/, '💡'], [/technologie/, '⚙️'], [/faq/, '🌅'], [/solutions/, '📶'], [/telecharger|download/, '⬇️']];
  var R = 'html:root:root:not(#z1):not(#z2) body ', D = 'html:root:root[data-theme=day]:not(#z1):not(#z2) body ';
  var S = R + '.menu li.open > .drop.know-drop.know-drop';
  var C = '@media(min-width:901px){'
    + S + '{grid-template-columns:repeat(5,minmax(0,1fr))!important;grid-auto-flow:row!important;grid-auto-columns:auto!important;grid-template-rows:none!important;gap:10px!important;padding:14px!important;border-radius:16px!important;border:2px solid transparent!important;background:linear-gradient(#353B43,#353B43) padding-box,linear-gradient(135deg,#F6B04A,#D97A06) border-box!important;box-shadow:0 18px 40px rgba(0,0,0,.45)!important}'
    + S + ' > a{display:flex!important;align-items:center!important;gap:10px!important;padding:8px 10px 8px 8px!important;min-height:58px;border-radius:12px!important;border:1px solid #262B31!important;background:linear-gradient(180deg,#4A525C,#353B43)!important;box-shadow:0 4px 0 #1B1F24,inset 0 1px 0 rgba(255,255,255,.18)!important;color:#fff!important;text-decoration:none!important;min-width:0}'
    + S + ' > a::before,' + S + ' > a::after{display:none!important}'
    + S + ' > a:hover{border-color:#D97A06!important;box-shadow:0 4px 0 #8A4F00,0 0 14px rgba(217,122,6,.35)!important}'
    + S + ' > a:active{transform:translateY(3px)!important}'
    + S + ' > a > i.d4k{flex:none;font-style:normal;font-size:22px;width:40px;height:40px;border-radius:10px;display:grid;place-items:center;background:linear-gradient(180deg,#5D6670,#434A53);box-shadow:0 3px 0 rgba(0,0,0,.28),inset 0 1px 0 rgba(255,255,255,.3)}'
    + S + ' > a > span.d4t{display:block;min-width:0}'
    + S + ' > a b{display:block;font:800 14px/1.2 system-ui,-apple-system,sans-serif!important;color:#fff!important;white-space:normal}'
    + S + ' > a small{display:block;margin-top:3px;font:500 11.5px/1.25 ui-monospace,monospace!important;color:#B9C0C9!important;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}'
    + D + '.menu li.open > .drop.know-drop{background:linear-gradient(#fff,#fff) padding-box,linear-gradient(135deg,#F6B04A,#D97A06) border-box!important;box-shadow:0 18px 40px rgba(30,37,44,.22)!important}'
    + D + '.menu li.open > .drop.know-drop > a{background:linear-gradient(180deg,#fff,#E9ECEF)!important;border-color:#C9CED6!important;box-shadow:0 4px 0 #AEB5BF!important}'
    + D + '.menu li.open > .drop.know-drop > a b{color:#1E252C!important}' + D + '.menu li.open > .drop.know-drop > a small{color:#6B7480!important}'
    + D + '.menu li.open > .drop.know-drop > a > i.d4k{background:linear-gradient(180deg,#fff,#E3E7EB);box-shadow:0 3px 0 rgba(0,0,0,.15),inset 0 1px 0 #fff}'
    + '}';
  function css() { if (document.getElementById('drop4Css')) return; var s = document.createElement('style'); s.id = 'drop4Css'; s.textContent = C; (document.head || document.documentElement).appendChild(s); }
  function deco() { [].forEach.call(document.querySelectorAll('.menu .drop.know-drop > a'), function (a) { if (a.querySelector('.d4k')) return; var h = a.getAttribute('href') || '', e = '•'; for (var i = 0; i < IC.length; i++) if (IC[i][0].test(h)) { e = IC[i][1]; break; }
      var t = document.createElement('span'); t.className = 'd4t'; while (a.firstChild) t.appendChild(a.firstChild); var k = document.createElement('i'); k.className = 'd4k'; k.setAttribute('aria-hidden', 'true'); k.textContent = e; a.appendChild(k); a.appendChild(t); }); }
  function run() { css(); deco(); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run); else run();
  setTimeout(run, 1200); setTimeout(run, 3000);
})();

/* D-SLS — recherche : photos des produits en tuiles 3D sur fond clair, bandeau au cadre orange du logo D (choix n° 2, 2026-10-30) */
(function () {
  'use strict';
  if (window.__s5photo) return; window.__s5photo = 1;
  var R = 'html:root:root:not(#z1):not(#z2) body ', D = 'html:root:root[data-theme=day]:not(#z1):not(#z2) body ';
  var C = R + '.s5b.on{border-radius:16px!important;border:2px solid transparent!important;background:linear-gradient(#2E333A,#2E333A) padding-box,linear-gradient(135deg,#F6B04A,#D97A06) border-box!important;box-shadow:0 18px 40px rgba(0,0,0,.45)!important}'
    + D + '.s5b.on{background:linear-gradient(#fff,#fff) padding-box,linear-gradient(135deg,#F6B04A,#D97A06) border-box!important;box-shadow:0 18px 40px rgba(30,37,44,.22)!important}'
    + R + '.s5r{gap:10px!important;padding:12px 10px 8px!important}'
    + R + '.s5r .s5l{display:flex!important;flex-direction:column!important;align-items:center!important;gap:4px!important;min-width:76px!important;width:auto!important;height:auto!important;padding:0!important;background:none!important;border:0!important;box-shadow:none!important;text-decoration:none!important}'
    + R + '.s5r .s5l img{display:block!important;width:68px!important;height:68px!important;object-fit:contain!important;padding:6px!important;box-sizing:border-box!important;border-radius:12px!important;background:linear-gradient(180deg,#F4F5F7,#D9DEE4)!important;box-shadow:0 4px 0 #8C949E,inset 0 1px 0 #fff!important;transition:transform .12s,box-shadow .12s}'
    + R + '.s5r .s5l:hover img,' + R + '.s5r .s5l.sel img,' + R + '.s5r .s5l:focus-visible img{box-shadow:0 4px 0 #8A4F00,0 0 0 2px #F6B04A,0 0 14px rgba(217,122,6,.45)!important}'
    + R + '.s5r .s5l:active img{transform:translateY(3px);box-shadow:0 1px 0 #8C949E!important}'
    + R + '.s5r .s5l small{font:800 11.5px/1.15 system-ui,-apple-system,sans-serif!important;color:#fff!important;max-width:86px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;letter-spacing:0!important;text-transform:none!important}'
    + D + '.s5r .s5l small{color:#1E252C!important}'
    + R + '.s5r .s5l em{font:800 9.5px ui-monospace,monospace!important;color:#22C55E!important;font-style:normal!important}'
    + D + '.s5r .s5l img{box-shadow:0 4px 0 #AEB5BF,inset 0 1px 0 #fff!important}'+ R + '.s5c a{border-radius:12px!important;background:linear-gradient(180deg,#4A525C,#353B43)!important;border:1px solid #262B31!important;box-shadow:0 3px 0 #1B1F24!important;color:#fff!important}' + R + '.s5c a span{color:#fff!important;opacity:1!important}'+ D + '.s5c a{background:linear-gradient(180deg,#fff,#E9ECEF)!important;border-color:#C9CED6!important;box-shadow:0 3px 0 #AEB5BF!important;color:#1E252C!important}' + D + '.s5c a span{color:#1E252C!important}' + D + '.s5k{color:#6B7480!important}';
  function css() { if (document.getElementById('s5photoCss')) return; var s = document.createElement('style'); s.id = 's5photoCss'; s.textContent = C; (document.head || document.documentElement).appendChild(s); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', css); else css();
  setTimeout(function () { var s = document.getElementById('s5photoCss'); if (s && s.parentNode) s.parentNode.appendChild(s); else css(); }, 2500);
})();

/* D-SLS — les 5 plateformes restent dans le site (2026-10-30) : un clic ouvre la plateforme sous la barre du site, sans recharger la page ;
   chaque plateforme reste ouverte en arrière-plan, on passe de l'une à l'autre instantanément. */
(function () {
  'use strict';
  if (window.__platShell) return; window.__platShell = 1;
  var de = document.documentElement, inFrame = false; try { inFrame = window.top !== window.self; } catch (e) { inFrame = true; }
  /* --- page affichée DANS le site (iframe) : on cache l'en-tête, le pied de page et les boutons flottants du site --- */
  if (inFrame && /[?&]dsin=1/.test(location.search)) {
    de.classList.add('dsin');
    var s0 = document.createElement('style');
    s0.textContent = 'html.dsin .utilbar,html.dsin .topbar,html.dsin footer,html.dsin .wa-fab,html.dsin aside.rail,html.dsin #dai,html.dsin #dai-fab,html.dsin #dfl,html.dsin [id^="dai-"],html.dsin .mb3d,html.dsin .m3bar{display:none!important}html.dsin body{padding-top:0!important}html.dsin main#page{padding-top:0!important;margin-top:0!important}';
    (document.head || de).appendChild(s0);
    /* liens vers une autre page du site : ouverts dans la fenêtre principale ; vers une plateforme : on demande au site de basculer */
    document.addEventListener('click', function (e) {
      var a = e.target.closest && e.target.closest('a[href]'); if (!a || a.target || e.defaultPrevented || e.ctrlKey || e.metaKey) return;
      if (a.hasAttribute('download') || !/^https?:$/.test(a.protocol)) return; var u; try { u = new URL(a.href, location.href); } catch (x) { return; } if (u.origin !== location.origin) return;
      if (u.pathname === location.pathname) return;
      e.preventDefault(); try { window.top.postMessage({ dsPlatGo: u.pathname + u.search + u.hash }, location.origin); } catch (x) { window.top.location.href = u.href; }
    }, true);
    return;
  }
  /* site ouvert dans l'application Gestion du téléphone : les 5 plateformes s'ouvrent dans l'application (tuiles) */
  if (inFrame) { var topApp = false; try { topApp = /^\/gestion\//.test(window.top.location.pathname); } catch (e) {}
    if (topApp) document.addEventListener('click', function (e) {
      var a = e.target.closest && e.target.closest('a[href]'); if (!a || e.defaultPrevented) return;
      if (a.hasAttribute('download') || !/^https?:$/.test(a.protocol)) return; var u; try { u = new URL(a.href, location.href); } catch (x) { return; } if (u.origin !== location.origin) return;
      if (/^\/(fr|it|en|ar|es|zh)\/(appels-offres|etude-photometrique|gestion-dslsg|plateforme-lidarmesh)(\.html)?\/?$|^\/gestion\/?$/.test(u.pathname)) { e.preventDefault(); e.stopPropagation(); window.top.postMessage({ dsPlatGo: u.pathname }, location.origin); }
    }, true);
    return; }
  var PL = [
    { k: 'ao', re: /^\/(fr|it|en|ar|es|zh)\/appels-offres(\.html)?\/?$/, cls: 'ub-ao', src: function (p) { return '/fr/appels-offres?dsin=1'; } },
    { k: 'calc', re: /^\/(fr|it|en|ar|es|zh)\/etude-photometrique(\.html)?\/?$/, cls: 'ub-calc', src: function (p) { return p.replace(/\.html$/, '') + '?dsin=1'; } },
    { k: 'ges', re: /^\/(fr|it|en|ar|es|zh)\/gestion-dslsg(\.html)?\/?$|^\/gestion\/?$/, cls: 'ub-ges', src: function () { var ask = false; try { ask = sessionStorage.getItem('dsAskLogin') === '1'; } catch (e) {} var qh = (/#qr=[A-Za-z0-9_\-]{16,40}/.exec(location.hash || '') || [''])[0]; /* QR code scanné sur le téléphone : la demande d'autorisation passe à la Gestion du site (2026-10-31) */ return (ask ? '/gestion/?login=1&ask=1' : '/gestion/') + qh; } },
    { k: 'tg', re: /^\/(fr|it|en|ar|es|zh)\/plateforme-lidarmesh(\.html)?\/?$/, cls: 'ub-tg', src: function () { return '/lidarmesh/'; } },
    /* 2026-11-12 : cinquième plateforme, Domotique (démonstration ouverte à tous, sans connexion) */
    { k: 'dom', re: /^\/(fr|it|en|ar|es|zh)\/plateforme-domotique(\.html)?\/?$/, cls: 'ub-dom', src: function () { return '/domotique/'; } }
  ];
  function which(path) { for (var i = 0; i < PL.length; i++) if (PL[i].re.test(path)) return PL[i]; return null; }
  var LANG = (location.pathname.match(/^\/(fr|it|en|ar|es|zh)\//) || [])[1] || 'fr';
  function isWrap(p) { return !!p && (p.k === 'ges' || p.k === 'tg' || p.k === 'dom'); }
  var wrapP = which(location.pathname); if (!isWrap(wrapP)) wrapP = null;
  var home = wrapP ? null : which(location.pathname), homeUrl = location.pathname + location.search + location.hash;
  /* page Gestion / CMS TALQ ouverte directement : plus d'écran à part avec « Menu du site » ; la plateforme s'affiche sous la barre du site */
  if (wrapP) { de.classList.add('dsp-wrap'); var sw = document.createElement('style'); sw.textContent = 'html.dsp-wrap .lm-embed,html.dsp-wrap .lm-site,html.dsp-wrap main#page,html.dsp-wrap footer{display:none!important}'; (document.head || de).appendChild(sw); }
  /* Gestion et CMS TALQ : la page du site n'est qu'un cadre ; on garde le même affichage que dans le site */
  var st = document.createElement('style');
  st.textContent = '#dsPlat{position:fixed;left:0;right:0;bottom:0;z-index:40;background:var(--bg,#2E343B);visibility:hidden;pointer-events:none;contain:strict}html.ds-plat #dsPlat{visibility:visible;pointer-events:auto}html:not(.ds-plat) #dsPlat iframe{visibility:hidden!important}'
    + '#dsPlat iframe{position:absolute;inset:0;width:1px;min-width:100%;max-width:100%;height:100%;border:0;visibility:hidden;background:transparent;opacity:0;transition:opacity .07s ease,visibility 0s .07s}#dsPlat iframe.on{opacity:1;transition:opacity .07s ease}#dsPlat iframe.on{visibility:visible}'
    + 'html.ds-plat,html.ds-plat body{overflow:hidden!important}html.ds-plat main#page,html.ds-plat footer,html.ds-plat .wa-fab{visibility:hidden!important}'
    + '#dsPlat .dsp-ld{position:absolute;inset:0;display:grid;place-items:center;pointer-events:none;opacity:0;transition:opacity .2s}#dsPlat.loading .dsp-ld{opacity:1}'
    + '#dsPlat .dsp-ld i{width:34px;height:34px;border-radius:50%;border:3px solid rgba(217,122,6,.25);border-top-color:#D97A06;animation:dspSp .8s linear infinite}@keyframes dspSp{to{transform:rotate(360deg)}}'
    + 'html.ds-plat .utilbar a.dsp-on{outline:2px solid #D97A06!important;outline-offset:2px}';
  (document.head || de).appendChild(st);
  var box = null, frames = {}, cur = null, curPath = location.pathname;
  function headerBottom() { var b = 0; ['.utilbar', '.topbar', '.mb3d', '.m3bar', '#dsFsBar'].forEach(function (q) { var el = document.querySelector(q); if (!el) return; var r = el.getBoundingClientRect(), cs = getComputedStyle(el); if (cs.display !== 'none' && cs.visibility !== 'hidden' && r.height > 0 && r.top < 200) b = Math.max(b, r.bottom); }); return Math.max(0, Math.round(b)); }
  function place() { if (box) box.style.top = headerBottom() + 'px'; }
  function ensureBox() { if (box) return box; box = document.createElement('div'); box.id = 'dsPlat'; box.innerHTML = '<div class="dsp-ld"><i></i></div>'; document.body.appendChild(box); place(); window.addEventListener('resize', place); new MutationObserver(function () { setTimeout(place, 30); setTimeout(place, 350); }).observe(de, { attributes: true, attributeFilter: ['class'] }); document.addEventListener('fullscreenchange', function () { setTimeout(place, 60); }); return box; }
  /* nouvelle visite : la Gestion est préparée directement sur l'écran Face ID, pour qu'il s'affiche sans attendre */
  window.__dsPlatFrame = function (k) { return frames[k] || null; };
  window.__dsPlatHide = function () { if (wrapP || !cur) return false; hide(true); return true; };
  window.__dsPlatGo = function (p) { return go(p, true); };
  /* 2026-11-02 : la plateforme se prépare en arrière-plan pendant qu'on lit sa présentation → « Entrer » l'affiche aussitôt */
  window.__dsPlatPre = function (k) { var p = PL.filter(function (x) { return x.k === k; })[0]; if (!p || frames[k]) return; try { frameFor(p, '/' + LANG + '/' + { ao: 'appels-offres', calc: 'etude-photometrique', ges: 'gestion-dslsg', tg: 'plateforme-lidarmesh', dom: 'plateforme-domotique' }[k]); } catch (e) {} };
  window.__dsPlatCur = function () { return de.classList.contains('ds-plat') ? cur : null; };
  /* 2026-11-02 — « Retour » (et le geste retour du téléphone) ne fait jamais sortir d'une plateforme : il ferme la fenêtre ouverte ou remonte en haut ; pour sortir, « Accueil » */
  window.__dsInBack = function () { var f = cur && frames[cur]; if (!f) return; try { var d = f.contentDocument, w = f.contentWindow;
      var c = d.querySelectorAll('.cty-ov'); if (c.length) { var o = c[c.length - 1], x = o.querySelector('.cty-x'); if (x) x.click(); else o.dispatchEvent(new w.MouseEvent('click', { bubbles: true })); return; }
      if (d.getElementById('aoOv')) { d.dispatchEvent(new w.KeyboardEvent('keydown', { key: 'Escape', bubbles: true })); return; }
      var t = d.getElementById('dsTgIn'); if (t && !t.hidden) { w.dispatchEvent(new w.PopStateEvent('popstate')); return; }
      if (w.__dsBkGo && w.__dsBkGo()) return; /* 2026-11-08 : écran précédent de la plateforme (Tableau de bord → Installations → …) */
      var se = d.scrollingElement || d.documentElement; if (se && se.scrollTop > 40) { w.scrollTo({ top: 0, behavior: 'smooth' }); return; } } catch (e) {}
    var hm = document.querySelector('#dsM10 .hm1'); if (hm) { hm.classList.remove('ds-blink'); void hm.offsetWidth; hm.classList.add('ds-blink'); } };
  window.__dsGoHome = function () { window.__dsLeave = Date.now(); var L = (location.pathname.match(/^\/(fr|it|en|ar|es|zh)\//) || [0, LANG])[1], root = '/' + L + '/', under = String(homeUrl || '').split(/[?#]/)[0];
    if (!wrapP && (under === root || under === '/' + L) && !(home && home.k)) { if (cur) hide(false); try { history.replaceState({ dsPlat: null }, '', root); } catch (e) {} return; } location.href = root; };
  /* 2026-11-02 — vitesse : après l'ouverture du site, les plateformes se préparent une à une en arrière-plan (Marchés publics, Calcul ; Gestion et CMS TALQ si connecté)
     → passer d'une plateforme à l'autre est instantané, sans écran d'attente */
  (function () { var top = true; try { top = window.top === window; } catch (e) { top = false; } if (!top || wrapP) return;
    try { if (navigator.connection && navigator.connection.saveData) return; } catch (e) {}
    function signed() { try { return localStorage.getItem('dslsg_logged_out') !== '1' && localStorage.getItem('dslsg_cloud_seen') === '1'; } catch (e) { return false; } }
    function warm() { var L = ['ao', 'calc'].concat(signed() ? ['ges', 'tg'] : []), i = 0;
      (function next() { if (i >= L.length) return; var k = L[i++]; if (frames[k]) { next(); return; } window.__dsPlatPre(k); var f = frames[k], dn = false, nx = function () { if (dn) return; dn = true; setTimeout(next, 600); };
        if (f) { f.addEventListener('load', nx); setTimeout(nx, 6000); } else next(); })(); }
    function later() { setTimeout(function () { if (window.requestIdleCallback) requestIdleCallback(warm, { timeout: 3000 }); else warm(); }, 1800); }
    if (document.readyState === 'complete') later(); else window.addEventListener('load', later); })();
  /* 2026-11-02 — CMS TALQ : les pages Inventaire, Installations, Fiches luminaires, Tournée, Maintenance prédictive, Rapport mensuel
     s'ouvrent à l'intérieur de la CMS TALQ (le menu de gauche reste affiché), sans quitter l'écran */
  function tgInline(f) { var d, w; try { d = f.contentDocument; w = f.contentWindow; } catch (e) { return; } if (!d || !d.body || d.__dsInl) return; if (!/^\/lidarmesh\/?$|^\/lidarmesh\/(?!.*\.html)/.test(w.location.pathname)) return; d.__dsInl = 1;
    var st = d.createElement('style'); st.textContent = '#dsTgIn{position:fixed;top:0;right:0;bottom:0;z-index:35;border:0;width:auto;height:100%;background:transparent;opacity:0;transition:opacity .15s ease}#dsTgIn.on{opacity:1}#dsTgIn[hidden]{display:none}.ds-tgon{outline:2px solid #F68A00!important;outline-offset:-2px;border-radius:10px}';
    (d.head || d.documentElement).appendChild(st);
    var box = null, cur = null;
    function left() { var as = d.querySelector('aside'); if (!as) return 0; var r = as.getBoundingClientRect(); if (r.width >= w.innerWidth * .8) return 0; return r.width > 40 && r.right > 0 && w.getComputedStyle(as).display !== 'none' ? Math.round(r.right) : 0; }
    function shut() { var as = d.querySelector('aside'); if (!as) return; var r = as.getBoundingClientRect(); if (r.width >= w.innerWidth * .8 && r.right > 0) { var bd = [].slice.call(d.querySelectorAll('div.fixed.inset-0')).filter(function (x) { return !x.closest('aside') && x.getBoundingClientRect().width > 0; })[0]; if (bd) bd.click(); else { var tg = [].slice.call(d.querySelectorAll('button')).filter(function (x) { return x.querySelector('svg.lucide-menu, svg.lucide-x'); })[0]; if (tg) tg.click(); } } }
    function place() { if (box && !box.hidden) { var l = left(), bw = Math.max(0, w.innerWidth - l); box.style.left = l + 'px'; box.style.width = '1px'; box.style.minWidth = bw + 'px'; box.style.maxWidth = bw + 'px'; var tp = 0; if (w.innerWidth <= 1023) { var hd = d.querySelector('header'); if (hd) tp = Math.max(0, Math.round(hd.getBoundingClientRect().bottom)); [].forEach.call(d.querySelectorAll('button.fixed'), function (x) { if (x === box || x.closest('aside, header')) return; var cs = w.getComputedStyle(x); if (cs.position !== 'fixed' || cs.display === 'none' || cs.visibility === 'hidden') return; var r = x.getBoundingClientRect(); if (r.width > 0 && r.width < 80 && r.left < 90 && r.top < 120 && r.left >= l) tp = Math.max(tp, Math.round(r.bottom) + 6); }); } box.style.top = tp + 'px'; box.style.height = Math.max(0, w.innerHeight - tp) + 'px'; } }
    function close() { if (!box || box.hidden) return; box.hidden = true; box.classList.remove('on'); if (cur) cur.classList.remove('ds-tgon'); cur = null; }
    function trim(fd) { try { if (fd.getElementById('dsTgTrim')) return; var s2 = fd.createElement('style'); s2.id = 'dsTgTrim';
        /* l'en-tête propre à la page (« ← Tableau de bord ») est inutile : le menu de gauche reste là */
        s2.textContent = 'body>header,body>.top,body>.hdr,.topbar{display:none!important}'; (fd.head || fd.documentElement).appendChild(s2);
        [].forEach.call(fd.querySelectorAll('a[href]'), function (x) { var h = x.getAttribute('href') || ''; if (/^\/lidarmesh\/?$/.test(h) && /tableau|dashboard|cruscotto|panel|لوحة/i.test(x.textContent)) { var hd = x.closest('header, div'); if (hd && hd.parentNode === fd.body) hd.style.display = 'none'; else x.style.display = 'none'; } });
        fd.addEventListener('click', function (e) { var x = e.target.closest && e.target.closest('a[href]'); if (!x) return; var h = x.getAttribute('href') || ''; if (/^\/lidarmesh\/?$/.test(h)) { e.preventDefault(); close(); } else if (/^\/lidarmesh\/[a-z0-9_-]+\.html/i.test(h)) { e.preventDefault(); open(h, null); } }, true);
        /* mêmes couleurs que la CMS TALQ : gris clair le jour, gris (pas noir) la nuit ; orange du logo */
        var s3 = fd.createElement('style'); s3.id = 'dsTgTheme'; s3.textContent = 'html[data-dsth=night]:root{--bg:#3A4048;--panel:#4A515B;--panel2:#434A53;--ink:#fff;--mute:#D5DAE0;--line:#5D6570;--acc:#F68A00;--acc2:#F68A00}html[data-dsth=day]:root{--bg:#EEF1F4;--panel:#fff;--panel2:#F4F6F8;--ink:#1E252C;--mute:#5E6773;--line:#D5DAE0;--off:#7A838E;--acc:#F68A00;--acc2:#F68A00}html[data-dsth] body{background:var(--bg)!important;color:var(--ink)}html[data-dsth] .pt,html[data-dsth] .chip,html[data-dsth] .site,html[data-dsth] .kpi,html[data-dsth] th,html[data-dsth] .stop .part,html[data-dsth] .card,html[data-dsth] .box{background:var(--panel)!important;color:var(--ink)}html[data-dsth] .pt .ph{background-color:var(--panel2)!important}html[data-dsth] #map,html[data-dsth] .leaflet-container{background:var(--panel2)!important}html[data-dsth=day] input,html[data-dsth=day] select,html[data-dsth=day] textarea{background:#fff!important;color:#1E252C!important;border-color:#D5DAE0!important}html[data-dsth=night] input,html[data-dsth=night] select,html[data-dsth=night] textarea{background:#434A53!important;color:#fff!important;border-color:#5D6570!important}'; (fd.head || fd.documentElement).appendChild(s3);
        var sync = function () { var t = document.documentElement.getAttribute('data-theme') === 'day' ? 'day' : 'night'; fd.documentElement.setAttribute('data-dsth', t); fd.documentElement.setAttribute('data-theme', t); }; sync();
        new MutationObserver(sync).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] }); } catch (e) {} }
    function open(href, a) { if (!box) { box = d.createElement('iframe'); box.id = 'dsTgIn'; box.title = 'LidarMesh'; box.setAttribute('allow', 'fullscreen; clipboard-write; geolocation; camera; bluetooth'); /* 2026-11-07 : caméra (QR) et Bluetooth pour la mise en service */ box.hidden = true; d.body.appendChild(box); box.addEventListener('load', function () { try { trim(box.contentDocument); } catch (e) {} box.classList.add('on'); }); }
      if (cur) cur.classList.remove('ds-tgon'); cur = a; if (a) a.classList.add('ds-tgon');
      var u = href.replace(/\.html(?=$|[?#])/, '.html'); box.hidden = false; shut(); place(); setTimeout(place, 350); if (box.getAttribute('data-h') !== u) { box.classList.remove('on'); box.setAttribute('data-h', u); box.src = u; } else box.classList.add('on'); }
    d.addEventListener('click', function (e) { var a = e.target.closest && e.target.closest('a[href]');
      if (a) { var h = a.getAttribute('href') || ''; if (/^\/lidarmesh\/[a-z0-9_-]+\.html/i.test(h) && (!a.target || a.target === '_self')) { e.preventDefault(); e.stopPropagation(); open(h, a); return; } }
      var b = e.target.closest && e.target.closest('aside button, nav button'); if (!b) return;
      /* 2026-11-06 : plier/déplier le menu (et ouvrir les sous-menus d'une tuile) garde la page ouverte */
      if (b.matches('button.absolute.rounded-full')) return; var so = b.classList.contains('ds-subopen');
      setTimeout(function () { if (!so && b.classList.contains('ds-subopen') && !/bg-cyan-500\/20/.test(b.className)) return; close(); }, 60); }, true);
    /* compte réel : « Zero-Touch » et « Enregistrement appareils » ouvrent la page Passerelles → elle aussi s'affiche ici, dans la CMS TALQ */
    w.addEventListener('click', function (e) { if (!w.__LM_LIVE__ || (w.__LM_COMMUNES__ || []).length) return; var b = e.target.closest && e.target.closest('aside nav button[data-tip]'); if (!b) return; var t = b.getAttribute('data-tip');
      if (t === 'Zero-Touch' || t === 'Enregistrement appareils') { e.preventDefault(); e.stopImmediatePropagation(); open('/lidarmesh/passerelles.html', b); } }, true);
    w.addEventListener('resize', place); w.addEventListener('popstate', close); setInterval(place, 600); }
  window.__dsTgInline = tgInline;
  function frameFor(p, path) {
    ensureBox(); if (frames[p.k]) return frames[p.k];
    var f = document.createElement('iframe'); f.src = p.src(path); f.title = p.k; f.setAttribute('allow', 'fullscreen; clipboard-write; geolocation; camera; microphone; bluetooth');
    f.addEventListener('load', function () { f.__ok = 1; if (cur === p.k) box.classList.remove('loading'); syncTheme(f);
      /* CMS TALQ : pas d'horloge dans le menu (2026-10-30) */
      if (p.k === 'tg') tgInline(f);
      if (p.k === 'tg') try { var d = f.contentDocument; if (d && !d.getElementById('dspNoClock')) { var c = d.createElement('style'); c.id = 'dspNoClock'; c.textContent = 'div:has(#mc-bezGrad):not(:has(nav)){display:none!important}'; (d.head || d.documentElement).appendChild(c); (function(){var h=d.createElement('button');h.type='button';h.id='dspLmH';h.innerHTML='<svg viewBox=\"0 0 24 24\" width=\"20\" height=\"20\" fill=\"none\" stroke=\"#111\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M9 6l6 6-6 6\"/></svg>';h.style.cssText='position:fixed;top:64px;left:0;width:40px;height:40px;border-radius:12px;border:1px solid #C46A00;background:linear-gradient(180deg,#FFA23A,#F68A00);box-shadow:0 4px 0 #A65A00,0 8px 16px rgba(0,0,0,.18);z-index:2147480000;display:none;align-items:center;justify-content:center;cursor:pointer;padding:0';(d.body||d.documentElement).appendChild(h);h.onclick=function(){var o=d.querySelector('aside button.absolute.rounded-full');if(o)o.click();};setInterval(function(){try{var a=d.querySelector('aside'),o=a&&a.querySelector('button.absolute.rounded-full');var big=(d.defaultView.innerWidth||0)>=1024;if(!a||!o||!big){h.style.display='none';return;}var r=a.getBoundingClientRect();if(r.right<40){h.style.display='none';return;}o.style.visibility='hidden';d.documentElement.classList.toggle('ds-rail',r.width<120);var sc=r.width>=120&&a.querySelector('.ds-sec');if(sc){var q=sc.getBoundingClientRect();h.style.top=Math.round(q.top+(q.height-36)/2)+'px';h.style.left=Math.round(Math.min(q.right,r.right)-44)+'px';h.style.width='36px';h.style.height='36px';}else{h.style.top=Math.round(r.top+8)+'px';h.style.left=Math.round(r.right+6)+'px';h.style.width='36px';h.style.height='36px';}h.style.display='flex';var t=r.width<120?'Déplier le menu':'Replier le menu';if(h.title!==t){h.title=t;h.setAttribute('aria-label',t);}h.querySelector('svg').style.transform=r.width<120?'':'rotate(180deg)';try{var sp=d.querySelector('div.relative.rounded-md.cursor-pointer'),cb=sp&&sp.parentElement&&sp.parentElement.parentElement;if(cb){var hb=h.getBoundingClientRect(),c0=sp.parentElement.getBoundingClientRect();if(d.documentElement.classList.contains('ds-rail')&&c0&&c0.left<hb.right+14){cb.style.paddingLeft='';var cur=parseFloat(d.defaultView.getComputedStyle(cb).paddingLeft)||0;cb.style.setProperty('padding-left',Math.ceil(cur+hb.right+14-c0.left)+'px','important');}}}catch(e){}}catch(e){}},400);})(); } } catch (e) {} });
    box.appendChild(f); frames[p.k] = f; return f;
  }
  function mark(k) { [].forEach.call(document.querySelectorAll('.utilbar a'), function (a) { var p = null; try { p = which(new URL(a.href, location.href).pathname); } catch (e) {} a.classList.toggle('dsp-on', !!(p && p.k === k)); }); }
  function show(p, path, push) {
    if (!cur && !wrapP && !(history.state && history.state.dsPlat) && !window.__dsOwnUrl) { home = which(location.pathname); homeUrl = location.pathname + location.search + location.hash; } /* 2026-11-03 : la « page de départ » n'est jamais une adresse de plateforme mise par nous (sinon « Gestion » rouvrait la Photométrie) */
    if (home && p.k === home.k) { if (cur) { hide(false); if (push) try { history.replaceState({ dsPlat: null }, '', homeUrl); } catch (x) {} } return; } /* 2026-11-03 : pas de history.back() ici (double retour qui rouvrait la plateforme précédente) */
    var was = !!cur, f = frameFor(p, path); cur = p.k; curPath = path; try { localStorage.setItem('dsSeen_' + p.k, '1'); } catch (e) {}
    Object.keys(frames).forEach(function (k) { frames[k].classList.toggle('on', k === p.k); });
    box.classList.toggle('loading', !f.__ok); de.classList.add('ds-plat'); place(); mark(p.k);
    de.classList.toggle('dslsg-login', p.k === 'ges' && !!window.__dspGesLogin);
    if (push) { if (was) history.replaceState({ dsPlat: p.k, path: path }, '', path); else { mk(); history.pushState({ dsPlat: p.k, path: path }, '', path); } }
    try { document.title = (f.contentDocument && f.contentDocument.title) || document.title; } catch (e) {}
  }
  function hide(push) { if (wrapP) { location.href = '/' + LANG + '/'; return; } var was = !!cur; cur = null; de.classList.remove('ds-plat', 'dslsg-login'); mark(home ? home.k : null); if (push && was) { if (history.state && history.state.dsPlat) { window.__dsOwnUrl = 1; history.back(); setTimeout(function () { window.__dsOwnUrl = 0; }, 600); } else history.replaceState({ dsPlat: null }, '', homeUrl); } }
  function syncTheme(f) { try { var t = de.getAttribute('data-theme'); if (t && f.contentDocument) f.contentDocument.documentElement.setAttribute('data-theme', t); } catch (e) {} }
  new MutationObserver(function () { Object.keys(frames).forEach(function (k) { syncTheme(frames[k]); }); }).observe(de, { attributes: true, attributeFilter: ['data-theme'] });
  function dsLocked() { try { return localStorage.getItem('dslsg_logged_out') === '1' && sessionStorage.getItem('dsDemo') !== '1'; } catch (e) { return false; } }
  window.__dsLocked = dsLocked;
  function go(path, push) {
    var u; try { u = new URL(path, location.href); } catch (e) { return false; } if (u.origin !== location.origin) return false;
    var p = which(u.pathname); if (!p) return false;
    /* 2026-11-02 : après une déconnexion (« Sortir »), les 5 plateformes redemandent l'e-mail et le mot de passe (ou Face ID) ; les manuels restent libres */
    if (dsLocked() && window.__dsInLogin) { if (cur) hide(false); window.__dsInLogin(p.k); return true; }
    show(p, u.pathname + u.search + u.hash, push); return true;
  }
  /* clic sur une plateforme (barre du haut, menu, liens de la page) */
  document.addEventListener('click', function (e) {
    if (e.defaultPrevented || e.button || e.ctrlKey || e.metaKey || e.shiftKey) return;
    var a = e.target.closest && e.target.closest('a[href]'); if (!a || (a.target && a.target !== '_self')) return; if ((a.getAttribute('href') || '').charAt(0) === '#') return; if (a.hasAttribute('data-lg') || a.closest('.lgh-panel, .ub-langs, .lg-orb')) return;
    if (a.hasAttribute('download') || !/^https?:$/.test(a.protocol)) return; var u; try { u = new URL(a.href, location.href); } catch (x) { return; }
    if (u.origin !== location.origin) return;
    if (which(u.pathname)) { e.preventDefault(); e.stopImmediatePropagation(); go(u.href, true); try { var sh = document.querySelector('.dsm.on'); if (sh) { var ov = document.querySelector('.dsm-ov'); if (ov) ov.click(); } } catch (x) {} return; }
    /* autre page du site pendant qu'une plateforme est ouverte : on la ferme d'abord (navigation normale) */
  }, true);
  /* liens cliqués à l'intérieur d'une plateforme */
  window.addEventListener('message', function (e) {
    if (e.origin !== location.origin || !e.data || typeof e.data.dsPlatGo !== 'string') return;
    if (!go(e.data.dsPlatGo, true)) location.href = e.data.dsPlatGo;
  });
  window.addEventListener('message', function (e) { if (e.origin === location.origin && e.data && typeof e.data.dslsgLogin === 'boolean') { window.__dspGesLogin = e.data.dslsgLogin; if (cur !== 'ges') setTimeout(function () { if (cur !== 'ges') de.classList.remove('dslsg-login'); }, 0); } });
  window.addEventListener('popstate', function (e) {
    if (window.__dsVitPop && window.__dsVitPop()) { e.stopImmediatePropagation(); return; } /* « Retour » ferme d'abord la présentation */
    var s = e.state || {};
    if (cur && !(s.dsPlat) && !(window.__dsLeave && Date.now() - window.__dsLeave < 2000)) { e.stopImmediatePropagation(); try { history.pushState({ dsPlat: cur, path: curPath }, '', curPath); } catch (x) {} window.__dsInBack(); return; }
    if (!('dsPlat' in s)) { if (cur) hide(false); return; }   /* page normale du site : la navigation du site s'en occupe */
    e.stopImmediatePropagation();
    if (s.dsPlat) { var p = PL.filter(function (x) { return x.k === s.dsPlat; })[0]; if (p) { show(p, s.path, false); return; } }
    hide(false);
  }, true);
  /* autre lien du site cliqué pendant qu'une plateforme est ouverte : on la referme, la navigation du site prend le relais */
  document.addEventListener('click', function (e) { if (!cur) return; var a = e.target.closest && e.target.closest('a[href]'); if (!a || e.defaultPrevented) return; hide(false); });
  function mk() { try { var st0 = history.state; if (!st0 || !('dsPlat' in st0)) history.replaceState(Object.assign({}, st0 || {}, { dsPlat: null }), '', location.href); } catch (e) {} }
  mk();
  if (wrapP) { var openW = function () { var unfull = function () { if (document.body.classList.contains('lm-full')) document.body.classList.remove('lm-full'); ['.utilbar', '.topbar', '.ub-homef'].forEach(function (q) { var x = document.querySelector(q); if (x && x.style.display === 'none') x.style.display = ''; }); place(); }; unfull(); new MutationObserver(unfull).observe(document.body, { attributes: true, attributeFilter: ['class'] }); [].forEach.call(document.querySelectorAll('.lm-embed iframe'), function (f) { f.src = 'about:blank'; f.remove(); }); show(wrapP, location.pathname, false); history.replaceState({ dsPlat: wrapP.k, path: location.pathname }, '', location.href); };
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', openW); else openW(); }
  /* préchargement : au survol / toucher d'une plateforme, puis les 4 en arrière-plan une fois la page chargée (PC, pas en mode économie de données) */
  function pre(a) { var u; try { u = new URL(a.href, location.href); } catch (x) { return; } var p = which(u.pathname); if (p && !(home && p.k === home.k)) frameFor(p, u.pathname); }
  ['pointerenter', 'pointerdown', 'touchstart', 'focusin'].forEach(function (ev) { document.addEventListener(ev, function (e) { var a = e.target && e.target.closest && e.target.closest('a[href]'); if (a) pre(a); }, { capture: true, passive: true }); });
  /* préchargement rapide : dès que la page est prête (sans attendre les images), une plateforme toutes les 0,4 s */
  function preAll() {
    var save = navigator.connection && (navigator.connection.saveData || /2g/.test(navigator.connection.effectiveType || ''));
    if (save) return;
    var links = [].slice.call(document.querySelectorAll('.utilbar a[href]')), i = 0;
    (function next() { while (i < links.length) { var a = links[i++]; var u; try { u = new URL(a.href, location.href); } catch (x) { continue; } var p = which(u.pathname); if (p && !frames[p.k] && !(home && p.k === home.k)) { frameFor(p, u.pathname); setTimeout(next, 400); return; } } })();
  }
  /* visiteur déjà connu (compte ouvert sur cet appareil) : les 5 plateformes tout de suite ; nouveau visiteur : la page d'abord, puis seulement la Gestion (inscription instantanée), les autres au toucher (2026-10-31) */
  var known = false; try { known = localStorage.getItem('dslsg_cloud_seen') === '1' || sessionStorage.getItem('dsPlatOk') === '1'; } catch (e) {}
  function preGes() { if (frames.ges || (home && home.k === 'ges')) return; var a = [].slice.call(document.querySelectorAll('.utilbar a[href]')).find(function (x) { try { var p = which(new URL(x.href, location.href).pathname); return p && p.k === 'ges'; } catch (e) { return false; } }); if (a) pre(a); }
  var kick = known ? function () { (window.requestIdleCallback || function (f) { setTimeout(f, 50); })(preAll, { timeout: 600 }); }
    : function () { var go = function () { setTimeout(function () { (window.requestIdleCallback || function (f) { setTimeout(f, 50); })(preGes, { timeout: 1500 }); }, 1500); }; if (document.readyState === 'complete') go(); else window.addEventListener('load', go); };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', kick); else kick();
})();

/* bouton « Assistant IA » déplaçable au doigt ou à la souris ; la place choisie est gardée (2026-10-30) */
(function () { if (window.__dsAiDrag) return; window.__dsAiDrag = 1; window.__dslsFloat = 1; /* PC : l'assistant IA se déplace librement partout (plus de regroupement accroché au bord) (2026-11-02) */
  var SEL = '#aiCopilotBtn';
  function bind(b) { if (!b || b.__drag) return; b.__drag = 1; var key = 'dsAiPos:' + (b.id || 'fab');
    function put(x, y) { var w = innerWidth, h = innerHeight, r = b.getBoundingClientRect(); x = Math.max(6, Math.min(w - r.width - 6, x)); y = Math.max(6, Math.min(h - r.height - 6, y));
      b.style.setProperty('left', x + 'px', 'important'); b.style.setProperty('top', y + 'px', 'important'); b.style.setProperty('right', 'auto', 'important'); b.style.setProperty('bottom', 'auto', 'important'); b.style.setProperty('transform', 'none', 'important'); return [x, y]; }
    try { var sp = JSON.parse(localStorage.getItem(key) || 'null'); if (sp) setTimeout(function () { put(sp[0] * innerWidth, sp[1] * innerHeight); }, 60); } catch (e) {}
    var sx, sy, ox, oy, moved = false, down = false;
    b.style.touchAction = 'none';
    b.addEventListener('pointerdown', function (e) { if (e.button) return; down = true; moved = false; sx = e.clientX; sy = e.clientY; var r = b.getBoundingClientRect(); ox = r.left; oy = r.top; try { b.setPointerCapture(e.pointerId); } catch (x) {} });
    b.addEventListener('pointermove', function (e) { if (!down) return; var dx = e.clientX - sx, dy = e.clientY - sy; if (!moved && Math.abs(dx) + Math.abs(dy) < 8) return; moved = true; put(ox + dx, oy + dy); });
    function end() { if (!down) return; down = false; if (moved) { var r = b.getBoundingClientRect(); try { localStorage.setItem(key, JSON.stringify([r.left / innerWidth, r.top / innerHeight])); } catch (x) {} } }
    b.addEventListener('pointerup', end); b.addEventListener('pointercancel', end);
    b.addEventListener('click', function (e) { if (moved) { e.preventDefault(); e.stopImmediatePropagation(); moved = false; } }, true);
    b.title = (b.title ? b.title + ' — ' : '') + 'maintenir et glisser pour déplacer'; }
  function scan() { [].forEach.call(document.querySelectorAll(SEL), bind); }
  scan(); setInterval(scan, 1500);
})();

/* téléphone : bouton orange « Plateformes » en tête de la barre du haut (à la place d'« Étude », déjà dans les plateformes) — ouvre le menu des plateformes (2026-10-30) */
(function () { if (window.__mPlat) return; window.__mPlat = 1;
  var LB = { fr: 'Plateformes', it: 'Piattaforme', en: 'Platforms', es: 'Plataformas', ar: 'المنصات', zh: '平台' };
  var st = document.createElement('style');
  st.textContent = '@media(max-width:900px){html:root:root:not(#z1):not(#z2) body .utilbar a.ub-photo-m.ub-plat,html:root:root:not(#z1):not(#z2) body .utilbar a.ub-photo-m.ub-plat .uph-ic{color:#fff!important}html:root:root:not(#z1):not(#z2) body .utilbar a.ub-photo-m.ub-plat{border-color:#B8650A!important;background:linear-gradient(180deg,#F6B04A,#D97A06)!important;box-shadow:0 4px 0 #9A5408!important}html:root:root:not(#z1):not(#z2) body .utilbar a.ub-photo-m.ub-plat svg{stroke:#fff!important}html:root:root:not(#z1):not(#z2) body .utilbar a.ub-photo-m.ub-plat::after{content:attr(data-plb)!important}}';
  (document.head || document.documentElement).appendChild(st);
  function fix() { if (innerWidth > 900) return; var a = document.querySelector('.utilbar a.ub-photo-m'); if (!a || a.__plat) return; a.__plat = 1;
    var lg = (document.documentElement.lang || 'fr').slice(0, 2); var t = LB[lg] || LB.fr;
    a.classList.add('ub-plat'); a.setAttribute('data-lb', t); a.setAttribute('data-plb', t); a.title = t; a.setAttribute('aria-label', t); a.setAttribute('href', '#');
    var i = a.querySelector('.uph-ic'); if (i) i.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><rect x="4" y="4" width="6.5" height="6.5" rx="1.5"/><rect x="13.5" y="4" width="6.5" height="6.5" rx="1.5"/><rect x="4" y="13.5" width="6.5" height="6.5" rx="1.5"/><rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1.5"/></svg>';
    a.addEventListener('click', function (e) { e.preventDefault(); e.stopImmediatePropagation(); var m = document.querySelector('.topbar .burger, button.burger'); if (m) m.click(); }, true); }
  fix(); setInterval(fix, 1500); addEventListener('resize', fix);
})();


/* téléphone : le bouton orange « Plateformes » ouvre le même écran que l'application (5 plateformes + site web + contacts) (2026-10-30) */
(function () { if (window.__mLaunch) return; window.__mLaunch = 1; var inF = false; try { inF = window.top !== window; } catch (e) { inF = true; } if (inF) return;
  var CSS = "#dsLaunch{width:100%;max-width:100vw;}#dsLaunch{position:fixed;inset:0;z-index:2147483000;background:#2E343B;color:#fff;display:flex;flex-direction:column;font-family:inherit}#dsLaunch[hidden]{display:none!important}#dsLaunch .dl-home{flex:1;overflow-y:auto;display:flex;flex-direction:column;align-items:stretch;gap:12px;padding:max(18px,env(safe-area-inset-top)) max(16px,env(safe-area-inset-right)) max(18px,env(safe-area-inset-bottom)) max(16px,env(safe-area-inset-left));max-width:520px;margin:0 auto;width:100%;box-sizing:border-box}#dsLaunch .dl-logo{width:min(200px,55vw);height:auto;margin:6px 0 2px}#dsLaunch .dl-lbl{font:700 12px/1 ui-monospace,monospace;letter-spacing:.22em;text-transform:uppercase;color:#C9CED6;margin-top:4px}#dsLaunch .dl-grid{display:grid;grid-template-columns:1fr 1fr;gap:12px}#dsLaunch .dl-one{grid-template-columns:1fr}#dsLaunch .dl-t{display:flex;align-items:center;gap:10px;min-height:92px;padding:11px 10px;border-radius:16px;cursor:pointer;text-align:left;color:#fff;border:2px solid var(--pc);background:linear-gradient(180deg,#4A525C,#353B43);box-shadow:0 5px 0 #1B1F24;-webkit-tap-highlight-color:transparent;font:inherit;min-width:0}#dsLaunch .dl-t:active{transform:translateY(3px);box-shadow:0 2px 0 #1B1F24}#dsLaunch .dl-t i{flex:0 0 44px;width:44px;height:44px;border-radius:13px;display:grid;place-items:center}#dsLaunch .dl-t svg{width:26px;height:26px;fill:none;stroke:#fff;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}#dsLaunch .dl-x{min-width:0;display:flex;flex-direction:column;gap:4px}#dsLaunch .dl-x b{font:800 14.5px/1.15 system-ui,-apple-system,sans-serif;hyphens:manual}#dsLaunch .dl-x small{font:500 12.5px/1.2 system-ui,sans-serif;color:#C9CED6;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}#dsLaunch .dl-cta{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px;margin-top:4px}#dsLaunch .dl-cta a{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:7px;padding:12px 6px;border-radius:16px;text-decoration:none;font:800 14px/1 system-ui,sans-serif;color:#fff;border:1px solid #262B31;background:linear-gradient(180deg,#4A525C,#353B43);box-shadow:0 5px 0 #1B1F24}#dsLaunch .dl-cta a.wa{border-color:#1C7A3C;background:linear-gradient(180deg,#3FBF6A,#23934A);box-shadow:0 5px 0 #17602F}#dsLaunch .dl-cta a.wc{border-color:#0F8A45;background:linear-gradient(180deg,#2BD06B,#07B04B);box-shadow:0 5px 0 #067A35}#dsLaunch .dl-cta svg{width:24px;height:24px;fill:none;stroke:#fff;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}#dsLaunch .dl-out{display:flex;align-items:center;justify-content:center;gap:10px;margin-top:6px;padding:14px;border-radius:16px;cursor:pointer;font:800 15px/1 system-ui,sans-serif;color:#fff;border:1px solid #92281A;background:linear-gradient(180deg,#E25A44,#B83524);box-shadow:0 5px 0 #6E1D12}#dsLaunch .dl-out:active{transform:translateY(3px);box-shadow:0 2px 0 #6E1D12}#dsLaunch .dl-out svg{width:22px;height:22px;fill:none;stroke:#fff;stroke-width:2.2;stroke-linecap:round;stroke-linejoin:round}#dsLaunch .dl-view{position:absolute;inset:0;display:flex;visibility:hidden;flex-direction:column;background:#2E343B}#dsLaunch .dl-view.on{visibility:visible}#dsLaunch .dl-bar{flex:0 0 auto;display:flex;align-items:center;gap:6px;padding:max(6px,env(safe-area-inset-top)) max(8px,env(safe-area-inset-right)) 6px max(8px,env(safe-area-inset-left));background:#2E343B;border-bottom:1px solid #262B31}#dsLaunch .dl-b{flex:0 0 auto;display:flex;flex-direction:column;align-items:center;gap:3px;background:none;border:0;padding:0;cursor:pointer;color:#F6B04A;font:800 9.5px/1 system-ui,sans-serif;-webkit-tap-highlight-color:transparent}#dsLaunch .dl-b i{position:relative;width:38px;height:38px;border-radius:11px;display:grid;place-items:center;border:1px solid #262B31;background:linear-gradient(180deg,#4A525C,#353B43);box-shadow:0 3px 0 #1B1F24}#dsLaunch .dl-b:active i{transform:translateY(2px);box-shadow:0 1px 0 #1B1F24}#dsLaunch .dl-b svg{width:20px;height:20px;fill:none;stroke:#fff;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}#dsLaunch .dl-home-b i{border-color:#B8650A;background:linear-gradient(180deg,#F6B04A,#D97A06);box-shadow:0 3px 0 #9A5408}#dsLaunch .dl-b small{font:inherit;white-space:nowrap}#dsLaunch .dl-bd{position:absolute;top:-6px;right:-6px;min-width:17px;height:17px;padding:0 4px;border-radius:9px;background:#D97A06;color:#fff;font:800 10px/17px system-ui,sans-serif;font-style:normal;box-sizing:border-box}#dsLaunch .dl-co{flex:1 1 auto;min-width:0;font:800 15px/1.15 system-ui,sans-serif;color:#F6B04A;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;padding:0 2px}#dsLaunch.dl-fs .dl-bar{display:none}#dsLaunch .dl-unfs{display:none;position:absolute;top:max(8px,env(safe-area-inset-top));right:max(8px,env(safe-area-inset-right));z-index:5;width:36px;height:36px;border-radius:10px;border:1px solid #262B31;background:rgba(53,59,67,.85);cursor:pointer}#dsLaunch.dl-fs .dl-view.on .dl-unfs{display:grid;place-items:center}#dsLaunch .dl-unfs svg{width:18px;height:18px;fill:none;stroke:#fff;stroke-width:2;stroke-linecap:round}#dsLaunch .dl-fr{flex:1;position:relative}#dsLaunch .dl-fr iframe{position:absolute;inset:0;width:100%;height:100%;border:0;display:block;visibility:hidden;background:#2E343B}#dsLaunch .dl-view.on .dl-fr iframe.on{visibility:visible}#dsLaunch .dl-out.dl-in{border-color:#1C7A3C!important;background:linear-gradient(180deg,#3FBF6A,#23934A)!important;box-shadow:0 5px 0 #17602F!important}#dsLaunch .dl-x2{position:absolute;top:max(14px,env(safe-area-inset-top));right:max(14px,env(safe-area-inset-right));width:40px;height:40px;border-radius:12px;border:1px solid #262B31;background:linear-gradient(180deg,#4A525C,#353B43);box-shadow:0 3px 0 #1B1F24;color:#fff;font:700 18px/1 system-ui;cursor:pointer}", HTML = "<div id=\"dsLaunch\" hidden><div class=\"dl-home\"><img class=\"dl-logo\" src=\"/assets/logo/dsls-logo-2026-sombre.png\" alt=\"D-SLS\"><div class=\"dl-lbl\">Nos plateformes</div><div class=\"dl-grid\"><button type=\"button\" class=\"dl-t\" data-k=\"ao\" style=\"--pc:#2F9A5E\"><i style=\"background:linear-gradient(180deg,#8FD3A6,#2F9A5E);box-shadow:0 4px 0 #1A5E38\"><svg viewBox=\"0 0 24 24\"><path d=\"M3 21h18M5 21V10l7-5 7 5v11M9 21v-6h6v6\"></path></svg></i><span class=\"dl-x\"><b>March\u00e9s publics</b><small>Appels d\u2019offres \u00b7 gratuit</small></span></button><button type=\"button\" class=\"dl-t\" data-k=\"calc\" style=\"--pc:#E8890A\"><i style=\"background:linear-gradient(180deg,#FFC066,#E8890A);box-shadow:0 4px 0 #9A5206\"><svg viewBox=\"0 0 24 24\"><path d=\"M12 3v3M5.6 5.6l2.1 2.1M3 12h3M18.4 5.6l-2.1 2.1M21 12h-3\"></path><path d=\"M8 16a4 4 0 1 1 8 0v2H8z\"></path><path d=\"M10 21h4\"></path></svg></i><span class=\"dl-x\"><b>Calcul photo\u00adm\u00e9trique</b><small>Gratuit \u00b7 EN 13201</small></span></button><button type=\"button\" class=\"dl-t\" data-k=\"ges\" style=\"--pc:#8D8476\"><i style=\"background:linear-gradient(180deg,#C9C1B3,#8D8476);box-shadow:0 4px 0 #55504A\"><svg viewBox=\"0 0 24 24\"><rect x=\"4\" y=\"3\" width=\"16\" height=\"18\" rx=\"2\"></rect><path d=\"M8 8h8M8 12h8M8 16h5\"></path></svg></i><span class=\"dl-x\"><b>Gestion d\u2019entreprise</b><small>Devis \u00b7 factures \u00b7 stock</small></span></button><button type=\"button\" class=\"dl-t\" data-k=\"tg\" style=\"--pc:#2E8C99\"><i style=\"background:linear-gradient(180deg,#7CC6CF,#2E8C99);box-shadow:0 4px 0 #185A63\"><svg viewBox=\"0 0 24 24\"><path d=\"M7 21V4h6l4 5H7\"></path><path d=\"M12 13a4 4 0 0 1 6 0M10 10a8 8 0 0 1 10 0\"></path></svg></i><span class=\"dl-x\"><b>T\u00e9l\u00e9gestion</b><small>LidarMesh \u00b7 TALQ 2.7</small></span></button></div><div class=\"dl-grid dl-one\"><button type=\"button\" class=\"dl-t\" data-k=\"web\" style=\"--pc:#6B7684\"><i style=\"background:linear-gradient(180deg,#A9B3BF,#6B7684);box-shadow:0 4px 0 #414A55\"><svg viewBox=\"0 0 24 24\"><circle cx=\"12\" cy=\"12\" r=\"9\"></circle><path d=\"M3 12h18M12 3c2.6 2.7 3.9 5.7 3.9 9s-1.3 6.3-3.9 9c-2.6-2.7-3.9-5.7-3.9-9S9.4 5.7 12 3z\"></path></svg></i><span class=\"dl-x\"><b>Site web D-SLS</b><small>Produits \u00b7 projets \u00b7 catalogues</small></span></button></div><div class=\"dl-cta\"><a href=\"tel:+393337650586\"><svg viewBox=\"0 0 24 24\"><path d=\"M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2\"></path></svg>Appeler</a><a class=\"wa\" href=\"https://wa.me/393337650586\" target=\"_blank\" rel=\"noopener\"><svg viewBox=\"0 0 24 24\"><path d=\"M4 20l1.4-4A8 8 0 1 1 8 18.6z\"></path></svg>WhatsApp</a><a class=\"wc\" href=\"weixin://\"><svg viewBox=\"0 0 24 24\"><path d=\"M9.5 4C5.4 4 2 6.8 2 10.2c0 1.9 1 3.6 2.7 4.7L4 17.5l2.9-1.5c.8.2 1.7.4 2.6.4\"></path><path d=\"M15.5 9C12 9 9 11.3 9 14.2s3 5.2 6.5 5.2c.7 0 1.4-.1 2-.3l2.5 1.3-.6-2.2c1.6-1 2.6-2.4 2.6-4 0-2.9-3-5.2-6.5-5.2z\"></path><circle cx=\"7\" cy=\"8.6\" r=\".6\"></circle><circle cx=\"12\" cy=\"8.6\" r=\".6\"></circle><circle cx=\"13.4\" cy=\"13.4\" r=\".5\"></circle><circle cx=\"17.6\" cy=\"13.4\" r=\".5\"></circle></svg>WeChat</a></div><button type=\"button\" class=\"dl-out\"><svg viewBox=\"0 0 24 24\"><path d=\"M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4\"></path><path d=\"M16 17l5-5-5-5\"></path><path d=\"M21 12H9\"></path></svg>Se d\u00e9connecter de cet appareil</button></div></div>", ov = null;
  function build() { var st = document.createElement('style'); st.textContent = CSS; document.head.appendChild(st);
    var w = document.createElement('div'); w.innerHTML = HTML; ov = w.firstChild; document.body.appendChild(ov);
    var x = document.createElement('button'); x.type = 'button'; x.className = 'dl-x2'; x.setAttribute('aria-label', 'Fermer'); x.textContent = '✕'; ov.appendChild(x);
    var lg = (document.documentElement.lang || 'fr').slice(0, 2); if (!/^(fr|it|en|es|ar)$/.test(lg)) lg = 'fr';
    var H = { ao: '/' + lg + '/appels-offres', calc: '/' + lg + '/etude-photometrique', ges: '/' + lg + '/gestion-dslsg', tg: '/' + lg + '/plateforme-lidarmesh', web: '/' + lg + '/' };
    var out = ov.querySelector('.dl-out'); if (out) { var LI = { fr: 'Se connecter \u00b7 S\u2019inscrire', it: 'Accedi \u00b7 Registrati', en: 'Sign in \u00b7 Sign up', es: 'Entrar \u00b7 Registrarse', ar: '\u062f\u062e\u0648\u0644 \u00b7 \u062a\u0633\u062c\u064a\u0644' };
      out.className = 'dl-out dl-in'; out.innerHTML = '<svg viewBox="0 0 24 24"><path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4"/><path d="M10 17l5-5-5-5"/><path d="M15 12H3"/></svg>' + (LI[lg] || LI.fr);
      out.onclick = function (e) { e.stopPropagation(); ov.hidden = true; inLogin('plat'); }; }
    ov.addEventListener('click', function (e) {
      if (e.target.closest('.dl-x2')) { ov.hidden = true; signedIn = false; window.__dsLogout(); return; }
      var t = e.target.closest('.dl-t'); if (!t) return; var k = t.getAttribute('data-k'); ov.hidden = true;
      /* pas connecté : Gestion et CMS TALQ passent par l'écran Face ID, puis s'ouvrent directement */
      if (k === 'web' && window.__dsPlatHide && window.__dsPlatHide()) return; /* retour au site : instantané, les plateformes restent prêtes */
      if ((k === 'ges' || k === 'tg') && signedIn === false) { inLogin(k); return; }
      if (k === 'tg') { var tf = window.__dsPlatFrame && window.__dsPlatFrame('tg'); try { if (tf && /lm-gate/.test(tf.contentWindow.location.pathname)) tf.src = '/lidarmesh/?r=' + Date.now(); } catch (x) {} }
      var a = document.createElement('a'); a.href = H[k] || H.web; a.style.display = 'none'; document.body.appendChild(a); a.click(); setTimeout(function () { a.remove(); }, 0); });
  }
  var signedIn = null;
  function state() { fetch('/api/sso-state.php', { credentials: 'include', cache: 'no-store' }).then(function (r) { return r.json(); }).then(function (j) { var dm = false; try { dm = sessionStorage.getItem('dsDemo') === '1'; } catch (x) {} signedIn = !!(j && j.in) || dm; var b = ov && ov.querySelector('.dl-in'); if (b) b.style.display = signedIn ? 'none' : ''; }).catch(function () {}); }
  /* connexion dans le site : l'écran Face ID / mot de passe / inscription de la Gestion s'affiche sous la barre du site ;
     une fois connecté → écran Plateformes (ou la plateforme touchée) (2026-10-31) */
  function lgP() { var l = (document.documentElement.lang || 'fr').slice(0, 2); return /^(fr|it|en|es|ar)$/.test(l) ? l : 'fr'; }
  function nav(u) { var a = document.createElement('a'); a.href = u; a.style.display = 'none'; document.body.appendChild(a); a.click(); setTimeout(function () { a.remove(); }, 0); }
  function inLoginFrame(next) { try { sessionStorage.setItem('dsAfterLogin', next); sessionStorage.setItem('dsAskLogin', '1'); } catch (e) {}
    var f = window.__dsPlatFrame && window.__dsPlatFrame('ges'); if (f && !/[?&]login=1/.test(f.getAttribute('src') || '')) f.src = '/gestion/?login=1&ask=1';
    nav('/' + lgP() + '/gestion-dslsg'); }

  /* Écran de connexion du site lui-même (2026-10-31) : affiché instantanément, sans attendre le chargement de la Gestion.
     Face ID (défi demandé à l'avance) et mot de passe se font ici ; QR code, inscription, mot de passe oublié et démo ouvrent l'écran de la Gestion. */
  var lc = null, lcNext = 'plat', pkPre = null, pkAt = 0;
  var LT = { fr: ['Compte Cloud D-SLS', 'Face ID', 'QR code', 'E-mail', 'Mot de passe', 'Se connecter', 'S’inscrire', 'Mot de passe oublié ?', 'Découvrir la démo', 'données fictives, sans inscription', 'E-mail ou mot de passe incorrect', 'Connexion annulée', 'Fermer'],
    it: ['Account Cloud D-SLS', 'Face ID', 'Codice QR', 'E-mail', 'Password', 'Accedi', 'Registrati', 'Password dimenticata?', 'Scopri la demo', 'dati fittizi, senza registrazione', 'E-mail o password errati', 'Accesso annullato', 'Chiudi'],
    en: ['D-SLS Cloud account', 'Face ID', 'QR code', 'E-mail', 'Password', 'Sign in', 'Sign up', 'Forgot password?', 'Try the demo', 'sample data, no sign-up', 'Wrong e-mail or password', 'Sign-in cancelled', 'Close'],
    es: ['Cuenta Cloud D-SLS', 'Face ID', 'Código QR', 'E-mail', 'Contraseña', 'Entrar', 'Registrarse', '¿Contraseña olvidada?', 'Probar la demo', 'datos ficticios, sin registro', 'E-mail o contraseña incorrectos', 'Acceso cancelado', 'Cerrar'],
    ar: ['حساب D-SLS', 'Face ID', 'رمز QR', 'البريد', 'كلمة المرور', 'دخول', 'تسجيل', 'نسيت كلمة المرور؟', 'جرّب العرض', 'بيانات تجريبية', 'بريد أو كلمة مرور خاطئة', 'تم الإلغاء', 'إغلاق'] };
  function b2u(s) { s = s.replace(/-/g, '+').replace(/_/g, '/'); while (s.length % 4) s += '='; var bin = atob(s), a = new Uint8Array(bin.length); for (var i = 0; i < bin.length; i++) a[i] = bin.charCodeAt(i); return a.buffer; }
  function u2b(b) { var a = new Uint8Array(b), str = ''; for (var i = 0; i < a.length; i++) str += String.fromCharCode(a[i]); return btoa(str).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''); }
  function pkEmail() { try { return localStorage.getItem('dslsg_passkey_email') || ''; } catch (e) { return ''; } }
  function pkFetch(a, body) { return fetch('/api/saas/api/auth/passkey/?a=' + a, { method: 'POST', credentials: 'include', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body || {}) }).then(function (r) { return r.json().then(function (d) { if (!r.ok) { var ex = new Error(d.error || 'passkey'); ex.code = d.error; throw ex; } return d; }); }); }
  function pkPrefetch() { if (!window.PublicKeyCredential) return; pkAt = Date.now(); pkPre = pkFetch('login-options', { email: pkEmail() }).catch(function () { pkPre = null; return null; }); }
  function topY() { var b = 0; ['.utilbar', '.topbar'].forEach(function (q) { var el = document.querySelector(q); if (!el) return; var r = el.getBoundingClientRect(); if (r.height > 0 && r.top < 200 && getComputedStyle(el).display !== 'none') b = Math.max(b, r.bottom); }); return Math.max(0, Math.round(b)); }
  var LX = { fr: ['Afficher', '<b>Important :</b> vos données circulent uniquement en connexion chiffrée HTTPS / TLS, les documents du coffre-fort sont chiffrés en AES-256-GCM et les mots de passe ne sont jamais stockés en clair (bcrypt). Accessibles depuis tous vos appareils · inscription gratuite.', '— '],
    it: ['Mostra', '<b>Importante:</b> i dati viaggiano solo su connessione cifrata HTTPS / TLS, i documenti della cassaforte sono cifrati AES-256-GCM e le password non sono mai salvate in chiaro (bcrypt). Accessibile da tutti i dispositivi · registrazione gratuita.', '— '],
    en: ['Show', '<b>Important:</b> your data only travels over encrypted HTTPS / TLS, vault documents are encrypted with AES-256-GCM and passwords are never stored in clear text (bcrypt). Available on all your devices · free sign-up.', '— '],
    es: ['Mostrar', '<b>Importante:</b> sus datos solo circulan por conexión cifrada HTTPS / TLS, los documentos de la caja fuerte se cifran en AES-256-GCM y las contraseñas nunca se guardan en claro (bcrypt). Accesible desde todos sus dispositivos · registro gratuito.', '— '],
    ar: ['إظهار', '<b>مهم:</b> تنتقل بياناتك عبر اتصال مشفّر HTTPS / TLS فقط، ووثائق الخزنة مشفّرة AES-256-GCM، ولا تُحفظ كلمات المرور أبدًا بشكل واضح (bcrypt).', '— '] };
  /* 2026-11-01 : « Se souvenir de moi » — préférence par appareil (cookie dsls_rm, lu par le serveur pour toutes les connexions : mot de passe, Face ID, QR) */
  var RMT = { fr: ['Comment entrer la prochaine fois ?', 'Mot de passe', 'Face ID', 'Les deux'], it: ['Come entrare la prossima volta?', 'Password', 'Face ID', 'Entrambi'], en: ['How to sign in next time?', 'Password', 'Face ID', 'Both'], es: ['¿Cómo entrar la próxima vez?', 'Contraseña', 'Face ID', 'Ambos'], ar: ['كيف تدخل في المرة القادمة؟', 'كلمة المرور', 'Face ID', 'كلاهما'] };
  /* 2026-11-01 (choix 9.3) : mot de passe = session fermée avec le navigateur ; Face ID = session fermée + Face ID proposé ; les deux = connexion mémorisée 1 an + Face ID */
  /* chaque bouton s'active / se désactive d'un clic : Mot de passe = rester connecté (1 an) ; Face ID = Face ID proposé ; Les deux = les deux ; aucun = rien n'est mémorisé */
  var PWH = { fr: '🔒 Mot de passe enregistré : il ne peut pas être affiché', it: '🔒 Password salvata: non può essere mostrata', en: '🔒 Saved password: it cannot be shown', es: '🔒 Contraseña guardada: no se puede mostrar', ar: '🔒 كلمة مرور محفوظة: لا يمكن عرضها' };
  var EMQ = { fr: 'Saisissez votre adresse e-mail (ex. nom@domaine.com), pas votre nom', it: 'Inserisci il tuo indirizzo e-mail (es. nome@dominio.com), non il nome', en: 'Enter your e-mail address (e.g. name@domain.com), not your name', es: 'Introduzca su correo electrónico (ej. nombre@dominio.com), no su nombre', ar: 'أدخل بريدك الإلكتروني (مثلاً name@domain.com) وليس اسمك' };
  function entGet() { var v = null; try { v = localStorage.getItem('dsEntry'); } catch (e) {} if (v !== 'pw' && v !== 'fid' && v !== 'both' && v !== 'none') v = /(?:^|;\s*)dsls_rm=0/.test(document.cookie) ? 'none' : 'both'; return v; }
  function entPw(v) { return v === 'pw' || v === 'both'; } function entFid(v) { return v === 'fid' || v === 'both'; }
  function entSet(v) { try { localStorage.setItem('dsEntry', v); } catch (e) {} rmSet(entPw(v)); }
  function entPaint(seg, v) { [].forEach.call(seg.children, function (x) { var k = x.getAttribute('data-v'); x.classList.toggle('a', k === 'pw' ? entPw(v) : k === 'fid' ? entFid(v) : v === 'both'); }); }
  function rmOn() { return !/(?:^|;\s*)dsls_rm=0/.test(document.cookie); }
  function rmSet(on) { try { document.cookie = 'dsls_rm=' + (on ? '1' : '0') + ';path=/;max-age=157680000;samesite=lax' + (location.protocol === 'https:' ? ';secure' : ''); } catch (e) {} }
  window.__dsRm = { on: rmOn, set: function (on) { var c3 = entGet(), f3 = entFid(c3), v3 = on ? (f3 ? 'both' : 'pw') : (f3 ? 'fid' : 'none'); try { localStorage.setItem('dsEntry', v3); } catch (e) {} rmSet(on); } };
  function lcBuild() { var L = LT[lgP()] || LT.fr, X = LX[lgP()] || LX.fr; var st = document.createElement('style');
    var BTN = 'background:linear-gradient(180deg,#5A6472,#3A424D);border:1px solid #2A3038;box-shadow:0 4px 0 #1E232A,inset 0 1px 0 rgba(255,255,255,.18);color:#fff';
    st.textContent = '#dsLogin{position:fixed;left:0;right:0;bottom:0;z-index:2147482990;background:#2E343B;overflow-y:auto;-webkit-overflow-scrolling:touch;font-family:system-ui,-apple-system,sans-serif;color:#ECE7DC}#dsLogin[hidden]{display:none!important}'
      + '#dsLogin .lc-in{max-width:460px;margin:0 auto;padding:22px max(14px,env(safe-area-inset-right)) max(26px,env(safe-area-inset-bottom)) max(14px,env(safe-area-inset-left))}'
      + '#dsLogin .lc-card{border-radius:32px;padding:14px 18px 18px;background:rgba(46,52,59,.92);background-image:linear-gradient(180deg,rgba(255,255,255,.04),rgba(0,0,0,.08));border:1px solid rgba(255,255,255,.1);box-shadow:0 25px 80px rgba(0,0,0,.6),0 8px 32px rgba(0,0,0,.4);display:flex;flex-direction:column;gap:14px}'
      + '#dsLogin .lc-line{width:130px;height:2px;margin:6px auto 0;border-radius:2px;background:linear-gradient(90deg,transparent,#E8890A,transparent)}'
      + '#dsLogin .lc-panel{border-radius:14px;padding:12px 10px;background:#30353C;border:1px solid #4A515B;display:flex;flex-direction:column;gap:10px}'
      + '#dsLogin .lc-t{font:800 14.5px/1 system-ui;letter-spacing:.12em;text-transform:uppercase;color:#E8A040;text-align:center;margin:4px 0 2px}'
      + '#dsLogin .lc-row{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:10px}'
      + '#dsLogin .lc-b{position:relative;display:flex;align-items:center;justify-content:center;gap:8px;min-height:50px;border-radius:13px;' + BTN + ';font:800 15px/1 system-ui;white-space:nowrap;letter-spacing:0;text-transform:none;cursor:pointer;-webkit-tap-highlight-color:transparent;padding:0 8px}#dsLogin .lc-b svg+*{white-space:nowrap}'
      + '#dsLogin .lc-b:active{transform:translateY(3px);box-shadow:0 1px 0 #1E232A}#dsLogin .lc-b svg{width:21px;height:21px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round;flex:none}'
      + '#dsLogin .lc-d::after{content:"";flex:none;width:30px;height:17px;background:url(/assets/logo/dsls-d-badge-sombre.webp?v=1) center/contain no-repeat}'
      + '#dsLogin .lc-tab{justify-content:space-between;padding:0 10px 0 12px}'
      + '#dsLogin input.lc-i{width:100%;box-sizing:border-box;min-height:50px;border-radius:12px;border:0;background:linear-gradient(180deg,#363D47,#48505C);box-shadow:inset 0 3px 6px rgba(0,0,0,.55),inset 0 1px 1px rgba(0,0,0,.4),0 1px 0 rgba(255,255,255,.07);color:#fff;font:600 17px/1.2 system-ui;padding:0 14px;outline:none}#dsLogin input.lc-i::placeholder{color:#A9B1BB;font-weight:500}'
      + '#dsLogin .lc-pw{position:relative}#dsLogin .lc-pw input{padding-right:56px}#dsLogin .lc-eye{position:absolute;right:8px;top:50%;transform:translateY(-50%);width:42px;height:38px;border:0;background:none;font-size:24px;cursor:pointer;padding:0}'
      + '#dsLogin .lc-ln{display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:nowrap;padding:2px 2px}'
      + '#dsLogin .lc-sw{display:flex;align-items:center;gap:10px;font:800 15px/1 system-ui;color:#fff;cursor:pointer;text-transform:none!important;letter-spacing:0!important;margin:0!important;white-space:nowrap}#dsLogin .lc-sw i{width:44px;height:26px;border-radius:13px;background:#3A414A;box-shadow:inset 0 2px 4px rgba(0,0,0,.5);position:relative;transition:background .15s}#dsLogin .lc-sw i::after{content:"";position:absolute;left:3px;top:3px;width:20px;height:20px;border-radius:50%;background:#fff;transition:left .15s}#dsLogin .lc-sw.on i{background:#2FA45C}#dsLogin .lc-sw.on i::after{left:21px}'
      + '#dsLogin .lc-a{background:none;border:0;color:#fff;font:800 14.5px/1.3 system-ui;cursor:pointer;padding:4px 0;text-decoration:underline;white-space:nowrap}'
      + '#dsLogin .lc-ent{display:flex;flex-direction:column;gap:6px}#dsLogin .lc-eq{font:700 13px/1.2 system-ui;color:inherit;opacity:.85;padding:0 2px}#dsLogin .lc-seg{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:4px;padding:3px;border-radius:12px;background:rgba(0,0,0,.28);box-shadow:inset 0 2px 4px rgba(0,0,0,.45)}#dsLogin .lc-seg button{border:0;background:none;border-radius:9px;min-height:44px;font:800 12.5px/1.15 system-ui;color:inherit;cursor:pointer;padding:3px 2px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;-webkit-tap-highlight-color:transparent}#dsLogin .lc-seg button span{font-size:16px;line-height:1}#dsLogin .lc-seg button.a{background:linear-gradient(#3DBB6E,#2FA45C);color:#fff;box-shadow:0 2px 0 #145C35}'
      + 'html #dsLogin .lc-b.lc-ready.lc-d::after{filter:brightness(0);opacity:.8}'
      + '#dsLogin .lc-b.lc-ready,html[data-theme] #dsLogin .lc-b.lc-ready,html[data-theme] body #dsLogin .lc-b.lc-ready{background:linear-gradient(180deg,#F6B04A,#D97A06)!important;color:#1E1407!important;border-color:#B86A00!important;box-shadow:0 4px 0 #8A4F00!important}'
      + '#dsLogin .lc-go{display:none}#dsLogin .lc-go.on{display:flex;background:linear-gradient(180deg,#F6B04A,#D97A06);color:#1E1407;box-shadow:0 4px 0 #8A4F00;border-color:#B86A00}'
      + '#dsLogin .lc-imp{border-radius:12px;border:1px solid #4A515B;padding:12px 14px;font:600 14px/1.45 system-ui;color:#ECE7DC;text-align:center}#dsLogin .lc-imp b{color:#E8A040}'
      + '#dsLogin .lc-err{min-height:0;color:#FF8A7A;font:700 14px/1.3 system-ui;text-align:center}#dsLogin .lc-err:empty{display:none}'
      + '#dsLogin .lc-demo{flex-direction:column;gap:5px;min-height:62px;background:linear-gradient(180deg,#3F8F8A,#2A6B67);border-color:#1F504D;box-shadow:0 4px 0 #173B39,inset 0 1px 0 rgba(255,255,255,.22)}#dsLogin .lc-demo span{display:flex;align-items:center;gap:8px;font:800 17px/1 system-ui}#dsLogin .lc-demo small{font:500 14px/1.2 system-ui;color:#D5EFEA}';
    document.head.appendChild(st);
    lc = document.createElement('div'); lc.id = 'dsLogin'; lc.hidden = true; lc.setAttribute('role', 'dialog');
    lc.innerHTML = '<div class="lc-in"><div class="lc-card"><div class="lc-line"></div><div class="lc-panel"><div class="lc-t">☁️ ' + L[0] + '</div>'
      + '<div class="lc-row"><button type="button" class="lc-b lc-d lc-tab" data-a="tablog">' + L[5] + '</button><button type="button" class="lc-b lc-d lc-tab" data-a="reg">' + L[6] + '</button></div>'
      + '<div class="lc-row"><button type="button" class="lc-b lc-d" data-a="fid"><svg viewBox="0 0 24 24"><path d="M4 8V6a2 2 0 0 1 2-2h2M16 4h2a2 2 0 0 1 2 2v2M4 16v2a2 2 0 0 0 2 2h2M16 20h2a2 2 0 0 0 2-2v-2"/><path d="M9 10v1M15 10v1M12 10v3h-1M9.5 16c1.5 1 3.5 1 5 0"/></svg>' + L[1] + '</button>'
      + '<button type="button" class="lc-b lc-d" data-a="qr"><svg viewBox="0 0 24 24"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><path d="M14 14h3v3h-3zM20 14v.01M14 20h.01M17 20h4v-3"/></svg>' + L[2] + '</button></div>'
      + '<form class="lc-f" autocomplete="on" novalidate style="display:flex;flex-direction:column;gap:10px"><input class="lc-i" type="email" name="email" autocomplete="username" inputmode="email" placeholder="' + L[3] + '">'
      + '<div class="lc-pw"><input class="lc-i" type="password" name="password" autocomplete="current-password" placeholder="' + L[4] + '"><button type="button" class="lc-eye" data-a="eye" aria-label="' + X[0] + '">👁️</button></div>'
      + '<div class="lc-ln"><label class="lc-sw" data-a="eye"><i></i>' + X[0] + '</label><button type="button" class="lc-a" data-a="lost">' + L[7] + '</button></div>'
      + (function () { var R = RMT[lgP()] || RMT.fr, v = entGet(); return '<div class="lc-ent"><div class="lc-eq">' + R[0] + '</div><div class="lc-seg">' + [['pw', '🔑', R[1]], ['fid', '🙂', R[2]], ['both', '✨', R[3]]].map(function (o) { return '<button type="button" data-a="ent" data-v="' + o[0] + '"' + ((o[0] === 'pw' ? entPw(v) : o[0] === 'fid' ? entFid(v) : v === 'both') ? ' class="a"' : '') + '><span>' + o[1] + '</span>' + o[2] + '</button>'; }).join('') + '</div></div>'; })()
      + '<div class="lc-err"></div><button type="submit" class="lc-b lc-go">' + L[5] + '</button></form>'
      + '<div class="lc-imp">' + X[1] + '</div></div>'
      + '<button type="button" class="lc-b lc-demo" data-a="demo"><span class="lc-d">🎬 ' + L[8] + '</span><small>' + X[2] + L[9] + '</small></button></div></div>';
    document.body.appendChild(lc);
    var em = lc.querySelector('input[name=email]');
    /* 2026-11-01 : identifiants mémorisés jamais affichés en clair — l'e-mail mémorisé est masqué (a•••1@i•••.com) ; le navigateur peut aussi mettre un nom (« atmani salah ») : on remet l'e-mail connu */
    function maskE(v) { var p = String(v).split('@'), n = p[0] || '', d = p[1] || '', k = d.lastIndexOf('.'); var a = n.length <= 2 ? n.charAt(0) + '•••' : n.charAt(0) + '•••' + n.charAt(n.length - 1); var b = k > 0 ? d.charAt(0) + '•••' + d.slice(k) : d; return a + '@' + b; }
    function emSet(v) { em.dataset.real = v; em.value = maskE(v); em.dataset.m = em.value; }
    function emReal() { return em.dataset.m && em.value === em.dataset.m ? em.dataset.real : em.value.trim(); }
    function emKnown() { try { return localStorage.getItem('dsLastEmail') || pkEmail(); } catch (x) { return ''; } }
    function emFix() { if (document.activeElement === em) return; var v = em.value.trim(), kn = emKnown(); if (em.dataset.m && v === em.dataset.m) return; if (v && v.indexOf('@') < 0 && /@/.test(kn)) emSet(kn); else if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) emSet(v); else if (!v && /@/.test(kn)) emSet(kn); }
    if (/@/.test(emKnown())) emSet(emKnown());
    em.addEventListener('focus', function () { if (em.dataset.m && em.value === em.dataset.m) setTimeout(function () { try { em.select(); } catch (x) {} }, 0); });
    em.addEventListener('change', emFix); em.addEventListener('blur', emFix); setInterval(function () { if (!lc.hidden) emFix(); }, 1000);
    /* mot de passe : l'œil ne montre que ce que vous venez de taper, jamais un mot de passe rempli automatiquement */
    var pwI = lc.querySelector('input[name=password]'), pwTyped = false;
    pwI.addEventListener('keydown', function () { if (!pwI.value) pwTyped = true; });
    pwI.addEventListener('input', function (e) { if (!pwI.value) pwTyped = false; else if (e.inputType === 'insertText' || e.inputType === 'deleteContentBackward' || e.inputType === 'insertCompositionText') pwTyped = pwTyped || pwI.value.length <= 1; else if (!e.inputType || e.inputType === 'insertReplacementText' || e.inputType === 'insertFromPaste' && !pwTyped) { pwTyped = false; if (pwI.type !== 'password') { pwI.type = 'password'; lc.querySelector('.lc-sw').classList.remove('on'); } } });
    lc.querySelector('input[name=password]').addEventListener('input', function (e) { lc.querySelector('[data-a=tablog]').classList.toggle('lc-ready', !!e.target.value); });
    function err(t) { lc.querySelector('.lc-err').textContent = t || ''; }
    lc.querySelector('.lc-f').addEventListener('submit', function (e) { e.preventDefault(); err(''); var f = e.target, b = f.querySelector('.lc-go');
      /* 2026-11-01 : le navigateur peut remplir un nom au lieu de l'e-mail (« atmani salah ») — message clair au lieu de rien */
      var EMR = /^[^\s@]+@[^\s@]+\.[^\s@]+$/, kn = emKnown(), EV = emReal(); if (!EMR.test(EV) && EMR.test(kn)) EV = kn;
      if (!EMR.test(EV)) { err(EMQ[lgP()] || EMQ.fr); f.email.focus(); try { f.email.select(); } catch (x) {} return; } b.disabled = true;
      fetch('/api/saas/api/auth/login', { method: 'POST', credentials: 'include', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ username: EV, password: f.password.value, tenant: 'default', code: '', remember: !/(?:^|;\s*)dsls_rm=0/.test(document.cookie) }) /* 2026-11-02 : rester connecté (jusqu'à « Sortir ») sauf si décoché à la déconnexion — indépendant du choix mot de passe / Face ID */ })
        .then(function (r) { return r.json().catch(function () { return {}; }).then(function (d) { b.disabled = false;
          if (r.ok && d.user) { try { localStorage.setItem('dsLastEmail', EV.toLowerCase()); } catch (x) {} ok(d.user); if (entFid(entGet())) try { offerFid(d.access_token, (d.user && d.user.email) || EV); } catch (x) {} return; }
          if (d.error === '2fa_required' || d.error === 'verify_required' || /non confirm/i.test(d.error || '')) { toFrame(lcNext, null); return; }
          err(L[10]); }); }).catch(function () { b.disabled = false; err(L[10]); }); });
    lc.addEventListener('click', function (e) { var b = e.target.closest('[data-a]'); if (!b) return; var a = b.getAttribute('data-a');
      if (a === 'ent') { e.preventDefault(); var k2 = b.getAttribute('data-v'), c2 = entGet(), P = entPw(c2), Fd = entFid(c2); if (k2 === 'both') { P = Fd = !(P && Fd); } else if (k2 === 'pw') P = !P; else Fd = !Fd; var nv2 = P && Fd ? 'both' : P ? 'pw' : Fd ? 'fid' : 'none'; entSet(nv2); entPaint(b.parentNode, nv2); return; }
      if (a === 'eye') { e.preventDefault(); var pi = lc.querySelector('input[name=password]'); var show = pi.type === 'password'; if (show && pi.value && !pwTyped) { err(PWH[lgP()] || PWH.fr); return; } pi.type = show ? 'text' : 'password'; lc.querySelector('.lc-sw').classList.toggle('on', show); return; }
      if (a === 'tablog') { var ei = lc.querySelector('input[name=email]'), pi2 = lc.querySelector('input[name=password]'); if (ei.value.trim() && pi2.value) { var fm = lc.querySelector('.lc-f'); if (fm.requestSubmit) fm.requestSubmit(); else fm.dispatchEvent(new Event('submit', { cancelable: true })); return; } (ei.value ? pi2 : ei).focus(); return; }
      if (a === 'fid') faceId(b); else if (a === 'qr') toFrame(lcNext, 'qr'); else if (a === 'reg') toFrame(lcNext, 'reg'); else if (a === 'lost') toFrame(lcNext, 'lost'); else if (a === 'demo') { var gf = window.__dsPlatFrame && window.__dsPlatFrame('ges'); if (!gf) { toFrame(lcNext, 'demo'); return; }
        try { sessionStorage.setItem('dsAfterLogin', lcNext === 'tg' ? 'tg' : 'plat'); sessionStorage.setItem('dsAskLogin', '1'); } catch (x) {}
        /* 2026-11-08 : une démo déjà vue dans cet onglet bloquait la suivante (message ignoré, sablier sans fin) */ try { sessionStorage.removeItem('dsDemo'); } catch (x) {} b.style.opacity = '.75'; b.querySelector('span').textContent = '\u23f3 ' + (LT[lgP()] || LT.fr)[8] + '\u2026'; gf.src = '/gestion/?sitedemo=1'; setTimeout(function () { if (!lc.hidden) { lc.hidden = true; b.style.opacity = ''; b.querySelector('span').textContent = '\ud83c\udfac ' + (LT[lgP()] || LT.fr)[8]; } }, 8000); window.postMessage({ dsLoggedIn: 1, demo: 1 }, location.origin); } });
    function faceId(b) { err(''); if (!window.PublicKeyCredential) { toFrame(lcNext, null); return; }
      var pp = (pkPre && Date.now() - pkAt < 240000) ? pkPre : null; pkPre = null;
      (pp || pkFetch('login-options', { email: pkEmail() })).then(function (o) { if (!o || !o.publicKey) return pkFetch('login-options', { email: pkEmail() }); return o; }).then(function (o) {
        var pk = o.publicKey; pk.challenge = b2u(pk.challenge); pk.allowCredentials = (pk.allowCredentials || []).map(function (c) { return { type: c.type, id: b2u(c.id) }; });
        return navigator.credentials.get({ publicKey: pk, mediation: 'optional' }); })
        .then(function (cred) { var resp = { clientDataJSON: u2b(cred.response.clientDataJSON), authenticatorData: u2b(cred.response.authenticatorData), signature: u2b(cred.response.signature) };
          return pkFetch('login', { id: cred.id, response: resp }); })
        .then(function (d) { ok(d.user || {}); })
        .catch(function (x) { pkPrefetch(); err(x && x.name === 'NotAllowedError' ? L[11] : (x && x.message) || L[11]); }); }
  }
  /* après une connexion par mot de passe : proposer d'activer Face ID pour CE compte sur cet appareil (2026-10-31) */
  function offerFid(tok, email) { if (!tok || !email || !window.PublicKeyCredential || !navigator.credentials) return; email = String(email).toLowerCase();
    var done = []; try { done = JSON.parse(localStorage.getItem('dsPkMails') || '[]'); } catch (e) {} if (done.indexOf(email) >= 0) return;
    var b2u = function (s) { s = s.replace(/-/g, '+').replace(/_/g, '/'); while (s.length % 4) s += '='; var b = atob(s), a = new Uint8Array(b.length); for (var i = 0; i < b.length; i++) a[i] = b.charCodeAt(i); return a.buffer; };
    var u2b = function (buf) { var a = new Uint8Array(buf), s = ''; for (var i = 0; i < a.length; i++) s += String.fromCharCode(a[i]); return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''); };
    var H = { 'Content-Type': 'application/json', Authorization: 'Bearer ' + tok };
    var opt = fetch('/api/saas/api/auth/passkey/?a=reg-options', { method: 'POST', credentials: 'include', headers: H, body: '{}' }).then(function (r) { return r.json(); }).catch(function () { return null; });
    var lg = (location.pathname.match(/^\/(fr|it|en|es|ar)\//) || [0, 'fr'])[1], T = { fr: ['Activer Face ID pour', 'La prochaine fois, Face ID suffira pour entrer.', 'Activer', 'Plus tard', '✅ Face ID activé pour ce compte', 'Activation annulée'], it: ['Attivare Face ID per', 'La prossima volta basterà Face ID.', 'Attiva', 'Più tardi', '✅ Face ID attivato per questo account', 'Attivazione annullata'], en: ['Turn on Face ID for', 'Next time, Face ID is all you need.', 'Turn on', 'Later', '✅ Face ID turned on for this account', 'Cancelled'], es: ['Activar Face ID para', 'La próxima vez bastará con Face ID.', 'Activar', 'Más tarde', '✅ Face ID activado para esta cuenta', 'Cancelado'], ar: ['تفعيل Face ID لـ', 'في المرة القادمة يكفي Face ID للدخول.', 'تفعيل', 'لاحقاً', '✅ تم تفعيل Face ID لهذا الحساب', 'تم الإلغاء'] }[lg] || null; if (!T) return;
    var sh = document.createElement('div'); sh.id = 'dsFidOffer';
    sh.innerHTML = '<div class="fo-t">🔐 ' + T[0] + ' <b></b> ?</div><div class="fo-s">' + T[1] + '</div><div class="fo-r"><button type="button" class="fo-y">' + T[2] + '</button><button type="button" class="fo-n">' + T[3] + '</button></div>';
    sh.querySelector('b').textContent = email;
    var st = document.getElementById('dsFidCss'); if (!st) { st = document.createElement('style'); st.id = 'dsFidCss'; st.textContent = '#dsFidOffer{position:fixed;left:50%;bottom:calc(env(safe-area-inset-bottom,0px) + 16px);transform:translateX(-50%);z-index:2147483000;width:min(92vw,420px);box-sizing:border-box;padding:14px 16px;border-radius:16px;background:#2E343B;color:#fff;border:1px solid rgba(232,137,10,.6);box-shadow:0 14px 40px rgba(0,0,0,.4);font:600 14px/1.35 system-ui,-apple-system,sans-serif}#dsFidOffer .fo-t{font-size:15px;font-weight:800;word-break:break-word}#dsFidOffer .fo-s{opacity:.8;margin:4px 0 10px;font-weight:500}#dsFidOffer .fo-r{display:grid;grid-template-columns:1fr 1fr;gap:8px}#dsFidOffer button{min-height:44px;border-radius:12px;font:800 15px system-ui,-apple-system,sans-serif;cursor:pointer}#dsFidOffer .fo-y{background:linear-gradient(180deg,#F6B04A,#D97A06);color:#1E1407;border:1px solid #B86E08;box-shadow:0 4px 0 #8A5306}#dsFidOffer .fo-n{background:linear-gradient(180deg,#5A6472,#3A424D);color:#fff;border:1px solid #2A3038;box-shadow:0 4px 0 #1E232A}html[data-theme=day] #dsFidOffer{background:#fff;color:#1E252C;border-color:#D5DAE0;box-shadow:0 14px 40px rgba(30,37,44,.18)}html[data-theme=day] #dsFidOffer .fo-n{background:linear-gradient(180deg,#fff,#E9ECEF);color:#1E252C;border-color:#C9CED6;box-shadow:0 4px 0 #AEB5BF}'; document.head.appendChild(st); }
    document.body.appendChild(sh);
    var close = function (t) { sh.remove(); if (t) { var m = document.createElement('div'); m.textContent = t; m.style.cssText = 'position:fixed;left:50%;bottom:calc(env(safe-area-inset-bottom,0px) + 20px);transform:translateX(-50%);z-index:2147483000;background:#1F9D63;color:#fff;border-radius:999px;padding:10px 18px;font:700 14px system-ui,-apple-system,sans-serif;box-shadow:0 8px 24px rgba(0,0,0,.3)'; document.body.appendChild(m); setTimeout(function () { m.remove(); }, 2600); } };
    sh.querySelector('.fo-n').onclick = function () { close(); };
    sh.querySelector('.fo-y').onclick = function () { var y = this; y.disabled = true;
      opt.then(function (o) { if (!o || !o.publicKey) throw new Error('options'); var pk = o.publicKey; pk.challenge = b2u(pk.challenge); pk.user.id = b2u(pk.user.id); pk.excludeCredentials = (pk.excludeCredentials || []).map(function (c) { return { type: c.type, id: b2u(c.id) }; }); return navigator.credentials.create({ publicKey: pk }); })
        .then(function (cred) { return fetch('/api/saas/api/auth/passkey/?a=register', { method: 'POST', credentials: 'include', headers: H, body: JSON.stringify({ id: cred.id, response: { clientDataJSON: u2b(cred.response.clientDataJSON), attestationObject: u2b(cred.response.attestationObject) } }) }).then(function (r) { if (!r.ok) throw new Error('register'); }); })
        .then(function () { done.push(email); try { localStorage.setItem('dsPkMails', JSON.stringify(done)); localStorage.setItem('dslsg_passkey', '1'); localStorage.setItem('dslsg_passkey_email', email); } catch (e) {} close(T[4]); })
        .catch(function (x) { if (x && x.name === 'InvalidStateError') { done.push(email); try { localStorage.setItem('dsPkMails', JSON.stringify(done)); localStorage.setItem('dslsg_passkey_email', email); } catch (e) {} close(T[4]); return; } y.disabled = false; close(T[5]); }); };
  }
  function ok(u) { try { localStorage.removeItem('dslsg_logged_out'); localStorage.setItem('dslsg_cloud_seen', '1'); localStorage.setItem('dslsg_server_url', '/api/saas'); localStorage.setItem('dslsg_storage_mode', 'cloud');
      if (u.email) { localStorage.setItem('dslsg_passkey_email', u.email); }
      sessionStorage.setItem('dsPlatOk', '1'); sessionStorage.removeItem('dsAskLogin'); sessionStorage.removeItem('dsDemo'); } catch (e) {}
    signedIn = true; lc.hidden = true; try { if (window.__dsAcctSrv) setTimeout(window.__dsAcctSrv, 200); } catch (e) {}
    /* Gestion déjà chargée en arrière-plan : on y ouvre la session directement, sans la recharger (plus rapide) */
    window.__dsOkAt = Date.now();
    var g = window.__dsPlatFrame && window.__dsPlatFrame('ges'); if (g) { var gw = null; try { gw = g.contentWindow; } catch (e) {}
      var inl = false; try { inl = gw && gw.document.readyState === 'complete' && gw.CloudAuth && typeof gw._cloudEnter === 'function' && gw.document.getElementById('login-screen') && !gw.__demo; } catch (e) {}
      if (inl) { try { gw.API_BASE = gw.SAAS_BASE; if (gw._saasOn) gw._saasOn(); gw.CloudAuth.bootstrap().then(function (u2) { if (u2) gw._cloudEnter(u2); else g.src = '/gestion/'; }, function () { g.src = '/gestion/'; }); } catch (e) { g.src = '/gestion/'; } }
      else g.src = '/gestion/'; }
    var tf = window.__dsPlatFrame && window.__dsPlatFrame('tg'); if (tf) tf.src = '/lidarmesh/?r=' + Date.now();
    window.__vitPass = Date.now(); if (lcNext === 'plat') window.__dsMLaunch(); else nav('/' + lgP() + '/' + ({ tg: 'plateforme-lidarmesh', ao: 'appels-offres', calc: 'etude-photometrique' }[lcNext] || 'gestion-dslsg')); }
  /* QR, inscription, mot de passe oublié, démo : écran de la Gestion */
  function toFrame(next, what) { lc.hidden = true; var f0 = window.__dsPlatFrame && window.__dsPlatFrame('ges'); /* instantané : la Gestion déjà chargée en arrière-plan affiche directement l'inscription / le QR code / le mot de passe oublié, sans être rechargée (2026-10-31) */
    if (what && what !== 'demo') { var fw = null, fd = null; try { fw = f0 && f0.contentWindow; fd = f0 && f0.contentDocument; } catch (e) {}
      var fls = fd && fd.getElementById('login-screen'), fapp = fd && fd.getElementById('app');
      if (fd && fd.readyState === 'complete' && fls && fw.saasTab && fd.getElementById('saasPanel') && !(fapp && fapp.classList.contains('active'))) {
        try { sessionStorage.setItem('dsAfterLogin', next); sessionStorage.setItem('dsAskLogin', '1'); } catch (e) {}
        try { if (fw.__dsAutoinEnd) fw.__dsAutoinEnd(); fd.documentElement.classList.remove('ds-autoin', 'ds-stab'); fls.classList.remove('hidden');
          if (what === 'reg') fw.saasTab('Reg'); else if (what === 'qr') { var q0 = fd.getElementById('lgQrBtn'); if (q0) q0.click(); } else if (what === 'lost') { var l0 = [].slice.call(fd.querySelectorAll('a,button')).find(function (x) { return /oubli/i.test(x.textContent); }); if (l0) l0.click(); } } catch (e) {}
        nav('/' + lgP() + '/gestion-dslsg'); return; } } try { if (f0 && !/[?&]login=1/.test(f0.getAttribute('src') || '')) f0.contentWindow.__dsOld = 1; } catch (e) {} inLoginFrame(next); if (!what) return;
    var t0 = Date.now(), iv = setInterval(function () { var f = window.__dsPlatFrame && window.__dsPlatFrame('ges'); var w = null; try { w = f && f.contentWindow; } catch (e) {}
      var ready = false; try { ready = w && /[?&]login=1/.test(w.location.search) && w.document.readyState === 'complete' && w.document.getElementById('saasPanel'); } catch (e) {}
      if (!ready) { if (Date.now() - t0 > 15000) clearInterval(iv); return; } clearInterval(iv);
      try { if (what === 'demo' && w.enterDemo) w.enterDemo(); else if (what === 'reg' && w.saasTab) { w.saasTab('Reg'); var touched = false; try { w.document.addEventListener('pointerdown', function () { touched = true; }, { once: true, capture: true }); } catch (e) {} [300, 800, 1500, 2500].forEach(function (ms) { setTimeout(function () { try { var r = w.document.getElementById('saasReg'); if (!touched && r && r.style.display === 'none') w.saasTab('Reg'); } catch (e) {} }, ms); }); } else if (what === 'qr') { var q = w.document.getElementById('lgQrBtn'); if (q) q.click(); } else if (what === 'lost') { var l = [].slice.call(w.document.querySelectorAll('a,button')).find(function (x) { return /oubli/i.test(x.textContent); }); if (l) l.click(); } } catch (e) {} }, 120); }
  window.__dsInLogin = function (k, what) { inLogin(k); if (what) setTimeout(function () { var b = lc && lc.querySelector('[data-a=' + what + ']'); if (b) b.click(); }, 30); };
  function inLogin(next) { lcNext = next || 'plat'; if (!lc) lcBuild(); lc.style.top = topY() + 'px'; lc.hidden = false; lc.scrollTop = 0; if (!pkPre || Date.now() - pkAt > 240000) pkPrefetch(); }
  /* bords nets : l'écran de connexion suit la barre du haut (qui se cache en défilant sur iPhone), aucune bande de la page ne reste visible au-dessus (2026-11-01) */
  function lcTop() { if (lc && !lc.hidden) { var y = topY() + 'px'; if (lc.style.top !== y) lc.style.top = y; } }
  window.addEventListener('resize', lcTop); window.addEventListener('scroll', lcTop, { passive: true }); setInterval(lcTop, 300);
  /* fermer l'écran de connexion quand on navigue ailleurs dans le site */
  document.addEventListener('click', function (e) { if (!lc || lc.hidden) return; if (e.target.closest && (e.target.closest('#dsLogin') || e.target.closest('.utilbar a.ub-photo-m.ub-plat'))) return; if (e.target.closest && e.target.closest('.utilbar, .topbar')) lc.hidden = true; }, true);
  /* défi Face ID demandé à l'avance dès l'arrivée sur le site (s'il faudra se connecter) */
  setTimeout(function () { var ok2 = false; try { ok2 = sessionStorage.getItem('dsPlatOk') === '1'; } catch (e) {} if (!ok2) pkPrefetch(); }, 1200);
  window.addEventListener('message', function (e) { if (e.origin !== location.origin || !e.data || !e.data.dsLoggedIn) return; if (e.data.demo) { var dd = false; try { dd = sessionStorage.getItem('dsDemo') === '1'; } catch (x) {} if (dd) return; } signedIn = true;
    /* démo : la CMS TALQ s'ouvre aussi en démonstration */
    if (!e.data.demo) { try { sessionStorage.removeItem('dsDemo'); } catch (x) {} }
    if (e.data.demo) { try { sessionStorage.setItem('dsDemo', '1'); } catch (x) {}
      fetch('/api/lm-gate.php?a=csrf', { credentials: 'include', cache: 'no-store' }).then(function (r) { return r.json(); }).then(function (j) { var b = new URLSearchParams(); b.set('act', 'demo'); b.set('csrf', (j && j.csrf) || ''); return fetch('/api/lm-gate.php', { method: 'POST', credentials: 'include', body: b, redirect: 'manual' }); })
        .then(function () { var tf = window.__dsPlatFrame && window.__dsPlatFrame('tg'); if (tf) tf.src = '/lidarmesh/?r=' + Date.now(); }).catch(function () {}); } var f = ''; try { f = sessionStorage.getItem('dsAfterLogin') || ''; sessionStorage.removeItem('dsAfterLogin'); if (sessionStorage.getItem('dsAskLogin') === '1') { sessionStorage.removeItem('dsAskLogin'); sessionStorage.setItem('dsPlatOk', '1'); } } catch (x) {}
    /* CMS TALQ déjà chargée en arrière-plan avant la connexion (écran « Connexion ») : rechargée avec le compte */
    var tf = window.__dsPlatFrame && window.__dsPlatFrame('tg'); if (tf && !(window.__dsOkAt && Date.now() - window.__dsOkAt < 4000)) tf.src = '/lidarmesh/?r=' + Date.now();
    if (lc && !lc.hidden) { lc.hidden = true; var db = lc.querySelector('.lc-demo'); if (db) { db.style.opacity = ''; db.querySelector('span').textContent = '\ud83c\udfac ' + (LT[lgP()] || LT.fr)[8]; } }
    if (f === 'plat') window.__dsMLaunch(); else if (f === 'tg') nav('/' + lgP() + '/plateforme-lidarmesh'); });
  /* « Plateformes » : 1) bouton → 2) connexion (Face ID, mot de passe, inscription, démo) dans le site → 3) Nos plateformes ; déjà connecté → 3) directement */
  /* « Plateformes » : 1) bouton → 2) Face ID / mot de passe / inscription dans le site → 3) Nos plateformes.
     Face ID est demandé une fois par visite du site ; ensuite « Plateformes » ouvre directement l'écran 3 (2026-10-31) */
  window.__dsPlatBtn = function () { var ok = false; try { ok = sessionStorage.getItem('dsPlatOk') === '1'; } catch (e) {} if (ok) { window.__dsMLaunch(); return; } inLogin('plat'); };
  /* « Quitter » = se déconnecter : compte D-SLS (Gestion), CMS TALQ, et Face ID redemandé à la prochaine entrée (2026-10-31) */
  window.__dsLogout = function () {
    try { sessionStorage.removeItem('dsPlatOk'); sessionStorage.removeItem('dsAskLogin'); sessionStorage.removeItem('dsAfterLogin'); sessionStorage.removeItem('dsDemo'); localStorage.setItem('dslsg_logged_out', '1'); localStorage.removeItem('dslsg_cloud_seen'); } catch (e) {}
    /* instantané : on revient tout de suite au site ; la fermeture des sessions se fait en arrière-plan, puis les plateformes sont remises à zéro */
    signedIn = false; try { if (window.__dsPlatHide) window.__dsPlatHide(); } catch (e) {}
    var reset = function () { ['ges', 'tg'].forEach(function (k) { var f = window.__dsPlatFrame && window.__dsPlatFrame(k); if (f) f.src = (k === 'ges' ? '/gestion/' : '/lidarmesh/') + '?r=' + Date.now(); }); };
    Promise.all([
      fetch('/api/lm-gate.php?a=csrf', { credentials: 'include', cache: 'no-store' }).then(function (r) { return r.json(); }).then(function (j) { var b = new URLSearchParams(); b.set('act', 'logout'); b.set('csrf', (j && j.csrf) || ''); return fetch('/api/lm-gate.php', { method: 'POST', credentials: 'include', body: b, redirect: 'manual', keepalive: true }); }).catch(function () {}),
      fetch('/api/saas/api/auth/logout/', { method: 'POST', credentials: 'include', keepalive: true }).catch(function () {})
    ]).then(reset, reset);
  };

  window.__dsMLaunch = function () { if (!ov) build(); var b = ov.querySelector('.dl-in'); if (b && signedIn) b.style.display = 'none'; ov.hidden = false; state(); };
  /* 2026-11-01 : une seule connexion — en ouvrant directement la page Gestion / CMS TALQ sans être connecté, c'est l'écran de connexion du site qui s'affiche (pas celui, interne, de la Gestion) */
  (function () { var m = /^\/(fr|it|en|es|ar)\/(gestion-dslsg|plateforme-lidarmesh)(\.html)?\/?$/.exec(location.pathname); if (!m) return; var dm = false; try { dm = sessionStorage.getItem('dsDemo') === '1'; } catch (x) {} if (dm) return;
    fetch('/api/sso-state.php', { credentials: 'include', cache: 'no-store' }).then(function (r) { return r.json(); }).then(function (j) { if (j && j.in) { signedIn = true; return; } signedIn = false; var kk = m[2] === 'gestion-dslsg' ? 'ges' : 'tg'; if (window.__dsVit) window.__dsVit(kk, null, true); else inLogin(kk); }).catch(function () {}); })();
  if (location.hash === '#plateformes') { try { history.replaceState(history.state, '', location.pathname + location.search); } catch (e) {} var go1 = function () { if (innerWidth <= 900) window.__dsMLaunch(); }; if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', go1); else go1(); }
  document.addEventListener('click', function (e) { if (innerWidth > 900) return; var b = e.target.closest && e.target.closest('.utilbar a.ub-photo-m.ub-plat'); if (!b) return; e.preventDefault(); e.stopImmediatePropagation(); window.__dsPlatBtn(); }, true);
})();

/* « Menu » du site : seulement les pages du site (Découvrir) — les plateformes, le compte et les contacts sont dans « Plateformes » (2026-10-30) */
(function () { var st = document.createElement('style');
  st.textContent = 'html body .dsm .dsm-bd>:nth-child(1),html body .dsm .dsm-bd>:nth-child(2),html body .dsm .dsm-band,html body .dsm .dsm-cta{display:none!important}html body .dsm .dsm-bd{flex:0 0 auto!important;height:auto!important}html body .dsm .dsm-g{grid-auto-rows:auto!important;align-content:start!important;height:auto!important;flex:0 0 auto!important}html body .dsm .dsm-g>.dsm-t{min-height:84px!important;height:auto!important}html body .dsm{height:auto!important;min-height:0!important;max-height:92vh!important;top:auto!important}';
  (document.head || document.documentElement).appendChild(st); })();

/* téléphone : nouveau « Menu » du site — plein écran, même style que l'écran Plateformes (2026-10-30) */
(function () { if (window.__mSiteMenu) return; window.__mSiteMenu = 1; var inF = false, inApp = false; try { inF = window.top !== window; inApp = inF && /^\/gestion\//.test(window.top.location.pathname); } catch (e) { inF = true; } if (inF && !inApp) return;
  /* site ouvert dans l'application : le bouton « Plateformes » est déjà dans la barre de l'application, on retire celui du site */
  if (inApp) { var hs = document.createElement('style'); hs.textContent = 'html body .utilbar a.ub-photo-m{display:none!important}'; (document.head || document.documentElement).appendChild(hs); }
  var T = { fr: ['Menu du site', 'Rechercher un produit, une page…', [['Produits', 'Catalogue 2026'], ['Projets', 'Réalisations · carte'], ['Solutions', 'Communes · solaire'], ['Télécharger', 'Catalogues · IES · LDT'], ['Agence', 'Milan · Italie'], ['Communication', 'Actualités']], 'Fermer'],
    it: ['Menu del sito', 'Cerca un prodotto, una pagina…', [['Prodotti', 'Catalogo 2026'], ['Progetti', 'Realizzazioni · mappa'], ['Soluzioni', 'Comuni · solare'], ['Download', 'Cataloghi · IES · LDT'], ['Agenzia', 'Milano · Italia'], ['Comunicazione', 'Notizie']], 'Chiudi'],
    en: ['Site menu', 'Search a product, a page…', [['Products', 'Catalogue 2026'], ['Projects', 'References · map'], ['Solutions', 'Cities · solar'], ['Downloads', 'Catalogues · IES · LDT'], ['Agency', 'Milan · Italy'], ['News', 'Updates']], 'Close'],
    es: ['Menú del sitio', 'Buscar un producto, una página…', [['Productos', 'Catálogo 2026'], ['Proyectos', 'Referencias · mapa'], ['Soluciones', 'Municipios · solar'], ['Descargas', 'Catálogos · IES · LDT'], ['Agencia', 'Milán · Italia'], ['Comunicación', 'Noticias']], 'Cerrar'],
    ar: ['قائمة الموقع', 'ابحث عن منتج أو صفحة…', [['المنتجات', 'كتالوج 2026'], ['المشاريع', 'الإنجازات · الخريطة'], ['الحلول', 'الجماعات · الطاقة الشمسية'], ['التحميل', 'الكتالوجات · IES · LDT'], ['الوكالة', 'ميلانو · إيطاليا'], ['التواصل', 'الأخبار']], 'إغلاق'] };
  var HREF = ['produits', 'realisations', 'solutions', 'catalogues', 'entreprise', 'realisations'];
  var C = [['#FFC066', '#E8890A', '#9A5206'], ['#8FD3A6', '#2F9A5E', '#1A5E38'], ['#FFD86B', '#D9A400', '#8A6A00'], ['#8EC5FF', '#2F7FD9', '#1B4F8C'], ['#C9C1B3', '#8D8476', '#55504A'], ['#7CC6CF', '#2E8C99', '#185A63']];
  var IC = ['<path d="M6 21V8a3 3 0 0 1 3-3h8"/><path d="M14 5h5v3"/>', '<path d="M12 21s-6-5.5-6-11a6 6 0 0 1 12 0c0 5.5-6 11-6 11z"/><circle cx="12" cy="10" r="2.2"/>', '<circle cx="12" cy="12" r="4"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M5 19l2-2M17 7l2-2"/>', '<path d="M12 4v11"/><path d="M7 10l5 5 5-5"/><path d="M5 20h14"/>', '<path d="M4 21V9l8-5 8 5v12"/><path d="M9 21v-6h6v6"/>', '<path d="M4 5h16v11H8l-4 4z"/>'];
  var ov = null;
  function build() {
    var lg = (document.documentElement.lang || 'fr').slice(0, 2); var L = T[lg] || T.fr; var base = '/' + (T[lg] ? lg : 'fr') + '/';
    var st = document.createElement('style');
    st.textContent = '#dsSiteM{position:fixed;inset:0;z-index:2147483000;background:#2E343B;color:#fff;overflow-y:auto;-webkit-overflow-scrolling:touch;font-family:system-ui,-apple-system,sans-serif}#dsSiteM[hidden]{display:none!important}'
      + '#dsSiteM .sm-in{max-width:520px;margin:0 auto;padding:max(16px,env(safe-area-inset-top)) max(16px,env(safe-area-inset-right)) max(20px,env(safe-area-inset-bottom)) max(16px,env(safe-area-inset-left));display:flex;flex-direction:column;gap:12px}'
      + '#dsSiteM .sm-hd{display:flex;align-items:center;justify-content:space-between;gap:12px}#dsSiteM .sm-hd img{height:38px;width:auto}'
      + '#dsSiteM .sm-x{width:44px;height:44px;border-radius:13px;border:1px solid #262B31;background:linear-gradient(180deg,#4A525C,#353B43);box-shadow:0 4px 0 #1B1F24;color:#fff;font:700 20px/1 system-ui;cursor:pointer}#dsSiteM .sm-x:active{transform:translateY(3px);box-shadow:0 1px 0 #1B1F24}'
      + '#dsSiteM .sm-lbl{font:700 12px/1 ui-monospace,monospace;letter-spacing:.22em;text-transform:uppercase;color:#C9CED6;margin-top:6px}'
      + '#dsSiteM .sm-q{display:flex;align-items:center;gap:10px;padding:13px 14px;border-radius:14px;border:1px solid #262B31;background:linear-gradient(180deg,#3A4149,#30363D);box-shadow:inset 0 2px 4px rgba(0,0,0,.25);color:#C9CED6;font:500 15px/1.2 system-ui;cursor:pointer;text-align:left}#dsSiteM .sm-q svg{width:20px;height:20px;flex:0 0 20px;fill:none;stroke:#F6B04A;stroke-width:2.2;stroke-linecap:round}'
      + '#dsSiteM .sm-g{display:flex;flex-direction:column;gap:10px}'
      + '#dsSiteM .sm-t{display:flex;align-items:center;gap:14px;padding:11px 14px 11px 11px;border-radius:16px;text-decoration:none;color:#fff;border:1px solid #262B31;border-left:4px solid var(--pc);background:linear-gradient(180deg,#4A525C,#353B43);box-shadow:0 5px 0 #1B1F24;-webkit-tap-highlight-color:transparent}'
      + '#dsSiteM .sm-t:active{transform:translateY(3px);box-shadow:0 2px 0 #1B1F24}'
      + '#dsSiteM .sm-t i{flex:0 0 46px;width:46px;height:46px;border-radius:13px;display:grid;place-items:center}#dsSiteM .sm-t i svg{width:24px;height:24px;fill:none;stroke:#fff;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}'
      + '#dsSiteM .sm-t span{flex:1;min-width:0;display:flex;flex-direction:column;gap:3px}#dsSiteM .sm-t b{font:800 16.5px/1.15 system-ui}#dsSiteM .sm-t small{font:500 13px/1.2 system-ui;color:#C9CED6;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}'
      + '#dsSiteM .sm-t em{font-style:normal;color:#F6B04A;font:800 22px/1 system-ui}';
    document.head.appendChild(st);
    ov = document.createElement('div'); ov.id = 'dsSiteM'; ov.hidden = true; ov.setAttribute('role', 'dialog'); ov.setAttribute('aria-modal', 'true');
    ov.innerHTML = '<div class="sm-in"><div class="sm-hd"><img src="/assets/logo/dsls-logo-2026-sombre.png" alt="D-SLS"><button type="button" class="sm-x" aria-label="' + L[3] + '">✕</button></div>'
      + '<button type="button" class="sm-q"><svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="6.5"/><path d="M20 20l-4.2-4.2"/></svg>' + L[1] + '</button>'
      + '<div class="sm-lbl">' + L[0] + '</div><div class="sm-g">'
      + L[2].map(function (t, i) { var c = C[i]; return '<a class="sm-t" href="' + base + HREF[i] + '" style="--pc:' + c[1] + '"><i style="background:linear-gradient(180deg,' + c[0] + ',' + c[1] + ');box-shadow:0 4px 0 ' + c[2] + '"><svg viewBox="0 0 24 24">' + IC[i] + '</svg></i><span><b>' + t[0] + '</b><small>' + t[1] + '</small></span><em>›</em></a>'; }).join('')
      + '</div></div>';
    document.body.appendChild(ov);
    /* « Outils » (configurateur, simulateur, comparateur…) : déplacés dans le Menu du site, comme la barre du PC (2026-10-31) */
    var OT = { fr: 'Outils', it: 'Strumenti', en: 'Tools', es: 'Herramientas', ar: '\u0627\u0644\u0623\u062f\u0648\u0627\u062a' };
    var ri = [].slice.call(document.querySelectorAll('aside.rail .rail-item'));
    if (ri.length) { var g2 = document.createElement('div'); g2.className = 'sm-g sm-tools';
      g2.innerHTML = ri.map(function (r) { var sv = r.querySelector('svg'); var t = r.getAttribute('aria-label') || r.getAttribute('title') || r.textContent.trim(); var d = r.querySelector('.rail-ds'); return '<a class="sm-t" href="' + r.href + '" style="--pc:#F6B04A"><i style="background:linear-gradient(180deg,#5D6670,#434A53);box-shadow:0 4px 0 #262B31">' + (sv ? sv.outerHTML : '') + '</i><span><b>' + t + '</b>' + (d ? '<small>' + d.textContent + '</small>' : '') + '</span><em>\u203a</em></a>'; }).join('');
      var lb = document.createElement('div'); lb.className = 'sm-lbl'; lb.textContent = OT[lg] || OT.fr; var inn = ov.querySelector('.sm-in'); inn.appendChild(lb); inn.appendChild(g2); }
    ov.addEventListener('click', function (e) {
      if (e.target.closest('.sm-x')) { ov.hidden = true; return; }
      if (e.target.closest('.sm-q')) { ov.hidden = true; var s = document.querySelector('.topbar .search-btn, .topbar .search-box, .search-btn'); if (s) s.click(); return; }
      if (e.target.closest('.sm-t')) ov.hidden = true; });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && ov && !ov.hidden) ov.hidden = true; });
  }
  window.addEventListener('click', function (e) { if (innerWidth > 900) return; var b = e.target.closest && e.target.closest('.topbar .burger'); if (!b) return; e.preventDefault(); e.stopImmediatePropagation(); if (!ov) build(); ov.hidden = false; ov.scrollTop = 0; }, true);
})();

/* téléphone : « Compte » et « Quitter / Entrer » retirés de la barre du site — connexion et inscription par Plateformes (2026-10-30) */
(function () { var st = document.createElement('style'); st.textContent = '@media(max-width:900px){html body .utilbar .ub-me,html body .utilbar .ub-acct{display:none!important}}'; (document.head || document.documentElement).appendChild(st); })();

/* nettoyage : anciennes copies gardées par le téléphone supprimées (une seule fois par version) */
(function () { var V = '20261031v365'; try { if (localStorage.getItem('dsls_clean') === V) return; localStorage.setItem('dsls_clean', V); } catch (e) { return; }
  if (window.caches && caches.keys) caches.keys().then(function (ks) { ks.forEach(function (k) { if (k !== 'dsls-' + V && k !== 'dslsg-v15.9.118') caches.delete(k); }); }).catch(function () {});
  if (navigator.serviceWorker && navigator.serviceWorker.getRegistrations) navigator.serviceWorker.getRegistrations().then(function (rs) { rs.forEach(function (r) { try { r.update(); } catch (e) {} }); }).catch(function () {});
})();

/* écran Plateformes = page d'accueil : pas de bouton Exit (2026-10-31) */
/* écran Nos plateformes du site : bouton « Quitter » en haut à droite → retour au site (2026-10-31) */
(function () { var st = document.createElement('style');
  st.textContent = 'html body #dsLaunch .dl-x2{display:flex!important;align-items:center;gap:6px;width:auto!important;height:42px!important;padding:0 14px!important;top:max(22px,env(safe-area-inset-top))!important;border-radius:13px!important;border:1px solid #262B31!important;background:linear-gradient(180deg,#4A525C,#353B43)!important;box-shadow:0 4px 0 #1B1F24!important;color:#fff!important;font:800 15px/1 system-ui,-apple-system,sans-serif!important;z-index:2}html body #dsLaunch .dl-x2:active{transform:translateY(3px);box-shadow:0 1px 0 #1B1F24!important}html body #dsLaunch .dl-x2 svg{width:18px;height:18px;fill:none;stroke:#F6B04A;stroke-width:2.4;stroke-linecap:round;stroke-linejoin:round}';
  (document.head || document.documentElement).appendChild(st);
  var Q = { fr: 'Quitter', it: 'Esci', en: 'Exit', es: 'Salir', ar: '\u062e\u0631\u0648\u062c' };
  var iv = setInterval(function () { var x = document.querySelector('#dsLaunch .dl-x2'); if (!x || x.__q) return; x.__q = 1; var lg = (document.documentElement.lang || 'fr').slice(0, 2);
    x.innerHTML = '<svg viewBox="0 0 24 24"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><path d="M16 17l5-5-5-5"/><path d="M21 12H9"/></svg>' + (Q[lg] || Q.fr); x.setAttribute('aria-label', Q[lg] || Q.fr); }, 300); })();

/* téléphone : dans une plateforme (Gestion, CMS TALQ, Marchés publics, Calcul), pas de « Menu » du site (produits) — on revient au site par « Plateformes » (2026-10-31) */
(function () { var st = document.createElement('style'); st.textContent = '@media(max-width:900px){html.ds-plat .topbar .burger{display:none!important}}'; (document.head || document.documentElement).appendChild(st); })();

/* téléphone : plus de bouton rond « Outils » flottant (les outils sont dans « Menu ») (2026-10-31) */
(function () { var st = document.createElement('style'); st.textContent = '@media(max-width:900px){html body aside.rail{display:none!important}}'; (document.head || document.documentElement).appendChild(st); })();

/* CMS TALQ ouverte : elle a son propre « Assistant IA » — celui du site est caché (pas de doublon) (2026-10-31) */
(function () { var st = document.createElement('style'); st.textContent = 'html.ds-plat:has(#dsPlat iframe[title="tg"].on) #dai-fab,html.ds-plat:has(#dsPlat iframe[title="tg"].on) #aiCopilotBtn{display:none!important}'; (document.head || document.documentElement).appendChild(st); })();

/* PC : les menus Produits / Projets / Solutions / Télécharger s'ouvrent seulement si la souris s'arrête dessus (0,45 s), pas en passant ; un clic ouvre tout de suite (2026-10-31) */
(function () { if (window.__dsHovDelay) return; window.__dsHovDelay = 1; var D = 450;
  var st = document.createElement('style'); var R = 'html:root:root:not(#z1):not(#z2) body ';
  st.textContent = '@media(min-width:901px) and (hover:hover){' + R + '.topbar .menu>li:not(.ds-hov)>.drop,' + R + '.topbar .menu>li:not(.ds-hov)>.megamenu,' + R + '.topbar .menu>li:not(.ds-hov) .know-drop{visibility:hidden!important;opacity:0!important;pointer-events:none!important;transition:none!important}}';
  (document.head || document.documentElement).appendChild(st);
  function li(e) { var t = e.target; return t && t.closest ? t.closest('.topbar .menu>li') : null; }
  document.addEventListener('mouseover', function (e) { var l = li(e); if (!l || l.__dsT || l.classList.contains('ds-hov')) return; l.__dsT = setTimeout(function () { l.__dsT = 0; l.classList.add('ds-hov'); }, D); }, true);
  document.addEventListener('mouseout', function (e) { var l = li(e); if (!l) return; if (e.relatedTarget && l.contains(e.relatedTarget)) return; clearTimeout(l.__dsT); l.__dsT = 0; setTimeout(function () { if (!l.matches(':hover')) l.classList.remove('ds-hov'); }, 200); }, true);
  document.addEventListener('click', function (e) { var l = li(e); if (l) { clearTimeout(l.__dsT); l.__dsT = 0; l.classList.add('ds-hov'); } }, true);
  document.addEventListener('focusin', function (e) { var l = li(e); if (l) l.classList.add('ds-hov'); }, true);
})();

/* écran de connexion du site : compact, tout visible sur l'écran du téléphone sans glisser (2026-10-31) */
(function () { var st = document.createElement('style');
  st.textContent = '#dsLogin .lc-in{padding-top:10px!important;padding-bottom:10px!important}#dsLogin .lc-card{border-radius:24px!important;padding:8px 12px 12px!important;gap:9px!important}#dsLogin .lc-line{margin-top:2px!important}'
    + '#dsLogin .lc-panel{padding:9px 9px!important;gap:7px!important}#dsLogin .lc-t{font-size:13px!important;margin:2px 0 1px!important}'
    + '#dsLogin .lc-b{min-height:42px!important;font-size:14.5px!important;border-radius:12px!important}#dsLogin .lc-row{gap:8px!important}#dsLogin .lc-f{gap:7px!important}'
    + '#dsLogin input.lc-i{min-height:42px!important;font-size:16px!important}#dsLogin .lc-eye{font-size:20px!important}'
    + '#dsLogin .lc-sw{font-size:14px!important}#dsLogin .lc-sw i{width:38px!important;height:22px!important}#dsLogin .lc-sw i::after{width:16px!important;height:16px!important}#dsLogin .lc-sw.on i::after{left:19px!important}#dsLogin .lc-a{font-size:13.5px!important}'
    + '#dsLogin .lc-imp{padding:7px 10px!important;font-size:11.5px!important;line-height:1.35!important}'
    + '#dsLogin .lc-demo{min-height:50px!important;gap:3px!important}#dsLogin .lc-demo span{font-size:15.5px!important}#dsLogin .lc-demo small{font-size:12.5px!important}';
  (document.head || document.documentElement).appendChild(st);
  /* petit écran : le tout est réduit pour tenir en entier */
  function fit() { var l = document.getElementById('dsLogin'); if (!l || l.hidden) return; var i = l.querySelector('.lc-in'); if (!i) return; if (i.__fitting) return; i.__fitting = 1; i.style.transform = ''; i.style.marginBottom = ''; var h = i.offsetHeight, a = l.clientHeight; if (h > a && a > 200) { var r = Math.max(0.72, (a - 2) / h); i.style.transformOrigin = '50% 0'; i.style.transform = 'scale(' + r.toFixed(3) + ')'; i.style.marginBottom = (-(h * (1 - r))).toFixed(0) + 'px'; } setTimeout(function () { i.__fitting = 0; }, 0); }
  window.addEventListener('resize', function () { setTimeout(fit, 50); });
  new MutationObserver(function () { setTimeout(fit, 0); }).observe(document.documentElement, { subtree: true, attributes: true, attributeFilter: ['hidden', 'style'] , childList: false });
})();
(function () { try { var im = new Image(); im.src = '/assets/logo/dsls-d-badge-sombre.webp?v=1'; } catch (e) {} })();

/* toucher plus réactif sur téléphone (pas d'attente de double-tap) */
(function () { var st = document.createElement('style'); st.textContent = '#dsLaunch .dl-t,#dsLaunch button,#dsLogin button,#dsSiteM a,#dsSiteM button,.utilbar a,.topbar .burger{touch-action:manipulation}'; (document.head || document.documentElement).appendChild(st); })();

/* plateformes dans le site : pas de deuxième bouton « plein écran » (celui du site, « Écran », suffit) (2026-10-31) */
(function () { var inF = false; try { inF = window.top !== window; } catch (e) { inF = true; } if (inF) return;
  /* CMS TALQ : la page reste calée sur les bords de l'écran, jamais de défilement de côté (iPhone, 2026-11-05) */
  (function () { var MOB = '@media (max-width:1023px){html:not(#z1):not(#z2):not(#z3):not(#z4) button.fixed.top-3.left-3.rounded-full{background:linear-gradient(180deg,#4A525C,#353B43)!important;border:1px solid #262B31!important;box-shadow:0 3px 0 #1B1F24!important;color:#fff!important;border-radius:12px!important;width:44px!important;height:44px!important;top:10px!important;left:12px!important;-webkit-backdrop-filter:none!important;backdrop-filter:none!important}html:not(#z1):not(#z2):not(#z3):not(#z4) button.fixed.top-3.left-3.rounded-full svg{color:#fff!important;stroke:#fff!important;width:22px!important;height:22px!important}html:not(#z1):not(#z2):not(#z3):not(#z4) button.fixed.top-3.left-3.rounded-full:active{transform:translateY(2px);box-shadow:0 1px 0 #1B1F24!important}html.ds-day:not(#z1):not(#z2):not(#z3):not(#z4) button.fixed.top-3.left-3.rounded-full{background:linear-gradient(180deg,#fff,#E9ECEF)!important;border:1px solid #C9CED6!important;box-shadow:0 3px 0 #AEB5BF!important}html.ds-day:not(#z1):not(#z2):not(#z3):not(#z4) button.fixed.top-3.left-3.rounded-full svg{color:#1E252C!important;stroke:#1E252C!important}html.ds-nohdr:not(#z1):not(#z2):not(#z3):not(#z4) main.pt-16{padding-top:10px!important}html.ds-nohdr:not(#z1):not(#z2):not(#z3):not(#z4) main :has(> h1.text-3xl){padding-left:58px!important;min-height:44px}html.ds-nohdr:not(#z1):not(#z2):not(#z3):not(#z4) main div:has(> div > h1.text-3xl){flex-wrap:nowrap!important;align-items:flex-start!important;gap:8px!important}html.ds-nohdr:not(#z1):not(#z2):not(#z3):not(#z4) main div:has(> div > h1.text-3xl) > div:has(> h1.text-3xl){flex:1 1 auto!important;min-width:0!important}html.ds-nohdr:not(#z1):not(#z2):not(#z3):not(#z4) main div:has(> div > h1.text-3xl) h1.text-3xl{font-size:24px!important;line-height:1.25!important;white-space:nowrap}html.ds-nohdr:not(#z1):not(#z2):not(#z3):not(#z4) main div:has(> div > h1.text-3xl) > a[href*="installations"]{flex:0 0 auto!important;max-width:118px!important;padding:7px 10px!important;font-size:12.5px!important;line-height:1.2!important;white-space:normal!important;text-align:center!important;border-radius:12px!important;box-shadow:0 3px 0 #C46A00!important;background:#F68A00!important;margin-top:2px}html.ds-nohdr:not(#z1):not(#z2):not(#z3):not(#z4) main div:has(> div > h1.text-3xl) > a[href*="installations"]:active{transform:translateY(2px);box-shadow:0 1px 0 #C46A00!important}}';
    var CSSX = 'html,body{max-width:100%!important;overflow-x:hidden!important}@media (pointer:coarse){input,select,textarea{font-size:16px!important}}';
    /* iPhone : pas de zoom automatique quand on touche un champ (la page « balançait » de côté) ; le pincement reste possible */
    try { var vp = document.querySelector('meta[name=viewport]'); if (vp && !/maximum-scale/.test(vp.content)) vp.content = vp.content + ', maximum-scale=1'; } catch (e) {}
    function fix(d) { if (!d || !d.head) return; if (!d.getElementById('dsNoX')) { var s = d.createElement('style'); s.id = 'dsNoX'; s.textContent = CSSX + MOB; d.head.appendChild(s); }
      /* téléphone : l'en-tête de la CMS TALQ est masqué → le titre remonte à côté du bouton menu, sans bande vide (2026-11-05) */
      try { var w = d.defaultView, h = d.querySelector('header.fixed.top-0'); d.documentElement.classList.toggle('ds-nohdr', !!(h && w.innerWidth < 1024 && w.getComputedStyle(h).display === 'none')); } catch (e) {} }
    setInterval(function () { [].forEach.call(document.querySelectorAll('#dsPlat iframe'), function (f) { try { var d = f.contentDocument; if (!d || !/^\/lidarmesh\//.test(f.contentWindow.location.pathname)) return; fix(d); var n = d.getElementById('dsTgIn'); if (n && n.contentDocument && /^\/lidarmesh\//.test(n.contentWindow.location.pathname)) fix(n.contentDocument); } catch (e) {} }); }, 500); })();
  setInterval(function () { [].forEach.call(document.querySelectorAll('#dsPlat iframe'), function (f) { try { var d = f.contentDocument; if (!d || !d.head || d.getElementById('dsNoFs')) return; var s = d.createElement('style'); s.id = 'dsNoFs'; s.textContent = '#dslsFsBtn{display:none!important}'; d.head.appendChild(s); } catch (e) {} }); }, 500);
})();

/* icône de l'écran d'accueil (iPhone « Sur l'écran d'accueil ») : logo D (2026-10-31) */
(function () { try { var h = document.head; if (!h) return; var ls = h.querySelectorAll('link[rel="apple-touch-icon"],link[rel="apple-touch-icon-precomposed"]');
  if (!ls.length) { var l = document.createElement('link'); l.rel = 'apple-touch-icon'; h.appendChild(l); ls = [l]; }
  [].forEach.call(ls, function (l) { l.href = '/apple-touch-icon.png?v=d1'; l.setAttribute('sizes', '180x180'); }); } catch (e) {} })();

/* écran de connexion du site : mode Jour (fond clair, boutons blancs en relief) + texte « Afficher » toujours lisible (2026-10-31) */
(function () { var D = 'html[data-theme=day] #dsLogin', st = document.createElement('style');
  st.textContent = '#dsLogin .lc-sw{color:#fff!important}'
    + D + '{background:#EEF1F4!important;color:#1E252C!important}'
    + D + ' .lc-card{background:#fff!important;background-image:none!important;border-color:#D5DAE0!important;box-shadow:0 14px 40px rgba(30,37,44,.18)!important}'
    + D + ' .lc-panel{background:#F5F7F9!important;border-color:#D5DAE0!important}'
    + D + ' .lc-b:not(.lc-go):not(.lc-demo):not(.lc-ready){background:linear-gradient(180deg,#fff,#E9ECEF)!important;color:#1E252C!important;border-color:#C9CED6!important;box-shadow:0 4px 0 #AEB5BF,inset 0 1px 0 #fff!important}'
    + D + ' input.lc-i{background:#fff!important;color:#1E252C!important;box-shadow:inset 0 2px 5px rgba(0,0,0,.12)!important;border:1px solid #C9CED6!important}' + D + ' input.lc-i::placeholder{color:#7A838E!important}'
    + D + ' .lc-sw{color:#1E252C!important}' + D + ' .lc-sw i{background:#D5DAE0!important}' + D + ' .lc-sw.on i{background:#2FA45C!important}' + D + ' .lc-seg{background:#D5DAE0!important;box-shadow:inset 0 2px 4px rgba(0,0,0,.15)!important}' + D + ' .lc-eq,' + D + ' .lc-seg button:not(.a){color:#1E252C!important}' + D + ' .lc-a{color:#1E252C!important}'
    + D + ' .lc-imp{color:#2A323B!important;border-color:#D5DAE0!important;background:#fff!important}' + D + ' .lc-t{color:#C26A00!important}';
  (document.head || document.documentElement).appendChild(st); })();

/* iPhone : choix de la langue au premier toucher (sans quoi le premier toucher ne fait que surligner la ligne) (2026-10-31) */
(function () { var sx = 0, sy = 0, el = null;
  document.addEventListener('touchstart', function (e) { var a = e.target.closest && e.target.closest('.lgh-panel a[data-lg], .ub-langs a[data-lg], .lgh-panel a[href]'); el = a; if (a && e.touches[0]) { sx = e.touches[0].clientX; sy = e.touches[0].clientY; } }, { capture: true, passive: true });
  document.addEventListener('touchend', function (e) { var a = el; el = null; if (!a) return; var t = e.changedTouches && e.changedTouches[0]; if (t && (Math.abs(t.clientX - sx) > 10 || Math.abs(t.clientY - sy) > 10)) return;
    e.preventDefault(); a.click(); }, { capture: true, passive: false });
})();

/* plein écran (« Écran ») : un petit bouton reste toujours visible en haut à droite pour en sortir (2026-10-31) */
(function () { var inF = false; try { inF = window.top !== window; } catch (e) { inF = true; } if (inF) return;
  var st = document.createElement('style');
  st.textContent = '#dsUnFs{display:none;position:fixed;top:max(8px,env(safe-area-inset-top));right:max(8px,env(safe-area-inset-right));z-index:2147483600;width:40px;height:40px;border-radius:12px;border:1px solid #262B31;background:linear-gradient(180deg,#4A525C,#353B43);box-shadow:0 3px 0 #1B1F24,0 6px 16px rgba(0,0,0,.35);color:#fff;place-items:center;cursor:pointer;padding:0;touch-action:manipulation;opacity:.92}'
    + '#dsUnFs svg{width:20px;height:20px;fill:none;stroke:#F6B04A;stroke-width:2.2;stroke-linecap:round;stroke-linejoin:round}html.dsls-imm #dsUnFs{display:grid}#dsUnFs:active{transform:translateY(2px);box-shadow:0 1px 0 #1B1F24}'
    + 'html[data-theme=day] #dsUnFs{background:linear-gradient(180deg,#fff,#E9ECEF);border-color:#C9CED6;box-shadow:0 3px 0 #AEB5BF,0 6px 16px rgba(0,0,0,.15)}';
  (document.head || document.documentElement).appendChild(st);
  function mk() { if (document.getElementById('dsUnFs') || !document.body) return; var b = document.createElement('button'); b.type = 'button'; b.id = 'dsUnFs'; b.setAttribute('aria-label', 'Quitter le plein écran');
    b.innerHTML = '<svg viewBox="0 0 24 24"><path d="M9 4v5H4M15 4v5h5M9 20v-5H4M15 20v-5h5"/></svg>';
    b.addEventListener('click', function (e) { e.preventDefault(); e.stopPropagation(); var f = document.querySelector('.utilbar .ub-fs'); if (f) f.click(); else document.documentElement.classList.remove('dsls-imm'); try { if (document.fullscreenElement) document.exitFullscreen(); } catch (x) {} setTimeout(function () { document.documentElement.classList.remove('dsls-imm'); }, 60); });
    document.body.appendChild(b); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mk); else mk();
})();

/* plein écran (« Écran ») : une fine barre garde « ‹ Retour » à gauche (le bouton pour sortir reste à droite) (2026-11-02) */
(function () { var inF = false; try { inF = window.top !== window; } catch (e) { inF = true; } if (inF) return;
  var st = document.createElement('style');
  st.textContent = '#dsFsBar{display:none;position:fixed;left:0;right:0;top:0;z-index:2147483500;height:calc(56px + env(safe-area-inset-top,0px));padding:env(safe-area-inset-top,0px) max(8px,env(safe-area-inset-right,0px)) 0 max(8px,env(safe-area-inset-left,0px));align-items:center;background:#EEF1F4;border-bottom:2px solid #F68A00;box-sizing:border-box}'
    + 'html.dsls-imm #dsFsBar{display:flex}html:not([data-theme=day]) #dsFsBar{background:#3A4048}'
    + '#dsFsBar .fb{display:inline-flex;align-items:center;gap:8px;height:40px;padding:0 16px 0 10px;border-radius:12px;font:700 16px \'Space Grotesk\',system-ui,sans-serif;cursor:pointer;touch-action:manipulation;background:linear-gradient(180deg,#fff,#E9ECEF);border:1px solid #C9CED6;box-shadow:0 3px 0 #AEB5BF;color:#1E252C}'
    + '#dsFsBar .fb svg{width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:2.6;stroke-linecap:round;stroke-linejoin:round}#dsFsBar .fb:active{transform:translateY(3px);box-shadow:none}'
    + 'html:not([data-theme=day]) #dsFsBar .fb{background:linear-gradient(180deg,#4A525C,#353B43);border-color:#262B31;box-shadow:0 3px 0 #1B1F24;color:#fff}'
    + 'html.dsls-imm #dsUnFs{top:calc(8px + env(safe-area-inset-top,0px))!important}'
    + 'html.dsls-imm:not(.ds-plat) body{padding-top:calc(58px + env(safe-area-inset-top,0px))!important}';
  (document.head || document.documentElement).appendChild(st);
  var TX = { fr: 'Retour', it: 'Indietro', en: 'Back', es: 'Atrás', ar: 'رجوع' };
  function back() { var k = window.__dsPlatCur && window.__dsPlatCur(), f = k && window.__dsPlatFrame && window.__dsPlatFrame(k);
    if (f) { try { var d = f.contentDocument, w = f.contentWindow;
      var c = d.querySelectorAll('.cty-ov'); if (c.length) { c[c.length - 1].dispatchEvent(new w.MouseEvent('click', { bubbles: true })); return; }
      if (d.getElementById('aoOv')) { d.dispatchEvent(new w.KeyboardEvent('keydown', { key: 'Escape', bubbles: true })); return; }
      var t = d.getElementById('dsTgIn'); if (t && !t.hidden) { w.dispatchEvent(new w.PopStateEvent('popstate')); return; } } catch (e) {} }
    var bk = document.querySelector('#dsM10 .bk'); if (bk) { bk.click(); return; }
    if (/^\/((fr|it|en|ar|es|zh)\/?(index(\.html)?)?)?$/.test(location.pathname) && !(window.__dsPlatCur && window.__dsPlatCur())) return; var ref = ''; try { ref = document.referrer ? new URL(document.referrer).origin : ''; } catch (x) {}
    if (ref === location.origin && history.length > 1) history.back(); else location.href = '/' + ((location.pathname.match(/^\/(fr|it|en|ar|es|zh)\//) || [0, 'fr'])[1]) + '/'; }
  function mk() { if (document.getElementById('dsFsBar') || !document.body) return; var lg = (document.documentElement.lang || 'fr').slice(0, 2), t = TX[lg] || TX.fr;
    var b = document.createElement('div'); b.id = 'dsFsBar'; b.innerHTML = '<button type="button" class="fb" aria-label="' + t + '"><svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></svg>' + t + '</button>';
    b.querySelector('.fb').addEventListener('click', function (e) { e.preventDefault(); e.stopPropagation(); back(); });
    document.body.appendChild(b); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mk); else mk();
})();

/* mode Jour : écran « Nos plateformes » et Menu du site en blanc, comme le reste du site (2026-10-31) */
(function () { var L = 'html[data-theme=day] #dsLaunch', M = 'html[data-theme=day] #dsSiteM', st = document.createElement('style');
  var W = 'background:linear-gradient(180deg,#fff,#E9ECEF)!important;color:#1E252C!important;box-shadow:0 5px 0 #AEB5BF!important';
  st.textContent = L + '{background:#EEF1F4!important;color:#1E252C!important}' + L + ' .dl-logo{content:url(/assets/logo/dsls-logo-2026-clair.webp)}' + L + ' .dl-lbl{color:#5A636E!important}'
    + L + ' .dl-t{' + W + '}' + L + ' .dl-t:active{box-shadow:0 2px 0 #AEB5BF!important}' + L + ' .dl-x small{color:#5A636E!important}'
    + L + ' .dl-cta a:not(.wa):not(.wc){' + W + ';border-color:#C9CED6!important}' + L + ' .dl-cta a:not(.wa):not(.wc) svg{stroke:#1E252C!important}'
    + L + ' .dl-x2{background:linear-gradient(180deg,#fff,#E9ECEF)!important;color:#1E252C!important;border-color:#C9CED6!important;box-shadow:0 4px 0 #AEB5BF!important}'
    + M + '{background:#EEF1F4!important;color:#1E252C!important}' + M + ' .sm-hd img{content:url(/assets/logo/dsls-logo-2026-clair.webp)}' + M + ' .sm-lbl{color:#5A636E!important}'
    + M + ' .sm-t{' + W + ';border-color:#C9CED6!important}' + M + ' .sm-t small{color:#5A636E!important}' + M + ' .sm-q{background:#fff!important;color:#5A636E!important;border-color:#C9CED6!important;box-shadow:inset 0 2px 4px rgba(0,0,0,.08)!important}'
    + M + ' .sm-x{background:linear-gradient(180deg,#fff,#E9ECEF)!important;color:#1E252C!important;border-color:#C9CED6!important;box-shadow:0 4px 0 #AEB5BF!important}';
  (document.head || document.documentElement).appendChild(st); })();
(function () { var P = 'html:root:root[data-theme=day]:not(#z1):not(#z2) body ', st = document.createElement('style');
  st.textContent = P + '#dsLaunch .dl-x2,' + P + '#dsSiteM .sm-x{color:#1E252C!important;-webkit-text-fill-color:#1E252C!important;text-shadow:none!important}';
  (document.head || document.documentElement).appendChild(st); })();
/* la traduction automatique du navigateur ne doit pas déformer les écrans déjà traduits par le site (ex. « Appeler » → « Appelant ») */
(function () { var n = 0, iv = setInterval(function () { ['dsLaunch', 'dsLogin', 'dsSiteM'].forEach(function (id) { var e = document.getElementById(id); if (e && !e.hasAttribute('translate')) { e.setAttribute('translate', 'no'); e.classList.add('notranslate'); } }); if (++n > 120) clearInterval(iv); }, 500); })();

/* ═══ Évolutions « site pro » (2026-10-31) ═══ */
/* 1) Nos plateformes : alertes du jour sur chaque tuile (Gestion : alertes, CMS TALQ : alertes actives, Marchés publics : clôtures ≤ 7 j) */
(function () { var inF = false; try { inF = window.top !== window; } catch (e) { inF = true; } if (inF) return;
  var st = document.createElement('style'); st.textContent = '#dsLaunch .dl-t{position:relative}#dsLaunch .dl-pill{position:absolute;top:-8px;right:-6px;min-width:24px;height:24px;padding:0 7px;border-radius:12px;background:linear-gradient(180deg,#F6B04A,#D97A06);color:#1E1407;font:800 12px/24px system-ui,sans-serif;box-shadow:0 2px 0 #8A4F00;box-sizing:border-box;text-align:center;pointer-events:none}#dsLaunch .dl-pill.r{background:linear-gradient(180deg,#F26B5B,#C9372A);color:#fff;box-shadow:0 2px 0 #7A1E15}';
  (document.head || document.documentElement).appendChild(st);
  function fr(k) { return window.__dsPlatFrame && window.__dsPlatFrame(k); }
  function read() { var o = {};
    try { var g = fr('ges'), d = g && g.contentDocument, n = d && d.getElementById('notifCount'); if (n && /^\d+$/.test(n.textContent.trim()) && +n.textContent > 0) o.ges = [n.textContent.trim(), 'r']; } catch (e) {}
    try { var t = fr('tg'), td = t && t.contentDocument; if (td && td.body && !/lm-gate/.test(t.contentWindow.location.pathname)) { var m = (td.body.innerText || '').match(/Alert[a-z]* [a-z]*\s*\n?\s*(\d+)/i); if (m && +m[1] > 0) o.tg = [m[1], 'r']; } } catch (e) {}
    try { var a = fr('ao'), ad = a && a.contentDocument, h = ad && ad.querySelector('.ao-k--hot b'); if (h) { var v = h.textContent.replace(/\D/g, ''); if (+v > 0) o.ao = [+v > 999 ? Math.round(v / 100) / 10 + 'k' : v, '']; } } catch (e) {}
    return o; }
  function paint() { var ov = document.getElementById('dsLaunch'); if (!ov || ov.hidden) return; var o = read();
    ['ao', 'ges', 'tg'].forEach(function (k) { var t = ov.querySelector('.dl-t[data-k="' + k + '"]'); if (!t) return; var p = t.querySelector('.dl-pill');
      if (!o[k]) { if (p) p.remove(); return; } if (!p) { p = document.createElement('b'); t.appendChild(p); } p.className = 'dl-pill ' + o[k][1]; p.textContent = o[k][0];
      p.title = k === 'ao' ? 'Marchés qui clôturent dans 7 jours' : 'Alertes'; }); }
  setInterval(paint, 1500);
})();

/* 2) Accueil : preuves (certificats) + simulateur d'économies rapide + accompagnement des communes */
(function () { var inF = false; try { inF = window.top !== window; } catch (e) { inF = true; } if (inF) return;
  if (!/^\/(fr|it|en|es|ar)\/?$/.test(location.pathname)) return;
  var lg = location.pathname.split('/')[1] || 'fr';
  var T = { fr: ['Certifié et testé', 'Combien votre commune peut économiser ?', 'Points lumineux', 'Puissance actuelle (W)', 'Puissance LED D-SLS (W)', 'Heures / an', 'Tarif (MAD/kWh)', 'économisés par an', 'kWh / an', 't CO₂ / an', 'Recevoir l’étude gratuite', 'Simulateur complet', 'Estimation indicative — valeurs modifiables.', 'D-SLS accompagne les communes : budget, transformation des lampadaires existants, lancement du marché.', 'En savoir plus', 'MAD'],
    it: ['Certificato e testato', 'Quanto può risparmiare il vostro comune?', 'Punti luce', 'Potenza attuale (W)', 'Potenza LED D-SLS (W)', 'Ore / anno', 'Tariffa (€/kWh)', 'risparmiati all’anno', 'kWh / anno', 't CO₂ / anno', 'Ricevi lo studio gratuito', 'Simulatore completo', 'Stima indicativa — valori modificabili.', 'D-SLS accompagna i comuni: budget, trasformazione dei lampioni esistenti, avvio della gara.', 'Scopri di più', '€'],
    en: ['Certified and tested', 'How much can your city save?', 'Light points', 'Current power (W)', 'D-SLS LED power (W)', 'Hours / year', 'Tariff (€/kWh)', 'saved per year', 'kWh / year', 't CO₂ / year', 'Get the free study', 'Full simulator', 'Indicative estimate — editable values.', 'D-SLS supports municipalities: budget, retrofit of existing poles, tender launch.', 'Learn more', '€'],
    es: ['Certificado y probado', '¿Cuánto puede ahorrar su municipio?', 'Puntos de luz', 'Potencia actual (W)', 'Potencia LED D-SLS (W)', 'Horas / año', 'Tarifa (€/kWh)', 'ahorrados al año', 'kWh / año', 't CO₂ / año', 'Recibir el estudio gratuito', 'Simulador completo', 'Estimación indicativa — valores editables.', 'D-SLS acompaña a los municipios: presupuesto, transformación de farolas existentes, licitación.', 'Más información', '€'],
    ar: ['معتمد ومختبَر', 'كم يمكن لجماعتكم أن توفّر؟', 'نقاط الإنارة', 'القدرة الحالية (واط)', 'قدرة D-SLS LED (واط)', 'ساعات / سنة', 'التعريفة (درهم/kWh)', 'توفير سنوي', 'kWh / سنة', 'طن CO₂ / سنة', 'احصل على الدراسة المجانية', 'المحاكي الكامل', 'تقدير إرشادي — القيم قابلة للتعديل.', 'ترافق D-SLS الجماعات: الميزانية، تحويل الأعمدة الحالية، إطلاق الصفقة.', 'المزيد', 'درهم'] };
  var L = T[lg] || T.fr, eur = L[15] === '€';
  var CERT = [['TÜV SÜD', '2014/35/UE'], ['ENEC', 'TÜV Rheinland'], ['IP66', 'EN 60598'], ['CE', 'EN IEC 60598-1']];
  function build() { var hero = document.querySelector('section.hx') || document.querySelector('main section'); if (!hero || document.getElementById('dsPro')) return;
    var st = document.createElement('style');
    st.textContent = '#dsPro{--c1:#3A4149;--c2:#30363D;--ln:#262B31;--tx:#ECE7DC;--mu:#B9C0C9;max-width:1180px;margin:18px auto;padding:0 max(14px,env(safe-area-inset-left));display:grid;grid-template-columns:1fr 1.35fr;gap:14px;font-family:system-ui,-apple-system,sans-serif;color:var(--tx)}'
      + 'html[data-theme=day] #dsPro{--c1:#fff;--c2:#F1F3F5;--ln:#C9CED6;--tx:#1E252C;--mu:#5A636E}'
      + '#dsPro .pc{border-radius:18px;padding:14px;background:linear-gradient(180deg,var(--c1),var(--c2));border:1px solid var(--ln);box-shadow:0 6px 0 rgba(0,0,0,.25)}'
      + '#dsPro h3{margin:0 0 10px;font:800 16px/1.2 system-ui;color:#E8A040}html[data-theme=day] #dsPro h3{color:#C26A00}'
      + '#dsPro .ce{display:grid;grid-template-columns:1fr 1fr;gap:8px}#dsPro .ce a{display:flex;flex-direction:column;gap:2px;padding:9px 10px;border-radius:12px;text-decoration:none;color:var(--tx);background:linear-gradient(180deg,rgba(255,255,255,.08),rgba(0,0,0,.08));border:1px solid var(--ln);box-shadow:0 3px 0 rgba(0,0,0,.25)}#dsPro .ce b{font:800 14px/1.1 system-ui}#dsPro .ce small{font:500 12px/1.2 system-ui;color:var(--mu)}'
      + '#dsPro .cm{margin-top:10px;font:600 13.5px/1.4 system-ui;color:var(--mu)}#dsPro .cm a{color:#E8A040;font-weight:800}'
      + '#dsPro .f{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:8px}#dsPro label{display:flex;flex-direction:column;gap:4px;font:700 11.5px/1.2 system-ui;color:var(--mu)}'
      + '#dsPro input{width:100%;box-sizing:border-box;height:40px;border-radius:10px;border:1px solid var(--ln);background:rgba(0,0,0,.18);color:var(--tx);font:700 15px system-ui;padding:0 10px}html[data-theme=day] #dsPro input{background:#fff}'
      + '#dsPro .r{display:grid;grid-template-columns:1.3fr 1fr 1fr;gap:8px;margin-top:10px}#dsPro .r div{border-radius:12px;padding:8px 10px;background:rgba(0,0,0,.15);border:1px solid var(--ln)}html[data-theme=day] #dsPro .r div{background:#fff}#dsPro .r b{display:block;font:800 20px/1.1 ui-monospace,monospace;color:#2FC26B}#dsPro .r div:first-child b{color:#F6B04A;font-size:22px}#dsPro .r small{font:600 11.5px/1.2 system-ui;color:var(--mu)}'
      + '#dsPro .ac{display:flex;gap:8px;margin-top:10px;flex-wrap:wrap}#dsPro .ac a{flex:1 1 auto;text-align:center;padding:11px 12px;border-radius:12px;text-decoration:none;font:800 14px/1 system-ui}#dsPro .go{background:linear-gradient(180deg,#F6B04A,#D97A06);color:#1E1407;box-shadow:0 4px 0 #8A4F00}#dsPro .sec{color:var(--tx);border:1px solid var(--ln);background:linear-gradient(180deg,rgba(255,255,255,.08),rgba(0,0,0,.1));box-shadow:0 4px 0 rgba(0,0,0,.25)}'
      + '#dsPro .no{margin-top:6px;font:500 11.5px/1.3 system-ui;color:var(--mu)}'
      + '#dsPro label{text-transform:none!important;letter-spacing:0!important}'
      + '@media(max-width:900px){#dsPro{grid-template-columns:1fr;gap:10px;margin:12px auto}#dsPro .pc{padding:11px;border-radius:16px}#dsPro h3{font-size:15px;margin-bottom:8px}#dsPro .ce{grid-template-columns:repeat(4,minmax(0,1fr));gap:6px}#dsPro .ce a{padding:6px 6px}#dsPro .ce b{font-size:12px}#dsPro .ce small{font-size:10px}#dsPro .cm{font-size:12.5px;margin-top:8px}'
      + '#dsPro .f{grid-template-columns:repeat(3,minmax(0,1fr));gap:6px}#dsPro label{font-size:10.5px}#dsPro input{height:36px;font-size:14px;padding:0 8px}#dsPro .r{gap:6px}#dsPro .r b{font-size:16px}#dsPro .r div:first-child b{font-size:17px}#dsPro .ac a{padding:10px 8px;font-size:13px}}';
    document.head.appendChild(st);
    var w = document.createElement('div'); w.id = 'dsPro'; w.setAttribute('translate', 'no');
    w.innerHTML = '<div class="pc"><h3>✅ ' + L[0] + '</h3><div class="ce">' + CERT.map(function (c) { return '<a href="catalogues"><b>' + c[0] + '</b><small>' + c[1] + '</small></a>'; }).join('') + '</div>'
      + '<div class="cm">🏛 ' + L[13] + ' <a href="solutions#communes">' + L[14] + ' ›</a></div></div>'
      + '<div class="pc"><h3>💡 ' + L[1] + '</h3><div class="f">'
      + '<label>' + L[2] + '<input type="number" inputmode="numeric" min="1" value="100" data-k="n"></label>'
      + '<label>' + L[3] + '<input type="number" inputmode="numeric" min="1" value="150" data-k="po"></label>'
      + '<label>' + L[4] + '<input type="number" inputmode="numeric" min="1" value="60" data-k="pn"></label>'
      + '<label>' + L[5] + '<input type="number" inputmode="numeric" min="1" value="4100" data-k="h"></label>'
      + '<label>' + L[6] + '<input type="number" inputmode="decimal" min="0" step="0.01" value="' + (eur ? '0.25' : '1.50') + '" data-k="t"></label></div>'
      + '<div class="r"><div><b data-o="m">—</b><small>' + L[15] + ' ' + L[7] + '</small></div><div><b data-o="k">—</b><small>' + L[8] + '</small></div><div><b data-o="c">—</b><small>' + L[9] + '</small></div></div>'
      + '<div class="ac"><a class="go" data-o="wa" target="_blank" rel="noopener">' + L[10] + '</a><a class="sec" href="simulateur">' + L[11] + ' ›</a></div><div class="no">' + L[12] + '</div></div>';
    hero.parentNode.insertBefore(w, hero.nextSibling);
    var nf = function (x, d) { return (+x).toLocaleString(lg === 'ar' ? 'fr-FR' : lg, { maximumFractionDigits: d || 0 }); };
    function calc() { var v = {}; [].forEach.call(w.querySelectorAll('input'), function (i) { v[i.dataset.k] = Math.max(0, parseFloat(String(i.value).replace(',', '.')) || 0); });
      var kwh = Math.max(0, v.n * (v.po - v.pn) * v.h / 1000), m = kwh * v.t, co2 = kwh * 0.7 / 1000;
      w.querySelector('[data-o=m]').textContent = nf(m); w.querySelector('[data-o=k]').textContent = nf(kwh); w.querySelector('[data-o=c]').textContent = nf(co2, 1);
      var msg = 'Bonjour D-SLS, je souhaite l’étude gratuite : ' + v.n + ' points lumineux, ' + v.po + ' W actuels → ' + v.pn + ' W LED, ' + v.h + ' h/an. Estimation : ' + nf(kwh) + ' kWh/an, ' + nf(m) + ' ' + L[15] + '/an.';
      w.querySelector('[data-o=wa]').href = 'https://wa.me/393337650586?text=' + encodeURIComponent(msg); }
    w.addEventListener('input', calc); calc(); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', build); else build();
})();

/* 3) Fiches produits : barre d'actions rapides (catalogue PDF · photométrie LDT/IES · devis) */
(function () { var inF = false; try { inF = window.top !== window; } catch (e) { inF = true; } if (inF) return;
  function build() { var pdf = document.querySelector('main a[href*="CATALOGUE_"][href$=".pdf"], a[href*="/docs/CATALOGUE_"][href$=".pdf"]'); if (!pdf || document.getElementById('dsPbar') || /\/(catalogues|index)?$/.test(location.pathname.replace(/\/$/, '')) && !/d-sls-/.test(location.pathname)) return;
    if (!/d-sls-|pointe-lumineuse|mppt-atmani/.test(location.pathname)) return;
    var lg = (document.documentElement.lang || 'fr').slice(0, 2); var T = { fr: ['Catalogue PDF', 'Photométrie LDT/IES', 'Devis'], it: ['Catalogo PDF', 'Fotometria LDT/IES', 'Preventivo'], en: ['PDF catalogue', 'LDT/IES photometry', 'Quote'], es: ['Catálogo PDF', 'Fotometría LDT/IES', 'Presupuesto'], ar: ['الكتالوج PDF', 'القياس الضوئي LDT/IES', 'عرض سعر'] }[lg] || ['Catalogue PDF', 'Photométrie LDT/IES', 'Devis'];
    var name = (document.querySelector('h1') || {}).textContent || document.title;
    var st = document.createElement('style'); st.textContent = '#dsPbar{position:fixed;left:50%;transform:translateX(-50%);bottom:calc(env(safe-area-inset-bottom,0px) + 12px);z-index:8000;display:flex;align-items:stretch;padding:0;border-radius:10px;overflow:hidden;background:#fff;border:1px solid #D5DAE0;box-shadow:0 8px 22px rgba(0,0,0,.28);max-width:calc(100vw - 24px)}#dsPbar a{display:flex;align-items:center;justify-content:center;padding:12px 15px;border-radius:0;text-decoration:none;font:700 13px/1 system-ui,sans-serif;color:#1E252C;background:none;box-shadow:none;white-space:nowrap}#dsPbar a+a{border-inline-start:1px solid #D5DAE0}#dsPbar a.go{background:#F68A00;color:#fff;border-inline-start-color:#F68A00;box-shadow:inset 0 -3px 0 #C46A00}@media(max-width:480px){#dsPbar a{padding:12px 9px;font-size:11.5px}}html.ds-plat #dsPbar{display:none}';
    document.head.appendChild(st);
    var b = document.createElement('div'); b.id = 'dsPbar'; b.setAttribute('translate', 'no');
    b.innerHTML = '<a href="' + pdf.getAttribute('href') + '" target="_blank" rel="noopener">' + T[0] + '</a><a href="photometries">' + T[1] + '</a><a class="go" target="_blank" rel="noopener" href="https://wa.me/393337650586?text=' + encodeURIComponent('Bonjour D-SLS, je souhaite un devis pour : ' + name.trim()) + '">' + T[2] + '</a>';
    document.body.appendChild(b); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', build); else build();
})();

/* Mode Jour : une seule couleur en haut (gris clair #EEF1F4) — barre des boutons, barre du logo, et zone de l'heure / Safari (2026-10-31) */
(function () { var inF = false; try { inF = window.top !== window; } catch (e) { inF = true; } if (inF) return;
  var TOP = '#EEF1F4', P = 'html:root:root[data-theme=day]:not(#z1):not(#z2) body ', st = document.createElement('style');
  st.textContent = P + '.utilbar,' + P + '.topbar{background:' + TOP + '!important;background-image:none!important;-webkit-backdrop-filter:none!important;backdrop-filter:none!important}' + P + '.topbar{border-bottom:1px solid #D5DAE0!important}';
  (document.head || document.documentElement).appendChild(st);
  function meta() { var u = document.querySelector('.utilbar'), c = null; if (document.documentElement.getAttribute('data-theme') === 'day') c = TOP; else if (u) { var b = getComputedStyle(u).backgroundColor; if (b && !/rgba\(0, 0, 0, 0\)|transparent/.test(b)) c = b; }
    if (!c) return; [].forEach.call(document.querySelectorAll('meta[name="theme-color"]'), function (m, i) { if (i) m.remove(); }); var m = document.querySelector('meta[name="theme-color"]'); if (!m) { m = document.createElement('meta'); m.name = 'theme-color'; document.head.appendChild(m); } if (m.getAttribute('content') !== c) { var n = m.cloneNode(); n.removeAttribute('media'); n.setAttribute('content', c); m.parentNode.replaceChild(n, m); } }
  new MutationObserver(function () { setTimeout(meta, 30); }).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', meta); else meta(); setTimeout(meta, 1500);
})();

/* Mode Jour dans la CMS TALQ (iframe) : même gris #EEF1F4 que le site, cartes blanches, textes foncés (2026-10-31) */
(function () { var CSS = "html.ds-day{--ds-bg:#EEF1F4!important;--ds-panel:#fff!important;--ds-line:rgba(30,37,44,.13)!important;--ds-txt:#1E252C!important;--ds-mut:#5A636E!important;--ds-acc2:#C26A00!important;--bg:#EEF1F4!important;--panel:#fff!important;--panel2:#F5F7F9!important;--line:rgba(30,37,44,.13)!important;--ink:#1E252C!important;--mute:rgba(30,37,44,.62)!important;--off:#6B7586!important;--plan:#6B7586!important;--surf:#fff!important;--surf2:#F5F7F9!important;--surf3:#E9ECEF!important;--brd:rgba(30,37,44,.13)!important;--brd2:rgba(30,37,44,.22)!important;--txt:#1E252C!important;--txt2:#5A636E!important;--txt3:#7E8791!important;color-scheme:light!important}html.ds-day,html.ds-day body{background:#EEF1F4!important;color:#1E252C!important}html.ds-day .bg-\\[\\#050508\\]{background:#EEF1F4!important}html.ds-day .text-white{color:#1E252C!important}html.ds-day .text-white\\/60,html.ds-day .text-white\\/70,html.ds-day main .relative.rounded-xl p.text-white\\/60{color:#5A636E!important}html.ds-day .text-white\\/20{color:rgba(30,37,44,.45)!important}html.ds-day .bg-white\\/5{background:rgba(30,37,44,.05)!important}html.ds-day .hover\\:bg-white\\/5:hover,html.ds-day .hover\\:bg-white\\/10:hover{background:rgba(30,37,44,.07)!important}html.ds-day .text-lime-400,html.ds-day .text-green-400,html.ds-day .text-emerald-400{color:#1E7A45!important}html.ds-day .text-red-400{color:#B8321E!important}html.ds-day .text-yellow-400,html.ds-day .text-amber-400{color:#946B00!important}html.ds-day .relative.rounded-xl.overflow-hidden[style*=\"backdrop-filter\"]{background:#fff!important;border:1px solid #D5DAE0!important;box-shadow:0 6px 18px -10px rgba(30,37,44,.25)!important}html.ds-day aside[style*=\"border-right\"],html.ds-day aside.fixed{background:#F5F7F9!important;border-right-color:#D5DAE0!important}html.ds-day header[style*=\"border-bottom\"]{background:rgba(238,241,244,.97)!important;border-bottom-color:#D5DAE0!important}html.ds-day aside nav.sidebar-nav [data-tip]:not([class*=\"text-cyan-400\"]),html.ds-day aside nav.sidebar-nav [data-tip]:not([class*=\"text-cyan-400\"]) span,html.ds-day aside nav.sidebar-nav [data-tip]:not([class*=\"text-cyan-400\"]) svg{color:#1E252C!important}html.ds-day .animate-pulse.rounded-full.bg-gradient-to-r{background:rgba(46,158,91,.12)!important;color:#1E7A45!important}html.ds-day header .text-xs.font-medium.whitespace-nowrap{color:#1E252C!important}html.ds-day .leaflet-container{background:#E9ECEF!important}html.ds-day .ds-tip{color:#1E252C;background:#fff}html.ds-day .ds-modew #ds-mode,html.ds-day .ds-ub,html.ds-day .ds-modemenu,html.ds-day .ds-umenu{background:#fff!important;color:#1E252C!important;box-shadow:0 8px 22px rgba(30,37,44,.15)!important}html.ds-day #ds-demo{background:#FFF6D6!important;color:#6B5200!important}html.ds-day .ds-nodata{color:#5A636E}html.ds-day button.fixed.top-3.left-3[style*=\"background\"]{background:linear-gradient(180deg,#fff,#E9ECEF)!important;box-shadow:0 3px 0 #AEB5BF!important}html.ds-day #ds-torch{display:none!important}html.ds-day footer{background:#EEF1F4!important;color:#5A636E!important;border-color:#D5DAE0!important}html.ds-day .top{background:#EEF1F4!important;background-image:none!important;border-color:#D5DAE0!important;color:#1E252C!important}html.ds-day .in{background:#fff!important;color:#1E252C!important;border-color:#C9CED6!important}html.ds-day button.pt,html.ds-day button.site,html.ds-day .part,html.ds-day .kpi,html.ds-day th{background:#fff!important;color:#1E252C!important;border-color:#D5DAE0!important}html.ds-day span.ph{background:#E9ECEF!important;color:#5A636E!important}html.ds-day .topbar,html.ds-day .tabs,html.ds-day .bottom-nav{background:rgba(238,241,244,.96)!important;border-color:#D5DAE0!important;color:#1E252C!important}html.ds-day #dslsLang>button,html.ds-day #dsls-tools>button{background:linear-gradient(180deg,#fff,#E9ECEF)!important;color:#1E252C!important;border:1px solid #C9CED6!important;box-shadow:0 3px 0 #AEB5BF,0 6px 14px rgba(30,37,44,.15)!important}html.ds-day #dslsLang ul,html.ds-day #dsls-tools nav,html.ds-day #dsls-tools ul{box-shadow:0 8px 24px rgba(30,37,44,.18)!important;background:#fff!important;color:#1E252C!important;border-color:#D5DAE0!important}html.ds-day #dslsLang ul button,html.ds-day #dsls-tools a,html.ds-day #dsls-tools div button{color:#1E252C!important}html.ds-day:not(#z1):not(#z2) input:not([type=checkbox]):not([type=radio]):not([type=range]):not([type=color]),html.ds-day:not(#z1):not(#z2) select,html.ds-day:not(#z1):not(#z2) textarea{background:#fff!important;border:1px solid #C9CED6!important;border-radius:12px!important;box-shadow:inset 0 2px 4px rgba(30,37,44,.06)!important;color:#1E252C!important;-webkit-text-fill-color:#1E252C!important}html.ds-day:not(#z1):not(#z2) input:focus,html.ds-day:not(#z1):not(#z2) select:focus,html.ds-day:not(#z1):not(#z2) textarea:focus{border-color:#F68A00!important;box-shadow:0 0 0 3px rgba(246,138,0,.18)!important;outline:0!important}html.ds-day:not(#z1):not(#z2) input::placeholder{color:#8A939E!important;-webkit-text-fill-color:#8A939E!important}html.ds-day:not(#z1):not(#z2) form.card,html.ds-day:not(#z1):not(#z2) .card{background:#fff!important;border:1px solid #D5DAE0!important;border-radius:16px!important;box-shadow:0 4px 0 #C9CED6!important}html.ds-day:not(#z1):not(#z2) .btn,html.ds-day:not(#z1):not(#z2) #pkBtn{border-radius:12px!important;box-shadow:0 4px 0 rgba(0,0,0,.22)!important}html.ds-day:not(#z1):not(#z2) .btn:active{transform:translateY(3px);box-shadow:0 1px 0 rgba(0,0,0,.22)!important}html.ds-day:not(#z1):not(#z2) .rounded-xl.overflow-hidden.p-6{background:linear-gradient(180deg,#fff,#E9ECEF)!important;border:1px solid #C9CED6!important;border-radius:14px!important;box-shadow:0 4px 0 #AEB5BF!important}html.ds-day:not(#z1):not(#z2) #ds-mode,html.ds-day:not(#z1):not(#z2) .ds-ub{background:linear-gradient(180deg,#fff,#E9ECEF)!important;border:1px solid #C9CED6!important;box-shadow:0 3px 0 #AEB5BF!important;color:#1E252C!important}";
  function apply() { var day = document.documentElement.getAttribute('data-theme') === 'day';
    [].forEach.call(document.querySelectorAll('#dsPlat iframe'), function (f) { if (!f.__dsDl) { f.__dsDl = 1; f.addEventListener('load', apply); } try { var d = f.contentDocument; if (!d || !d.head || !/^\/lidarmesh\//.test(f.contentWindow.location.pathname)) return;
      if (!d.getElementById('dsDayTg')) { var s = d.createElement('style'); s.id = 'dsDayTg'; s.textContent = CSS; d.head.appendChild(s); }
      d.documentElement.classList.toggle('ds-day', day);
      var m = d.querySelector('meta[name=theme-color]'); if (m && day) m.setAttribute('content', '#EEF1F4'); } catch (e) {} }); }
  setInterval(apply, 400); if (window.__dsHook) __dsHook(apply);
  try { new MutationObserver(apply).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] }); } catch (e) {}
})();


/* Marchés publics → Étude photométrique : le dossier du marché (ZIP) est chargé automatiquement dans l'étude, sans le chercher ailleurs (2026-10-31) */
(function () {
  var API = '/api/ao-public.php';
  function bar(t, ok) { var b = document.getElementById('dsDceBar'); if (!b) { b = document.createElement('div'); b.id = 'dsDceBar'; b.style.cssText = 'position:fixed;left:50%;top:calc(env(safe-area-inset-top,0px) + 12px);transform:translateX(-50%);z-index:99990;max-width:92vw;padding:10px 16px;border-radius:14px;font:700 14px/1.35 system-ui,-apple-system,sans-serif;color:#fff;box-shadow:0 10px 28px rgba(0,0,0,.3);text-align:center'; document.body.appendChild(b); }
    b.style.background = ok === false ? '#C0392B' : ok ? '#1F9D63' : '#E8890A'; b.textContent = t; if (ok !== undefined) setTimeout(function () { if (b.parentNode) b.remove(); }, ok ? 4000 : 9000); }
  /* fiche du marché (objet, acheteur, lieu, n°) : complète l'étude après la lecture du dossier, pour qu'aucun champ ne manque (2026-10-31) */
  function fillMeta(m) { if (!m) return; var set = function (id, v, force) { var e = document.getElementById(id); if (!e || !v) return; if (!force && e.value && e.value.trim().length > 2) return; e.value = v; e.dispatchEvent(new Event('input', { bubbles: true })); e.dispatchEvent(new Event('change', { bubbles: true })); };
    var com = String(m.lieu || '').trim(); if (!com || /^(maroc|royaume)/i.test(com)) com = String(m.acheteur || '').trim();
    var ref = String(m.ref || '').trim(), pr = String(m.proc || '').trim(), mk = (pr && ref.toUpperCase().indexOf(pr.toUpperCase()) < 0 ? pr + ' N° ' : 'N° ') + ref;
    var cl = document.getElementById('etu-cl'), clv = cl ? cl.value.trim() : '', clBad = !clv || clv.length > 70 || /qui sera|présent|appel d|marché|:\s*$/i.test(clv);
    set('etu-p', String(m.objet || '').slice(0, 300), true); set('etu-pl', com, false); set('etu-cl', String(m.acheteur || ''), clBad); if (ref) set('etu-mk', mk, true); }
  function inject(file, meta) { var t0 = Date.now();
    (function wait() { var i = document.getElementById('etu-cpsf');
      if (!i) { if (Date.now() - t0 < 20000) return setTimeout(wait, 250); bar('Étude non prête : réessayez.', false); return; }
      try { var dt = new DataTransfer(); dt.items.add(file); i.files = dt.files; i.dispatchEvent(new Event('change', { bubbles: true })); } catch (e) { bar('Votre navigateur bloque l\'import automatique : utilisez « 📎 Choisir le fichier ».', false); return; }
      bar('✅ Dossier du marché chargé dans l\'étude', true);
      if (meta) { var t1 = Date.now(); (function done() { var m = document.getElementById('etu-cpsm'), tx = m ? m.textContent : ''; if (/✓|✔|Rempli|erreur|err/i.test(tx) || Date.now() - t1 > 30000) { fillMeta(meta); setTimeout(function () { fillMeta(meta); }, 1500); return; } setTimeout(done, 300); })(); }
      setTimeout(function () { var m = document.getElementById('etu-cpsm') || i; try { m.scrollIntoView({ behavior: 'smooth', block: 'center' }); } catch (e) {} }, 300); })(); }
  window.__dsLoadDce = function (rc, ref) { rc = String(rc || '').replace(/\D/g, ''); if (!rc) return; var meta = null; fetch(API + '?a=item&rc=' + rc, { credentials: 'same-origin', cache: 'no-store' }).then(function (r) { return r.json(); }).then(function (j) { if (j && j.ok) meta = j.item; }).catch(function () {});
    bar('📥 Chargement du dossier du marché' + (ref ? ' ' + ref : '') + '…'); var t0 = Date.now();
    (function poll() { fetch(API + '?a=dce&rc=' + rc, { credentials: 'same-origin', cache: 'no-store' }).then(function (r) { return r.json(); }).then(function (j) {
      if (j && j.ok) return fetch(API + '?a=dcefile&rc=' + rc, { credentials: 'same-origin' }).then(function (r) { if (!r.ok) throw 0; return r.blob(); }).then(function (bl) {
        inject(new File([bl], (j.name || ('dossier-' + rc + '.zip')).replace(/[\\/]/g, '-'), { type: bl.type || 'application/zip' }), { get lieu() { return meta && meta.lieu; }, get acheteur() { return meta && meta.acheteur; }, get objet() { return meta && meta.objet; }, get proc() { return meta && meta.proc; }, get ref() { return meta && meta.ref; } }); });
      if (j && j.pending && Date.now() - t0 < 15 * 60e3) { bar('📥 Le portail prépare le dossier' + (ref ? ' ' + ref : '') + '… (quelques minutes pour les gros dossiers)'); return setTimeout(poll, 5000); }
      bar((j && j.msg) || 'Le portail n\'a pas délivré le dossier : téléchargez-le sur le portail de l\'État puis « 📎 Choisir le fichier ».', false); }).catch(function () { bar('Connexion impossible pour récupérer le dossier.', false); }); })(); };
  /* page de l'étude ouverte avec ?dce=… */
  if (/\/etude-photometrique/.test(location.pathname)) { var m = /[?&]dce=(\d+)/.exec(location.search); if (m) { var go = function () { window.__dsLoadDce(m[1]); }; if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', go); else go(); } }
  /* site (coque des plateformes) : la plateforme Marchés publics demande l'étude d'un marché */
  window.addEventListener('message', function (e) { var d = e.data; if (e.origin !== location.origin || !d || !d.dsDce || window.parent !== window) return;
    var lg = (/^\/(fr|it|en|ar|es|zh)\//.exec(location.pathname) || [0, 'fr'])[1], a = document.createElement('a'); a.href = '/' + lg + '/etude-photometrique'; a.style.display = 'none'; document.body.appendChild(a); a.click(); a.remove();
    var t0 = Date.now(); (function wait() { var f = window.__dsPlatFrame && window.__dsPlatFrame('calc'), w = null; try { w = f && f.contentWindow; } catch (x) {}
      if (w && w.__dsLoadDce && f.contentDocument && f.contentDocument.readyState === 'complete') { w.__dsLoadDce(d.dsDce, d.ref); return; }
      if (Date.now() - t0 < 20000) setTimeout(wait, 200); else window.open('/' + lg + '/etude-photometrique?dce=' + d.dsDce, '_blank'); })(); });
})();

/* images sans description : texte alternatif tiré du nom du produit (référencement Google, lecteurs d'écran) (2026-10-31) */
(function () { function fix() { [].forEach.call(document.querySelectorAll('img:not([alt]),img[alt=""]'), function (i) { var n = (i.getAttribute('src') || '').split('/').pop().split('?')[0].replace(/\.(webp|png|jpe?g|svg|avif)$/i, ''); if (!n || /^(data:|blank|pixel)/.test(n)) return;
    var t = n.replace(/^d-sls-(\w+)/i, function (m, x) { return 'D-SLS-' + x.toUpperCase(); }).replace(/[-_]+/g, ' ').replace(/\b(\w)/g, function (c) { return c.toUpperCase(); }).replace(/^D SLS /, 'D-SLS ');
    i.setAttribute('alt', t + ' — D-SLS'); }); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', fix); else fix(); setTimeout(fix, 2500); })();

/* Accueil sur téléphone : sections repliées en volets (titre + flèche), ouvertes d'un appui — page beaucoup plus courte (2026-10-31) */
(function () { if (!/^\/(fr|it|en|es|ar)\/?(index\.html)?$/.test(location.pathname)) return;
  var mq = window.matchMedia && window.matchMedia('(max-width: 900px)'); if (!mq || !mq.matches) return;
  var IC = { 'ld': '📡', 'pz-man': '💡', 'pz-flag': '⭐', 'pz-col': '🏮', 'pz-sys': '🧠', 'pz-solv': '☀️', 'pz-std': '✅', 'pz-geo': '🌍', 'pz-cta': '📐', 't50-seal': '🔆' };
  var st = document.createElement('style');
  st.textContent = '.ds-acc{display:flex;align-items:center;gap:14px;width:calc(100% - 24px);margin:10px 12px;padding:10px 12px 10px 10px;min-height:66px;box-sizing:border-box;border-radius:14px;border:1px solid #C9CED6;background:linear-gradient(180deg,#fff,#E9ECEF);box-shadow:0 4px 0 #AEB5BF;color:#1E252C;font:800 15px/1.25 system-ui,-apple-system,sans-serif;text-align:start;cursor:pointer;-webkit-tap-highlight-color:transparent}'
    + '.ds-acc i{font-style:normal;font-size:24px;flex:none;width:48px;height:48px;display:flex;align-items:center;justify-content:center;border-radius:11px;background:linear-gradient(180deg,#fff,#E9ECEF);border:1px solid #C9CED6;box-shadow:0 3px 0 #AEB5BF}'
    + '.ds-acc span{flex:1;min-width:0}'
    + '.ds-acc b{flex:none;width:40px;height:40px;border-radius:12px;display:flex;align-items:center;justify-content:center;background:linear-gradient(180deg,#fff,#E9ECEF);border:1px solid #C9CED6;box-shadow:0 3px 0 #AEB5BF;color:#D97A06;font-size:16px;transition:transform .2s}'
    + '.ds-acc.on b{transform:rotate(180deg);box-shadow:0 -4px 0 #AEB5BF}.ds-acc:active{transform:translateY(3px);box-shadow:0 1px 0 #AEB5BF}.ds-acc-sec{display:none!important}.ds-acc-sec.on{display:block!important}'
    + '.ds-acc-wrap{padding:6px 0 10px}';
  document.head.appendChild(st);
  function key(s) { var k = Object.keys(IC).filter(function (c) { return s.classList.contains(c); }); return k[k.length - 1] || ''; }
  function title(s) { var h = s.querySelector('h2,h1'); if (!h) return ''; var c = h.cloneNode(true); [].forEach.call(c.querySelectorAll('br'), function (x) { x.replaceWith(' '); }); [].forEach.call(c.querySelectorAll('*'), function (x) { x.insertAdjacentText('beforebegin', ' '); }); return (c.textContent || '').replace(/\s+/g, ' ').replace(/\s+([.,!?])/g, '$1').trim().slice(0, 80); }
  function build() { var secs = [].filter.call(document.querySelectorAll('section'), function (s) { return !s.parentElement.closest('section') && key(s) && !s.classList.contains('ds-acc-sec'); }); if (!secs.length) return;
    secs.forEach(function (s) { var b = document.createElement('button'); b.type = 'button'; b.className = 'ds-acc'; b.innerHTML = '<i>' + IC[key(s)] + '</i><span></span><b>▾</b>'; b.querySelector('span').textContent = title(s);
      s.parentNode.insertBefore(b, s); s.classList.add('ds-acc-sec'); b.__sec = s;
      b.onclick = function () { var on = !s.classList.contains('on'); s.classList.toggle('on', on); b.classList.toggle('on', on);
        if (on) { try { window.dispatchEvent(new Event('resize')); } catch (e) {} setTimeout(function () { try { b.scrollIntoView({ behavior: 'smooth', block: 'start' }); } catch (e) {} }, 60); } }; });
    /* les titres suivent la langue (traduction de la page) */
    var n = 0, iv = setInterval(function () { [].forEach.call(document.querySelectorAll('.ds-acc'), function (b) { var t = title(b.__sec); if (t) b.querySelector('span').textContent = t; }); if (++n > 20) clearInterval(iv); }, 700); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', build); else build();
})();

/* Calcul photométrique en mode Jour : même style que la plateforme Marchés publics (cartes blanches en relief, champs blancs) (2026-10-31) */
(function () { if (!/\/etude-photometrique/.test(location.pathname) || document.getElementById('dsEpAo')) return; var s = document.createElement('style'); s.id = 'dsEpAo'; s.textContent = "html[data-theme=day] body{background:#EEF1F4!important}html[data-theme=day] body .panelbox{background:#fff!important;border:1px solid #D5DAE0!important;border-radius:16px!important;box-shadow:0 4px 0 #C9CED6,0 10px 24px rgba(30,37,44,.06)!important}html[data-theme=day] body .etu-form input:not([type=checkbox]):not([type=radio]):not([type=range]):not([type=file]),html[data-theme=day] body .etu-form select,html[data-theme=day] body .etu-form textarea,html[data-theme=day] body .panelbox input:not([type=checkbox]):not([type=radio]):not([type=range]):not([type=file]),html[data-theme=day] body .panelbox select,html[data-theme=day] body .panelbox textarea{background:#fff!important;border:1px solid #C9CED6!important;border-radius:12px!important;box-shadow:inset 0 2px 4px rgba(30,37,44,.07)!important;color:#1E252C!important}html[data-theme=day] body .etu-form input:focus,html[data-theme=day] body .etu-form select:focus,html[data-theme=day] body .etu-form textarea:focus{border-color:#E8890A!important;outline:none!important;box-shadow:0 0 0 3px rgba(232,137,10,.18)!important}html[data-theme=day] body .etu-card{background:#fff!important;border:1px solid #C9CED6!important;border-radius:14px!important;box-shadow:0 4px 0 #AEB5BF!important}html[data-theme=day] body .etu-card.on{border-color:#E8890A!important;box-shadow:0 4px 0 #C26A00,0 0 0 2px rgba(232,137,10,.35)!important}html[data-theme=day] body .etu-card:active{transform:translateY(3px);box-shadow:0 1px 0 #AEB5BF!important}html[data-theme=day] body .etu-imp{background:linear-gradient(180deg,#fff,#E9ECEF)!important;border:1px solid #C9CED6!important;border-radius:14px!important;box-shadow:0 4px 0 #AEB5BF!important}html[data-theme=day] body .etu-rst{background:linear-gradient(180deg,#fff,#E9ECEF)!important;border:1px solid #C9CED6!important;border-radius:14px!important;box-shadow:0 4px 0 #AEB5BF!important;color:#1E252C!important}html[data-theme=day] body .etu-act-in,html[data-theme=day] body .etu-act{background:linear-gradient(180deg,#fff,#E9ECEF)!important;border-color:#C9CED6!important}"; (document.head || document.documentElement).appendChild(s); })();

/* Mode Jour (PC) : liens du menu (Produits, Projets, Solutions, Télécharger) en texte foncé lisible sur la barre claire #EEF1F4 (2026-10-31) */
(function () { try { var st = document.createElement('style');
  st.textContent = ':root[data-theme="day"]:not(#z1) .menu-disano>li>a.mlink.rue,:root[data-theme="day"]:not(#z1) .menu-disano>li>a.mlink{color:#1E252C!important;-webkit-text-fill-color:#1E252C!important;text-shadow:none!important}:root[data-theme="day"]:not(#z1) .menu-disano>li>a.mlink i{color:#D97A06!important;-webkit-text-fill-color:#D97A06!important}:root[data-theme="day"]:not(#z1) .menu-disano>li>a.mlink:hover{color:#B85F00!important;-webkit-text-fill-color:#B85F00!important}';
  (document.head || document.documentElement).appendChild(st); } catch (e) {} })();

/* Une seule couleur orange partout = l'orange du logo D-SLS (#F68A00) ; les ombres 3D gardent la nuance foncée #C46A00. Remplace les cuivres / ambres / dorés-orange des feuilles de style et des styles en ligne (2026-10-31) */
(function () {
  function run(doc) {
    if (!doc || doc.__dsOr) return; doc.__dsOr = 1;
    var B = [246, 138, 0], S = [196, 106, 0], RE = /#([0-9a-f]{8}|[0-9a-f]{6}|[0-9a-f]{3})\b|rgba?\(\s*\d+(?:\.\d+)?[\s,]+\d+(?:\.\d+)?[\s,]+\d+(?:\.\d+)?(?:[\s,\/]+[\d.]+%?)?\s*\)/gi;
    function map(m) { var r, g, b, a = 1, h, x;
      if (m[0] === '#') { h = m.slice(1); if (h.length === 3) h = h[0] + h[0] + h[1] + h[1] + h[2] + h[2]; r = parseInt(h.substr(0, 2), 16); g = parseInt(h.substr(2, 2), 16); b = parseInt(h.substr(4, 2), 16); if (h.length === 8) a = parseInt(h.substr(6, 2), 16) / 255; }
      else { x = m.match(/[\d.]+%?/g); r = +x[0]; g = +x[1]; b = +x[2]; if (x[3] != null) a = /%$/.test(x[3]) ? parseFloat(x[3]) / 100 : +x[3]; }
      var R = r / 255, G = g / 255, Bb = b / 255, mx = Math.max(R, G, Bb), mn = Math.min(R, G, Bb), l = (mx + mn) / 2, d = mx - mn; if (d < 0.001) return m;
      var s = d / (1 - Math.abs(2 * l - 1)), hu = mx === R ? 60 * (((G - Bb) / d) % 6) : mx === G ? 60 * ((Bb - R) / d + 2) : 60 * ((R - G) / d + 4); if (hu < 0) hu += 360;
      if (hu < 20 || hu > 42 || s < 0.45 || l < 0.26 || l > 0.68) return m;
      var c = l < 0.4 ? S : B; if (c[0] === r && c[1] === g && c[2] === b) return m;
      return a < 1 ? 'rgba(' + c[0] + ',' + c[1] + ',' + c[2] + ',' + (+a.toFixed(3)) + ')' : 'rgb(' + c[0] + ',' + c[1] + ',' + c[2] + ')'; }
    function fixVal(v) { return v && RE.test(v) ? (RE.lastIndex = 0, v.replace(RE, map)) : (RE.lastIndex = 0, v); }
    function fixStyle(st) { for (var i = 0; i < st.length; i++) { var p = st[i], v = st.getPropertyValue(p), n = fixVal(v); if (n !== v) st.setProperty(p, n, st.getPropertyPriority(p)); } }
    function rules(list) { for (var i = 0; i < list.length; i++) { var ru = list[i]; if (ru.style) fixStyle(ru.style); if (ru.cssRules) rules(ru.cssRules); } }
    var seen = new WeakSet();
    function sheets() { var L = doc.styleSheets; for (var i = 0; i < L.length; i++) { var sh = L[i], n = sh.ownerNode; try { var len = sh.cssRules.length; if (seen.has(sh) && n && n.__dsOrLen === len && !(n.tagName === 'STYLE' && n.__dsOrTx !== n.textContent.length)) continue; seen.add(sh); rules(sh.cssRules); if (n) { n.__dsOrLen = len; n.__dsOrTx = n.textContent.length; } } catch (e) {} } }
    function inl(root) { if (!root || !root.querySelectorAll) return; var els = root.querySelectorAll('[style]'); if (root.getAttribute && root.getAttribute('style')) fixStyle(root.style); for (var i = 0; i < els.length; i++) fixStyle(els[i].style); }
    var q = [], t = 0, sh = 0;
    function flush() { t = 0; if (sh) { sh = 0; sheets(); } var a = q; q = []; for (var i = 0; i < a.length; i++) inl(a[i]); }
    function later() { if (!t) t = (doc.defaultView || window).requestAnimationFrame(flush); }
    sheets(); inl(doc.documentElement);
    try { new (doc.defaultView || window).MutationObserver(function (ms) { for (var i = 0; i < ms.length; i++) { var m = ms[i];
        if (m.type === 'attributes') { if (m.target.nodeType === 1) q.push(m.target); }
        else for (var j = 0; j < m.addedNodes.length; j++) { var n = m.addedNodes[j]; if (n.nodeType !== 1) continue; if (n.tagName === 'STYLE' || n.tagName === 'LINK') { sh = 1; if (n.tagName === 'LINK') n.addEventListener('load', function () { sh = 1; later(); }); } else q.push(n); }
        if (m.target && (m.target.tagName === 'STYLE' || (m.target.parentNode && m.target.parentNode.tagName === 'STYLE'))) sh = 1; }
      later(); }).observe(doc.documentElement, { subtree: true, childList: true }); } catch (e) {}
    (doc.defaultView || window).addEventListener('load', function () { sh = 1; later(); });
  }
  window.__dsOrange = run;
  try { run(document); } catch (e) {}
  /* plateformes intégrées (même domaine) */
  setInterval(function () { try { var f = document.querySelectorAll('iframe'); for (var i = 0; i < f.length; i++) { try { var d = f[i].contentDocument; if (d && d.documentElement && d.readyState !== 'loading' && !d.__dsOr) run(d); } catch (e) {} } } catch (e) {} }, 1000);
})();

/* Mode Jour : fond gris clair #EEF1F4 sur toutes les pages du site (au lieu du crème), lignes en gris neutre (2026-10-31) */
(function () { try { var st = document.createElement('style');
  st.textContent = ':root[data-theme="day"]:not(#z1),[data-theme=day]:not(#z1){--bg:#EEF1F4!important;--line:#D5DAE0!important;--line-soft:#E3E7EB!important}:root[data-theme="day"]:not(#z1) body{background-color:#EEF1F4!important}';
  (document.head || document.documentElement).appendChild(st); } catch (e) {} })();

/* Mode Jour : outils du site (simulateur, comparateur, configurateur…) au style Marchés publics — cartes et boutons blancs 3D, bouton principal orange en relief (2026-10-31) */
(function () { try { var D = ':root[data-theme="day"]:not(#z1) main ', st = document.createElement('style');
  st.textContent = D + '.panelbox{background:#fff!important;border:1px solid #D5DAE0!important;border-radius:16px!important;box-shadow:0 4px 0 #C9CED6!important}'
    + D + '.r-card{background:linear-gradient(180deg,#fff,#E9ECEF)!important;border:1px solid #C9CED6!important;border-radius:14px!important;box-shadow:0 4px 0 #AEB5BF!important}'
    + D + '.r-card.hl{border-color:#F68A00!important;box-shadow:0 4px 0 #C46A00!important}'
    + D + '.btn:not(.primary){background:linear-gradient(180deg,#fff,#E9ECEF)!important;border:1px solid #C9CED6!important;border-radius:12px!important;box-shadow:0 4px 0 #AEB5BF!important;color:#1E252C!important}'
    + D + '.btn.wa{color:#1E9E52!important}'
    + D + '.btn.primary{background:#F68A00!important;border:1px solid #F68A00!important;border-radius:12px!important;box-shadow:0 4px 0 #C46A00!important;color:#111!important}'
    + D + '.btn:active{transform:translateY(3px)}'
    + D + '.panelbox input:not([type=checkbox]):not([type=radio]):not([type=range]),' + D + '.panelbox select{border:1px solid #C9CED6!important;border-radius:12px!important;box-shadow:inset 0 2px 4px rgba(30,37,44,.06)!important}';
  (document.head || document.documentElement).appendChild(st); } catch (e) {} })();

/* Mode Jour : Réalisations, Entreprise, Catalogues, Contact au style Marchés publics — cartes blanches en relief (plus de cartes gris foncé illisibles), filtres et boutons blancs 3D ; photos sur fond sombre conservées (2026-10-31) */
(function () { try { var D = ':root[data-theme="day"]:not(#z1) ', st = document.createElement('style');
  st.textContent = D + '.proj-card,' + D + '.story-card{background:#fff!important;border:1px solid #D5DAE0!important;border-radius:16px!important;box-shadow:0 4px 0 #C9CED6!important;overflow:hidden}'
    + D + '.proj-card h3,' + D + '.story-card h3{color:#1E252C!important;text-shadow:none!important}' + D + '.proj-card p,' + D + '.story-card p,' + D + '.proj-card .proj-tag{text-shadow:none!important}' + D + '.proj-card p,' + D + '.story-card p{color:#5A636E!important}'
    + D + '.proj-card .t50-st{background-color:#1B2128}'
    + D + '.story-ico{background:linear-gradient(180deg,#fff,#E9ECEF)!important;border:1px solid #C9CED6!important;box-shadow:0 3px 0 #AEB5BF!important}'
    + D + '.proj-filter,' + D + '.cat-dl,' + D + '.cat-chip:not(.active){background:linear-gradient(180deg,#fff,#E9ECEF)!important;border:1px solid #C9CED6!important;box-shadow:0 3px 0 #AEB5BF!important;color:#1E252C!important}'
    + D + '.proj-filter.active,' + D + '.proj-filter.on,' + D + '.cat-chip.active{background:#F68A00!important;border-color:#F68A00!important;box-shadow:0 3px 0 #C46A00!important;color:#111!important}'
    + D + '.proj-filter:active,' + D + '.cat-dl:active{transform:translateY(2px)}';
  (document.head || document.documentElement).appendChild(st); } catch (e) {} })();

/* PC : pages du site en pleine largeur (plus de grandes marges vides sur les côtés) ; menu des langues en boutons 3D — blanc le jour, graphite la nuit (2026-10-31) */
(function () { try { var st = document.createElement('style'), D = ':root[data-theme="day"]:not(#z1) ', N = ':root:not([data-theme="day"]):not(#z1) ';
  st.textContent = '@media (min-width:1100px){.wrap{max-width:none!important;padding-left:clamp(20px,2.2vw,40px)!important;padding-right:clamp(20px,2.2vw,40px)!important}}'
    + ':root:not(#z1) .lgh-panel{border-radius:14px!important;padding:8px!important}'
    + ':root:not(#z1) .lgh-panel a{border-radius:10px!important;margin:0 0 7px!important;border-left-width:1px!important}'
    + D + '.lgh-panel{background:#fff!important;border:1px solid #D5DAE0!important;box-shadow:0 4px 0 #C9CED6,0 14px 30px rgba(30,37,44,.18)!important}'
    + D + '.lgh-panel>div{color:#5A636E!important}'
    + D + '.lgh-panel a{background:linear-gradient(180deg,#fff,#E9ECEF)!important;border:1px solid #C9CED6!important;box-shadow:0 3px 0 #AEB5BF!important;color:#1E252C!important}'
    + D + '.lgh-panel a span{color:#1E252C!important}' + D + '.lgh-panel a b{color:#F68A00!important}'
    + N + '.lgh-panel{background:#2E343B!important;border:1px solid #262B31!important;box-shadow:0 4px 0 #1B1F24,0 14px 30px rgba(0,0,0,.45)!important}'
    + N + '.lgh-panel a{background:linear-gradient(180deg,#4A525C,#353B43)!important;border:1px solid #262B31!important;box-shadow:0 3px 0 #1B1F24!important;color:#fff!important}'
    + ':root:not(#z1) .lgh-panel a.on{background:#F68A00!important;border-color:#F68A00!important;box-shadow:0 3px 0 #C46A00!important}'
    + ':root:not(#z1) .lgh-panel a.on span,:root:not(#z1) .lgh-panel a.on b{color:#111!important}'
    + ':root:not(#z1) .lgh-panel a:active{transform:translateY(2px)}';
  (document.head || document.documentElement).appendChild(st); } catch (e) {} })();

/* Plateformes intégrées : la barre d'outils latérale du site (rail) ne doit jamais passer au-dessus d'une plateforme ouverte — sinon elle bloquait « Exit » et les boutons de droite (2026-10-31) */
(function () { try { var st = document.createElement('style'); st.textContent = 'html.ds-plat aside.rail,html.ds-plat .rail-items,html.ds-plat .rail-toggle{display:none!important;pointer-events:none!important}'; (document.head || document.documentElement).appendChild(st); } catch (e) {} })();

/* Menu « Outils » (rail) fermé : il était invisible mais captait les clics sur toute sa zone (ex. champ « au » de la date limite → ouvrait le Calculateur d'implantation). Fermé = plus aucun clic (2026-10-31) */
(function () { try { var st = document.createElement('style'); st.textContent = 'html:not(.rail-on):root:root:not(#z1):not(#z2):not(#z3) body aside.rail,html:not(.rail-on):root:root:not(#z1):not(#z2):not(#z3) body aside.rail *{pointer-events:none!important;visibility:hidden!important}'; (document.head || document.documentElement).appendChild(st); } catch (e) {} })();

/* Calcul photométrique : tout en bandeaux 3D jusqu'au bout — boutons d'import, rubriques dépliables, options, et chaque ligne des résultats ; jour blanc, nuit graphite (2026-10-31) */
(function () { try { var st = document.createElement('style'), A = ':root:not(#z1):not(#z2) body ', D = ':root[data-theme="day"]:not(#z1):not(#z2) body ', N = ':root:not([data-theme="day"]):not(#z1):not(#z2) body ',
    W = { bg: 'linear-gradient(180deg,#fff,#E9ECEF)', bd: '#C9CED6', sh: '#AEB5BF', c: '#1E252C', card: '#fff', cbd: '#D5DAE0', csh: '#C9CED6' },
    G = { bg: 'linear-gradient(180deg,#4A525C,#353B43)', bd: '#262B31', sh: '#1B1F24', c: '#fff', card: '#2E343B', cbd: '#262B31', csh: '#1B1F24' };
  function th(R, t) {
    var tile = '{background:' + t.bg + '!important;border:1px solid ' + t.bd + '!important;border-style:solid!important;box-shadow:0 3px 0 ' + t.sh + '!important;color:' + t.c + '!important}';
    return [R + '.etu-3btn', R + '.etu-cpsb', R + '.etu-cpsp', R + 'details.etu-mfd>summary', R + 'label.etu-auto', R + '.etu-chk>label', R + '.etu-ser', R + '.etu-pm', R + '.etu-cc', R + '.etu-mpt button:not(.on)'].join(',') + tile
      + R + '.etu-tab tbody tr.ds-dr td,' + R + '.etu-tab tbody tr.ds-dr th' + '{background:' + t.bg + '!important;border-top:1px solid ' + t.bd + '!important;border-bottom:1px solid ' + t.bd + '!important;box-shadow:0 3px 0 ' + t.sh + '!important;color:' + t.c + '!important}'
      + R + '.etu-tab tbody tr.ds-dr>:first-child{border-left:1px solid ' + t.bd + '!important}' + R + '.etu-tab tbody tr.ds-dr>:last-child{border-right:1px solid ' + t.bd + '!important}'
      + R + '.etu-tab tr.etu-sub td,' + R + '.etu-tab tr.etu-sub th{background:' + t.card + '!important;color:' + t.c + '!important;opacity:.85}'
      + R + '.etu-z{background:' + t.card + '!important;border:1px solid ' + t.cbd + '!important;box-shadow:0 4px 0 ' + t.csh + '!important}'
      + R + '.etu-pm b,' + R + '.etu-cc b,' + R + '.etu-cc p{color:' + t.c + '!important}'; }
  st.textContent = th(D, W) + th(N, G)
    + A + '.etu-3btn,' + A + '.etu-cpsb,' + A + '.etu-cpsp,' + A + 'details.etu-mfd>summary,' + A + 'label.etu-auto,' + A + '.etu-chk>label,' + A + '.etu-ser,' + A + '.etu-mpt button{border-radius:12px!important}'
    + A + '.etu-3btn:active,' + A + 'details.etu-mfd>summary:active,' + A + 'label.etu-auto:active{transform:translateY(2px)}'
    + A + '.etu-cpsb svg,' + A + '.etu-cpsp svg,' + A + '.etu-3btn svg{color:#F68A00;stroke:#F68A00}'
    + A + 'details.etu-mfd>summary{padding:10px 12px!important;cursor:pointer;list-style:none;margin:0 0 6px}'
    + A + 'label.etu-auto{padding:8px 12px!important;margin:0 0 8px!important;display:flex;align-items:center;gap:8px}' + A + '.etu-ser{padding:10px 12px!important;margin:0 0 10px!important;border-radius:14px!important}'
    + A + '.etu-pm,' + A + '.etu-cc{border-radius:14px!important;padding:12px 14px!important;margin:10px 0!important}'
    + A + '.etu-z{border-radius:14px!important;padding:10px 12px!important;margin:0 0 12px!important}'
    + A + '.etu-tab{border-collapse:separate!important;border-spacing:0 7px!important;width:100%}'
    + A + '.etu-tab tbody tr.ds-dr>*{padding:9px 12px!important}'
    + A + '.etu-tab tbody tr.ds-dr>:first-child{border-radius:12px 0 0 12px!important}' + A + '.etu-tab tbody tr.ds-dr>:last-child{border-radius:0 12px 12px 0!important}'
    + A + '.etu-tab thead th{background:none!important;border:0!important;box-shadow:none!important}'
    + A + '.etu-mpt button.on{background:#F68A00!important;border:1px solid #F68A00!important;box-shadow:0 3px 0 #C46A00!important;color:#111!important}';
  (document.head || document.documentElement).appendChild(st); } catch (e) {} })();

/* Barre du logo et du menu (Produits · Projets · Solutions · Télécharger) en bandeau 3D ; chaque lien du menu en bouton 3D — jour blanc, nuit graphite (2026-10-31) */
(function () { try { var st = document.createElement('style'), A = ':root:not(#z1):not(#z2):not(#z3) body ', D = ':root[data-theme="day"]:not(#z1):not(#z2):not(#z3) body ', N = ':root:not([data-theme="day"]):not(#z1):not(#z2):not(#z3) body ';
  st.textContent = '@media (min-width:1081px){'
    + A + '.topbar{padding:8px 0 10px!important;box-shadow:none!important}'
    + A + '.topbar>.wrap{border-radius:16px!important;margin:0 18px!important}'
    + A + '.topbar>.wrap>.nav{padding:0 14px 0 10px!important}'
    + D + '.topbar>.wrap{background:linear-gradient(180deg,#fff,#E9ECEF)!important;border:1px solid #C9CED6!important;box-shadow:0 4px 0 #AEB5BF!important}'
    + N + '.topbar>.wrap{background:linear-gradient(180deg,#4A525C,#353B43)!important;border:1px solid #262B31!important;box-shadow:0 4px 0 #1B1F24!important}'
    + A + '.menu-disano>li>a.mlink{border-radius:12px!important;padding:6px 12px 6px 6px!important}'
    + D + '.menu-disano>li>a.mlink{background:linear-gradient(180deg,#fff,#EEF1F4)!important;border:1px solid #D5DAE0!important;box-shadow:0 3px 0 #C9CED6!important}'
    + N + '.menu-disano>li>a.mlink{background:linear-gradient(180deg,#535C66,#3D444D)!important;border:1px solid #262B31!important;box-shadow:0 3px 0 #1B1F24!important}'
    + A + '.menu-disano>li>a.mlink:hover{border-color:#F68A00!important}' + A + '.menu-disano>li>a.mlink:active{transform:translateY(2px)}'
    + D + '.topbar .s5in{background:#fff!important;border:1px solid #C9CED6!important;box-shadow:inset 0 2px 4px rgba(30,37,44,.06)!important}' + A + '.topbar .s5in input{background:transparent!important;border:0!important;box-shadow:none!important}'+ N + '.menu-disano>li>a.mlink,' + N + '.menu-disano>li>a.mlink.rue{color:#fff!important;-webkit-text-fill-color:#fff!important;text-shadow:none!important}}';
  (document.head || document.documentElement).appendChild(st); } catch (e) {} })();

/* Bandeau logo + menu : contour orange (couleur du logo) autour du relief 3D (2026-10-31) */
(function () { try { var st = document.createElement('style');
  st.textContent = '@media (min-width:1081px){:root:not(#z1):not(#z2):not(#z3):not(#z4) body .topbar>.wrap{border:2px solid #F68A00!important}'
    + ':root[data-theme="day"]:not(#z1):not(#z2):not(#z3):not(#z4) body .topbar>.wrap{box-shadow:0 4px 0 #C46A00!important}'
    + ':root:not([data-theme="day"]):not(#z1):not(#z2):not(#z3):not(#z4) body .topbar>.wrap{box-shadow:0 4px 0 #8A4F00!important}}';
  (document.head || document.documentElement).appendChild(st); } catch (e) {} })();

/* En-tête de page (petit titre, grand titre, texte, vidéos) dans un bandeau 3D — Étude photométrique, Simulateur, Catalogues, Réalisations… ; jour blanc, nuit graphite (2026-10-31) */
(function () { try { var st = document.createElement('style'), A = ':root:not(#z1):not(#z2):not(#z3) body ', D = ':root[data-theme="day"]:not(#z1):not(#z2):not(#z3) body ', N = ':root:not([data-theme="day"]):not(#z1):not(#z2):not(#z3) body ', S = '.sec-head.ds-h1';
  st.textContent = A + S + '{border-radius:18px!important;padding:18px 22px!important;margin-bottom:18px!important}'
    + D + S + '{background:linear-gradient(180deg,#fff,#EEF1F4)!important;border:1px solid #C9CED6!important;box-shadow:0 5px 0 #AEB5BF!important}'
    + N + S + '{background:linear-gradient(180deg,#4A525C,#353B43)!important;border:1px solid #262B31!important;box-shadow:0 5px 0 #1B1F24!important}'
    + N + S + ' h1,' + N + S + ' p{color:#fff!important}'
    + A + S + ' .etu-vids{border-radius:12px!important;margin-top:10px!important}'
    + D + S + ' .etu-vids{background:linear-gradient(180deg,#fff,#E9ECEF)!important;border:1px solid #C9CED6!important;box-shadow:0 3px 0 #AEB5BF!important}'
    + N + S + ' .etu-vids{background:linear-gradient(180deg,#535C66,#3D444D)!important;border:1px solid #262B31!important;box-shadow:0 3px 0 #1B1F24!important}';
  (document.head || document.documentElement).appendChild(st); } catch (e) {} })();

/* Outils du site (Étude photométrique, simulateur, comparateur…) : listes déroulantes ouvertes en bandeaux 3D sous le champ, page visible ; champs de saisie et listes en relief — jour blanc, nuit graphite (2026-10-31) */
(function () {
  var SEL = '.biz-form select:not(.etu-snat), .panelbox select:not(.etu-snat)';
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function close() { var o = document.getElementById('dsPick'); if (o) o.remove(); }
  function open(sel) { close();
    var r = sel.getBoundingClientRect(), o = document.createElement('div'); o.id = 'dsPick';
    var html = ''; [].forEach.call(sel.children, function (n) {
      if (n.tagName === 'OPTGROUP') { html += '<div class="dp-g">' + esc(n.label) + '</div>'; [].forEach.call(n.children, function (op) { html += item(op); }); } else html += item(n); });
    function item(op) { var i = [].indexOf.call(sel.options, op); return '<button type="button" class="dp-i' + (i === sel.selectedIndex ? ' on' : '') + (op.disabled ? ' off' : '') + '" data-i="' + i + '"' + (op.disabled ? ' disabled' : '') + '>' + esc(op.text) + '</button>'; }
    o.innerHTML = '<div class="dp-bx">' + html + '</div>'; document.body.appendChild(o);
    var bx = o.firstChild, W = Math.min(Math.max(r.width, 320), window.innerWidth - 20), L = Math.min(Math.max(10, r.left), window.innerWidth - W - 10), below = window.innerHeight - r.bottom - 14, above = r.top - 14;
    bx.style.left = L + 'px'; bx.style.width = W + 'px';
    if (below >= 260 || below >= above) { bx.style.top = (r.bottom + 6) + 'px'; bx.style.maxHeight = below + 'px'; } else { bx.style.maxHeight = above + 'px'; bx.style.top = Math.max(8, r.top - 6 - Math.min(above, bx.scrollHeight)) + 'px'; }
    var on = bx.querySelector('.on'); if (on) on.scrollIntoView({ block: 'nearest' });
    o.addEventListener('mousedown', function (e) { if (e.target === o) { e.preventDefault(); close(); } });
    o.addEventListener('click', function (e) { var b = e.target.closest('.dp-i'); if (!b || b.disabled) return; var i = +b.dataset.i; close(); if (sel.selectedIndex !== i) { sel.selectedIndex = i; sel.dispatchEvent(new Event('input', { bubbles: true })); sel.dispatchEvent(new Event('change', { bubbles: true })); } });
  }
  function hit(e) { var s = e.target && e.target.closest && e.target.closest(SEL); if (!s || s.disabled || s.multiple || s.size > 1) return; if (document.documentElement.classList.contains('ds-plat') && !s.closest('#dsPlat')) {} e.preventDefault(); e.stopPropagation(); s.focus({ preventScroll: true }); open(s); }
  document.addEventListener('mousedown', hit, true);
  document.addEventListener('touchend', function (e) { var s = e.target && e.target.closest && e.target.closest(SEL); if (s && window.innerWidth >= 760) hit(e); }, { capture: true, passive: false });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') close(); }, true);
  window.addEventListener('scroll', function (e) { if (!(e.target && e.target.closest && e.target.closest('#dsPick'))) close(); }, true);
  window.addEventListener('resize', close);
  try { var st = document.createElement('style'), A = ':root:not(#z1):not(#z2):not(#z3) body ', D = ':root[data-theme="day"]:not(#z1):not(#z2):not(#z3) body ', N = ':root:not([data-theme="day"]):not(#z1):not(#z2):not(#z3) body ',
      F = ['.biz-form input:not([type=checkbox]):not([type=radio]):not([type=range]):not([type=file]):not([type=color])', '.biz-form select', '.biz-form textarea', '.panelbox input:not([type=checkbox]):not([type=radio]):not([type=range]):not([type=file]):not([type=color])', '.panelbox select', '.panelbox textarea'];
    function f(R) { return F.map(function (s) { return R + s; }).join(','); }
    st.textContent = '#dsPick{position:fixed;inset:0;z-index:2147482500;background:transparent}'
      + '#dsPick .dp-bx{position:fixed;overflow:auto;padding:8px;border-radius:14px;display:flex;flex-direction:column;gap:6px;box-sizing:border-box}'
      + '#dsPick .dp-i{display:block;width:100%;text-align:left;padding:9px 12px;border-radius:11px;font:600 14px/1.3 system-ui,-apple-system,sans-serif;cursor:pointer;flex:none}'
      + '#dsPick .dp-i:active{transform:translateY(2px)}#dsPick .dp-i.off{opacity:.45;cursor:default}'
      + '#dsPick .dp-g{font:800 11px/1 system-ui,sans-serif;letter-spacing:.08em;text-transform:uppercase;padding:8px 6px 2px;color:#F68A00}'
      + '#dsPick .dp-i.on{background:#F68A00!important;border:1px solid #F68A00!important;box-shadow:0 3px 0 #C46A00!important;color:#111!important}'
      + '#dsPick .dp-i:not(.on):hover{border-color:#F68A00!important}'
      + ':root[data-theme="day"] #dsPick .dp-bx{background:#EEF1F4;border:1px solid #D5DAE0;box-shadow:0 4px 0 #C9CED6,0 16px 36px rgba(30,37,44,.25)}'
      + ':root[data-theme="day"] #dsPick .dp-i{background:linear-gradient(180deg,#fff,#E9ECEF);border:1px solid #C9CED6;box-shadow:0 3px 0 #AEB5BF;color:#1E252C}'
      + ':root:not([data-theme="day"]) #dsPick .dp-bx{background:#2E343B;border:1px solid #262B31;box-shadow:0 4px 0 #1B1F24,0 16px 36px rgba(0,0,0,.5)}'
      + ':root:not([data-theme="day"]) #dsPick .dp-i{background:linear-gradient(180deg,#4A525C,#353B43);border:1px solid #262B31;box-shadow:0 3px 0 #1B1F24;color:#fff}'
      + f(A) + '{border-radius:12px!important}'
      + f(D) + '{background:linear-gradient(180deg,#fff,#F3F5F7)!important;border:1px solid #C9CED6!important;box-shadow:0 3px 0 #C9CED6!important;color:#1E252C!important}'
      + f(N) + '{background:linear-gradient(180deg,#4A525C,#353B43)!important;border:1px solid #262B31!important;box-shadow:0 3px 0 #1B1F24!important;color:#fff!important}'
      + A + '.biz-form input:focus,' + A + '.biz-form select:focus,' + A + '.biz-form textarea:focus,' + A + '.panelbox input:focus,' + A + '.panelbox select:focus{border-color:#F68A00!important;outline:0!important}';
    (document.head || document.documentElement).appendChild(st); } catch (e) {}
})();

/* Étude photométrique : listes déroulantes de la page (Type de voie, Disposition, Niveau, Classes, Assistant…) — champ et chaque choix en bandeau 3D, choix actuel orange (2026-10-31) */
(function () { try { var st = document.createElement('style'), A = ':root:not(#z1):not(#z2):not(#z3):not(#z4) body ', D = ':root[data-theme="day"]:not(#z1):not(#z2):not(#z3):not(#z4) body ', N = ':root:not([data-theme="day"]):not(#z1):not(#z2):not(#z3):not(#z4) body ';
  st.textContent = A + '.etu-sb{border-radius:12px!important}'
    + D + '.etu-sb{background:linear-gradient(180deg,#fff,#E9ECEF)!important;border:1px solid #C9CED6!important;box-shadow:0 3px 0 #AEB5BF!important;color:#1E252C!important}'
    + N + '.etu-sb{background:linear-gradient(180deg,#4A525C,#353B43)!important;border:1px solid #262B31!important;box-shadow:0 3px 0 #1B1F24!important;color:#fff!important}'
    + A + '.etu-sb[aria-expanded=true],' + A + '.etu-sb:focus-visible{border-color:#F68A00!important}'
    + A + '.etu-sp{padding:8px!important;border-radius:14px!important;display:flex!important;flex-direction:column!important;gap:6px!important}'
    + A + '.etu-so{border-radius:11px!important;padding:9px 12px!important;margin:0!important;flex:none}'
    + A + '.etu-sg{color:#F68A00!important;font-weight:800!important;font-size:11px!important;letter-spacing:.08em;text-transform:uppercase;padding:8px 6px 2px!important;background:none!important}'
    + D + '.etu-sp{background:#EEF1F4!important;border:1px solid #D5DAE0!important;box-shadow:0 4px 0 #C9CED6,0 16px 36px rgba(30,37,44,.25)!important}'
    + D + '.etu-so{background:linear-gradient(180deg,#fff,#E9ECEF)!important;border:1px solid #C9CED6!important;box-shadow:0 3px 0 #AEB5BF!important;color:#1E252C!important}'
    + N + '.etu-sp{background:#2E343B!important;border:1px solid #262B31!important;box-shadow:0 4px 0 #1B1F24,0 16px 36px rgba(0,0,0,.5)!important}'
    + N + '.etu-so{background:linear-gradient(180deg,#4A525C,#353B43)!important;border:1px solid #262B31!important;box-shadow:0 3px 0 #1B1F24!important;color:#fff!important}'
    + A + '.etu-so.hl:not(.on){border-color:#F68A00!important}'
    + A + '.etu-so.on{background:#F68A00!important;border-color:#F68A00!important;box-shadow:0 3px 0 #C46A00!important;color:#111!important}';
  (document.head || document.documentElement).appendChild(st); } catch (e) {} })();

/* Pied de page (logo, Collections, Catalogues, Contact) dans un bandeau 3D avec contour orange — jour blanc, nuit graphite (2026-10-31) */
(function () { try { var st = document.createElement('style'), A = ':root:not(#z1):not(#z2):not(#z3) body ', D = ':root[data-theme="day"]:not(#z1):not(#z2):not(#z3) body ', N = ':root:not([data-theme="day"]):not(#z1):not(#z2):not(#z3) body ';
  st.textContent = A + 'footer{background:transparent!important;border-top:0!important;padding-left:clamp(10px,1.4vw,18px)!important;padding-right:clamp(10px,1.4vw,18px)!important}'
    + A + 'footer>.wrap{border:2px solid #F68A00!important;border-radius:18px!important;padding-top:22px!important;padding-bottom:18px!important}'
    + D + 'footer>.wrap{background:linear-gradient(180deg,#fff,#EEF1F4)!important;box-shadow:0 5px 0 #C46A00!important}'
    + N + 'footer>.wrap{background:linear-gradient(180deg,#4A525C,#353B43)!important;box-shadow:0 5px 0 #8A4F00!important}'
    + A + 'footer{padding-bottom:20px!important}';
  (document.head || document.documentElement).appendChild(st); } catch (e) {} })();

/* Nuit = jour pour les présentations visuelles (vitrine Produits, sections colorées de l'accueil) : on retire les surcharges « nuit » qui les grisaient (2026-10-31) */
(function () {
  var RX = /^:root:not\(\[data-theme="?day"?\]\)/, VIS = /\.v5|\.ld\b|\.ld-|\.hx|\.pz/;
  function clean() { [].forEach.call(document.styleSheets, function (sh) { var L; try { L = sh.cssRules; } catch (e) { return; } if (!L) return;
    for (var i = L.length - 1; i >= 0; i--) { var r = L[i]; if (r.selectorText && RX.test(r.selectorText) && VIS.test(r.selectorText)) { try { sh.deleteRule(i); } catch (e) {} } } }); }
  clean(); document.addEventListener('DOMContentLoaded', clean); window.addEventListener('load', clean); setTimeout(clean, 1500);
})();

/* CMS TALQ : menu latéral et pastilles du haut (DALI+ UDP, WireGuard, TALQ 2.7.1, IPv6, DALI-2 DT8) en boutons 3D comme la Gestion — jour blanc, nuit graphite, page ouverte orange (2026-10-31) */
(function () {
  var I = 'aside nav :is(button,a).w-full.rounded-lg', C = 'div.relative.rounded-md.cursor-pointer.px-2.py-1';
  var W = 'background:linear-gradient(180deg,#fff,#E9ECEF)!important;border:1px solid #C9CED6!important;box-shadow:0 3px 0 #AEB5BF!important;color:#1E252C!important',
      G = 'background:linear-gradient(180deg,#4A525C,#353B43)!important;border:1px solid #262B31!important;box-shadow:0 3px 0 #1B1F24!important;color:#fff!important',
      O = 'background:#F68A00!important;border:1px solid #F68A00!important;box-shadow:0 3px 0 #C46A00!important;color:#111!important';
  var CSS = 'html:not(#z1):not(#z2) ' + I + '{border-radius:12px!important;margin:0 0 7px!important;' + G.replace(/!important/g, '!important') + '}'
    + 'html.ds-day:not(#z1):not(#z2) ' + I + '{' + W + '}'
    + 'html:not(#z1):not(#z2) ' + I + '.bg-cyan-500\\/20,html.ds-day:not(#z1):not(#z2) ' + I + '.bg-cyan-500\\/20{' + O + '}'
    + 'html:not(#z1):not(#z2) ' + I + '.bg-cyan-500\\/20 *{color:#111!important;stroke:#111!important}'
    + 'html:not(#z1):not(#z2) ' + I + ' span{color:inherit!important}'
    + 'html:not(#z1):not(#z2) ' + I + ':active,html:not(#z1):not(#z2) ' + C + ':active{transform:translateY(2px)}'
    + 'html:not(#z1):not(#z2) ' + C + '{border-radius:10px!important;padding:5px 10px!important;margin:0 3px!important;' + G + '}'
    + 'html.ds-day:not(#z1):not(#z2) ' + C + '{' + W + '}'
    + 'html:not(#z1):not(#z2) ' + C + ' span{color:inherit!important}'
    + 'html:not(#z1):not(#z2) aside .ds-sec,html:not(#z1):not(#z2) aside nav>div>div:first-child{border-radius:12px!important}'
    + '#dslsLang{display:none!important}'
    + '@media (min-width:1024px){html:not(#z1):not(#z2):not(#z3) aside button.absolute.-right-3{top:66px!important;right:-50px!important;left:auto!important;width:40px!important;height:40px!important;border-radius:12px!important;background:linear-gradient(180deg,#FFA23A,#F68A00)!important;border:1px solid #C46A00!important;box-shadow:0 4px 0 #A65A00,0 8px 16px rgba(0,0,0,.18)!important;color:#111!important;display:flex!important;align-items:center!important;justify-content:center!important}'
    + 'html:not(#z1):not(#z2):not(#z3) aside button.absolute.-right-3 svg{width:20px!important;height:20px!important;stroke:#111!important;color:#111!important}'
    + 'html:not(#z1):not(#z2):not(#z3) aside button.absolute.-right-3:active{transform:translateY(3px);box-shadow:0 1px 0 #A65A00!important}'
    + 'html:not(#z1):not(#z2) main :has(> h1.text-3xl){padding-left:40px!important}' + 'html:not(#z1):not(#z2):not(#z3) aside p.ds-sec{display:flex!important;align-items:center!important;justify-content:space-between!important;gap:8px;border-radius:12px!important;padding:10px 12px!important;margin:4px 0 8px!important;font-size:12px!important;letter-spacing:.1em!important;cursor:pointer;background:linear-gradient(180deg,#4A525C,#353B43)!important;border:1px solid #262B31!important;box-shadow:0 3px 0 #1B1F24!important;color:#fff!important;-webkit-text-fill-color:#fff!important}' + 'html.ds-day:not(#z1):not(#z2):not(#z3) aside p.ds-sec{background:linear-gradient(180deg,#fff,#E9ECEF)!important;border:1px solid #C9CED6!important;box-shadow:0 3px 0 #AEB5BF!important;color:#1E252C!important;-webkit-text-fill-color:#1E252C!important}' + 'html:not(#z1):not(#z2):not(#z3) aside div:not(.ds-closed)>p.ds-sec{border-left:4px solid #F68A00!important}' + 'html:not(#z1):not(#z2):not(#z3) aside p.ds-sec:first-of-type,html:not(#z1):not(#z2):not(#z3) aside nav>div:first-child>p.ds-sec{padding-right:56px!important}' + 'html:not(#z1):not(#z2):not(#z3) aside p.ds-sec i{font-style:normal;color:#F68A00!important;-webkit-text-fill-color:#F68A00!important;font-size:11px}' + 'html:not(#z1):not(#z2):not(#z3) aside p.ds-sec:active{transform:translateY(2px)}' + 'html:not(#z1):not(#z2):not(#z3) main .ds-tbh{height:48px!important;min-height:0!important;overflow:hidden!important;margin-bottom:8px!important}html:not(#z1):not(#z2):not(#z3) main .ds-tbh>*{visibility:hidden!important}}'
    + 'html:not(#z1):not(#z2) ' + C + ' div.absolute.top-full,html:not(#z1):not(#z2) ' + C + ' div.absolute.top-full>div.absolute{background:linear-gradient(180deg,#4A525C,#353B43)!important;border:1px solid #262B31!important;box-shadow:0 4px 0 #1B1F24,0 10px 24px rgba(0,0,0,.3)!important;color:#fff!important}'
    + 'html.ds-day:not(#z1):not(#z2) ' + C + ' div.absolute.top-full,html.ds-day:not(#z1):not(#z2) ' + C + ' div.absolute.top-full>div.absolute{background:#fff!important;border:1px solid #C9CED6!important;box-shadow:0 4px 0 #AEB5BF,0 10px 24px rgba(30,37,44,.18)!important;color:#1E252C!important}'
    + 'html:not(#z1):not(#z2) ' + C + ' div.absolute.top-full{border-radius:12px!important;padding:8px 12px!important;font-weight:600!important}'
    + 'html:not(#z1):not(#z2) ' + C + ' div.absolute.top-full *{color:inherit!important}'
    + 'html:not(#z1):not(#z2) ' + C + ' div.absolute.top-full>div.absolute{border-width:0 0 0 0!important;box-shadow:none!important}';
  function run() { [].forEach.call(document.querySelectorAll('#dsPlat iframe'), function (f) { try { var d = f.contentDocument; if (!d || !d.head || !/^\/lidarmesh\//.test(f.contentWindow.location.pathname)) return; [].forEach.call(d.querySelectorAll('main h1.text-3xl'), function (h) { var p = h.parentElement; if (p) p.classList.toggle('ds-tbh', /^\s*Tableau de bord/i.test(h.textContent)); }); if (!d.getElementById('dsTg3d')) { var s = d.createElement('style'); s.id = 'dsTg3d'; s.textContent = CSS; d.head.appendChild(s); } } catch (e) {} }); }
  setInterval(run, 1200); if (window.__dsHook) __dsHook(run);
})();

/* Fiche produit (choix de la puissance + fiche technique) en bandeaux 3D — jour blanc, nuit graphite ; chaque ligne, puissance, liste, format et bouton en relief, valeurs à l'orange du logo (2026-10-31) */
(function () { try { var st = document.createElement('style'), A = ':root:not(#z1):not(#z2):not(#z3) body ', D = ':root[data-theme="day"]:not(#z1):not(#z2):not(#z3) body ', N = ':root:not([data-theme="day"]):not(#z1):not(#z2):not(#z3) body ',
    T = { d: ['linear-gradient(180deg,#fff,#E9ECEF)', '#C9CED6', '#AEB5BF', '#1E252C', '#5A636E', '#EEF1F4', '#D5DAE0', '#C9CED6'], n: ['linear-gradient(180deg,#4A525C,#353B43)', '#262B31', '#1B1F24', '#fff', '#C5CCD5', '#2E343B', '#262B31', '#1B1F24'] };
  function th(R, t) { var tile = '{background:' + t[0] + '!important;border:1px solid ' + t[1] + '!important;box-shadow:0 3px 0 ' + t[2] + '!important;color:' + t[3] + '!important}';
    return R + '.pw-ctl,' + R + '.pw-out{background:' + t[5] + '!important;background-image:none!important;border:2px solid #F68A00!important;box-shadow:0 5px 0 ' + (t === T.d ? '#C46A00' : '#8A4F00') + '!important;color:' + t[3] + '!important}'
      + [R + '.pw-hero>div', R + '#pw-dl>div', R + '.pw-chips button:not(.on)', R + '.pw-cb', R + '.pw-fmt button', R + '.pw-act .btn:not(.primary)', R + '.pw-big', R + '.pw-man', R + '.pw-top'].join(',') + tile
      + R + '.pw-l,' + R + '.pw-mm,' + R + '.pw-note,' + R + '.pw-hero span,' + R + '#pw-dl dt{color:' + t[4] + '!important}'
      + R + '.pw-big input,' + R + '.pw-big span,' + R + '.pw-cbi,' + R + '.pw-fmt b,' + R + '.pw-fmt small,' + R + '.pw-top span{color:' + t[3] + '!important;-webkit-text-fill-color:' + t[3] + '!important;background:transparent!important}'
      + R + '.pw-hero b,' + R + '#pw-dl dd,' + R + '#pw-ref{color:#F68A00!important;-webkit-text-fill-color:#F68A00!important}'
      + R + '.pw-cbl{background:' + t[5] + '!important;border:1px solid ' + t[6] + '!important;box-shadow:0 4px 0 ' + t[7] + ',0 14px 30px rgba(0,0,0,.25)!important}'; }
  st.textContent = th(D, T.d) + th(N, T.n)
    + A + '.pw-ctl,' + A + '.pw-out{border-radius:18px!important}'
    + A + '.pw-hero{gap:10px!important}' + A + '.pw-hero>div{border-radius:12px!important}'
    + A + '#pw-dl{row-gap:7px!important;column-gap:10px!important}' + A + '#pw-dl>div{border-radius:11px!important;padding:7px 11px!important;border-bottom-style:solid!important}'
    + A + '.pw-chips button,' + A + '.pw-cb,' + A + '.pw-fmt button,' + A + '.pw-act .btn,' + A + '.pw-man,' + A + '.pw-big,' + A + '.pw-top{border-radius:12px!important}'
    + A + '.pw-top{padding:8px 12px!important}' + A + '.pw-big{padding:4px 12px!important;display:inline-flex!important;width:auto!important}'
    + A + '.pw-chips button.on,' + A + '.pw-act .btn.primary{background:#F68A00!important;border:1px solid #F68A00!important;box-shadow:0 3px 0 #C46A00!important;color:#111!important}'
    + A + '.pw-chips button:active,' + A + '.pw-fmt button:active,' + A + '.pw-act .btn:active{transform:translateY(2px)}';
  (document.head || document.documentElement).appendChild(st); } catch (e) {} })();

/* Fiche produit : réglage de la puissance propre et professionnel — boutons − / + en 3D, sans flèches ni trait vert (2026-10-31) */
(function () {
  function setup() { var i = document.getElementById('pw-n'), big = i && i.closest('.pw-big'); if (!big || big.__pm) return; big.__pm = 1;
    function step(d) { var mn = +i.min || 0, mx = +i.max || 9999, v = Math.min(mx, Math.max(mn, (parseInt(i.value, 10) || mn) + d)); i.value = v; i.dispatchEvent(new Event('input', { bubbles: true })); i.dispatchEvent(new Event('change', { bubbles: true })); }
    function mk(t, d, lab) { var b = document.createElement('button'); b.type = 'button'; b.className = 'pw-pm'; b.textContent = t; b.setAttribute('aria-label', lab); var h = 0, r = 0;
      b.addEventListener('pointerdown', function (e) { e.preventDefault(); step(d); h = setTimeout(function () { r = setInterval(function () { step(d); }, 70); }, 380); });
      ['pointerup', 'pointerleave', 'pointercancel'].forEach(function (ev) { b.addEventListener(ev, function () { clearTimeout(h); clearInterval(r); }); });
      b.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); step(d); } }); return b; }
    big.insertBefore(mk('−', -1, 'Diminuer la puissance'), i); var unit = i.nextElementSibling; big.insertBefore(mk('+', 1, 'Augmenter la puissance'), unit ? unit.nextSibling : null); }
  setup(); document.addEventListener('DOMContentLoaded', setup); setTimeout(setup, 1200);
  try { var st = document.createElement('style'), A = ':root:not(#z1):not(#z2):not(#z3) body ', D = ':root[data-theme="day"]:not(#z1):not(#z2):not(#z3) body ', N = ':root:not([data-theme="day"]):not(#z1):not(#z2):not(#z3) body ';
    st.textContent = A + '#pw-n{border:0!important;border-bottom:0!important;box-shadow:none!important;background:transparent!important;-moz-appearance:textfield!important;appearance:textfield!important;text-align:center!important;outline:0!important}'
      + A + '#pw-n::-webkit-outer-spin-button,' + A + '#pw-n::-webkit-inner-spin-button{-webkit-appearance:none!important;margin:0!important;display:none!important}'
      + A + '.pw-big{align-items:center!important;gap:10px!important;padding:8px 12px!important}'
      + A + '.pw-pm{flex:none;width:46px;height:46px;border-radius:12px;font:800 26px/1 system-ui,sans-serif;cursor:pointer;display:flex;align-items:center;justify-content:center;padding:0;user-select:none;-webkit-user-select:none;touch-action:manipulation}'
      + A + '.pw-pm:active{transform:translateY(3px)}'
      + D + '.pw-pm{background:linear-gradient(180deg,#fff,#E9ECEF);border:1px solid #C9CED6;box-shadow:0 3px 0 #AEB5BF;color:#1E252C}'
      + N + '.pw-pm{background:linear-gradient(180deg,#535C66,#3D444D);border:1px solid #262B31;box-shadow:0 3px 0 #1B1F24;color:#fff}'
      + A + '.pw-pm:hover{border-color:#F68A00}';
    (document.head || document.documentElement).appendChild(st); } catch (e) {}
})();

/* Fiche produit : listes Température / Gradation / IRC — chaque choix en bandeau 3D lisible (le texte était blanc sur fond blanc en mode Jour) (2026-10-31) */
(function () { try { var st = document.createElement('style'), A = ':root:not(#z1):not(#z2):not(#z3) body ', D = ':root[data-theme="day"]:not(#z1):not(#z2):not(#z3) body ', N = ':root:not([data-theme="day"]):not(#z1):not(#z2):not(#z3) body ';
  st.textContent = A + '.pw-cbl{padding:8px!important;border-radius:14px!important;flex-direction:column;gap:6px}' + A + '.pw-cbl.open{display:flex!important}' + A + '.pw-cbl:not(.open){display:none!important}'
    + A + '.pw-cbo{border-radius:10px!important;padding:8px 12px!important;cursor:pointer}' + A + '.pw-cbo:active{transform:translateY(2px)}'
    + D + '.pw-cbo:not(.on){background:linear-gradient(180deg,#fff,#E9ECEF)!important;border:1px solid #C9CED6!important;box-shadow:0 3px 0 #AEB5BF!important;color:#1E252C!important;-webkit-text-fill-color:#1E252C!important}'
    + N + '.pw-cbo:not(.on){background:linear-gradient(180deg,#4A525C,#353B43)!important;border:1px solid #262B31!important;box-shadow:0 3px 0 #1B1F24!important;color:#fff!important;-webkit-text-fill-color:#fff!important}'
    + A + '.pw-cbo.on{background:#F68A00!important;border:1px solid #F68A00!important;box-shadow:0 3px 0 #C46A00!important;color:#111!important;-webkit-text-fill-color:#111!important}'
    + A + '.pw-cbo:not(.on):hover{border-color:#F68A00!important}';
  (document.head || document.documentElement).appendChild(st); } catch (e) {} })();

/* Vitesse : marquage par classes (au lieu de sélecteurs :has, coûteux sur les pages animées) (2026-10-31) */
(function () {
  function mark() { [].forEach.call(document.querySelectorAll('.sec-head'), function (s) { if (!s.__h1 && s.querySelector('h1.h1v')) { s.__h1 = 1; s.classList.add('ds-h1'); } }); rows(); }
  function rows() { [].forEach.call(document.querySelectorAll('.etu-tab tbody tr:not(.etu-sub):not(.ds-dr)'), function (r) { if (r.querySelector('td')) r.classList.add('ds-dr'); }); }
  if (document.readyState !== 'loading') mark(); else document.addEventListener('DOMContentLoaded', mark);
  var t = 0; function wire() { var o = document.querySelector('.etu-out'); if (!o || o.__dr) return; o.__dr = 1; rows(); new MutationObserver(function () { if (!t) t = requestAnimationFrame(function () { t = 0; rows(); }); }).observe(o, { childList: true, subtree: true }); }
  if (/etude-photometrique/.test(location.pathname)) { wire(); setTimeout(wire, 800); setTimeout(wire, 2500); }
})();

/* iPhone : barre du logo en bandeau 3D avec contour orange, comme sur PC (2026-10-31) */
(function () { try { var st = document.createElement('style'), A = ':root:not(#z1):not(#z2):not(#z3):not(#z4) body ';
  st.textContent = '@media (max-width:1080px){' + A + '.topbar{padding:6px 10px 8px!important;box-shadow:none!important;background:transparent!important}'
    + A + '.topbar>.wrap{border:2px solid #F68A00!important;border-radius:16px!important;padding-left:10px!important;padding-right:10px!important}'
    + ':root[data-theme="day"]:not(#z1):not(#z2):not(#z3):not(#z4) body .topbar>.wrap{background:linear-gradient(180deg,#fff,#E9ECEF)!important;box-shadow:0 4px 0 #C46A00!important}'
    + ':root:not([data-theme="day"]):not(#z1):not(#z2):not(#z3):not(#z4) body .topbar>.wrap{background:linear-gradient(180deg,#4A525C,#353B43)!important;box-shadow:0 4px 0 #8A4F00!important}}';
  (document.head || document.documentElement).appendChild(st); } catch (e) {} })();

/* CMS TALQ · Drivers à distance et simulateur NTC-ETM : réglage ETM tout en 3D (champs, flèches, Paliers/Pente, « Toute valeur », jauges, courbe)
   — jour blanc, nuit graphite, choix actif orange ; bouton « Tester ce réglage dans le simulateur » en vert comme le simulateur (2026-10-31) */
(function () {
  var P = 'html:not(#z1):not(#z2):not(#z3) body ', D = 'html.ds-day:not(#z1):not(#z2):not(#z3) body ',
    W = 'background:linear-gradient(180deg,#fff,#E9ECEF)!important;border:1px solid #C9CED6!important;box-shadow:0 3px 0 #AEB5BF!important;color:#1E252C!important',
    G = 'background:linear-gradient(180deg,#4A525C,#353B43)!important;border:1px solid #262B31!important;box-shadow:0 3px 0 #1B1F24!important;color:#fff!important',
    O = 'background:linear-gradient(180deg,#FFA23A,#F68A00)!important;border:1px solid #C46A00!important;box-shadow:0 3px 0 #C46A00!important;color:#111!important',
    V = 'background:linear-gradient(180deg,#5FD08F,#1F9D63)!important;border:1px solid #17804F!important;box-shadow:0 4px 0 #136B42!important;color:#fff!important';
  var CSS = P + '.etw .etw-in{' + G + ';border-radius:10px!important;min-height:34px;box-sizing:border-box}' + D + '.etw .etw-in{' + W + '}'
    + P + '.etw .etw-in:focus{border-color:#F68A00!important;box-shadow:0 3px 0 #C46A00!important}'
    + P + '.etw .etw-ar{gap:4px!important}' + P + '.etw .etw-ar button{' + G + ';color:#F68A00!important;border-radius:7px!important}' + D + '.etw .etw-ar button{' + W + ';color:#F68A00!important}'
    + P + '.etw .etw-ar button:active{' + O + ';transform:translateY(2px)}'
    + P + '.etw .etw-chip{' + G + ';border-radius:11px!important}' + D + '.etw .etw-chip{' + W + '}' + P + '.etw .etw-chip[aria-pressed=true]{' + O + '}' + P + '.etw .etw-chip:active{transform:translateY(2px)}'
    + P + '.etw .etw-seg{' + G + ';border-radius:12px!important;padding:4px!important;gap:4px!important}' + D + '.etw .etw-seg{' + W + '}'
    + P + '.etw .etw-seg button{border-radius:9px!important;color:inherit!important;opacity:.8}' + P + '.etw .etw-seg button[aria-pressed=true]{' + O + ';opacity:1}'
    + P + '.etw .etw-tube{background:linear-gradient(90deg,#20262D,#3A424C 50%,#20262D)!important;border:1px solid #262B31!important;box-shadow:inset 0 2px 6px rgba(0,0,0,.55),0 3px 0 #1B1F24!important}'
    + D + '.etw .etw-tube{background:linear-gradient(90deg,#D9DEE4,#fff 50%,#D9DEE4)!important;border:1px solid #C9CED6!important;box-shadow:inset 0 2px 6px rgba(30,37,44,.18),0 3px 0 #AEB5BF!important}'
    + P + '.etw .etw-fill{box-shadow:inset 6px 0 8px rgba(255,255,255,.35),inset -4px 0 6px rgba(0,0,0,.18)}'
    + P + '.etw .etw-knob{filter:drop-shadow(0 4px 0 #1B1F24) drop-shadow(0 8px 12px rgba(0,0,0,.35))}' + D + '.etw .etw-knob{filter:drop-shadow(0 4px 0 #AEB5BF) drop-shadow(0 8px 12px rgba(30,37,44,.2))}'
    + P + '.etw .etw-svg{border:1px solid #262B31!important;box-shadow:0 4px 0 #1B1F24!important;border-radius:14px!important}' + D + '.etw .etw-svg{border:1px solid #C9CED6!important;box-shadow:0 4px 0 #AEB5BF!important}'
    + P + '#etmSim{' + V + ';border-radius:12px!important;font-weight:800!important}' + P + '#etmSim:active{transform:translateY(3px);box-shadow:0 1px 0 #136B42!important}';
  function run() { [].forEach.call(document.querySelectorAll('#dsPlat iframe'), function (f) { try { var d = f.contentDocument; if (!d || !d.head || !/^\/lidarmesh\//.test(f.contentWindow.location.pathname)) return;
    if (!d.querySelector('.etw,#etmSim') || d.getElementById('dsEtw3d')) return; var s = d.createElement('style'); s.id = 'dsEtw3d'; s.textContent = CSS; d.head.appendChild(s); } catch (e) {} }); }
  setInterval(run, 800); if (window.__dsHook) __dsHook(run);
})();

/* CMS TALQ · Drivers à distance — modèle 11 « Atelier sombre » : titres de section en bandeau 3D, boutons et champs 3D (jour blanc, nuit graphite),
   tubes de verre (durée de vie, repli TALQ), luminaire qui éclaire dans sa couleur (DT8) ; corrige les boutons noirs illisibles en mode jour (2026-10-31) */
(function () {
  var A = 'html:not(#z1):not(#z2):not(#z3):not(#z4) body ', D = 'html.ds-day:not(#z1):not(#z2):not(#z3):not(#z4) body ',
    W = 'background:linear-gradient(180deg,#fff,#E9ECEF)!important;border:1px solid #C9CED6!important;box-shadow:0 3px 0 #AEB5BF!important;color:#1E252C!important',
    G = 'background:linear-gradient(180deg,#4A525C,#353B43)!important;border:1px solid #262B31!important;box-shadow:0 3px 0 #1B1F24!important;color:#fff!important',
    O = 'background:linear-gradient(180deg,#FFA23A,#F68A00)!important;border:1px solid #C46A00!important;box-shadow:0 3px 0 #C46A00!important;color:#111!important',
    TUBEN = 'background:linear-gradient(90deg,#20262D,#3A424C 50%,#20262D)!important;border:1px solid #262B31!important;box-shadow:inset 0 2px 6px rgba(0,0,0,.55),0 3px 0 #1B1F24!important',
    TUBED = 'background:linear-gradient(90deg,#D9DEE4,#fff 50%,#D9DEE4)!important;border:1px solid #C9CED6!important;box-shadow:inset 0 2px 6px rgba(30,37,44,.18),0 3px 0 #AEB5BF!important',
    B = ['.dc-seg button', '.dc-sp button', '.dc-chips button', '.tq-sw', '.tq-sp button', '.ct-sp button', '.tab', '#secs button', '.btn:not(.pri)'];
  function L(pre, list, suf) { return list.map(function (x) { return pre + x + (suf || ''); }).join(','); }
  var CSS =
    /* titres de section : bandeau 3D */
    A + 'fieldset.fs>legend{display:flex!important;align-items:center;gap:8px;width:100%;box-sizing:border-box;padding:9px 12px!important;margin:0 0 10px!important;border-radius:14px!important;font:700 17px/1.15 Rajdhani,system-ui,sans-serif!important;float:none;' + G + '}'
    + D + 'fieldset.fs>legend{' + W + '}'
    + A + 'fieldset.fs>legend::before{content:"";flex:none;width:6px;height:22px;border-radius:3px;background:#F68A00;box-shadow:0 2px 0 #C46A00}'
    /* boutons */
    + L(A, B) + '{border-radius:11px!important;' + G + '}' + L(D, B) + '{' + W + '}'
    + L(A, ['.dc-seg button[aria-pressed=true]', '.dc-chips button[aria-pressed=true]', '.tab.on', '#secs button.on', '#secs button[aria-current]', '.tq-sw[aria-pressed=true]']) + '{' + O + '}'
    + L(A, ['.dc-sp button', '.tq-sp button', '.ct-sp button']) + '{color:#F68A00!important}'
    + L(A, B, ':active') + '{transform:translateY(2px)}'
    + A + '.dc-seg{gap:6px!important;padding:5px!important;border-radius:13px!important;background:rgba(127,127,127,.12)!important;border:0!important}'
    + A + '.dc-chips{gap:6px!important}' + A + '.dc-chips button{padding:7px 11px!important;font-weight:800!important}'
    /* champs */
    + L(A, ['.in', '.dc-sp output', '.tq-sp output', '.ct-sp input']) + '{border-radius:11px!important;' + G + '}' + L(D, ['.in', '.dc-sp output', '.tq-sp output', '.ct-sp input']) + '{' + W + '}'
    + A + '.in::placeholder{color:inherit;opacity:.45}' + A + '.in:focus{outline:2px solid #F68A00!important;outline-offset:1px}'
    /* tubes de verre */
    + L(A, ['.ct-t', '.tq-t']) + '{border-radius:18px!important;' + TUBEN + '}' + L(D, ['.ct-t', '.tq-t']) + '{' + TUBED + '}'
    + L(A, ['.ct-f', '.tq-t .f']) + '{border-radius:15px!important;box-shadow:inset 6px 0 8px rgba(255,255,255,.35),inset -4px 0 6px rgba(0,0,0,.18)}'
    + L(A, ['.ct-b', '.tq-t .b']) + '{border-radius:8px!important;' + O + '}'
    + D + '.ct-tl{color:#5A636E!important}'
    /* résultats CLO et légende TALQ */
    + L(A, ['.ct-k>div', '.ct-big']) + '{border-radius:12px!important;padding:8px 10px!important;' + G + '}' + L(D, ['.ct-k>div', '.ct-big']) + '{' + W + '}'
    + L(A, ['.ct-k small', '.ct-big small', '.ct-big span']) + '{color:inherit!important;opacity:.75}'
    + L(D, ['.ct-k b[style*="7be3a3"]', '.ct-big b[style*="7be3a3"]']) + '{color:#1F9D63!important}' + D + '.ct-big>b:not([style]){color:#1E8FC9!important}'
    + D + '.ct-k b:not([style]){color:#1E252C!important}'
    + A + '.tq-net{border-radius:14px!important;border:1px solid #262B31!important;box-shadow:0 3px 0 #1B1F24!important}' + D + '.tq-net{border-color:#C9CED6!important;box-shadow:0 3px 0 #AEB5BF!important}'
    + A + '.tq-pill{border-radius:999px!important}'
    /* DT8 : luminaire qui éclaire dans sa couleur */
    + A + '.dc-lamp{position:relative;border-radius:16px!important;overflow:hidden;padding-top:44px!important;' + G + '}' + D + '.dc-lamp{background:linear-gradient(180deg,#3A424C,#262B31)!important;border:1px solid #C9CED6!important;box-shadow:0 4px 0 #AEB5BF!important}'
    + A + '.dc-lamp::before{content:"";position:absolute;left:50%;top:10px;width:96px;height:22px;margin-left:-48px;border-radius:6px 6px 14px 14px;background:linear-gradient(180deg,#8A939E,#4A525C);box-shadow:0 3px 0 #1B1F24;z-index:2}'
    + A + '.dc-lamp::after{content:"";position:absolute;left:50%;top:0;width:6px;height:12px;margin-left:-3px;background:#8A939E;z-index:2}'
    + A + '#dcLamp{display:block!important;margin:0 auto!important;border-radius:0!important;width:100%!important;max-width:220px!important;height:130px!important;clip-path:polygon(32% 0,68% 0,100% 100%,0 100%);-webkit-mask-image:linear-gradient(180deg,#000,rgba(0,0,0,.05));mask-image:linear-gradient(180deg,#000,rgba(0,0,0,.05));box-shadow:none!important}'
    + '@media (min-width:1024px){' + A + '#etmw .etw{display:grid!important;grid-template-columns:minmax(0,1.1fr) minmax(0,1fr)!important;grid-template-areas:"k c" "r c" "e c";column-gap:12px!important;row-gap:8px!important;align-items:start}'+ A + '#etmw .etw-kpi{grid-area:k!important;grid-column:auto!important;grid-row:auto!important;display:grid!important;grid-template-columns:repeat(2,minmax(0,1fr))!important;gap:8px!important;margin:0!important}'+ A + '#etmw .etw-row{grid-area:r!important;grid-column:auto!important;display:flex!important;flex-wrap:wrap;gap:8px!important;align-items:center;margin:0!important}' + A + '#etmw .etw-row #etmSim{margin:0!important;padding:8px 12px!important;font-size:13px!important}' + A + '#etmw .etw-err{grid-area:e!important;grid-column:auto!important;margin:0!important}'+ A + '#etmw .etw-chart{grid-area:c!important;grid-column:auto!important;grid-row:auto!important;margin:0!important;min-width:0}' + A + '#etmw .etw-svg{width:100%!important;height:auto!important;max-height:340px;display:block}' + A + '#etmw .etw-hint{font-size:11.5px!important;margin:4px 0 0!important;line-height:1.3}'+ A + '#etmw .etw-kt{padding:7px 8px!important;min-height:0!important;gap:7px!important}' + A + '#etmw .etw-kt .etw-in{font-size:21px!important}' + A + '#etmw .etw-ic{width:30px!important;height:30px!important;min-width:30px!important;font-size:12px!important}' + A + '#etmw .etw-ar button{width:26px!important;height:22px!important;min-height:0!important}' + A + '#etmw .etw-knob{width:42px!important;height:42px!important}}'
    + A + '.dc-lamp b,' + A + '.dc-lamp small{color:#fff!important;position:relative;z-index:2;text-shadow:0 1px 3px rgba(0,0,0,.5)}'
    + A + '.dc-bar{border-radius:15px!important;border:1px solid #C9CED6!important;box-shadow:0 3px 0 #AEB5BF!important}'
    + A + '#dcThumb{border-radius:7px!important;' + W + ';width:16px!important}'
    /* bloc Envoi : titre en bandeau, alerte rouge lisible, chaque opération en bandeau 3D, bouton orange en relief */
    + A + '#cfgSend{border-radius:16px!important}' + A + '#cfgSend>h2{display:flex;align-items:center;gap:8px;padding:9px 12px;margin:0;border-radius:14px;font:700 18px/1.15 Rajdhani,system-ui,sans-serif!important;' + G + '}' + D + '#cfgSend>h2{' + W + '}'
    + A + '#cfgSend>h2::before{content:"📤";font-size:17px}'
    + A + '#sum .res.bad{border-radius:12px!important;padding:10px 12px!important;font-weight:700!important;background:linear-gradient(180deg,#FFE7E5,#FBD3CF)!important;border:1px solid #E5484D!important;box-shadow:0 3px 0 #B4363A!important;color:#9B1C1F!important}'
    + 'html:not(.ds-day):not(#z1):not(#z2):not(#z3):not(#z4) body #sum .res.bad{background:linear-gradient(180deg,#5A2E31,#43252A)!important;border-color:#7A2B2F!important;box-shadow:0 3px 0 #2A1416!important;color:#FFC9C5!important}'
    + A + '#sum .hint{margin:10px 0 6px!important;font:700 11px "JetBrains Mono",ui-monospace,monospace!important;letter-spacing:.06em;text-transform:uppercase;opacity:.8}'
    + A + '#sum ul.ops{list-style:none!important;margin:0!important;padding:0!important;display:grid;gap:8px}'
    + A + '#sum ul.ops li{display:flex;gap:10px;align-items:center;padding:9px 12px;border-radius:12px;font-size:14px;line-height:1.35;' + G + '}' + D + '#sum ul.ops li{' + W + '}'
    + A + '#sum ul.ops li::before{content:"";flex:none;width:9px;height:9px;border-radius:50%;background:#F68A00;box-shadow:0 2px 0 #C46A00}'
    + A + '#send{border-radius:13px!important;font-weight:800!important;font-size:16px!important;' + O + '}' + A + '#send:active{transform:translateY(3px);box-shadow:0 1px 0 #C46A00!important}'
    + A + '#send:disabled{opacity:.55;filter:saturate(.6);cursor:not-allowed}'
    /* bouton vert du simulateur */
    + A + 'button.sim,' + A + '#etmSim{background:linear-gradient(180deg,#5FD08F,#1F9D63)!important;border:1px solid #17804F!important;box-shadow:0 4px 0 #136B42!important;color:#fff!important;border-radius:12px!important;font-weight:800!important}';
  function run() { [].forEach.call(document.querySelectorAll('#dsPlat iframe'), function (f) { try { var d = f.contentDocument; if (!d || !d.head || !/\/lidarmesh\/drivers(\.html)?\/?$/.test(f.contentWindow.location.pathname)) return;
    if (d.getElementById('dsDrv11')) return; var s = d.createElement('style'); s.id = 'dsDrv11'; s.textContent = CSS; d.head.appendChild(s); } catch (e) {} }); }
  setInterval(run, 800); if (window.__dsHook) __dsHook(run);
})();

/* CMS TALQ — toutes les pages : couleurs neutres et 3D partout (2026-10-31)
   · boutons et filtres sans couleur forte → bandeau 3D (blanc le jour, graphite la nuit) ; boutons orange gardés, avec relief
   · pastilles d'état néon (en ligne / hors ligne / avertissement…) → pastille 3D neutre avec point de couleur
   · champs, listes et zones de texte → 3D
   · tout texte peu lisible sur son fond (libellés blancs sur blanc, jaune pâle sur jaune…) est foncé le jour, éclairci la nuit */
(function () {
  var W = 'background:linear-gradient(180deg,#fff,#E9ECEF)!important;border:1px solid #C9CED6!important;box-shadow:0 3px 0 #AEB5BF!important;color:#1E252C!important;-webkit-text-fill-color:#1E252C!important',
    G = 'background:linear-gradient(180deg,#4A525C,#353B43)!important;border:1px solid #262B31!important;box-shadow:0 3px 0 #1B1F24!important;color:#fff!important;-webkit-text-fill-color:#fff!important',
    A = 'html:not(#z1):not(#z2):not(#z3):not(#z4) ', D = 'html.ds-day:not(#z1):not(#z2):not(#z3):not(#z4) ';
  var CSS = A + '.ds3b{' + G + ';border-radius:12px!important;backdrop-filter:none!important;-webkit-backdrop-filter:none!important;text-shadow:none!important}' + D + '.ds3b{' + W + '}'
    + A + '.ds3b:active,' + A + '.ds3p:active{transform:translateY(2px)}'
    + A + '.ds3b *{color:inherit!important;-webkit-text-fill-color:inherit!important}' + A + '.ds3b svg{stroke:currentColor}'
    + A + '.ds3p{box-shadow:0 3px 0 rgba(0,0,0,.28)!important;border-radius:12px!important}'
    + A + '.ds3pill{' + G + ';border-radius:999px!important;display:inline-flex!important;align-items:center;gap:7px;white-space:nowrap!important;backdrop-filter:none!important;text-shadow:none!important;filter:none!important}' + D + '.ds3pill{' + W + '}'
    + A + '.ds3pill::before{content:"";flex:none;width:10px;height:10px;border-radius:50%;background:var(--dot,#1F9D63);box-shadow:0 0 0 2px rgba(255,255,255,.6),0 2px 0 rgba(0,0,0,.25)}'
    + A + '.ds3pill *{color:inherit!important}'
    + A + '.ds3in{' + G + ';border-radius:12px!important}' + D + '.ds3in{' + W + '}' + A + '.ds3in::placeholder{color:inherit!important;-webkit-text-fill-color:currentColor!important;opacity:.45}'
    + A + '.ds3in:focus{outline:2px solid #F68A00!important;outline-offset:1px}'
    + A + '.ds3warn{background:linear-gradient(180deg,#FFF3D6,#FFE6B3)!important;border:1px solid #E0A100!important;box-shadow:0 3px 0 #B98500!important;border-radius:12px!important}'
    /* bouton « ← Tableau de bord » des pages CMS TALQ : orange en relief */
    + A + 'a.lnk[href="/lidarmesh/"]{display:inline-flex!important;align-items:center;gap:6px;padding:9px 16px!important;border-radius:12px!important;font-weight:800!important;text-decoration:none!important;background:linear-gradient(180deg,#FFA23A,#F68A00)!important;border:1px solid #C46A00!important;box-shadow:0 4px 0 #C46A00!important;color:#111!important;-webkit-text-fill-color:#111!important}'
    + A + 'a.lnk[href="/lidarmesh/"]:active{transform:translateY(3px);box-shadow:0 1px 0 #C46A00!important}'
    /* zones noires fixes (carte des techniciens, fonds #080810 / #050508) : neutres en 3D, claires le jour */
    + A + 'main div[style*="rgb(8, 8, 16)"]{background:linear-gradient(rgba(127,127,127,.08) 1px,transparent 1px) 0 0/24px 24px,linear-gradient(90deg,rgba(127,127,127,.08) 1px,transparent 1px) 0 0/24px 24px,linear-gradient(180deg,#3A424C,#2B3036)!important;border:1px solid #262B31!important;box-shadow:0 4px 0 #1B1F24!important;border-radius:16px!important}'
    + D + 'main div[style*="rgb(8, 8, 16)"]{background:linear-gradient(rgba(30,37,44,.06) 1px,transparent 1px) 0 0/24px 24px,linear-gradient(90deg,rgba(30,37,44,.06) 1px,transparent 1px) 0 0/24px 24px,linear-gradient(180deg,#fff,#E9ECEF)!important;border:1px solid #C9CED6!important;box-shadow:0 4px 0 #AEB5BF!important}'
    + D + 'main div[style*="rgb(8, 8, 16)"] p,' + D + 'main div[style*="rgb(8, 8, 16)"] .absolute.bottom-3{color:#5A636E!important;background:transparent!important}'
    + A + 'main div[style*="rgb(8, 8, 16)"]:has(> .absolute.inset-0.flex.items-center){height:180px!important}'
    + 'html:not(.ds-day):not(#z1):not(#z2):not(#z3):not(#z4) .ds3warn{background:linear-gradient(180deg,#5A4A22,#43381B)!important;border-color:#7A6320!important;box-shadow:0 3px 0 #2A220E!important}';
  function rgb(s) { var m = /rgba?\(([^)]+)\)/.exec(s || ''); if (!m) return null; var p = m[1].split(',').map(parseFloat); return [p[0], p[1], p[2], p.length > 3 ? p[3] : 1]; }
  function lum(c) { var a = c.slice(0, 3).map(function (v) { v /= 255; return v <= .03928 ? v / 12.92 : Math.pow((v + .055) / 1.055, 2.4); }); return .2126 * a[0] + .7152 * a[1] + .0722 * a[2]; }
  function sat(c) { var mx = Math.max(c[0], c[1], c[2]), mn = Math.min(c[0], c[1], c[2]); return mx ? (mx - mn) / mx : 0; }
  function ratio(a, b) { var x = lum(a), y = lum(b); return (Math.max(x, y) + .05) / (Math.min(x, y) + .05); }
  function bgOf(w, el, day) { for (var e = el; e && e.nodeType === 1; e = e.parentElement) { var s = w.getComputedStyle(e), c = rgb(s.backgroundColor); if (c && c[3] > .5) return c; if (s.backgroundImage && s.backgroundImage !== 'none' && /gradient/.test(s.backgroundImage)) { var g = rgb(s.backgroundImage); if (g && g[3] > .5) return g; } } return day ? [238, 241, 244, 1] : [43, 48, 54, 1]; }
  var SKIP = 'svg,canvas,.leaflet-container,.etw,aside nav,#dslsLang,.dsChem,.dsCell,.dsV7c,[class*="recharts"]';
  function pass(d, w) { var day = d.documentElement.classList.contains('ds-day'), key = day ? 'd' : 'n', main = d.querySelector('main') || d.body; if (!main) return;
    /* champs */
    [].forEach.call(main.querySelectorAll('input:not([type=checkbox]):not([type=radio]):not([type=range]):not([type=color]):not([type=file]):not(.ds3in),select:not(.ds3in),textarea:not(.ds3in)'), function (i) { if (!i.closest(SKIP) && !i.closest('.etw-kt')) i.classList.add('ds3in'); });
    /* boutons et pastilles */
    [].forEach.call(main.querySelectorAll('button,a[role=button],[class*="rounded-full"],[class*="rounded-lg"][class*="px-"]'), function (b) {
      if (b.__ds3 === key || b.closest(SKIP) || b.closest('.ds3b,.ds3pill')) return;
      var s = w.getComputedStyle(b), bg = rgb(s.backgroundColor), gi = s.backgroundImage && /gradient/.test(s.backgroundImage) ? rgb(s.backgroundImage) : null, c = gi || bg, isBtn = b.tagName === 'BUTTON' || b.getAttribute('role') === 'button';
      var txt = (b.textContent || '').trim(), r = b.getBoundingClientRect(); if (!r.width) return; b.__ds3 = key; if (r.height > 140 || r.width > 520 || txt.length > 60) return;
      if (c && c[3] > .35 && sat(c) > .45) { var orange = Math.abs(c[0] - 246) < 40 && Math.abs(c[1] - 138) < 50 && c[2] < 80;
        if (orange && isBtn) { b.classList.add('ds3p'); return; }
        if (!isBtn && /\d/.test(txt) && txt.length < 40) { b.style.setProperty('--dot', 'rgb(' + c.slice(0, 3).join(',') + ')'); b.classList.add('ds3pill'); return; }
        if (isBtn) { b.classList.add('ds3p'); return; } return; }
      if (isBtn && b.children.length < 8) b.classList.add('ds3b'); });
    /* jour : grands fonds presque noirs restés dans une page → gris clair du site */
    if (day) [].forEach.call([main].concat([].slice.call(main.querySelectorAll('div,section'))), function (e) { if (e.__ds3k === key || e.closest(SKIP) || e.matches('[style*="rgb(8, 8, 16)"]')) return; e.__ds3k = key; var r = e.getBoundingClientRect(); if (r.width < 600 || r.height < 300) return;
      var c = rgb(w.getComputedStyle(e).backgroundColor); if (c && c[3] > .8 && lum(c) < .02) { e.style.setProperty('background', '#EEF1F4', 'important'); e.__ds3bg = 1; } });
    else [].forEach.call(main.querySelectorAll('div,section'), function (e) { if (e.__ds3bg) { e.style.removeProperty('background'); e.__ds3bg = 0; e.__ds3k = 0; } });
    /* bandeaux d'avertissement pâles */
    [].forEach.call(main.querySelectorAll('div,p'), function (e) { if (e.__ds3w === key || e.closest(SKIP)) return; e.__ds3w = key; var s = w.getComputedStyle(e), c = rgb(s.backgroundColor), bc = rgb(s.borderTopColor);
      if (c && c[3] > .03 && c[3] < .6 && bc && sat(bc) > .5 && bc[0] > 180 && bc[1] > 130 && bc[2] < 120 && parseFloat(s.borderTopWidth) > 0 && (e.textContent || '').trim().length > 20 && e.children.length < 6) e.classList.add('ds3warn'); });
    /* texte peu lisible */
    var tw = d.createTreeWalker(main, 4, null), n, seen = new Set();
    while ((n = tw.nextNode())) { var el = n.parentElement; if (!el || seen.has(el) || !n.nodeValue.trim()) continue; seen.add(el); if (el.__ds3t === key || el.closest(SKIP)) continue; el.__ds3t = key;
      var cs = w.getComputedStyle(el), fc = rgb(cs.color); if (!fc) continue; var op = parseFloat(cs.opacity); var bk = bgOf(w, el, day); if (ratio(fc, bk) >= 3 && fc[3] > .45) continue;
      var dark = lum(bk) > .35, col; /* 2026-11-06 : jamais de texte clair en mode jour (ni foncé la nuit) — évite le texte invisible pendant le changement Jour/Nuit */ if (dark !== day) continue; if (dark) col = sat(fc) > .35 ? 'rgb(' + fc.slice(0, 3).map(function (v) { return Math.round(v * .45); }).join(',') + ')' : (/label|small/i.test(el.tagName) || parseFloat(cs.fontSize) < 14 ? '#5A636E' : '#1E252C');
      else col = sat(fc) > .35 ? 'rgb(' + fc.slice(0, 3).map(function (v) { return Math.round(v + (255 - v) * .55); }).join(',') + ')' : '#E5E9EE';
      el.style.setProperty('color', col, 'important'); el.style.setProperty('-webkit-text-fill-color', col, 'important'); if (op < .6) el.style.setProperty('opacity', '1', 'important'); } }
  function run() { [].forEach.call(document.querySelectorAll('#dsPlat iframe'), function (f) { try { var d = f.contentDocument, w = f.contentWindow; if (!d || !d.body || !/^\/lidarmesh\//.test(w.location.pathname)) return;
    if (!d.getElementById('dsTgAll')) { var s = d.createElement('style'); s.id = 'dsTgAll'; s.textContent = CSS; d.head.appendChild(s); }
    var k = d.documentElement.classList.contains('ds-day') ? 'd' : 'n'; if (w.__ds3k !== k) { w.__ds3k = k; [].forEach.call(d.querySelectorAll('[style*="-webkit-text-fill-color"]'), function (e) { if (e.__ds3t) { e.style.removeProperty('color'); e.style.removeProperty('-webkit-text-fill-color'); } }); }
    if (!w.__ds3mo) { w.__ds3mo = 1; var t = null; new w.MutationObserver(function () { clearTimeout(t); t = setTimeout(function () { try { pass(d, w); } catch (e) {} }, 250); }).observe(d.body, { childList: true, subtree: true }); }
    pass(d, w); } catch (e) {} }); }
  setInterval(run, 1500); if (window.__dsHook) __dsHook(run);
})();

/* CMS TALQ PC : la barre du haut (DALI+, WireGuard, TALQ…) commence juste au bord du menu, sans bande vide à gauche ;
   menu « Mixte réseau + solaire » et ses choix en 3D (2026-11-01) */
(function () {
  var W = 'background:linear-gradient(180deg,#fff,#E9ECEF)!important;border:1px solid #C9CED6!important;box-shadow:0 3px 0 #AEB5BF!important;color:#1E252C!important',
    G = 'background:linear-gradient(180deg,#4A525C,#353B43)!important;border:1px solid #262B31!important;box-shadow:0 3px 0 #1B1F24!important;color:#fff!important',
    O = 'background:linear-gradient(180deg,#FFA23A,#F68A00)!important;border:1px solid #C46A00!important;box-shadow:0 3px 0 #C46A00!important;color:#111!important',
    A = 'html:not(#z1):not(#z2):not(#z3):not(#z4) ', D = 'html.ds-day:not(#z1):not(#z2):not(#z3):not(#z4) ';
  var CSS = A + '#ds-mode{' + G + ';border-radius:12px!important;padding:8px 12px!important;font-weight:700!important}' + D + '#ds-mode{' + W + '}' + A + '#ds-mode i{color:#F68A00!important}'
    + A + '.ds-modemenu{background:linear-gradient(180deg,#3A424C,#2B3036)!important;border:2px solid #F68A00!important;box-shadow:0 4px 0 #C46A00,0 14px 30px rgba(0,0,0,.45)!important;border-radius:14px!important;padding:8px!important}' + A + '.ds-modemenu:not([hidden]){display:grid!important;gap:7px}' + A + '.ds-modemenu[hidden]{display:none!important}'
    + D + '.ds-modemenu{background:#EEF1F4!important;box-shadow:0 4px 0 #C46A00,0 14px 30px rgba(30,37,44,.22)!important}'
    + A + '.ds-modemenu li{' + G + ';border-radius:11px!important;padding:10px 14px!important;font-weight:700!important;font-size:14px!important}' + D + '.ds-modemenu li{' + W + '}'
    + A + '.ds-modemenu li:hover{filter:brightness(1.06)}' + A + '.ds-modemenu li.on{' + O + '}' + A + '.ds-modemenu li:active{transform:translateY(2px)}'
    + '@media (min-width:1024px){' + A + 'aside:not(.w-16):not([class*="w-[72px]"]):not([class*="-left-full"]){width:238px!important;min-width:0!important;max-width:238px!important}' + A + 'aside nav :is(button,a).w-full.rounded-lg{font-size:12.5px!important;letter-spacing:-.01em}' + A + 'header.fixed.top-0>div{padding-left:10px!important}' + A + 'header.fixed.top-0>div>*:first-child:empty{display:none!important}}';
  function run() { [].forEach.call(document.querySelectorAll('#dsPlat iframe'), function (f) { try { var d = f.contentDocument, w = f.contentWindow; if (!d || !d.body || !/^\/lidarmesh\//.test(w.location.pathname)) return;
    if (!d.getElementById('dsTgBar')) { var s = d.createElement('style'); s.id = 'dsTgBar'; s.textContent = CSS; d.head.appendChild(s); }
    if (w.innerWidth < 1024) return; var as = d.querySelector('aside'), hd = d.querySelector('header.fixed.top-0'); if (!as || !hd) return;
    var r = as.getBoundingClientRect(), rt = d.documentElement.getAttribute('dir') === 'rtl', L = Math.max(0, Math.round(rt ? w.innerWidth - r.left : r.right)), K = (rt ? 'R' : 'L') + L; /* 2026-11-07 : en arabe (droite à gauche) le menu est à droite, la barre et le contenu se décalent depuis la droite */ if (r.width && hd.__dsL !== K) { hd.__dsL = K; hd.style.setProperty(rt ? 'right' : 'left', L + 'px', 'important'); hd.style.setProperty(rt ? 'left' : 'right', '0px', 'important'); } var mn = d.querySelector('main'); if (mn && r.width && !d.documentElement.classList.contains('ds-rail')) { var ML = (rt ? 'R' : 'L') + (L + 6); if (mn.__dsML !== ML) { mn.__dsML = ML; mn.style.setProperty(rt ? 'margin-right' : 'margin-left', (L + 6) + 'px', 'important'); mn.style.setProperty(rt ? 'margin-left' : 'margin-right', '0px', 'important'); mn.style.setProperty(rt ? 'padding-right' : 'padding-left', '14px', 'important'); mn.style.removeProperty(rt ? 'padding-left' : 'padding-right'); } } else if (mn && mn.__dsML) { mn.__dsML = 0; ['margin-left', 'margin-right', 'padding-left', 'padding-right'].forEach(function (p) { mn.style.removeProperty(p); }); }
    var sp = d.querySelector('div.relative.rounded-md.cursor-pointer'), cb = sp && sp.parentElement && sp.parentElement.parentElement; if (cb && cb !== hd.firstElementChild) cb.style.setProperty('padding-left', '0px', 'important'); } catch (e) {} }); }
  setInterval(run, 600); if (window.__dsHook) __dsHook(run);
})();

/* Drivers à distance (PC) : chaque section et le simulateur se réduisent automatiquement pour tenir dans l'écran, sans glisser (2026-11-01) */
(function () {
  var MINZ = .7;
  function fitBox(box, kids, fixed) { var z = box.__dsFz || 1, ch = box.clientHeight, sh = box.scrollHeight; if (!ch || !sh) return;
    var nat = (sh - fixed) / z, nz = Math.max(MINZ, Math.min(1, (ch - fixed - 2) / nat)); if (Math.abs(nz - z) < .012) return; box.__dsFz = nz;
    kids.forEach(function (k) { if (nz >= .999) k.style.removeProperty('zoom'); else k.style.setProperty('zoom', nz.toFixed(3), 'important'); }); }
  function run() { [].forEach.call(document.querySelectorAll('#dsPlat iframe'), function (f) { try { var d = f.contentDocument, w = f.contentWindow; if (!d || !d.body || !/^\/lidarmesh\/(drivers|etm-simulateur)/.test(w.location.pathname)) return;
    if (w.innerWidth < 1024) return;
    if (/etm-simulateur/.test(w.location.pathname) && !d.documentElement.classList.contains('embed')) { if (!d.getElementById('dsSimFit')) { var st0 = d.createElement('style'); st0.id = 'dsSimFit'; st0.textContent = '#cv1{aspect-ratio:auto!important;height:40vh!important}#cv2{aspect-ratio:auto!important;height:22vh!important}.side .etw-kpi{gap:6px!important}.side .etw-kt{padding:6px!important;gap:5px!important;min-height:0!important}.side .etw-ic{width:24px!important;height:24px!important;min-width:24px!important;font-size:11px!important}.side .etw-ar{gap:2px!important}.side .etw-ar button{width:22px!important;height:19px!important;min-height:0!important;font-size:10px!important}.side .etw-kt .etw-in{font-size:18px!important}.side .etw-kl{font-size:9px!important;white-space:nowrap}.side .etw-knob{width:34px!important;height:34px!important}'; d.head.appendChild(st0); } var z0 = d.body.__dsFz || 1, nat0 = d.documentElement.scrollHeight / z0, nz0 = Math.max(.6, Math.min(1, (w.innerHeight - 4) / nat0)); if (Math.abs(nz0 - z0) >= .012) { d.body.__dsFz = nz0; if (nz0 >= .999) d.body.style.removeProperty('zoom'); else d.body.style.setProperty('zoom', nz0.toFixed(3), 'important'); } return; }
    var fs = d.querySelector('fieldset.fs.cur'); if (fs && fs.offsetHeight) { var lg = fs.querySelector(':scope>legend'), kids = [].filter.call(fs.children, function (k) { return k.tagName !== 'LEGEND'; }); fitBox(fs, kids, (lg ? lg.offsetHeight : 0) + 26); }
    var sf = d.getElementById('simFrame'); if (sf && sf.offsetHeight) { var sd = sf.contentDocument; if (sd && sd.body) { if (!sd.getElementById('dsSimFit')) { var st = sd.createElement('style'); st.id = 'dsSimFit'; st.textContent = 'html.embed #cv1{aspect-ratio:auto!important;height:44vh!important}html.embed #cv2{aspect-ratio:auto!important;height:24vh!important}'; sd.head.appendChild(st); } var de = sd.documentElement, z = sd.body.__dsFz || 1, nat = de.scrollHeight / z, nz = Math.max(MINZ, Math.min(1, (sf.clientHeight - 2) / nat));
      if (Math.abs(nz - z) >= .012) { sd.body.__dsFz = nz; if (nz >= .999) sd.body.style.removeProperty('zoom'); else sd.body.style.setProperty('zoom', nz.toFixed(3), 'important'); } } }
  } catch (e) {} }); }
  setInterval(run, 700); if (window.__dsHook) __dsHook(run);
})();

/* CMS TALQ : bulle « à quoi sert » sur chaque bouton du menu latéral (survol, focus ou clic), menu ouvert ou replié (2026-11-01) */
(function () {
  var T = {
    'Tableau de bord': 'Vue d’ensemble : luminaires en ligne, consommation, alertes et économies du jour.',
    'Inventaire de l’existant': 'Relevé des lampadaires actuels (type, puissance, état) avant rénovation, pour chiffrer le projet.',
    'Installations': 'Liste et carte des installations (sites) avec leurs luminaires, passerelles et état.',
    'Fiches luminaires': 'Fiche de chaque luminaire : modèle, puissance, driver, position GPS, historique.',
    'Mise en service': 'Assistant pour mettre en service un luminaire ou une passerelle sur le terrain.',
    'Mise en service Zhaga': 'Programmer le driver par NFC ou Bluetooth (Zhaga Book 18 / 20) : courant, gradation, ETM.',
    'Zero-Touch': 'Mise en service sans contact : la passerelle se déclare toute seule par Bluetooth (position, Wi-Fi).',
    'Tournée du technicien': 'Itinéraire du jour du technicien avec les interventions à faire, dans l’ordre.',
    'Maintenance prédictive': 'Prévoit les pannes (driver, LED, batterie) à partir des mesures, avant qu’elles arrivent.',
    'Rapport mensuel': 'Rapport du mois : énergie, pannes, interventions et économies, prêt à envoyer.',
    'Sites': 'Gestion des sites (communes, quartiers) et de leurs paramètres.',
    'Alertes': 'Alarmes en cours : lampe en panne, surchauffe, coupure, passerelle hors ligne.',
    'Énergie': 'Consommation et économies d’énergie par site, par jour et par mois.',
    'Photovoltaïque MPPT': 'Production solaire, état du chargeur MPPT et des panneaux.',
    'BMS 16S': 'Batteries : tension des cellules, chimie, équilibrage et température.',
    'DALI-2 DT8': 'Commande des drivers DALI-2 : niveau, couleur (blanc chaud / froid), groupes et scènes.',
    'TALQ 2.7.1': 'Échanges au standard TALQ 2.7.1 entre la plateforme et les passerelles.',
    'Mise à jour OTA': 'Mise à jour à distance du logiciel des passerelles et des contrôleurs.',
    'Maintenance': 'Planning d’entretien et historique des interventions.',
    'Tickets SAV': 'Demandes de service après-vente : ouverture, suivi et clôture.',
    'Rapports': 'Rapports à générer et télécharger (PDF / Excel).',
    'Enregistrement appareils': 'Ajouter une passerelle ou un appareil à la plateforme (identité, clés, site).',
    'Checklist terrain': 'Liste des contrôles à cocher sur place pendant l’installation.',
    'Rapport d\'intervention': 'Compte rendu d’une intervention : photos, mesures, signature.',
    'Techniciens GPS': 'Position des techniciens sur la carte en temps réel.',
    'Jumeau Numérique': 'Copie virtuelle de l’installation pour simuler et tester avant d’agir.',
    'IA neuronale': 'Analyse par intelligence artificielle : anomalies, prévisions, conseils de réglage.',
    'Carte de chaleur': 'Carte des zones par consommation, pannes ou fréquentation.',
    'Météo & dimming': 'Ajuste l’éclairage selon la météo, le lever et le coucher du soleil.',
    'Zones intelligentes': 'Zones avec réglages propres (horaires, détection de présence, niveau).',
    'Comparaison': 'Compare l’avant / après rénovation ou plusieurs sites entre eux.',
    'Carbone': 'CO₂ évité grâce aux économies d’énergie.',
    'Crédits carbone': 'Calcul et suivi des crédits carbone valorisables.',
    'Énergie V2G': 'Véhicules électriques : recharge et revente d’énergie au réseau (OCPP 2.0.1).',
    'Suivi SLA': 'Respect des délais d’intervention et de disponibilité prévus au contrat.',
    'Rapport exécutif': 'Synthèse courte pour élus et direction : chiffres clés et tendances.',
    'Devis': 'Préparer un devis à partir de l’inventaire et des produits.',
    'Calculateur d\'économies': 'Calcule les économies d’énergie et d’argent d’un projet de rénovation.',
    'Retour sur investissement': 'Durée de remboursement du projet et gains sur plusieurs années.',
    'Facturation': 'Abonnements, factures et paiements.',
    'Brochure': 'Brochure commerciale de la plateforme à télécharger.',
    'Présentation': 'Présentation à montrer à un client ou à une commune.',
    'Visite guidée': 'Visite pas à pas des fonctions de la plateforme.',
    'Contact & démo': 'Demander une démonstration ou contacter D-SLS.',
    'Profil': 'Votre compte : nom, e-mail, langue, mot de passe.',
    'Paramètres': 'Réglages généraux de la plateforme.',
    'Accès & rôles': 'Qui peut voir et modifier quoi (administrateur, technicien, commune…).',
    'SSO / SAML': 'Connexion avec le compte de l’entreprise ou de la commune (authentification unique).',
    'API & SDK': 'Accès programmatique pour relier d’autres logiciels.',
    'Webhooks': 'Envoi automatique d’événements (alarmes, mesures) vers un autre système.',
    'Rapports automatiques': 'Rapports envoyés automatiquement chaque jour, semaine ou mois.',
    'Mode hors ligne': 'Travailler sans réseau sur le terrain ; envoi à la reconnexion.',
    'Marque blanche': 'Personnaliser la plateforme avec le logo et les couleurs d’un client.',
    'Certifications': 'Certificats et conformités (CE, ENEC, TALQ…) des produits.',
    'Centre de contrôle': 'Grand écran de supervision en temps réel de tout le parc.',
    'Mode kiosque': 'Affichage plein écran pour un écran public ou une salle de contrôle.',
    'Journal des versions': 'Nouveautés et corrections de chaque version.',
    'Drivers à distance': 'Régler les drivers à distance (gradation, ETM, OTC, CLO, couleur, TALQ) et tester dans le simulateur.',
    'Éclairage circadien': 'Couleur et niveau qui suivent le soleil (HCL) pour le confort et la santé.',
    'Simulateur ETM': 'Banc d’essai virtuel : simule la température du module LED et la baisse de courant.'
  };
  function key(b) { var s = (b.getAttribute('data-tip') || b.textContent || '').replace(/\d+$/, '').trim(); if (!s) s = b.getAttribute('aria-label') || b.getAttribute('title') || ''; return s.trim(); }
  var CSS = '#dsTip{position:fixed;z-index:2147483000;max-width:280px;padding:9px 12px;border-radius:12px;background:linear-gradient(180deg,#4A525C,#353B43);border:2px solid #F68A00;box-shadow:0 4px 0 #C46A00,0 12px 26px rgba(0,0,0,.35);color:#fff;font:600 13px/1.35 system-ui,-apple-system,"Segoe UI",sans-serif;pointer-events:none;opacity:0;transform:translateX(-4px);transition:opacity .12s,transform .12s}'
    + '#dsTip.on{opacity:1;transform:none}#dsTip b{display:block;font-size:14px;margin-bottom:3px;color:#FFB04A}'
    + 'html.ds-day #dsTip{background:linear-gradient(180deg,#fff,#EEF1F4);color:#1E252C;box-shadow:0 4px 0 #C46A00,0 12px 26px rgba(30,37,44,.2)}html.ds-day #dsTip b{color:#B25F00}'
    + 'html.dsTipOn .ds-tip{display:none!important}';
  function setup(d, w) { if (d.__dsTip) return; d.__dsTip = 1; var s = d.createElement('style'); s.textContent = CSS; d.head.appendChild(s);
    var tip = d.createElement('div'); tip.id = 'dsTip'; tip.setAttribute('role', 'tooltip'); d.body.appendChild(tip); var hideT = 0, cur = null;
    function show(b, ms) { if (w.innerWidth <= 900 || (w.matchMedia && w.matchMedia('(hover: none)').matches)) return; /* iPhone : pas de bulle, elle cachait le menu (2026-11-02) */ var k = key(b), txt = T[k]; if (!k) return; if (!txt) { var rail = d.documentElement.classList.contains('ds-rail'); if (!rail) return; }
      tip.innerHTML = ''; var h = d.createElement('b'); h.textContent = k; tip.appendChild(h); if (txt) tip.appendChild(d.createTextNode(txt));
      var r = b.getBoundingClientRect(); tip.classList.add('on'); d.documentElement.classList.add('dsTipOn'); var th = tip.offsetHeight, top = Math.max(6, Math.min(w.innerHeight - th - 6, r.top + r.height / 2 - th / 2));
      var lf = r.right + 10; if (lf + 290 > w.innerWidth) { lf = Math.max(6, Math.min(r.left, w.innerWidth - 290)); top = Math.min(w.innerHeight - th - 6, r.bottom + 6); } tip.style.left = Math.round(lf) + 'px'; tip.style.top = Math.round(top) + 'px'; cur = b; clearTimeout(hideT); if (ms) hideT = setTimeout(hide, ms); }
    function hide() { tip.classList.remove('on'); d.documentElement.classList.remove('dsTipOn'); cur = null; }
    function btn(e) { var t = e.target; return t && t.closest && t.closest('aside nav :is(button,a)'); }
    d.addEventListener('mouseover', function (e) { var b = btn(e); if (b && b !== cur) show(b); else if (!b && cur) hide(); });
    d.addEventListener('focusin', function (e) { var b = btn(e); if (b) show(b); });
    d.addEventListener('focusout', function () { hide(); });
    d.addEventListener('click', function (e) { var b = btn(e); if (b) show(b, 2600); }, true);
    d.addEventListener('scroll', hide, true); }
  function run() { [].forEach.call(document.querySelectorAll('#dsPlat iframe'), function (f) { try { var d = f.contentDocument, w = f.contentWindow; if (!d || !d.body || !/^\/lidarmesh\//.test(w.location.pathname)) return; if (!d.querySelector('aside nav')) return; setup(d, w); } catch (e) {} }); }
  setInterval(run, 800);
})();

/* 2026-11-01 — en-tête « design 2 » (PC) : bandeau des outils à droite du bandeau du logo, même hauteur, cadre orange, logo D en tête ;
   Produits / Projets / Solutions / Télécharger avec contour orange ; plateformes + recherche sur la 2e ligne.
   Les éléments restent dans .utilbar / .topbar (les scripts existants les retrouvent), seul leur placement change. */
(function () { if (window.__dsHdr2) return; window.__dsHdr2 = 1; var inF = false; try { inF = window.top !== window; } catch (e) { inF = true; } if (inF) return;
  var de = document.documentElement, BAND = null, MOVED = [], on = false, MINW = 1240;
  var st = document.createElement('style'); st.id = 'dsHdr2Css';
  var R = 'html.ds-hdr2:not(#z1):not(#z2):not(#z3):not(#z4):not(#z5):not(#z6) body ';
  st.textContent = R + '.utilbar{position:relative!important;top:var(--h2tb,0px)!important;background:transparent!important;box-shadow:none!important;border:0!important;pointer-events:none!important}'
    + R + '.utilbar>.wrap,' + R + '.utilbar .utilbar-in,' + R + '.utilbar .ub-links{pointer-events:none!important;background:transparent!important}' + R + '.utilbar .ub-links>*{pointer-events:auto!important}'
    + R + '.topbar{top:calc(-1 * var(--h2ub,0px))!important;padding-bottom:var(--h2ub,0px)!important;margin-bottom:calc(-1 * var(--h2ub,0px))!important}'
    + R + '.topbar>.wrap{margin-right:calc(var(--h2bw,0px) + 30px)!important}'
    + R + '.topbar .utils{position:absolute!important;z-index:5!important;margin:0!important}'
    + R + '.utilbar .ds-tband{position:absolute!important;display:flex!important;align-items:center!important;gap:6px!important;padding:0 14px!important;border:2px solid #F68A00!important;border-radius:16px!important;background:linear-gradient(#fff,#F4F6F8)!important;box-shadow:0 5px 0 #F68A00!important;flex:none!important;margin:0!important;z-index:3!important}'
    + 'html.ds-hdr2[data-theme=night]:not(#z1):not(#z2):not(#z3):not(#z4):not(#z5):not(#z6) body .utilbar .ds-tband{background:linear-gradient(#4A515B,#3A4048)!important}'
    + R + '.utilbar .ds-tband .ds-tbD{width:46px;height:20px;margin-right:6px;flex:none;background:url(/assets/logo/dsls-d-badge-sombre.webp?v=1) center/contain no-repeat}'
    + R + '.utilbar .ds-tband>button,' + R + '.utilbar .ds-tband>a,' + R + '.utilbar .ds-tband .lgh-btn{position:relative!important;width:58px!important;min-width:58px!important;height:58px!important;margin:0!important;padding:6px 0 0!important;border-radius:12px!important;border:2px solid #F68A00!important;box-shadow:0 3px 0 #B86A00!important;background:linear-gradient(#fff,#E9ECEF)!important;display:flex!important;flex-direction:column!important;align-items:center!important;justify-content:flex-start!important;gap:3px!important;color:#1E252C!important;text-decoration:none!important;overflow:visible!important}'
    + 'html.ds-hdr2[data-theme=night]:not(#z1):not(#z2):not(#z3):not(#z4):not(#z5):not(#z6) body .utilbar .ds-tband>button,html.ds-hdr2[data-theme=night]:not(#z1):not(#z2):not(#z3):not(#z4):not(#z5):not(#z6) body .utilbar .ds-tband>a,html.ds-hdr2[data-theme=night]:not(#z1):not(#z2):not(#z3):not(#z4):not(#z5):not(#z6) body .utilbar .ds-tband .lgh-btn{background:linear-gradient(#5A626D,#454C55)!important;color:#fff!important}'
    + R + '.utilbar .ds-tband .lg-hud{width:auto!important;margin:0!important;padding:0!important;background:none!important;border:0!important;box-shadow:none!important;flex:none!important}'
    + R + '.utilbar .ds-tband>button:active,' + R + '.utilbar .ds-tband>a:active,' + R + '.utilbar .ds-tband .lgh-btn:active{transform:translateY(3px)!important;box-shadow:0 0 0 #B86A00!important}'
    + R + '.utilbar .ds-tband svg{width:21px!important;height:21px!important;margin:0!important;padding:0!important;flex:none!important;stroke:currentColor!important}'
    + R + '.utilbar .ds-tband>*>span:not(.lgh-cell):not(:has(svg)),' + R + '.utilbar .ds-tband .lgh-txt,' + R + '.utilbar .ds-tband .lgh-chev,' + R + '.utilbar .ds-tband .lgh-code{display:none!important}'
    + R + '.utilbar .ds-tband .lgh-cell{display:grid!important;place-items:center!important;background:none!important;border:0!important;box-shadow:none!important;width:auto!important;height:auto!important;padding:0!important}'
    + R + '.utilbar .ds-tband>button::after,' + R + '.utilbar .ds-tband>a::after,' + R + '.utilbar .ds-tband .lgh-btn::after{content:attr(data-lb)!important;position:static!important;display:block!important;transform:none!important;font:800 10.5px/1 system-ui,-apple-system,sans-serif!important;color:#B86A00!important;background:none!important;border:0!important;padding:0!important;margin:0!important;width:auto!important;height:auto!important;inset:auto!important;white-space:nowrap!important;letter-spacing:0!important;text-transform:none!important;opacity:1!important}'
    + 'html.ds-hdr2[data-theme=night]:not(#z1):not(#z2):not(#z3):not(#z4):not(#z5):not(#z6) body .utilbar .ds-tband>button::after,html.ds-hdr2[data-theme=night]:not(#z1):not(#z2):not(#z3):not(#z4):not(#z5):not(#z6) body .utilbar .ds-tband>a::after,html.ds-hdr2[data-theme=night]:not(#z1):not(#z2):not(#z3):not(#z4):not(#z5):not(#z6) body .utilbar .ds-tband .lgh-btn::after{color:#F3A33A!important}'
    + R + '.utilbar .ds-tband>*::before{display:none!important}'
    + R + '.utilbar .ds-tband .ub-me.in{border-color:#2FA45C!important;box-shadow:0 3px 0 #1F7A43!important}' + R + '.utilbar .ds-tband .ub-me.in::after{color:#2FA45C!important}' + R + '.utilbar .ds-tband .ub-me.in svg{stroke:#2FA45C!important}' + R + '.utilbar .ds-tband .ub-acct.on::after{color:#DC2626!important}' + R + '.utilbar .ds-tband .ub-acct.on svg{stroke:#DC2626!important}' + 'html.ds-hdr2[data-theme=night]:not(#z1):not(#z2):not(#z3):not(#z4):not(#z5):not(#z6) body .utilbar .ds-tband .ub-acct.on::after{color:#FCA5A5!important}html.ds-hdr2[data-theme=night]:not(#z1):not(#z2):not(#z3):not(#z4):not(#z5):not(#z6) body .utilbar .ds-tband .ub-acct.on svg{stroke:#FCA5A5!important}html.ds-hdr2[data-theme=night]:not(#z1):not(#z2):not(#z3):not(#z4):not(#z5):not(#z6) body .utilbar .ds-tband .ub-me.in::after,html.ds-hdr2[data-theme=night]:not(#z1):not(#z2):not(#z3):not(#z4):not(#z5):not(#z6) body .utilbar .ds-tband .ub-me.in svg{color:#6EE7A0!important;stroke:#6EE7A0!important}'
    + R + '.utilbar .ds-tband .ub-acct.on{border-color:#991B1B!important;box-shadow:0 3px 0 #5E1212!important}'
    + R + '.topbar .menu>li>a.mlink{border:2px solid #F68A00!important;box-shadow:0 3px 0 #B86A00!important}'
    + R + '.topbar .brand img.dsls-lg{height:42px!important;width:auto!important;max-width:none!important;max-height:none!important}' + R + '.topbar .brand,' + R + '.topbar .brand>span{height:auto!important;max-width:none!important;width:auto!important}'
    + '@media(max-width:1439px){' + R + '.utilbar .ds-tband{gap:4px!important;padding:0 8px!important}' + R + '.utilbar .ds-tband .ds-tbD{width:32px;height:14px;margin-right:2px}' + R + '.utilbar .ds-tband>button,' + R + '.utilbar .ds-tband>a,' + R + '.utilbar .ds-tband .lgh-btn{width:50px!important;min-width:50px!important;height:54px!important}' + R + '.topbar .menu>li>a.mlink{padding-left:8px!important;padding-right:8px!important;font-size:14px!important;gap:6px!important}' + R + '.topbar .menu>li>a.mlink i{display:none!important}' + R + '.topbar .brand img.dsls-lg{height:36px!important}}'
    + R + '.topbar .menu>li>a.mlink:active{transform:translateY(3px)!important;box-shadow:0 0 0 #B86A00!important}';
  (document.head || de).appendChild(st);
  function els() { var u = document.querySelector('.utilbar .ub-links'); if (!u) return null;
    var L = ['.ub-tools', '.lg-hud', '.ub-me', '.ub-acct', '.ub-home', '.ub-fs', '.theme-btn'].map(function (s) { return u.querySelector(s); }).filter(Boolean); return { u: u, L: L }; }
  function enter() { var E = els(); if (!E || !E.L.length) return false;
    if (!BAND) { BAND = document.createElement('div'); BAND.className = 'ds-tband'; BAND.innerHTML = ''; }
    MOVED = E.L.map(function (n) { return { n: n, p: n.parentNode, nx: n.nextSibling }; });
    E.u.appendChild(BAND); E.L.forEach(function (n) { BAND.appendChild(n); }); de.classList.add('ds-hdr2'); on = true; return true; }
  function leave() { if (!on) return; MOVED.slice().reverse().forEach(function (m) { try { if (m.nx && m.nx.parentNode === m.p) m.p.insertBefore(m.n, m.nx); else m.p.appendChild(m.n); } catch (e) {} }); if (BAND && BAND.parentNode) BAND.parentNode.removeChild(BAND); de.classList.remove('ds-hdr2'); ['--h2tb', '--h2ub', '--h2bw'].forEach(function (k) { de.style.removeProperty(k); }); var ut = document.querySelector('.topbar .utils'); if (ut) ut.style.cssText = ''; if (BAND) BAND.style.cssText = ''; on = false; }
  function place() { if (!on) return; var ub = document.querySelector('.utilbar'), tb = document.querySelector('.topbar'), nav = tb && tb.querySelector('.nav'), wrap = tb && tb.querySelector('.wrap'), ut = tb && tb.querySelector('.utils'); if (!ub || !tb || !nav || !BAND) return;
    de.style.setProperty('--h2bw', BAND.offsetWidth + 'px');
    var ubH = ub.offsetHeight, tbH = Math.round(nav.getBoundingClientRect().bottom - tb.getBoundingClientRect().top + 13);
    de.style.setProperty('--h2ub', ubH + 'px'); de.style.setProperty('--h2tb', tbH + 'px');
    var ur = ub.getBoundingClientRect(), nr = nav.getBoundingClientRect(), wr = (wrap || tb).getBoundingClientRect();
    BAND.style.top = Math.round(nr.top - ur.top) + 'px'; BAND.style.height = Math.round(nr.height) + 'px'; BAND.style.right = Math.round(ur.right - nr.right - 0) + 'px';
    var lr = ub.querySelector('.ub-links').getBoundingClientRect(); BAND.style.right = Math.max(0, Math.round(ur.right - lr.right) + 2) + 'px';
    if (ut) { var pl = ub.querySelector('.ub-links > a.k3pf'), pr = pl ? pl.getBoundingClientRect() : { top: ur.top + 4, height: 44 }; var op = ut.offsetParent || tb, orr = op.getBoundingClientRect();
      var pls = [].slice.call(ub.querySelectorAll('.ub-links > a.k3pf')).filter(function (x) { return x.offsetWidth; }), pe = pls.reduce(function (m, x) { return Math.max(m, x.getBoundingClientRect().right); }, 0), w = Math.max(220, Math.round(lr.right - pe - 12)); ut.style.top = Math.round(pr.top - orr.top) + 'px'; ut.style.height = Math.round(pr.height) + 'px'; ut.style.width = w + 'px'; ut.style.left = Math.round(ur.right - (parseFloat(BAND.style.right) || 0) - w - orr.left) + 'px'; ut.style.display = 'flex'; ut.style.alignItems = 'stretch'; var lb = ut.querySelector('.s5in'); if (lb) { lb.style.setProperty('width', '100%', 'important'); lb.style.setProperty('max-width', 'none', 'important'); lb.style.setProperty('min-width', '0', 'important'); lb.style.setProperty('height', '100%', 'important'); lb.style.setProperty('flex', '1 1 auto', 'important'); } } }
  function check() { var want = window.innerWidth >= MINW && (de.getAttribute('dir') || '').toLowerCase() !== 'rtl' && !de.classList.contains('dsin') && !!document.querySelector('.topbar .nav'); if (want && !on) enter(); else if (!want && on) leave(); place(); }
  function boot() { check(); setTimeout(check, 300); setTimeout(check, 1200); }
   if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
  window.addEventListener('load', check); var rt; window.addEventListener('resize', function () { clearTimeout(rt); rt = setTimeout(check, 80); });
  if (window.__dsHook) __dsHook(function () { if (on) place(); });
})();
/* 2026-11-01 — vitrine des 5 plateformes (design n° 4) : à chaque clic sur une plateforme, la présentation s'affiche d'abord ;
   « Entrer » → la plateforme (connecté) ou l'écran de connexion (non connecté). */
(function () { if (window.__dsVitM) return; window.__dsVitM = 1; var inF = false; try { inF = window.top !== window; } catch (e) { inF = true; } if (inF) return;
  var de = document.documentElement, LG = (location.pathname.match(/^\/(fr|it|en|es|ar)\//) || [0, 'fr'])[1];
  var SL = { ao: 'appels-offres', calc: 'etude-photometrique', ges: 'gestion-dslsg', tg: 'plateforme-lidarmesh' };
  var RX = /^\/(fr|it|en|ar|es|zh)\/(appels-offres|etude-photometrique|gestion-dslsg|plateforme-lidarmesh)(\.html)?\/?$|^\/gestion\/?$/;
  function key(path) { var m = RX.exec(path); if (!m) return null; if (!m[2]) return 'ges'; return { 'appels-offres': 'ao', 'etude-photometrique': 'calc', 'gestion-dslsg': 'ges', 'plateforme-lidarmesh': 'tg' }[m[2]]; }
  var IC = { mic: '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>', ai: '<path d="M12 3l1.8 4.6L18 9l-4.2 1.4L12 15l-1.8-4.6L6 9l4.2-1.4z"/><path d="M19 15l.8 2 2 .8-2 .8-.8 2-.8-2-2-.8 2-.8z"/>', map: '<path d="M9 4l6 2 6-2v14l-6 2-6-2-6 2V6z"/><path d="M9 4v14M15 6v14"/>', bell: '<path d="M6 16V11a6 6 0 0 1 12 0v5l2 2H4z"/><path d="M10 20a2 2 0 0 0 4 0"/>', trophy: '<path d="M8 4h8v5a4 4 0 0 1-8 0zM8 6H4a3 3 0 0 0 4 4M16 6h4a3 3 0 0 1-4 4M12 13v4M8 21h8"/>', scan: '<path d="M4 8V6a2 2 0 0 1 2-2h2M16 4h2a2 2 0 0 1 2 2v2M4 16v2a2 2 0 0 0 2 2h2M16 20h2a2 2 0 0 0 2-2v-2M7 12h10"/>', enter: '<path d="M10 17l5-5-5-5M15 12H4M14 4h4a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-4"/>', play: '<path d="M8 5v14l11-7z"/>', user: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>', lamp: '<path d="M12 3v3M5 9l2 2M19 9l-2 2M8 15a4 4 0 1 1 8 0v3H8z"/>', pdf: '<path d="M6 2h9l5 5v15H6z"/><path d="M14 2v6h6M9 14h6M9 18h4"/>', grid: '<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18M3 15h18M9 3v18M15 3v18"/>', file: '<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5"/>', box: '<path d="M21 8l-9-5-9 5 9 5 9-5zM3 8v8l9 5 9-5V8"/>', cash: '<rect x="2" y="6" width="20" height="12" rx="2"/><circle cx="12" cy="12" r="3"/>', team: '<circle cx="9" cy="8" r="3"/><path d="M3 20a6 6 0 0 1 12 0M16 4a3 3 0 0 1 0 6M21 20a6 6 0 0 0-4-5.6"/>', cloud: '<path d="M7 18a5 5 0 1 1 1-9.9A6 6 0 0 1 19 10a4 4 0 0 1-1 8z"/>', chart: '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>', sig: '<path d="M2 20h20M5 16l3-8 3 5 3-9 3 12"/>', bolt: '<path d="M13 2L4 14h7l-1 8 9-12h-7z"/>', radar: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><path d="M12 12l6-6"/>', wrench: '<path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-2.5 2.5-2.5-.5-.5-2.5z"/>', sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>' };
  function ic(k) { return '<svg viewBox="0 0 24 24" aria-hidden="true">' + (IC[k] || '') + '</svg>'; }
  var UI = {
    fr: { plats: 'Nos 5 plateformes', back: 'Retour', ready: 'Prêt à commencer ?', free: 'Gratuit · sans engagement', paid: 'Essai gratuit · sans engagement', enter: 'Entrer', demo: 'Voir la démo', reg: 'Créer mon compte', steps: 'En 3 étapes', feats: 'Ce que vous pouvez faire', close: 'Fermer', signed: 'Vous êtes connecté : entrez directement' },
    it: { plats: 'Le 5 piattaforme', back: 'Indietro', ready: 'Pronto a iniziare?', free: 'Gratuito · senza impegno', paid: 'Prova gratuita · senza impegno', enter: 'Entra', demo: 'Guarda la demo', reg: 'Crea il mio account', steps: 'In 3 passi', feats: 'Cosa puoi fare', close: 'Chiudi', signed: 'Sei connesso: entra direttamente' },
    en: { plats: 'Our 5 platforms', back: 'Back', ready: 'Ready to start?', free: 'Free · no commitment', paid: 'Free trial · no commitment', enter: 'Enter', demo: 'Watch the demo', reg: 'Create my account', steps: 'In 3 steps', feats: 'What you can do', close: 'Close', signed: 'You are signed in: go straight in' },
    es: { plats: 'Nuestras 5 plataformas', back: 'Volver', ready: '¿Listo para empezar?', free: 'Gratis · sin compromiso', paid: 'Prueba gratuita · sin compromiso', enter: 'Entrar', demo: 'Ver la demo', reg: 'Crear mi cuenta', steps: 'En 3 pasos', feats: 'Lo que puede hacer', close: 'Cerrar', signed: 'Ha iniciado sesión: entre directamente' },
    ar: { plats: 'منصاتنا الخمس', back: 'رجوع', ready: 'مستعد للبدء؟', free: 'مجاني · دون التزام', paid: 'تجربة مجانية · دون التزام', enter: 'دخول', enterP: { ao: 'الولوج إلى منصة الصفقات العمومية' }, demo: 'شاهد العرض', reg: 'إنشاء حسابي', steps: 'في 3 خطوات', feats: 'ما يمكنك القيام به', close: 'إغلاق', signed: 'أنت متصل: ادخل مباشرة' } }[LG];
  /* contenu : [eyebrow, titre (avec <b>), texte, kpis[[val,lib]], fonctions[[couleur,icône,titre,texte]], étapes[[titre,texte]]] */
  var C = {
    fr: {
      ao: ['Plateforme D-SLS · Marchés publics', 'Les appels d\'offres publics du monde entier, <b>analysés par l\'IA</b>, en un seul endroit', 'Trouvez les marchés qui vous concernent en quelques secondes, comprenez chaque dossier avant de l\'ouvrir et ne ratez plus aucune date limite.',
        [['{all}', 'marchés publiés'], ['{open}', 'ouverts aujourd\'hui'], ['5', 'langues'], ['0 DH', 'gratuit']],
        [['c2', 'mic', 'Recherche à la voix', 'Dites « éclairage public à Béni Mellal » : l\'IA comprend et trouve.'], ['c4', 'ai', 'Analyse du dossier par IA', 'Le DCE résumé : pièces exigées, cautions, dates, points de vigilance.'], ['c1', 'map', 'Pays, région, ville, commune', 'Chaque pays filtré par lieu, acheteur, activité et montant.'], ['c6', 'bell', 'Alertes par e-mail', 'Chaque nouveau marché de votre secteur, dès sa publication.'], ['c3', 'trophy', 'Résultats des commissions', 'Qui a gagné, à quel prix : préparez vos offres avec les vrais chiffres.'], ['c5', 'scan', 'Recherche par référence', 'Photo, PDF ou Excel : retrouvez instantanément vos marchés suivis.']],
        [['Choisissez le lieu', 'Région, ville ou commune'], ['Filtrez', 'Activité, acheteur, montant, date'], ['Recevez les alertes', 'Par e-mail, chaque jour']]],
      calc: ['Plateforme D-SLS · Calcul photométrique', 'Votre étude d\'éclairage <b>EN 13201</b> et son rapport PDF en quelques minutes', 'Choisissez un luminaire D-SLS ou importez un fichier LDT/IES : luminance, uniformités, éblouissement et rapport complet, calculés selon la norme.',
        [['EN 13201', 'méthode de calcul'], ['PDF', 'rapport complet'], ['LDT · IES', 'fichiers acceptés'], ['0 DH', 'gratuit']],
        [['c2', 'lamp', 'Luminaires D-SLS intégrés', 'Toute la gamme avec ses photométries réelles, prête à calculer.'], ['c1', 'grid', 'Voirie, places, terrains', 'Routes, carrefours, parkings, terrains de sport et zones libres.'], ['c4', 'ai', 'Recherche automatique', 'Hauteur, espacement, puissance et optique optimisés pour vous.'], ['c3', 'pdf', 'Rapport PDF professionnel', 'Tableaux, carte des valeurs et conformité, prêt pour le dossier.'], ['c5', 'file', 'Import LDT / IES', 'Comparez avec n\'importe quel luminaire du marché.'], ['c6', 'sun', 'Classes M, C et P', 'Tous les critères EN 13201 vérifiés automatiquement.']],
        [['Décrivez la voie', 'Largeur, classe, implantation'], ['Choisissez le luminaire', 'D-SLS ou fichier LDT/IES'], ['Téléchargez le rapport', 'PDF complet, conforme']]],
      ges: ['Plateforme D-SLS · Gestion d\'entreprise', 'Devis, factures, stock et marchés <b>dans un seul outil</b>, sur tous vos appareils', 'Gérez toute votre entreprise depuis le site D-SLS : documents commerciaux, clients, achats, stock, personnel et dossiers d\'appels d\'offres, synchronisés dans le Cloud D-SLS.',
        [['Devis · Factures', 'en quelques clics'], ['Stock', 'en temps réel'], ['5', 'langues'], ['Cloud', 'PC · iPhone · tablette']],
        [['c2', 'file', 'Devis et factures', 'Proforma, avoirs, factures récurrentes et paiement en ligne.'], ['c1', 'box', 'Stock et achats', 'Articles, entrepôts, fournisseurs et commandes.'], ['c3', 'team', 'Clients et personnel', 'Fiches clients, paie et suivi des équipes.'], ['c4', 'trophy', 'Marchés publics', 'Préparez vos dossiers et suivez vos soumissions.'], ['c5', 'chart', 'Tableau de bord', 'Chiffre d\'affaires, impayés, échéances du jour.'], ['c6', 'cloud', 'Sécurisé et synchronisé', 'Connexion Face ID, sauvegarde automatique dans le Cloud.']],
        [['Créez votre compte', 'Gratuit, en une minute'], ['Ajoutez votre société', 'Logo, coordonnées, TVA'], ['Émettez vos documents', 'Devis, factures, bons']]],
      tg: ['Plateforme D-SLS · CMS TALQ', 'Pilotez et surveillez <b>l\'éclairage public à distance</b>, lampadaire par lampadaire', 'Allumage, gradation et calendrier depuis le site, alertes de panne et suivi de l\'énergie en temps réel : la télégestion D-SLS sur protocole ouvert TALQ.',
        [['TALQ 2.7.1', 'protocole ouvert'], ['DALI-2 · DT8', 'pilotage des drivers'], ['Temps réel', 'état et alertes'], ['Cloud', 'D-SLS sécurisé']],
        [['c2', 'bolt', 'Gradation et calendrier', 'Programmes horaires et astronomiques, par rue ou par point lumineux.'], ['c6', 'bell', 'Alertes de panne', 'Lampe, driver ou communication : vous êtes prévenu tout de suite.'], ['c1', 'chart', 'Suivi de l\'énergie', 'Consommation et économies, par site et par période.'], ['c4', 'radar', 'Détection de présence', 'Capteurs LiDAR : la lumière s\'adapte au passage.'], ['c3', 'map', 'Carte du parc', 'Tous vos lampadaires sur la carte, avec leur état.'], ['c5', 'wrench', 'Configuration à distance', 'Réglage des drivers DALI-2 sans intervention sur site.']],
        [['Installez les contrôleurs', 'Sur chaque luminaire ou armoire'], ['Connectez le parc', 'Passerelle TALQ vers le Cloud'], ['Pilotez à distance', 'Depuis le PC ou l\'iPhone']]] },
    it: {
      ao: ['Piattaforma D-SLS · Gare d\'appalto', 'Le gare d\'appalto pubbliche di tutto il mondo, <b>analizzate dall\'IA</b>, in un solo posto', 'Trovate in pochi secondi le gare che vi interessano, capite ogni bando prima di aprirlo e non perdete più nessuna scadenza.',
        [['{all}', 'gare pubblicate'], ['{open}', 'aperte oggi'], ['5', 'lingue'], ['0 €', 'gratuito']],
        [['c2', 'mic', 'Ricerca vocale', 'Dite « illuminazione pubblica a Béni Mellal »: l\'IA capisce e trova.'], ['c4', 'ai', 'Analisi del bando con IA', 'Documenti richiesti, cauzioni, date e punti di attenzione.'], ['c1', 'map', 'Paese, regione, città, comune', 'Ogni paese filtrato per luogo, ente, attività e importo.'], ['c6', 'bell', 'Avvisi via e-mail', 'Ogni nuova gara del vostro settore, appena pubblicata.'], ['c3', 'trophy', 'Esiti delle commissioni', 'Chi ha vinto e a che prezzo: offerte basate su numeri reali.'], ['c5', 'scan', 'Ricerca per riferimento', 'Foto, PDF o Excel: ritrovate subito le gare seguite.']],
        [['Scegliete il luogo', 'Regione, città o comune'], ['Filtrate', 'Attività, ente, importo, data'], ['Ricevete gli avvisi', 'Via e-mail, ogni giorno']]],
      calc: ['Piattaforma D-SLS · Calcolo illuminotecnico', 'Il vostro studio illuminotecnico <b>EN 13201</b> e il report PDF in pochi minuti', 'Scegliete un apparecchio D-SLS o importate un file LDT/IES: luminanza, uniformità, abbagliamento e report completo secondo la norma.',
        [['EN 13201', 'metodo di calcolo'], ['PDF', 'report completo'], ['LDT · IES', 'file accettati'], ['0 €', 'gratuito']],
        [['c2', 'lamp', 'Apparecchi D-SLS integrati', 'Tutta la gamma con fotometrie reali, pronta al calcolo.'], ['c1', 'grid', 'Strade, piazze, campi', 'Strade, incroci, parcheggi, campi sportivi e aree libere.'], ['c4', 'ai', 'Ricerca automatica', 'Altezza, interdistanza, potenza e ottica ottimizzate.'], ['c3', 'pdf', 'Report PDF professionale', 'Tabelle, mappa dei valori e conformità, pronto per la pratica.'], ['c5', 'file', 'Import LDT / IES', 'Confrontate qualsiasi apparecchio del mercato.'], ['c6', 'sun', 'Classi M, C e P', 'Tutti i criteri EN 13201 verificati automaticamente.']],
        [['Descrivete la strada', 'Larghezza, classe, disposizione'], ['Scegliete l\'apparecchio', 'D-SLS o file LDT/IES'], ['Scaricate il report', 'PDF completo, conforme']]],
      ges: ['Piattaforma D-SLS · Gestione aziendale', 'Preventivi, fatture, magazzino e gare <b>in un solo strumento</b>, su tutti i dispositivi', 'Gestite tutta l\'azienda dal sito D-SLS: documenti commerciali, clienti, acquisti, magazzino, personale e gare, sincronizzati nel Cloud D-SLS.',
        [['Preventivi · Fatture', 'in pochi clic'], ['Magazzino', 'in tempo reale'], ['5', 'lingue'], ['Cloud', 'PC · iPhone · tablet']],
        [['c2', 'file', 'Preventivi e fatture', 'Proforma, note di credito, fatture ricorrenti e pagamento online.'], ['c1', 'box', 'Magazzino e acquisti', 'Articoli, depositi, fornitori e ordini.'], ['c3', 'team', 'Clienti e personale', 'Schede clienti, paghe e gestione dei team.'], ['c4', 'trophy', 'Gare d\'appalto', 'Preparate le offerte e seguite le partecipazioni.'], ['c5', 'chart', 'Cruscotto', 'Fatturato, insoluti, scadenze del giorno.'], ['c6', 'cloud', 'Sicuro e sincronizzato', 'Accesso Face ID, backup automatico nel Cloud.']],
        [['Create l\'account', 'Gratis, in un minuto'], ['Aggiungete la società', 'Logo, recapiti, IVA'], ['Emettete i documenti', 'Preventivi, fatture, bolle']]],
      tg: ['Piattaforma D-SLS · CMS TALQ', 'Controllate e monitorate <b>l\'illuminazione pubblica a distanza</b>, punto luce per punto luce', 'Accensione, dimmerazione e calendario dal sito, allarmi guasti e consumi in tempo reale: la telegestione D-SLS su protocollo aperto TALQ.',
        [['TALQ 2.7.1', 'protocollo aperto'], ['DALI-2 · DT8', 'controllo driver'], ['Tempo reale', 'stato e allarmi'], ['Cloud', 'D-SLS sicuro']],
        [['c2', 'bolt', 'Dimmerazione e calendario', 'Programmi orari e astronomici, per strada o per punto luce.'], ['c6', 'bell', 'Allarmi guasti', 'Lampada, driver o comunicazione: avvisati subito.'], ['c1', 'chart', 'Monitoraggio energia', 'Consumi e risparmi, per sito e per periodo.'], ['c4', 'radar', 'Rilevamento presenza', 'Sensori LiDAR: la luce si adatta al passaggio.'], ['c3', 'map', 'Mappa degli impianti', 'Tutti i punti luce sulla mappa, con il loro stato.'], ['c5', 'wrench', 'Configurazione remota', 'Regolazione dei driver DALI-2 senza intervento in campo.']],
        [['Installate i controller', 'Su apparecchio o quadro'], ['Collegate l\'impianto', 'Gateway TALQ verso il Cloud'], ['Gestite a distanza', 'Da PC o iPhone']]] },
    en: {
      ao: ['D-SLS platform · Public tenders', 'Public tenders from around the world, <b>analysed by AI</b>, in one place', 'Find the tenders that matter to you in seconds, understand each file before opening it and never miss a deadline again.',
        [['{all}', 'tenders published'], ['{open}', 'open today'], ['5', 'languages'], ['$0', 'free']],
        [['c2', 'mic', 'Voice search', 'Say "street lighting in Béni Mellal": the AI understands and finds.'], ['c4', 'ai', 'AI file analysis', 'Required documents, bonds, dates and points to watch.'], ['c1', 'map', 'Country, region, city, municipality', 'Every country filtered by place, buyer, activity and amount.'], ['c6', 'bell', 'E-mail alerts', 'Every new tender in your sector, as soon as it is published.'], ['c3', 'trophy', 'Award results', 'Who won and at what price: bid with real figures.'], ['c5', 'scan', 'Search by reference', 'Photo, PDF or Excel: find your tracked tenders instantly.']],
        [['Choose the place', 'Region, city or municipality'], ['Filter', 'Activity, buyer, amount, date'], ['Get alerts', 'By e-mail, every day']]],
      calc: ['D-SLS platform · Lighting calculation', 'Your <b>EN 13201</b> lighting study and PDF report in minutes', 'Pick a D-SLS luminaire or import an LDT/IES file: luminance, uniformity, glare and a complete report, calculated to the standard.',
        [['EN 13201', 'calculation method'], ['PDF', 'full report'], ['LDT · IES', 'files accepted'], ['$0', 'free']],
        [['c2', 'lamp', 'D-SLS luminaires built in', 'The whole range with real photometry, ready to calculate.'], ['c1', 'grid', 'Roads, squares, pitches', 'Roads, junctions, car parks, sports pitches and open areas.'], ['c4', 'ai', 'Automatic search', 'Height, spacing, power and optics optimised for you.'], ['c3', 'pdf', 'Professional PDF report', 'Tables, value map and compliance, ready for the file.'], ['c5', 'file', 'LDT / IES import', 'Compare any luminaire on the market.'], ['c6', 'sun', 'M, C and P classes', 'Every EN 13201 criterion checked automatically.']],
        [['Describe the road', 'Width, class, layout'], ['Choose the luminaire', 'D-SLS or LDT/IES file'], ['Download the report', 'Complete, compliant PDF']]],
      ges: ['D-SLS platform · Business management', 'Quotes, invoices, stock and tenders <b>in one tool</b>, on all your devices', 'Run your whole company from the D-SLS website: sales documents, customers, purchasing, stock, staff and tender files, synchronised in the D-SLS Cloud.',
        [['Quotes · Invoices', 'in a few clicks'], ['Stock', 'in real time'], ['5', 'languages'], ['Cloud', 'PC · iPhone · tablet']],
        [['c2', 'file', 'Quotes and invoices', 'Pro forma, credit notes, recurring invoices and online payment.'], ['c1', 'box', 'Stock and purchasing', 'Items, warehouses, suppliers and orders.'], ['c3', 'team', 'Customers and staff', 'Customer records, payroll and team follow-up.'], ['c4', 'trophy', 'Public tenders', 'Prepare your bids and track your submissions.'], ['c5', 'chart', 'Dashboard', 'Revenue, unpaid invoices, today\'s deadlines.'], ['c6', 'cloud', 'Secure and synced', 'Face ID sign-in, automatic Cloud backup.']],
        [['Create your account', 'Free, in one minute'], ['Add your company', 'Logo, details, VAT'], ['Issue your documents', 'Quotes, invoices, notes']]],
      tg: ['D-SLS platform · CMS TALQ', 'Control and monitor <b>street lighting remotely</b>, light point by light point', 'Switching, dimming and schedules from the website, fault alerts and real-time energy monitoring: D-SLS remote management on the open TALQ protocol.',
        [['TALQ 2.7.1', 'open protocol'], ['DALI-2 · DT8', 'driver control'], ['Real time', 'status and alerts'], ['Cloud', 'secure D-SLS']],
        [['c2', 'bolt', 'Dimming and schedules', 'Time and astronomical programmes, per street or per light point.'], ['c6', 'bell', 'Fault alerts', 'Lamp, driver or communication: you are warned at once.'], ['c1', 'chart', 'Energy monitoring', 'Consumption and savings, per site and period.'], ['c4', 'radar', 'Presence detection', 'LiDAR sensors: light follows the traffic.'], ['c3', 'map', 'Network map', 'Every light point on the map, with its status.'], ['c5', 'wrench', 'Remote configuration', 'DALI-2 driver settings without a site visit.']],
        [['Install the controllers', 'On each luminaire or cabinet'], ['Connect the network', 'TALQ gateway to the Cloud'], ['Manage remotely', 'From PC or iPhone']]] },
    es: {
      ao: ['Plataforma D-SLS · Licitaciones públicas', 'Las licitaciones públicas de todo el mundo, <b>analizadas por IA</b>, en un solo lugar', 'Encuentre en segundos las licitaciones que le interesan, entienda cada expediente antes de abrirlo y no vuelva a perder ningún plazo.',
        [['{all}', 'licitaciones publicadas'], ['{open}', 'abiertas hoy'], ['5', 'idiomas'], ['0 €', 'gratis']],
        [['c2', 'mic', 'Búsqueda por voz', 'Diga « alumbrado público en Béni Mellal »: la IA entiende y encuentra.'], ['c4', 'ai', 'Análisis del expediente con IA', 'Documentos exigidos, garantías, fechas y puntos clave.'], ['c1', 'map', 'País, región, ciudad, municipio', 'Cada país filtrado por lugar, comprador, actividad e importe.'], ['c6', 'bell', 'Alertas por e-mail', 'Cada nueva licitación de su sector, nada más publicarse.'], ['c3', 'trophy', 'Resultados de adjudicación', 'Quién ganó y a qué precio: oferte con cifras reales.'], ['c5', 'scan', 'Búsqueda por referencia', 'Foto, PDF o Excel: encuentre al instante sus licitaciones.']],
        [['Elija el lugar', 'Región, ciudad o municipio'], ['Filtre', 'Actividad, comprador, importe, fecha'], ['Reciba alertas', 'Por e-mail, cada día']]],
      calc: ['Plataforma D-SLS · Cálculo luminotécnico', 'Su estudio de alumbrado <b>EN 13201</b> y el informe PDF en minutos', 'Elija una luminaria D-SLS o importe un archivo LDT/IES: luminancia, uniformidades, deslumbramiento e informe completo según la norma.',
        [['EN 13201', 'método de cálculo'], ['PDF', 'informe completo'], ['LDT · IES', 'archivos aceptados'], ['0 €', 'gratis']],
        [['c2', 'lamp', 'Luminarias D-SLS integradas', 'Toda la gama con fotometrías reales, lista para calcular.'], ['c1', 'grid', 'Vías, plazas, campos', 'Calles, cruces, aparcamientos, campos deportivos y zonas libres.'], ['c4', 'ai', 'Búsqueda automática', 'Altura, interdistancia, potencia y óptica optimizadas.'], ['c3', 'pdf', 'Informe PDF profesional', 'Tablas, mapa de valores y conformidad, listo para el expediente.'], ['c5', 'file', 'Importación LDT / IES', 'Compare cualquier luminaria del mercado.'], ['c6', 'sun', 'Clases M, C y P', 'Todos los criterios EN 13201 verificados automáticamente.']],
        [['Describa la vía', 'Anchura, clase, implantación'], ['Elija la luminaria', 'D-SLS o archivo LDT/IES'], ['Descargue el informe', 'PDF completo y conforme']]],
      ges: ['Plataforma D-SLS · Gestión empresarial', 'Presupuestos, facturas, stock y licitaciones <b>en una sola herramienta</b>, en todos sus dispositivos', 'Gestione toda su empresa desde la web de D-SLS: documentos comerciales, clientes, compras, stock, personal y licitaciones, sincronizados en el Cloud D-SLS.',
        [['Presupuestos · Facturas', 'en pocos clics'], ['Stock', 'en tiempo real'], ['5', 'idiomas'], ['Cloud', 'PC · iPhone · tableta']],
        [['c2', 'file', 'Presupuestos y facturas', 'Proforma, abonos, facturas recurrentes y pago en línea.'], ['c1', 'box', 'Stock y compras', 'Artículos, almacenes, proveedores y pedidos.'], ['c3', 'team', 'Clientes y personal', 'Fichas de clientes, nóminas y seguimiento de equipos.'], ['c4', 'trophy', 'Licitaciones', 'Prepare sus ofertas y siga sus presentaciones.'], ['c5', 'chart', 'Panel de control', 'Facturación, impagos, vencimientos del día.'], ['c6', 'cloud', 'Seguro y sincronizado', 'Acceso con Face ID, copia automática en el Cloud.']],
        [['Cree su cuenta', 'Gratis, en un minuto'], ['Añada su empresa', 'Logo, datos, IVA'], ['Emita sus documentos', 'Presupuestos, facturas, albaranes']]],
      tg: ['Plataforma D-SLS · CMS TALQ', 'Controle y supervise <b>el alumbrado público a distancia</b>, punto de luz a punto de luz', 'Encendido, regulación y calendario desde la web, alertas de avería y energía en tiempo real: la telegestión D-SLS con el protocolo abierto TALQ.',
        [['TALQ 2.7.1', 'protocolo abierto'], ['DALI-2 · DT8', 'control de drivers'], ['Tiempo real', 'estado y alertas'], ['Cloud', 'D-SLS seguro']],
        [['c2', 'bolt', 'Regulación y calendario', 'Programas horarios y astronómicos, por calle o por punto de luz.'], ['c6', 'bell', 'Alertas de avería', 'Lámpara, driver o comunicación: aviso inmediato.'], ['c1', 'chart', 'Seguimiento energético', 'Consumo y ahorro, por sitio y por periodo.'], ['c4', 'radar', 'Detección de presencia', 'Sensores LiDAR: la luz se adapta al paso.'], ['c3', 'map', 'Mapa de la instalación', 'Todos los puntos de luz en el mapa, con su estado.'], ['c5', 'wrench', 'Configuración remota', 'Ajuste de drivers DALI-2 sin desplazarse.']],
        [['Instale los controladores', 'En cada luminaria o cuadro'], ['Conecte la instalación', 'Pasarela TALQ al Cloud'], ['Gestione a distancia', 'Desde PC o iPhone']]] },
    ar: {
      ao: ['منصة D-SLS · الصفقات العمومية', 'طلبات العروض العمومية من كل أنحاء العالم، <b>محللة بالذكاء الاصطناعي</b>، في مكان واحد', 'اعثر على الصفقات التي تهمك في ثوانٍ، وافهم كل ملف قبل فتحه، ولا تفوّت أي أجل بعد اليوم.',
        [['{all}', 'صفقة منشورة'], ['{open}', 'مفتوحة اليوم'], ['5', 'لغات'], ['0 درهم', 'مجاني']],
        [['c2', 'mic', 'البحث بالصوت', 'قل « الإنارة العمومية في بني ملال »: الذكاء الاصطناعي يفهم ويجد.'], ['c4', 'ai', 'تحليل الملف بالذكاء الاصطناعي', 'الوثائق المطلوبة، الضمانات، الآجال ونقاط الانتباه.'], ['c1', 'map', 'البلد، الجهة، المدينة، الجماعة', 'كل بلد مصفّى حسب المكان والمشتري والنشاط والمبلغ.'], ['c6', 'bell', 'تنبيهات بالبريد', 'كل صفقة جديدة في قطاعك فور نشرها.'], ['c3', 'trophy', 'نتائج اللجان', 'من فاز وبأي ثمن: حضّر عروضك بأرقام حقيقية.'], ['c5', 'scan', 'البحث بالمرجع', 'صورة أو PDF أو Excel: اعثر فوراً على صفقاتك.']],
        [['اختر المكان', 'الجهة أو المدينة أو الجماعة'], ['صفِّ النتائج', 'النشاط، المشتري، المبلغ، التاريخ'], ['استقبل التنبيهات', 'بالبريد، كل يوم']]],
      calc: ['منصة D-SLS · الحساب الضوئي', 'دراسة الإنارة <b>EN 13201</b> وتقرير PDF في دقائق', 'اختر وحدة إنارة D-SLS أو استورد ملف LDT/IES: النصوع، التجانس، الإبهار وتقرير كامل وفق المعيار.',
        [['EN 13201', 'طريقة الحساب'], ['PDF', 'تقرير كامل'], ['LDT · IES', 'ملفات مقبولة'], ['0 درهم', 'مجاني']],
        [['c2', 'lamp', 'وحدات D-SLS مدمجة', 'كل التشكيلة بقياساتها الضوئية الحقيقية.'], ['c1', 'grid', 'طرق، ساحات، ملاعب', 'الطرق، التقاطعات، المواقف والملاعب.'], ['c4', 'ai', 'بحث تلقائي', 'الارتفاع والتباعد والقدرة والبصريات محسّنة لك.'], ['c3', 'pdf', 'تقرير PDF احترافي', 'جداول وخريطة القيم والمطابقة، جاهز للملف.'], ['c5', 'file', 'استيراد LDT / IES', 'قارن أي وحدة إنارة في السوق.'], ['c6', 'sun', 'الفئات M و C و P', 'كل معايير EN 13201 مُتحقق منها تلقائياً.']],
        [['صف الطريق', 'العرض، الفئة، التوزيع'], ['اختر وحدة الإنارة', 'D-SLS أو ملف LDT/IES'], ['حمّل التقرير', 'PDF كامل ومطابق']]],
      ges: ['منصة D-SLS · تدبير المقاولة', 'عروض الأسعار والفواتير والمخزون والصفقات <b>في أداة واحدة</b>، على كل أجهزتك', 'دبّر مقاولتك كلها من موقع D-SLS: الوثائق التجارية، الزبناء، المشتريات، المخزون، المستخدمون وملفات الصفقات، متزامنة في سحابة D-SLS.',
        [['عروض · فواتير', 'بنقرات قليلة'], ['المخزون', 'في الوقت الحقيقي'], ['5', 'لغات'], ['سحابة', 'حاسوب · iPhone · لوحي']],
        [['c2', 'file', 'عروض الأسعار والفواتير', 'فاتورة أولية، إشعارات دائنة، فواتير دورية ودفع إلكتروني.'], ['c1', 'box', 'المخزون والمشتريات', 'المواد، المخازن، الموردون والطلبيات.'], ['c3', 'team', 'الزبناء والمستخدمون', 'بطاقات الزبناء، الأجور وتتبع الفرق.'], ['c4', 'trophy', 'الصفقات العمومية', 'حضّر ملفاتك وتتبع مشاركاتك.'], ['c5', 'chart', 'لوحة القيادة', 'رقم المعاملات، غير المؤدى، آجال اليوم.'], ['c6', 'cloud', 'آمن ومتزامن', 'دخول بـ Face ID ونسخ احتياطي تلقائي.']],
        [['أنشئ حسابك', 'مجاناً في دقيقة'], ['أضف شركتك', 'الشعار، المعلومات، الضريبة'], ['أصدر وثائقك', 'عروض، فواتير، سندات']]],
      tg: ['منصة D-SLS · CMS TALQ', 'تحكّم في <b>الإنارة العمومية عن بُعد</b> وراقبها، عموداً بعمود', 'التشغيل والتخفيت والجدولة من الموقع، تنبيهات الأعطال وتتبع الطاقة في الوقت الحقيقي: CMS TALQ من D-SLS ببروتوكول TALQ المفتوح.',
        [['TALQ 2.7.1', 'بروتوكول مفتوح'], ['DALI-2 · DT8', 'التحكم في المشغّلات'], ['وقت حقيقي', 'الحالة والتنبيهات'], ['سحابة', 'D-SLS آمنة']],
        [['c2', 'bolt', 'التخفيت والجدولة', 'برامج زمنية وفلكية، لكل شارع أو لكل نقطة إنارة.'], ['c6', 'bell', 'تنبيهات الأعطال', 'المصباح أو المشغّل أو الاتصال: تنبيه فوري.'], ['c1', 'chart', 'تتبع الطاقة', 'الاستهلاك والاقتصاد، لكل موقع ولكل فترة.'], ['c4', 'radar', 'كشف الحضور', 'حساسات LiDAR: الضوء يتكيف مع المرور.'], ['c3', 'map', 'خريطة الشبكة', 'كل نقاط الإنارة على الخريطة مع حالتها.'], ['c5', 'wrench', 'إعداد عن بُعد', 'ضبط مشغّلات DALI-2 دون التنقل.']],
        [['ركّب وحدات التحكم', 'على كل وحدة أو خزانة'], ['اربط الشبكة', 'بوابة TALQ نحو السحابة'], ['تحكّم عن بُعد', 'من الحاسوب أو iPhone']]] } }[LG];
  var NUM = { all: '103 000+', open: '4 700' };
  try { fetch('/api/ao-public.php?a=search&st=open&p=1', { credentials: 'include' }).then(function (r) { return r.json(); }).then(function (j) { if (j && j.total) NUM.open = j.total.toLocaleString(LG === 'ar' ? 'fr' : LG).replace(/ /g, ' '); }).catch(function () {}); } catch (e) {}
  try { fetch('/api/ao-public.php?a=search&st=all&p=1', { credentials: 'include' }).then(function (r) { return r.json(); }).then(function (j) { if (j && j.total) NUM.all = j.total.toLocaleString(LG === 'ar' ? 'fr' : LG).replace(/ /g, ' '); }).catch(function () {}); } catch (e) {}
  var st = document.createElement('style'); st.id = 'dsVitCss';
  st.textContent = '#dsVit{position:fixed;left:0;right:0;bottom:0;z-index:2147482980;overflow-y:auto;-webkit-overflow-scrolling:touch;background:#EEF1F4;color:#1E252C;font:14px/1.4 system-ui,-apple-system,"Segoe UI",sans-serif;--vc:#fff;--vc2:#F4F6F8;--vln:#C9CED6;--vsh:#AEB5BF;--vmu:#5E6773}#dsVit[hidden]{display:none!important}'
    + 'html[data-theme=night] #dsVit{background:#3A4048;color:#fff;--vc:#4E555F;--vc2:#434A53;--vln:#5D6570;--vsh:#262B31;--vmu:#D5DAE0}'
    + '#dsVit .v-vin{max-width:1400px;margin:0 auto;padding:14px max(16px,env(safe-area-inset-right)) max(20px,env(safe-area-inset-bottom)) max(16px,env(safe-area-inset-left))}'
    + '#dsVit .v-p4{display:grid;grid-template-columns:1fr 1fr;gap:10px}#dsVit .v-p4b{display:flex;align-items:center;gap:10px;min-height:68px;padding:10px 12px;border-radius:14px;color:inherit;font:inherit;text-align:start;cursor:pointer;-webkit-tap-highlight-color:transparent}#dsVit .v-p4b b{font:800 15px/1.2 system-ui}#dsVit .v-p4b .v-ic{width:38px;height:38px;border-radius:11px;display:grid;place-items:center;flex:none;color:#fff}#dsVit .v-p4b:active{transform:translateY(3px)}#dsVit .v-cb{background:linear-gradient(#C9B79C,#9C8566)}'
    + 'html body .utilbar:has(.lg-hud.open),html body .topbar:has(.lg-hud.open){position:relative;z-index:2147483300!important}#dsVit .v-pl{display:none!important}#dsVit .v-nav{display:flex;gap:10px;flex-wrap:wrap;margin:0 0 10px}#dsVit .v-nav .v-back{margin:0}#dsVit .v-pl{border:2px solid #F68A00!important;box-shadow:0 3px 0 #B86A00!important}#dsVit .v-back{display:inline-flex;align-items:center;gap:6px;height:38px;padding:0 14px 0 10px;margin:0 0 10px;border-radius:11px;border:1px solid var(--vln);background:linear-gradient(var(--vc),var(--vc2));box-shadow:0 3px 0 var(--vsh);color:inherit;font:800 14px system-ui;cursor:pointer;-webkit-tap-highlight-color:transparent}#dsVit .v-back:active{transform:translateY(2px);box-shadow:0 1px 0 var(--vsh)}#dsVit .v-back svg{width:18px;height:18px}'
    + '#dsVit .v-card{background:linear-gradient(var(--vc),var(--vc2));border:1px solid var(--vln);border-radius:16px;box-shadow:0 5px 0 var(--vsh)}'
    + '#dsVit .v-kpis{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:10px}#dsVit .v-kpi{padding:10px 14px}#dsVit .v-kpi b{display:block;font:900 24px/1.15 system-ui;letter-spacing:-.02em}#dsVit .v-kpi span{font:700 12px system-ui;color:var(--vmu)}#dsVit .v-kpi.v-g b{color:#2FA45C}'
    + '#dsVit .v-top{display:grid;grid-template-columns:minmax(0,1fr) 330px;gap:14px;margin-top:12px;align-items:start}'
    + '#dsVit .v-eb{font:800 11px system-ui;letter-spacing:.14em;text-transform:uppercase;color:#B86A00}html[data-theme=night] #dsVit .v-eb{color:#F3A33A}'
    + '#dsVit h2{font:900 30px/1.1 system-ui;letter-spacing:-.02em;margin:4px 0 8px;text-wrap:balance}#dsVit h2 b{color:#F68A00}#dsVit .v-lead{font:500 15px/1.5 system-ui;color:var(--vmu);margin:0;max-width:72ch}'
    + '#dsVit h3{font:900 15px system-ui;margin:14px 0 8px;display:flex;align-items:center;gap:8px}#dsVit h3::before{content:"";width:18px;height:3px;background:#F68A00;border-radius:2px}'
    + '#dsVit .v-feats{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px}#dsVit .v-feat[data-v]{cursor:pointer}#dsVit .v-feat[data-v]:active{transform:translateY(2px)}#dsVit .v-feat{display:flex!important;text-align:start;gap:10px;align-items:flex-start;padding:11px}#dsVit .v-feat .v-ic{width:38px;height:38px;border-radius:11px;display:grid;place-items:center;flex:none;color:#fff;box-shadow:0 3px 0 rgba(0,0,0,.18)}#dsVit .v-feat b{display:block;font:800 14px system-ui;margin-bottom:2px}#dsVit .v-feat small{display:block;font:500 12.5px/1.35 system-ui;color:var(--vmu)}'
    + '#dsVit svg{width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round;flex:none}'
    + '#dsVit .v-c1{background:linear-gradient(#5CC48A,#2E9B62)}#dsVit .v-c2{background:linear-gradient(#FFB040,#F68A00)}#dsVit .v-c3{background:linear-gradient(#6FA8E8,#2F6FC0)}#dsVit .v-c4{background:linear-gradient(#B18CF0,#7A4FD1)}#dsVit .v-c5{background:linear-gradient(#58B9C6,#20808E)}#dsVit .v-c6{background:linear-gradient(#F07A7A,#C93B3B)}'
    + '#dsVit .v-side{padding:16px;border-color:#F68A00!important;display:flex;flex-direction:column;gap:10px;border:2px solid #F68A00;box-shadow:0 5px 0 #F68A00;position:sticky;top:0}#dsVit .v-side>b{font:900 18px system-ui}#dsVit .v-side>small{color:var(--vmu);margin-top:-6px}'
    + '#dsVit .v-btn{display:flex;align-items:center;justify-content:center;gap:8px;width:100%;height:48px;border-radius:13px;font:800 15px system-ui;cursor:pointer;border:1px solid var(--vln);background:linear-gradient(var(--vc),var(--vc2));box-shadow:0 4px 0 var(--vsh);color:inherit;-webkit-tap-highlight-color:transparent}'
    + '#dsVit .v-btn.v-p{background:linear-gradient(#FFB040,#F68A00);border-color:#B86A00;box-shadow:0 4px 0 #B86A00;color:#1E1407;height:56px;font-size:17px}#dsVit .v-btn.v-o{border:2px solid #F68A00;box-shadow:0 4px 0 #B86A00}#dsVit .v-btn:active{transform:translateY(3px);box-shadow:0 1px 0 var(--vsh)}'
    + '#dsVit .v-sgn{font:700 12.5px system-ui;color:#2FA45C;text-align:center}'
    + '#dsVit .v-hd{display:grid;grid-template-columns:minmax(0,1fr) minmax(250px,330px);gap:18px;align-items:center}#dsVit .v-man{display:flex;flex-direction:column;gap:9px;padding:10px 12px;border:2px solid #F68A00!important;box-shadow:0 4px 0 #B86A00!important}'
    + '#dsVit .v-mh{display:flex;gap:12px;align-items:center}#dsVit .v-cov{flex:none;width:58px;height:76px;border-radius:4px 8px 8px 4px;background:linear-gradient(135deg,#FFA43A,#E07A00);box-shadow:inset 6px 0 0 rgba(0,0,0,.15),0 3px 0 #B86A00;color:#fff;display:flex;flex-direction:column;justify-content:space-between;padding:7px 6px 6px 10px;font:600 8.5px/1.1 system-ui;text-align:start}#dsVit .v-cov b{font:800 9.5px/1.1 system-ui;display:inline}'
    + '#dsVit .v-mt b{display:block;font:900 16px system-ui}#dsVit .v-mt small{display:block;font:600 12px/1.35 system-ui;color:var(--vmu)}#dsVit .v-mb{display:grid;grid-template-columns:1fr 1fr;gap:8px}#dsVit .v-mb .v-btn{height:40px;font-size:14px}'
    + '#dsMan{position:fixed;left:0;right:0;bottom:0;z-index:2147483000;background:#EEF1F4;display:flex;flex-direction:column}html[data-theme=night] #dsMan{background:#2E3339}#dsMan[hidden]{display:none}#dsMan iframe{flex:1;border:0;width:100%;background:transparent}'
    + '#dsMan .m-bar{display:flex;justify-content:flex-end;padding:6px max(12px,env(safe-area-inset-right)) 0}#dsMan .m-x{cursor:pointer;font:800 13.5px system-ui;height:36px;padding:0 14px;border-radius:11px;border:1px solid #C9CED6;background:linear-gradient(#fff,#E9ECEF);box-shadow:0 3px 0 #AEB5BF;color:#1E252C}#dsMan .m-x:active{transform:translateY(2px);box-shadow:0 1px 0 #AEB5BF}'
    + '@media(max-width:1000px){#dsVit .v-hd{grid-template-columns:1fr}}'
    + '#dsVit .v-mn{display:grid;grid-template-columns:1fr 1fr;gap:10px}#dsVit .v-mnb{display:flex!important;align-items:center;gap:10px;padding:10px;text-align:start;min-width:0;min-height:62px;cursor:pointer}#dsVit .v-mnb b{display:block;font:800 13.5px/1.2 system-ui}#dsVit .v-mnb small{display:block;font:600 11.5px system-ui;color:var(--vmu)}#dsVit .v-mnb.v-soon{opacity:.55;cursor:default}#dsVit .v-mnb.v-soon small{color:#B45309}'
    + '#dsVit .v-cov2{flex:none;width:30px;height:40px;border-radius:2px 5px 5px 2px;box-shadow:inset 4px 0 0 rgba(0,0,0,.18),0 2px 0 rgba(0,0,0,.2);display:flex;flex-direction:column;justify-content:space-between;padding:3px 3px 3px 6px;color:#fff;font:800 5.5px/1.1 system-ui;text-align:start}#dsVit .v-cov2 b{font:800 5.5px/1.1 system-ui;display:inline}'
    + '#dsVit .v-acct{margin-top:14px}#dsVit .v-acct.v-out{color:#DC2626;border:2px solid #DC2626;box-shadow:0 4px 0 #991B1B}html[data-theme=night] #dsVit .v-acct.v-out{color:#FF8A8A;border-color:#FF6B6B}'
    + '#dsVit .v-steps{display:flex;flex-direction:column;gap:8px}#dsVit .v-st{display:flex!important;text-align:start;gap:10px;align-items:center;padding:9px 10px}#dsVit .v-st i{font-style:normal;width:30px;height:30px;border-radius:50%;background:#F68A00;color:#1E1407;font:900 15px/30px system-ui;text-align:center;flex:none;box-shadow:0 3px 0 #B86A00}#dsVit .v-st b{display:block;font:800 13.5px system-ui}#dsVit .v-st small{color:var(--vmu);font-size:12px}'
    + '@media(max-width:1000px){#dsVit .v-top{grid-template-columns:1fr}#dsVit .v-side{position:static;order:-1}#dsVit .v-feats{grid-template-columns:1fr 1fr}#dsVit h2{font-size:24px}}'
    + '@media(max-width:620px){#dsVit .v-kpis{grid-template-columns:1fr 1fr}#dsVit .v-feats{grid-template-columns:1fr}#dsVit .v-kpi b{font-size:20px}#dsVit h2{font-size:21px}#dsVit .v-lead{font-size:14px}}';
  (document.head || de).appendChild(st);
  var V = null, curK = null, curA = null;
  var SRV = null; function srvChk() { try { fetch('/api/sso-state.php', { credentials: 'include', cache: 'no-store' }).then(function (r) { return r.json(); }).then(function (j) { SRV = !!(j && j.in); }).catch(function () {}); } catch (e) {} } srvChk();
  window.addEventListener('message', function (e) { if (e.origin === location.origin && e.data && e.data.dsLoggedIn) SRV = true; });
  function signedNow() { var lo = false; try { lo = localStorage.getItem('dslsg_logged_out') === '1'; } catch (e) {} if (lo) return false; if (SRV !== null) return SRV; try { return localStorage.getItem('dslsg_cloud_seen') === '1'; } catch (e) { return false; } }
  function topY() { var b = 0; /* 2026-11-29 : la vitrine commence sous la barre de recherche (et ses ciseaux), pas dessus */ ['.utilbar', '.topbar', '.mb3d', '.m3bar', '#dsFsBar', '#dsQo'].forEach(function (q) { var el = document.querySelector(q); if (!el) return; var r = el.getBoundingClientRect(), cs = getComputedStyle(el); if (cs.display !== 'none' && cs.visibility !== 'hidden' && r.height > 0 && r.top < 220) b = Math.max(b, r.bottom); }); return Math.max(0, Math.round(b)); }
  function fill(t) { var v = String(t).replace('{all}', NUM.all).replace('{open}', NUM.open); return /^[\d\s\u00a0+]+$/.test(v) ? '<bdi dir="ltr">' + v + '</bdi>' : v; }
  function render(k) { var c = C[k], sgn = signedNow();
    return '<div class="v-vin"' + (LG === 'ar' ? ' dir="rtl"' : '') + '><div class="v-nav"><button type="button" class="v-back" data-v="back"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="' + (LG === 'ar' ? 'M9 6l6 6-6 6' : 'M15 6l-6 6 6 6') + '"/></svg>' + UI.back + '</button><button type="button" class="v-back v-pl" data-v="plats"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="4" width="7" height="7" rx="2"/><rect x="13" y="4" width="7" height="7" rx="2"/><rect x="4" y="13" width="7" height="7" rx="2"/><rect x="13" y="13" width="7" height="7" rx="2"/></svg>' + UI.plats + '</button></div><div class="v-kpis">' + c[3].map(function (x, i) { return '<div class="v-kpi v-card' + (/^(0|\$0)/.test(x[0]) ? ' v-g' : '') + '"><b>' + fill(x[0]) + '</b><span>' + x[1] + '</span></div>'; }).join('') + '</div>'
      + '<div class="v-top"><div>' + (MANS[k] ? '<div class="v-hd"><div>' : '') + '<div class="v-eb">' + c[0] + '</div><h2>' + c[1] + '</h2><p class="v-lead">' + c[2] + '</p>' + (MANS[k] ? '</div>' + manBlk(k) + '</div>' : '') + '<h3>' + UI.feats + '</h3><div class="v-feats">' + c[4].map(function (f) { return '<div class="v-feat v-card" data-v="feat" role="button" tabindex="0"><span class="v-ic v-' + f[0] + '">' + ic(f[1]) + '</span><span><b>' + f[2] + '</b><small>' + f[3] + '</small></span></div>'; }).join('') + '</div></div>'
      + '<div class="v-side v-card"><b>' + UI.ready + '</b><small>' + (k === 'ao' || k === 'calc' ? UI.free : UI.paid) + '</small><button type="button" class="v-btn v-p" data-v="enter">' + ic('enter') + ((UI.enterP && UI.enterP[k]) || UI.enter) + '</button>' + (sgn ? '<div class="v-sgn">✔ ' + UI.signed + '</div>' : '')
      + (k !== 'tg' ? '<button type="button" class="v-btn v-o" data-v="demo">' + ic('play') + UI.demo + '</button>' : '') + (sgn ? '' : '<button type="button" class="v-btn" data-v="reg">' + ic('user') + UI.reg + '</button>')
      + '<h3 style="margin:6px 0 0">' + UI.steps + '</h3><div class="v-steps">' + c[5].map(function (s, i) { return '<div class="v-st v-card"><i>' + (i + 1) + '</i><span><b>' + s[0] + '</b><small>' + s[1] + '</small></span></div>'; }).join('') + '</div></div></div></div>'; }
  /* 📘 Manuel d'utilisation Marchés publics : couverture + Lire (dans le site) + PDF (sans page plein écran) (2026-11-02) */
  var MANS = { ao: ['/assets/manuel/marches-publics-fr.html', '/assets/manuel/manuel-marches-publics-fr.pdf?v=2', 'Manuel-Marches-publics-D-SLS.pdf', 'Marchés publics', '#2E9B62'], calc: ['/assets/manuel/calcul-photometrique-fr.html', '/assets/manuel/manuel-calcul-photometrique-fr.pdf?v=2', 'Manuel-Calcul-photometrique-D-SLS.pdf', 'Calcul photométrique', '#E07A00'] }, MANK = 'ao';
  var MT = { fr: ['Manuel d\'utilisation', 'Français · italien, anglais, espagnol, arabe bientôt', 'Lire', 'PDF', 'Fermer le manuel', 'Manuels d\'utilisation', 'bientôt', 'Se déconnecter', 'Se connecter'], it: ['Manuale d\'uso', 'In francese · italiano presto', 'Leggi', 'PDF', 'Chiudi il manuale', 'Manuali d\'uso', 'presto', 'Esci', 'Accedi'], en: ['User manual', 'In French · English coming soon', 'Read', 'PDF', 'Close the manual', 'User manuals', 'coming soon', 'Sign out', 'Sign in'], es: ['Manual de uso', 'En francés · español pronto', 'Leer', 'PDF', 'Cerrar el manual', 'Manuales de uso', 'pronto', 'Cerrar sesión', 'Iniciar sesión'], ar: ['دليل الاستخدام', 'بالفرنسية · العربية قريبًا', 'قراءة', 'PDF', 'إغلاق الدليل', 'أدلة الاستخدام', 'قريبًا', 'تسجيل الخروج', 'تسجيل الدخول'] };
  function mt() { return MT[LG] || MT.fr; }
  function manBlk(k) { var t = mt(), M = MANS[k] || MANS.ao; return '<div class="v-man v-card"><div class="v-mh"><span class="v-cov" aria-hidden="true"' + (k === 'calc' ? ' style="background:linear-gradient(135deg,#FFA43A,#E07A00)"' : '') + '><b>D-SLS</b><span>MANUEL<br><b>' + M[3] + '</b></span></span><span class="v-mt"><b>' + t[0] + '</b><small>' + t[1] + '</small></span></div><div class="v-mb"><button type="button" class="v-btn" data-v="man">👁 ' + t[2] + '</button><button type="button" class="v-btn" data-v="manpdf">📥 ' + t[3] + '</button></div></div>'; }
  var MO = null, MOpush = false;
  function manTop() { var r = 0; try { r = topY(); } catch (e) {} return r; }
  function manClose(fromPop) { if (!MO || MO.hidden) return; MO.hidden = true; var f = MO.querySelector('iframe'); if (f) f.src = 'about:blank'; if (MOpush && !fromPop) { MOpush = false; try { history.back(); } catch (e) {} } MOpush = false; }
  function manOpen(k) { if (k && MANS[k]) MANK = k; var t = mt(), th = de.getAttribute('data-theme') === 'night' ? 'night' : 'day';
    if (!MO) { MO = document.createElement('div'); MO.id = 'dsMan'; MO.hidden = true; MO.innerHTML = '<div class="m-bar"><button type="button" class="m-x"></button></div><iframe title="Manuel" loading="eager"></iframe>'; document.body.appendChild(MO);
      MO.querySelector('.m-x').onclick = function () { manClose(); };
      window.addEventListener('message', function (e) { if (e.origin !== location.origin || !e.data || !e.data.dsManGo) return; manClose(); var en = V && !V.hidden && V.querySelector('[data-v=enter]'); if (en) { en.click(); return; } if (window.__dsPlatGo && SL[MANK]) { if (V && !V.hidden) hideV(); window.__dsPlatGo('/' + LG + '/' + SL[MANK]); } });
    }
    MO.querySelector('.m-x').innerHTML = '✕ ' + t[4]; MO.style.top = manTop() + 'px'; MO.querySelector('iframe').src = MANS[MANK][0] + '?embed=1&th=' + th; MO.hidden = false;
    try { history.pushState(Object.assign({}, history.state || {}, { dsMan: 1 }), '', location.href); MOpush = true; } catch (e) {} }
  function manPdf(b, k) { var M = MANS[k] || MANS.ao, MANP = M[1]; var IOS = /iPad|iPhone|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1), nm = M[2];
    var plain = function () { var a = document.createElement('a'); a.href = MANP; a.setAttribute('download', nm); a.style.display = 'none'; document.body.appendChild(a); a.click(); setTimeout(function () { a.remove(); }, 1000); };
    if (!IOS || !window.fetch || !navigator.canShare) { plain(); return; }
    var old = b.innerHTML; b.innerHTML = '⏳'; fetch(MANP).then(function (r) { return r.blob(); }).then(function (bl) { b.innerHTML = old; var f = new File([bl], nm, { type: 'application/pdf' });
      if (navigator.canShare({ files: [f] })) navigator.share({ files: [f] }).catch(function () {}); else plain(); }).catch(function () { b.innerHTML = old; plain(); }); }
  function place() { if (V && !V.hidden) { var y = topY() + 'px'; if (V.style.top !== y) V.style.top = y; } }
  var pushed = false, STK = [], VIEW = null;
  function hideV(fromPop) { if (V) V.hidden = true; curK = null; STK = []; VIEW = null; if (pushed && !fromPop) { pushed = false; try { var s0 = Object.assign({}, history.state || {}); delete s0.dsVit; history.replaceState(Object.keys(s0).length ? s0 : null, '', location.href); } catch (e) {} } pushed = false; }
  window.__dsVitPop = function () { if (MO && !MO.hidden) { if (MOpush) { MOpush = false; manClose(true); } else manClose(true); return true; } if (V && !V.hidden && pushed) { pushed = false; hideV(true); return true; } return false; };
  window.addEventListener('popstate', function (e) { if (window.__dsVitPop()) e.stopImmediatePropagation(); }, true);
  function goBack() { if (STK.length) { var pv = STK.pop(); if (pv.p) showPlats(true); else show(pv.k, pv.a, pv.d, true); return; } if (curD) { location.href = '/' + LG + '/'; return; } if (pushed) { history.back(); return; } hideV(); }
  var curD = false;
  function pass(a) { var k = curK; hideV(); if (curD) return; window.__vitPass = Date.now(); if (a && a.isConnected) a.click(); else if (window.__dsPlatGo) window.__dsPlatGo('/' + LG + '/' + SL[k]); else location.href = '/' + LG + '/' + SL[k]; }
  function show(k, a, direct, noStk, build) { if (!C || !C[k]) return false;
    /* 2026-11-02 — vitesse : plateforme déjà ouverte une fois (ou passage d'une plateforme à l'autre) → on y va directement, sans la présentation */
    if (!direct && !build && window.__dsPlatGo && SL[k] && (k === 'ao' || k === 'calc' || signedNow())) { var sn = false; try { sn = localStorage.getItem('dsSeen_' + k) === '1'; } catch (e) {}
      if (sn || (window.__dsPlatCur && window.__dsPlatCur())) { if (V && !V.hidden) hideV(); window.__vitPass = Date.now(); window.__dsPlatGo('/' + LG + '/' + SL[k]); return true; } }
    if (!V) { V = document.createElement('div'); V.id = 'dsVit'; V.hidden = true; V.setAttribute('role', 'dialog'); V.setAttribute('aria-modal', 'true'); document.body.appendChild(V);
      V.addEventListener('keydown', function (e) { if ((e.key === 'Enter' || e.key === ' ') && e.target.matches && e.target.matches('.v-feat[data-v]')) { e.preventDefault(); e.target.click(); } });
      V.addEventListener('click', function (e) { var b = e.target.closest('[data-v]'); if (!b) return; var w = b.getAttribute('data-v'), k2 = curK, a2 = curA;
        if (w === 'feat') w = k2 === 'tg' ? 'enter' : 'demo'; /* 2026-12-04 : une carte « fonction » ouvre la plateforme */
        if (w === 'enter') { if (signedNow()) { pass(a2); return; } hideV(); if (window.__dsInLogin) window.__dsInLogin(k2); else pass(a2); return; }
        if (w === 'demo') { if (k2 === 'ao' || k2 === 'calc') { pass(a2); return; } hideV(); if (window.__dsInLogin) window.__dsInLogin(k2, 'demo'); return; }
        if (w === 'man') { manOpen(curK); return; }
        if (w === 'manpdf') { manPdf(b, curK); return; }
        if (w === 'mn') { var mk = b.getAttribute('data-mk'); if (MANS[mk]) manOpen(mk); return; }
        if (w === 'acct') { var sg = window.__dsAcctSigned ? window.__dsAcctSigned() : signedNow(); hideV(); if (!sg && window.__dsInLogin) window.__dsInLogin('ges'); else if (window.__dsAcctAct) window.__dsAcctAct(); return; }
        if (w === 'back') { goBack(); return; }
        if (w === 'plats') { if (window.innerWidth <= 900) { showPlats(); return; } hideV(); if (window.__dsMLaunch) window.__dsMLaunch(); return; }
        if (w === 'pk') { if (b.getAttribute('data-pk') === 'dom') { hideV(); if (window.__dsPlatGo) window.__dsPlatGo('/' + LG + '/plateforme-domotique'); return; } show(b.getAttribute('data-pk'), null, false); return; }
        if (w === 'reg') { hideV(); if (window.__dsInLogin) window.__dsInLogin(k2, 'reg'); } });
      window.addEventListener('resize', place); window.addEventListener('scroll', place, { passive: true }); setInterval(place, 400);
      document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && V && !V.hidden && !curD) hideV(); }); }
    var L = document.getElementById('dsLaunch'); if (L) L.hidden = true; var lg = document.getElementById('dsLogin'); if (lg) lg.hidden = true;
    curD = !!direct; var wasOpen = V && !V.hidden; if (wasOpen && VIEW && !noStk) STK.push(VIEW); VIEW = { k: k, a: a || null, d: !!direct }; curK = k; curA = a || null; V.innerHTML = render(k); try { if (window.__dsVitPost) window.__dsVitPost(k, V, LG); } catch (x) {} if (!direct && window.__dsPlatPre && (k === 'ao' || k === 'calc' || signedNow())) setTimeout(function () { if (curK === k) window.__dsPlatPre(k); }, 250); V.hidden = false; if (!curD && !wasOpen && !pushed) { try { history.pushState(Object.assign({}, history.state || {}, { dsVit: 1 }), '', location.href); pushed = true; } catch (e) {} } V.scrollTop = 0; place(); srvChk(); return true; }
  /* iPhone : « 5 plateformes » affiche les 5 plateformes sous l'en-tête ; un appui ouvre la présentation (2026-11-02) */
  var PN = { fr: ['Marchés publics', 'Calcul photométrique', 'Gestion d\'entreprise', 'CMS TALQ', 'Domotique', 'Nos 5 plateformes'], it: ['Gare d\'appalto', 'Calcolo illuminotecnico', 'Gestione aziendale', 'CMS TALQ', 'Domotica', 'Le nostre 5 piattaforme'], en: ['Public tenders', 'Lighting calculation', 'Business management', 'CMS TALQ', 'Home automation', 'Our 5 platforms'], es: ['Licitaciones públicas', 'Cálculo luminotécnico', 'Gestión empresarial', 'CMS TALQ', 'Domótica', 'Nuestras 5 plataformas'], ar: ['الصفقات العمومية', 'الحساب الضوئي', 'تدبير المقاولة', 'CMS TALQ', 'المنزل الذكي', 'منصاتنا الخمس'] }[LG];
  var PIC = [['ao', 'c1', '<path d="M3 21h18M5 21V10M19 21V10M9 21v-7M15 21v-7M3 10l9-6 9 6z"/>'], ['calc', 'c2', '<path d="M12 3v2M5 8l1.5 1.5M19 8l-1.5 1.5M8 15a4 4 0 1 1 8 0v3H8z"/>'], ['ges', 'cb', '<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M9 13h6M9 17h4"/>'], ['tg', 'c5', '<path d="M8 21V5a2 2 0 0 1 2-2h4M6 21h6M14 3c3 0 5 2 5 5M14 7c1 0 2 1 2 2"/>'], ['dom', 'c3', '<path d="M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z"/>']];
  function showPlats(noStk) { var fresh = !V || V.hidden; if (!V) show('ao', null, false, false, true); var wasOpen = !fresh; if (fresh) STK = []; if (wasOpen && VIEW && !VIEW.p && !noStk) STK.push(VIEW); VIEW = { p: 1 }; curK = null; curD = false;
    V.innerHTML = '<div class="v-vin"' + (LG === 'ar' ? ' dir="rtl"' : '') + '><button type="button" hidden data-v="back"></button><h3 style="margin-top:2px">' + PN[5] + '</h3><div class="v-p4">' + PIC.map(function (p, i) { return '<button type="button" class="v-card v-p4b" data-v="pk" data-pk="' + p[0] + '"><span class="v-ic v-' + p[1] + '"><svg viewBox="0 0 24 24" aria-hidden="true">' + p[2] + '</svg></span><b>' + PN[i] + '</b></button>'; }).join('') + '</div>' + platMan() + '</div>';
    V.hidden = false; if (!wasOpen && !pushed) { try { history.pushState(Object.assign({}, history.state || {}, { dsVit: 1 }), '', location.href); pushed = true; } catch (e) {} } V.scrollTop = 0; place(); }
  function platMan() { var t = mt(), sg = window.__dsAcctSigned ? window.__dsAcctSigned() : signedNow(), C = ['#2E9B62', '#E07A00', '#9C8463', '#20808E', '#2F6FC0'];
    return '<h3 style="margin-top:16px">' + t[5] + '</h3><div class="v-mn">' + PIC.map(function (p, i) { var ok = !!MANS[p[0]]; return '<button type="button" class="v-card v-mnb' + (ok ? '' : ' v-soon') + '"' + (ok ? ' data-v="mn" data-mk="' + p[0] + '"' : ' disabled') + '><span class="v-cov2" aria-hidden="true" style="background:linear-gradient(135deg,' + C[i] + 'cc,' + C[i] + ')"><b>D-SLS</b><span>MANUEL</span></span><span><b>' + PN[i] + '</b><small>' + (ok ? '📘 ' + t[2] : t[6]) + '</small></span></button>'; }).join('') + '</div>'
      + '<button type="button" class="v-btn v-acct' + (sg ? ' v-out' : '') + '" data-v="acct"><svg viewBox="0 0 24 24" aria-hidden="true">' + (sg ? '<path d="M12 3v8"/><path d="M6.3 6.3a8 8 0 1 0 11.4 0"/>' : '<path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4"/><path d="M10 17l5-5-5-5"/><path d="M15 12H3"/>') + '</svg>' + (sg ? t[7] : t[8]) + '</button>'; }
  window.__dsVitPlats = showPlats;
  window.__dsVit = show; window.__dsVitK = function () { return V && !V.hidden ? curK : null; };
  document.addEventListener('click', function (e) { if (!V || V.hidden || curD) return; if (e.target.closest && !e.target.closest('#dsVit') && !e.target.closest('#dsM10') && !e.target.closest('.lg-hud, .lgh-panel, .theme-btn, #dslsFsBtn, #dsM10T, .search-btn, .utils') && e.target.closest('.utilbar, .topbar, .mb3d, .m3bar')) hideV(); }, true);
  /* 2026-11-02 : survol ou appui sur une plateforme → elle commence à se préparer (Marchés publics et Calcul toujours, Gestion et CMS TALQ si connecté) */
  ['pointerover', 'touchstart'].forEach(function (ev) { document.addEventListener(ev, function (e) { var a = e.target.closest && e.target.closest('a[href]'); if (!a || !window.__dsPlatPre) return; var u; try { u = new URL(a.href, location.href); } catch (x) { return; } if (u.origin !== location.origin) return; var k = key(u.pathname); if (!k) return; if (k === 'ao' || k === 'calc' || signedNow()) window.__dsPlatPre(k); }, { passive: true, capture: true }); });
  /* un clic sur une plateforme (barre, menu, liens de la page) → la vitrine d'abord */
  window.addEventListener('click', function (e) {
    if (e.button || e.ctrlKey || e.metaKey || e.shiftKey) return; var a = e.target.closest && e.target.closest('a[href]'); if (!a || (a.target && a.target !== '_self')) return;
    if (!e.isTrusted) return; /* navigation interne du site (connexion, inscription, démo) : jamais interceptée */
    if (window.__vitPass && Date.now() - window.__vitPass < 1500) { window.__vitPass = 0; return; }
    var u; try { u = new URL(a.href, location.href); } catch (x) { return; } if (u.origin !== location.origin) return; var k = key(u.pathname); if (!k) return;
    if (a.closest('#dsVit')) return; e.preventDefault(); e.stopPropagation(); e.stopImmediatePropagation(); show(k, a);
  }, true);
  /* page d'une plateforme ouverte directement (lien, Google) sans être connecté : la vitrine d'abord */
  (function () { var k = key(location.pathname); if (!k || k === 'ges' || k === 'tg') return; if (/[?&]dsin=1/.test(location.search)) return; try { if (sessionStorage.getItem('dsLgKeep')) { sessionStorage.removeItem('dsLgKeep'); return; } } catch (x) {}
    fetch('/api/sso-state.php', { credentials: 'include', cache: 'no-store' }).then(function (r) { return r.json(); }).then(function (j) { if (j && j.in) return; var go = function () { if (window.__dsLocked && window.__dsLocked() && window.__dsInLogin) { window.__dsInLogin(k); return; } show(k, null, true); }; if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', go); else go(); }).catch(function () {}); })();
})();
/* 2026-11-01 — la recherche du haut cherche dans la plateforme ouverte : Marchés publics (lieu, pays, région, ville, référence, mots-clés),
   Calcul photométrique (luminaires), Gestion d'entreprise (clients, documents, articles, pages), CMS TALQ (lieux, sites). Sans plateforme : recherche du site. */
(function () { if (window.__dsSrchP) return; window.__dsSrchP = 1; var inF = false; try { inF = window.top !== window; } catch (e) { inF = true; } if (inF) return;
  var LG = (location.pathname.match(/^\/(fr|it|en|es|ar)\//) || [0, 'fr'])[1];
  var PH = {
    fr: { ao: 'Marchés : ville, région, pays, référence, mot-clé…', calc: 'Luminaire : référence ou nom…', ges: 'Gestion : client, facture, article, page…', tg: 'CMS TALQ : ville, site, adresse…', dom: 'Domotique : « éteins le salon », « 21 degrés au salon »…' },
    it: { ao: 'Gare: città, regione, paese, riferimento, parola chiave…', calc: 'Apparecchio: riferimento o nome…', ges: 'Gestione: cliente, fattura, articolo, pagina…', tg: 'CMS TALQ: città, sito, indirizzo…', dom: 'Domotica: chiedi alla casa…' },
    en: { ao: 'Tenders: city, region, country, reference, keyword…', calc: 'Luminaire: reference or name…', ges: 'Management: customer, invoice, item, page…', tg: 'CMS TALQ: city, site, address…', dom: 'Home automation: ask the home…' },
    es: { ao: 'Licitaciones: ciudad, región, país, referencia, palabra clave…', calc: 'Luminaria: referencia o nombre…', ges: 'Gestión: cliente, factura, artículo, página…', tg: 'CMS TALQ: ciudad, sitio, dirección…', dom: 'Domótica: pregunta a la casa…' },
    ar: { ao: 'الصفقات: مدينة، جهة، بلد، مرجع، كلمة…', calc: 'وحدة إنارة: مرجع أو اسم…', ges: 'التدبير: زبون، فاتورة، مادة، صفحة…', tg: 'CMS TALQ: مدينة، موقع، عنوان…', dom: 'المنزل الذكي: اطلب من المنزل…' } }[LG];
  /* plateforme ouverte dans le site (cadre) ou page de la plateforme ouverte directement (Marchés publics, Calcul photométrique) */
  var PG = (/\/(appels-offres|etude-photometrique)(\.html)?\/?$/.exec(location.pathname) || [])[1]; PG = PG === 'appels-offres' ? 'ao' : PG ? 'calc' : null;
  function cur() { var c = window.__dsPlatCur ? window.__dsPlatCur() : null; return c || PG; }
  function isHdr(t) { return t && t.tagName === 'INPUT' && (t.type === 'search' || t.type === 'text') && !!t.closest('.topbar .utils, #s50'); }
  function fr(k) { if (k === PG && !(window.__dsPlatCur && window.__dsPlatCur())) return { w: window, d: document }; var f = window.__dsPlatFrame && window.__dsPlatFrame(k); if (!f || !f.__ok) return null; try { return { w: f.contentWindow, d: f.contentDocument }; } catch (e) { return null; } }
  function setReact(i, v) { var d = Object.getOwnPropertyDescriptor(Object.getPrototypeOf(i), 'value'); if (d && d.set) d.set.call(i, v); else i.value = v; i.dispatchEvent(new Event('input', { bubbles: true })); }
  function closeS50() { var o = document.getElementById('s50'); if (!o || !o.classList.contains('on')) return; var x = [].slice.call(o.querySelectorAll('button')).filter(function (b) { return /exit|fermer|chiudi|close|cerrar|إغلاق/i.test(b.textContent + ' ' + (b.getAttribute('aria-label') || '')); })[0]; if (x) x.click(); else document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true })); }
  var aoT = null;
  function send(k, v, enter) { var F = fr(k); if (!F) return;
    try {
      if (k === 'ao') { clearTimeout(aoT); if (!v) return; var run = function () { if (F.w.__aoAsk) F.w.__aoAsk(v); else { var q = F.d.querySelector('.dQ'); if (q) { setReact(q, v); q.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true })); } } };
        if (enter) run(); else if (v.length >= 3) aoT = setTimeout(run, 1300); return; }
      if (k === 'dom') { if (enter && v && typeof F.w.dsDomAsk === 'function') F.w.dsDomAsk(v); return; }
      if (k === 'calc') { var q2 = F.d.getElementById('etu-q'); if (q2) { setReact(q2, v); var r2 = q2.getBoundingClientRect(); if (enter || r2.top < 0 || r2.bottom > F.w.innerHeight) F.w.scrollTo(0, Math.max(0, r2.top + F.w.pageYOffset - 90)); } return; }
      if (k === 'ges') { var g = F.d.getElementById('globalSearchInput'); if (g) g.value = v; if (typeof F.w.globalSearch === 'function') F.w.globalSearch(v); var r = F.d.getElementById('gsResults'); if (r) { if (r.parentNode !== F.d.body) { F.d.body.appendChild(r); var cs = F.d.createElement('style'); cs.textContent = 'body>#gsResults{position:fixed!important;top:10px!important;right:16px!important;left:auto!important;width:min(560px,calc(100vw - 32px))!important;max-height:72vh!important;overflow:auto!important;z-index:2147483000!important;display:none!important;border-radius:14px!important;box-shadow:0 18px 50px rgba(0,0,0,.35)!important}body>#gsResults.open{display:block!important}@media(max-width:900px){body>#gsResults{top:72px!important;right:8px!important;width:calc(100vw - 16px)!important}}'; F.d.head.appendChild(cs);
            F.d.addEventListener('click', function (e) { if (!e.target.closest('#gsResults')) r.classList.remove('open'); }); } r.classList.toggle('open', v.length >= 1); if (enter && v) { var it = r.querySelector('.gs-item, [data-act], [data-h], [onclick]'); if (it) it.click(); r.classList.remove('open'); } } return; }
      if (k === 'tg') { var all = [].slice.call(F.d.querySelectorAll('input[type=text]')).filter(function (i) { return /rechercher|search|cerca|buscar|بحث/i.test(i.placeholder || ''); }), t = all.filter(function (i) { return i.offsetParent !== null; })[0];
        /* téléphone : la barre de recherche de la CMS TALQ est cachée ; seules ses propositions de lieux s'affichent, juste sous la barre du site */
        if (!t && all[0]) { t = all[0]; var C = t.parentElement && t.parentElement.parentElement; if (C) { C.setAttribute('data-dsps', '1'); t.parentElement.setAttribute('data-dspw', '1');
            if (!F.d.getElementById('dsTgPs')) { var s3 = F.d.createElement('style'); s3.id = 'dsTgPs'; s3.textContent = 'html.ds-tgs header{display:block!important;position:fixed!important;top:0!important;left:0!important;right:0!important;height:0!important;padding:0!important;margin:0!important;overflow:visible!important;background:none!important;border:0!important;box-shadow:none!important;z-index:99999!important;visibility:hidden!important}html.ds-tgs header *:has([data-dsps]){display:block!important;visibility:hidden!important;height:0!important;padding:0!important;margin:0!important;overflow:visible!important;position:static!important}html.ds-tgs [data-dsps]{visibility:visible!important;position:fixed!important;top:2px!important;left:8px!important;right:8px!important;height:0!important;display:block!important}html.ds-tgs [data-dspw]{height:0!important;overflow:hidden!important;visibility:hidden!important}'; F.d.head.appendChild(s3); }
            F.d.documentElement.classList.toggle('ds-tgs', v.length > 0); } }
        if (t) { setReact(t, v); if (enter) t.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true })); } return; }
    } catch (e) {} }
  ['input', 'keydown', 'keyup', 'focus', 'focusin', 'click', 'mousedown'].forEach(function (ev) {
    window.addEventListener(ev, function (e) { var t = e.target; if (!isHdr(t)) return; var k = cur(); if (!k) return;
      e.stopImmediatePropagation(); if (ev === 'keydown') { if (e.key === 'Enter') { e.preventDefault(); send(k, t.value.trim(), true); if (t.closest('#s50')) closeS50(); } else if (e.key === 'Escape') { t.value = ''; send(k, '', false); t.blur(); } }
      if (ev === 'input') { if (t.closest('#s50')) return; send(k, t.value.trim(), false); } }, true); });
  /* iPhone / téléphone : la loupe ouvre une barre de recherche de la plateforme, sous l'en-tête ; les résultats restent visibles en dessous (2026-11-01) */
  var MB = null;
  function topY() { var b = 0; ['.utilbar', '.topbar', '.mb3d', '.m3bar', '#dsFsBar'].forEach(function (q) { var el = document.querySelector(q); if (!el) return; var r = el.getBoundingClientRect(), cs = getComputedStyle(el); if (cs.display !== 'none' && cs.visibility !== 'hidden' && r.height > 0 && r.top < 220) b = Math.max(b, r.bottom); }); return Math.max(0, Math.round(b)); }
  function mbOpen(k) { if (!MB) { var st = document.createElement('style'); st.textContent = 'html body #dsPS{position:fixed!important;left:0!important;right:0!important;z-index:2147482970!important;display:flex!important;flex-direction:row!important;flex-wrap:nowrap!important;gap:8px!important;align-items:center!important;margin:0!important;height:auto!important;padding:8px max(12px,env(safe-area-inset-right)) 8px max(12px,env(safe-area-inset-left))!important;background:#EEF1F4!important;border:0!important;border-bottom:2px solid #F68A00!important;box-shadow:0 6px 16px rgba(0,0,0,.18)!important;box-sizing:border-box!important}html body #dsPS[hidden]{display:none!important}html[data-theme=night] body #dsPS{background:#3A4048!important}html body #dsPS .ps-in{flex:1 1 auto!important;min-width:0!important;width:auto!important;height:44px!important;margin:0!important;border-radius:12px!important;border:1px solid #C9CED6!important;background:#fff!important;color:#1E252C!important;font:600 16px system-ui,-apple-system,sans-serif!important;padding:0 12px!important;outline:none!important;box-shadow:none!important;-webkit-appearance:none!important;appearance:none!important}html[data-theme=night] body #dsPS .ps-in{background:#4E555F!important;border-color:#5D6570!important;color:#fff!important}html body #dsPS .ps-in::placeholder{color:#7A838E!important;opacity:1!important}html[data-theme=night] body #dsPS .ps-in::placeholder{color:#C9CED6!important}html body #dsPS .ps-in:focus{border:2px solid #F68A00!important}html body #dsPS .ps-b{flex:0 0 44px!important;width:44px!important;height:44px!important;min-width:0!important;margin:0!important;padding:0!important;display:grid!important;place-items:center!important;border-radius:12px!important;border:1px solid #C9CED6!important;background:linear-gradient(#fff,#F4F6F8)!important;box-shadow:0 3px 0 #AEB5BF!important;color:#1E252C!important;cursor:pointer!important;font-size:0!important}html body #dsPS .ps-b::before,html body #dsPS .ps-b::after{content:none!important;display:none!important}html[data-theme=night] body #dsPS .ps-b{background:linear-gradient(#5A626D,#454C55)!important;border-color:#5D6570!important;box-shadow:0 3px 0 #262B31!important;color:#fff!important}html body #dsPS .ps-go,html[data-theme] body #dsPS .ps-go{background:linear-gradient(#FFB040,#F68A00)!important;border-color:#B86A00!important;box-shadow:0 3px 0 #B86A00!important;color:#1E1407!important}html body #dsPS .ps-x{flex:0 0 auto!important;width:auto!important;min-width:44px!important;padding:0 12px!important;font:800 15px/1 system-ui,-apple-system,sans-serif!important;opacity:1!important;color:#1E252C!important;-webkit-text-fill-color:#1E252C!important;text-shadow:none!important}html[data-theme=night] body #dsPS .ps-x{color:#fff!important;-webkit-text-fill-color:#fff!important}html body #dsPS .ps-xx{font:900 20px/1 system-ui,-apple-system,sans-serif!important;color:inherit!important;display:block!important;visibility:visible!important}html body #dsPS svg{width:20px!important;height:20px!important;fill:none!important;stroke:currentColor!important;stroke-width:2.4!important;stroke-linecap:round!important;stroke-linejoin:round!important;display:block!important}html.ds-ps #dsPlat{margin-top:62px!important}';
      document.head.appendChild(st); MB = document.createElement('div'); MB.id = 'dsPS'; MB.hidden = true; MB.setAttribute('role', 'search');
      MB.innerHTML = '<input class="ps-in" type="search" enterkeyhint="search" autocomplete="off" autocapitalize="off" spellcheck="false"><button type="button" class="ps-b ps-go" aria-label="OK"><svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/></svg></button><button type="button" class="ps-b ps-x" aria-label="Fermer"><b class="ps-xx">✕</b></button>'; document.body.appendChild(MB);
      var inp = MB.querySelector('input');
      inp.addEventListener('input', function () { var k2 = cur(); if (k2) send(k2, inp.value.trim(), false); });
      var go = function () { var k2 = cur(); if (k2) send(k2, inp.value.trim(), true); inp.blur(); };
      inp.addEventListener('keydown', function (e) { if (e.key === 'Enter') { e.preventDefault(); go(); } });
      MB.querySelector('.ps-go').addEventListener('click', go);
      MB.querySelector('.ps-x').addEventListener('click', function () { var k2 = cur(); inp.value = ''; if (k2) send(k2, '', false); mbHide(); });
      var pl = function () { if (MB && !MB.hidden) { MB.style.top = topY() + 'px'; if (!cur()) mbHide(); } }; window.addEventListener('scroll', pl, { passive: true }); window.addEventListener('resize', pl); setInterval(pl, 300); }
    var i = MB.querySelector('input'); if (MB.__k !== k) { i.value = ''; MB.__k = k; } i.placeholder = PH[k]; i.setAttribute('aria-label', PH[k]); MB.style.top = topY() + 'px'; MB.hidden = false; document.documentElement.classList.add('ds-ps'); try { i.focus(); } catch (e) {} }
  function mbHide() { if (MB) MB.hidden = true; document.documentElement.classList.remove('ds-ps'); }
  window.addEventListener('click', function (e) { var b = e.target.closest && e.target.closest('.search-btn'); if (!b || (e.target.tagName === 'INPUT')) return; var k = cur(); if (!k || window.innerWidth > 900) return;
    e.preventDefault(); e.stopImmediatePropagation(); if (MB && !MB.hidden) { mbHide(); return; } mbOpen(k); }, true);
  /* le texte d'aide du champ suit la plateforme ouverte ; on vide le champ en changeant de plateforme */
  var orig = new WeakMap();
  setInterval(function () { var k = cur() || '';
    [].forEach.call(document.querySelectorAll('.topbar .utils input[type=search], #s50 input'), function (i) { if (i.__dsK === k) return; var was = i.__dsK !== undefined; i.__dsK = k; if (!orig.has(i)) orig.set(i, i.placeholder); i.placeholder = k ? PH[k] : orig.get(i); i.setAttribute('aria-label', i.placeholder); if (was) i.value = ''; }); }, 250);
})();
/* 2026-11-02 — en-tête iPhone n° 10 : FR, Écran et Jour/Nuit à côté du logo ; en haut, « ‹ Retour » + « ⊞ 5 plateformes » et les 5 plateformes en couleur */
(function () { if (window.__dsM10) return; window.__dsM10 = 1; var inF = false; try { inF = window.top !== window; } catch (e) { inF = true; } if (inF) return;
  var de = document.documentElement, LG = (location.pathname.match(/^\/(fr|it|en|es|ar)\//) || [0, 'fr'])[1], MAXW = 900, on = false, MOVED = [], BAND = null, TOOLS = null;
  var TX = { fr: ['Retour', '5 plateformes', 'Marchés', 'Calcul', 'Gestion', 'CMS TALQ'], it: ['Indietro', '5 piattaforme', 'Gare', 'Calcolo', 'Gestione', 'CMS TALQ'], en: ['Back', '5 platforms', 'Tenders', 'Lighting', 'Business', 'CMS TALQ'], es: ['Volver', '5 plataformas', 'Licitaciones', 'Cálculo', 'Gestión', 'CMS TALQ'], ar: ['رجوع', '5 منصات', 'الصفقات', 'Photometric', 'التدبير', 'CMS TALQ'] }[LG];
  var PL = [['ao', 'appels-offres', 'g', '<path d="M3 21h18M5 21V10M19 21V10M9 21v-7M15 21v-7M3 10l9-6 9 6z"/>'], ['calc', 'etude-photometrique', 'o', '<path d="M12 3v2M5 8l1.5 1.5M19 8l-1.5 1.5M8 15a4 4 0 1 1 8 0v3H8z"/>'], ['ges', 'gestion-dslsg', 'b', '<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M9 13h6M9 17h4"/>'], ['tg', 'plateforme-lidarmesh', 't', '<path d="M8 21V5a2 2 0 0 1 2-2h4M6 21h6M14 3c3 0 5 2 5 5M14 7c1 0 2 1 2 2"/>']];
  var R = 'html.ds-m10:not(#z1):not(#z2):not(#z3) body ';
  var st = document.createElement('style'); st.id = 'dsM10Css';
  st.textContent = R + '.utilbar .ub-links{display:none!important}' + R + '.utilbar .utilbar-in{display:block!important;height:auto!important}' + R + '.utilbar{height:auto!important;min-height:0!important}'
    + R + '#dsM10{display:flex;flex-direction:column;gap:8px;padding:8px 0 10px}' + R + '#dsM10 .r{display:flex;gap:8px}' + R + '#dsM10 a,' + R + '#dsM10 button{flex:1 1 0;min-width:0;display:flex;align-items:center;justify-content:center;gap:7px;border-radius:13px;border:1px solid #262B31;background:linear-gradient(#4A525C,#3A4048);box-shadow:0 3px 0 #1B1F24;color:#fff;font:800 14px system-ui,-apple-system,sans-serif;text-decoration:none;cursor:pointer;-webkit-tap-highlight-color:transparent;padding:0;margin:0}'
    + R + '#dsM10 .r1 > *{height:42px}' + R + '#dsM10 .r1 .pl4{border:2px solid #F68A00;box-shadow:0 3px 0 #B86A00}' + R + '#dsM10 .r2 a{flex-direction:column;gap:4px;height:62px;font-size:11.5px}' + R + '#dsM10 .r2 a.on{border:2px solid #F68A00;box-shadow:0 3px 0 #B86A00}'
    + R + '#dsM10 a:active,' + R + '#dsM10 button:active{transform:translateY(2px);box-shadow:0 1px 0 #1B1F24}' + R + '#dsM10 svg{width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round;flex:none}'
    + R + '#dsM10 .ic{width:28px;height:28px;border-radius:9px;display:grid;place-items:center;color:#fff;box-shadow:0 2px 0 rgba(0,0,0,.2)}' + R + '#dsM10 .ic svg{width:17px;height:17px}' + R + '#dsM10 .g{background:linear-gradient(#5CC48A,#2E9B62)}' + R + '#dsM10 .o{background:linear-gradient(#FFB040,#F68A00)}' + R + '#dsM10 .b{background:linear-gradient(#C9B79C,#9C8566)}' + R + '#dsM10 .t{background:linear-gradient(#58B9C6,#20808E)}'
    + 'html.ds-m10[data-theme=day]:not(#z1):not(#z2):not(#z3) body #dsM10 a,html.ds-m10[data-theme=day]:not(#z1):not(#z2):not(#z3) body #dsM10 button{background:linear-gradient(#fff,#F4F6F8);border-color:#C9CED6;box-shadow:0 3px 0 #AEB5BF;color:#1E252C}'
    + 'html.ds-m10[data-theme=day]:not(#z1):not(#z2):not(#z3) body #dsM10 .pl4,html.ds-m10[data-theme=day]:not(#z1):not(#z2):not(#z3) body #dsM10 a.on{border-color:#F68A00;box-shadow:0 3px 0 #B86A00}'
    /* outils à côté du logo */
    + R + '.topbar .nav{display:flex!important;align-items:center!important;gap:6px!important}' + R + '.topbar .brand{margin-right:auto!important;flex:0 1 auto!important;min-width:0!important}' + R + '.topbar .brand{zoom:.8;flex:0 0 auto!important}' + R + '.utilbar .utilbar-in{padding:6px 0 4px!important}' + R + '#dsM10{padding:2px 0 6px!important}'
    + R + '#dsM10T{display:flex;gap:5px;align-items:center;order:2}' + R + '.topbar .utils{order:3}' + R + '.topbar .burger{order:4}'
    + R + '#dsM10T .tl{position:relative;width:42px;height:46px;border-radius:12px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;border:1px solid #262B31;background:linear-gradient(#4A525C,#3A4048);box-shadow:0 3px 0 #1B1F24;color:#fff;overflow:visible}'
    + 'html.ds-m10[data-theme=day]:not(#z1):not(#z2):not(#z3) body #dsM10T .tl{background:linear-gradient(#fff,#F4F6F8);border-color:#C9CED6;box-shadow:0 3px 0 #AEB5BF;color:#1E252C}'
    + R + '#dsM10T .tl svg{width:19px;height:19px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}' + R + '#dsM10T .tl small{font:800 9px/1 system-ui,-apple-system,sans-serif;color:#fff}' + 'html.ds-m10[data-theme=day]:not(#z1):not(#z2):not(#z3) body #dsM10T .tl small{color:#1E252C}'
    + R + '#dsM10T .tl > .lg-hud,' + R + '#dsM10T .tl > button{position:absolute!important;inset:0!important;width:auto!important;height:auto!important;margin:0!important;padding:0!important;min-width:0!important;border:0!important;background:none!important;box-shadow:none!important;z-index:2}'
    + R + '#dsM10T .tl > button,' + R + '#dsM10T .tl .lgh-btn{opacity:0!important}' + R + '#dsM10T .tl .lgh-btn{position:absolute!important;inset:0!important;width:100%!important;height:100%!important}'
    + R + '.topbar .burger{width:46px!important;min-width:0!important;padding:0!important;justify-content:center!important}' + R + '.topbar .burger span{display:none!important}'
    + R + '#dsVit .v-nav{display:none!important}';
  (document.head || de).appendChild(st);
  function curK() { var c = window.__dsPlatCur && window.__dsPlatCur(); if (c) return c; var v = document.getElementById('dsVit'); if (v && !v.hidden) { var e = v.querySelector('.v-eb'); } var m = /\/(appels-offres|etude-photometrique|gestion-dslsg|plateforme-lidarmesh)/.exec(location.pathname); return m ? { 'appels-offres': 'ao', 'etude-photometrique': 'calc', 'gestion-dslsg': 'ges', 'plateforme-lidarmesh': 'tg' }[m[1]] : null; }
  function build() { BAND = document.createElement('div'); BAND.id = 'dsM10';
    BAND.innerHTML = '<div class="r r1"><button type="button" class="bk"><svg viewBox="0 0 24 24"><path d="' + (LG === 'ar' ? 'M9 6l6 6-6 6' : 'M15 6l-6 6 6 6') + '"/></svg>' + TX[0] + '</button><button type="button" class="hm1" aria-label="' + ({ fr: 'Accueil', it: 'Home', en: 'Home', es: 'Inicio', ar: 'الرئيسية' }[LG] || 'Accueil') + '"><svg viewBox="0 0 24 24"><path d="M3 11l9-7 9 7"/><path d="M5 10v10h14V10"/><path d="M10 20v-5h4v5"/></svg></button><button type="button" class="pl4"><svg viewBox="0 0 24 24"><rect x="4" y="4" width="7" height="7" rx="2"/><rect x="13" y="4" width="7" height="7" rx="2"/><rect x="4" y="13" width="7" height="7" rx="2"/><rect x="13" y="13" width="7" height="7" rx="2"/></svg>' + TX[1] + '</button></div>'
      ;
    BAND.querySelector('.bk').addEventListener('click', function () { var v = document.getElementById('dsVit'); if (v && !v.hidden) { var b = v.querySelector('[data-v=back]'); if (b) { b.click(); return; } if (history.state && history.state.dsVit) { history.back(); return; } v.hidden = true; return; }
      if (de.classList.contains('ds-plat') && window.__dsInBack) { window.__dsInBack(); return; } var lc = document.getElementById('dsLogin'); if (lc && !lc.hidden) { lc.hidden = true; return; }
      /* 2026-11-02 : « Retour » ne sort jamais du site — bloqué sur l'accueil ; sinon page précédente du site, ou l'accueil si on vient d'ailleurs */
      if (atHome()) { bkOff(); return; } var ref = ''; try { ref = document.referrer ? new URL(document.referrer).origin : ''; } catch (x) {}
      if (ref === location.origin && history.length > 1) history.back(); else location.href = '/' + LG + '/'; });
    BAND.querySelector('.hm1').addEventListener('click', function () { var mo = document.getElementById('dsMan'); if (mo) mo.hidden = true; var v = document.getElementById('dsVit'); if (v && !v.hidden && window.__dsVitPop) { try { v.hidden = true; } catch (x) {} } var lc = document.getElementById('dsLogin'); if (lc) lc.hidden = true;
      if (de.classList.contains('ds-plat') && window.__dsGoHome) { window.__dsGoHome(); return; } if (/^\/((fr|it|en|ar|es|zh)\/?(index(\.html)?)?)?$/.test(location.pathname)) { window.scrollTo({ top: 0, behavior: 'smooth' }); return; } location.href = '/' + LG + '/'; });
    BAND.querySelector('.pl4').addEventListener('click', function () { var lc = document.getElementById('dsLogin'); if (lc) lc.hidden = true; if (window.__dsVitPlats) { window.__dsVitPlats(); return; } if (window.__dsMLaunch) window.__dsMLaunch(); });
    TOOLS = document.createElement('div'); TOOLS.id = 'dsM10T'; TOOLS.addEventListener('click', function (e) { var h = e.target.closest && e.target.closest('[data-t=home]'); if (!h) return; e.preventDefault(); e.stopPropagation(); if (window.__dsGoHome) window.__dsGoHome(); else location.href = '/' + LG + '/'; });
    TOOLS.innerHTML = '<span class="tl tl-home" data-t="home" role="button"><svg viewBox="0 0 24 24"><path d="M3 11l9-7 9 7"/><path d="M5 10v10h14V10"/></svg><small>' + ({ fr: 'Accueil', it: 'Home', en: 'Home', es: 'Inicio', ar: 'الرئيسية' }[LG] || 'Accueil') + '</small></span><span class="tl" data-t="lg"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"/></svg><small>' + LG.toUpperCase() + '</small></span><span class="tl" data-t="fs"><svg viewBox="0 0 24 24"><path d="M4 9V5h4M20 9V5h-4M4 15v4h4M20 15v4h-4"/></svg><small></small></span><span class="tl" data-t="th"><svg viewBox="0 0 24 24"></svg><small></small></span>'; }
  var SUN = '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>', MOON = '<path d="M20 14.5A8 8 0 0 1 9.5 4 8 8 0 1 0 20 14.5z"/>';
  var SEL = [['lg', '.utilbar .lg-hud'], ['fs', '#dslsFsBtn'], ['th', '.utilbar .theme-btn']];
  function grab() { SEL.forEach(function (s) { var tile = TOOLS.querySelector('[data-t=' + s[0] + ']'); if (tile.children.length > 2) return; var el = document.querySelector(s[1]); if (!el || TOOLS.contains(el)) return; MOVED.push([el, el.parentNode, el.nextSibling]); tile.appendChild(el); }); }
  function paintTools() { if (!TOOLS) return; var day = de.getAttribute('data-theme') === 'day', th = TOOLS.querySelector('[data-t=th]'), b = th.querySelector('button');
    th.querySelector('svg').innerHTML = day ? MOON : SUN; th.querySelector('small').textContent = (b && b.getAttribute('data-lb')) || (day ? { fr: 'Nuit', it: 'Notte', en: 'Night', es: 'Noche', ar: 'ليل' } : { fr: 'Jour', it: 'Giorno', en: 'Day', es: 'Día', ar: 'نهار' })[LG] || (day ? 'Nuit' : 'Jour');
    var fb = TOOLS.querySelector('[data-t=fs] button'); TOOLS.querySelector('[data-t=fs] small').textContent = (fb && fb.getAttribute('data-lb')) || 'Écran'; TOOLS.querySelector('[data-t=fs]').style.display = fb ? '' : 'none'; }
  function mark() { if (!BAND) return; var k = curK(), v = document.getElementById('dsVit'); if (v && !v.hidden && window.__dsVitK) k = window.__dsVitK(); [].forEach.call(BAND.querySelectorAll('[data-k]'), function (a) { a.classList.toggle('on', a.getAttribute('data-k') === k); }); }
  function enter() { var ub = document.querySelector('.utilbar .utilbar-in'), nav = document.querySelector('.topbar .nav'); if (!ub || !nav) return; if (!BAND) build();
    grab(); nav.appendChild(TOOLS); ub.appendChild(BAND); de.classList.add('ds-m10'); on = true; mark(); paintTools(); }
  function leave() { MOVED.reverse().forEach(function (m) { try { m[1].insertBefore(m[0], m[2] && m[2].parentNode === m[1] ? m[2] : null); } catch (e) {} }); MOVED = []; if (BAND && BAND.parentNode) BAND.remove(); if (TOOLS && TOOLS.parentNode) TOOLS.remove(); de.classList.remove('ds-m10'); on = false; }
  function atHome() { return /^\/((fr|it|en|ar|es|zh)\/?(index(\.html)?)?)?$/.test(location.pathname) && !de.classList.contains('ds-plat') && !(document.getElementById('dsVit') && !document.getElementById('dsVit').hidden) && !(document.getElementById('dsLogin') && !document.getElementById('dsLogin').hidden) && !(document.getElementById('dsLaunch') && !document.getElementById('dsLaunch').hidden); }
  function bkOff() { var b = BAND && BAND.querySelector('.bk'); if (b) b.classList.toggle('off', atHome()); }
  function check() { bkOff(); var want = window.innerWidth <= MAXW && !!document.querySelector('.utilbar .ub-links') && !!document.querySelector('.topbar .nav'); if (want && !on) enter(); else if (!want && on) leave(); if (on) { grab(); mark(); paintTools(); } }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', check); else check();
  window.addEventListener('resize', check); setInterval(check, 500); new MutationObserver(function () { if (on) paintTools(); }).observe(de, { attributes: true, attributeFilter: ['data-theme'] });
})();
/* catalogue complet des fonctions (FR) — [catégorie, icône, titre, ce que ça fait, votre avantage, [mode d'emploi en 3 étapes]] */
window.__DS_CAT = { fr: {
 ao: { cats: ['Rechercher', 'Filtrer', 'Comprendre', 'Suivre'], f: [
  ['Rechercher', '🎤', 'Recherche à la voix', 'Vous dites ce que vous cherchez, l\'IA comprend le lieu, l\'activité et la période.', 'La bonne liste en quelques secondes, même au volant ou sur chantier.', ['Touchez 🎤', 'Dites par ex. « éclairage public à Béni Mellal »', 'La liste s\'affiche, filtres déjà réglés']],
  ['Rechercher', '🔎', 'Recherche par mots-clés', 'Cherche dans l\'objet, l\'acheteur et le lieu de tous les marchés.', 'Vous retrouvez un marché même avec un seul mot.', ['Tapez un mot (lampadaire, câble, route…)', 'Appuyez sur Rechercher', 'Affinez avec les filtres']],
  ['Rechercher', '📑', 'Recherche par référence', 'Collez des références, prenez une photo ou importez un PDF, Excel, Word ou ZIP.', 'Tous vos marchés suivis retrouvés d\'un seul coup.', ['Touchez « Référence »', 'Collez, photographiez ou importez', 'Les marchés trouvés s\'affichent, ouverts et clôturés']],
  ['Rechercher', '🌐', 'Marchés du monde entier', 'Maroc, Tunisie, Afrique, Europe, Amériques, Moyen-Orient, Asie.', 'Une seule plateforme pour vos marchés nationaux et à l\'export.', ['Choisissez un continent', 'Puis un ou plusieurs pays', 'Le nombre de marchés s\'affiche par pays']],
  ['Filtrer', '📍', 'Région, province, commune', 'Filtre précis jusqu\'à la commune, avec le nombre de marchés.', 'Vous ne voyez que votre zone de travail.', ['Touchez 📍', 'Choisissez région puis province ou commune', 'Combinez avec l\'activité']],
  ['Filtrer', '🏛️', 'Type d\'acheteur', 'Public (État, collectivités), semi-public (offices, sociétés d\'État) ou privé.', 'Vous ciblez les clients qui vous correspondent.', ['Activez ou coupez chaque type', 'Le compteur se met à jour', 'Les résultats suivent aussitôt']],
  ['Filtrer', '💡', '22 secteurs d\'activité', 'Éclairage public, solaire, électricité, voirie, bâtiment, eau, informatique, santé…', 'Les marchés de votre métier, sans bruit autour.', ['Touchez « Toutes les activités »', 'Cochez vos secteurs ou « Seulement »', 'Le choix reste mémorisé']],
  ['Filtrer', '💰', 'Montant estimé', 'Tranches < 500 k, 500 k–2 M, 2–10 M, > 10 M ou montant libre.', 'Des marchés à la taille de votre entreprise.', ['Choisissez une tranche', 'Ou saisissez votre propre montant', 'Les estimations s\'affichent sur chaque marché']],
  ['Filtrer', '⏱️', 'Date limite et nouveautés', 'Clôture dans 3, 7, 15 ou 30 jours ; publiés aujourd\'hui, hier, par jour.', 'Vous traitez d\'abord l\'urgent et le nouveau.', ['Touchez « ≤ 7 j » par exemple', 'Ou un jour de publication', 'Passez aux marchés ouverts, clôturés ou tous']],
  ['Comprendre', '🧠', 'Analyse du dossier par IA', 'Le dossier de consultation est résumé : pièces exigées, caution, dates, critères, points de vigilance.', 'Vous décidez en deux minutes si le marché vaut la peine.', ['Ouvrez un marché', 'Lancez l\'analyse du dossier', 'Lisez le résumé et les points à vérifier']],
  ['Comprendre', '🏆', 'Résultats des commissions', 'L\'entreprise retenue et le montant sont reliés au marché quand ils sont publiés.', 'Vous connaissez les prix gagnants pour mieux chiffrer.', ['Passez aux marchés clôturés', 'Ouvrez un marché', 'Consultez le résultat publié']],
  ['Comprendre', '✦', 'Assistant IA', 'Posez une question sur les marchés en langage courant.', 'Une aide immédiate, sans chercher dans les menus.', ['Touchez « Assistant IA »', 'Posez votre question', 'Suivez la réponse ou le lien proposé']],
  ['Suivre', '⭐', 'Ma sélection', 'Gardez les marchés intéressants dans une liste personnelle.', 'Vos opportunités au même endroit, sur PC et iPhone.', ['Touchez l\'étoile d\'un marché', 'Ouvrez « Ma sélection »', 'Classez : à traiter, en attente…']],
  ['Suivre', '📥', 'Mon dépôt', 'Suivez les marchés auxquels vous répondez, jusqu\'au dépôt de l\'offre.', 'Aucune date limite oubliée.', ['Marquez un marché « dépôt »', 'Retrouvez-le dans « Mon dépôt »', 'Le compte à rebours reste visible']],
  ['Suivre', '🔔', 'Alertes par e-mail', 'Chaque nouveau marché qui correspond à vos activités et zones vous est envoyé.', 'Vous êtes prévenu le jour même de la publication.', ['Créez votre compte gratuit', 'Ouvrez « Configuration des alertes »', 'Choisissez activités et zones']] ] },
 calc: { cats: ['Projet', 'Luminaires', 'Voie et implantation', 'Calcul et norme', 'Résultats et rapport'], f: [
  ['Projet', '📄', 'Lecture automatique du CPS / DCE', 'Importez le PDF, Word ou ZIP du marché, ou collez le texte : commune, maître d\'ouvrage, n° de marché et prescriptions sont remplis.', 'Pas de ressaisie, pas d\'oubli des exigences du marché.', ['Touchez « Importer le CPS / RC / DCE »', 'Choisissez le fichier', 'Vérifiez les champs remplis']],
  ['Projet', '💾', 'Enregistrer et rouvrir une étude', 'Vos études sont gardées dans votre compte.', 'Vous reprenez ou modifiez une étude à tout moment.', ['Touchez « Enregistrer l\'étude »', 'Plus tard : « Ouvrir une étude »', 'Choisissez dans la liste']],
  ['Projet', '📐', 'Import de plan DXF / DWG', 'Importez le plan de la voie depuis votre logiciel de dessin.', 'L\'étude part du vrai terrain.', ['Touchez « Importer un projet DXF / DWG »', 'Choisissez le plan', 'Contrôlez les dimensions']],
  ['Luminaires', '💡', '13 luminaires D-SLS prêts', 'LOTUS, Lanterne Royale, colonne, lanternes, Empire, Cloche, Médina, kit de rénovation, projecteur 25M, solaire…', 'Chaque modèle avec sa photométrie mesurée, prêt à calculer.', ['Touchez une photo de luminaire', 'Choisissez la puissance', 'Le calcul se fait aussitôt']],
  ['Luminaires', '📂', 'Autre fabricant : LDT / IES', 'Importez le fichier photométrique de n\'importe quel luminaire.', 'Vous comparez objectivement plusieurs fabricants.', ['Touchez « Autre fabricant »', 'Importez le fichier LDT ou IES', 'Comparez les résultats']],
  ['Luminaires', '➕', 'Plusieurs luminaires dans le projet', 'Chaussée, trottoirs et zones piétonnes avec des modèles différents.', 'Un seul projet pour toute la rue.', ['Touchez « + Ajouter un luminaire »', 'Choisissez modèle et quantité', 'Chaque zone est calculée']],
  ['Voie et implantation', '🛣️', 'Types d\'étude et de voie', 'Rue, boulevard à 2 chaussées, carrefour, place, parking, terrain de sport.', 'Le même outil pour tous vos projets.', ['Choisissez le type d\'étude', 'Puis le type de voie', 'Les zones se créent seules']],
  ['Voie et implantation', '📏', 'Profil de voie', 'Largeur, nombre de voies, terre-plein, trottoirs de chaque côté.', 'Le calcul correspond exactement à votre rue.', ['Saisissez les largeurs', 'Indiquez les voies et trottoirs', 'Le plan se redessine']],
  ['Voie et implantation', '🏗️', 'Implantation des mâts', 'Disposition, hauteur de feu, avancée, inclinaison, interdistance.', 'Vous testez plusieurs variantes en quelques secondes.', ['Choisissez la disposition', 'Réglez hauteur et interdistance', 'Regardez le résultat changer']],
  ['Calcul et norme', '✅', 'Norme EN 13201', 'Classes M, C et P : luminance, éclairement, uniformités, éblouissement TI.', 'Vous savez si le projet est conforme, critère par critère.', ['Choisissez la classe demandée', 'Lisez « conforme » ou les écarts', 'Corrigez puis recalculez']],
  ['Calcul et norme', '🧭', 'Assistant de choix des classes', 'Vous répondez à quelques questions (trafic, vitesse…) selon CEN/TR 13201-1.', 'La bonne classe, justifiée, sans être spécialiste.', ['Ouvrez l\'assistant', 'Répondez aux questions', 'La classe proposée est appliquée']],
  ['Calcul et norme', '⚡', 'Solution conforme automatique', 'La plateforme cherche la puissance minimale qui respecte la norme.', 'Moins de watts, moins de facture d\'électricité, offre plus compétitive.', ['Touchez « Solution conforme automatique »', 'Attendez la recherche', 'Gardez ou ajustez la solution']],
  ['Calcul et norme', '🧹', 'Facteur de maintenance et revêtement', 'Détail selon CIE 154 et type de revêtement (R1 à R4).', 'Un calcul réaliste sur toute la durée de vie.', ['Ouvrez « Facteur de maintenance »', 'Choisissez environnement et revêtement', 'Le calcul est mis à jour']],
  ['Calcul et norme', '🌍', 'Énergie, coût global et CO₂', 'Consommation, coût sur la durée de vie et émissions de CO₂ selon les heures de fonctionnement.', 'Des arguments chiffrés pour convaincre la commune.', ['Indiquez les heures par an', 'Ouvrez « Efficacité énergétique »', 'Lisez coûts et CO₂']],
  ['Calcul et norme', '🌙', 'Lumière intrusive (CIE 150)', 'Contrôle de la lumière envoyée vers les façades et le ciel.', 'Moins de gêne pour les riverains et le ciel nocturne.', ['Ouvrez « Lumière intrusive »', 'Choisissez la zone environnementale', 'Vérifiez les limites']],
  ['Résultats et rapport', '🗺️', 'Plan, coupe et carte des valeurs', 'Vue en plan, coupe transversale, carte des éclairements ou luminances, courbe photométrique.', 'Vous voyez et montrez où la lumière arrive.', ['Regardez la vue en plan', 'Passez éclairement ↔ luminance', 'Ouvrez la coupe ou la courbe']],
  ['Résultats et rapport', '🧊', 'Vue 3D', 'La rue éclairée en trois dimensions.', 'Le client comprend le projet d\'un coup d\'œil.', ['Touchez « Vue 3D »', 'Tournez la vue', 'Faites une capture pour votre offre']],
  ['Résultats et rapport', '📕', 'Rapport PDF professionnel', 'Rapport complet, style clair ou sombre, version allégée ; export bloqué si l\'étude n\'est pas conforme.', 'Un document sérieux, prêt pour le dossier d\'appel d\'offres.', ['Choisissez le style', 'Touchez « Télécharger le PDF »', 'Envoyez-le par WhatsApp ou e-mail']],
  ['Résultats et rapport', '📤', 'Exports DXF, CSV, LDT, IES', 'Plan DXF, tableaux CSV et fichiers photométriques.', 'Vous réutilisez les résultats dans vos autres logiciels.', ['Touchez le format voulu', 'Le fichier est téléchargé', 'Ouvrez-le dans votre logiciel']] ] },
 ges: { cats: ['Vendre', 'Documents', 'Stock et achats', 'Projets', 'Finances', 'Fabrication', 'Équipe et outils'], f: [
  ['Vendre', '📊', 'Tableau de bord', 'Chiffre d\'affaires, impayés, devis en cours et tâches du jour.', 'L\'entreprise d\'un coup d\'œil, chaque matin.', ['Ouvrez la Gestion', 'Lisez « À faire aujourd\'hui »', 'Touchez une carte pour le détail']],
  ['Vendre', '🏢', 'Multi-sociétés', 'Plusieurs sociétés dans un seul compte, avec un groupe consolidé.', 'Vous gérez toutes vos sociétés sans changer d\'outil.', ['Touchez + à côté du nom de la société', 'Ajoutez une société', 'Passez de l\'une à l\'autre']],
  ['Vendre', '🎯', 'Pipeline commercial', 'Vos affaires en cours par étape, avec montant et probabilité.', 'Vous savez quoi relancer et ce qui va rentrer.', ['Ajoutez une affaire', 'Faites-la avancer d\'étape', 'Suivez le total prévu']],
  ['Vendre', '👥', 'Clients', 'Fiches clients avec contacts, documents et historique complet.', 'Toute la relation client au même endroit.', ['Créez la fiche client', 'Retrouvez ses devis et factures', 'Appelez ou écrivez depuis la fiche']],
  ['Vendre', '🏛️', 'Appels d\'offres et marchés publics', 'Préparez vos soumissions et suivez chaque marché jusqu\'au résultat.', 'Aucune pièce oubliée, aucune date dépassée.', ['Créez la soumission', 'Cochez les pièces prêtes', 'Suivez le résultat']],
  ['Vendre', '🔁', 'Relances', 'Relances des devis et des factures impayées, manuelles ou automatiques.', 'Vous êtes payé plus vite, sans y penser.', ['Ouvrez « Relances »', 'Choisissez les documents', 'Envoyez ou programmez']],
  ['Documents', '📝', 'Devis', 'Devis professionnels avec articles, remises et taxes, envoyés par e-mail.', 'Un devis propre en quelques minutes.', ['Touchez « Nouveau devis »', 'Ajoutez client et articles', 'Envoyez le PDF']],
  ['Documents', '🧾', 'Factures et avoirs', 'Le devis devient facture en un clic ; avoirs pour les corrections.', 'Pas de ressaisie, une numérotation conforme.', ['Ouvrez le devis accepté', 'Touchez « Facturer »', 'Envoyez la facture']],
  ['Documents', '➕', 'Facturation +', 'Factures récurrentes, acomptes et paiement en ligne.', 'Les abonnements et contrats se facturent tout seuls.', ['Créez un modèle récurrent', 'Choisissez la fréquence', 'Les factures partent à date']],
  ['Documents', '🚚', 'Bons de livraison, retour et commande', 'Tous les documents de la chaîne commerciale, reliés entre eux.', 'Le suivi complet de la commande à la livraison.', ['Créez le bon depuis le devis', 'Imprimez ou envoyez', 'Le stock se met à jour']],
  ['Documents', '💳', 'Règlements et avances', 'Encaissements, paiements partiels et avances clients.', 'Vous savez exactement qui vous doit quoi.', ['Ouvrez la facture', 'Enregistrez le règlement', 'Le solde est recalculé']],
  ['Documents', '✍️', 'Portail client et signatures', 'Le client consulte et signe ses devis en ligne.', 'Des accords plus rapides, sans papier.', ['Envoyez le lien au client', 'Il signe sur son téléphone', 'Le devis passe à « accepté »']],
  ['Stock et achats', '📦', 'Produits et stock', 'Articles, prix, stock en temps réel et alertes de seuil.', 'Vous ne manquez jamais d\'un produit.', ['Créez vos produits', 'Fixez le seuil d\'alerte', 'Suivez les mouvements']],
  ['Stock et achats', '🏷️', 'Entrepôt et codes-barres', 'Emplacements, inventaires et lecture de codes-barres avec le téléphone.', 'Un inventaire rapide et sans erreur.', ['Créez les emplacements', 'Scannez avec l\'iPhone', 'Validez l\'inventaire']],
  ['Stock et achats', '🤝', 'Fournisseurs et achats', 'Commandes fournisseurs, réceptions et factures d\'achat.', 'Vos achats maîtrisés et comparés.', ['Créez la commande', 'Réceptionnez la marchandise', 'Saisissez la facture d\'achat']],
  ['Stock et achats', '🚢', 'Importations', 'Suivi de vos importations : commandes, frais, dédouanement et coût de revient.', 'Le vrai prix de revient de chaque produit importé.', ['Créez le dossier d\'import', 'Ajoutez frais et droits', 'Le coût est réparti sur les produits']],
  ['Stock et achats', '🛡️', 'Parc installé et garanties', 'Chaque produit installé chez vos clients, avec sa garantie.', 'Un service après-vente rapide et des garanties suivies.', ['Enregistrez l\'installation', 'La garantie démarre', 'Retrouvez-la au moindre appel']],
  ['Projets', '📁', 'Projets et rentabilité', 'Budget, dépenses, heures et marge de chaque projet.', 'Vous savez quels chantiers rapportent vraiment.', ['Créez le projet', 'Reliez devis, achats et heures', 'Lisez la marge']],
  ['Projets', '🗓️', 'Tâches et calendrier', 'Tâches assignées, échéances et calendrier partagé.', 'Chacun sait ce qu\'il doit faire et quand.', ['Créez la tâche', 'Assignez-la', 'Suivez-la dans le calendrier']],
  ['Projets', '👷', 'Mode chantier', 'Écran simplifié pour le terrain : photos, avancement, matériel.', 'Les équipes renseignent le chantier depuis leur téléphone.', ['Ouvrez le mode chantier', 'Prenez des photos', 'Mettez à jour l\'avancement']],
  ['Finances', '🏦', 'Trésorerie et prévision', 'Soldes, encaissements à venir et prévision de trésorerie.', 'Vous anticipez les mois difficiles.', ['Ouvrez « Trésorerie »', 'Regardez la prévision', 'Planifiez vos dépenses']],
  ['Finances', '📒', 'Comptabilité générale', 'Plan comptable, écritures et saisie comptable.', 'Une comptabilité tenue au fil de l\'eau.', ['Les ventes et achats sont passés en écritures', 'Complétez les saisies', 'Consultez les comptes']],
  ['Finances', '🧮', 'Fiscalité, bilan et déclarations', 'TVA, impôt sur les sociétés, bilan et déclarations.', 'Des déclarations préparées sans stress.', ['Choisissez la période', 'Vérifiez les montants', 'Exportez la déclaration']],
  ['Finances', '🤝', 'Banque et expert-comptable', 'Rapprochement bancaire et accès pour votre expert-comptable.', 'Moins d\'allers-retours avec le cabinet.', ['Importez le relevé', 'Rapprochez les opérations', 'Partagez l\'accès au cabinet']],
  ['Finances', '👔', 'Paie, RH et notes de frais', 'Salaires, employés et remboursement des frais.', 'Le personnel géré dans le même outil.', ['Créez l\'employé', 'Préparez la paie du mois', 'Validez les notes de frais']],
  ['Finances', '🔐', 'Attestations et coffre-fort', 'Vos attestations administratives et documents sensibles rangés à part.', 'Les pièces des appels d\'offres toujours à jour et à portée de main.', ['Ajoutez l\'attestation', 'Indiquez sa date de validité', 'Vous êtes prévenu avant l\'expiration']],
  ['Finances', '💱', 'Devises', 'Documents et paiements en plusieurs devises.', 'Vous travaillez avec l\'étranger sans calculs à la main.', ['Choisissez la devise du document', 'Le taux est appliqué', 'Les rapports convertissent']],
  ['Fabrication', '🏭', 'Fabrication', 'Nomenclatures, ordres de fabrication, gammes, postes de travail, contrôle qualité.', 'Votre atelier suivi de la commande au produit fini.', ['Créez la nomenclature', 'Lancez l\'ordre de fabrication', 'Validez le contrôle qualité']],
  ['Équipe et outils', '🗂️', 'GED et générateur de documents', 'Tous vos fichiers classés ; modèles de documents remplis automatiquement.', 'Retrouvez n\'importe quel document en quelques secondes.', ['Déposez vos fichiers', 'Classez-les par dossier', 'Générez un document depuis un modèle']],
  ['Équipe et outils', '📜', 'Conformité, archivage et historique', 'Archivage des documents et historique de toutes les modifications.', 'Vous savez qui a fait quoi, et quand.', ['Ouvrez « Historique »', 'Filtrez par document ou personne', 'Consultez l\'archive']],
  ['Équipe et outils', '🔌', 'Intégrations', 'API, Microsoft 365 et serveur local.', 'La Gestion se connecte à vos outils existants.', ['Ouvrez « API & intégrations »', 'Choisissez le service', 'Suivez les étapes de connexion']],
  ['Équipe et outils', '📘', 'Manuel d\'utilisation intégré', 'Le mode d\'emploi complet est dans l\'application.', 'Une réponse à chaque question, sans appeler le support.', ['Ouvrez « Manuel d\'utilisation »', 'Cherchez le sujet', 'Suivez les étapes']] ] },
 tg: { cats: ['Exploitation', 'Terrain', 'Énergie et matériel', 'Analyse', 'Commercial', 'Administration'], f: [
  ['Exploitation', '📊', 'Tableau de bord', 'Sites, luminaires actifs, alertes, énergie et carte en temps réel.', 'L\'état de tout votre parc sur un écran.', ['Ouvrez le CMS TALQ', 'Regardez les compteurs', 'Touchez une carte pour le détail']],
  ['Exploitation', '📋', 'Inventaire de l\'existant', 'Recensement des points lumineux actuels : type, puissance, état, position.', 'La base pour chiffrer et planifier la rénovation.', ['Ouvrez « Inventaire »', 'Ajoutez ou importez les points', 'Exportez le bilan']],
  ['Exploitation', '🗺️', 'Installations et sites', 'Vos sites et lampadaires sur la carte, avec leur état en couleur.', 'Vous voyez tout votre éclairage depuis le bureau.', ['Ouvrez « Sites »', 'Zoomez sur une rue', 'Touchez un lampadaire']],
  ['Exploitation', '💡', 'Fiches luminaires', 'Chaque luminaire avec ses caractéristiques, réglages et historique.', 'Toute l\'information d\'un point lumineux en un clic.', ['Ouvrez la fiche', 'Consultez réglages et historique', 'Modifiez si besoin']],
  ['Exploitation', '🌗', 'Gradation et calendrier', 'Programmes horaires et astronomiques (lever et coucher du soleil), par rue ou par point.', 'La bonne lumière au bon moment, moins d\'énergie consommée.', ['Créez un programme', 'Appliquez-le à une zone', 'Suivez l\'économie']],
  ['Exploitation', '🚨', 'Alertes', 'Lampe, driver, communication ou batterie : chaque défaut est signalé.', 'Vous intervenez avant les plaintes.', ['Ouvrez « Alertes »', 'Voyez le point en défaut', 'Créez un ticket en un clic']],
  ['Exploitation', '🛠️', 'Maintenance et tickets SAV', 'Tickets d\'intervention, suivi et clôture.', 'Chaque panne suivie jusqu\'à la réparation.', ['Créez le ticket', 'Assignez le technicien', 'Clôturez après intervention']],
  ['Terrain', '⚙️', 'Mise en service et Zero-Touch', 'Mise en service des contrôleurs, y compris Zhaga, sans configuration manuelle.', 'Une installation rapide, sans erreur de réglage.', ['Posez le contrôleur', 'Il s\'annonce tout seul', 'Validez dans la plateforme']],
  ['Terrain', '📲', 'Enregistrement des appareils', 'Ajout des appareils sur le terrain avec position GPS.', 'Chaque appareil placé au bon endroit sur la carte.', ['Ouvrez l\'enregistrement', 'Scannez ou saisissez l\'appareil', 'La position GPS est ajoutée']],
  ['Terrain', '🚐', 'Tournée du technicien et GPS', 'Itinéraire optimisé des interventions ; techniciens visibles sur la carte.', 'Moins de kilomètres, plus d\'interventions par jour.', ['Sélectionnez les tickets', 'Lancez la tournée', 'Suivez les techniciens']],
  ['Terrain', '✅', 'Checklist et rapport d\'intervention', 'Contrôles à cocher sur place et rapport signé.', 'Des interventions documentées, preuves à l\'appui.', ['Ouvrez la checklist', 'Cochez et prenez des photos', 'Le rapport est généré']],
  ['Terrain', '🧊', 'Jumeau numérique', 'La copie numérique de votre installation.', 'Vous testez un changement avant de le faire sur le terrain.', ['Ouvrez le jumeau numérique', 'Choisissez un site', 'Simulez le changement']],
  ['Énergie et matériel', '⚡', 'Suivi de l\'énergie', 'Consommation par site, par période et par luminaire.', 'Vos économies réelles, chiffres à l\'appui.', ['Ouvrez « Énergie »', 'Choisissez site et période', 'Exportez le rapport']],
  ['Énergie et matériel', '☀️', 'Photovoltaïque MPPT et batteries BMS', 'Production solaire, état de charge et santé des batteries des lampadaires solaires.', 'Des lampadaires solaires fiables toute la nuit.', ['Ouvrez « Photovoltaïque »', 'Contrôlez production et charge', 'Recevez les alertes batterie']],
  ['Énergie et matériel', '🎛️', 'DALI-2 DT8 et réglage des drivers', 'Gradation, température de couleur et configuration des drivers à distance.', 'Pas de nacelle pour changer un réglage.', ['Ouvrez « DALI-2 DT8 »', 'Choisissez le luminaire', 'Envoyez le réglage']],
  ['Énergie et matériel', '🔗', 'Protocole ouvert TALQ 2.7.1', 'Standard international de télégestion de l\'éclairage public.', 'Vous n\'êtes pas prisonnier d\'un seul fabricant.', ['Connectez la passerelle TALQ', 'Les appareils apparaissent', 'Pilotez-les comme les autres']],
  ['Énergie et matériel', '⬆️', 'Mise à jour à distance (OTA)', 'Les contrôleurs reçoivent leurs mises à jour sans déplacement.', 'Un parc toujours à jour, sans intervention.', ['Ouvrez « Mise à jour OTA »', 'Choisissez les appareils', 'Lancez la mise à jour']],
  ['Analyse', '🧠', 'Maintenance prédictive', 'L\'analyse des données repère les luminaires qui risquent de tomber en panne.', 'Vous remplacez avant la panne.', ['Ouvrez « Maintenance prédictive »', 'Consultez les points à risque', 'Planifiez l\'intervention']],
  ['Analyse', '🔥', 'Carte de chaleur', 'Consommation, pannes ou présence affichées en couleurs sur la carte.', 'Les zones à problème sautent aux yeux.', ['Ouvrez la carte de chaleur', 'Choisissez l\'indicateur', 'Zoomez sur la zone']],
  ['Analyse', '🌦️', 'Météo et zones intelligentes', 'La lumière s\'adapte à la météo et au type de zone.', 'Plus de sécurité par mauvais temps, moins d\'énergie le reste du temps.', ['Activez la météo', 'Définissez les zones', 'Les règles s\'appliquent seules']],
  ['Analyse', '🌱', 'Carbone et crédits carbone', 'CO₂ évité grâce aux économies d\'énergie.', 'Un argument chiffré pour vos rapports environnementaux.', ['Ouvrez « Carbone »', 'Choisissez la période', 'Exportez le bilan']],
  ['Analyse', '📈', 'Suivi SLA et rapports', 'Délais d\'intervention, disponibilité de l\'éclairage, rapports mensuels et exécutifs, envois automatiques.', 'Vous prouvez la qualité du service à la commune.', ['Choisissez le rapport', 'Réglez la fréquence', 'Il part par e-mail automatiquement']],
  ['Commercial', '💶', 'Devis, économies et retour sur investissement', 'Calculateur d\'économies, retour sur investissement, devis et facturation.', 'Vous montrez à la commune combien elle va gagner.', ['Saisissez le parc actuel', 'Lisez économies et retour', 'Créez le devis']],
  ['Commercial', '🎬', 'Brochure, présentation et visite guidée', 'Supports prêts pour présenter la télégestion à un client.', 'Une présentation professionnelle sans rien préparer.', ['Ouvrez « Présentation »', 'Lancez la visite guidée', 'Envoyez la brochure']],
  ['Administration', '🔑', 'Accès, rôles et connexion unique', 'Droits par utilisateur, connexion d\'entreprise (SSO / SAML).', 'Chacun voit seulement ce qui le concerne.', ['Ouvrez « Accès & rôles »', 'Invitez un utilisateur', 'Choisissez son rôle']],
  ['Administration', '🧩', 'API, webhooks et marque blanche', 'Connexion à d\'autres logiciels ; plateforme à vos couleurs.', 'La télégestion s\'intègre à votre système et à votre image.', ['Ouvrez « API & SDK »', 'Créez une clé', 'Configurez les webhooks']],
  ['Administration', '📴', 'Mode hors ligne et mode kiosque', 'Consultation sans réseau et affichage permanent en salle de contrôle.', 'Le suivi continue partout, même sur un écran mural.', ['Activez le mode voulu', 'Choisissez l\'écran', 'L\'affichage se met à jour seul']] ] } } };
/* 2026-11-01 — suite de la présentation : même structure que la page en ligne ; on ajoute seulement, sous les 6 fonctions, toutes les fonctions de la plateforme (même style de tuiles) */
(function () {
  var H = { fr: ['Toutes les fonctions de la plateforme', '{n} fonctions'], it: ['Tutte le funzioni della piattaforma', '{n} funzioni'], en: ['All the platform features', '{n} features'], es: ['Todas las funciones de la plataforma', '{n} funciones'], ar: ['كل وظائف المنصة', '{n} وظيفة'] };
  var COL = ['c2', 'c4', 'c1', 'c6', 'c3', 'c5'];
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  var css = '#dsVit .v-more{margin-top:6px}#dsVit .v-more h3 em{font-style:normal;font:700 12px system-ui;color:var(--vmu);margin-inline-start:6px}#dsVit .v-more h4{font:800 12px system-ui;letter-spacing:.1em;text-transform:uppercase;color:#B86A00;margin:14px 0 8px}html[data-theme=night] #dsVit .v-more h4{color:#F3A33A}#dsVit .v-more .v-ic{font-size:19px;line-height:1}#dsVit .v-more .v-feat small.av{color:inherit;font-weight:600;margin-top:3px}#dsVit .v-more .v-feat small.av::before{content:"✔ ";color:#2FA45C;font-weight:900}';
  window.__dsVitPost = function (k, V, lg0) { var lg = lg0 || 'fr', D = window.__DS_CAT && window.__DS_CAT[lg], cat = D && D[k]; if (!cat) return;
    if (!document.getElementById('dsVitMoreCss')) { var s = document.createElement('style'); s.id = 'dsVitMoreCss'; s.textContent = css; document.head.appendChild(s); }
    var feats = V.querySelector('.v-top > div:first-child .v-feats'); if (!feats) return; var h = H[lg] || H.fr, n = 0;
    var box = document.createElement('div'); box.className = 'v-more';
    box.innerHTML = '<h3>' + esc(h[0]) + '<em>' + esc(h[1].replace('{n}', cat.f.length)) + '</em></h3>' + cat.cats.map(function (c) { var L = cat.f.filter(function (f) { return f[0] === c; }); if (!L.length) return '';
      return '<h4>' + esc(c) + '</h4><div class="v-feats">' + L.map(function (f) { var col = COL[(n++) % COL.length]; return '<div class="v-feat v-card" data-v="feat" role="button" tabindex="0"><span class="v-ic v-' + col + '">' + f[1] + '</span><span><b>' + esc(f[2]) + '</b><small>' + esc(f[3]) + '</small><small class="av">' + esc(f[4]) + '</small></span></div>'; }).join('') + '</div>'; }).join('');
    feats.after(box); };
})();

/* arabe : la barre du logo D-SLS et la bande Retour / 5 plateformes gardent la disposition du français (logo à gauche) ; le reste de la page reste de droite à gauche (2026-11-02) */
(function () { try { var st = document.createElement('style');
  st.textContent = 'html[dir=rtl] body .utilbar,html[dir=rtl] body .topbar,html[dir=rtl] body #dsM10,html[dir=rtl] body #dsFsBar{direction:ltr!important}'
    + 'html[dir=rtl] body .utilbar input,html[dir=rtl] body .topbar input,html[dir=rtl] body .topbar .menu,html[dir=rtl] body .topbar [class*=drop],html[dir=rtl] body .topbar [class*=mega]{direction:rtl}'
    + 'html[dir=rtl] body .brand{margin-inline-start:0!important}html[dir=rtl] body #dsM10 .bk svg{transform:scaleX(-1)}';
  (document.head || document.documentElement).appendChild(st); } catch (e) {} })();

/* panneau des langues toujours au-dessus des plateformes et de la vitrine (2026-11-02) */
(function () { try { var st = document.createElement('style'); st.textContent = 'html body .lg-hud.open{z-index:2147483400!important}html body .lg-hud.open .lgh-panel{z-index:2147483400!important}'; (document.head || document.documentElement).appendChild(st); } catch (e) {} })();

/* changement de langue : on reste sur la page / la plateforme ouverte, dans la nouvelle langue (2026-11-02) */
(function () { var inF = false; try { inF = window.top !== window; } catch (e) { inF = true; } if (inF) return;
  var RX = /^\/(fr|it|en|es|ar)(\/|$)/, de = document.documentElement;
  function plat() { return de.classList.contains('ds-plat') && window.__dsPlatCur && window.__dsPlatCur(); }
  function fix() { var m = RX.exec(location.pathname); if (!m) return; var rest = location.pathname.slice(m[0].length), pl = plat();
    ['fr', 'it', 'en', 'es', 'ar'].forEach(function (lg) { var u = '/' + lg + '/' + (pl ? '' : rest);
      [].forEach.call(document.querySelectorAll('link[rel=alternate][hreflang="' + lg + '"]'), function (l) { l.setAttribute('href', u); });
      [].forEach.call(document.querySelectorAll('.lgh-panel a[data-lg="' + lg + '"], .ub-langs a[data-lg="' + lg + '"]'), function (a) { a.setAttribute('href', u); }); }); }
  /* plateforme ouverte (Marchés publics, Gestion, CMS TALQ) : la langue change sur place, sans recharger ni sauter ; le site se remet dans la langue au retour */
  var TXL = { bk: { fr: 'Retour', it: 'Indietro', en: 'Back', es: 'Atrás', ar: 'رجوع' }, pl: { fr: '5 plateformes', it: '5 piattaforme', en: '5 platforms', es: '5 plataformas', ar: '5 منصات' },
    sc: { fr: 'Écran', it: 'Schermo', en: 'Screen', es: 'Pantalla', ar: 'الشاشة' }, ni: { fr: 'Nuit', it: 'Notte', en: 'Night', es: 'Noche', ar: 'ليل' }, da: { fr: 'Jour', it: 'Giorno', en: 'Day', es: 'Día', ar: 'نهار' } };
  function setTx(el, t) { if (!el) return; var n = [].filter.call(el.childNodes, function (x) { return x.nodeType === 3 && x.nodeValue.trim(); })[0]; if (n) n.nodeValue = t; else if (!el.children.length) el.textContent = t; }
  var stale = null;
  /* 2026-11-07 : le changement sur place laissait la barre du haut et les menus dans l'ancienne langue ; on recharge maintenant le site dans la nouvelle langue et la plateforme se rouvre seule */
  function inPlace(e, a) { if (!window.__dsLgInPlace) return false; var lg = a.getAttribute('data-lg') || ((/\/(fr|it|en|es|ar)\//.exec(a.getAttribute('href') || '') || [])[1]); if (!lg) return false;
    var k = plat(), f = k && window.__dsPlatFrame && window.__dsPlatFrame(k), w = null, swap = false; try { w = f && f.contentWindow; if (!w || !w.DSLS_I18N || !w.DSLS_I18N.set) { if (k === 'calc' && f) swap = true; else return false; } } catch (x) { return false; }
    e.preventDefault(); e.stopPropagation(); e.stopImmediatePropagation();
    try { localStorage.setItem('dsls_ui_lang', lg); } catch (x) {}
    /* 2026-11-02 — Calcul photométrique : pages par langue → on change seulement le cadre de la plateforme (fondu court), le site ne se recharge pas */
    if (swap) { try { f.style.transition = 'opacity .12s ease'; f.style.opacity = '0'; var u = '/' + lg + '/etude-photometrique?dsin=1', done = false, back = function () { if (done) return; done = true; f.style.opacity = '1'; };
        setTimeout(function () { f.addEventListener('load', function () { setTimeout(back, 40); }, { once: true }); f.src = u; setTimeout(back, 2500); }, 120); } catch (x) {} }
    /* fondu court : on cache, la page change de langue et de sens d'écriture, puis réapparaît d'un coup, sans saut */
    if (!swap) try { var y = w.scrollY || 0, fin = false; f.style.transition = 'opacity .12s ease'; f.style.opacity = '0';
      var show = function () { if (fin) return; fin = true; w.requestAnimationFrame(function () { w.requestAnimationFrame(function () { try { w.scrollTo(0, y); } catch (z) {} f.style.opacity = '1'; }); }); };
      setTimeout(function () { try { w.addEventListener('dsls-lang', function () { setTimeout(show, 60); }, { once: true }); w.DSLS_I18N.set(lg); } catch (z) {} setTimeout(show, 700); }, 120); } catch (x) {}
    [].forEach.call(document.querySelectorAll('.lg-hud.open'), function (h) { h.classList.remove('open'); });
    var m10 = document.getElementById('dsM10'); if (m10) { setTx(m10.querySelector('.bk'), TXL.bk[lg]); setTx(m10.querySelector('.pl4'), TXL.pl[lg]); }
    var sm = document.querySelectorAll('#dsM10T .tl small'); if (sm[0]) sm[0].textContent = lg.toUpperCase(); if (sm[1]) sm[1].textContent = TXL.sc[lg]; if (sm[2]) { var dayNow = de.getAttribute('data-theme') === 'day'; sm[2].textContent = dayNow ? TXL.ni[lg] : TXL.da[lg]; }
    var m = RX.exec(location.pathname); if (m) { try { history.replaceState(history.state, '', '/' + lg + '/' + location.pathname.slice(m[0].length) + location.search + location.hash); } catch (x) {} }
    stale = lg; return true; }
  window.addEventListener('click', function (e) { if (!stale) return; var b = e.target.closest && e.target.closest('#dsM10 .bk, #dsM10 .pl4, #dsFsBar .fb'); if (!b) return; e.preventDefault(); e.stopPropagation(); e.stopImmediatePropagation();
    var lg = stale, k = plat(); try { if (b.classList.contains('pl4')) sessionStorage.setItem('dsLgVit', '__plats'); else if (k) sessionStorage.setItem('dsLgVit', k); } catch (x) {} location.replace('/' + lg + '/'); }, true);
  try { var vk0 = sessionStorage.getItem('dsLgVit'); if (vk0) { sessionStorage.removeItem('dsLgVit'); var n1 = 0; (function gv() { if (vk0 === '__plats' && window.__dsVitPlats) { window.__dsVitPlats(); return; } if (vk0 !== '__plats' && window.__dsVit) { window.__dsVit(vk0, null, true); return; } if (++n1 < 60) setTimeout(gv, 50); })(); } } catch (x) {}
  function mark(e) { var a = e.target.closest && e.target.closest('.lgh-panel a[href], .ub-langs a[href]'); if (!a) return; if (e.type === 'click' && plat() && inPlace(e, a)) return; if (e.type !== 'click' && plat()) return; fix();
    try { var m = RX.exec(location.pathname), rest = m ? location.pathname.slice(m[0].length) : ''; if (plat() && rest) sessionStorage.setItem('dsLgReopen', rest); else if (rest) sessionStorage.setItem('dsLgKeep', '1'); } catch (x) {} }
  window.addEventListener('pointerdown', mark, true); window.addEventListener('touchstart', mark, { capture: true, passive: true }); window.addEventListener('click', mark, true);
  ['pushState', 'replaceState'].forEach(function (f) { var o = history[f]; history[f] = function () { var r = o.apply(this, arguments); setTimeout(fix, 0); return r; }; });
  window.addEventListener('popstate', function () { setTimeout(fix, 0); }); fix(); new MutationObserver(function () { fix(); }).observe(de, { attributes: true, attributeFilter: ['class'] });
  /* au chargement dans la nouvelle langue : la plateforme qui était ouverte se rouvre directement */
  var re = null; try { re = sessionStorage.getItem('dsLgReopen'); sessionStorage.removeItem('dsLgReopen'); } catch (x) {}
  if (re) { var m0 = RX.exec(location.pathname), lg = m0 ? m0[1] : 'fr', n = 0; (function go() { if (window.__dsPlatGo) { window.__vitPass = Date.now(); window.__dsPlatGo('/' + lg + '/' + re); return; } if (++n < 60) setTimeout(go, 50); })(); }
})();

/* 2026-11-02 — la Télégestion s'appelle « CMS TALQ » partout (menus, barre du haut, tuiles), dans toutes les langues */
(function () { var RX = /t[ée]l[ée]gesti[oó]n[e]?|telegestione|remote (control|management)|التدبير عن بُ?عد/i;
  function ren(root) { [].forEach.call((root || document).querySelectorAll('a[href*="plateforme-lidarmesh"], a[href*="/lidarmesh/"]'), function (a) { if (a.__talq) return;
      var w = document.createTreeWalker(a, NodeFilter.SHOW_TEXT), n, hit = false; while ((n = w.nextNode())) { if (!hit && RX.test(n.nodeValue)) { n.nodeValue = n.nodeValue.replace(/^(\s*).*?(\s*)$/, '$1CMS TALQ$2'); hit = true; } }
      if (hit) a.__talq = 1; }); }
  var AR = /^\/ar\//.test(location.pathname), RC = /(ال)?(دراسة|حساب|الحساب|الدراسة)\s*(ال)?ضوئي/;
  function renC(root) { return; /* 2026-11-07 : en arabe le Calcul photométrique s'appelle de nouveau « الحساب الضوئي » (choix utilisateur) */ if (!AR) return; [].forEach.call((root || document).querySelectorAll('a[href*="etude-photometrique"]'), function (a) { if (a.__phc) return;
      var w = document.createTreeWalker(a, NodeFilter.SHOW_TEXT), n, hit = false; while ((n = w.nextNode())) { if (!hit && RC.test(n.nodeValue)) { n.nodeValue = n.nodeValue.replace(/^(\s*).*?(\s*)$/, '$1Photometric Calculations$2'); hit = true; } }
      ['title', 'aria-label'].forEach(function (k) { var v = a.getAttribute(k); if (v && RC.test(v)) a.setAttribute(k, 'Photometric Calculations'); }); if (hit) a.__phc = 1; }); }
  function run() { try { ren(document); renC(document); } catch (e) {} }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run); else run();
  setTimeout(run, 800); setTimeout(run, 2500);
  try { new MutationObserver(function (m) { for (var i = 0; i < m.length; i++) if (m[i].addedNodes.length) { run(); return; } }).observe(document.documentElement, { childList: true, subtree: true }); } catch (e) {} })();

/* 2026-11-02 — téléphone et tablette : une fenêtre de choix ouverte dans une plateforme couvre tout l'écran (au-dessus de la barre du site) */
(function () { var st = document.createElement('style'); st.textContent = 'html.ds-sheetfull #dsPlat{top:0!important;z-index:2147483600!important}'; (document.head || document.documentElement).appendChild(st);
  window.addEventListener('message', function (e) { if (e.origin !== location.origin || !e.data || !('dsSheet' in e.data)) return; document.documentElement.classList.toggle('ds-sheetfull', !!e.data.dsSheet); }); })();

/* 2026-11-02 — tuile « Accueil » à côté du logo : seulement dans une plateforme, orange */
(function () { var st = document.createElement('style'), R = 'html.ds-m10:not(#z1):not(#z2):not(#z3) body ';
  st.textContent = 'html:not(.ds-plat) #dsM10T .tl-home{display:none!important}' + R + '#dsM10T .tl-home{border:2px solid #F68A00!important;color:#F68A00!important}' + R + '#dsM10T .tl-home small{color:#F68A00!important}'
    + '@keyframes dsBl{0%,100%{transform:none}25%{transform:scale(1.12)}50%{transform:none}75%{transform:scale(1.12)}}#dsM10T .tl-home.ds-blink,#dsM10 .hm1.ds-blink{animation:dsBl .9s ease}';
  (document.head || document.documentElement).appendChild(st); })();

/* « Retour » grisé sur l'accueil du site (il n'y a pas de page avant) */
(function () { var st = document.createElement('style'); st.textContent = 'html body #dsM10 .bk.off{opacity:.4!important;pointer-events:auto}'; (document.head || document.documentElement).appendChild(st); })();

/* 2026-11-02 — bouton 🏠 Accueil séparé, à côté de « Retour » (toutes les pages) ; la tuile Accueil près du logo n'est plus utile */
(function () { var st = document.createElement('style'), R = 'html.ds-m10:not(#z1):not(#z2):not(#z3) body ';
  st.textContent = R + '#dsM10 .r1 .pl4{flex:0 0 calc(50% - 4px)!important}' + R + '#dsM10 .r1 .bk{flex:1 1 0!important}' + R + '#dsM10 .r1 .hm1{flex:0 0 54px!important;padding:0!important;border:2px solid #F68A00!important;box-shadow:0 3px 0 #B86A00!important;color:#F68A00!important}' + R + '#dsM10 .r1 .hm1 svg{width:23px!important;height:23px!important}'
    + 'html body #dsM10T .tl-home{display:none!important}';
  (document.head || document.documentElement).appendChild(st); })();

/* 2026-11-02 — les 5 plateformes de la barre du haut (PC) : même contour orange que Produits / Projets / Solutions / Télécharger */
(function () { var st = document.createElement('style'), R = 'html:not(#z1):not(#z2):not(#z3):not(#z4) body .utilbar .ub-links ';
  st.textContent = R + 'a.ub-ao,' + R + 'a.ub-calc,' + R + 'a.ub-ges,' + R + 'a.ub-tg,' + R + 'a.ub-dom{border:2px solid #F68A00!important;box-shadow:0 3px 0 #C46A00!important}'
    + R + 'a.ub-ao:active,' + R + 'a.ub-calc:active,' + R + 'a.ub-ges:active,' + R + 'a.ub-tg:active,' + R + 'a.ub-dom:active{box-shadow:0 1px 0 #C46A00!important}'
    /* 2026-11-12 : cinq plateformes dans la barre → Domotique en dernier ; le petit logo à droite des touches est retiré pour que tout tienne */
    + R + 'a.ub-dom{order:5!important}' + 'html:not(#z1):not(#z2):not(#z3):not(#z4) body .utilbar .ub-links:has(a.ub-dom) a.k3pf::after{display:none!important}';
  (document.head || document.documentElement).appendChild(st); })();

/* 2026-11-06 — en-tête téléphone « modèle 3 » : ligne 1 = logo + bouton « 5 plateformes » ;
   ligne 2 = Retour · Accueil · Menu · Langue · Écran · Jour/Nuit · Chercher, dans le même cadre.
   « 5 plateformes » : visiteur non connecté → présentation existante (s'inscrire / se connecter) ;
   client connecté → panneau « Choisir une plateforme » (poignée), un toucher ouvre la plateforme directement. */
(function () { if (window.__dsM11) return; window.__dsM11 = 1; var inF = false; try { inF = window.top !== window; } catch (e) { inF = true; } if (inF) return;
  var de = document.documentElement, LG = (location.pathname.match(/^\/(fr|it|en|es|ar)\//) || [0, 'fr'])[1], on = false, P, X, B, H, M, S, MAXW = 900;
  var T = { fr: ['5 plateformes', 'Choisir une plateforme', 'Retour', 'Accueil', 'Menu', 'Chercher', 'Marchés · Calcul · Gestion · TALQ · Domotique'],
    it: ['5 piattaforme', 'Scegli una piattaforma', 'Indietro', 'Home', 'Menu', 'Cerca', 'Gare · Calcolo · Gestione · TALQ · Domotica'],
    en: ['5 platforms', 'Choose a platform', 'Back', 'Home', 'Menu', 'Search', 'Tenders · Lighting · Business · TALQ · Home'],
    es: ['5 plataformas', 'Elegir una plataforma', 'Volver', 'Inicio', 'Menú', 'Buscar', 'Licitaciones · Cálculo · Gestión · TALQ · Domótica'],
    ar: ['5 منصات', 'اختر منصة', 'رجوع', 'الرئيسية', 'القائمة', 'بحث', 'الصفقات · Photometric · التدبير · TALQ · المنزل'] }[LG];
  var PN = { fr: ['Marchés publics', 'Calcul photométrique', 'Gestion d\'entreprise', 'CMS TALQ', 'Domotique'], it: ['Gare d\'appalto', 'Calcolo illuminotecnico', 'Gestione aziendale', 'CMS TALQ', 'Domotica'], en: ['Public tenders', 'Lighting calculation', 'Business management', 'CMS TALQ', 'Home automation'], es: ['Licitaciones públicas', 'Cálculo luminotécnico', 'Gestión empresarial', 'CMS TALQ', 'Domótica'], ar: ['الصفقات العمومية', 'الحساب الضوئي', 'تدبير المقاولة', 'CMS TALQ', 'المنزل الذكي'] }[LG];
  var DS = { fr: ['Appels d\'offres, dossiers, alertes', 'Études d\'éclairage et rapports', 'Ventes, stock, comptabilité', 'Télégestion des luminaires', 'Maison : lumière, chauffage, sécurité'],
    it: ['Gare, fascicoli, avvisi', 'Studi illuminotecnici e relazioni', 'Vendite, magazzino, contabilità', 'Telegestione degli apparecchi', 'Casa: luci, riscaldamento, sicurezza'],
    en: ['Tenders, files, alerts', 'Lighting studies and reports', 'Sales, stock, accounting', 'Remote management of luminaires', 'Home: lighting, heating, security'],
    es: ['Licitaciones, expedientes, alertas', 'Estudios de iluminación e informes', 'Ventas, stock, contabilidad', 'Telegestión de luminarias', 'Casa: iluminación, calefacción, seguridad'],
    ar: ['الصفقات، الملفات، التنبيهات', 'دراسات الإنارة والتقارير', 'المبيعات، المخزون، المحاسبة', 'التدبير عن بعد للإنارة', 'المنزل: الإنارة، التدفئة، الأمان'] }[LG];
  /* 2026-11-06 : Mon compte + Se déconnecter sous les 5 plateformes */
  var A = { fr: ['Mon compte', 'Se déconnecter', 'Site + 5 plateformes', 'Se déconnecter de cet appareil ?', 'Vous quittez le site et les 5 plateformes. Vos données restent enregistrées dans le Cloud D-SLS.', 'À la prochaine connexion, le mot de passe (ou Face ID) sera demandé.', 'Après la reconnexion, vous reviendrez ici :', 'Annuler', 'Changer le mot de passe', 'Face ID / connexion rapide', '‹ Retour aux plateformes', 'Connecté sur cet appareil', 'Société', 'Rôle', 'E-mail'],
    it: ['Il mio account', 'Esci', 'Sito + 5 piattaforme', 'Uscire da questo dispositivo?', 'Esci dal sito e dalle 5 piattaforme. I tuoi dati restano salvati nel Cloud D-SLS.', 'Al prossimo accesso verrà chiesta la password (o Face ID).', 'Dopo il nuovo accesso tornerai qui:', 'Annulla', 'Cambia password', 'Face ID / accesso rapido', '‹ Torna alle piattaforme', 'Connesso su questo dispositivo', 'Società', 'Ruolo', 'E-mail'],
    en: ['My account', 'Log out', 'Site + 5 platforms', 'Log out of this device?', 'You leave the site and the 5 platforms. Your data stays saved in the D-SLS Cloud.', 'Next time, your password (or Face ID) will be asked.', 'After logging back in, you will return here:', 'Cancel', 'Change password', 'Face ID / quick sign-in', '‹ Back to platforms', 'Signed in on this device', 'Company', 'Role', 'E-mail'],
    es: ['Mi cuenta', 'Cerrar sesión', 'Sitio + 5 plataformas', '¿Cerrar sesión en este dispositivo?', 'Sale del sitio y de las 5 plataformas. Sus datos siguen guardados en el Cloud D-SLS.', 'La próxima vez se pedirá la contraseña (o Face ID).', 'Al volver a entrar, regresará aquí:', 'Cancelar', 'Cambiar la contraseña', 'Face ID / acceso rápido', '‹ Volver a las plataformas', 'Conectado en este dispositivo', 'Empresa', 'Rol', 'E-mail'],
    ar: ['حسابي', 'تسجيل الخروج', 'الموقع + 5 منصات', 'تسجيل الخروج من هذا الجهاز؟', 'ستغادر الموقع والمنصات الخمس. تبقى بياناتك محفوظة في سحابة D-SLS.', 'في المرة القادمة ستُطلب كلمة المرور (أو Face ID).', 'بعد إعادة الدخول ستعود إلى هنا:', 'إلغاء', 'تغيير كلمة المرور', 'Face ID / دخول سريع', '‹ العودة إلى المنصات', 'متصل على هذا الجهاز', 'الشركة', 'الدور', 'البريد'] }[LG];
  var K = ['ao', 'calc', 'ges', 'tg', 'dom'], CL = ['#2E9B62', '#F68A00', '#9C8566', '#20808E', '#2F6FC0'];
  var IC = ['<path d="M3 21h18M5 21V10M19 21V10M9 21v-7M15 21v-7M3 10l9-6 9 6z"/>', '<path d="M12 3v2M5 8l1.5 1.5M19 8l-1.5 1.5M8 15a4 4 0 1 1 8 0v3H8z"/>', '<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M9 13h6M9 17h4"/>', '<path d="M8 21V5a2 2 0 0 1 2-2h4M6 21h6M14 3c3 0 5 2 5 5M14 7c1 0 2 1 2 2"/>', '<path d="M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z"/>'];
  var G4 = '<rect x="4" y="4" width="7" height="7" rx="2"/><rect x="13" y="4" width="7" height="7" rx="2"/><rect x="4" y="13" width="7" height="7" rx="2"/><rect x="13" y="13" width="7" height="7" rx="2"/>';
  var svg = function (p) { return '<svg viewBox="0 0 24 24" aria-hidden="true">' + p + '</svg>'; };
  var R = 'html.ds-m11:not(#z1):not(#z2):not(#z3) body ', D = 'html.ds-m11[data-theme=day]:not(#z1):not(#z2):not(#z3) body ';
  var TILE = 'display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;border-radius:12px;border:1px solid #262B31;background:linear-gradient(#4A525C,#3A4048);box-shadow:0 3px 0 #1B1F24;color:#fff;cursor:pointer;-webkit-tap-highlight-color:transparent;padding:0;margin:0;font:800 9.5px/1 system-ui,-apple-system,sans-serif';
  var DAYT = 'background:linear-gradient(#fff,#F4F6F8);border-color:#C9CED6;box-shadow:0 3px 0 #AEB5BF;color:#1E252C';
  var st = document.createElement('style'); st.id = 'dsM11Css';
  st.textContent = R + '.utilbar{display:none!important}'
    + R + '.topbar,' + R + '.topbar .wrap,' + R + '.topbar .nav{height:auto!important;min-height:0!important;max-height:none!important;overflow:visible!important}' + R + '.topbar .nav{flex-wrap:wrap!important;row-gap:7px!important;column-gap:5px!important}' + 'html[dir=rtl].ds-m11 body .topbar .nav{direction:ltr!important}'
    + R + '.topbar .brand{order:0!important;transform:scale(1.12)!important;transform-origin:left center!important;margin-right:auto!important}' + R + '#dsM11X{order:2;flex:0 0 100%;height:0;margin:0}'
    + R + '#dsM11P{order:1;flex:0 0 50%;max-width:50%;margin-left:auto;min-width:0;height:46px;display:flex;align-items:center;gap:8px;padding:0 10px;border-radius:12px;border:2px solid #F68A00;background:linear-gradient(#4A525C,#3A4048);box-shadow:0 3px 0 #B86A00;color:#fff;cursor:pointer;text-align:left;-webkit-tap-highlight-color:transparent;font-family:system-ui,-apple-system,sans-serif}'
    + D + '#dsM11P{background:linear-gradient(#fff,#F4F6F8);color:#1E252C}'
    + R + '#dsM11P svg{width:22px;height:22px;flex:none;fill:none;stroke:#F68A00;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}'
    + R + '#dsM11P .tx{flex:1;min-width:0;display:flex;flex-direction:column;gap:2px}' + R + '#dsM11P b{font:900 13px/1.05 system-ui,-apple-system,sans-serif;white-space:nowrap}'
    + R + '#dsM11P small{font:800 10px/1.1 system-ui,-apple-system,sans-serif;color:#F68A00;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}' + R + '#dsM11P i{font-style:normal;font-size:10px;opacity:.7}'
    + R + '#dsM11B{order:3}' + R + '#dsM11H{order:4}' + R + '#dsM11M{order:5}' + R + '.topbar .burger{display:none!important}' + R + '#dsM10T{order:6!important;display:contents!important}' + R + '#dsM10T .tl{order:6!important}' + R + '.topbar .utils{order:7!important}'
    + R + '#dsM11B,' + R + '#dsM11H,' + R + '#dsM11M,' + R + '#dsM10T .tl:not(.tl-home),' + R + '.topbar .utils{flex:1 1 0!important;min-width:0!important;width:auto!important;height:48px!important;margin:0!important}'
    + R + '#dsM11B,' + R + '#dsM11H,' + R + '#dsM11M{' + TILE + '}' + D + '#dsM11B,' + D + '#dsM11H,' + D + '#dsM11M{' + DAYT + '}' + R + '#dsM11H,' + R + '#dsM11M{color:#F68A00}' + D + '#dsM11H,' + D + '#dsM11M{color:#F68A00}'
    + R + '#dsM11B svg,' + R + '#dsM11H svg,' + R + '#dsM11M svg{width:19px;height:19px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}' + R + '#dsM11B.off{opacity:.45}'
    + R + '.topbar .utils{display:flex!important;padding:0!important}' + R + '.topbar .utils .sysstat{display:none!important}'
    + R + '.topbar .utils .search-btn{' + TILE + ';flex:1 1 auto!important;width:100%!important;height:100%!important;min-width:0!important}' + D + '.topbar .utils .search-btn{' + DAYT + '}'
    + R + '.m11l{display:block!important;font:800 9.5px/1 system-ui,-apple-system,sans-serif!important;font-style:normal!important;color:inherit;white-space:nowrap!important;letter-spacing:0!important;text-transform:none!important;visibility:visible!important;opacity:1!important;position:static!important;width:auto!important;height:auto!important;overflow:visible!important}' + R + '.topbar .utils .search-btn svg{width:19px!important;height:19px!important;flex:none!important}' + R + '.topbar .utils .search-btn > span{display:block!important;font:800 9.5px/1 system-ui,-apple-system,sans-serif!important;color:inherit!important;white-space:nowrap!important;letter-spacing:0!important;text-transform:none!important;visibility:visible!important;opacity:1!important;position:static!important;width:auto!important;height:auto!important;margin:0!important;padding:0!important;clip:auto!important;overflow:visible!important;order:2}' 
    + R + '.topbar .burger .m11l{color:#F68A00}' + R + '#dsM10T .tl small{font-size:9.5px!important}'
    + 'html.ds-m11 body #dsM11S{position:fixed;left:0;right:0;bottom:0;z-index:2147482950;display:flex;flex-direction:column;gap:9px;padding:8px max(14px,env(safe-area-inset-right)) calc(14px + env(safe-area-inset-bottom,0px)) max(14px,env(safe-area-inset-left));background:linear-gradient(#4D545E,#3C434B);border-top:2px solid #F68A00;border-radius:22px 22px 0 0;box-shadow:0 -12px 34px rgba(0,0,0,.45);color:#fff;font-family:system-ui,-apple-system,sans-serif;overflow:auto;transition:transform .22s ease}'
    + 'html.ds-m11[data-theme=day] body #dsM11S{background:linear-gradient(#FFFFFF,#EEF1F4);color:#1E252C}'
    + 'html.ds-m11 body #dsM11S[hidden]{display:none!important}'
    + 'html.ds-m11 body #dsM11S .hd{width:46px;height:5px;border-radius:9px;background:currentColor;opacity:.4;margin:2px auto 4px;flex:none}'
    + 'html.ds-m11 body #dsM11S .tl{display:flex;align-items:center;gap:9px;font:900 16px/1.2 system-ui,-apple-system,sans-serif}' + 'html.ds-m11 body #dsM11S .tl svg{width:22px;height:22px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}'
    + 'html.ds-m11 body #dsM11S .tl .x{margin-left:auto;width:42px;height:42px;border-radius:12px;border:1px solid #262B31;background:linear-gradient(#4A525C,#3A4048);box-shadow:0 3px 0 #1B1F24;color:inherit;font:900 18px/1 system-ui;cursor:pointer}'
    + 'html.ds-m11[data-theme=day] body #dsM11S .tl .x,html.ds-m11[data-theme=day] body #dsM11S .pk{' + DAYT + '}'
    + 'html.ds-m11 body #dsM11S .pk{display:flex;align-items:center;gap:11px;min-height:62px;padding:8px 12px;border-radius:14px;border:1px solid #262B31;background:linear-gradient(#535B65,#424951);box-shadow:0 3px 0 #1B1F24;color:inherit;text-align:left;cursor:pointer;font-family:inherit;-webkit-tap-highlight-color:transparent}'
    + 'html.ds-m11 body #dsM11S .pk:active{transform:translateY(2px);box-shadow:none}'
    + 'html.ds-m11 body #dsM11S .pk.on{border:2px solid #F68A00;box-shadow:0 3px 0 #B86A00}'
    + 'html.ds-m11 body #dsM11S .n{flex:none;width:22px;height:22px;border-radius:50%;background:#F68A00;color:#000;display:grid;place-items:center;font:900 12px/1 system-ui}'
    + 'html.ds-m11 body #dsM11S .ic{flex:none;width:34px;height:34px;border-radius:10px;display:grid;place-items:center;color:#fff;box-shadow:0 2px 0 rgba(0,0,0,.2)}' + 'html.ds-m11 body #dsM11S .ic svg{width:19px;height:19px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}'
    + 'html.ds-m11 body #dsM11S .pk b{display:block;font:900 14.5px/1.2 system-ui,-apple-system,sans-serif}' + 'html.ds-m11 body #dsM11S .pk small{display:block;font:600 12px/1.25 system-ui,-apple-system,sans-serif;opacity:.75}'
    + 'html.ds-m11 body #dsM11S .ac svg,html.ds-m11 body #dsM11S .bt svg,html.ds-m11 body #dsM11S .ret svg,html.ds-m11 body #dsM11S .tl span svg{fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}'
    + 'html.ds-m11 body #dsM11S .sep{height:1px;background:currentColor;opacity:.15;margin:2px;flex:none}'
    + 'html.ds-m11 body #dsM11S .r2{display:grid;grid-template-columns:1fr 1fr;gap:9px;flex:none}'
    + 'html.ds-m11 body #dsM11S .ac,html.ds-m11 body #dsM11S .bt,html.ds-m11 body #dsM11S .cd{border-radius:14px;border:1px solid #262B31;background:linear-gradient(#535B65,#424951);box-shadow:0 3px 0 #1B1F24;color:inherit;font-family:inherit;-webkit-tap-highlight-color:transparent}'
    + 'html.ds-m11[data-theme=day] body #dsM11S .ac,html.ds-m11[data-theme=day] body #dsM11S .bt,html.ds-m11[data-theme=day] body #dsM11S .cd{' + DAYT + '}'
    + 'html.ds-m11 body #dsM11S .ac,html.ds-m11 body #dsM11S .bt{cursor:pointer}html.ds-m11 body #dsM11S .ac:active,html.ds-m11 body #dsM11S .bt:active{transform:translateY(2px);box-shadow:none}'
    + 'html.ds-m11 body #dsM11S .ac{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:5px;min-height:74px;padding:8px;font:900 13.5px/1.15 system-ui,-apple-system,sans-serif;text-align:center;min-width:0}'
    + 'html.ds-m11 body #dsM11S .ac svg{width:24px;height:24px}html.ds-m11 body #dsM11S .ac small{font:600 11px/1.2 system-ui,-apple-system,sans-serif;opacity:.72;max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}'
    + 'html.ds-m11 body #dsM11S .me svg{color:#F68A00}html.ds-m11 body #dsM11S .ou svg,html.ds-m11 body #dsM11S .tl .rd{color:#E5483A}'
    + 'html.ds-m11 body #dsM11S .cd{padding:13px 14px;display:flex;flex-direction:column;gap:9px;text-align:start;flex:none}'
    + 'html.ds-m11 body #dsM11S .who{display:flex;gap:11px;align-items:center}html.ds-m11 body #dsM11S .av{width:46px;height:46px;border-radius:50%;background:#F68A00;color:#000;display:grid;place-items:center;font:900 17px system-ui;flex:none}'
    + 'html.ds-m11 body #dsM11S .who b{display:block;font:900 15.5px/1.2 system-ui,-apple-system,sans-serif}html.ds-m11 body #dsM11S .who small{display:block;font:600 12.5px/1.3 system-ui,-apple-system,sans-serif;opacity:.78;overflow-wrap:anywhere}'
    + 'html.ds-m11 body #dsM11S dl{display:grid;grid-template-columns:auto 1fr;gap:5px 12px;font-size:13px;margin:0}html.ds-m11 body #dsM11S dt{opacity:.7}html.ds-m11 body #dsM11S dd{margin:0;font-weight:700;min-width:0;overflow-wrap:anywhere}'
    + 'html.ds-m11 body #dsM11S .bt{display:flex;align-items:center;gap:10px;min-height:50px;padding:0 14px;font:800 14px system-ui,-apple-system,sans-serif;text-align:start;flex:none}html.ds-m11 body #dsM11S .bt svg{width:20px;height:20px;color:#F68A00}'
    + 'html.ds-m11 body #dsM11S .bk2{align-self:flex-start;min-height:40px;padding:0 12px;font-size:13px}'
    + 'html.ds-m11 body #dsM11S .cd b.q{font:900 16px/1.25 system-ui,-apple-system,sans-serif}html.ds-m11 body #dsM11S .cd p{margin:0;font-size:13.5px;line-height:1.45;opacity:.88}'
    + 'html.ds-m11 body #dsM11S .ret{display:flex;align-items:center;gap:8px;padding:8px 10px;border-radius:10px;background:rgba(246,138,0,.12);border:1px solid rgba(246,138,0,.5);font:700 12.5px/1.35 system-ui,-apple-system,sans-serif}html.ds-m11 body #dsM11S .ret svg{width:20px;height:20px;flex:none;color:#F68A00}'
    + 'html.ds-m11 body #dsM11S .yn{display:grid;grid-template-columns:1fr 1fr;gap:9px;flex:none}html.ds-m11 body #dsM11S .yn .bt{justify-content:center;font-weight:900}'
    + 'html.ds-m11 body #dsM11S .yn .y{background:linear-gradient(#EF5A4B,#C9362A)!important;border-color:#A82A20!important;box-shadow:0 3px 0 #8A2219!important;color:#fff!important}';
  (document.head || de).appendChild(st);
  function signed() { try { return window.__dsAcctSigned ? !!window.__dsAcctSigned() : false; } catch (e) { return false; } }
  /* 2026-11-30 : la page « en dessous » est celle ouverte au départ (P0), pas l'adresse affichée : après une plateforme fermée, l'adresse peut encore dire Gestion alors que la page est Calcul → le bouton Gestion ne faisait plus rien */
  var P0 = location.pathname;
  function cur() { try { var c = window.__dsPlatCur && window.__dsPlatCur(); if (c) return c; } catch (e) {} var m = /\/(appels-offres|etude-photometrique|gestion-dslsg|plateforme-lidarmesh|plateforme-domotique)/.exec(P0); return m ? { 'appels-offres': 'ao', 'etude-photometrique': 'calc', 'gestion-dslsg': 'ges', 'plateforme-lidarmesh': 'tg', 'plateforme-domotique': 'dom' }[m[1]] : null; }
  function q(s) { return document.querySelector(s); }
  function build() {
    P = document.createElement('button'); P.type = 'button'; P.id = 'dsM11P'; P.setAttribute('aria-haspopup', 'dialog');
    X = document.createElement('div'); X.id = 'dsM11X';
    B = document.createElement('button'); B.type = 'button'; B.id = 'dsM11B'; B.innerHTML = svg(LG === 'ar' ? '<path d="M9 6l6 6-6 6"/>' : '<path d="M15 6l-6 6 6 6"/>') + '<i class="m11l">' + T[2] + '</i>';
    H = document.createElement('button'); H.type = 'button'; H.id = 'dsM11H'; H.innerHTML = svg('<path d="M3 11l9-7 9 7"/><path d="M5 10v10h14V10"/><path d="M10 20v-5h4v5"/>') + '<i class="m11l">' + T[3] + '</i>';
    B.addEventListener('click', function () { var b = q('#dsM10 .bk'); if (b) b.click(); });
    H.addEventListener('click', function () { closeS(); var b = q('#dsM10 .hm1'); if (b) b.click(); });
    P.addEventListener('click', function () { if (S && !S.hidden) { closeS(); return; } if (!signed()) { var b = q('#dsM10 .pl4'); if (b) b.click(); else if (window.__dsVitPlats) window.__dsVitPlats(); return; } openS(); });
    S = document.createElement('div'); S.id = 'dsM11S'; S.hidden = true; S.setAttribute('role', 'dialog'); S.setAttribute('aria-modal', 'true'); if (LG === 'ar') S.dir = 'rtl';
    S.addEventListener('click', function (e) { var t = e.target.closest('[data-m]'); if (!t) return; var m = t.getAttribute('data-m'); if (m === 'x') { closeS(); return; } if (m === 'pk') go(t.getAttribute('data-k')); else if (m === 'me') openS('me'); else if (m === 'out') openS('out'); else if (m === 'list') openS(); else if (m === 'yes') doOut(); else if (m === 'pw') gesDo('openProfileModal'); else if (m === 'fid') gesDo('passkeyEnroll'); });
    var y0 = null; S.addEventListener('touchstart', function (e) { var t = e.target.closest('.hd,.tl'); y0 = t ? e.touches[0].clientY : null; }, { passive: true });
    S.addEventListener('touchmove', function (e) { if (y0 === null) return; var dy = Math.max(0, e.touches[0].clientY - y0); S.style.transform = 'translateY(' + dy + 'px)'; }, { passive: true });
    S.addEventListener('touchend', function (e) { if (y0 === null) return; var dy = (e.changedTouches[0].clientY - y0); y0 = null; S.style.transform = ''; if (dy > 70) closeS(); });
    document.body.appendChild(S);
    M = document.createElement('button'); M.type = 'button'; M.id = 'dsM11M'; M.innerHTML = svg('<path d="M4 7h16M4 12h16M4 17h16"/>') + '<i class="m11l">' + T[4] + '</i>';
    /* « Menu » : dans une plateforme ouverte, le menu de cette plateforme si elle en a un ; sinon le menu du site */
    /* « Menu » (2026-11-06) : dans une plateforme ouverte = menu de cette plateforme (son bouton ☰ dans la page est caché) ;
       le menu du site seulement hors plateforme (accueil, pages du site) */
    M.addEventListener('click', function () { closeS(); var k = cur();
      if (k && de.classList.contains('ds-plat')) { var f = window.__dsPlatFrame && window.__dsPlatFrame(k), d = null; try { d = f && f.contentDocument; } catch (x) {}
        if (d) { if (k === 'tg') { var ov = [].slice.call(d.querySelectorAll('div.fixed.inset-0')).filter(function (x) { return !x.closest('aside') && x.getClientRects().length && /z-30/.test(x.className); })[0]; if (ov) { ov.click(); return; }
            var tg = d.querySelector('button.fixed.top-3.left-3') || [].slice.call(d.querySelectorAll('button')).filter(function (x) { return x.querySelector('svg.lucide-menu') && !x.closest('aside'); })[0]; if (tg) { tg.click(); return; } }
          var cand = ['#hamburgerBtn', '#ds-menu-btn', '.ds-burger', '.ds-ham', '#dsHam', '.menu-toggle', '#menuToggle', '.sidebar-toggle', '.hamburger'];
          for (var i = 0; i < cand.length; i++) { var m = d.querySelector(cand[i]); if (m) { m.click(); return; } } }
        if (window.__dsPlatMenu && window.__dsPlatMenu(k)) return; }
      var bu = q('.topbar .burger'); if (bu) bu.click(); });
  }
  var LAST = ''; function render() { var k = cur(), i = K.indexOf(k), h; h = svg(G4) + '<span class="tx"><b>' + T[0] + '</b><small>' + (i >= 0 ? (i + 1) + ' · ' + PN[i] : T[6]) + '</small></span><i>▾</i>'; if (h !== LAST) { LAST = h; P.innerHTML = h; } }
  var UI = svg('<circle cx="12" cy="8" r="4"/><path d="M4 21c1-4.5 4.4-7 8-7s7 2.5 8 7"/>'), PW = svg('<path d="M12 3v8"/><path d="M6.4 6.6a8 8 0 1 0 11.2 0"/>');
  function esc(t) { return String(t == null ? '' : t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  /* données réelles du compte : nom (session du site) + fiche Cloud D-SLS si la Gestion est chargée */
  function acct() { var u = null; try { var f = window.__dsPlatFrame && window.__dsPlatFrame('ges'), w = f && f.contentWindow; if (w && w.CloudAuth && w.CloudAuth.getUser) u = w.CloudAuth.getUser(); } catch (e) {}
    u = u || {}; var nm = window.__dsNm || u.full_name || u.name || u.username || ''; return { nm: nm, em: u.email || '', co: u.tenant_name || u.company || '', ro: u.role || '' }; }
  function ini(n) { var p = String(n).trim().split(/\s+/); return ((p[0] || '?')[0] + (p[1] ? p[1][0] : '')).toUpperCase(); }
  function here() { var k = cur(), i = K.indexOf(k); return i >= 0 ? PN[i] : (document.title || '').split(/\s[|—–-]\s/)[0]; }
  function openS(mode) { var k = cur(), h = '<div class="hd" data-m="x"></div>', X0 = '<button type="button" class="x" data-m="x" aria-label="✕">✕</button>';
    if (mode === 'me') { var a = acct();
      h += '<div class="tl"><span style="color:#F68A00;display:flex">' + UI + '</span>' + A[0] + X0 + '</div><div class="cd"><div class="who"><span class="av">' + esc(ini(a.nm || 'D-SLS')) + '</span><span><b>' + esc(a.nm || A[0]) + '</b><small>' + esc(a.em || A[11]) + '</small></span></div>'
        + ((a.co || a.ro || a.em) ? '<dl>' + (a.co ? '<dt>' + A[12] + '</dt><dd>' + esc(a.co) + '</dd>' : '') + (a.ro ? '<dt>' + A[13] + '</dt><dd>' + esc(a.ro) + '</dd>' : '') + '</dl>' : '') + '</div>'
        + '<button type="button" class="bt" data-m="pw">' + svg('<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>') + A[8] + '</button>'
        + '<button type="button" class="bt" data-m="fid">' + svg('<path d="M9 12a3 3 0 1 0 6 0 3 3 0 0 0-6 0"/><path d="M4 12c2-4 5-6 8-6s6 2 8 6c-2 4-5 6-8 6s-6-2-8-6"/>') + A[9] + '</button>'
        + '<button type="button" class="bt bk2" data-m="list">' + A[10] + '</button>';
    } else if (mode === 'out') {
      h += '<div class="tl"><span class="rd" style="display:flex">' + PW + '</span>' + A[1] + X0 + '</div><div class="cd"><b class="q">' + A[3] + '</b><p>' + A[4] + '</p><p>' + A[5] + '</p>'
        + '<div class="ret">' + svg('<path d="M9 14l-5-5 5-5"/><path d="M4 9h11a5 5 0 0 1 0 10h-3"/>') + '<span>' + A[6] + '<br><b>' + esc(here()) + '</b></span></div></div>'
        + '<div class="yn"><button type="button" class="bt" data-m="list">' + A[7] + '</button><button type="button" class="bt y" data-m="yes">' + A[1] + '</button></div>';
    } else {
      h += '<div class="tl">' + svg(G4) + T[1] + X0 + '</div>'
        + K.map(function (kk, i) { return '<button type="button" class="pk' + (kk === k ? ' on' : '') + '" data-m="pk" data-k="' + kk + '"><span class="n">' + (i + 1) + '</span><span class="ic" style="background:' + CL[i] + '">' + svg(IC[i]) + '</span><span><b>' + PN[i] + '</b><small>' + DS[i] + '</small></span></button>'; }).join('')
        + '<div class="sep"></div><div class="r2"><button type="button" class="ac me" data-m="me">' + UI + A[0] + '<small>' + esc(acct().nm || A[11]) + '</small></button><button type="button" class="ac ou" data-m="out">' + PW + A[1] + '<small>' + A[2] + '</small></button></div>';
    }
    S.innerHTML = h; var nb = q('.topbar'), top = nb ? Math.max(0, Math.round(nb.getBoundingClientRect().bottom)) : 120; S.style.top = top + 'px'; S.hidden = false; S.scrollTop = 0; }
  /* actions du compte : ouvertes dans la Gestion (fiche profil / Face ID existantes) */
  function gesDo(fn) { go('ges'); var n = 0, t = setInterval(function () { n++; var f = window.__dsPlatFrame && window.__dsPlatFrame('ges'), w = null; try { w = f && f.contentWindow; } catch (e) {}
      if (w && typeof w[fn] === 'function' && w.document && w.document.readyState === 'complete') { clearInterval(t); try { w[fn](); } catch (e) {} } else if (n > 40) clearInterval(t); }, 250); }
  /* déconnexion : on mémorise la page actuelle ; après la reconnexion on y revient */
  var BK = 'dsBackTo', wasOut = false, restDone = false;
  function doOut() { try { localStorage.setItem(BK, JSON.stringify({ k: cur() || '', p: location.pathname, t: Date.now() })); } catch (e) {} closeS(); restDone = false; wasOut = true;
    try { if (window.__dsAcctLogout) window.__dsAcctLogout(); else if (window.__dsLogout) window.__dsLogout(); } catch (e) {} }
  function restore() { if (restDone) return; var s = signed(); if (!s) { wasOut = true; return; } var b = null; try { b = JSON.parse(localStorage.getItem(BK) || 'null'); } catch (e) {} if (!b) { restDone = true; return; }
    var t0 = (performance && performance.timeOrigin) || 0, fresh = t0 > b.t; if (!wasOut && !fresh) return; if (Date.now() - b.t < 3000) return;
    restDone = true; try { localStorage.removeItem(BK); } catch (e) {} if (Date.now() - b.t > 30 * 864e5) return;
    setTimeout(function () { if (b.k) { if (cur() !== b.k) go(b.k); } else if (b.p && b.p !== location.pathname && /^\/[a-z]/.test(b.p)) location.href = b.p; }, 1200); }
  function closeS() { if (S) S.hidden = true; }
  function go(k) { closeS(); if (k === cur()) return; try { localStorage.setItem('dsSeen_' + k, '1'); } catch (e) {} var L = document.getElementById('dsLogin'); if (L) L.hidden = true; if (k === 'dom') { if (window.__dsPlatGo) window.__dsPlatGo('/' + LG + '/plateforme-domotique'); return; } if (window.__dsVit) window.__dsVit(k); }
  function label(el, tx) { if (!el || el.querySelector(':scope > .m11l')) return; var i = document.createElement('i'); i.className = 'm11l'; i.textContent = tx; el.appendChild(i); }
  function enter() { var nav = q('.topbar .nav'), br = q('.topbar .brand'); if (!nav || !br) return; if (!P) build();
    nav.appendChild(P); nav.appendChild(X); nav.appendChild(B); nav.appendChild(H); nav.appendChild(M); 
    de.classList.add('ds-m11'); on = true; render(); }
  function exit() { de.classList.remove('ds-m11'); on = false; closeS(); [P, X, B, H, M].forEach(function (n) { if (n && n.parentNode) n.parentNode.removeChild(n); }); [].forEach.call(document.querySelectorAll('.topbar .m11l'), function (n) { n.remove(); }); }
  var HMC = '@media(max-width:1023px){button.fixed.top-3.left-3{display:none!important}#hamburgerBtn{display:none!important}html:not(#z1):not(#z2):not(#z3):not(#z4):not(#z5):not(#z6):not(#z7) #ds-home .dsh-head h1{padding-left:0!important}}';
  function hamb() { [].forEach.call(document.querySelectorAll('#dsPlat iframe'), function (fr) { try { var d = fr.contentDocument; if (!d || !d.head) return; var x = d.getElementById('dsM11Hm');
      if (on && !x) { x = d.createElement('style'); x.id = 'dsM11Hm'; x.textContent = HMC; d.head.appendChild(x); } else if (!on && x) x.remove(); } catch (e) {} }); }
  function tick() { var want = innerWidth <= MAXW && de.classList.contains('ds-m10') && !!q('#dsM10T') && !!q('.topbar .nav');
    if (want && !on) enter(); else if (!want && on) exit();
    restore(); hamb(); if (on) { render(); var bk = q('#dsM10 .bk'); B.classList.toggle('off', !!(bk && bk.classList.contains('off'))); if (P.parentNode !== q('.topbar .nav')) { on = false; enter(); } } }
  addEventListener('resize', tick); setInterval(tick, 600); document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeS(); });
  try { tick(); } catch (e) {}
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { setTimeout(tick, 50); }); else setTimeout(tick, 50);
})();

/* 2026-11-06 — PC : dans la recherche du haut à droite, une capsule « ✦ Assistant | ⛶ Écran | Rechercher… » ;
   le rond « IA » qui flottait (site et plateformes) est caché sur PC, l'Assistant s'ouvre depuis la capsule ;
   la tuile « Écran » du haut (accueil) est retirée sur PC : la capsule est sur toutes les pages et plateformes */
(function () { if (window.__dsCapS) return; window.__dsCapS = 1; var inF = false; try { inF = window.top !== window; } catch (e) { inF = true; } if (inF) return;
  var LG = (location.pathname.match(/^\/(fr|it|en|es|ar)\//) || [0, 'fr'])[1];
  var T = { fr: ['Assistant', 'Écran', 'Assistant IA', 'Plein écran'], it: ['Assistente', 'Schermo', 'Assistente IA', 'Schermo intero'], en: ['Assistant', 'Screen', 'AI assistant', 'Full screen'], es: ['Asistente', 'Pantalla', 'Asistente IA', 'Pantalla completa'], ar: ['المساعد', 'الشاشة', 'المساعد الذكي', 'ملء الشاشة'] }[LG] || ['Assistant', 'Écran', 'Assistant IA', 'Plein écran'];
  var IA = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3l1.8 4.7 4.7 1.8-4.7 1.8L12 16l-1.8-4.7L5.5 9.5l4.7-1.8z"/><path d="M19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8z"/></svg>';
  var FS = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/></svg>';
  var R = 'html:root:root:not(#z1):not(#z2):not(#z3) body ', D = 'html:root:root[data-theme=day]:not(#z1):not(#z2):not(#z3) body ';
  var st = document.createElement('style'); st.id = 'dsCapCss';
  st.textContent = '@media(min-width:901px){'
    + R + '.topbar .utils .s5in{padding:0 12px 0 4px!important;gap:6px!important}'
    + R + '#dsCapA,' + R + '#dsCapF{flex:none;height:36px;border-radius:10px;border:0;display:inline-flex;align-items:center;gap:6px;padding:0 11px;margin:0;font:800 12.5px/1 system-ui,-apple-system,"Segoe UI",sans-serif;cursor:pointer;white-space:nowrap;-webkit-tap-highlight-color:transparent}'
    + R + '#dsCapA{background:linear-gradient(#FFA02A,#E07A00)!important;color:#111!important;box-shadow:0 2px 0 #A85A00}'
    + R + '#dsCapF{background:transparent!important;color:#fff!important}' + D + '#dsCapF{color:#1E252C!important}'
    + R + '#dsCapF:hover{background:rgba(246,138,0,.14)!important}' + R + '#dsCapA:active,' + R + '#dsCapF:active{transform:translateY(1px)}'
    + R + '#dsCapA svg,' + R + '#dsCapF svg{width:17px!important;height:17px!important;flex:none;fill:none!important;stroke:currentColor!important;stroke-width:2!important;stroke-linecap:round;stroke-linejoin:round}'
    + R + '#dsCapS{flex:none;width:1px;height:24px;background:currentColor;opacity:.25;margin:0 4px 0 2px}'
    + R + '#dai-fab{display:none!important}'
    + R + '#dslsFsBtn{display:none!important}'
    + '}@media(max-width:900px){#dsCapA,#dsCapF,#dsCapS{display:none!important}}';
  (document.head || document.documentElement).appendChild(st);
  function aiBtn() { var de = document.documentElement, k = null; try { k = window.__dsPlatCur && window.__dsPlatCur(); } catch (e) {}
    if (k && de.classList.contains('ds-plat')) { try { var f = window.__dsPlatFrame && window.__dsPlatFrame(k), b = f && f.contentDocument && f.contentDocument.getElementById('dai-fab'); if (b) return b; } catch (e) {} }
    return document.getElementById('dai-fab'); }
  function fs() { var d = document, de = d.documentElement; try { if (d.fullscreenElement || d.webkitFullscreenElement) (d.exitFullscreen || d.webkitExitFullscreen).call(d); else (de.requestFullscreen || de.webkitRequestFullscreen).call(de); } catch (e) {} }
  function mk(id, cls, html, tip, fn) { var b = document.createElement('button'); b.type = 'button'; b.id = id; b.innerHTML = html; b.title = tip; b.setAttribute('aria-label', tip);
    b.addEventListener('click', function (e) { e.preventDefault(); e.stopPropagation(); fn(); }); b.addEventListener('mousedown', function (e) { e.preventDefault(); }); return b; }
  function inject() { var lb = document.querySelector('.topbar .utils .s5in'); if (!lb || lb.querySelector('#dsCapA')) return;
    var a = mk('dsCapA', '', IA + '<span>' + T[0] + '</span>', T[2], function () { var b = aiBtn(), w = b && b.ownerDocument.defaultView; try { if (w && typeof w.dslsAiOpen === 'function') { w.dslsAiOpen(); return; } } catch (e) {} if (b) b.click(); });
    var f = mk('dsCapF', '', FS + '<span>' + T[1] + '</span>', T[3], fs);
    var s = document.createElement('span'); s.id = 'dsCapS'; s.setAttribute('aria-hidden', 'true');
    lb.insertBefore(s, lb.firstChild); lb.insertBefore(f, s); lb.insertBefore(a, f); }
  /* rond « IA » des plateformes (CMS TALQ…) caché aussi sur PC */
  function frames() { var big = innerWidth > 900; [].forEach.call(document.querySelectorAll('#dsPlat iframe'), function (fr) { try { var d = fr.contentDocument; if (!d || !d.head) return; var x = d.getElementById('dsCapNoFab');
      if (big && !x) { x = d.createElement('style'); x.id = 'dsCapNoFab'; x.textContent = '#dai-fab{display:none!important}'; d.head.appendChild(x); } else if (!big && x) x.remove(); } catch (e) {} }); }
  function fsTile() { var t = document.getElementById('dslsFsBtn'); if (!t) return; if (innerWidth > 900) { if (t.style.getPropertyValue('display') !== 'none') t.style.setProperty('display', 'none', 'important'); } else if (t.style.getPropertyValue('display') === 'none') t.style.removeProperty('display'); }
  function tick() { inject(); frames(); fsTile(); }
  addEventListener('resize', fsTile);
  setInterval(tick, 1000); if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', tick); else setTimeout(tick, 60);
})();

/* 2026-11-06 — en-tête prêt (PC : bandeau en 2 lignes assemblé ; téléphone : en-tête modèle 3) → on l'affiche (cf. ds3d.css) */
(function () { var de = document.documentElement, t0 = Date.now(), inF = false; try { inF = window.top !== window; } catch (e) { inF = true; }
  function ready() { if (inF) return true; var w = innerWidth; if (w <= 900) return de.classList.contains('ds-m11');
    if (w < 1240 || (de.getAttribute('dir') || '').toLowerCase() === 'rtl' || de.classList.contains('dsin')) return true; return de.classList.contains('ds-hdr2'); }
  (function f() { if (ready() || Date.now() - t0 > 2500) { requestAnimationFrame(function () { de.classList.add('ds-hok'); }); return; } requestAnimationFrame(f); })();
})();
/* 2026-11-06 — en-tête iPhone n° 13 : Menu · Retour · Accueil, bouton IA à la place de « Chercher », barre de recherche fixe avec le nom de la plateforme ouverte ; la bulle IA flottante disparaît */
(function () { if (window.__dsM13) return; window.__dsM13 = 1; var inF = false; try { inF = window.top !== window; } catch (e) { inF = true; } if (inF) return;
  var de = document.documentElement, LG = (location.pathname.match(/^\/(fr|it|en|es|ar)\//) || [0, 'fr'])[1], MAXW = 900;
  var NM = { fr: { site: 'Site', ao: 'Marchés', calc: 'Calcul', ges: 'Gestion', tg: 'CMS', dom: 'Maison' }, it: { site: 'Sito', ao: 'Gare', calc: 'Calcolo', ges: 'Gestione', tg: 'CMS', dom: 'Casa' }, en: { site: 'Site', ao: 'Tenders', calc: 'Lighting', ges: 'Business', tg: 'CMS', dom: 'Home' }, es: { site: 'Sitio', ao: 'Licitac.', calc: 'Cálculo', ges: 'Gestión', tg: 'CMS', dom: 'Casa' }, ar: { site: 'الموقع', ao: 'الصفقات', calc: 'Photometric', ges: 'التدبير', tg: 'CMS', dom: 'Home' } }[LG];
  var PHS = { fr: 'Produits, pages, documents…', it: 'Prodotti, pagine, documenti…', en: 'Products, pages, documents…', es: 'Productos, páginas, documentos…', ar: 'منتجات، صفحات، وثائق…' }[LG];
  var IAL = { fr: 'Assistant IA', it: 'Assistente IA', en: 'AI assistant', es: 'Asistente IA', ar: 'المساعد الذكي' }[LG];
  var R = 'html.ds-m11:not(#z1):not(#z2):not(#z3):not(#z4) body ', D = 'html.ds-m11[data-theme=day]:not(#z1):not(#z2):not(#z3):not(#z4) body ';
  var SP = '<path d="M12 3l1.8 4.7 4.7 1.8-4.7 1.8L12 16l-1.8-4.7L5.5 9.5l4.7-1.8z"/>', LP = '<circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/>';
  var st = document.createElement('style'); st.id = 'dsM13Css';
  st.textContent = R + '#dsM11M{order:3!important}' + R + '#dsM11B{order:4!important}' + R + '#dsM11H{order:5!important}'
    + R + '#dsM13I{order:7;flex:1 1 0;min-width:0;height:48px;margin:0;padding:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;border-radius:12px;border:1px solid #F68A00;background:linear-gradient(#FFA02A,#E07A00);box-shadow:0 3px 0 #A85A00;color:#111;cursor:pointer;-webkit-tap-highlight-color:transparent;font:900 9.5px/1 system-ui,-apple-system,sans-serif}'
    + R + '#dsM13I:active{transform:translateY(2px);box-shadow:0 1px 0 #A85A00}' + R + '#dsM13I svg{width:19px;height:19px;fill:none;stroke:currentColor;stroke-width:2.2;stroke-linejoin:round}'
    + R + '.topbar .utils{order:8!important;flex:0 0 100%!important;width:100%!important;max-width:100%!important;height:46px!important;margin:2px 0 0!important;padding:0 6px 0 12px!important;display:flex!important;align-items:center!important;gap:8px!important;border-radius:14px!important;border:2px solid #F68A00!important;background:linear-gradient(#4A525C,#3A4048)!important;box-shadow:inset 0 2px 4px rgba(0,0,0,.28)!important;box-sizing:border-box!important}'
    + D + '.topbar .utils{background:linear-gradient(#fff,#F4F6F8)!important}'
    + R + '.topbar .utils .search-btn,' + R + '.topbar .utils .sysstat{display:none!important}'
    + R + '#dsM13L{width:19px;height:19px;flex:none;fill:none;stroke:#F68A00;stroke-width:2.3;stroke-linecap:round}'
    + R + '#dsM13Q{flex:1 1 auto;min-width:0;width:auto;height:40px;border:0!important;outline:0;background:none!important;box-shadow:none!important;padding:0!important;margin:0;color:#fff;font:600 15px system-ui,-apple-system,sans-serif;-webkit-appearance:none;appearance:none}'
    + D + '#dsM13Q{color:#1E252C}' + R + '#dsM13Q::placeholder{color:rgba(255,255,255,.55)}' + D + '#dsM13Q::placeholder{color:#7A838E}'
    + R + '#dsM13Q::-webkit-search-cancel-button{display:none}'
    + R + '#dsM13C{flex:none;height:30px;display:flex;align-items:center;padding:0 11px;border-radius:99px;background:rgba(246,138,0,.14);border:1px solid #F68A00;color:#F68A00;font:800 12px system-ui,-apple-system,sans-serif;white-space:nowrap}'
    + '@media(max-width:' + MAXW + 'px){html.ds-m11 body #dai-fab{display:none!important}}';
  (document.head || de).appendChild(st);
  function plat() { try { var c = window.__dsPlatCur && window.__dsPlatCur(); if (c) return c; } catch (e) {} var m = /\/(appels-offres|etude-photometrique)(\.html)?\/?$/.exec(location.pathname); return m ? (m[1] === 'appels-offres' ? 'ao' : 'calc') : null; }
  function aiOpen() { var k = plat(), b = null;
    if (k && de.classList.contains('ds-plat')) { try { var f = window.__dsPlatFrame && window.__dsPlatFrame(k), w = f && f.contentWindow; if (w && typeof w.dslsAiOpen === 'function') { w.dslsAiOpen(); return; } b = f && f.contentDocument && f.contentDocument.getElementById('dai-fab'); } catch (e) {} }
    try { if (!b && typeof window.dslsAiOpen === 'function') { window.dslsAiOpen(); return; } } catch (e) {}
    b = b || document.getElementById('dai-fab'); if (b) b.click(); }
  function siteSearch(v) { var s = document.querySelector('.topbar .utils .search-btn'); if (s) s.click();
    setTimeout(function () { var i = document.querySelector('#s50 input'); if (!i) return; if (v) { i.value = v; i.dispatchEvent(new Event('input', { bubbles: true })); } try { i.focus(); } catch (e) {} }, 60); }
  var I = null, Q = null, C = null;
  function build() { var nav = document.querySelector('.topbar .nav'), u = document.querySelector('.topbar .utils'); if (!nav || !u) return false;
    if (!document.getElementById('dsM13I')) { I = document.createElement('button'); I.type = 'button'; I.id = 'dsM13I'; I.title = IAL; I.setAttribute('aria-label', IAL); I.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true">' + SP + '</svg><span>IA</span>';
      I.addEventListener('click', function (e) { e.preventDefault(); e.stopPropagation(); aiOpen(); }); nav.appendChild(I); }
    if (!document.getElementById('dsM13Q')) { var l = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); l.id = 'dsM13L'; l.setAttribute('viewBox', '0 0 24 24'); l.setAttribute('aria-hidden', 'true'); l.innerHTML = LP;
      Q = document.createElement('input'); Q.type = 'search'; Q.id = 'dsM13Q'; Q.setAttribute('enterkeyhint', 'search'); Q.autocomplete = 'off'; Q.setAttribute('autocapitalize', 'off'); Q.spellcheck = false; Q.placeholder = PHS;
      C = document.createElement('span'); C.id = 'dsM13C';
      u.insertBefore(C, u.firstChild); u.insertBefore(Q, C); u.insertBefore(l, Q);
      /* sans plateforme : la recherche du site s'ouvre ; dans une plateforme, la recherche du haut est déjà envoyée à la plateforme ouverte */
      Q.addEventListener('focus', function () { if (!plat()) { var v = Q.value; Q.blur(); siteSearch(v); } }); }
    I = document.getElementById('dsM13I'); Q = document.getElementById('dsM13Q'); C = document.getElementById('dsM13C'); return true; }
    function tick() { if (!de.classList.contains('ds-m11') || innerWidth > MAXW) return; if (!build()) return;
    var k = plat() || 'site'; if (C && C.textContent !== NM[k]) C.textContent = NM[k];
    var ph = Q.placeholder || '', p2 = ph.replace(/^[^:：]{1,24}[:：]\s*/, ''); if (p2 !== ph) { p2 = p2.charAt(0).toUpperCase() + p2.slice(1); Q.placeholder = p2; Q.setAttribute('aria-label', p2); }
    /* la bulle IA des plateformes (dans leur cadre) disparaît aussi */
    [].forEach.call(document.querySelectorAll('#dsPlat iframe'), function (fr) { try { var d = fr.contentDocument; if (d && d.head && !d.getElementById('dsM13NoFab')) { var x = d.createElement('style'); x.id = 'dsM13NoFab'; x.textContent = '@media(max-width:' + MAXW + 'px){#dai-fab{display:none!important}}'; d.head.appendChild(x); } } catch (e) {} }); }
  tick(); setInterval(tick, 250); addEventListener('resize', tick);
})();
/* 2026-11-07 — plein écran (« Écran ») : plus de barre « ‹ Retour » ; seul le petit bouton pour sortir reste, et on peut le déplacer du doigt pour qu'il ne cache rien */
(function () { if (window.__dsM14) return; window.__dsM14 = 1; var inF = false; try { inF = window.top !== window; } catch (e) { inF = true; } if (inF) return;
  var H = 'html.dsls-imm:not(#z1):not(#z2):not(#z3) ';
  var st = document.createElement('style'); st.id = 'dsM14Css';
  st.textContent = H + '#dsFsBar{display:none!important}' + H + 'body{padding-top:env(safe-area-inset-top,0px)!important}' + H + '.ds-plat body,html.dsls-imm.ds-plat:not(#z1) body{padding-top:0!important}'
    + H + '#dsUnFs{top:calc(6px + env(safe-area-inset-top,0px))!important;touch-action:none!important;opacity:.85}' + H + '#dsUnFs.drag{opacity:1;transform:scale(1.08)}';
  (document.head || document.documentElement).appendChild(st);
  var KEY = 'dsUnFsPos';
  function clamp(b, x, y) { var w = b.offsetWidth || 40, h = b.offsetHeight || 40; return [Math.max(4, Math.min(innerWidth - w - 4, x)), Math.max(4, Math.min(innerHeight - h - 4, y))]; }
  function place(b) { var p = null; try { p = JSON.parse(localStorage.getItem(KEY) || 'null'); } catch (e) {} if (!p) { b.style.removeProperty('left'); b.style.removeProperty('right'); b.style.removeProperty('top'); return; }
    var c = clamp(b, p[0] * innerWidth, p[1] * innerHeight); b.style.setProperty('left', c[0] + 'px', 'important'); b.style.setProperty('right', 'auto', 'important'); b.style.setProperty('top', c[1] + 'px', 'important'); }
  function hook() { var b = document.getElementById('dsUnFs'); if (!b || b.__m14) return !!b; b.__m14 = 1; var d = null, moved = false;
    b.addEventListener('pointerdown', function (e) { var r = b.getBoundingClientRect(); d = { x: e.clientX, y: e.clientY, l: r.left, t: r.top }; moved = false; try { b.setPointerCapture(e.pointerId); } catch (x) {} });
    b.addEventListener('pointermove', function (e) { if (!d) return; var dx = e.clientX - d.x, dy = e.clientY - d.y; if (!moved && Math.abs(dx) + Math.abs(dy) < 8) return; moved = true; b.classList.add('drag');
      var c = clamp(b, d.l + dx, d.t + dy); b.style.setProperty('left', c[0] + 'px', 'important'); b.style.setProperty('right', 'auto', 'important'); b.style.setProperty('top', c[1] + 'px', 'important'); e.preventDefault(); });
    var end = function () { if (!d) return; d = null; b.classList.remove('drag'); if (moved) { var r = b.getBoundingClientRect(); try { localStorage.setItem(KEY, JSON.stringify([r.left / innerWidth, r.top / innerHeight])); } catch (x) {} } };
    b.addEventListener('pointerup', end); b.addEventListener('pointercancel', end);
    b.addEventListener('click', function (e) { if (moved) { moved = false; e.preventDefault(); e.stopImmediatePropagation(); } }, true);
    place(b); addEventListener('resize', function () { place(b); }); return true; }
  if (!hook()) { var n = 0, t = setInterval(function () { if (hook() || ++n > 40) clearInterval(t); }, 250); }
})();
/* 2026-11-07 — téléphone : zoom en pinçant (site + plateformes).
   2026-12-02 : « zoom élastique » partout, comme la Gestion — deux doigts pour agrandir TOUTE la page (bandeau du site + contenu + pied,
   ou bandeau + plateforme quand une plateforme est ouverte) ; tant qu'un doigt touche l'écran, la page agrandie suit les doigts
   (gauche, droite, haut, bas : on peut lire un catalogue) ; elle revient à sa place, cadrée, quand on relâche tout. */
(function () { if (window.__dsM15) return; window.__dsM15 = 1; var inF = false; try { inF = window.top !== window; } catch (e) { inF = true; } if (inF) return;
  /* 2026-12-03 : les cases de saisie ne bloquent plus le zoom (pincer sur la recherche de l'en-tête laissait le zoom de l'iPhone bloqué) */
  /* 2026-12-04 : pendant le zoom, les animations s'arrêtent (accueil très chargé : la page ne fige plus) */
  try { var pzs = document.createElement('style'); pzs.textContent = 'html.ds-pzon *,html.ds-pzon *::before,html.ds-pzon *::after{animation-play-state:paused!important}'; (document.head || document.documentElement).appendChild(pzs); } catch (e) {}
  var OFF = '.leaflet-container,.maplibregl-map,.mapboxgl-map,.gm-style,[data-dspz-off],#dsM11S,#dai,#dsPdfView';
  function offT(e) { var a = e.touches || []; for (var i = 0; i < a.length; i++) { var x = a[i].target; if (x && x.closest && x.closest(OFF)) return true; } return false; }
  var S = { ts: null, k: 1, k0: 1, s0: 1, ref: null, bx: 0, by: 0, tx: 0, ty: 0, n: 0, lt: 0, go: 0, raf: 0 };
  /* 2026-12-03 : plus de tremblement au début du pincement — les doigts doivent d'abord s'écarter (14 px) ou glisser (10 px) avant que la page bouge,
     puis le mouvement est lissé et dessiné une seule fois par image (avant, chaque petit écart d'un doigt faisait grossir / rétrécir la page) */
  function sched() { if (S.raf) return; S.raf = requestAnimationFrame(function () { S.raf = 0; if (S.ts) paint(); }); }
  /* filet de sécurité : si le relâché n'arrive jamais (geste coupé par le téléphone), la page revient seule */
  /* 2026-12-03 : le bandeau du site avait une règle « transform:none !important » : il ne grossissait pas et le contenu passait par-dessus. On impose donc le zoom (important) sur chaque partie, qui grossissent ensemble comme un seul bloc */
  function sp(el, p, v) { if (v === '') el.style.removeProperty(p); else el.style.setProperty(p, v, 'important'); }
  function back(ts) { try { document.documentElement.classList.remove('ds-pzon'); } catch (e) {} ts.forEach(function (el) { sp(el, 'transition', 'transform .16s cubic-bezier(.2,.8,.2,1)'); sp(el, 'transform', 'translate(0px,0px) scale(1)'); });
    setTimeout(function () { if (S.ts !== ts) ts.forEach(function (el) { ['transition', 'transform', 'will-change', 'transform-origin'].forEach(function (p) { sp(el, p, ''); }); }); }, 200); }
  /* 2026-12-04 : filet plus court (1,5 s au lieu de 4 s) — la page ne reste plus agrandie quand le relâché se perd */
  setInterval(function () { if (!S.ts || Date.now() - S.lt < 1500) return; TR = {}; var ts = S.ts; S.ts = null; back(ts); }, 300);
  /* 2026-12-04 : dès qu'aucun doigt ne touche plus l'écran (dernier événement sans doigt depuis 0,25 s), la page revient — même si un relâché s'est perdu ailleurs */
  S.nf = 0; S.fa = 0;
  setInterval(function () { if (S.ts && S.nf < 2 && Date.now() - S.fa > 150) { TR = {}; var ts = S.ts; S.ts = null; back(ts); } }, 120);
  /* essai : ?zoomtest=1 affiche l'état du zoom (site / iPhone / doigts) pour trouver un blocage */
  if (/[?&]zoomtest=1/.test(location.search)) { var zt = document.createElement('div'); zt.style.cssText = 'position:fixed;left:50%;top:calc(env(safe-area-inset-top,0px) + 70px);transform:translateX(-50%);z-index:2147483647;background:#C00;color:#fff;font:700 17px/1.35 ui-monospace,monospace;padding:10px 14px;border-radius:12px;pointer-events:none;text-align:center;max-width:92vw;box-shadow:0 4px 14px rgba(0,0,0,.4)';
    document.documentElement.appendChild(zt); setInterval(function () { var vv = window.visualViewport; zt.textContent = 'ESSAI ZOOM — zoom site : ' + (S.ts ? 'ACTIF x' + S.k.toFixed(2) : 'non') + ' · zoom iPhone : x' + (vv ? vv.scale.toFixed(2) : '?') + ' · doigts : ' + S.nf; }, 150); }
  /* ce qui grossit : en plateforme (téléphone) le bloc #dsSc (bandeau + cadre) ; sinon bandeau + page + pied, ensemble */
  function targets() {
    var sc = document.getElementById('dsSc'); if (sc && document.documentElement.classList.contains('ds-sc')) return [sc];
    return ['body > .utilbar', '.topbar', '#page', 'body > footer'].map(function (q) { return document.querySelector(q); }).filter(function (e) { return e && e.offsetHeight > 0 && getComputedStyle(e).display !== 'none'; });
  }
  /* 2026-12-03 : les doigts sont comptés sur tout l'écran — un doigt sur le bandeau et l'autre dans la plateforme font aussi un pincement
     (avant, chaque partie ne voyait qu'un doigt : rien ne se passait et le zoom de l'iPhone prenait la main) */
  var TR = {};
  function conv(d) { var f = 1, ox = 0, oy = 0, fe = d !== document && d.defaultView && d.defaultView.frameElement; if (fe) { var r = fe.getBoundingClientRect(); f = r.width / (fe.offsetWidth || r.width || 1); ox = r.left; oy = r.top; } return { f: f, ox: ox, oy: oy }; }
  function upd(e, d) { var id = d.__dsPzId || (d.__dsPzId = Math.random().toString(36).slice(2)), now = Date.now(), c = conv(d);
    Object.keys(TR).forEach(function (k) { if (k.indexOf(id + ':') === 0 || now - TR[k].t > 1500) delete TR[k]; }); /* 2026-12-04 : un doigt « fantôme » (relâché perdu) est oublié après 1,5 s, sinon le pincement suivant comptait 3 doigts et le zoom de l'iPhone restait bloqué */
    [].forEach.call(e.touches || [], function (t) { var x = t.target; TR[id + ':' + t.identifier] = { x: c.ox + t.clientX * c.f, y: c.oy + t.clientY * c.f, off: !!(x && x.closest && x.closest(OFF)), t: now }; }); }
  function all() { return Object.keys(TR).map(function (k) { return TR[k]; }); }
  function pts() { var q = all(); if (q.length >= 2) return { x: (q[0].x + q[1].x) / 2, y: (q[0].y + q[1].y) / 2, d: Math.hypot(q[0].x - q[1].x, q[0].y - q[1].y) }; return q.length ? { x: q[0].x, y: q[0].y, d: 0 } : null; }
  function rebase() { var p = pts(); if (!p) return; S.ref = p; S.bx = S.tx; S.by = S.ty; S.n = all().length; if (S.n >= 2) { S.s0 = p.d || 1; S.k0 = S.k; } }
  function paint() { var tr = 'translate(' + S.tx.toFixed(1) + 'px,' + S.ty.toFixed(1) + 'px) scale(' + S.k.toFixed(3) + ')'; S.ts.forEach(function (el) { sp(el, 'transform', tr); }); }
  function install(d) { if (!d || d.__dsPz || !d.body) return; d.__dsPz = 1; var w = d.defaultView;
    /* 2026-12-04 : dans les plateformes aussi, pas de pincement de l'iPhone (il restait bloqué) : seul le zoom élastique agit */
    try { var ns = d.createElement('style'); ns.textContent = 'html{touch-action:pan-x pan-y!important}'; (d.head || d.documentElement).appendChild(ns); } catch (e) {}
    d.addEventListener('gesturestart', function (e) { var x = e.target; if (!(x && x.closest && x.closest(OFF))) e.preventDefault(); }, { passive: false });
    d.addEventListener('gesturechange', function (e) { var x = e.target; if (S.ts || !(x && x.closest && x.closest(OFF))) e.preventDefault(); }, { passive: false });
    (w || d).addEventListener('touchstart', function (e) {
      S.lt = Date.now(); upd(e, d); S.nf = (e.touches || []).length; if (innerWidth > 1024) return;
      if (S.ts) { e.stopImmediatePropagation(); if (e.cancelable) e.preventDefault(); if (all().length >= 2) rebase(); return; }
      var q = all(); if (q.length !== 2 || q.some(function (t) { return t.off; })) return;
      var ts = targets(); if (!ts.length) return; var p = pts(); if (!p) return;
      ts.forEach(function (el) { var r = el.getBoundingClientRect(); sp(el, 'transition', 'none'); sp(el, 'transform-origin', (p.x - r.left) + 'px ' + (p.y - r.top) + 'px'); sp(el, 'will-change', 'transform'); });
      S.ts = ts; S.k = 1; S.tx = 0; S.ty = 0; S.go = 0; rebase(); try { document.documentElement.classList.add('ds-pzon'); } catch (e) {} e.stopImmediatePropagation(); if (e.cancelable) e.preventDefault();
    }, { capture: true, passive: false });
    (w || d).addEventListener('touchmove', function (e) {
      S.lt = Date.now(); upd(e, d); S.nf = (e.touches || []).length; if (!S.ts) return; e.stopImmediatePropagation(); if (e.cancelable) e.preventDefault();
      /* 2026-12-04 : zoom seulement pendant le pincement — dès qu'il reste moins de deux doigts, la page revient (un doigt ne déplace plus la page agrandie : il se coinçait avec le défilement de l'iPhone) */
      if (all().length < 2) { var ts0 = S.ts; S.ts = null; back(ts0); return; }
      if (all().length !== S.n) rebase();
      var p = pts(); if (!p) return;
      if (!S.go) { if (Math.abs(p.d - S.s0) < 14 && Math.hypot(p.x - S.ref.x, p.y - S.ref.y) < 10) return; S.go = 1; rebase(); return; }
      var kt = S.n >= 2 ? Math.max(1, Math.min(4, S.k0 * p.d / S.s0)) : S.k, xt = S.bx + (p.x - S.ref.x), yt = S.by + (p.y - S.ref.y);
      S.k += (kt - S.k) * .5; S.tx += (xt - S.tx) * .5; S.ty += (yt - S.ty) * .5; sched();
    }, { capture: true, passive: false });
    function end(e) {
      upd(e, d); S.nf = (e.touches || []).length; if (S.nf < 2) S.fa = Date.now(); if (!S.ts) return; e.stopImmediatePropagation();
      /* 2026-12-04 : plus aucun doigt dans ce document : les doigts « vus » ailleurs depuis plus de 0,3 s sont oubliés (relâché perdu) */
      if (!S.nf) { var nw = Date.now(); Object.keys(TR).forEach(function (k) { if (nw - TR[k].t > 300) delete TR[k]; }); }
      if (all().length >= 2) { rebase(); return; }
      var ts = S.ts; S.ts = null;
      back(ts);
    }
    (w || d).addEventListener('touchend', end, true); (w || d).addEventListener('touchcancel', end, true); }
  function tick() { install(document); [].forEach.call(document.querySelectorAll('#dsPlat iframe'), function (f) { try { install(f.contentDocument); } catch (e) {} }); }
  tick(); setInterval(tick, 600);
})();
/* 2026-11-07 — téléphone : le bouton « Écran » devient « WhatsApp » (l'en-tête se cache déjà en descendant) ; plus de plein écran ni de petit bouton pour en sortir ; la bulle WhatsApp verte flottante disparaît (elle est dans l'en-tête) */
(function () { if (window.__dsM17) return; window.__dsM17 = 1; var inF = false; try { inF = window.top !== window; } catch (e) { inF = true; } if (inF) return;
  var de = document.documentElement, MAXW = 900, LG = (location.pathname.match(/^\/(fr|it|en|es|ar)\//) || [0, 'fr'])[1];
  var R = 'html.ds-m11:not(#z1):not(#z2):not(#z3):not(#z4) body ';
  var WA = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 20l1.3-4A8 8 0 1 1 8 18.7z"/><path d="M9.2 8.6c.3-.5.6-.5.9-.5h.5l.8 1.8-.5.8c.5 1 1.3 1.8 2.3 2.3l.8-.5 1.8.8v.5c0 .3 0 .6-.5.9-.6.4-1.6.5-3-.3a7 7 0 0 1-3-3c-.6-1.4-.5-2.3-.1-2.8z"/></svg>';
  var st = document.createElement('style'); st.id = 'dsM17Css';
  st.textContent = R + '#dsM10T .tl[data-t=fs]{display:none!important}' + R + '#dsM17W{color:#fff;text-decoration:none!important}' + R + '#dsM17W svg{stroke:#25D366!important}' + R + '#dsM17W small{font-size:8.2px!important;letter-spacing:-.2px!important}'
    + 'html.ds-m11[data-theme=day] body #dsM17W{color:#1E252C}' + R + '.wa-fab{display:none!important}' + R + '#dsUnFs{display:none!important}' + R + '#dsFsBar{display:none!important}';
  (document.head || de).appendChild(st);
  var LB = { fr: 'WhatsApp', it: 'WhatsApp', en: 'WhatsApp', es: 'WhatsApp', ar: 'واتساب' }[LG];
  function href() { var a = document.querySelector('a.wa-fab'); return (a && a.href) || 'https://wa.me/393337650586'; }
  function tick() { if (!de.classList.contains('ds-m11') || innerWidth > MAXW) return;
    if (de.classList.contains('dsls-imm')) { try { if (document.fullscreenElement) document.exitFullscreen(); } catch (e) {} de.classList.remove('dsls-imm'); }
    var T = document.getElementById('dsM10T'); if (!T) return; var fs = T.querySelector('.tl[data-t=fs]'), w = document.getElementById('dsM17W');
    if (!w) { w = document.createElement('a'); w.id = 'dsM17W'; w.className = 'tl'; w.setAttribute('data-t', 'wa'); w.target = '_blank'; w.rel = 'noopener'; w.setAttribute('aria-label', LB); w.title = LB; w.innerHTML = WA + '<small>' + LB + '</small>'; }
    if (fs && w.nextSibling !== fs) T.insertBefore(w, fs); else if (!fs && w.parentNode !== T) T.appendChild(w);
    var h = href(); if (w.href !== h) w.href = h; }
  tick(); setInterval(tick, 400);
})();
/* 2026-11-07 — Assistant IA (#dai) dans le style 3D du site : gris ardoise la nuit, blanc le jour, orange du logo, boutons en relief (site + plateformes) */
(function () { if (window.__dsM18) return; window.__dsM18 = 1; var inF = false; try { inF = window.top !== window; } catch (e) { inF = true; } if (inF) return;
  var A = 'html:not(#z1):not(#z2):not(#z3) body #dai', D = 'html[data-theme=day]:not(#z1):not(#z2):not(#z3) body #dai';
  var T3 = 'background:linear-gradient(#4D545E,#424951)!important;border:1px solid #262B31!important;box-shadow:0 3px 0 #1B1F24!important;color:#fff!important';
  var W3 = 'background:linear-gradient(#fff,#F4F6F8)!important;border:1px solid #C9CED6!important;box-shadow:0 3px 0 #AEB5BF!important;color:#1E252C!important';
  var O3 = 'background:linear-gradient(#FFA02A,#F68A00)!important;border:1px solid #F68A00!important;box-shadow:0 3px 0 #A85A00!important;color:#111!important';
  var CSS = A + '{background:#3A4048!important;color:#fff!important;border:2px solid #F68A00!important;box-shadow:0 -6px 24px rgba(0,0,0,.35)!important}'
    + A + ' .hd{background:linear-gradient(#FFA02A,#F68A00)!important;color:#111!important;box-shadow:0 3px 0 #A85A00!important;position:relative;z-index:1}'
    + A + ' .hd .lg{' + T3 + ';border-radius:12px!important;font-weight:900!important}'
    + A + ' .hd button{' + T3 + ';border-radius:11px!important;min-width:38px;height:38px!important}' + A + ' .hd button:active{transform:translateY(2px);box-shadow:0 1px 0 #1B1F24!important}'
    + A + ' .msgs{background:#3A4048!important;gap:12px!important}'
    + A + ' .m.a{' + T3 + ';border-radius:14px!important;border-start-start-radius:5px!important}'
    + A + ' .m.u{' + O3 + ';border-radius:14px!important;border-start-end-radius:5px!important}'
    + A + ' .m a{color:#FFB347!important}' + A + ' .m.u a{color:#111!important}' + A + ' .m .h,' + A + ' .m .n,' + A + ' .m th{color:#FFB347!important}'
    + A + ' .sug{background:#3A4048!important;gap:8px!important;padding-bottom:10px!important}'
    + A + ' .sug button{' + T3 + ';border-radius:12px!important;padding:8px 12px!important;font-weight:700!important;font-size:13px!important}' + A + ' .sug button:active{transform:translateY(2px);box-shadow:0 1px 0 #1B1F24!important}'
    + A + ' .ft,' + A + ' .act,' + A + ' .priv,' + A + ' form.lead{background:#353B43!important;border-color:#262B31!important}'
    + A + ' .ft textarea,' + A + ' form.lead input,' + A + ' form.lead textarea{background:linear-gradient(#2F353C,#3A4048)!important;color:#fff!important;border:2px solid #F68A00!important;border-radius:14px!important;box-shadow:inset 0 2px 4px rgba(0,0,0,.3)!important}'
    + A + ' .ft textarea::placeholder{color:rgba(255,255,255,.55)!important}'
    + A + ' .ft button,' + A + ' form.lead button,' + A + ' .act .q{' + O3 + ';border-radius:12px!important;font-weight:900!important}'
    + A + ' .ft button:active,' + A + ' .act a:active,' + A + ' .act button:active{transform:translateY(2px)}'
    + A + ' .act a,' + A + ' .act button{' + T3 + ';border-radius:12px!important;padding:10px 8px!important;font-weight:800!important}'
    + A + ' .act .q{' + O3 + '}' + A + ' .act .w{color:#25D366!important}'
    + A + ' .priv{color:#C3CBD4!important}' + A + ' .typing{color:#C3CBD4!important}'
    /* jour : blanc 3D */
    + D + '{background:#EEF1F4!important;color:#1E252C!important}'
    + D + ' .msgs,' + D + ' .sug{background:#EEF1F4!important}'
    + D + ' .hd .lg,' + D + ' .hd button,' + D + ' .m.a,' + D + ' .sug button,' + D + ' .act a,' + D + ' .act button{' + W3 + '}'
    + D + ' .act .q{' + O3 + '}' + D + ' .act .w{color:#1A9E4B!important}'
    + D + ' .ft,' + D + ' .act,' + D + ' .priv,' + D + ' form.lead{background:#E4E8EC!important}'
    + D + ' .ft textarea,' + D + ' form.lead input,' + D + ' form.lead textarea{background:#fff!important;color:#1E252C!important;box-shadow:inset 0 2px 4px rgba(0,0,0,.08)!important}'
    + D + ' .hd button,' + D + ' .hd button *{-webkit-text-fill-color:#1E252C!important;color:#1E252C!important;text-shadow:none!important}' + D + ' .ft{border-top:1px solid #C9CED6!important}'
    + A + ' .hd button,' + A + ' .hd button *{-webkit-text-fill-color:currentColor;text-shadow:none!important}'
    + D + ' .ft textarea::placeholder{color:#7A838E!important}' + D + ' .m a,' + D + ' .m .h,' + D + ' .m .n,' + D + ' .m th{color:#C46E00!important}' + D + ' .priv,' + D + ' .typing{color:#5A636E!important}';
  function put(d) { if (!d || !d.head || d.getElementById('dsM18Css')) return; var s = d.createElement('style'); s.id = 'dsM18Css'; s.textContent = CSS; d.head.appendChild(s); }
  function tick() { put(document); [].forEach.call(document.querySelectorAll('#dsPlat iframe'), function (f) { try { put(f.contentDocument); } catch (e) {} }); }
  tick(); setInterval(tick, 800);
})();

/* 2026-11-07 — bandeau du haut et contenu = un seul bloc (téléphone et tablette) + bouton « ↑ ».
   Pages du site : le bandeau est dans le flux de la page, il défile avec le contenu.
   Plateformes : le bandeau et le cadre de la plateforme sont placés dans un même conteneur qui défile ;
   c'est le navigateur lui-même qui les fait monter et descendre ensemble (aucun calcul pendant le geste),
   donc ils restent collés, en montée comme en descente. Le contenu de la plateforme défile ensuite dans son cadre. */
(function () { if (window.__dsM19) return; window.__dsM19 = 1; window.__dsM16 = 1;
  var inF = false; try { inF = window.top !== window; } catch (e) { inF = true; } if (inF) return;
  var de = document.documentElement, MAXW = 1180, OR = '#F68A00', ORD = '#A85A00';
  var st = document.createElement('style'); st.id = 'dsM19Css';
  st.textContent = '#dsM16Css{display:none}'
    + '#dsSc{position:fixed;left:0;right:0;top:0;bottom:0;z-index:40;overflow-x:hidden;overflow-y:auto;-webkit-overflow-scrolling:touch;overscroll-behavior-y:none;background:var(--pg,#EEF1F4);scrollbar-width:none}#dsSc::-webkit-scrollbar{display:none}'
    + 'html body #dsSc .topbar{position:relative!important;top:auto!important;transform:none!important;transition:none!important}'
    + 'html body #dsSc>#dsPlat{position:relative!important;top:auto!important;bottom:auto!important;left:auto!important;right:auto!important;width:100%!important;height:100vh!important;height:100dvh!important;margin:0!important;transition:none!important}'
    + 'html body #dsSc>#dsPlat iframe{height:100%!important}'
    + 'html.ds-sc body::before{content:"";position:fixed;left:0;right:0;top:0;height:env(safe-area-inset-top,0px);background-color:var(--pg,#EEF1F4);z-index:41;pointer-events:none}'
    + '#dsTop{position:fixed;right:max(14px,env(safe-area-inset-right,0px));bottom:calc(env(safe-area-inset-bottom,0px) + 16px);z-index:2147483000;width:48px;height:48px;border:1px solid ' + ORD + ';border-radius:14px;'
    + 'background:linear-gradient(#FFA02A,' + OR + ');color:#111;display:grid;place-items:center;padding:0;cursor:pointer;box-shadow:0 4px 0 ' + ORD + ',0 6px 14px rgba(0,0,0,.25);'
    + 'opacity:0;pointer-events:none;translate:0 8px;transition:opacity .2s,translate .2s;-webkit-tap-highlight-color:transparent}'
    + '#dsTop svg{width:24px;height:24px;fill:none;stroke:currentColor;stroke-width:3;stroke-linecap:round;stroke-linejoin:round}'
    + '#dsTop.on{opacity:1;pointer-events:auto;translate:0 0}#dsTop:active{translate:0 3px;box-shadow:0 1px 0 ' + ORD + '}'
    + '[dir=rtl] #dsTop,html[lang=ar] #dsTop{right:auto;left:max(14px,env(safe-area-inset-left,0px))}'
    + '@media print{#dsTop{display:none}}'
    /* 2026-12-03 : à la demande, la flèche orange « haut de page » est retirée partout (site et plateformes) */
    + 'html:root:root:not(#z1):not(#z2):not(#z3):not(#z4):not(#z5):not(#z6) body #dsTop{display:none!important}';
  (document.head || de).appendChild(st);
  var SC = null, ORIG = [], H = 0, btn = null, lastD = null, isc = null;
  function want() { return innerWidth <= MAXW && de.classList.contains('ds-plat'); }
  function frameDoc() { var fr = document.querySelectorAll('#dsPlat iframe'); for (var i = 0; i < fr.length; i++) { var f = fr[i]; if (!f.offsetWidth || getComputedStyle(f).visibility === 'hidden') continue; try { return f.contentDocument; } catch (e) { return null; } } return null; }
  function scroller(d) { var se = d.scrollingElement || d.documentElement; if (se.scrollHeight > se.clientHeight + 4) return se;
    var best = null, a = 0, W = d.defaultView; [].forEach.call(d.querySelectorAll('body *'), function (e) { if (e.clientHeight < 160 || e.scrollHeight <= e.clientHeight + 4) return; var o = W.getComputedStyle(e).overflowY; if (o !== 'auto' && o !== 'scroll') return; var s = e.clientWidth * e.clientHeight; if (s > a) { a = s; best = e; } }); return best || se; }
  /* ---- entrée / sortie du mode plateforme ---- */
  function enter() { var tb = document.querySelector('.topbar'), pl = document.getElementById('dsPlat'); if (!tb || !pl) return;
    SC = document.createElement('div'); SC.id = 'dsSc'; ORIG = [[tb, tb.parentNode, tb.nextSibling], [pl, pl.parentNode, pl.nextSibling]];
    tb.parentNode.insertBefore(SC, tb); SC.appendChild(tb); SC.appendChild(pl); de.classList.add('ds-sc'); SC.scrollTop = 0; lastSc = 0; own();
    SC.addEventListener('scroll', guard, { passive: true }); SC.addEventListener('touchstart', inp, { passive: true }); SC.addEventListener('wheel', inp, { passive: true }); H = tb.offsetHeight; }
  /* seul un geste de la personne (ou nos boutons) déplace le bandeau : un défilement automatique de la plateforme (scrollIntoView) ne le cache pas */
  var lastIn = 0, prog = 0, lastSc = 0; function inp() { lastIn = Date.now(); } function own() { prog = Date.now(); }
  function guard() { var n = Date.now(); if (n - lastIn > 1200 && n - prog > 1500 && Math.abs(SC.scrollTop - lastSc) > 1) { SC.scrollTop = lastSc; return; } lastSc = SC.scrollTop; gate(); req(); clearTimeout(guard.t); guard.t = setTimeout(function () { if (!SC) return; var r = H - SC.scrollTop; if (r > 0.5 && r < 48) { own(); smooth(SC, H); } }, 180); }
  function leave() { if (!SC) return; natOff(); ungate(); for (var i = ORIG.length - 1; i >= 0; i--) { var o = ORIG[i]; try { if (o[2] && o[2].parentNode === o[1]) o[1].insertBefore(o[0], o[2]); else o[1].appendChild(o[0]); } catch (e) {} }
    SC.remove(); SC = null; de.classList.remove('ds-sc'); lastD = null; isc = null; }
  /* tant que le bandeau est visible, le geste fait défiler le conteneur (bandeau + cadre ensemble) ;
     une fois le bandeau sorti, le contenu de la plateforme défile dans son cadre */
  function innerTgt(d) { return isc && isc !== (d.scrollingElement || d.documentElement) ? isc : d.documentElement; }
  /* le contenu de la plateforme garde son défilement normal (recherches, liens internes) ;
     seul le geste du doigt est redirigé vers le conteneur tant que le bandeau est visible */
  function gate() {} function ungate() {}
  var ty = null, drv = false, vel = 0, tt = 0;
  function ts(e) { stopFl(); ty = e.touches && e.touches[0] ? e.touches[0].clientY : null; drv = false; vel = 0; tt = Date.now(); }
  function tm(e) { if (NAT || ty == null || !SC || !isc || !e.touches || !e.touches[0] || e.touches.length > 1) return; var y = e.touches[0].clientY, dy = y - ty, n = Date.now(); ty = y;
    var s = SC.scrollTop, take = (dy < 0 && s < H - 0.5) || (dy > 0 && isc.scrollTop <= 0 && s > 0);
    if (take) { inp(); drv = true; SC.scrollTop = Math.max(0, Math.min(H, s - dy)); lastSc = SC.scrollTop; var v1 = dy / Math.max(8, n - tt); vel = vel ? vel * 0.4 + v1 * 0.6 : v1; tt = n; if (e.cancelable) e.preventDefault(); } else if (drv) { drv = false; } }
  /* élan après le geste : le bandeau finit de monter (ou de descendre) puis le contenu continue sur la même lancée, comme un défilement normal */
  var fl = 0; function stopFl() { if (fl) { cancelAnimationFrame(fl); fl = 0; } }
  function fling(v) { stopFl(); var last = performance.now();
    (function step(now) { var dt = Math.min(32, now - last); last = now; var d = -v * dt; v *= Math.pow(0.9965, dt); if (!SC || Math.abs(v) < 0.02) { fl = 0; return; }
      own(); inp(); var s = SC.scrollTop;
      if (d > 0) { var a = Math.min(d, H - s); if (a > 0) { SC.scrollTop = s + a; lastSc = SC.scrollTop; d -= a; } if (d > 0 && isc) isc.scrollTop += d; }
      else { if (isc && isc.scrollTop > 0) { var b = Math.max(d, -isc.scrollTop); isc.scrollTop += b; d -= b; } if (d < 0) { SC.scrollTop = Math.max(0, s + d); lastSc = SC.scrollTop; if (SC.scrollTop <= 0) { fl = 0; return; } } }
      fl = requestAnimationFrame(step); })(last); }
  function te() { if (NAT || !drv || !SC) { ty = null; return; } drv = false; ty = null; own(); if (Math.abs(vel) > 0.15 && Date.now() - tt < 120) fling(Math.max(-4, Math.min(4, vel))); }
  function wh(e) { inp(); if (NAT || !SC || !isc || e.ctrlKey) return; var s = SC.scrollTop, d = e.deltaY;
    if ((d > 0 && s < H - 0.5) || (d < 0 && isc.scrollTop <= 0 && s > 0)) { SC.scrollTop = Math.max(0, Math.min(H, s + d)); lastSc = SC.scrollTop; if (e.cancelable) e.preventDefault(); } }
  function hook(d) { if (d.__dsM19) return; d.__dsM19 = 1; d.addEventListener('scroll', function () { req(); }, { capture: true, passive: true });
    d.addEventListener('touchstart', function (e) { inp(); ts(e); }, { passive: true, capture: true }); d.addEventListener('wheel', wh, { passive: false, capture: true });
    d.addEventListener('touchmove', tm, { passive: false, capture: true }); d.addEventListener('touchend', te, { passive: true, capture: true }); d.addEventListener('touchcancel', te, { passive: true, capture: true }); }
  /* éléments fixés en bas du cadre : remontés tant que le bandeau est visible */
  function stampB(d) { var W = d.defaultView, L = d.__dsFb || (d.__dsFb = []); [].forEach.call(d.querySelectorAll('body *'), function (e) { if (e.__dsFb) return; var cs = W.getComputedStyle(e); if (cs.position !== 'fixed' || cs.bottom === 'auto') return; var b = parseFloat(cs.bottom); if (isNaN(b)) return; e.__dsFb = 1; L.push([e, b]); }); }
  function fixB() { if (!lastD || !SC) return; var k = Math.max(0, H - SC.scrollTop); (lastD.__dsFb || []).forEach(function (p) { if (p[0].isConnected) p[0].style.setProperty('bottom', (p[1] + k) + 'px', 'important'); }); }
  /* ---- bouton ↑ ---- */
  function apply() { var hidden = SC ? (SC.scrollTop >= H - 1 && H > 0) : (scrollY > ((document.querySelector('.topbar') || {}).offsetHeight || 200));
    if (btn && btn.classList.contains('on') !== !!hidden) btn.classList.toggle('on', !!hidden); if (NAT) natFix(); else fixB(); avoid(); }
  var raf = 0; function req() { if (!raf) raf = requestAnimationFrame(function () { raf = 0; apply(); }); }
  function avoid() { if (!btn || !btn.classList.contains('on')) return; btn.style.transform = ''; var r0 = btn.getBoundingClientRect(), lift = 0;
    ['#dai-fab', '.ub-homef', '.wa-fab', '#dfl'].forEach(function (q) { [].forEach.call(document.querySelectorAll(q), function (x) { if (!x.offsetWidth || getComputedStyle(x).visibility === 'hidden') return; var r = x.getBoundingClientRect(); if (r.right > r0.left && r.left < r0.right && r.bottom > r0.top - 8 && r.top < r0.bottom) lift = Math.max(lift, r0.bottom - r.top + 10); }); });
    if (lift) btn.style.transform = 'translateY(' + (-lift) + 'px)'; }
  function smooth(el, y) { try { el.scrollTo({ top: y, behavior: 'smooth' }); } catch (e) { el.scrollTop = y; } }
  function goTop() { own(); stopFl(); if (SC) { if (isc && isc.scrollTop > 0) { if (isc.scrollTop > 1200) isc.scrollTop = 1200; smooth(isc, 0); } smooth(SC, 0); } else { var se = document.scrollingElement || de; if (se.scrollTop > 1600) se.scrollTop = 1600; smooth(se, 0); } }
  function mk() { if (btn || !document.body) return; btn = document.createElement('button'); btn.id = 'dsTop'; btn.type = 'button'; btn.setAttribute('aria-label', 'Haut de page');
    btn.innerHTML = '<svg viewBox="0 0 24 24"><path d="M12 19V5M5 12l7-7 7 7"/></svg>'; btn.addEventListener('click', goTop); document.body.appendChild(btn); }
  window.__dsGoTop = goTop; window.__dsScTo = function (el, y) { own(); if (NAT) { natTo({ top: y, behavior: 'smooth' }); return; } if (SC) { SC.scrollTop = H; lastSc = H; } smooth(el, y); };
  /* ---- méthode « défilement natif » (essai : ?native=1 ; retour : ?native=0) — Marchés publics et Calcul :
     le cadre prend toute la hauteur de la page, il n'y a plus qu'un seul défilement, celui du téléphone ---- */
  var NAT = false, natD = null;
  try { if (/[?&]native=1/.test(location.search)) localStorage.setItem('dsNat', '1'); if (/[?&]native=0/.test(location.search)) localStorage.removeItem('dsNat'); } catch (e) {}
  function natWant(k) { try { return localStorage.getItem('dsNat') === '1' && (k === 'ao' || k === 'calc'); } catch (e) { return false; } }
  function natTo(a, b) { var o = a && typeof a === 'object', y = o ? a.top : b; if (y == null || !SC) return; own(); var t = H + Math.max(0, y); try { SC.scrollTo({ top: t, behavior: (o && a.behavior) || 'auto' }); } catch (e) { SC.scrollTop = t; } }
  function natOn(d) { if (natD === d) return; natOff(); natD = d; NAT = true; var s = d.createElement('style'); s.id = 'dsNatCss'; s.textContent = 'html,body{overflow:hidden!important;height:auto!important;min-height:0!important}'; (d.head || d.documentElement).appendChild(s);
    var w = d.defaultView; w.scrollTo = natTo; w.scroll = natTo; w.scrollBy = function (a, b) { var o = a && typeof a === 'object', y = o ? a.top : b; natTo({ top: (SC ? SC.scrollTop - H : 0) + (y || 0), behavior: o ? a.behavior : 'auto' }); }; d.__dsFn = []; natSize(); }
  function natOff() { if (!natD) return; var d = natD; natD = null; NAT = false; try { var s = d.getElementById('dsNatCss'); if (s) s.remove(); var w = d.defaultView; delete w.scrollTo; delete w.scroll; delete w.scrollBy; (d.__dsFn || []).forEach(function (p) { p[0].style.removeProperty('top'); p[0].style.removeProperty('bottom'); p[0].__dsFn = 0; }); } catch (e) {}
    var pl = document.getElementById('dsPlat'); if (pl) pl.style.removeProperty('height'); }
  function natSize() { if (!natD || !SC || !natD.body) return; var d = natD, W = d.defaultView, h = 0; [].forEach.call(d.body.children, function (e) { var cs = W.getComputedStyle(e); if (cs.position === 'fixed' || cs.display === 'none') return; var r = e.getBoundingClientRect(); if (r.bottom > h) h = r.bottom; });
    var bs = W.getComputedStyle(d.body); h = Math.ceil(h + (parseFloat(bs.paddingBottom) || 0) + (parseFloat(bs.marginBottom) || 0)); h = Math.max(h, SC.clientHeight); var pl = document.getElementById('dsPlat'); if (pl && Math.abs(pl.offsetHeight - h) > 2) pl.style.setProperty('height', h + 'px', 'important'); }
  function natStamp() { if (!natD) return; var d = natD, W = d.defaultView, L = d.__dsFn; [].forEach.call(d.querySelectorAll('body *'), function (e) { if (e.__dsFn) return; var cs = W.getComputedStyle(e); if (cs.position !== 'fixed') return; var t = cs.top === 'auto' ? null : parseFloat(cs.top), b = cs.bottom === 'auto' ? null : parseFloat(cs.bottom); if (t == null && b == null) return; e.__dsFn = 1; L.push([e, t, b]); }); }
  function natFix() { if (!natD || !SC) return; var v = SC.scrollTop - H, vh = SC.clientHeight; natD.__dsFn.forEach(function (p) { var e = p[0]; if (!e.isConnected) return;
      if (p[1] != null) e.style.setProperty('top', (p[1] + Math.max(0, v)) + 'px', 'important'); else { e.style.setProperty('top', (v + vh - p[2] - e.offsetHeight) + 'px', 'important'); e.style.setProperty('bottom', 'auto', 'important'); } }); }
  var n = 0, cur = null;
  function tick() { mk(); var w = want(); if (w && !SC) enter(); else if (!w && SC) leave();
    if (SC) { var plq = SC.querySelector('#dsPlat'); if (plq) H = plq.offsetTop;
      var k = null; try { k = window.__dsPlatCur && window.__dsPlatCur(); } catch (e) {} if (k !== cur) { cur = k; own(); SC.scrollTop = 0; lastSc = 0; }
      var d = frameDoc(); if (d !== lastD) { ungate(); lastD = d; isc = null; }
      if (d && d.body && natWant(k)) { natOn(d); natSize(); if (n++ % 3 === 0) natStamp(); natFix(); } else natOff();
      if (d && d.body) { hook(d); var s = scroller(d); if (s !== isc) { ungate(); isc = s; } gate(); if (!NAT && n++ % 4 === 0) stampB(d); } }
    apply(); }
  addEventListener('scroll', req, { passive: true }); addEventListener('touchstart', inp, { passive: true, capture: true }); addEventListener('wheel', inp, { passive: true, capture: true }); addEventListener('resize', tick);
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', tick); else tick();
  setInterval(tick, 400);
})();

/* 2026-11-07 — « Menu » dans les plateformes qui n'ont pas de menu à elles (Marchés publics, Calcul photométrique) :
   une fenêtre avec les parties de la plateforme ; un toucher y descend en douceur. Le menu du site reste réservé aux pages du site. */
(function () { if (window.__dsM20) return; window.__dsM20 = 1; var inF = false; try { inF = window.top !== window; } catch (e) { inF = true; } if (inF) return;
  var LG = (document.documentElement.lang || 'fr').slice(0, 2); if (!/^(fr|it|en|es|ar)$/.test(LG)) LG = 'fr';
  var TR = { fr: ['Menu', 'Chiffres clés', 'Marchés, ouverts, clôtures, budget', 'Acheteur', 'Public, semi-public, privé', 'Secteurs', 'Éclairage, énergie, eau, routes…', 'Lieu', 'Continents, pays, régions', 'Nouveaux publiés', 'Par jour de publication', 'Liste des marchés', 'Date limite, objet, estimation', 'Alertes', 'Nouveaux marchés par e-mail', 'Marchés publics', 'Calcul photométrique', 'Haut de la page'],
    it: ['Menu', 'Cifre chiave', 'Gare, aperte, scadenze, budget', 'Committente', 'Pubblico, semi-pubblico, privato', 'Settori', 'Illuminazione, energia, acqua, strade…', 'Luogo', 'Continenti, paesi, regioni', 'Nuove pubblicazioni', 'Per giorno di pubblicazione', 'Elenco delle gare', 'Scadenza, oggetto, importo', 'Avvisi', 'Nuove gare via e-mail', 'Appalti pubblici', 'Calcolo fotometrico', 'Inizio pagina'],
    en: ['Menu', 'Key figures', 'Tenders, open, closing, budget', 'Buyer', 'Public, semi-public, private', 'Sectors', 'Lighting, energy, water, roads…', 'Location', 'Continents, countries, regions', 'Newly published', 'By publication day', 'Tender list', 'Deadline, subject, estimate', 'Alerts', 'New tenders by e-mail', 'Public tenders', 'Photometric calculation', 'Top of page'],
    es: ['Menú', 'Cifras clave', 'Licitaciones, abiertas, cierres, presupuesto', 'Comprador', 'Público, semipúblico, privado', 'Sectores', 'Iluminación, energía, agua, carreteras…', 'Lugar', 'Continentes, países, regiones', 'Nuevas publicaciones', 'Por día de publicación', 'Lista de licitaciones', 'Fecha límite, objeto, estimación', 'Alertas', 'Nuevas licitaciones por e-mail', 'Licitaciones públicas', 'Cálculo fotométrico', 'Inicio de la página'],
    ar: ['القائمة', 'أرقام رئيسية', 'الصفقات، المفتوحة، الآجال، الميزانية', 'المشتري', 'عمومي، شبه عمومي، خاص', 'القطاعات', 'الإنارة، الطاقة، الماء، الطرق…', 'المكان', 'القارات، الدول، الجهات', 'المنشورة حديثًا', 'حسب يوم النشر', 'قائمة الصفقات', 'الأجل، الموضوع، التقدير', 'التنبيهات', 'صفقات جديدة عبر البريد', 'الصفقات العمومية', 'الحساب الضوئي', 'أعلى الصفحة'] }[LG];
  function svg(p) { return '<svg viewBox="0 0 24 24">' + p + '</svg>'; }
  var IC = { kpi: '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>', buy: '<path d="M3 21h18M5 21V9l7-5 7 5v12M9 21v-6h6v6"/>', sec: '<path d="M20 12l-8 8-9-9V3h8z"/><circle cx="7.5" cy="7.5" r="1.5"/>', loc: '<path d="M12 21s-7-6-7-12a7 7 0 0 1 14 0c0 6-7 12-7 12z"/><circle cx="12" cy="9" r="2.5"/>', day: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>', list: '<path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/>', bell: '<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9M10 21a2 2 0 0 0 4 0"/>', top: '<path d="M12 19V5M5 12l7-7 7 7"/>', doc: '<path d="M14 3H6v18h12V7z"/><path d="M14 3v4h4M9 13h6M9 17h6"/>' };
  var CL = ['#F68A00', '#3F7FD9', '#1C9460', '#8A5CD0', '#D8443A', '#2B9BB0', '#C07A16', '#5A636E'];
  function txt(e) { var t = ''; for (var i = 0; i < e.childNodes.length; i++) { var n = e.childNodes[i]; if (n.nodeType === 3) t += n.nodeValue; } t = (t.trim() || e.textContent.trim()).replace(/\s+/g, ' '); return t.replace(/^[^\p{L}\p{N}]+/u, '').slice(0, 48); }
  function items(k, d) { var L = [], q = function (s) { return d.querySelector(s); };
    if (k === 'ao') { var c = q('#aoApp>.ao-card'), ch = c ? c.children : [];
      [[q('.ao-h'), 1, 'kpi'], [ch[0], 3, 'buy'], [q('#aoApp .ao-sec'), 5, 'sec'], [ch[2], 7, 'loc'], [q('#aoApp .ao-days'), 9, 'day'], [q('#aoApp .ao-tw'), 11, 'list']].forEach(function (x) { if (x[0] && x[0].getClientRects().length) L.push({ el: x[0], b: TR[x[1]], s: TR[x[1] + 1], ic: x[2] }); });
      var al = [].slice.call(d.querySelectorAll('#aoApp button, #aoApp a')).filter(function (b) { return /alert|avvis|تنبيه/i.test(b.textContent) && b.getClientRects().length; })[0]; if (al) L.splice(L.length - 1, 0, { el: al, b: TR[13], s: TR[14], ic: 'bell' }); }
    if (!L.length) [].forEach.call(d.querySelectorAll('main h2, main h3, #page h2, #page h3'), function (h) { if (!h.getClientRects().length || h.closest('[hidden],dialog,.modal')) return; var t = txt(h); if (t && L.length < 14) L.push({ el: h, b: t, s: '', ic: 'doc' }); });
    return L; }
  window.__dsPlatMenu = function (k) { var f = window.__dsPlatFrame && window.__dsPlatFrame(k), d = null; try { d = f && f.contentDocument; } catch (e) {} if (!d || !d.body) return false;
    var L = items(k, d), S = document.getElementById('dsM11S'); if (!L.length || !S) return false;
    var se = d.scrollingElement || d.documentElement, y = se.scrollTop, cur = -1; L.forEach(function (it, i) { var t = it.el.getBoundingClientRect().top + y; if (t <= y + 120) cur = i; });
    var nm = k === 'ao' ? TR[15] : k === 'calc' ? TR[16] : '';
    var h = '<div class="hd" data-m="x"></div><div class="tl"><span style="color:#F68A00;display:flex">' + svg('<path d="M4 7h16M4 12h16M4 17h16"/>') + '</span>' + TR[0] + (nm ? ' · ' + nm : '') + '<button type="button" class="x" data-m="x" aria-label="✕">✕</button></div>'
      + '<button type="button" class="pk" data-pm="-1"><span class="ic" style="background:#5A636E">' + svg(IC.top) + '</span><span><b>' + TR[17] + '</b></span></button>'
      + L.map(function (it, i) { return '<button type="button" class="pk' + (i === cur ? ' on' : '') + '" data-pm="' + i + '"><span class="ic" style="background:' + CL[i % CL.length] + '">' + svg(IC[it.ic]) + '</span><span><b>' + it.b.replace(/[<>&]/g, '') + '</b>' + (it.s ? '<small>' + it.s + '</small>' : '') + '</span></button>'; }).join('');
    S.innerHTML = h; var nb = document.querySelector('.topbar'), top = nb ? Math.max(0, Math.round(nb.getBoundingClientRect().bottom)) : 120; S.style.top = top + 'px'; S.hidden = false; S.scrollTop = 0;
    S.__dsPm = function (i) { var x = S.querySelector('[data-m=x]'); if (x) x.click(); var to = 0; if (i >= 0 && L[i] && L[i].el.isConnected) to = Math.max(0, L[i].el.getBoundingClientRect().top + se.scrollTop - 10);
      if (i < 0 && window.__dsGoTop) { window.__dsGoTop(); return; } if (window.__dsScTo) { window.__dsScTo(se, to); return; } try { se.scrollTo({ top: to, behavior: 'smooth' }); } catch (e) { se.scrollTop = to; } };
    if (!S.__dsPmL) { S.__dsPmL = 1; S.addEventListener('click', function (e) { var b = e.target.closest('[data-pm]'); if (b && S.__dsPm) S.__dsPm(+b.getAttribute('data-pm')); }); }
    return true; };
})();

/* 2026-11-07 — téléphone et tablette, dans les plateformes : la barre de recherche sort du bandeau orange
   (qui garde le logo, les plateformes et les boutons) et passe dans la première carte de la plateforme
   (Marchés publics : sous « Appels d'offres du monde entier » ; Calcul : sous le titre de l'étude).
   Sans carte reconnue (CMS TALQ, Gestion), elle se place juste sous le bandeau. Elle pilote la même recherche qu'avant. */
(function () { if (window.__dsM21) return; window.__dsM21 = 1; var inF = false; try { inF = window.top !== window; } catch (e) { inF = true; } if (inF) return;
  var de = document.documentElement;
  var st = document.createElement('style'); st.id = 'dsM21Css';
  st.textContent = 'html.ds-sc:not(#z1):not(#z2):not(#z3):not(#z4):not(#z5) body .topbar .utils{display:none!important}'
    + '#dsQo{padding:0 max(12px,env(safe-area-inset-right,0px)) 10px max(12px,env(safe-area-inset-left,0px))}';
  (document.head || de).appendChild(st);
  var BC = '.dsQx{display:flex;align-items:center;gap:8px;height:50px;margin:12px 0 0;border-radius:18px;border:2px solid #F68A00;background:#3A4048;padding:0 6px 0 13px;box-shadow:inset 0 2px 4px rgba(0,0,0,.18);box-sizing:border-box;width:auto;min-width:0;max-width:100%;grid-column:1/-1;flex:0 0 100%}'
    + '.dsQx.d{background:#fff;box-shadow:inset 0 2px 4px rgba(0,0,0,.08)}'
    + '.dsQx svg{width:21px;height:21px;flex:none;fill:none;stroke:#F68A00;stroke-width:2.3;stroke-linecap:round}'
    + '.dsQx input{flex:1 1 auto;min-width:0;width:auto;height:44px;border:0!important;outline:0;background:none!important;box-shadow:none!important;padding:0!important;margin:0;color:#fff;font:600 16px system-ui,-apple-system,sans-serif;-webkit-appearance:none;appearance:none}'
    + '.dsQx.d input{color:#1E252C}.dsQx input::placeholder{color:rgba(255,255,255,.6)}.dsQx.d input::placeholder{color:#7A838E}.dsQx input::-webkit-search-cancel-button{display:none}'
    + '.dsQx b{flex:none;border:2px solid #F68A00;border-radius:99px;padding:5px 11px;font:800 14px/1 system-ui,-apple-system,sans-serif;color:#F68A00;background:rgba(246,138,0,.14);white-space:nowrap}'
    + '[dir=rtl] .dsQx{padding:0 13px 0 6px}'
    + '.dsQx{position:relative}.dsQx>svg{transition:width .18s,opacity .18s,margin .18s}.dsQx.ty>svg{width:0;opacity:0;margin:0 -8px 0 0}'
    + '.dsQx input,.dsQx input:focus{outline:none!important;border:0!important;box-shadow:none!important;font-size:16px!important}'
    + '.dsQx .hn{position:absolute;top:0;bottom:0;display:flex;align-items:center;overflow:hidden;white-space:nowrap;color:rgba(255,255,255,.62);font:600 16px system-ui,-apple-system,sans-serif;-webkit-mask-image:linear-gradient(90deg,transparent,#000 10px,#000 calc(100% - 16px),transparent);mask-image:linear-gradient(90deg,transparent,#000 10px,#000 calc(100% - 16px),transparent)}'
    + '.dsQx .hn{pointer-events:none}'
    + '.dsQx.d .hn{color:#6B747F}.dsQx.ty .hn,.dsQx.fo .hn{display:none}'
    + '.dsQx .trk{display:inline-flex;will-change:transform}'
    + '.dsQx .it{display:inline-flex;align-items:baseline;gap:5px;margin-right:22px;cursor:pointer}[dir=rtl] .dsQx .it{margin:0 0 0 22px}.dsQx .it i{font:800 11px system-ui,sans-serif;font-style:normal;color:#F68A00;text-transform:uppercase;letter-spacing:.04em}'
    + '.dsQx .mc{flex:none;width:38px;height:38px;border-radius:50%;border:0;background:rgba(246,138,0,.16);color:#F68A00;display:grid;place-items:center;padding:0;cursor:pointer;-webkit-tap-highlight-color:transparent}.dsQx .mc svg{width:21px;height:21px;stroke:currentColor;stroke-width:2.2}'
    + '.dsQx .cp{flex:none;width:34px;height:34px;margin:0 -2px 0 -6px;border-radius:50%;border:0!important;background:none!important;box-shadow:none!important;color:#F68A00;display:grid;place-items:center;padding:0!important;cursor:pointer;-webkit-tap-highlight-color:transparent}.dsQx .cp svg{width:21px;height:21px;fill:none;stroke:currentColor;stroke-width:2.2;stroke-linecap:round;stroke-linejoin:round}[dir=rtl] .dsQx .cp{margin:0 -6px 0 -2px}'
    + '.dsQx .mc.on{background:#D8443A;color:#fff;animation:dsPu 1.2s infinite}@keyframes dsPu{0%{box-shadow:0 0 0 0 rgba(216,68,58,.6)}70%{box-shadow:0 0 0 12px rgba(216,68,58,0)}100%{box-shadow:0 0 0 0 rgba(216,68,58,0)}}';
  var LG = (location.pathname.match(/^\/(fr|it|en|es|ar)\//) || [0, 'fr'])[1];
  var LB = { R: { fr: 'Région', it: 'Regione', en: 'Region', es: 'Región', ar: 'الجهة' }, V: { fr: 'Ville', it: 'Città', en: 'City', es: 'Ciudad', ar: 'المدينة' }, N: { fr: 'N° du marché', it: 'N° gara', en: 'Tender no.', es: 'N.º licitación', ar: 'رقم الصفقة' },
    M: { fr: 'Modèle', it: 'Modello', en: 'Model', es: 'Modelo', ar: 'الطراز' }, C: { fr: 'Classe', it: 'Classe', en: 'Class', es: 'Clase', ar: 'الفئة' }, S: { fr: 'Site', it: 'Sito', en: 'Site', es: 'Sitio', ar: 'الموقع' }, P: { fr: 'Passerelle', it: 'Gateway', en: 'Gateway', es: 'Pasarela', ar: 'البوابة' }, L: { fr: 'Luminaire', it: 'Apparecchio', en: 'Luminaire', es: 'Luminaria', ar: 'المصباح' },
    G: { fr: 'Rechercher', it: 'Cerca', en: 'Search', es: 'Buscar', ar: 'ابحث' } };
  var GES = { fr: ['Client', 'Facture', 'Devis', 'Article', 'Fournisseur', 'Bon de livraison', 'Paiement'], it: ['Cliente', 'Fattura', 'Preventivo', 'Articolo', 'Fornitore', 'DDT', 'Pagamento'], en: ['Customer', 'Invoice', 'Quote', 'Item', 'Supplier', 'Delivery note', 'Payment'], es: ['Cliente', 'Factura', 'Presupuesto', 'Artículo', 'Proveedor', 'Albarán', 'Pago'], ar: ['زبون', 'فاتورة', 'عرض أسعار', 'منتج', 'مورد', 'وصل تسليم', 'أداء'] };
  /* exemples qui défilent : Marchés publics = Maroc par défaut (régions, villes, numéros de marché) */
  var MA = { R: ['Béni Mellal-Khénifra', 'Casablanca-Settat', 'Rabat-Salé-Kénitra', 'Marrakech-Safi', 'Fès-Meknès', 'Souss-Massa', 'Tanger-Tétouan-Al Hoceïma', 'Oriental', 'Drâa-Tafilalet'],
    V: ['Béni Mellal', 'Zemamra', 'Agadir', 'Casablanca', 'Fquih Ben Salah', 'Goulmima', 'Taroudant', 'Marrakech'],
    Rar: ['بني ملال خنيفرة', 'الدار البيضاء سطات', 'الرباط سلا القنيطرة', 'مراكش آسفي', 'فاس مكناس', 'سوس ماسة', 'طنجة تطوان الحسيمة', 'الشرق', 'درعة تافيلالت'],
    Var: ['بني ملال', 'الزمامرة', 'أكادير', 'الدار البيضاء', 'الفقيه بن صالح', 'كلميمة', 'تارودانت', 'مراكش'],
    N: ['AOO 29/2026/CZ', 'AOO 56/2026', 'AOO 10/2026', 'AO 06/BC/2026'] };
  var TGM = { R: ['Tanger-Tétouan-Al Hoceïma', 'Oriental', 'Fès-Meknès', 'Rabat-Salé-Kénitra', 'Béni Mellal-Khénifra', 'Casablanca-Settat', 'Marrakech-Safi', 'Drâa-Tafilalet', 'Souss-Massa', 'Guelmim-Oued Noun', 'Laâyoune-Sakia El Hamra', 'Dakhla-Oued Ed-Dahab'],
    V: ['Tanger', 'Tétouan', 'Oujda', 'Nador', 'Fès', 'Meknès', 'Rabat', 'Kénitra', 'Béni Mellal', 'Khouribga', 'Casablanca', 'El Jadida', 'Marrakech', 'Safi', 'Ouarzazate', 'Errachidia', 'Agadir', 'Taroudant', 'Guelmim', 'Tan-Tan', 'Laâyoune', 'Smara', 'Dakhla', 'Zemamra'],
    Rar: ['طنجة تطوان الحسيمة', 'الشرق', 'فاس مكناس', 'الرباط سلا القنيطرة', 'بني ملال خنيفرة', 'الدار البيضاء سطات', 'مراكش آسفي', 'درعة تافيلالت', 'سوس ماسة', 'كلميم واد نون', 'العيون الساقية الحمراء', 'الداخلة وادي الذهب'],
    Var: ['طنجة', 'تطوان', 'وجدة', 'الناظور', 'فاس', 'مكناس', 'الرباط', 'القنيطرة', 'بني ملال', 'خريبكة', 'الدار البيضاء', 'الجديدة', 'مراكش', 'آسفي', 'ورزازات', 'الرشيدية', 'أكادير', 'تارودانت', 'كلميم', 'طانطان', 'العيون', 'السمارة', 'الداخلة', 'الزمامرة'] };
  /* autres pays : régions et villes (pas de numéros inventés) */
  var CT = { IT: { R: ['Lombardia', 'Piemonte', 'Lazio', 'Veneto', 'Emilia-Romagna', 'Toscana', 'Campania', 'Sicilia', 'Puglia'], V: ['Milano', 'Asti', 'Torino', 'Roma', 'Bologna', 'Napoli', 'Firenze', 'Bergamo'] },
    TN: { R: ['Grand Tunis', 'Sfax', 'Sousse', 'Nabeul', 'Bizerte', 'Kairouan', 'Monastir'], V: ['Tunis', 'Sfax', 'Sousse', 'Hammamet', 'Bizerte', 'Gabès'] },
    FR: { R: ['Île-de-France', 'Auvergne-Rhône-Alpes', 'Provence-Alpes-Côte d’Azur', 'Occitanie', 'Nouvelle-Aquitaine', 'Grand Est'], V: ['Paris', 'Lyon', 'Marseille', 'Toulouse', 'Nice', 'Bordeaux'] },
    ES: { R: ['Andalucía', 'Cataluña', 'Comunidad de Madrid', 'Comunitat Valenciana', 'Galicia'], V: ['Madrid', 'Barcelona', 'Sevilla', 'Valencia', 'Málaga'] } };
  /* pays du client : 1) pays de la société de son compte (Gestion), 2) sa position si le téléphone l'a déjà autorisée, 3) son fuseau horaire, sinon Maroc */
  var CC = null, geo = null;
  function ccAcct() { try { var f = window.__dsPlatFrame && window.__dsPlatFrame('ges'), w = f && f.contentWindow, u = w && w.CloudAuth && w.CloudAuth.getUser && w.CloudAuth.getUser(), c = u && u.country;
      if (!c && w && w.DB && w.DB.params) c = w.DB.params.country; if (c && c !== 'XX') { c = String(c).toUpperCase(); try { localStorage.setItem('dsCC', c); } catch (e) {} return c; } } catch (e) {}
    try { return localStorage.getItem('dsCC'); } catch (e) { return null; } }
  function ccBox(la, lo) { if (la > 21 && la < 36 && lo > -17.5 && lo < -0.9) return 'MA'; if (la > 30 && la < 37.4 && lo > 7.4 && lo < 11.7) return 'TN'; if (la > 35.8 && la < 43.9 && lo > -9.5 && lo < 3.4) return 'ES';
    if (la > 35.4 && la < 47.2 && lo > 6.5 && lo < 18.6) return 'IT'; if (la > 41.3 && la < 51.2 && lo > -5.2 && lo < 9.6) return 'FR'; return null; }
  try { if (navigator.permissions && navigator.geolocation) navigator.permissions.query({ name: 'geolocation' }).then(function (p) { if (p.state === 'granted') navigator.geolocation.getCurrentPosition(function (q) { geo = ccBox(q.coords.latitude, q.coords.longitude); }, function () {}, { maximumAge: 3600000, timeout: 8000 }); }).catch(function () {}); } catch (e) {}
  function ccTz() { var z = ''; try { z = Intl.DateTimeFormat().resolvedOptions().timeZone || ''; } catch (e) {} return { 'Africa/Casablanca': 'MA', 'Africa/El_Aaiun': 'MA', 'Europe/Rome': 'IT', 'Africa/Tunis': 'TN', 'Europe/Paris': 'FR', 'Europe/Madrid': 'ES', 'Atlantic/Canary': 'ES' }[z] || null; }
  function cc() { var c = ccAcct() || geo || ccTz() || 'MA'; return (c === 'MA' || CT[c]) ? c : 'MA'; }
  function ex(k) { var o = [], i;
    if (k === 'ao' && CC && CC !== 'MA') { var T = CT[CC]; for (i = 0; i < T.R.length; i++) { o.push(['R', T.R[i]]); if (T.V[i]) o.push(['V', T.V[i]]); } }
    else if (k === 'ao') { var R = LG === 'ar' ? MA.Rar : MA.R, V = LG === 'ar' ? MA.Var : MA.V; for (i = 0; i < R.length; i++) { o.push(['R', R[i]]); if (V[i]) o.push(['V', V[i]]); if (i % 2 === 0) o.push(['N', MA.N[(i / 2 | 0) % MA.N.length]]); } }
    else if (k === 'calc') { [['M', 'LOTUS 150 W'], ['C', 'M3'], ['M', 'D-SLS-4'], ['C', 'P2'], ['M', 'D-SLS-24'], ['C', 'C3'], ['M', 'D-SLS-18'], ['C', 'M4']].forEach(function (p) { o.push(p); }); }
    /* Télégestion : toutes les régions et les grandes villes du Maroc, jamais les sites ni les appareils réels (2026-11-07) */
    else if (k === 'tg') { var TR = LG === 'ar' ? TGM.Rar : TGM.R, TV = LG === 'ar' ? TGM.Var : TGM.V; for (i = 0; i < TV.length; i++) { if (i % 2 === 0 && TR[i / 2]) o.push(['R', TR[i / 2]]); o.push(['V', TV[i]]); } }
    else if (k === 'ges') { (GES[LG] || GES.fr).forEach(function (t) { o.push(['G', t]); }); }
    return o; }
  /* défilement du bandeau d'exemples : vitesse régulière (42 px/s), s'arrête quand la barre n'est pas visible */
  var TRK = [], raf = 0, last = 0;
  function loop() { if (raf) return; last = 0; raf = requestAnimationFrame(function step(t) { var dt = last ? Math.min(50, t - last) : 0; last = t; var any = false;
      TRK = TRK.filter(function (tr) { return tr.isConnected; });
      TRK.forEach(function (tr) { var w = tr.closest('.dsQx'); if (!w || w.classList.contains('ty') || w.classList.contains('fo') || !tr.offsetParent) return; any = true; var half = tr.scrollWidth / 2; if (!half) return;
        var rtl = getComputedStyle(tr.parentNode).direction === 'rtl'; tr.__x = (tr.__x || 0) - dt * 0.042; if (-tr.__x >= half) tr.__x += half; tr.style.transform = 'translate3d(' + (rtl ? -tr.__x : tr.__x) + 'px,0,0)'; });
      raf = TRK.length ? requestAnimationFrame(step) : 0; }); }
  function esc(t) { return String(t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  var MIC = '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>';
  var SRL = { fr: 'fr-FR', it: 'it-IT', en: 'en-GB', es: 'es-ES', ar: 'ar-MA' }[LG];
  var CPL = { fr: 'Capture : écran, page, partie à choisir ou vidéo', it: 'Cattura: schermo, pagina, parte da scegliere o video', en: 'Capture: screen, page, selected area or video', es: 'Captura: pantalla, página, parte a elegir o vídeo', ar: 'التقاط: الشاشة، الصفحة، جزء تختاره أو فيديو' }[LG] || 'Capture';
  var LP = '<circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/>';
  function Q() { return document.getElementById('dsM13Q'); }
  function chip() { var c = document.getElementById('dsM13C'); return c ? c.textContent : ''; }
  function day() { return de.getAttribute('data-theme') === 'day' || de.getAttribute('data-theme') === 'light'; }
  function css(d) { if (d.getElementById('dsQxCss')) return; var s = d.createElement('style'); s.id = 'dsQxCss'; s.textContent = BC; (d.head || d.documentElement).appendChild(s); }
  function fwd(type, e) { var q = Q(); if (!q) return; try { q.dispatchEvent(new KeyboardEvent(type, { key: e.key, code: e.code, keyCode: e.keyCode, which: e.which, bubbles: true, cancelable: true })); } catch (x) {} }
  function mk(d) { css(d); var w = d.createElement('div'); w.className = 'dsQx'; w.setAttribute('data-dsqx', '1');
    /* 2026-11-29 : les ciseaux (Capture) restent toujours à côté de la recherche, aussi dans les plateformes */
    w.innerHTML = '<button type="button" class="cp" title="' + CPL + '" aria-label="' + CPL + '" data-html2canvas-ignore><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M20 4L8.12 15.88M14.47 14.48L20 20M8.12 8.12L12 12"/></svg></button><svg viewBox="0 0 24 24" aria-hidden="true">' + LP + '</svg><input type="search" size="1" enterkeyhint="search" autocomplete="off" autocapitalize="off" spellcheck="false"><span class="hn"><span class="trk"></span></span><button type="button" class="mc" aria-label="🎤"><svg viewBox="0 0 24 24">' + MIC + '</svg></button><b></b>';
    var i = w.querySelector('input'), hn = w.querySelector('.hn'), mc = w.querySelector('.mc');
    w.querySelector('.cp').addEventListener('click', function (e) { e.preventDefault(); e.stopPropagation(); if (window.dsCapGo) window.dsCapGo(); });
    function up() { w.classList.toggle('ty', !!i.value); }
    function go(v) { i.value = v; up(); var q = Q(); if (!q) return; q.value = v; q.dispatchEvent(new Event('input', { bubbles: true })); fwd('keydown', { key: 'Enter', code: 'Enter', keyCode: 13, which: 13 }); }
    i.addEventListener('input', up); i.addEventListener('focus', function () { w.classList.add('fo'); }); i.addEventListener('blur', function () { w.classList.remove('fo'); });
    /* 2026-11-29 : toucher les exemples qui défilent ne les écrit plus : la case se vide et le clavier s'ouvre pour taper librement */ hn.addEventListener('click', function (e) { e.preventDefault(); i.value = ''; up(); var q = Q(); if (q && q.value) { q.value = ''; q.dispatchEvent(new Event('input', { bubbles: true })); } i.focus(); });
    var SR = w.ownerDocument.defaultView.SpeechRecognition || w.ownerDocument.defaultView.webkitSpeechRecognition; if (!SR) mc.hidden = true;
    mc.addEventListener('click', function () { if (!SR || mc.classList.contains('on')) return; var rc; try { rc = new SR(); } catch (x) { mc.hidden = true; return; } rc.lang = SRL; rc.interimResults = true; mc.classList.add('on'); var heard = '';
      rc.onresult = function (ev) { heard = ''; for (var n = 0; n < ev.results.length; n++) heard += ev.results[n][0].transcript; i.value = heard; up(); };
      rc.onerror = function () { mc.classList.remove('on'); }; rc.onend = function () { mc.classList.remove('on'); if (heard.trim()) go(heard.trim()); };
      try { rc.start(); } catch (x) { mc.classList.remove('on'); } });
    i.addEventListener('input', function () { var q = Q(); if (!q) return; q.value = i.value; q.dispatchEvent(new Event('input', { bubbles: true })); });
    i.addEventListener('keydown', function (e) { var q = Q(); if (q) q.value = i.value; fwd('keydown', e); if (e.key === 'Enter') { var q2 = Q(); if (q2) { q2.dispatchEvent(new Event('search', { bubbles: true })); try { q2.form && q2.form.requestSubmit && q2.form.requestSubmit(); } catch (x) {} } i.blur(); } });
    i.addEventListener('keyup', function (e) { fwd('keyup', e); });
    i.addEventListener('focus', function () { var q = Q(); if (q) { try { q.dispatchEvent(new FocusEvent('focus')); q.dispatchEvent(new FocusEvent('focusin', { bubbles: true })); } catch (x) {} } });
    w.addEventListener('click', function (e) { if (e.target.tagName === 'B') i.focus(); });
    return w; }
  function sync(w, k) { var q = Q(), i = w.querySelector('input'), b = w.querySelector('b'), hn = w.querySelector('.hn'), tr = w.querySelector('.trk'); if (!q) return;
    if (k === 'ao') CC = cc(); var key = k + (k === 'ao' ? ':' + CC : '');
    if (w.__k !== key) { w.__k = key; var L = ex(k), h = L.map(function (p) { return '<span class="it" data-v="' + esc(p[1]) + '"><i>' + esc((LB[p[0]] || {})[(k === 'tg' && LG === 'ar') ? 'en' : LG] || '') + '</i>' + (p[0] === 'G' ? '' : esc(p[1])) + '</span>'; }).join('');
      if (k === 'ges') h = L.map(function (p) { return '<span class="it" data-v="' + esc(p[1]) + '"><i>' + esc(LB.G[LG]) + '</i>' + esc(p[1]) + '</span>'; }).join('');
      tr.innerHTML = h + h; tr.__x = 0; hn.hidden = !L.length; i.placeholder = L.length ? '' : q.placeholder; if (TRK.indexOf(tr) < 0) TRK.push(tr); loop(); }
    if ((!w.__k || hn.hidden) && i.placeholder !== q.placeholder) i.placeholder = q.placeholder; /* 2026-11-12 : sans exemples défilants (Domotique), le texte d'aide suit toujours la plateforme */
    hn.style.left = i.offsetLeft + 'px'; hn.style.right = (w.clientWidth - i.offsetLeft - i.offsetWidth) + 'px'; if (w.ownerDocument.dir === 'rtl' || w.closest('[dir=rtl]')) hn.style.direction = 'rtl';
    w.classList.toggle('ty', !!i.value);
    var c = chip(); if (b.textContent !== c) b.textContent = c; b.hidden = !c; if (w.ownerDocument.activeElement !== i && i.value !== q.value) i.value = q.value; w.classList.toggle('d', day()); }
  function frameDoc() { var fr = document.querySelectorAll('#dsPlat iframe'); for (var k = 0; k < fr.length; k++) { var f = fr[k]; if (!f.offsetWidth || getComputedStyle(f).visibility === 'hidden') continue; try { return f.contentDocument; } catch (e) { return null; } } return null; }
  var AN = { ao: ['.aoh .aoh-bar', 'after'], calc: ['.sec-head h1.h1v', 'after'] };
  var outer = null;
  function tick() { var on = de.classList.contains('ds-sc'), sc = document.getElementById('dsSc'), k = null; try { k = window.__dsPlatCur && window.__dsPlatCur(); } catch (e) {}
    var d = on ? frameDoc() : null, placed = false;
    if (d && d.body && AN[k]) { var a = d.querySelector(AN[k][0]); if (a && a.getClientRects().length) { var w = a.parentNode.querySelector(':scope>.dsQx'); if (!w) { w = mk(d); a.parentNode.insertBefore(w, a.nextSibling); } sync(w, k); placed = true; } }
    if (on && sc && !placed) { var tb = sc.querySelector('.topbar'); if (!outer) { outer = document.createElement('div'); outer.id = 'dsQo'; var w2 = mk(document); w2.style.marginTop = '0'; outer.appendChild(w2); }
      if (tb && outer.previousSibling !== tb) tb.parentNode.insertBefore(outer, tb.nextSibling); sync(outer.firstChild, k); }
    else if (outer && outer.parentNode) outer.parentNode.removeChild(outer);
    /* 2026-11-29 : vitrine d'une plateforme ouverte (Gestion, Télégestion…) : elle ne recouvre plus la barre de recherche et ses ciseaux ;
       si la barre est sortie de l'écran, une copie se place en haut de la vitrine */
    var V = document.getElementById('dsVit'), vin = V && V.querySelector(':scope>.dsQx.vin');
    if (V && !V.hidden && on && outer && outer.parentNode) { var qb = outer.getBoundingClientRect(), vk = null; try { vk = window.__dsVitK && window.__dsVitK(); } catch (e) {}
      if (qb.bottom > 20 && qb.top < 260) { var y = Math.round(qb.bottom); if (parseInt(V.style.top || '0', 10) < y) V.style.top = y + 'px'; if (vin) vin.remove(); }
      else { if (!vin) { vin = mk(document); vin.classList.add('vin'); vin.style.cssText = 'position:sticky;top:0;z-index:5;margin:8px 12px 10px'; V.insertBefore(vin, V.firstChild); } sync(vin, vk || k); } }
    else if (vin) vin.remove();
    if (!on) { var q = Q(); } }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', tick); else tick();
  setInterval(tick, 400);
})();

/* 2026-11-07 — un doigt qui fait défiler la page et se relève sur une liste de choix (Lieu, région…) ne l'ouvre plus : seul un vrai toucher l'ouvre */
(function () { if (window.__dsM23) return; window.__dsM23 = 1; var x0 = 0, y0 = 0, mv = false;
  window.addEventListener('touchstart', function (e) { var t = e.touches && e.touches[0]; if (!t) return; x0 = t.clientX; y0 = t.clientY; mv = false; }, { capture: true, passive: true });
  window.addEventListener('touchmove', function (e) { var t = e.touches && e.touches[0]; if (t && (Math.abs(t.clientX - x0) > 10 || Math.abs(t.clientY - y0) > 10)) mv = true; }, { capture: true, passive: true });
  window.addEventListener('touchend', function (e) { if (!mv) return; var s = e.target && e.target.closest && e.target.closest('.d-crumb2 select, .d-annt select'); if (s) e.stopPropagation(); }, { capture: true, passive: true });
})();
/* 2026-11-07 — Calcul photométrique sur téléphone : les tableaux de résultats restent dans leur carte (plus rien ne dépasse à droite)
   et la grille des luminaires s'affiche en entier au lieu d'être coupée dans une petite fenêtre */
(function () { if (window.__dsM24) return; window.__dsM24 = 1; if (!/etude-photometrique/.test(location.pathname)) return;
  var P = ':root:not(#z1):not(#z2):not(#z3) body ';
  var st = document.createElement('style'); st.id = 'dsM24Css';
  st.textContent = '@media (max-width:640px){'
    + P + '.etu-tab{table-layout:auto;width:100%!important;max-width:100%!important;font-size:13.5px}'
    + P + '.etu-tab tbody tr.ds-dr>*,' + P + '.etu-tab tr>*{padding:8px 6px!important;white-space:normal!important;overflow-wrap:anywhere;word-break:normal}'
    + P + '.etu-tab tbody tr.ds-dr>:first-child{padding-left:10px!important}' + P + '.etu-tab tbody tr.ds-dr>:last-child{padding-right:8px!important}'
    + P + '.etu-tab th{font-size:10px!important;letter-spacing:.03em!important;padding:4px 6px!important}'
    + P + '.etu-tab th{overflow-wrap:normal!important;hyphens:none}' + P + '.etu-tab tbody tr.ds-dr>td:nth-child(2){white-space:nowrap!important}' + P + '.etu-tab td:nth-child(n+3){white-space:normal!important}'
    + P + '.etu-tab td[colspan]{font-size:13px;line-height:1.45}'
    + P + '.etu-tab .etu-i{width:20px!important;height:20px!important;font-size:12px!important}'
    + P + '#etu-cat,' + P + '.etu-cat{max-height:none!important;height:auto!important;overflow:visible!important}'
    + '}';
  (document.head || document.documentElement).appendChild(st);
})();
/* 2026-11-07 — le bouton flottant « HOME / الرئيسية » est retiré : il couvrait les boutons des fenêtres (ex. « Envoyer » des effets) ; l'Accueil reste dans le bandeau du haut */
(function () { if (window.__dsM25) return; window.__dsM25 = 1; var s = document.createElement('style'); s.id = 'dsM25Css';
  s.textContent = 'html:root body a.ub-homef,html:root body .ub-homef{display:none!important;visibility:hidden!important;pointer-events:none!important}'; (document.head || document.documentElement).appendChild(s); })();

/* 2026-11-07 — iPhone / iPad : un PDF (catalogues, fiches…) ne s'ouvre plus dans la visionneuse plein écran d'iOS, d'où l'on ne peut
   ni revenir ni envoyer. Un bandeau en bas de page prépare le fichier, puis « Envoyer / Enregistrer » ouvre le menu de partage
   (Fichiers, WhatsApp, Mail…) ; on reste sur la page. */
(function () {
  var IOS = /iPad|iPhone|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  if (!IOS || !window.fetch || window.__dsIosPdf) return; window.__dsIosPdf = 1;
  var L = { fr: ['Préparation du PDF…', 'Envoyer / Enregistrer', 'Ouvrir', 'Fermer', 'Téléchargement impossible', 'Enregistrer'], it: ['Preparazione del PDF…', 'Invia / Salva', 'Apri', 'Chiudi', 'Download non riuscito', 'Salva'],
    en: ['Preparing the PDF…', 'Send / Save', 'Open', 'Close', 'Download failed', 'Save'], es: ['Preparando el PDF…', 'Enviar / Guardar', 'Abrir', 'Cerrar', 'Descarga imposible', 'Guardar'], ar: ['جارٍ تجهيز ملف PDF…', 'إرسال / حفظ', 'فتح', 'إغلاق', 'تعذّر التنزيل', 'حفظ'] };
  function T() { var l = (document.documentElement.getAttribute('lang') || 'fr').slice(0, 2); return L[l] || L.fr; }
  var B = null, cur = 0;
  function bar() { if (B) return B; B = document.createElement('div'); B.id = 'dsPdfBar';
    B.style.cssText = 'position:fixed;left:0;right:0;bottom:0;z-index:2147483000;padding:12px max(12px,env(safe-area-inset-right,0px)) calc(12px + env(safe-area-inset-bottom,0px)) max(12px,env(safe-area-inset-left,0px));background:#EEF1F4;border-top:1px solid #C9CED6;box-shadow:0 -6px 18px rgba(0,0,0,.18);font:600 15px/1.3 system-ui,-apple-system,sans-serif;color:#1B1F24;display:flex;flex-wrap:wrap;align-items:center;gap:10px';
    B.innerHTML = '<div class="pn" style="flex:1 1 100%;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap"></div>'
      + '<button type="button" class="ps" style="flex:2 1 0;min-height:46px;border:0;border-radius:12px;background:#F68A00;color:#fff;font:700 16px system-ui,-apple-system,sans-serif;box-shadow:0 4px 0 #C46A00"></button>'
      + '<button type="button" class="po" style="flex:1 1 0;min-height:46px;border:1px solid #C9CED6;border-radius:12px;background:linear-gradient(180deg,#fff,#E9ECEF);color:#1B1F24;font:600 15px system-ui,-apple-system,sans-serif;box-shadow:0 4px 0 #AEB5BF"></button>'
      + '<button type="button" class="px" aria-label="✕" style="flex:0 0 46px;min-height:46px;border:1px solid #C9CED6;border-radius:12px;background:linear-gradient(180deg,#fff,#E9ECEF);color:#1B1F24;font:700 18px system-ui;box-shadow:0 4px 0 #AEB5BF">✕</button>';
    document.body.appendChild(B); B.querySelector('.px').onclick = function () { cur++; B.hidden = true; }; return B; }
  function show(href, nm) { var b = bar(), t = T(), id = ++cur, ps = b.querySelector('.ps'), po = b.querySelector('.po'), file = null;
    b.dir = t === L.ar ? 'rtl' : 'ltr'; b.querySelector('.pn').textContent = '📄 ' + nm; ps.hidden = false; ps.textContent = '⏳ ' + t[0]; ps.disabled = true; ps.style.opacity = '.6'; po.textContent = t[2]; b.querySelector('.px').title = t[3]; b.hidden = false;
    /* « Ouvrir » (2026-11-13) : le PDF s'affiche DANS la page, avec « ✕ Fermer » en haut ; plus jamais de visionneuse iOS
       plein écran ni de nouvel onglet (sur l'écran d'accueil, l'app n'a pas de bouton retour : on restait bloqué). */
    po.onclick = function () { view(href, nm, function () { return file; }); };
    fetch(href, { credentials: 'same-origin' }).then(function (r) { if (!r.ok) throw 0; return r.blob(); }).then(function (bl) { if (id !== cur) return;
      file = new File([bl], nm, { type: 'application/pdf' });
      var ok = navigator.canShare && navigator.canShare({ files: [file] }); ps.disabled = !ok; ps.style.opacity = '1'; ps.textContent = '📤 ' + t[1]; ps.hidden = !ok; /* sans partage de fichiers : « Ouvrir » seul */
      ps.onclick = function () { navigator.share({ files: [file] }).catch(function () {}); }; })
      .catch(function () { if (id === cur) { ps.textContent = t[4]; } }); }
  /* in-page PDF viewer: pdf.js pages drawn one under the other, drawn only when near the screen */
  var V = null, PJ = null;
  function pj() { if (window.pdfjsLib) return Promise.resolve(window.pdfjsLib); if (PJ) return PJ;
    PJ = new Promise(function (ok, ko) { var s = document.createElement('script'); s.src = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js';
      s.onload = function () { window.pdfjsLib.GlobalWorkerOptions.workerSrc = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js'; ok(window.pdfjsLib); };
      s.onerror = function () { PJ = null; ko(); }; document.head.appendChild(s); }); return PJ; }
  function close() { if (!V) return; V.k++; V.el.remove(); document.documentElement.style.overflow = V.ov; if (V.io) V.io.disconnect(); if (V.doc) try { V.doc.destroy(); } catch (e) {} V = null; }
  function pinch(box) { if (window.__dsPinch2) window.__dsPinch2(box, (box.closest && box.closest('#dsPdfView')) || box); }
  window.__dsPinch = pinch;
  function view(href, nm, getFile) { close(); var t = T(), el = document.createElement('div'); el.id = 'dsPdfView'; el.dir = t === L.ar ? 'rtl' : 'ltr'; el.setAttribute('translate', 'no'); el.className = 'notranslate';
    if (!document.getElementById('dsPdfViewCss')) { var cs = document.createElement('style'); cs.id = 'dsPdfViewCss';
      /* the site restyles every button: these two keep their own look */
      cs.textContent = 'html body #dsPdfView#dsPdfView button.vx{all:unset;box-sizing:border-box;display:inline-flex;align-items:center;justify-content:center;min-height:44px;padding:0 16px;border:1px solid #D3DAE2;border-radius:12px;background:#FFFFFF;color:#1E2833;-webkit-text-fill-color:#1E2833;font:700 16px system-ui,-apple-system,sans-serif;box-shadow:none;cursor:pointer}'
        + 'html body #dsPdfView#dsPdfView button.vs{all:unset;box-sizing:border-box;display:inline-flex;align-items:center;justify-content:center;min-height:44px;padding:0 14px;border:0;border-radius:12px;background:#F68A00;color:#FFFFFF;-webkit-text-fill-color:#FFFFFF;font:700 15px system-ui,-apple-system,sans-serif;box-shadow:none;cursor:pointer}'
        + 'html body #dsPdfView#dsPdfView button:active{transform:translateY(2px)}';
      document.head.appendChild(cs); }
    el.style.cssText = 'position:fixed;inset:0;z-index:2147483001;background:#E8E8E8;display:flex;flex-direction:column;font:600 15px/1.3 system-ui,-apple-system,sans-serif';
    el.innerHTML = '<div style="flex:none;display:flex;align-items:center;gap:8px;padding:calc(8px + env(safe-area-inset-top,0px)) max(10px,env(safe-area-inset-right,0px)) 8px max(10px,env(safe-area-inset-left,0px));background:#EEF1F4;border-bottom:1px solid #D3DAE2">'
      + '<button type="button" class="vx" style="flex:none">✕ ' + t[3] + '</button>'
      + '<div class="vn" style="flex:1 1 auto;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:#1E2833;font-size:13px"></div>'
      + '<button type="button" class="vs" style="flex:none">' + t[5] + '</button></div>'
      + '<div class="vb" style="flex:1 1 auto;overflow:auto;-webkit-overflow-scrolling:touch;padding:10px 0 calc(16px + env(safe-area-inset-bottom,0px));display:flex;flex-direction:column;align-items:center;gap:10px"><div class="vw" style="color:#1E2833;padding:30px 16px">⏳ ' + t[0] + '</div></div>';
    el.querySelector('.vn').textContent = nm; document.body.appendChild(el);
    V = { el: el, k: 0, ov: document.documentElement.style.overflow }; var me = V; document.documentElement.style.overflow = 'hidden';
    el.querySelector('.vx').onclick = close;
    /* 2026-11-30 : le PDF complet (souvent 10 Mo) ne se télécharge plus en même temps que les pages : seulement au toucher de « Enregistrer » */
    var vs = el.querySelector('.vs'), FF = null, ld = 0;
    vs.onclick = function () { var f = (getFile && getFile()) || FF;
      if (f) { if (navigator.canShare && navigator.canShare({ files: [f] })) navigator.share({ files: [f] }).catch(function () {});
        else { var a = document.createElement('a'); a.href = URL.createObjectURL(f); a.download = nm; a.addEventListener('click', function (e) { e.stopPropagation(); }); document.body.appendChild(a); a.click(); a.remove(); } return; }
      if (ld) return; ld = 1; vs.textContent = '⏳ …';
      fetch(href, { credentials: 'same-origin' }).then(function (r) { if (!r.ok) throw 0; return r.blob(); }).then(function (bl) { if (V !== me) return; FF = new File([bl], nm, { type: 'application/pdf' }); vs.textContent = '📤 ' + t[1]; })
        .catch(function () { ld = 0; if (V === me) vs.textContent = t[5]; }); };
    var box = el.querySelector('.vb');
    /* 2026-11-29 : affichage immédiat — si le catalogue a ses pages en images (Feuilleter), on les montre tout de suite ;
       le PDF se télécharge en arrière-plan pour « Enregistrer ». Anciens dossiers LOTUS FR (autre page 2) : lecture du PDF. */
    /* 2026-11-30 : pages nettes, sans le cadre « verre » (bords sombres / blancs) ; zoom à deux doigts qui revient en place au relâché */
    var CX = 0.026, CY = 0.019; pinch(box);
    var rad = (function () { try { var n = decodeURIComponent(new URL(href, location.href).pathname.split('/').pop()); var m = /^(CATALOGUE_[A-Za-z0-9_.-]+?)_(WEB|HD|NOIR|BLANC)\.pdf$/.exec(n); if (!m) return null; if (/^CATALOGUE_LOTUS/.test(m[1]) && !/_V6_/.test(m[1])) return null; return m[1]; } catch (x) { return null; } })();
    if (rad) { var im0 = new Image(), base = '/assets/img/pages/' + rad + '/p-';
      function has(n) { return fetch(base + ('0' + n).slice(-2) + '.webp?hq=4', { method: 'HEAD' }).then(function (r) { return r.ok; }).catch(function () { return false; }); }
      function count() { var lo = 1, hi = 64; function step() { if (lo >= hi) return Promise.resolve(lo); var mid = Math.ceil((lo + hi) / 2); return has(mid).then(function (ok) { if (ok) lo = mid; else hi = mid - 1; return step(); }); } return step(); }
      im0.onload = function () { if (V !== me) return; box.innerHTML = ''; var W = Math.min(box.clientWidth - 16, 900);
        function add(i) { if (V !== me || i > 99) return; var d = document.createElement('div');
          d.style.cssText = 'width:' + W + 'px;max-width:calc(100% - 16px);aspect-ratio:' + (im0.naturalWidth * (1 - 2 * CX)) + '/' + (im0.naturalHeight * (1 - 2 * CY)) + ';border-radius:4px;overflow:hidden;flex:none;position:relative;background:#fff;box-shadow:0 2px 8px rgba(0,0,0,.18)';
          var g = document.createElement('img'); g.alt = ''; g.decoding = 'async'; g.draggable = false; g.style.cssText = 'position:absolute;display:block;max-width:none;width:' + (100 / (1 - 2 * CX)) + '%;height:' + (100 / (1 - 2 * CY)) + '%;left:' + (-100 * CX / (1 - 2 * CX)) + '%;top:' + (-100 * CY / (1 - 2 * CY)) + '%';
          g.onload = function () { add(i + 1); }; g.onerror = function () { d.remove(); };
          g.src = base + ('0' + i).slice(-2) + '.webp?hq=4'; d.appendChild(g); box.appendChild(d); }
        add(1); };
      im0.onerror = function () { if (V === me) pdfv(); };
      /* 2026-12-02 : les images de pages ne servent que si elles sont aussi récentes que le PDF ; sinon (catalogue mis à jour) on affiche le PDF lui-même */
      Promise.all([fetch(href, { method: 'HEAD', cache: 'no-store', credentials: 'same-origin' }), fetch(base + '01.webp?hq=4', { method: 'HEAD', cache: 'no-store' })]).then(function (rs) {
        var a = Date.parse(rs[0].headers.get('last-modified') || ''), b = Date.parse(rs[1].headers.get('last-modified') || '');
        if (V !== me) return; if (rs[1].ok && !(a > b + 60000)) im0.src = base + '01.webp?hq=4'; else pdfv();
      }).catch(function () { if (V === me) im0.src = base + '01.webp?hq=4'; }); return; }
    pdfv(); function pdfv() {
    pj().then(function (lib) { return lib.getDocument({ url: href, withCredentials: true, disableAutoFetch: true, disableStream: true, rangeChunkSize: 262144 }).promise; }).then(function (doc) { if (V !== me) { doc.destroy(); return; }
      me.doc = doc; box.innerHTML = ''; var W = Math.min(box.clientWidth - 16, 900), dpr = Math.min((window.devicePixelRatio || 1) * 1.5, 4), slots = [];
      for (var i = 1; i <= doc.numPages; i++) { var d = document.createElement('div'); d.style.cssText = 'width:' + W + 'px;max-width:calc(100% - 16px);aspect-ratio:595/842;background:transparent;border-radius:3.8%/2.65%;overflow:hidden;flex:none'; d.dataset.n = i; box.appendChild(d); slots.push(d); }
      function draw(d) { if (d.__on) return; d.__on = 1; doc.getPage(+d.dataset.n).then(function (pg) { if (V !== me) return; var v0 = pg.getViewport({ scale: 1 }), k = d.clientWidth / v0.width * dpr, vp = pg.getViewport({ scale: k });
          var c0 = document.createElement('canvas'); c0.width = Math.round(vp.width); c0.height = Math.round(vp.height);
          return pg.render({ canvasContext: c0.getContext('2d'), viewport: vp }).promise.then(function () {
            var x = c0.getContext('2d'), px = x.getImageData(Math.round(c0.width * 0.012), Math.round(c0.height * 0.004), 1, 1).data, dark = (px[0] + px[1] + px[2]) / 3 < 140, c = c0;
            if (dark) { var fx = c0.width * 30 / 595.92, fy = c0.height * 18 / 842.88; c = document.createElement('canvas'); c.width = Math.round(c0.width - 2 * fx); c.height = Math.round(c0.height - 2 * fy);
              c.getContext('2d').drawImage(c0, fx, fy, c.width, c.height, 0, 0, c.width, c.height); c0.width = c0.height = 0;
              d.style.borderRadius = '4px'; d.style.background = '#fff'; d.style.boxShadow = '0 2px 8px rgba(0,0,0,.18)'; }
            d.style.aspectRatio = c.width + '/' + c.height; c.style.cssText = 'width:100%;height:100%;display:block'; return c; }).then(function (c) { if (V === me) d.appendChild(c); }); }).catch(function () { d.__on = 0; }); }
      function drop(d) { if (!d.__on) return; d.__on = 0; d.innerHTML = ''; }
      me.io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) draw(e.target); else if (Math.abs(e.boundingClientRect.top) > 4 * innerHeight) drop(e.target); }); }, { root: box, rootMargin: '150% 0px' });
      slots.forEach(function (d) { me.io.observe(d); }); })
      .catch(function () { if (V === me) box.innerHTML = '<div style="color:#1E2833;padding:30px 16px">' + t[4] + '</div>'; }); } }
  document.addEventListener('click', function (e) { var a = e.target && e.target.closest && e.target.closest('a[href]'); if (!a || e.defaultPrevented) return;
    var h = a.getAttribute('href') || ''; if (!/\.pdf([?#]|$)/i.test(h) || /^(mailto|tel|blob|data):/i.test(h)) return;
    var u; try { u = new URL(a.href, location.href); } catch (er) { return; } if (u.origin !== location.origin) return;
    e.preventDefault(); e.stopPropagation(); var nm = a.getAttribute('download') || decodeURIComponent(u.pathname.split('/').pop() || 'document.pdf'); if (!/\.pdf$/i.test(nm)) nm += '.pdf'; open1(u.href, nm); }, true);
  /* a tap on a PDF opens it in the page at once; « 📤 » (send / save to Files) works as soon as the file is loaded */
  function open1(href, nm) { view(href, nm, function () { return null; }); }
})();

/* 2026-11-08 — « Retour » = écran précédent DANS la plateforme : chaque plateforme (CMS TALQ, Gestion…) garde la liste des écrans
   ouverts (navigation interne pushState) ; Retour revient au précédent sans jamais quitter le site.
   PC : bouton « ‹ Retour » dans la capsule du haut (avant Assistant), visible quand une plateforme est ouverte. */
(function () { if (window.__dsBkStk) return; window.__dsBkStk = 1; var inF = false; try { inF = window.top !== window; } catch (e) { inF = true; } if (inF) return;
  function here(w) { return w.location.pathname + w.location.search + w.location.hash; }
  function install(w) { if (!w || w.__dsBk) return; var H = w.history, P = H.pushState; w.__dsBk = [];
    H.pushState = function (st, t, u) { var a = here(w); try { var r = P.apply(H, arguments); if (here(w) !== a) { w.__dsBk.push({ u: a, s: H.__dsPrev }); if (w.__dsBk.length > 40) w.__dsBk.shift(); } H.__dsPrev = st; return r; } catch (e) { return P.apply(H, arguments); } };
    H.__dsPrev = H.state;
    w.addEventListener('popstate', function () { var k = w.__dsBk; if (k.length && k[k.length - 1].u === here(w)) k.pop(); H.__dsPrev = H.state; });
    w.__dsBkGo = function () { var k = w.__dsBk; if (!k.length) return false; var e = k.pop(); try { H.replaceState(e.s == null ? null : e.s, '', e.u); H.__dsPrev = H.state; w.dispatchEvent(new w.PopStateEvent('popstate', { state: H.state })); } catch (x) { return false; } return true; }; }
  setInterval(function () { [].forEach.call(document.querySelectorAll('#dsPlat iframe'), function (f) { try { var w = f.contentWindow; if (w && w.document && w.document.readyState !== 'loading') install(w); } catch (e) {} }); }, 400);
  var LG = (location.pathname.match(/^\/(fr|it|en|es|ar)\//) || [0, 'fr'])[1], TX = { fr: 'Retour', it: 'Indietro', en: 'Back', es: 'Atrás', ar: 'رجوع' }[LG] || 'Retour';
  var st = document.createElement('style'); st.textContent = '@media(min-width:901px){html:root:root:not(#z1):not(#z2):not(#z3) body #dsCapB{flex:none;height:36px;border-radius:10px;border:0;display:inline-flex;align-items:center;gap:5px;padding:0 11px 0 8px;margin:0;font:800 12.5px/1 system-ui,-apple-system,"Segoe UI",sans-serif;cursor:pointer;white-space:nowrap;background:transparent!important;color:#fff!important}'
    + 'html:root:root[data-theme=day]:not(#z1):not(#z2):not(#z3) body #dsCapB{color:#1E252C!important}html:root:root:not(#z1):not(#z2):not(#z3) body #dsCapB:hover{background:rgba(246,138,0,.14)!important}'
    + 'html:root:root:not(#z1):not(#z2):not(#z3) body #dsCapB svg{width:18px;height:18px;fill:none;stroke:currentColor;stroke-width:2.4;stroke-linecap:round;stroke-linejoin:round}html body #dsCapB{display:none!important}}@media(max-width:900px){#dsCapB{display:none!important}}';
  (document.head || document.documentElement).appendChild(st);
  function inject() { var a = document.getElementById('dsCapA'); if (!a || document.getElementById('dsCapB')) return; var b = document.createElement('button'); b.type = 'button'; b.id = 'dsCapB'; b.title = TX; b.setAttribute('aria-label', TX);
    b.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="' + (LG === 'ar' ? 'M9 6l6 6-6 6' : 'M15 6l-6 6 6 6') + '"/></svg><span>' + TX + '</span>';
    b.addEventListener('mousedown', function (e) { e.preventDefault(); }); b.addEventListener('click', function (e) { e.preventDefault(); e.stopPropagation(); if (window.__dsInBack) window.__dsInBack(); });
    a.parentNode.insertBefore(b, a); }
  /* 2026-11-08 (suite) : sur PC le bouton est DANS la plateforme, sous les pastilles (DALI+, WireGuard…), au-dessus du titre de l'écran */
  var FCSS = '#dsInBk{position:fixed;top:calc(var(--ds-hd,64px) + 8px);left:calc(var(--ds-asw,0px) + 18px);z-index:40;height:34px;display:inline-flex;align-items:center;gap:5px;padding:0 13px 0 9px;border-radius:10px;cursor:pointer;'
    + 'font:800 13px/1 system-ui,-apple-system,"Segoe UI",sans-serif;border:1px solid #262B31;background:linear-gradient(#4A525C,#3A4048);box-shadow:0 3px 0 #1B1F24;color:#fff;-webkit-tap-highlight-color:transparent}'
    + 'html[data-theme=day] #dsInBk,html[data-theme=light] #dsInBk{border-color:#C9CED6;background:linear-gradient(#fff,#E9ECEF);box-shadow:0 3px 0 #AEB5BF;color:#1E252C}'
    + '#dsInBk:active{transform:translateY(2px);box-shadow:none}#dsInBk.off{opacity:.45;cursor:default}#dsInBk svg{width:17px;height:17px;fill:none;stroke:#F68A00;stroke-width:2.6;stroke-linecap:round;stroke-linejoin:round}'
    + 'html.ds-inbk body main.pt-16{padding-top:calc(var(--ds-hd,64px) + 54px)!important}html.ds-inbk body #dsTgIn{top:calc(var(--ds-hd,0px) + 50px)!important;height:calc(100% - var(--ds-hd,0px) - 50px)!important}';
  function frameBtn() { var big = innerWidth > 900, cur = null; try { cur = window.__dsPlatCur && window.__dsPlatCur(); } catch (e) {}
    [].forEach.call(document.querySelectorAll('#dsPlat iframe'), function (f) { try { var w = f.contentWindow, d = f.contentDocument; if (!d || !d.body || !/^\/lidarmesh\//.test(w.location.pathname) || /\.html$/.test(w.location.pathname)) return;
      var b = d.getElementById('dsInBk'), r = d.documentElement;
      if (!big) { if (b) b.remove(); r.classList.remove('ds-inbk'); return; }
      if (!d.getElementById('dsInBkCss')) { var c = d.createElement('style'); c.id = 'dsInBkCss'; c.textContent = FCSS; (d.head || r).appendChild(c); }
      if (!b) { b = d.createElement('button'); b.type = 'button'; b.id = 'dsInBk'; b.title = TX; b.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="' + (LG === 'ar' ? 'M9 6l6 6-6 6' : 'M15 6l-6 6 6 6') + '"/></svg><span>' + TX + '</span>';
        b.addEventListener('click', function (e) { e.preventDefault(); e.stopPropagation(); if (window.__dsInBack) window.__dsInBack(); setTimeout(frameBtn, 120); }); d.body.appendChild(b); }
      r.classList.add('ds-inbk'); var as = d.querySelector('aside'), x = as ? Math.max(0, Math.round(as.getBoundingClientRect().right)) : 0; if (r.style.getPropertyValue('--ds-asw') !== x + 'px') r.style.setProperty('--ds-asw', x + 'px');
      var tin = d.getElementById('dsTgIn'), can = (w.__dsBk && w.__dsBk.length > 0) || !!(tin && !tin.hidden) || !!d.querySelector('.cty-ov'); b.classList.toggle('off', !can); } catch (e) {} }); }
  setInterval(frameBtn, 500); addEventListener('resize', frameBtn);
})();

/* 2026-11-08 — mise à jour automatique : un visiteur (démo) ou un client qui garde le site ouvert reçoit la nouvelle version
   sans rien faire. Toutes les 5 min (et quand il revient sur l'onglet), la page vérifie la version publiée ; si elle a changé,
   la page se recharge dès qu'il ne tape rien (aucun champ en cours de saisie, 2 min sans action, ou retour sur l'onglet). */
(function () { if (window.__dsAutoUp) return; window.__dsAutoUp = 1; var inF = false; try { inF = window.top !== window; } catch (e) { inF = true; } if (inF) return;
  var me = [].map.call(document.scripts, function (s) { return s.src; }).filter(function (u) { return /\/assets\/app\.js\?v=\d+/.test(u); })[0], V = me && me.match(/app\.js\?v=(\d+)/)[1];
  if (!V || !window.fetch) return; var last = Date.now(), act = Date.now(), nv = null, busy = false;
  ['pointerdown', 'keydown', 'wheel', 'touchstart', 'input'].forEach(function (t) { addEventListener(t, function () { act = Date.now(); }, { passive: true, capture: true }); });
  function typing() { var a = document.activeElement; try { var f = window.__dsPlatCur && window.__dsPlatFrame && window.__dsPlatFrame(window.__dsPlatCur()); if (a && a.tagName === 'IFRAME' && f && f.contentDocument) a = f.contentDocument.activeElement || a; } catch (e) {}
    return !!(a && ((/^(INPUT|TEXTAREA)$/.test(a.tagName) && a.value) || (a.isContentEditable && (a.textContent || '').trim()))); } /* champ en cours de saisie (non vide) */
  function check() { if (busy || nv) return; busy = true; last = Date.now();
    fetch(location.pathname + '?dsv=' + Date.now(), { cache: 'no-store', credentials: 'same-origin' }).then(function (r) { return r.ok ? r.text() : ''; }).then(function (h) { var m = h && h.match(/assets\/app\.js\?v=(\d+)/); if (m && m[1] !== V && +m[1] > +V) nv = m[1]; }).catch(function () {}).then(function () { busy = false; maybe(false); }); }
  function maybe(back) { if (!nv || typing()) return; if (back || document.hidden || Date.now() - act > 120000) location.reload(); }
  setInterval(function () { if (!document.hidden && Date.now() - last > 300000) check(); maybe(false); }, 30000);
  document.addEventListener('visibilitychange', function () { if (document.hidden) return; if (nv) { maybe(true); return; } if (Date.now() - last > 60000) check(); });
})();

/* 2026-11-08 — l'en-tête « Connecté » suit la vraie session : si la session du compte a été fermée ailleurs
   (« Se déconnecter » dans la CMS TALQ, autre onglet, session expirée), le bouton repasse à « Entrer » au lieu de rester « Connecté ».
   Vérifié toutes les 30 s et dès qu'une plateforme affiche son écran de connexion. */
(function () { if (window.__dsAcctSync) return; window.__dsAcctSync = 1; var inF = false; try { inF = window.top !== window; } catch (e) { inF = true; } if (inF) return;
  var busy = false, last = 0;
  function chk() { if (busy || !window.__dsAcctSigned || !window.__dsAcctSrv) return; var s = false; try { s = window.__dsAcctSigned(); } catch (e) {} if (!s) return; busy = true; last = Date.now();
    fetch('/api/sso-state.php', { credentials: 'include', cache: 'no-store' }).then(function (r) { return r.json(); }).then(function (j) { if (j && j.in === false) { try { localStorage.setItem('dslsg_logged_out', '1'); sessionStorage.removeItem('dsPlatOk'); } catch (e) {} window.__dsAcctSrv(); } }).catch(function () {}).then(function () { busy = false; }); }
  setInterval(function () { if (!document.hidden && Date.now() - last > 30000) chk(); }, 5000);
  setInterval(function () { if (Date.now() - last < 5000) return; [].forEach.call(document.querySelectorAll('#dsPlat iframe'), function (f) { try { if (/\/api\/lm-gate\.php/.test(f.contentWindow.location.pathname) || (f.contentDocument && f.contentDocument.querySelector('form input[name=act][value=demo]'))) chk(); } catch (e) {} }); }, 1500);
})();

/* 2026-11-08 — bouton « ✂ Capture » (pour tous) : PC, dans la capsule à côté de « Écran » ; téléphone, à la place de la loupe dans la barre de recherche (la loupe passe à droite, devant « Site ») */
(function () { if (window.__dsCapH) return; window.__dsCapH = 1; var inF = false; try { inF = window.top !== window; } catch (e) { inF = true; } if (inF) return;
  var LG = (location.pathname.match(/^\/(fr|it|en|es|ar)\//) || [0, 'fr'])[1], TL = { fr: 'Capture', it: 'Cattura', en: 'Capture', es: 'Captura', ar: 'التقاط' }[LG] || 'Capture';
  var TP = { fr: 'Capture : écran, page, partie à choisir ou vidéo', it: 'Cattura: schermo, pagina, parte da scegliere o video', en: 'Capture: screen, page, selected area or video', es: 'Captura: pantalla, página, parte a elegir o vídeo', ar: 'التقاط: الشاشة، الصفحة، جزء تختاره أو فيديو' }[LG] || 'Capture';
  var CUT = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M20 4L8.12 15.88M14.47 14.48L20 20M8.12 8.12L12 12"/></svg>';
  var R = 'html:root:root:not(#z1):not(#z2):not(#z3) body ', D = 'html:root:root[data-theme=day]:not(#z1):not(#z2):not(#z3) body ';
  var st = document.createElement('style'); st.id = 'dsCapHCss';
  st.textContent = '@media(min-width:901px){' + R + '#dsCapC{flex:none;height:36px;border-radius:10px;border:0;display:inline-flex;align-items:center;justify-content:center;width:36px;padding:0;margin:0;font:800 12.5px/1 system-ui,-apple-system,"Segoe UI",sans-serif;cursor:pointer;white-space:nowrap;background:transparent!important;color:#fff!important;-webkit-tap-highlight-color:transparent}'
    + D + '#dsCapC{color:#1E252C!important}' + R + '#dsCapC:hover{background:rgba(246,138,0,.14)!important}' + R + '#dsCapC:active{transform:translateY(1px)}'
    + R + '#dsCapC svg{width:19px!important;height:19px!important;flex:none;fill:none!important;stroke:currentColor!important;stroke-width:2!important;stroke-linecap:round;stroke-linejoin:round}}'
    + '@media(max-width:900px){#dsCapC{display:none!important}' + R + '#dsCapM{flex:none;width:34px;height:34px;margin:0;padding:0;border:0;border-radius:9px;background:transparent!important;display:inline-flex;align-items:center;justify-content:center;cursor:pointer;color:#F68A00!important;-webkit-tap-highlight-color:transparent;touch-action:manipulation}'
    + R + '#dsCapM:active{background:rgba(246,138,0,.16)!important}' + R + '#dsCapM svg{width:21px;height:21px;fill:none;stroke:currentColor;stroke-width:2.2;stroke-linecap:round;stroke-linejoin:round}' + R + '#dsM13L{margin:0 2px}}'
    + '@media(min-width:901px){#dsCapM{display:none!important}}';
  (document.head || document.documentElement).appendChild(st);
  var LD = null;
  /* 2026-11-12 : partie à choisir, vidéo, HD (dscap.js v2) ; touche flottante quand celle-ci n'est pas à l'écran (dscap-btn.js, qui charge aussi l'outil) */
  try { var fb = document.createElement('script'); fb.src = '/assets/dscap-btn.js?v=3'; fb.async = true; (document.head || document.documentElement).appendChild(fb); } catch (e) {}
  /* 2026-11-13 : finition « plat, contour fin » des plateformes ouvertes dans le site (dsls-flat.js, relu chaque heure) */
  try { if (window.top === window.self) { var fn = new Date(), fl = document.createElement('script'); fl.src = '/assets/dsls-flat.js?d=' + fn.getFullYear() + ('0' + (fn.getMonth() + 1)).slice(-2) + ('0' + fn.getDate()).slice(-2) + ('0' + fn.getHours()).slice(-2); fl.async = true; (document.head || document.documentElement).appendChild(fl); } } catch (e) {}
  function go() { if (window.dsCapGo) { window.dsCapGo(); return; } if (window.dsCapture) { window.dsCapture(); return; }
    if (!LD) LD = new Promise(function (ok, ko) { var s = document.createElement('script'); s.src = '/assets/dscap.js?v=3'; s.onload = ok; s.onerror = function () { LD = null; ko(); }; document.head.appendChild(s); });
    LD.then(function () { if (window.dsCapture) window.dsCapture(); }, function () {}); }
  function mk(id, html) { var b = document.createElement('button'); b.type = 'button'; b.id = id; b.innerHTML = html; b.title = TP; b.setAttribute('aria-label', TP);
    b.addEventListener('click', function (e) { e.preventDefault(); e.stopPropagation(); go(); }); b.addEventListener('mousedown', function (e) { e.preventDefault(); }); return b; }
  function tick() { var f = document.getElementById('dsCapF');
    if (f && !document.getElementById('dsCapC')) f.parentNode.insertBefore(mk('dsCapC', CUT), f.nextSibling);
    var q = document.getElementById('dsM13Q'), l = document.getElementById('dsM13L'), c = document.getElementById('dsM13C');
    if (q) { var m = document.getElementById('dsCapM'); if (!m) m = mk('dsCapM', CUT);
      if (q.previousElementSibling !== m) q.parentNode.insertBefore(m, q);
      if (l && c && l.nextElementSibling !== c && c.parentNode === q.parentNode) q.parentNode.insertBefore(l, c); } }
  tick(); setInterval(tick, 500);
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', tick);
})();
/* 2026-11-12 — barre du haut (PC) : lien « Domotique », cinquième plateforme, ajouté après les quatre autres ; le module des touches 3D lui donne le même aspect */
(function () { if (window.__dsDomLk) return; window.__dsDomLk = 1; var inF = false; try { inF = window.top !== window; } catch (e) { inF = true; } if (inF) return;
  var LG = (location.pathname.match(/^\/(fr|it|en|es|ar)\//) || [0, 'fr'])[1], NM = { fr: 'Domotique', it: 'Domotica', en: 'Home automation', es: 'Domótica', ar: 'المنزل الذكي' }[LG];
  function add() { var box = document.querySelector('.utilbar .ub-links'); if (!box || box.querySelector('a.ub-dom')) return; var L = box.querySelectorAll('a.ub-ao, a.ub-calc, a.ub-ges, a.ub-tg'); if (!L.length) return;
    var a = document.createElement('a'); a.className = 'ub-dom'; a.href = '/' + LG + '/plateforme-domotique'; a.title = NM; a.textContent = NM; var last = L[L.length - 1]; last.parentNode.insertBefore(a, last.nextSibling);
    try { if (window.__dsK3Run) window.__dsK3Run(); } catch (e) {} }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', add); else add(); })();

/* 2026-11-29 — fenêtre « Choisir une plateforme » (téléphone), version 5 choisie : une seule carte blanche,
   plateformes séparées par une ligne grise fine, icônes dans leur case (plus rien ne dépasse), croix ✕ visible */
(function () { if (window.__dsM60) return; window.__dsM60 = 1; var st = document.createElement('style'); st.id = 'dsM60Css';
  st.textContent = "html:root:not(#z1):not(#z2):not(#z3):not(#z4):not(#z5):not(#z6):not(#z7):not(#z8):not(#z9):not(#z10):not(#z11):not(#z12):not(#z13):not(#z14):not(#z15):not(#z16):not(#z17):not(#z18):not(#z19):not(#z20):not(#z21):not(#z22):not(#z23):not(#z24):not(#z25):not(#z26):not(#z27):not(#z28):not(#z29):not(#z30):not(#z31):not(#z32):not(#z33):not(#z34):not(#z35):not(#z36):not(#z37):not(#z38):not(#z39):not(#z40):not(#z41):not(#z42):not(#z43):not(#z44):not(#z45):not(#z46):not(#z47):not(#z48):not(#z49):not(#z50):not(#z51):not(#z52):not(#z53):not(#z54):not(#z55):not(#z56):not(#z57):not(#z58):not(#z59):not(#z60):not(#z61) body #dsM11S .pk{position:relative!important;margin:0!important;min-height:64px!important;padding:10px 12px!important;gap:12px!important;border-radius:0!important;border:0!important;border-left:1px solid #222!important;border-right:1px solid #222!important;border-top:1px solid #E3E7EC!important;background:#FFFFFF!important;background-image:none!important;box-shadow:none!important;color:#1B2230!important;-webkit-text-fill-color:#1B2230!important}html:root:not(#z1):not(#z2):not(#z3):not(#z4):not(#z5):not(#z6):not(#z7):not(#z8):not(#z9):not(#z10):not(#z11):not(#z12):not(#z13):not(#z14):not(#z15):not(#z16):not(#z17):not(#z18):not(#z19):not(#z20):not(#z21):not(#z22):not(#z23):not(#z24):not(#z25):not(#z26):not(#z27):not(#z28):not(#z29):not(#z30):not(#z31):not(#z32):not(#z33):not(#z34):not(#z35):not(#z36):not(#z37):not(#z38):not(#z39):not(#z40):not(#z41):not(#z42):not(#z43):not(#z44):not(#z45):not(#z46):not(#z47):not(#z48):not(#z49):not(#z50):not(#z51):not(#z52):not(#z53):not(#z54):not(#z55):not(#z56):not(#z57):not(#z58):not(#z59):not(#z60):not(#z61) body #dsM11S .pk+.pk{margin-top:-9px!important}html:root:not(#z1):not(#z2):not(#z3):not(#z4):not(#z5):not(#z6):not(#z7):not(#z8):not(#z9):not(#z10):not(#z11):not(#z12):not(#z13):not(#z14):not(#z15):not(#z16):not(#z17):not(#z18):not(#z19):not(#z20):not(#z21):not(#z22):not(#z23):not(#z24):not(#z25):not(#z26):not(#z27):not(#z28):not(#z29):not(#z30):not(#z31):not(#z32):not(#z33):not(#z34):not(#z35):not(#z36):not(#z37):not(#z38):not(#z39):not(#z40):not(#z41):not(#z42):not(#z43):not(#z44):not(#z45):not(#z46):not(#z47):not(#z48):not(#z49):not(#z50):not(#z51):not(#z52):not(#z53):not(#z54):not(#z55):not(#z56):not(#z57):not(#z58):not(#z59):not(#z60):not(#z61) body #dsM11S .tl+.pk{border-top:1px solid #222!important;border-radius:16px 16px 0 0!important}html:root:not(#z1):not(#z2):not(#z3):not(#z4):not(#z5):not(#z6):not(#z7):not(#z8):not(#z9):not(#z10):not(#z11):not(#z12):not(#z13):not(#z14):not(#z15):not(#z16):not(#z17):not(#z18):not(#z19):not(#z20):not(#z21):not(#z22):not(#z23):not(#z24):not(#z25):not(#z26):not(#z27):not(#z28):not(#z29):not(#z30):not(#z31):not(#z32):not(#z33):not(#z34):not(#z35):not(#z36):not(#z37):not(#z38):not(#z39):not(#z40):not(#z41):not(#z42):not(#z43):not(#z44):not(#z45):not(#z46):not(#z47):not(#z48):not(#z49):not(#z50):not(#z51):not(#z52):not(#z53):not(#z54):not(#z55):not(#z56):not(#z57):not(#z58):not(#z59):not(#z60):not(#z61) body #dsM11S .pk:has(+.sep),html:root:not(#z1):not(#z2):not(#z3):not(#z4):not(#z5):not(#z6):not(#z7):not(#z8):not(#z9):not(#z10):not(#z11):not(#z12):not(#z13):not(#z14):not(#z15):not(#z16):not(#z17):not(#z18):not(#z19):not(#z20):not(#z21):not(#z22):not(#z23):not(#z24):not(#z25):not(#z26):not(#z27):not(#z28):not(#z29):not(#z30):not(#z31):not(#z32):not(#z33):not(#z34):not(#z35):not(#z36):not(#z37):not(#z38):not(#z39):not(#z40):not(#z41):not(#z42):not(#z43):not(#z44):not(#z45):not(#z46):not(#z47):not(#z48):not(#z49):not(#z50):not(#z51):not(#z52):not(#z53):not(#z54):not(#z55):not(#z56):not(#z57):not(#z58):not(#z59):not(#z60):not(#z61) body #dsM11S .pk:last-of-type{border-bottom:1px solid #222!important;border-radius:0 0 16px 16px!important}html:root:not(#z1):not(#z2):not(#z3):not(#z4):not(#z5):not(#z6):not(#z7):not(#z8):not(#z9):not(#z10):not(#z11):not(#z12):not(#z13):not(#z14):not(#z15):not(#z16):not(#z17):not(#z18):not(#z19):not(#z20):not(#z21):not(#z22):not(#z23):not(#z24):not(#z25):not(#z26):not(#z27):not(#z28):not(#z29):not(#z30):not(#z31):not(#z32):not(#z33):not(#z34):not(#z35):not(#z36):not(#z37):not(#z38):not(#z39):not(#z40):not(#z41):not(#z42):not(#z43):not(#z44):not(#z45):not(#z46):not(#z47):not(#z48):not(#z49):not(#z50):not(#z51):not(#z52):not(#z53):not(#z54):not(#z55):not(#z56):not(#z57):not(#z58):not(#z59):not(#z60):not(#z61) body #dsM11S .pk .ic{position:relative!important;flex:none!important;width:40px!important;height:40px!important;min-width:40px!important;border-radius:11px!important;margin:0!important;transform:none!important;box-shadow:none!important;border:1px solid #222!important}html:root:not(#z1):not(#z2):not(#z3):not(#z4):not(#z5):not(#z6):not(#z7):not(#z8):not(#z9):not(#z10):not(#z11):not(#z12):not(#z13):not(#z14):not(#z15):not(#z16):not(#z17):not(#z18):not(#z19):not(#z20):not(#z21):not(#z22):not(#z23):not(#z24):not(#z25):not(#z26):not(#z27):not(#z28):not(#z29):not(#z30):not(#z31):not(#z32):not(#z33):not(#z34):not(#z35):not(#z36):not(#z37):not(#z38):not(#z39):not(#z40):not(#z41):not(#z42):not(#z43):not(#z44):not(#z45):not(#z46):not(#z47):not(#z48):not(#z49):not(#z50):not(#z51):not(#z52):not(#z53):not(#z54):not(#z55):not(#z56):not(#z57):not(#z58):not(#z59):not(#z60):not(#z61) body #dsM11S .pk .ic svg{width:20px!important;height:20px!important;color:#fff!important;stroke:#fff!important}html:root:not(#z1):not(#z2):not(#z3):not(#z4):not(#z5):not(#z6):not(#z7):not(#z8):not(#z9):not(#z10):not(#z11):not(#z12):not(#z13):not(#z14):not(#z15):not(#z16):not(#z17):not(#z18):not(#z19):not(#z20):not(#z21):not(#z22):not(#z23):not(#z24):not(#z25):not(#z26):not(#z27):not(#z28):not(#z29):not(#z30):not(#z31):not(#z32):not(#z33):not(#z34):not(#z35):not(#z36):not(#z37):not(#z38):not(#z39):not(#z40):not(#z41):not(#z42):not(#z43):not(#z44):not(#z45):not(#z46):not(#z47):not(#z48):not(#z49):not(#z50):not(#z51):not(#z52):not(#z53):not(#z54):not(#z55):not(#z56):not(#z57):not(#z58):not(#z59):not(#z60):not(#z61) body #dsM11S .pk .n{order:-1!important;position:static!important;width:20px!important;height:20px!important;margin:0!important;font-size:11px!important;color:#fff!important;-webkit-text-fill-color:#fff!important;background:#F68A00!important;border:0!important;box-shadow:none!important}html:root:not(#z1):not(#z2):not(#z3):not(#z4):not(#z5):not(#z6):not(#z7):not(#z8):not(#z9):not(#z10):not(#z11):not(#z12):not(#z13):not(#z14):not(#z15):not(#z16):not(#z17):not(#z18):not(#z19):not(#z20):not(#z21):not(#z22):not(#z23):not(#z24):not(#z25):not(#z26):not(#z27):not(#z28):not(#z29):not(#z30):not(#z31):not(#z32):not(#z33):not(#z34):not(#z35):not(#z36):not(#z37):not(#z38):not(#z39):not(#z40):not(#z41):not(#z42):not(#z43):not(#z44):not(#z45):not(#z46):not(#z47):not(#z48):not(#z49):not(#z50):not(#z51):not(#z52):not(#z53):not(#z54):not(#z55):not(#z56):not(#z57):not(#z58):not(#z59):not(#z60):not(#z61) body #dsM11S .pk b{font-size:15px!important;color:#1B2230!important;-webkit-text-fill-color:#1B2230!important}html:root:not(#z1):not(#z2):not(#z3):not(#z4):not(#z5):not(#z6):not(#z7):not(#z8):not(#z9):not(#z10):not(#z11):not(#z12):not(#z13):not(#z14):not(#z15):not(#z16):not(#z17):not(#z18):not(#z19):not(#z20):not(#z21):not(#z22):not(#z23):not(#z24):not(#z25):not(#z26):not(#z27):not(#z28):not(#z29):not(#z30):not(#z31):not(#z32):not(#z33):not(#z34):not(#z35):not(#z36):not(#z37):not(#z38):not(#z39):not(#z40):not(#z41):not(#z42):not(#z43):not(#z44):not(#z45):not(#z46):not(#z47):not(#z48):not(#z49):not(#z50):not(#z51):not(#z52):not(#z53):not(#z54):not(#z55):not(#z56):not(#z57):not(#z58):not(#z59):not(#z60):not(#z61) body #dsM11S .pk small{color:#5B6474!important;-webkit-text-fill-color:#5B6474!important;opacity:1!important}html:root:not(#z1):not(#z2):not(#z3):not(#z4):not(#z5):not(#z6):not(#z7):not(#z8):not(#z9):not(#z10):not(#z11):not(#z12):not(#z13):not(#z14):not(#z15):not(#z16):not(#z17):not(#z18):not(#z19):not(#z20):not(#z21):not(#z22):not(#z23):not(#z24):not(#z25):not(#z26):not(#z27):not(#z28):not(#z29):not(#z30):not(#z31):not(#z32):not(#z33):not(#z34):not(#z35):not(#z36):not(#z37):not(#z38):not(#z39):not(#z40):not(#z41):not(#z42):not(#z43):not(#z44):not(#z45):not(#z46):not(#z47):not(#z48):not(#z49):not(#z50):not(#z51):not(#z52):not(#z53):not(#z54):not(#z55):not(#z56):not(#z57):not(#z58):not(#z59):not(#z60):not(#z61) body #dsM11S .pk.on{background:#FFF6EA!important}html:root:not(#z1):not(#z2):not(#z3):not(#z4):not(#z5):not(#z6):not(#z7):not(#z8):not(#z9):not(#z10):not(#z11):not(#z12):not(#z13):not(#z14):not(#z15):not(#z16):not(#z17):not(#z18):not(#z19):not(#z20):not(#z21):not(#z22):not(#z23):not(#z24):not(#z25):not(#z26):not(#z27):not(#z28):not(#z29):not(#z30):not(#z31):not(#z32):not(#z33):not(#z34):not(#z35):not(#z36):not(#z37):not(#z38):not(#z39):not(#z40):not(#z41):not(#z42):not(#z43):not(#z44):not(#z45):not(#z46):not(#z47):not(#z48):not(#z49):not(#z50):not(#z51):not(#z52):not(#z53):not(#z54):not(#z55):not(#z56):not(#z57):not(#z58):not(#z59):not(#z60):not(#z61) body #dsM11S .pk:active{background:#F2F4F7!important;transform:none!important}html:root:not(#z1):not(#z2):not(#z3):not(#z4):not(#z5):not(#z6):not(#z7):not(#z8):not(#z9):not(#z10):not(#z11):not(#z12):not(#z13):not(#z14):not(#z15):not(#z16):not(#z17):not(#z18):not(#z19):not(#z20):not(#z21):not(#z22):not(#z23):not(#z24):not(#z25):not(#z26):not(#z27):not(#z28):not(#z29):not(#z30):not(#z31):not(#z32):not(#z33):not(#z34):not(#z35):not(#z36):not(#z37):not(#z38):not(#z39):not(#z40):not(#z41):not(#z42):not(#z43):not(#z44):not(#z45):not(#z46):not(#z47):not(#z48):not(#z49):not(#z50):not(#z51):not(#z52):not(#z53):not(#z54):not(#z55):not(#z56):not(#z57):not(#z58):not(#z59):not(#z60):not(#z61) body #dsM11S .tl .x{color:#1B2230!important;-webkit-text-fill-color:#1B2230!important;background:#FFFFFF!important;border:1px solid #222!important;box-shadow:none!important;width:42px!important;min-width:42px!important;padding:0!important}html:root:not(#z1):not(#z2):not(#z3):not(#z4):not(#z5):not(#z6):not(#z7):not(#z8):not(#z9):not(#z10):not(#z11):not(#z12):not(#z13):not(#z14):not(#z15):not(#z16):not(#z17):not(#z18):not(#z19):not(#z20):not(#z21):not(#z22):not(#z23):not(#z24):not(#z25):not(#z26):not(#z27):not(#z28):not(#z29):not(#z30):not(#z31):not(#z32):not(#z33):not(#z34):not(#z35):not(#z36):not(#z37):not(#z38):not(#z39):not(#z40):not(#z41):not(#z42):not(#z43):not(#z44):not(#z45):not(#z46):not(#z47):not(#z48):not(#z49):not(#z50):not(#z51):not(#z52):not(#z53):not(#z54):not(#z55):not(#z56):not(#z57):not(#z58):not(#z59):not(#z60):not(#z61) body #dsM11S .sep{opacity:0!important;height:4px!important}"; st.textContent += ""+"html:root:not(#z1):not(#z2):not(#z3):not(#z4):not(#z5):not(#z6):not(#z7):not(#z8):not(#z9):not(#z10):not(#z11):not(#z12):not(#z13):not(#z14):not(#z15):not(#z16):not(#z17):not(#z18):not(#z19):not(#z20):not(#z21):not(#z22):not(#z23):not(#z24):not(#z25):not(#z26):not(#z27):not(#z28):not(#z29):not(#z30):not(#z31):not(#z32):not(#z33):not(#z34):not(#z35):not(#z36):not(#z37):not(#z38):not(#z39):not(#z40):not(#z41):not(#z42):not(#z43):not(#z44):not(#z45):not(#z46):not(#z47):not(#z48):not(#z49):not(#z50):not(#z51):not(#z52):not(#z53):not(#z54):not(#z55):not(#z56):not(#z57):not(#z58):not(#z59):not(#z60):not(#z61) body #dsM11S .ac,html:root:not(#z1):not(#z2):not(#z3):not(#z4):not(#z5):not(#z6):not(#z7):not(#z8):not(#z9):not(#z10):not(#z11):not(#z12):not(#z13):not(#z14):not(#z15):not(#z16):not(#z17):not(#z18):not(#z19):not(#z20):not(#z21):not(#z22):not(#z23):not(#z24):not(#z25):not(#z26):not(#z27):not(#z28):not(#z29):not(#z30):not(#z31):not(#z32):not(#z33):not(#z34):not(#z35):not(#z36):not(#z37):not(#z38):not(#z39):not(#z40):not(#z41):not(#z42):not(#z43):not(#z44):not(#z45):not(#z46):not(#z47):not(#z48):not(#z49):not(#z50):not(#z51):not(#z52):not(#z53):not(#z54):not(#z55):not(#z56):not(#z57):not(#z58):not(#z59):not(#z60):not(#z61) body #dsM11S .bt{border:1px solid #222!important;box-shadow:none!important}";(document.head || document.documentElement).appendChild(st); 
  /* le cadre automatique du modèle A ne s'applique pas dans ce panneau (il gardait le trait noir entre les lignes) */
  function off() { var S = document.getElementById('dsM11S'); if (S && !S.hasAttribute('data-ma-off')) { S.setAttribute('data-ma-off', ''); [].forEach.call(S.querySelectorAll('[data-ma]'), function (e) { e.removeAttribute('style'); e.removeAttribute('data-ma'); }); } return S; }
  if (!off()) { var mo = new MutationObserver(function () { if (off()) mo.disconnect(); }); mo.observe(document.documentElement, { childList: true, subtree: true }); } })();


/* 2026-12-01 — zoom à deux doigts sur TOUT le fichier (toutes les pages bougent ensemble autour des doigts), retour en place au relâché.
   Pendant qu'un catalogue est ouvert, le zoom du navigateur est bloqué : le site ne reste plus jamais à moitié agrandi. */
window.__dsPinch2 = function (box, root) { if (!box || box.__dsPinch2) return; root = root || box;
  /* 2026-12 : dans la page (catalogue « Feuilleter »), pas de zoom à part : le zoom de toute la page (en-tête compris) suffit — sinon le catalogue glisse seul sous l'en-tête */
  if (!(root.closest && root.closest('#dsPdfView'))) return; box.__dsPinch2 = 1; var P = null;
  function dist(t) { var x = t[0].clientX - t[1].clientX, y = t[0].clientY - t[1].clientY; return Math.sqrt(x * x + y * y) || 1; }
  function mid(t) { return { x: (t[0].clientX + t[1].clientX) / 2, y: (t[0].clientY + t[1].clientY) / 2 }; }
  function kids() { var H = innerHeight; return [].slice.call(box.children).filter(function (k) { var r = k.getBoundingClientRect(); return r.bottom > -H && r.top < 2 * H; }); }
  /* 2026-12-04 : un relâché perdu ne bloque plus les pincements suivants (avant : « la première fois ça marche, ensuite plus rien ») */
  root.addEventListener('touchstart', function (e) { if (e.touches.length < 2) return; e.preventDefault(); if (P) { P.ks.forEach(function (k) { k.style.transform = ''; k.style.transition = ''; }); P = null; } var m = mid(e.touches);
    P = { d0: dist(e.touches), m0: m, ks: kids(), t: Date.now() };
    P.ks.forEach(function (k) { var r = k.getBoundingClientRect(); k.style.transition = 'none'; k.style.transformOrigin = (m.x - r.left) + 'px ' + (m.y - r.top) + 'px'; k.style.willChange = 'transform'; }); }, { passive: false });
  root.addEventListener('touchmove', function (e) { if (e.touches.length >= 2) e.preventDefault(); if (!P || e.touches.length < 2) return;
    P.t = Date.now(); var s = Math.max(1, Math.min(4, dist(e.touches) / P.d0)), m = mid(e.touches), tr = 'translate(' + (m.x - P.m0.x) + 'px,' + (m.y - P.m0.y) + 'px) scale(' + s + ')';
    P.ks.forEach(function (k) { k.style.transform = tr; }); }, { passive: false });
  function end(e) { if (!P || (e.touches && e.touches.length >= 2)) return; var ks = P.ks; P = null;
    ks.forEach(function (k) { k.style.transition = 'transform .16s ease-out'; k.style.transform = ''; });
    setTimeout(function () { ks.forEach(function (k) { k.style.willChange = ''; k.style.transition = ''; }); }, 280); }
  root.addEventListener('touchend', end); root.addEventListener('touchcancel', end);
  window.addEventListener('touchend', function (e) { if (P) end(e); }, true); window.addEventListener('touchcancel', function (e) { if (P) end(e); }, true);
  setInterval(function () { if (P && P.t && Date.now() - P.t > 1500) end({ touches: [] }); }, 400);
  ['gesturestart', 'gesturechange', 'gestureend'].forEach(function (n) { root.addEventListener(n, function (e) { e.preventDefault(); }, { passive: false }); }); };

/* 2026-11-30 — « Feuilleter » (page Produits) : pages blanches nettes sans le cadre « verre », zoom à deux doigts qui revient en place au relâché (téléphones et tablettes). */
(function () { var F = document.getElementById('flip'); if (!F) return;
  var st = document.createElement('style'); st.id = 'dsFlipNet';
  st.textContent = 'html body #flip .vpage{border-radius:4px!important;background:#fff!important;box-shadow:0 2px 8px rgba(0,0,0,.18)!important;overflow:hidden!important;position:relative}'
    + 'html body #flip .vpage img{border-radius:0!important;max-width:none!important;width:105.485%!important;margin:-2.835% 0 -2.835% -2.743%!important;-webkit-user-drag:none}'
    + 'html body #flip .vpage canvas{border-radius:0!important}';
  document.head.appendChild(st);
  function go() { var S = F.querySelector('.flip-stage'); if (!S) return;
    window.__dsPinch2(S, F); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', go); else go(); })();

/* 2026-12-02 : « verrou de défilement » (téléphone) — quand on fait défiler, toucher une option n'ouvre rien.
   Un toucher n'agit que si le doigt est resté immobile (moins de 10 px) et que la page ne défilait pas juste avant
   (le toucher qui arrête un défilement lancé ne compte pas). Les cases de saisie restent utilisables. */
(function () {
  if (window.__dsTapLock) return; window.__dsTapLock = 1;
  var lastScroll = 0, st = null, lastEnd = 0, block = false, MOVE = 10;
  function noteScroll() { lastScroll = Date.now(); }
  function watch(d) { try { if (d && !d.__dsTapLockS) { d.__dsTapLockS = 1; d.addEventListener('scroll', noteScroll, { capture: true, passive: true }); } } catch (e) {} }
  watch(document); try { if (window.parent !== window) watch(window.parent.document); } catch (e) {}
  setInterval(function () { [].forEach.call(document.querySelectorAll('iframe'), function (f) { try { watch(f.contentDocument); } catch (e) {} }); }, 1500);
  function isField(t) { return t && t.closest && t.closest('input,textarea,select,[contenteditable="true"],label'); }
  addEventListener('touchstart', function (e) {
    if (e.touches.length > 1) { block = true; st = null; return; }
    var t = e.touches[0]; st = { x: t.clientX, y: t.clientY, moved: false, stopper: Date.now() - lastScroll < 220 };
  }, { capture: true, passive: true });
  addEventListener('touchmove', function (e) {
    if (!st || !e.touches.length) return; var t = e.touches[0];
    if (Math.abs(t.clientX - st.x) > MOVE || Math.abs(t.clientY - st.y) > MOVE) st.moved = true;
  }, { capture: true, passive: true });
  addEventListener('touchend', function (e) {
    if (e.touches && e.touches.length) return;
    block = block || !!(st && (st.moved || st.stopper || Date.now() - lastScroll < 120)); lastEnd = Date.now(); st = null;
    if (block) setTimeout(function () { block = false; }, 650);
  }, { capture: true, passive: true });
  addEventListener('click', function (e) {
    if (!block || Date.now() - lastEnd > 700 || isField(e.target)) return;
    e.preventDefault(); e.stopImmediatePropagation(); block = false;
  }, true);
})();

/* 2026-12-03 : si le zoom de l'iPhone lui-même s'est déclenché (double-touche, pincement commencé sur une zone à part),
   la page revient seule à sa taille quand on relâche — comme le « zoom élastique ». La double-touche ne zoome plus. */
(function () {
  var T = null; try { T = window.top; void T.document; } catch (e) { return; }
  if (T.__dsNatZ) return; T.__dsNatZ = 1;
  var D = T.document, down = 0, tm = 0, lastT = 0;
  /* 2026-12-04 : le pincement propre à l'iPhone est coupé (il restait bloqué agrandi, surtout dans Chrome) : seul le zoom élastique du site agit, et il revient toujours */
  try { var st = D.createElement('style'); st.textContent = 'html{touch-action:pan-x pan-y!important}'; (D.head || D.documentElement).appendChild(st); } catch (e) {}
  function reset() {
    var vv = T.visualViewport; if ((down && Date.now() - lastT < 1500) || !vv || vv.scale < 1.02) return; down = 0;
    var m = D.querySelector('meta[name=viewport]'); if (!m) return; var c = m.getAttribute('content') || 'width=device-width, initial-scale=1';
    /* contenu différent à coup sûr (même si la page a déjà « maximum-scale=1 ») : l'iPhone recalcule et ramène le zoom à 1 */
    m.setAttribute('content', 'width=device-width, initial-scale=1.0001, maximum-scale=1.0001, viewport-fit=' + (/viewport-fit=cover/.test(c) ? 'cover' : 'auto'));
    setTimeout(function () { m.setAttribute('content', c); }, 450);
  }
  function later(ms) { clearTimeout(tm); tm = setTimeout(reset, ms); }
  function watch(w) {
    if (!w || w.__dsNatZw) return; w.__dsNatZw = 1;
    w.addEventListener('touchstart', function (e) { down = e.touches.length; lastT = Date.now(); clearTimeout(tm); }, { capture: true, passive: true });
    w.addEventListener('touchmove', function () { lastT = Date.now(); }, { capture: true, passive: true });
    var up = function (e) { down = e.touches ? e.touches.length : 0; if (!down) later(150); };
    w.addEventListener('touchend', up, { capture: true, passive: true }); w.addEventListener('touchcancel', up, { capture: true, passive: true });
  }
  watch(T); watch(window);
  setInterval(function () { [].forEach.call(D.querySelectorAll('iframe'), function (f) { try { watch(f.contentWindow); } catch (e) {} }); }, 1500);
  if (T.visualViewport) T.visualViewport.addEventListener('resize', function () { if (!down) later(400); });
  /* 2026-12-04 : filet — si l'iPhone reste agrandi sans doigt depuis 1,5 s (relâché perdu), retour à la taille normale */
  setInterval(function () { var vv = T.visualViewport; if (vv && vv.scale >= 1.02 && !down && Date.now() - lastT > 400) reset(); }, 300);
})();
