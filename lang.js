/* Language switcher shared by all pages.
   Each page has <main><section lang="xx" id="xx">…</section>…</main>, English first.
   Order: link (#xx), the visitor's flag pick (localStorage), the phone/browser language, then English.
   Links like page/#pl-privacy open the right language and scroll to that heading.
   Elements with data-t-xx="…" get their text swapped for the current language. */
(function(){
var NAMES={en:'English',pl:'Polski',es:'Español',de:'Deutsch',pt:'Português (Brasil)',fr:'Français',ja:'日本語',zh:'简体中文',ko:'한국어'};
var HTML_LANG={pt:'pt-BR',zh:'zh-Hans'};
var KEY='sm_lang';
var base=(document.currentScript&&document.currentScript.src||'').replace(/lang\.js.*$/,'');
var secs=[].slice.call(document.querySelectorAll('main section[lang]'));
var ORDER=['en','es','de','pl','pt','fr','ja','zh','ko']; /* order in the flag menu: Polish 4th */
var have=secs.map(function(s){return s.id}).sort(function(a,b){return ORDER.indexOf(a)-ORDER.indexOf(b)});
var box=document.createElement('div');box.className='lsw';
var btn=document.createElement('button');btn.type='button';btn.setAttribute('aria-haspopup','true');btn.setAttribute('aria-expanded','false');
var list=document.createElement('ul');list.hidden=true;
have.forEach(function(l){
 var li=document.createElement('li'),a=document.createElement('a');
 a.href='#'+l;a.lang=l;a.dataset.l=l;
 a.innerHTML='<img src="'+base+'flags/'+l+'.png" alt=""><span>'+NAMES[l]+'</span>';
 a.addEventListener('click',function(e){e.preventDefault();pick(l)});
 li.appendChild(a);list.appendChild(li);
});
box.appendChild(btn);box.appendChild(list);document.body.appendChild(box);
function open(v){list.hidden=!v;btn.setAttribute('aria-expanded',v?'true':'false');if(v){var c=list.querySelector('[aria-current="true"]');c&&c.focus()}}
btn.addEventListener('click',function(e){e.stopPropagation();open(list.hidden)});
document.addEventListener('click',function(e){if(!box.contains(e.target))open(false)});
document.addEventListener('keydown',function(e){if(e.key==='Escape'){open(false);btn.focus()}});
function saved(){try{var v=localStorage.getItem(KEY);return have.indexOf(v)>=0?v:null}catch(e){return null}}
function device(){var ls=navigator.languages||[navigator.language||''];for(var i=0;i<ls.length;i++){var p=String(ls[i]).toLowerCase().split('-')[0];if(have.indexOf(p)>=0)return p}return null}
function pick(l){try{localStorage.setItem(KEY,l)}catch(e){}open(false);if(location.hash==='#'+l)show();else location.hash=l;window.scrollTo(0,0)}
function show(){
 var h=decodeURIComponent(location.hash.slice(1)),t=h&&document.getElementById(h),s=t&&t.closest('main section[lang]');
 var l=s?s.id:(saved()||device()||'en');
 if(s){try{localStorage.setItem(KEY,l)}catch(e){}}
 secs.forEach(function(e){e.hidden=e.id!==l});
 document.documentElement.lang=HTML_LANG[l]||l;
 btn.innerHTML='<img src="'+base+'flags/'+l+'.png" alt="">';
 btn.setAttribute('aria-label','Language: '+NAMES[l]);
 list.querySelectorAll('a').forEach(function(a){a.setAttribute('aria-current',a.dataset.l===l?'true':'false')});
 document.querySelectorAll('[data-t-en]').forEach(function(e){var v=e.getAttribute('data-t-'+l);e.textContent=v!==null?v:e.getAttribute('data-t-en')});
 if(t)jump(t===s?null:t);
}
function jump(el){var go=function(){el?el.scrollIntoView():window.scrollTo(0,0)};go();setTimeout(go,0);if(document.readyState!=='complete')window.addEventListener('load',go,{once:true})}
window.addEventListener('hashchange',show);show();
})();
