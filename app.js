'use strict';
// Reemplazar null únicamente con enlaces oficiales confirmados.
const socials = [
 ['Twitch','Directos','TW','#7135c7',null],['Instagram','Mi día a día','IG','#b52e78',null],['TikTok','Clips y momentos','♪','#292535',null],['YouTube','Videos','▶','#c52238',null],['Discord','Comunidad','DC','#5059c9',null],['X (Twitter)','Novedades','X','#28242f',null],['Kick','Directos','K','#237b30',null]
];
const schedule = [['Lunes','Por confirmar'],['Miércoles','Por confirmar'],['Viernes','Por confirmar']]; // Días ilustrativos.
const $ = id => document.getElementById(id);
for(const [name,description,symbol,color,url] of socials){
 const item=document.createElement(url?'a':'div');item.className='social';if(url){item.href=url;item.target='_blank';item.rel='noopener noreferrer';}else{item.setAttribute('aria-disabled','true');}
 const icon=document.createElement('span');icon.className='symbol';icon.style.setProperty('--brand',color);icon.textContent=symbol;icon.setAttribute('aria-hidden','true');
 const detail=document.createElement('span');detail.className='detail';const title=document.createElement('strong');title.textContent=name;const sub=document.createElement('small');sub.textContent=url?description:'Enlace pendiente de confirmar';detail.append(title,sub);const arrow=document.createElement('span');arrow.textContent=url?'↗':'—';item.append(icon,detail,arrow);$('socials').append(item);
}
for(const [day,time] of schedule){const row=document.createElement('div');row.className='schedule-row';for(const value of [day,time]){const span=document.createElement('span');span.textContent=value;row.append(span);}$('schedule').append(row);}
function setTheme(theme){document.documentElement.dataset.theme=theme;$('theme').textContent=theme==='dark'?'☀':'☾';try{localStorage.setItem('venus-theme',theme);}catch{}}
try{setTheme(localStorage.getItem('venus-theme')==='light'?'light':'dark');}catch{setTheme('dark');}
$('theme').addEventListener('click',()=>setTheme(document.documentElement.dataset.theme==='dark'?'light':'dark'));
for(let i=0;i<24;i++){const p=document.createElement('span');p.className='particle';const size=2+Math.random()*4;Object.assign(p.style,{left:`${Math.random()*100}%`,width:`${size}px`,height:`${size}px`,animationDelay:`-${Math.random()*12}s`,animationDuration:`${10+Math.random()*15}s`});$('particles').append(p);}
const publicUrl=()=>location.protocol==='https:'?location.origin+location.pathname:null;
$('share').addEventListener('click',async()=>{const url=publicUrl();if(!url){$('status').textContent='Publica la página con HTTPS para compartirla.';return;}try{if(navigator.share){await navigator.share({title:'Venusmiun · Social Hub',url});}else{await navigator.clipboard.writeText(url);$('status').textContent='Enlace copiado.';}}catch(e){if(e.name!=='AbortError')$('status').textContent='Copia la dirección desde tu navegador.';}});
$('qr').addEventListener('click',()=>{const url=publicUrl();$('qrCode').replaceChildren();$('qrMessage').textContent='';if(!url){$('qrMessage').textContent='El QR estará disponible al publicar la página con HTTPS.';}else if(typeof QRCode==='undefined'){$('qrMessage').textContent='No se pudo cargar el generador QR.';}else{new QRCode($('qrCode'),{text:url,width:180,height:180,correctLevel:QRCode.CorrectLevel.M});}$('qrDialog').showModal();});
