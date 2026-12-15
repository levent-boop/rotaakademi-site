(function(){
  var grid=document.getElementById('esl-grid'); if(!grid) return;
  var q=document.getElementById('esl-q'), clear=document.getElementById('esl-clear'), count=document.getElementById('esl-count'), empty=document.getElementById('esl-empty');
  var tabs=[].slice.call(document.querySelectorAll('.esl-tabs button'));
  var cards=[].slice.call(grid.querySelectorAll('.esma')), group=0;
  function fold(s){return s.toLocaleLowerCase('tr').replace(/[âàä]/g,'a').replace(/[îï]/g,'i').replace(/ı/g,'i').replace(/[ûü]/g,'u').replace(/ö/g,'o').replace(/ç/g,'c').replace(/ş/g,'s').replace(/ğ/g,'g').replace(/[’'`\-\s]/g,'');}
  cards.forEach(function(c){var h=c.querySelector('h3').textContent+' '+c.querySelector('.esma__no').textContent; c._k=fold(h); c._t=fold(c.textContent);});
  function apply(){
    var term=fold(q.value), n=0;
    cards.forEach(function(c){
      var okG=!group||String(group)===c.getAttribute('data-g');
      var okQ=!term||c._k.indexOf(term)>-1||(term.length>2&&c._t.indexOf(term)>-1);
      var show=okG&&okQ; c.hidden=!show; if(show) n++;
    });
    count.textContent=n+' Esma'; empty.hidden=n>0;
  }
  q.addEventListener('input',apply);
  clear.addEventListener('click',function(){q.value='';group=0;tabs.forEach(function(b){b.setAttribute('aria-pressed',b.getAttribute('data-g')==='0'?'true':'false');});apply();q.focus();});
  tabs.forEach(function(b){b.addEventListener('click',function(){group=+b.getAttribute('data-g');tabs.forEach(function(x){x.setAttribute('aria-pressed',x===b?'true':'false');});apply();});});
  function reveal(){var id=location.hash.slice(1); if(!id) return; var el=document.getElementById(id); if(el&&el.hidden){q.value='';group=0;tabs.forEach(function(b){b.setAttribute('aria-pressed',b.getAttribute('data-g')==='0'?'true':'false');});apply();} if(el) el.scrollIntoView();}
  window.addEventListener('hashchange',reveal); reveal();
})();
