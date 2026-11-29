/* NYAY SAATHI multi-page navigation.
   Each page is a focused view selected by ?page=...; all views keep the same
   shared header, language controls and footer. */
(()=>{
 "use strict";
 const pages={
  home:{ids:["home","platform-preview"]},
  dashboard:{ids:["case-preview"]},
  fir:{ids:["fir-help"]},
  assistant:{ids:["assistant"]},
  guides:{ids:["guides","jurisdiction-directory","anti-corruption-guide"]},
  sections:{ids:["section-center"]},
  judgments:{ids:["judgment-library"]},
  library:{ids:["all-india-library"]},
  lawyer:{ids:["lawyer-connect"]},
  documents:{ids:["drafts"]}
 };
 const idToPage={
  home:"home","platform-preview":"home","case-preview":"dashboard",
  "fir-help":"fir","assistant":"assistant","guides":"guides",
  "jurisdiction-directory":"guides","anti-corruption-guide":"guides",
  "section-center":"sections","judgment-library":"judgments",
  "all-india-library":"library","lawyer-connect":"lawyer","drafts":"documents"
 };
 const params=new URLSearchParams(location.search);
 const requested=params.get("page")||"home";
 const current=pages[requested]?requested:"home";
 const allowed=new Set(pages[current].ids);
 document.body.classList.add("page-mode");
 document.body.dataset.page=current;
 document.querySelectorAll("main > section").forEach(section=>{
   section.hidden=!allowed.has(section.id);
   section.style.display=section.hidden?"none":"";
 });
 document.querySelectorAll("main > .notice").forEach(el=>{
   el.hidden=current!=="home";
   el.style.display=el.hidden?"none":"";
 });
 const actions=document.querySelector(".topbar-actions");
 if(actions&&!actions.querySelector("[data-page-home]")){
   const home=document.createElement("a");
   home.className="nav-login";
   home.href="?page=home";
   home.dataset.pageHome="true";
   home.textContent="⌂ Dashboard";
   actions.prepend(home);
 }
 document.addEventListener("click",event=>{
   const link=event.target?.closest?.('a[href^="#"]');
   if(!link||event.defaultPrevented)return;
   const id=decodeURIComponent(link.getAttribute("href").slice(1));
   if(!id||id==="langToggle")return;
   const target=document.getElementById(id);
   if(!target)return;
   const next=idToPage[id];
   if(next&&next!==current){
     event.preventDefault();
     location.href="?page="+encodeURIComponent(next);
     return;
   }
   target.setAttribute("tabindex","-1");
   requestAnimationFrame(()=>target.focus({preventScroll:true}));
 },false);
 if(!location.hash)window.scrollTo(0,0);
})();