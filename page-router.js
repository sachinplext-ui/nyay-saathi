/* NYAY SAATHI in-page navigation.
   Keep normal browser anchor navigation so touch, mouse, keyboard and mobile
   browsers all scroll to the linked section consistently. */
(()=>{
 "use strict";
 // Clear any focused-page state left by an earlier router version.
 document.body.classList.remove("page-mode");
 document.querySelectorAll("main > section, main > .notice, footer").forEach(el=>{
   if(el.hidden) el.hidden=false;
 });
 // Native href="#section-id" navigation performs the actual scroll.
 // Add a small focus aid after the browser has followed an internal link.
 document.addEventListener("click",event=>{
   const link=event.target?.closest?.('a[href^="#"]');
   if(!link || event.defaultPrevented) return;
   const id=decodeURIComponent(link.getAttribute("href").slice(1));
   if(!id || id==="langToggle") return;
   const target=document.getElementById(id);
   if(!target) return;
   target.setAttribute("tabindex","-1");
   // Do not preventDefault: the browser's native hash navigation is reliable
   // on mobile and preserves normal scrolling through the full page.
   requestAnimationFrame(()=>target.focus({preventScroll:true}));
 },false);
})();