/* NYAY SAATHI multi-page navigation.
   Each page is a focused view selected by ?page=...; all views keep the same
   shared header, language controls and footer. */
(()=>{
 "use strict";
 const pages={
  home:{ids:["home","platform-preview"],label:"होम"},
  dashboard:{ids:["case-preview"],label:"Dashboard"},
  fir:{ids:["fir-help"],label:"FIR सहायता"},
  assistant:{ids:["assistant"],label:"AI Legal Assistant"},
  guides:{ids:["guides","jurisdiction-directory","anti-corruption-guide"],label:"कानूनी गाइड"},
  sections:{ids:["section-center"],label:"धारा खोजें"},
  judgments:{ids:["judgment-library"],label:"Court Judgments"},
  library:{ids:["all-india-library"],label:"All India Legal Library"},
  lawyer:{ids:["lawyer-connect"],label:"Lawyer Connect"},
  documents:{ids:["drafts"],label:"Document Generator"}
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
   section.hidden=!allowed.has(section.id);\n   section.style.display=section.hidden?"none":"";
 });
 document.querySelectorAll("main > .notice").forEach(el=>el.hidden=current!=="home";\n   el.style.display=el.hidden?"none":"";
 // Add a persistent way back to the dashboard on every focused page.
 const actions=document.querySelector(".topbar-actions");
 if(actions&&!actions.querySelector("[data-page-home]")){
   const home=document.createElement("a");
   home.className="nav-login";
   home.href="?page=home";
   home.dataset.pageHome="true";
   home.textContent="⌂ Dashboard";
   actions.prepend(home);
 }
 // Convert in-page links into real page URLs. Links to sections on the
 // current page remain native anchors.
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
 // Keep browser back/forward navigation working naturally and start each
 // focused page at its top rather than at a stale scroll position.
 if(!location.hash)window.scrollTo(0,0);
})();