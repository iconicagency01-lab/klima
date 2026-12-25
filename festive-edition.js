(function(){
  'use strict';
  /* Holiday touches only: the santa logo, one line of hero text and the scent note. */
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
  var lead=document.querySelector('.hero__content .lead');
  if(lead)lead.textContent=mode==='christmas'?'Pour les fêtes, offrez une bougie qui cache vos mots.':'Commencez l’année avec des mots qui apparaissent à la flamme.';
})();
