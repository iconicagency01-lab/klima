/* One rule for the candle preview, used by the homepage and Le Secret.
   - A word is never cut. 13 letters maximum per word.
   - Lines hold 8 letters; longer words, or crowded messages, are squeezed.
   - The 2nd and 3rd lines have the full width of the jar, so long lines sit there.
   - A long line that has to be 1st or 4th is curved along the jar edge. */
(function(){
  var IDS=['top1Row','top2Row','bottom1Row','bottom2Row'];
  var MAX_WORD=13;
  function words(text){
    return String(text).replace(/[\u0152\u0153]/g,'OE').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toUpperCase().replace(/[^A-Z0-9 ]/g,'').split(' ').filter(Boolean);
  }
  function pack(list,cap){
    var lines=[];
    list.forEach(function(w){
      var l=lines[lines.length-1];
      if(l!==undefined&&(l+' '+w).length<=cap)lines[lines.length-1]=l+' '+w;else lines.push(w);
    });
    return lines;
  }
  window.klimaLayout=function(text){
    var list=words(text),lines=[],cap;
    var tooLong=list.some(function(w){return w.length>MAX_WORD;});
    if(tooLong)list=[].concat.apply([],list.map(function(w){return w.match(/.{1,13}/g);}));
    for(cap=8;cap<=MAX_WORD;cap++){lines=pack(list,cap);if(lines.length<=4)break;}
    if(lines.length>4)lines=lines.slice(0,3).concat(lines.slice(3).join(' '));
    if(lines.length===1&&list.length>1&&lines[0].length<=8){
      var half=Math.ceil(list.length/2);lines=[list.slice(0,half).join(' '),list.slice(half).join(' ')];
    }
    var long=function(l){return l.length>8;};
    var slots=['','','',''],n=lines.length;
    if(n===1)slots[1]=lines[0];
    else if(n===2){slots[1]=lines[0];slots[2]=lines[1];}
    else if(n===3){
      /* start on the 1st or the 2nd line, whichever leaves fewer long lines on the edges */
      var off=(long(lines[0])&&!long(lines[2]))?1:0;
      lines.forEach(function(l,i){slots[i+off]=l;});
    }else if(n===4)slots=lines;
    return {slots:slots,tooLong:tooLong,squeezed:lines.some(long),byHand:lines.filter(long).length>2};
  };
  function beads(str,style){
    return str.split('').map(function(c){
      return c===' '?'<span class="bead bead--ghost"'+style+'>·</span>':'<span class="bead"'+style+'>'+c+'</span>';
    }).join('');
  }
  window.renderBeads=function(text){
    var wax=document.querySelector('.candle-wax');
    var arc=wax.querySelector('.bead-arc');
    if(!arc){arc=document.createElement('div');arc.className='bead-arc';wax.appendChild(arc);}
    arc.innerHTML='';
    var p=window.klimaLayout(text),empty=!words(text).length;
    var curved=p.slots.map(function(l,i){return (i===0||i===3)&&l.length>8;});
    var straight=Math.max.apply(null,p.slots.map(function(l,i){return curved[i]?0:l.length;}));
    var size=straight>8?Math.min(7.4,(80-(straight-1)*0.5)/straight):7.4;
    if(curved[0]||curved[3])size=Math.min(size,5.4);
    var style=size<7.4?' style="width:'+size.toFixed(2)+'cqw;height:'+size.toFixed(2)+'cqw;font-size:'+(size*0.6).toFixed(2)+'cqw"':'';
    IDS.forEach(function(id,i){
      var row=document.getElementById(id);
      row.style.gap=size<7.4?'.5cqw':'';
      row.innerHTML=empty?new Array(9).join('<span class="bead bead--ghost">·</span>'):curved[i]?'':beads(p.slots[i],style);
    });
    [0,3].forEach(function(i){
      if(!curved[i])return;
      var str=p.slots[i],bottom=i===3,radius=41;
      var holder=document.createElement('div');holder.innerHTML=beads(str,style);
      var els=[].slice.call(holder.children);
      els.forEach(function(el){arc.appendChild(el);});
      var ratio=els[0].offsetWidth&&wax.offsetWidth?els[0].offsetWidth/wax.offsetWidth*100:7.6;
      var step=ratio*1.08/radius*180/Math.PI,half=step*(str.length-1)/2;
      els.forEach(function(el,n){
        var turn=bottom?half-n*step:n*step-half,a=((bottom?90:270)+turn)*Math.PI/180;
        el.style.left=(50+radius*Math.cos(a)).toFixed(2)+'%';
        el.style.top=(50+radius*Math.sin(a)).toFixed(2)+'%';
        el.style.transform='translate(-50%,-50%) rotate('+turn.toFixed(1)+'deg)';
      });
    });
  };
  window.klimaTooLongMessage='13 lettres maximum par mot : ajoutez un espace ou raccourcissez-le.';
  window.klimaHelper=function(el,text){
    var p=window.klimaLayout(text);
    el.classList.remove('is-tight','is-error');
    if(p.tooLong){el.textContent=window.klimaTooLongMessage;el.classList.add('is-error','is-tight');}
    else if(p.byHand)el.textContent='Nous ajusterons la disposition et la confirmerons avec vous sur WhatsApp.';
    else if(p.squeezed)el.textContent='Nous resserrons les perles à la main.';
    else el.textContent='Lettres et chiffres uniquement · 32 max';
  };
})();
