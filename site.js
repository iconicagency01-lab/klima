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

  /* Long words (9 to 13 letters, like ANNIVERSAIRE) are never cut: the beads are squeezed, as on the real candles */
  var field=document.getElementById('customInput');
  if(field&&typeof window.renderBeads==='function'){
    var ids=['top1Row','top2Row','bottom1Row','bottom2Row'];
    var plan=function(text){
      var words=text.toUpperCase().replace(/[^A-Z0-9 ]/g,'').split(' ').filter(Boolean);
      var longest=Math.max.apply(null,words.map(function(w){return w.length;}).concat(0));
      if(longest<9||longest>13)return null;
      var lines=[];
      words.forEach(function(w){
        var l=lines[lines.length-1];
        if(l!==undefined&&(l+' '+w).length<=8)lines[lines.length-1]=l+' '+w;else lines.push(w);
      });
      if(lines.length>4)return null;
      var at=0;lines.forEach(function(l,n){if(l.length===longest)at=n;});
      /* keep the long word on a middle row, where the candle is widest */
      var slots=lines.length===1?['',lines[0],'','']:lines.length===2?['',lines[0],lines[1],'']
        :lines.length===3?(at===0?['',lines[0],lines[1],lines[2]]:[lines[0],lines[1],lines[2],'']):lines;
      var row=0;slots.forEach(function(l,n){if(l.length===longest)row=n;});
      var room=row===1||row===2?80:68;
      return {slots:slots,size:Math.min(7.4,(room-(longest-1)*0.5)/longest)};
    };
    var straight=window.renderBeads;
    window.renderBeads=function(text){
      straight(text);
      var p=plan(text);
      ids.forEach(function(id,n){
        var row=document.getElementById(id);
        row.style.gap=p?'.5cqw':'';
        if(!p)return;
        row.innerHTML=p.slots[n].split('').map(function(c){
          var s='width:'+p.size.toFixed(2)+'cqw;height:'+p.size.toFixed(2)+'cqw;font-size:'+(p.size*0.6).toFixed(2)+'cqw';
          return c===' '?'<span class="bead bead--ghost" style="'+s+'">·</span>':'<span class="bead" style="'+s+'">'+c+'</span>';
        }).join('');
      });
    };
    var tidy=function(){
      var helper=document.getElementById('lineHelper');
      if(helper&&plan(field.value)){helper.textContent='Mot long : nous resserrons les perles à la main.';helper.classList.remove('is-tight','is-error');}
    };
    field.addEventListener('input',tidy);
    if(field.value){window.renderBeads(field.value);tidy();}
  }
})();
