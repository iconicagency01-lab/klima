(function(){
  'use strict';

  /* Mobile menu on pages that don't ship their own */
  var actions=document.querySelector('.header__actions');
  if(actions&&!document.getElementById('burger')){
    var burger=document.createElement('button');
    burger.type='button';burger.className='icon-btn burger';burger.id='burger';
    burger.setAttribute('aria-label','Ouvrir le menu');
    burger.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round"><path d="M4 8h16M4 16h16"/></svg>';
    actions.appendChild(burger);
    var nav=document.createElement('div');
    nav.className='mobile-nav';nav.id='mobileNav';
    nav.innerHTML='<button type="button" class="icon-btn mobile-nav__close" aria-label="Fermer le menu">✕</button><a href="collection.html">Boutique</a><a href="le-secret.html">Le Secret</a><a href="faq.html">FAQ</a><a href="contact.html">Contact</a>';
    document.body.appendChild(nav);
    burger.addEventListener('click',function(){nav.classList.add('is-open');});
    nav.querySelector('button').addEventListener('click',function(){nav.classList.remove('is-open');});
  }

  /* Where did this visitor come from? Saved and sent with the order. */
  try{
    var q=new URLSearchParams(location.search),found=[];
    ['utm_source','utm_medium','utm_campaign','utm_content'].forEach(function(k){if(q.get(k))found.push(k.slice(4)+'='+q.get(k).slice(0,80));});
    if(q.get('fbclid'))found.push('clic Meta (fbclid)');
    if(document.referrer){var h=new URL(document.referrer).hostname;if(h&&h!==location.hostname)found.push('referrer='+h);}
    if(found.length)localStorage.setItem('klimaSource',found.join(' | '));
  }catch(e){}
  window.klimaSource=function(){try{return localStorage.getItem('klimaSource')||'direct / inconnu';}catch(e){return 'inconnu';}};

  /* Phone numbers: Moroccan 05/06/07 or an international number */
  var tels=document.querySelectorAll('input[type="tel"]');
  function checkPhone(el){
    var v=el.value.replace(/[\s.\-()]/g,'');
    var hidden=el.closest('.gift-fields:not(.is-visible)');
    var ok=hidden||!v||/^(0[5-7]\d{8}|(\+|00)\d{8,15})$/.test(v);
    el.setCustomValidity(ok?'':'Numéro invalide. Exemple : 06 12 34 56 78');
  }
  tels.forEach(function(el){el.addEventListener('input',function(){checkPhone(el);});el.addEventListener('change',function(){checkPhone(el);});});
  document.addEventListener('change',function(e){if(e.target.id==='isGift')setTimeout(function(){tels.forEach(checkPhone);},0);});

  /* Meta Pixel: checkout started, WhatsApp contact */
  var started=false,form=document.getElementById('orderForm');
  if(form)form.addEventListener('focusin',function(){if(!started&&typeof fbq==='function'){started=true;fbq('track','InitiateCheckout');}});
  document.addEventListener('click',function(e){
    var a=e.target.closest&&e.target.closest('a[href^="https://wa.me/"]');
    if(a&&typeof fbq==='function')fbq('track','Contact');
  });

  /* New Year order deadline. Disappears by itself after 28 December 2026. */
  var today=new Intl.DateTimeFormat('en-CA',{timeZone:'Africa/Casablanca',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date());
  if(today>='2026-12-24'&&today<='2026-12-28'){
    var spot=document.querySelector('#orderForm .action-row')||document.querySelector('.hero__actions');
    if(spot){
      var note=document.createElement('p');note.className='deadline-note';
      note.textContent='Pour le Nouvel An : commandez au plus tard le lundi 28 décembre.';
      spot.parentNode.insertBefore(note,spot);
    }
  }
})();
