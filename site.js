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

  /* A ready-written WhatsApp confirmation, sent along with each order */
  window.klimaConfirmLink=function(o){
    var gift=o.isGift===true, custom=!!o.customMessage;
    var n=String(o.phone||'').replace(/\D/g,'').replace(/^00/,'').replace(/^0/,'212');
    var msg=[
      'Bonjour '+String(o.name||'').trim().split(/\s+/)[0]+' ! 😊','',
      'Merci pour votre commande et pour votre confiance envers KLIMA.','',
      'Avant de lancer la préparation de votre bougie, nous souhaitons confirmer avec vous les détails suivants :','',
      '🕯️ Votre commande',
      '- Produit : '+(custom?'Le Secret – Bougie personnalisée':o.productName+' – Bougie à message caché'),
      custom?'- Message : « '+o.customMessage.toUpperCase()+' »':null,
      '- Quantité : '+o.quantity+(o.quantity>1?' bougies':' bougie'),
      '- Total à régler '+(gift?'par virement':'à la livraison')+' : '+o.totalPrice+' DH','',
      '📦 Livraison',
      '- Destinataire : '+(gift?o.recipientName:o.name),
      '- Téléphone : '+(gift?o.recipientPhone:o.phone),
      '- Adresse : '+(gift?o.recipientAddress:o.address),
      '- Ville : '+(gift?o.recipientCity:o.city),
      '- Frais de livraison : Offerts',
      '- Délai estimé : Jusqu\'à 3 jours après confirmation.','',
      'Si toutes les informations sont correctes, merci de répondre « OUI, JE CONFIRME » afin que nous puissions lancer la préparation de votre bougie.','',
      'À très bientôt,',
      'L\'équipe KLIMA'
    ].filter(function(l){return l!==null;}).join('\n');
    return 'https://wa.me/'+n+'?text='+encodeURIComponent(msg);
  };

  /* Candle photo with a "watch" button: the video only downloads when asked for */
  document.querySelectorAll('.media').forEach(function(box){
    var img=box.querySelector('img'),v=box.querySelector('video'),btn=box.querySelector('.media__btn');
    if(!img||!v||!btn)return;
    btn.addEventListener('click',function(){
      var on=v.hidden;
      v.hidden=!on;img.style.visibility=on?'hidden':'';
      btn.firstElementChild.textContent=on?'✕':'▶';
      btn.querySelector('.media__label').textContent=on?'Fermer':'Voir le message apparaître';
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
  document.addEventListener('click',function(e){
    var a=e.target.closest&&e.target.closest('a[href^="https://wa.me/"]');
    if(a&&typeof fbq==='function')fbq('track','Contact');
  });

  /* Announcement bar. The New Year deadline drops off by itself after 28 December 2026. */
  var today=new Intl.DateTimeFormat('en-CA',{timeZone:'Africa/Casablanca',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date());
  var bar=document.getElementById('klima-bar')||document.createElement('p');
  bar.id='klima-bar';
  bar.textContent=(today>='2026-12-24'&&today<='2026-12-28')
    ?'Livraison offerte. Pour le Nouvel An, commandez au plus tard le lundi 28.'
    :'Livraison offerte partout au Maroc';
  if(!bar.parentNode)document.body.insertBefore(bar,document.body.firstChild);

  /* One long word (9 to 12 letters, like ANNIVERSAIRE) is curved along the candle, as on the real ones */
  var field=document.getElementById('customInput'),wax=document.querySelector('.candle-wax');
  if(field&&wax&&typeof window.renderBeads==='function'){
    var plan=function(text){
      var words=text.toUpperCase().replace(/[^A-Z0-9 ]/g,'').split(' ').filter(Boolean);
      var long=words.filter(function(w){return w.length>8;});
      if(long.length!==1||long[0].length>12)return null;
      var at=words.indexOf(long[0]),last=at===words.length-1;
      if(!last&&at!==0)return null;
      var rest=window.packWords((last?words.slice(0,at):words.slice(1)).join(' '));
      return rest.length>2?null:{word:long[0],bottom:last,rest:rest};
    };
    var arc=document.createElement('div');
    arc.className='bead-arc';
    wax.appendChild(arc);
    var straight=window.renderBeads;
    window.renderBeads=function(text){
      arc.innerHTML='';
      straight(text);
      var p=plan(text);
      if(!p)return;
      var row=function(str){return (str||'').split('').map(function(c){return c===' '?'<span class="bead bead--ghost">·</span>':'<span class="bead">'+c+'</span>';}).join('');};
      var ids=p.bottom?['top1Row','top2Row','bottom1Row','bottom2Row']:['bottom1Row','bottom2Row','top1Row','top2Row'];
      ids.forEach(function(id,n){document.getElementById(id).innerHTML=n<2?row(p.rest[n]):'';});
      var step=12.4,half=step*(p.word.length-1)/2,radius=36;
      arc.innerHTML=p.word.split('').map(function(c,n){
        var turn=p.bottom?half-n*step:n*step-half;
        var a=((p.bottom?90:270)+turn)*Math.PI/180;
        return '<span class="bead" style="left:'+(50+radius*Math.cos(a)).toFixed(2)+'%;top:'+(50+radius*Math.sin(a)).toFixed(2)+'%;transform:translate(-50%,-50%) rotate('+turn.toFixed(1)+'deg)">'+c+'</span>';
      }).join('');
    };
    var tidy=function(){
      var helper=document.getElementById('lineHelper');
      if(helper&&plan(field.value)){helper.textContent='Lettres et chiffres uniquement · 32 max';helper.classList.remove('is-tight','is-error');}
    };
    field.addEventListener('input',tidy);
    if(field.value){window.renderBeads(field.value);tidy();}
  }
})();
