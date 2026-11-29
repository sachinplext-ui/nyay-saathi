/* NYAY SAATHI focused page navigation. Internal feature links open a single-section page. */
(()=>{
 const main=document.querySelector("main");
 if(!main)return;
 const topSections=[...main.children].filter(el=>el.tagName==="SECTION"||el.classList.contains("notice"));
 const footer=document.querySelector("footer");
 const findPage=id=>{
  const target=document.getElementById(id);
  return target?target.closest("main > section, main > .notice"):null;
 };
 const route=id=>{
  const page=id&&id!=="home"?findPage(id):null;
  const isHome=!page;
  document.body.classList.toggle("page-mode",!isHome);
  topSections.forEach(section=>{section.hidden=!isHome&&section!==page;});
  if(footer)footer.hidden=!isHome;
  if(!isHome){
   let back=page.querySelector(":scope > .page-back-link");
   if(!back){
    back=document.createElement("a");
    back.className="page-back-link";
    back.href="#home";
    back.textContent="← होम पर वापस जाएँ";
    page.insertBefore(back,page.firstChild);
   }
  }
  window.scrollTo({top:0,behavior:"auto"});
 };
 document.addEventListener("click",event=>{
  const link=event.target.closest('a[href^="#"]');
  if(!link)return;
  const id=decodeURIComponent(link.getAttribute("href").slice(1));
  if(!id||id==="langToggle"||!findPage(id)&&id!=="home")return;
  event.preventDefault();
  event.stopImmediatePropagation();
  history.pushState({nyayPage:id},"","#"+id);
  route(id);
 },true);
 window.addEventListener("popstate",()=>route(decodeURIComponent(location.hash.slice(1))));
 window.addEventListener("hashchange",()=>route(decodeURIComponent(location.hash.slice(1))));
 route(decodeURIComponent(location.hash.slice(1)));
})();
