(function(){
  'use strict';
  var parts=new Intl.DateTimeFormat('en-CA',{timeZone:'Africa/Casablanca',year:'numeric',month:'numeric',day:'numeric'}).formatToParts(new Date());\n  var dateParts={};parts.forEach(function(p){if(p.type!=='literal')dateParts[p.type]=Number(p.value);});\n  var y=dateParts.year,m=dateParts.month-1,d=dateParts.day;
  var mode=(y===2026&&m===11&&d>=20&&d<=25)?'christmas':((y===2026&&m===11&&d>=26)||(y===2027&&m===0&&d<=1))?'newyear':'off';
  if(mode==='off')return;
  var body=document.body;
  body.classList.add(mode==='christmas'?'klima-festive':'klima-newyear');
  var festiveLogo='https://res.cloudinary.com/bba7rzw5/image/upload/v1796840695/white_fetive_logo.svg';
  var productPhoto='https://res.cloudinary.com/bba7rzw5/image/upload/v1796821859/festive_product_image.jpg';
  var heroPhoto='https://res.cloudinary.com/bba7rzw5/image/upload/v1797782247/Luxury_Burgundy_Christmas_Product_Display.png';
  document.querySelectorAll('.logo img').forEach(function(img){img.src=festiveLogo;img.alt='KLIMA — édition festive';});
  var bar=document.createElement('div');bar.id='klima-campaign-bar';
  bar.textContent=mode==='christmas'?'L’édition festive KLIMA · Cannelle & vanille · Emballage spécial fêtes':'L’édition de fin d’année KLIMA · Cannelle & vanille';
  body.insertBefore(bar,body.firstChild);
  if(mode==='christmas'){
    var hero=document.querySelector('.hero');
    if(hero){
      var bg=hero.querySelector('.hero__bg');if(bg){bg.src=heroPhoto;bg.alt='Édition festive KLIMA — bougies et présentation de Noël';}
      var title=hero.querySelector('.hero__title');if(title)title.innerHTML='Un cadeau.<br>Un message.<br><em>Une surprise.</em>';
      var lead=hero.querySelector('.hero__content .lead');if(lead)lead.textContent='Pour les fêtes, offrez une bougie KLIMA et laissez les mots apparaître au fil de la flamme.';
      var actions=hero.querySelector('.hero__actions');
      if(actions){var links=actions.querySelectorAll('a');if(links[0])links[0].textContent='Découvrir l’édition festive';if(links[0])links[0].href='collection.html';if(links[1])links[1].textContent='Voir tous les messages';}
    }
  }else{
    var hero2=document.querySelector('.hero');
    if(hero2){var title2=hero2.querySelector('.hero__title');if(title2)title2.innerHTML='Une nouvelle année.<br>Des mots à <em>offrir.</em>';var lead2=hero2.querySelector('.hero__content .lead');if(lead2)lead2.textContent='Commencez l’année avec un message qui ne ressemble à aucun autre.';}
  }
  var subtitle=document.querySelector('.scent-subtitle');
  if(subtitle)subtitle.textContent='Édition festive · Cannelle & vanille · Emballage spécial fêtes.';
  var mention=document.querySelector('.scent-mention');
  if(mention)mention.textContent='Édition festive : une fragrance chaleureuse de cannelle & vanille.';
  var scentBlock=document.querySelector('.scent-block');
  if(scentBlock)scentBlock.innerHTML='<strong>Fragrance de l’édition festive.</strong> Cannelle & vanille — un accord chaleureux imaginé spécialement pour les fêtes.';
  var productImage=document.getElementById('productImage');
  if(productImage&&productImage.parentElement&&!productImage.parentElement.querySelector('.klima-seasonal-gallery')){
    var extra=document.createElement('img');extra.className='klima-seasonal-gallery';extra.src=productPhoto;extra.alt='Présentation de la bougie KLIMA dans son emballage festif';extra.loading='lazy';productImage.insertAdjacentElement('afterend',extra);
  }
  var grid=document.querySelector('.collection__grid');
  if(grid&&!document.querySelector('.klima-seasonal-intro')){
    var intro=document.createElement('section');intro.className='klima-seasonal-intro';
    intro.innerHTML='<div class="klima-seasonal-intro__copy"><span class="klima-seasonal-intro__eyebrow">L’édition festive KLIMA</span><h2>Vos messages, habillés pour les fêtes.</h2><p>Toutes vos bougies préférées, réunies autour d’une fragrance exclusive de cannelle & vanille et d’un emballage spécial fêtes. Chaque bougie conserve son propre message caché.</p></div><img src="'+productPhoto+'" alt="Bougie KLIMA et emballage de l’édition festive" loading="lazy">';
    grid.parentElement.insertBefore(intro,grid);
  }
  document.querySelectorAll('.payment-note').forEach(function(el){el.innerHTML=el.innerHTML.replace(/Livraison offerte sous 2 à 3 jours\.?/i,'Livraison : 2 à 4 jours dans les grandes villes, 3 à 5 jours ailleurs.');});
  document.querySelectorAll('.inline-faq').forEach(function(el){el.innerHTML=el.innerHTML.replace(/La livraison est offerte partout au Maroc sous 2 à 3 jours ouvrés\./i,'La livraison est offerte partout au Maroc : 2 à 4 jours ouvrés dans les grandes villes et 3 à 5 jours ailleurs.');});
})();