(function(){
  'use strict';
  var parts=new Intl.DateTimeFormat('en-CA',{timeZone:'Africa/Casablanca',year:'numeric',month:'numeric',day:'numeric'}).formatToParts(new Date());
  var dateParts={};parts.forEach(function(p){if(p.type!=='literal')dateParts[p.type]=Number(p.value);});
  var y=dateParts.year,m=dateParts.month-1,d=dateParts.day;
  var mode=(y===2026&&m===11&&d>=20&&d<=25)?'christmas':((y===2026&&m===11&&d>=26)||(y===2027&&m===0&&d<=1))?'newyear':'off';
  if(mode==='off')return;
  var body=document.body;
  body.classList.add(mode==='christmas'?'klima-festive':'klima-newyear');
  var festiveLogo='https://res.cloudinary.com/bba7rzw5/image/upload/v1796840695/white_fetive_logo.svg';
  var productPhoto='https://res.cloudinary.com/bba7rzw5/image/upload/v1796821859/festive_product_image.jpg';
  var heroPhoto='https://res.cloudinary.com/bba7rzw5/image/upload/v1797782247/Luxury_Burgundy_Christmas_Product_Display.png';

  /* Keep the white seasonal mark on the same dark header before and after scroll. */
  document.querySelectorAll('.logo img').forEach(function(img){img.src=festiveLogo;img.alt='KLIMA — édition limitée des fêtes';});
  document.querySelectorAll('.footer__logo').forEach(function(img){img.src=festiveLogo;img.alt='KLIMA';});
  var header=document.querySelector('.header');
  function syncHeader(){if(header)header.classList.toggle('campaign-scrolled',window.scrollY>24);}
  syncHeader();window.addEventListener('scroll',syncHeader,{passive:true});

  var bar=document.createElement('div');bar.id='klima-campaign-bar';
  bar.textContent=mode==='christmas'?'Édition limitée des fêtes · Cannelle & vanille':'Édition limitée de fin d’année · Cannelle & vanille';
  body.insertBefore(bar,body.firstChild);

  if(mode==='christmas'){
    var hero=document.querySelector('.hero');
    if(hero){
      var bg=hero.querySelector('.hero__bg');if(bg){bg.src=heroPhoto;bg.alt='Édition limitée KLIMA — présentation festive des bougies';}
      var title=hero.querySelector('.hero__title');if(title)title.innerHTML='Un cadeau.<br>Un message.<br><em>Une surprise.</em>';
      var lead=hero.querySelector('.hero__content .lead');if(lead)lead.textContent='Pour les fêtes, offrez une bougie KLIMA et laissez les mots apparaître au fil de la flamme.';
      var actions=hero.querySelector('.hero__actions');
      if(actions){var links=actions.querySelectorAll('a');if(links[0]){links[0].textContent='Découvrir l’édition limitée';links[0].href='collection.html';}if(links[1])links[1].textContent='Voir tous les messages';}
    }
  }else{
    var hero2=document.querySelector('.hero');
    if(hero2){var title2=hero2.querySelector('.hero__title');if(title2)title2.innerHTML='Une nouvelle année.<br>Des mots à <em>offrir.</em>';var lead2=hero2.querySelector('.hero__content .lead');if(lead2)lead2.textContent='Commencez l’année avec un message qui ne ressemble à aucun autre.';}
  }

  var scentText='Édition limitée : une fragrance chaleureuse de cannelle & vanille, proposée sur toutes les bougies de cette collection.';
  var subtitle=document.querySelector('.scent-subtitle');if(subtitle)subtitle.textContent='Édition limitée · Cannelle & vanille.';
  var mention=document.querySelector('.scent-mention');if(mention)mention.textContent=scentText;
  var scentBlock=document.querySelector('.scent-block');
  if(scentBlock)scentBlock.innerHTML='<strong>Fragrance de l’édition limitée.</strong> Cannelle & vanille — la même fragrance chaleureuse sur toutes les bougies de cette édition.';
  document.querySelectorAll('.scent-mention,.scent-subtitle').forEach(function(el){el.textContent=scentText;});

  var productImage=document.getElementById('productImage');
  if(productImage&&productImage.parentElement&&!productImage.parentElement.querySelector('.klima-seasonal-gallery')){
    var extra=document.createElement('img');extra.className='klima-seasonal-gallery';extra.src=productPhoto;extra.alt='Bougie KLIMA dans son emballage de l’édition limitée';extra.loading='lazy';productImage.insertAdjacentElement('afterend',extra);
  }
  var grid=document.querySelector('.collection__grid');
  if(grid&&!document.querySelector('.klima-seasonal-intro')){
    var intro=document.createElement('section');intro.className='klima-seasonal-intro';
    intro.innerHTML='<div class="klima-seasonal-intro__copy"><span class="klima-seasonal-intro__eyebrow">L’édition limitée des fêtes</span><h2>Vos messages, habillés pour les fêtes.</h2><p>Toutes vos bougies préférées, réunies autour d’une fragrance exclusive de cannelle & vanille et d’un emballage spécial fêtes. Chaque bougie conserve son propre message caché.</p><button class="klima-gift-secret" type="button" aria-expanded="false">Un petit détail à découvrir</button><div class="klima-secret-note" aria-live="polite">Le plus beau des cadeaux reste le message que vous avez choisi de cacher.</div></div><img src="'+productPhoto+'" alt="Bougie KLIMA et emballage de l’édition festive" loading="lazy">';
    grid.parentElement.insertBefore(intro,grid);
    var reveal=intro.querySelector('.klima-gift-secret'),note=intro.querySelector('.klima-secret-note');
    reveal.addEventListener('click',function(){var open=note.classList.toggle('is-visible');reveal.setAttribute('aria-expanded',String(open));reveal.textContent=open?'Refermer ce petit secret':'Un petit détail à découvrir';});
  }
  /* A second small Easter egg lives in the footer and works by keyboard or touch. */
  document.querySelectorAll('.footer__about').forEach(function(el){
    if(el.querySelector('.klima-secret-trigger'))return;
    var trigger=document.createElement('button');trigger.type='button';trigger.className='klima-secret-trigger';trigger.setAttribute('aria-label','Découvrir un petit secret KLIMA');trigger.textContent='✦';
    var note=document.createElement('span');note.className='klima-secret-note';note.setAttribute('aria-live','polite');note.textContent='Vous avez trouvé le petit secret KLIMA. Offrez les mots qui comptent.';
    trigger.addEventListener('click',function(){var open=note.classList.toggle('is-visible');trigger.setAttribute('aria-expanded',String(open));});
    el.appendChild(trigger);el.appendChild(note);
  });
  document.querySelectorAll('.payment-note').forEach(function(el){el.innerHTML=el.innerHTML.replace(/Livraison offerte sous 2 à 3 jours\.?/i,'Livraison : 2 à 4 jours dans les grandes villes, 3 à 5 jours ailleurs.');});
  document.querySelectorAll('.inline-faq').forEach(function(el){el.innerHTML=el.innerHTML.replace(/La livraison est offerte partout au Maroc sous 2 à 3 jours ouvrés\./i,'La livraison est offerte partout au Maroc : 2 à 4 jours ouvrés dans les grandes villes et 3 à 5 jours ailleurs.');});
})();