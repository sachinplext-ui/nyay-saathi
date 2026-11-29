/* NYAY SAATHI focused-page navigation.
   Each internal section link opens its own page view on mobile and desktop. */
(()=>{
 "use strict";
 const pages={
  home:{ids:["home"]},more:{ids:["platform-preview"]},dashboard:{ids:["case-preview"]},
  fir:{ids:["fir-help"]},assistant:{ids:["assistant"]},
  guides:{ids:["guides","jurisdiction-directory","anti-corruption-guide"]},
  sections:{ids:["section-center"]},judgments:{ids:["judgment-library"]},
  library:{ids:["all-india-library"]},lawyer:{ids:["lawyer-connect"]},
  documents:{ids:["drafts"]}
 };
 const idToPage={
  home:"home","platform-preview":"more","case-preview":"dashboard",
  "fir-help":"fir",assistant:"assistant",guides:"guides",
  "jurisdiction-directory":"guides","anti-corruption-guide":"guides",
  "section-center":"sections","judgment-library":"judgments",
  "all-india-library":"library","lawyer-connect":"lawyer",drafts:"documents"
 };
 const requested=new URLSearchParams(location.search).get("page")||"home";
 const current=Object.prototype.hasOwnProperty.call(pages,requested)?requested:"home";
 const allowed=new Set(pages[current].ids);
 document.body.classList.add("page-mode");
 document.body.dataset.page=current;
 document.querySelectorAll("main > section").forEach(section=>{
  const visible=allowed.has(section.id);
  section.hidden=!visible;
  section.style.display=visible?"":"none";
 });
 document.querySelectorAll("main > .notice").forEach(el=>{
  const visible=current==="home";
  el.hidden=!visible;
  el.style.display=visible?"":"none";
 });
 const actions=document.querySelector(".topbar-actions");
 if(actions&&!actions.querySelector("[data-page-home]")){
  const home=document.createElement("a");
  home.className="nav-login";home.href="?page=home";
  home.dataset.pageHome="true";home.textContent="⌂ Dashboard";
  home.setAttribute("aria-label","Dashboard home");actions.prepend(home);
 }
 document.addEventListener("click",event=>{
  const link=event.target&&event.target.closest?event.target.closest('a[href^="#"]'):null;
  if(!link||event.defaultPrevented)return;
  const raw=link.getAttribute("href").slice(1);
  if(!raw||raw==="langToggle")return;
  let id;try{id=decodeURIComponent(raw)}catch(_){return}
  if(!document.getElementById(id))return;
  const next=idToPage[id];
  if(next&&next!==current){
   event.preventDefault();event.stopImmediatePropagation();
   location.assign("?page="+encodeURIComponent(next));return;
  }
  if(next===current){
   event.preventDefault();event.stopImmediatePropagation();
   window.scrollTo({top:0,behavior:"auto"});
  }
 },true);
 if(!location.hash)window.scrollTo(0,0);
})();