/* Shared header and footer. Links come from js/links.js; edit them there. */
(function(){
  var L=window.SITE_LINKS||{};
  var links=L.pages||[];
  var here=location.pathname.split('/').pop()||'index.html';
  var nav=links.map(function(l){return '<a href="'+l[0]+'"'+(l[0]===here?' aria-current="page"':'')+'>'+l[1]+'</a>'}).join('');
  var s=document.currentScript, kind=s&&s.getAttribute('data-part');
  if(kind==='header') document.write('<header><div class="wrap"><a class="brand" href="'+(L.home||'index.html')+'">Abhisek Kar<small>@fromabhisek</small></a><div class="hdr-right"><nav id="site-nav" aria-label="Main">'+nav+'</nav><button class="theme-btn" type="button" aria-label="Switch to dark theme"><svg class="i-moon" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.5 14.2A8.5 8.5 0 0 1 9.8 3.5a8.5 8.5 0 1 0 10.7 10.7z"/></svg><svg class="i-sun" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4"/></svg></button></div><button class="menu-btn" type="button" aria-label="Menu" aria-expanded="false" aria-controls="site-nav"><span></span><span></span><span></span></button></div></header>');
  if(kind==='header') (function(){
    /* light/dark toggle: remembers the choice; follows the system setting until one is made */
    var root=document.documentElement, btn=document.querySelector('.theme-btn');
    function apply(t,save){
      root.setAttribute('data-theme',t);
      btn.setAttribute('aria-label',t==='dark'?'Switch to light theme':'Switch to dark theme');
      if(save){try{localStorage.setItem('theme',t)}catch(e){}}
    }
    apply(root.getAttribute('data-theme')||'light',false);
    btn.addEventListener('click',function(){
      var next=root.getAttribute('data-theme')==='dark'?'light':'dark';
      var still=matchMedia('(prefers-reduced-motion: reduce)').matches;
      if(still){apply(next,true);return}
      if(document.startViewTransition){
        /* diagonal wipe: the new theme sweeps in from the top-left corner (View Transitions API) */
        var w=innerWidth, h=innerHeight, lean=h*0.7;
        var vt=document.startViewTransition(function(){apply(next,true)});
        setTimeout(function(){if(root.getAttribute('data-theme')!==next)apply(next,true)},1500); /* safety net if the browser never runs the transition */
        vt.ready.then(function(){
          root.animate(
            {clipPath:[
              'polygon(0px 0px, 0px 0px, '+(-lean)+'px '+h+'px, 0px '+h+'px)',
              'polygon(0px 0px, '+(w+lean)+'px 0px, '+w+'px '+h+'px, 0px '+h+'px)'
            ]},
            {duration:750,easing:'cubic-bezier(.65,0,.35,1)',pseudoElement:'::view-transition-new(root)'}
          );
        });
      }else{
        /* fallback: cross-fade the colours */
        root.classList.add('theme-anim');
        apply(next,true);
        setTimeout(function(){root.classList.remove('theme-anim')},400);
      }
    });
    var mq=matchMedia('(prefers-color-scheme: dark)');
    mq.addEventListener('change',function(e){var saved;try{saved=localStorage.getItem('theme')}catch(x){}if(!saved)apply(e.matches?'dark':'light',false)});
  })();
  if(kind==='header') (function(){
    /* hamburger: opens the nav as a dropdown on small screens */
    var header=document.querySelector('header'), btn=header.querySelector('.menu-btn');
    function set(open){header.classList.toggle('open',open);btn.setAttribute('aria-expanded',open);btn.setAttribute('aria-label',open?'Close menu':'Menu')}
    btn.addEventListener('click',function(){set(!header.classList.contains('open'))});
    header.addEventListener('click',function(e){if(e.target.closest('nav a'))set(false)});
    document.addEventListener('keydown',function(e){if(e.key==='Escape'&&header.classList.contains('open')){set(false);btn.focus()}});
    document.addEventListener('click',function(e){if(!header.contains(e.target))set(false)});
    matchMedia('(min-width:701px)').addEventListener('change',function(e){if(e.matches)set(false)});
  })();
  /* Hugging Face "hugging face" emoji, drawn single-colour: face with cut-out features and two open hands.
     Coordinates are in the emoji's own 1000-unit space; the outer transform fits it into the 24x24 icon box. */
  function hugFace(){
    function hand(pad){
      var f=30+2*pad, t=44+2*pad;
      return '<ellipse cx="432" cy="592" rx="'+(60+pad)+'" ry="'+(70+pad)+'" transform="rotate(-25 432 592)"/>'
        +'<path d="M430 505L450 538" stroke-width="'+t+'"/>'
        +'<path d="M402 545L336 504M396 570L304 535M398 596L314 600" stroke-width="'+f+'"/>';
    }
    function hands(pad,paint){
      var g='fill="'+paint+'" stroke="'+paint+'" stroke-linecap="round" stroke-linejoin="round"';
      return '<g '+g+'>'+hand(pad)+'</g><g '+g+' transform="translate(1062 0) scale(-1 1)">'+hand(pad)+'</g>';
    }
    return '<defs><mask id="hf-mask" maskUnits="userSpaceOnUse" x="0" y="0" width="1062" height="830"><rect width="1062" height="830" fill="#fff"/>'
      +'<g fill="none" stroke="#000" stroke-linecap="round" stroke-width="22"><path d="M400 352A44 44 0 0 1 488 352M574 352A44 44 0 0 1 662 352"/><path d="M443 414Q531 545 619 414" stroke-width="20"/></g>'
      +'<g fill="#000"><circle cx="376" cy="407" r="28"/><circle cx="686" cy="407" r="28"/></g>'
      +hands(13,'#000')+'</mask></defs>'
      +'<g transform="translate(12 11) scale(.0383) translate(-531 -415)"><circle cx="531" cy="415" r="248" mask="url(#hf-mask)"/>'+hands(0,'currentColor')+'</g>';
  }
  var social=[
    ['LinkedIn',L.linkedin,'<path d="M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.34V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z"/>','linkedin'],
    ['GitHub',L.github,'<path d="M12 .3a12 12 0 0 0-3.8 23.38c.6.12.83-.26.83-.57v-2c-3.34.72-4.04-1.61-4.04-1.61-.55-1.39-1.34-1.76-1.34-1.76-1.08-.74.09-.73.09-.73 1.2.09 1.83 1.24 1.83 1.24 1.07 1.83 2.8 1.3 3.49 1 .1-.78.42-1.3.76-1.6-2.67-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.14-.3-.54-1.52.1-3.18 0 0 1-.32 3.3 1.23a11.5 11.5 0 0 1 6 0c2.28-1.55 3.29-1.23 3.29-1.23.64 1.66.24 2.88.12 3.18a4.65 4.65 0 0 1 1.23 3.22c0 4.61-2.8 5.63-5.48 5.92.42.36.81 1.1.81 2.22v3.29c0 .32.22.7.83.57A12 12 0 0 0 12 .3z"/>','github'],
    ['ORCID',L.orcid,'<path d="M12 0C5.37 0 0 5.37 0 12s5.37 12 12 12 12-5.37 12-12S18.63 0 12 0zM7.37 4.38c.53 0 .95.43.95.95s-.42.95-.95.95a.95.95 0 0 1-.95-.95c0-.52.42-.95.95-.95zm-.72 3.04h1.44v10.04H6.65V7.42zm3.56 0h3.9c3.71 0 5.34 2.65 5.34 5.03 0 2.58-2.02 5.03-5.33 5.03h-3.91V7.42zm1.44 1.3v7.44h2.3c3.27 0 4.02-2.48 4.02-3.72 0-2.02-1.28-3.72-4.1-3.72h-2.22z"/>','orcid'],
    ['OpenReview',L.openreview,'<rect x="2.5" y="2.5" width="19" height="19" rx="4" fill="none" stroke="currentColor" stroke-width="2"/><text x="12" y="16" text-anchor="middle" font-family="Inter,Arial,sans-serif" font-size="9.5" font-weight="700">OR</text>','openreview'],
    ['Hugging Face',L.huggingface,hugFace(),'huggingface'],
    ['X (Twitter)',L.x,'<path d="M18.24 2.25h3.31l-7.23 8.26 8.5 11.24h-6.66l-5.21-6.82-5.97 6.82H1.68l7.73-8.84L1.25 2.25h6.83l4.71 6.23 5.45-6.23zm-1.16 17.52h1.83L7.08 4.13H5.12l11.96 15.64z"/>','x'],
    ['Google Scholar',L.scholar,'<path d="M12 3 1 9l11 6 9-4.91V17h2V9L12 3zM5 13.18v4L12 21l7-3.82v-4L12 17l-7-3.82z"/>','scholar']
  ].filter(function(i){return (L.footer||[]).indexOf(i[3])>-1}).map(function(i){
    var svg='<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor" aria-hidden="true">'+i[2]+'</svg>';
    /* No URL yet: show the icon greyed out and not clickable. Put the link in i[1] to enable it. */
    return i[1]?'<a href="'+i[1]+'" aria-label="'+i[0]+'" data-tip="'+i[0]+'" target="_blank" rel="me noopener">'+svg+'</a>':'<span class="off" data-tip="'+i[0]+' (coming soon)" role="img" aria-label="'+i[0]+', coming soon">'+svg+'</span>';
  }).join('');
  if(kind==='footer') document.write('<footer><div class="wrap foot"><div class="social">'+social+'</div></div></footer>');
  if(kind==='footer') (function(){
    /* tooltip above each footer icon: one shared element that follows the hovered or focused icon */
    var bar=document.querySelector('.social'), tip=document.createElement('span');
    tip.className='tip';tip.setAttribute('aria-hidden','true');bar.appendChild(tip);
    function place(el){
      var b=bar.getBoundingClientRect(), r=el.getBoundingClientRect();
      tip.textContent=el.getAttribute('data-tip');
      tip.style.left=(r.left+r.width/2-b.left-bar.clientLeft)+'px';
      tip.classList.add('show');
    }
    function item(t){return t.closest&&t.closest('[data-tip]')}
    bar.addEventListener('pointerover',function(e){var el=item(e.target);if(el&&e.pointerType!=='touch')place(el)});
    bar.addEventListener('pointermove',function(e){var el=item(e.target);if(el&&e.pointerType!=='touch')place(el)});
    bar.addEventListener('pointerleave',function(){tip.classList.remove('show')});
    bar.addEventListener('focusin',function(e){var el=item(e.target);if(el)place(el)});
    bar.addEventListener('focusout',function(){tip.classList.remove('show')});
  })();
})();
