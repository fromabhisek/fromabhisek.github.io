/* Shared header and footer. Edit the links here once; every page picks them up. */
(function(){
  var links=[['research.html','Research'],['experience.html','Experience'],['education.html','Education'],['events.html','Events'],['contact.html','Contact']];
  var here=location.pathname.split('/').pop()||'index.html';
  var nav=links.map(function(l){return '<a href="'+l[0]+'"'+(l[0]===here?' aria-current="page"':'')+'>'+l[1]+'</a>'}).join('');
  var s=document.currentScript, kind=s&&s.getAttribute('data-part');
  if(kind==='header') document.write('<header><div class="wrap"><a class="brand" href="index.html">Abhisek Kar</a><nav aria-label="Main">'+nav+'</nav></div></header>');
  if(kind==='footer') document.write('<footer><div class="wrap">&copy; 2026 Abhisek Kar</div></footer>');
})();
