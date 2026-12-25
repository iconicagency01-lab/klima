(function(){
  'use strict';
  /* Holiday touches only: the santa logo, the hero title and the scent note. */
  var day=new Intl.DateTimeFormat('en-CA',{timeZone:'Africa/Casablanca',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date());
  var mode=(day>='2026-12-20'&&day<='2026-12-25')?'christmas':(day>='2026-12-26'&&day<='2027-01-01')?'newyear':'off';
  if(mode==='off')return;
  document.body.classList.add(mode==='christmas'?'klima-festive':'klima-newyear');
  if(mode==='christmas'){
    document.querySelectorAll('.logo img').forEach(function(img){
      img.src='https://res.cloudinary.com/bba7rzw5/image/upload/v1796840695/white_fetive_logo.svg';
      img.classList.add('is-festive');
    });
  }
  var title=document.querySelector('.hero__title');
  if(title)title.innerHTML='Un cadeau.<br>Un message.<br><em>Une surprise.</em>';
})();
