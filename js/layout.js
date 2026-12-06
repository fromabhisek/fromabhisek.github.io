/* Shared header and footer. Edit the links here once; every page picks them up. */
(function(){
  var links=[['research.html','Research'],['background.html','Background'],['events.html','Events'],['contact.html','Contact']];
  var here=location.pathname.split('/').pop()||'index.html';
  var nav=links.map(function(l){return '<a href="'+l[0]+'"'+(l[0]===here?' aria-current="page"':'')+'>'+l[1]+'</a>'}).join('');
  var s=document.currentScript, kind=s&&s.getAttribute('data-part');
  if(kind==='header') document.write('<header><div class="wrap"><a class="brand" href="index.html">Abhisek Kar</a><nav aria-label="Main">'+nav+'</nav></div></header>');
  var social=[
    ['LinkedIn','https://www.linkedin.com/in/fromabhisek/','<path d="M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.34V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z"/>'],
    ['GitHub','https://github.com/fromabhisek','<path d="M12 .3a12 12 0 0 0-3.8 23.38c.6.12.83-.26.83-.57v-2c-3.34.72-4.04-1.61-4.04-1.61-.55-1.39-1.34-1.76-1.34-1.76-1.08-.74.09-.73.09-.73 1.2.09 1.83 1.24 1.83 1.24 1.07 1.83 2.8 1.3 3.49 1 .1-.78.42-1.3.76-1.6-2.67-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.14-.3-.54-1.52.1-3.18 0 0 1-.32 3.3 1.23a11.5 11.5 0 0 1 6 0c2.28-1.55 3.29-1.23 3.29-1.23.64 1.66.24 2.88.12 3.18a4.65 4.65 0 0 1 1.23 3.22c0 4.61-2.8 5.63-5.48 5.92.42.36.81 1.1.81 2.22v3.29c0 .32.22.7.83.57A12 12 0 0 0 12 .3z"/>'],
    ['ORCID','https://orcid.org/0009-0009-0570-5900','<path d="M12 0C5.37 0 0 5.37 0 12s5.37 12 12 12 12-5.37 12-12S18.63 0 12 0zM7.37 4.38c.53 0 .95.43.95.95s-.42.95-.95.95a.95.95 0 0 1-.95-.95c0-.52.42-.95.95-.95zm-.72 3.04h1.44v10.04H6.65V7.42zm3.56 0h3.9c3.71 0 5.34 2.65 5.34 5.03 0 2.58-2.02 5.03-5.33 5.03h-3.91V7.42zm1.44 1.3v7.44h2.3c3.27 0 4.02-2.48 4.02-3.72 0-2.02-1.28-3.72-4.1-3.72h-2.22z"/>'],
    ['OpenReview','https://openreview.net/profile?id=%7EAbhisek_Kar2','<rect x="2.5" y="2.5" width="19" height="19" rx="4" fill="none" stroke="currentColor" stroke-width="2"/><text x="12" y="16" text-anchor="middle" font-family="Inter,Arial,sans-serif" font-size="9.5" font-weight="700">OR</text>'],
    ['Hugging Face','https://huggingface.co/fromabhisek','<circle cx="12" cy="12" r="9.5" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="8.8" cy="10" r="1.3"/><circle cx="15.2" cy="10" r="1.3"/><path d="M7.8 14c1 2.2 2.4 3 4.2 3s3.2-.8 4.2-3" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>'],
    ['X (Twitter)','https://x.com/fromabhisek','<path d="M18.24 2.25h3.31l-7.23 8.26 8.5 11.24h-6.66l-5.21-6.82-5.97 6.82H1.68l7.73-8.84L1.25 2.25h6.83l4.71 6.23 5.45-6.23zm-1.16 17.52h1.83L7.08 4.13H5.12l11.96 15.64z"/>'],
    ['Google Scholar','','<path d="M12 3 1 9l11 6 9-4.91V17h2V9L12 3zM5 13.18v4L12 21l7-3.82v-4L12 17l-7-3.82z"/>']
  ].map(function(i){
    var svg='<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true">'+i[2]+'</svg>';
    /* No URL yet: show the icon greyed out and not clickable. Put the link in i[1] to enable it. */
    return i[1]?'<a href="'+i[1]+'" aria-label="'+i[0]+'" rel="me noopener">'+svg+'</a>':'<span class="off" title="'+i[0]+' (coming soon)" role="img" aria-label="'+i[0]+', coming soon">'+svg+'</span>';
  }).join('');
  if(kind==='footer') document.write('<footer><div class="wrap foot"><span>&copy; 2026 Abhisek Kar</span><div class="social">'+social+'</div></div></footer>');
})();
