/* Every external link on the site, in one place. Edit a URL here and it updates everywhere.
   - In HTML, write <a data-link="cnerg">text</a>; this file fills in href, target and rel.
   - In JS, read window.SITE_LINKS.cnerg.
   - Page links (home, pages) feed the header and the nav in js/layout.js.
   - An empty string means "no link yet": the footer shows the icon greyed out.
   Load this file before js/layout.js on every page. */
(function(){
var L=window.SITE_LINKS={
  /* My profiles (footer icons, contact page) */
  linkedin:'https://www.linkedin.com/in/fromabhisek/',
  github:'https://github.com/fromabhisek',
  orcid:'https://orcid.org/0009-0009-0570-5900',
  openreview:'https://openreview.net/profile?id=%7EAbhisek_Kar2',
  huggingface:'https://huggingface.co/fromabhisek',
  x:'https://x.com/fromabhisek',
  scholar:'',                      /* Google Scholar: add the URL when the profile exists */
  email:'mailto:karabhisek16@gmail.com',

  /* Which profiles show as footer icons, in the order the icons are defined in js/layout.js.
     Add a key here to show its icon (e.g. 'openreview'); remove it to hide the icon but keep the link above. */
  footer:['linkedin','github','orcid','huggingface','x','scholar'],

  /* People and organisations */
  cnerg:'https://cnerg-iitkgp.github.io/',
  animesh:'https://cse.iitkgp.ac.in/~animeshm/',
  iitkgp:'https://www.iitkgp.ac.in/',
  gcekjr:'https://www.gcekjr.ac.in/',
  bimbox:'https://bimbox.ai',
  anrf:'https://anrf.gov.in/',

  /* Pages of this site (header nav, brand link). Add a page here and it appears in the nav. */
  home:'index.html',
  pages:[['research.html','Research'],['background.html','Background'],['events.html','Events'],['contact.html','Contact']]
};
var profiles={linkedin:1,github:1,orcid:1,openreview:1,huggingface:1,x:1};
function apply(){
  document.querySelectorAll('[data-link]').forEach(function(a){
    var k=a.getAttribute('data-link'), u=L[k];
    if(!u){return}
    a.setAttribute('href',u);
    if(/^https?:/.test(u)){a.setAttribute('target','_blank');a.setAttribute('rel',(profiles[k]?'me ':'')+'noopener')}
  });
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',apply);else apply();
})();
