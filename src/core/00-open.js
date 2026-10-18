(function(){
"use strict";
document.documentElement.lang="en-GB";
/* Views are kept between tab switches. VGEN counts anything that could change what a view shows:
   any interaction except a plain tab click, Back and Forward, resizing, and a saved setting that
   changes. Registered first, so no other listener can stop it. */
let VGEN=0,VSWITCH=false;const VDRAWN={},VNOKEEP=new Set(["quiz","classroom","steps"]);
{const bump=e=>{const t=e&&e.target;if(e&&(e.type==="click"||e.type==="pointerup")&&t&&t.closest&&t.closest(".tab[data-view],#home-btn,[data-s9nav],#s9-mb"))return;VGEN++};
 ["click","pointerup","input","change","keydown"].forEach(t=>window.addEventListener(t,bump,true));
 ["popstate","hashchange","resize"].forEach(t=>window.addEventListener(t,bump))}

