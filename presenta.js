/* TexPacifico: presentación para tablet, QR con la lista del cliente y recordatorios */
'use strict';
(()=>{
const D=JSON.parse(document.getElementById('dat').textContent),EN=document.documentElement.lang.startsWith('en'),t=(a,b)=>EN?b:a,$=i=>document.getElementById(i);
const V=D.v,LS={g(){try{const x=JSON.parse(localStorage.getItem('tx_lista'));return Array.isArray(x)?x.filter(y=>V.includes(y)):[]}catch{return[]}},s(v){try{localStorage.setItem('tx_lista',JSON.stringify(v))}catch{}}};
const W=m=>'https://wa.me/573194499777?text='+encodeURIComponent(m);
const P=$('pre');
if(P){
 let L=LS.g();const S=[...P.children],quieto=matchMedia('(prefers-reduced-motion: reduce)').matches;let act=0,dormir=null;
 const ir=i=>{i=Math.max(0,Math.min(S.length-1,i));P.scrollTo({left:S[i].offsetLeft,behavior:quieto?'auto':'smooth'})};
 $('pt').innerHTML=S.map((s,i)=>`<button type="button" aria-label="${s.getAttribute('aria-label')}"></button>`).join('');
 const Q=[...$('pt').children];Q.forEach((b,i)=>b.onclick=()=>ir(i));
 const marca=()=>{const i=Math.round(P.scrollLeft/P.clientWidth);if(i!==act||!Q[i].hasAttribute('aria-current')){act=i;Q.forEach((b,k)=>k===i?b.setAttribute('aria-current','true'):b.removeAttribute('aria-current'));S.forEach((s,k)=>{s.classList.toggle('ya',k===i);s.inert=k!==i});$('ant').disabled=!i;$('sig').disabled=i===S.length-1}};
 P.addEventListener('scroll',marca,{passive:true});addEventListener('resize',()=>{P.scrollLeft=act*P.clientWidth});
 $('ant').onclick=()=>ir(act-1);$('sig').onclick=()=>ir(act+1);$('aqr').onclick=()=>ir(S.length-1);
 addEventListener('keydown',e=>{if(['ArrowRight','PageDown'].includes(e.key)){e.preventDefault();ir(act+1)}if(['ArrowLeft','PageUp'].includes(e.key)){e.preventDefault();ir(act-1)}if(e.key==='Home')ir(0);if(e.key==='End')ir(S.length-1)});
 const luz=()=>navigator.wakeLock?.request('screen').then(w=>dormir=w).catch(()=>{});
 const lleno=$('pc');lleno.hidden=!document.documentElement.requestFullscreen;lleno.onclick=()=>{document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen().catch(()=>{});luz()};luz();
 document.addEventListener('visibilitychange',()=>{if(!document.hidden)luz()});
 const pintar=()=>{document.querySelectorAll('.mr a[data-n]').forEach(a=>a.setAttribute('aria-pressed',L.includes(a.dataset.n)));
  $('cta').textContent=L.length?t(`${L.length} ${L.length>1?'telas elegidas':'tela elegida'}`,`${L.length} ${L.length>1?'fabrics chosen':'fabric chosen'}`):t('Toque las que le gusten','Tap the ones you like');
  const u=`https://texpacifico.co${t('/recordatorios','/en/reminders')}?o=qr-tablet${L.length?'&l='+L.map(x=>V.indexOf(x)).join('.'):''}`;
  const q=qrcode(0,'M');q.addData(u);q.make();$('qr').innerHTML=q.createSvgTag({cellSize:4,margin:0,scalable:true});$('qr').dataset.u=u;
  $('qrl').textContent=L.length?t('Su lista va incluida: ','Your list is included: ')+L.slice(0,6).join(', ')+(L.length>6?t(' y más',' and more'):'')+'.':t('Vuelva a la diapositiva de telas para armar su lista.','Go back to the fabrics slide to build your list.')};
 P.addEventListener('click',e=>{const a=e.target.closest('a[data-n]');if(!a)return;e.preventDefault();const n=a.dataset.n;L=L.includes(n)?L.filter(x=>x!==n):[...L,n].slice(-20);LS.s(L);pintar()});
 $('nue').onclick=()=>{L=[];LS.s(L);pintar();ir(0)};
 $('mez').onclick=()=>document.querySelectorAll('#mv .mr').forEach(f=>{const u=[...f.children],o=[...u[0].children].map((_,i)=>i).sort(()=>Math.random()-.5);u.forEach(c=>{const h=[...c.children];o.forEach(i=>c.append(h[i]))})});
 pintar();marca();
}
const R=$('rec');
if(R){
 const p=new URLSearchParams(location.search),o=(p.get('o')||'').replace(/[^a-z0-9-]/gi,'').slice(0,30),src=o.startsWith('qr-')?`\n(${t('Vengo del QR','From QR')}: ${o.slice(3).replace(/-/g,' ')})`:'';
 const v=[...new Set((p.get('l')||'').split('.').filter(x=>/^\d{1,3}$/.test(x)).map(x=>V[+x]).filter(Boolean))].slice(0,20);
 if(v.length){LS.s([...new Set([...LS.g(),...v])]);$('li').innerHTML=v.map(x=>`<li>${x}</li>`).join('');$('mia').hidden=false;$('mw').href=W(t('Hola, vengo de TexPacifico.co. Quiero cotizar las telas que vi:','Hello, I am on TexPacifico.co. I would like a quote for the fabrics I saw:')+'\n- '+v.join('\n- ')+src)}
 const C=[...R.querySelectorAll('input')],b=$('act');
 const k=()=>{const s=C.filter(c=>c.checked).map(c=>c.value);b.classList.toggle('nop',!s.length);b.setAttribute('aria-disabled',!s.length);
  b.textContent=s.length?t('Activar por WhatsApp','Activate on WhatsApp'):t('Elija al menos uno','Choose at least one');
  if(s.length)b.href=W(t('Hola, vengo de TexPacifico.co. Acepto recibir recordatorios por WhatsApp de: ','Hello, I am on TexPacifico.co. I agree to receive WhatsApp reminders about: ')+s.join(', ')+t('.\nMi nombre, empresa y ciudad: \nSé que puedo escribir SALIR cuando quiera.','.\nMy name, company and city: \nI know I can reply STOP at any time.')+src);else b.removeAttribute('href')};
 C.forEach(c=>c.onchange=k);k();
}
})();
