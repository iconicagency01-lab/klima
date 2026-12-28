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
    nav.innerHTML='<button type="button" class="icon-btn mobile-nav__close" aria-label="Fermer le menu">✕</button><a href="/collection">Boutique</a><a href="/le-secret">Le Secret</a><a href="/faq">FAQ</a><a href="/contact">Contact</a>';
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
    var isAd=q.get('utm_source')||q.get('utm_campaign')||q.get('fbclid');
    /* an ad tag is never replaced by a later visit that only has a referrer */
    if(found.length&&(isAd||!/utm|campaign=|source=|fbclid/.test(localStorage.getItem('klimaSource')||'')))localStorage.setItem('klimaSource',found.join(' | '));
  }catch(e){}
  window.klimaSource=function(){try{return localStorage.getItem('klimaSource')||'direct / inconnu';}catch(e){return 'inconnu';}};

  /* A short link sent with each order; /confirmer turns it into the WhatsApp confirmation */
  window.klimaConfirmLink=function(o){
    var gift=o.isGift===true;
    var d=[o.phone,o.name,o.productName,o.customMessage||'',o.quantity,o.totalPrice,gift?1:0,
      gift?o.recipientName:o.name,gift?o.recipientPhone:o.phone,gift?o.recipientAddress:o.address,gift?o.recipientCity:o.city];
    var bytes=new TextEncoder().encode(JSON.stringify(d)),bin='';
    bytes.forEach(function(x){bin+=String.fromCharCode(x);});
    return location.origin+'/confirmer#'+btoa(bin).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');
  };

  /* If the form service fails, the order can still be sent on WhatsApp, already written */
  window.klimaRescue=function(form,o){
    var gift=o.isGift===true,lines=['Bonjour KLIMA, ma commande n\u2019est pas pass\u00e9e sur le site. La voici :',
      'Produit : '+o.productName];
    if(o.customMessage)lines.push('Message : '+o.customMessage);
    lines.push('Quantit\u00e9 : '+o.quantity,'Total : '+o.totalPrice+' DHS','Nom : '+o.name,'T\u00e9l\u00e9phone : '+o.phone);
    if(gift)lines.push('Cadeau pour : '+o.recipientName,'T\u00e9l\u00e9phone du destinataire : '+o.recipientPhone,
      'Adresse : '+o.recipientAddress,'Ville : '+o.recipientCity);
    else lines.push('Adresse : '+o.address,'Ville : '+o.city);
    var a=form.querySelector('.rescue');
    if(!a){
      a=document.createElement('a');a.className='btn rescue';a.target='_blank';a.rel='noopener';
      a.textContent='Envoyer ma commande sur WhatsApp';
      form.querySelector('.action-row').insertAdjacentElement('afterend',a);
    }
    a.href='https://wa.me/212688400044?text='+encodeURIComponent(lines.join('\n'));
    a.scrollIntoView({behavior:'smooth',block:'center'});
  };

  /* Candle photo with a "watch" button: the video only downloads when asked for */
  document.querySelectorAll('.media').forEach(function(box){
    var img=box.querySelector('img'),v=box.querySelector('video'),btn=box.querySelector('.media__btn');
    if(!img||!v||!btn)return;
    btn.addEventListener('click',function(){
      var on=v.hidden;
      v.hidden=!on;img.style.visibility=on?'hidden':'';
      btn.classList.toggle('is-playing',on);
      btn.querySelector('.media__label').textContent=on?'Fermer':'Voir la révélation';
      if(!on){v.pause();return;}
      if(!v.getAttribute('src'))v.src=v.getAttribute('data-src');
      v.muted=true;v.currentTime=0;
      var p=v.play();if(p)p.catch(function(){v.controls=true;});
    });
  });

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
  var customized=false;
  document.addEventListener('input',function(e){
    if(!customized&&e.target.id==='customInput'&&e.target.value.trim()&&typeof fbq==='function'){customized=true;fbq('track','CustomizeProduct');}
  });
  document.addEventListener('click',function(e){
    var a=e.target.closest&&e.target.closest('a[href^="https://wa.me/"]');
    if(a&&typeof fbq==='function')fbq('track','Contact');
  });

  /* Le Secret has no bar, and the WhatsApp bubble waits for a scroll so it covers nothing on the first screen */
  if(document.body.classList.contains('secret-page')){
    var seen=function(){document.body.classList.toggle('has-scrolled',window.scrollY>200);};
    window.addEventListener('scroll',seen,{passive:true});seen();
    return;
  }

  /* Announcement bar. The New Year deadline drops off by itself after 28 December 2026. */
  var today=new Intl.DateTimeFormat('en-CA',{timeZone:'Africa/Casablanca',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date());
  var bar=document.getElementById('klima-bar')||document.createElement('p');
  bar.id='klima-bar';
  bar.textContent=(today>='2026-12-24'&&today<='2026-12-28')
    ?'Livraison offerte. Pour le Nouvel An, commandez au plus tard le lundi 28.'
    :'Livraison offerte partout au Maroc';
  if(!bar.parentNode)document.body.insertBefore(bar,document.body.firstChild);
})();
