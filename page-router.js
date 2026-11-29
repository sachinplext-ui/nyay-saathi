/* NYAY SAATHI multi-page navigation.
   Rewrite internal section links to real page URLs at startup. Native links
   provide reliable one-tap navigation on mobile, desktop and keyboard. */
(()=>{
 "use strict";
 const pages={
  home:["home","platform-preview"],
  dashboard:["case-preview"],
  fir:["fir-help"],
  assistant:["assistant"],
  guides:["guides","jurisdiction-directory","anti-corruption-guide"],
  sections:["section-center"],
  judgments:["judgment-library"],
  library:["all-india-library"],
  lawyer:["lawyer-connect"],
  documents:["drafts"]
 };
 const idToPage={};
 Object.entries(pages).forEach(([page,ids])=>ids.forEach(id=>idToPage[id]=page));
 const params=new URLSearchParams(location.search);
 const requested=params.get("page")||"home";
 const current=pages[requested]?requested:"home";
 const allowed=new Set(pages[current]);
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
 // Convert every internal section link to a normal URL before the user taps.
 document.querySelectorAll('a[href^="#"]').forEach(link=>{
  const id=decodeURIComponent(link.getAttribute("href").slice(1));
  if(!id||id==="langToggle")return;
  const page=idToPage[id];
  if(page)link.setAttribute("href","?page="+encodeURIComponent(page));
 });
 const actions=document.querySelector(".topbar-actions");
 if(actions&&!actions.querySelector("[data-page-home]")){
  const home=document.createElement("a");
  home.className="nav-login";
  home.href="?page=home";
  home.dataset.pageHome="true";
  home.textContent="⌂ Home";
  actions.prepend(home);
 }
 if(!location.hash)window.scrollTo(0,0);
})();