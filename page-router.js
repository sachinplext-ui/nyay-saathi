/* NYAY SAATHI focused page navigation. Feature links open one section as a second-page view. */
(()=>{
 const main=document.querySelector("main");
 if(!main)return;
 const topSections=[...main.children].filter(el=>el.tagName==="SECTION"||el.classList.contains("notice"));
 const footer=document.querySelector("footer");
 const header=document.querySelector(".topbar");
 const route=()=>{
  const id=decodeURIComponent(location.hash.slice(1));
  const target=id?document.getElementById(id):null;
  const page=target?target.closest("main > section, main > .notice"):null;
  const isHome=!id||id==="home"||!page;
  document.body.classList.toggle("page-mode",!isHome);
  topSections.forEach(section=>{section.hidden=!isHome&&section!==page;});
  if(footer)footer.hidden=!isHome;
  if(!isHome&&page){
   let back=page.querySelector(":scope > .page-back-link");
   if(!back){
    back=document.createElement("a");back.className="page-back-link";back.href="#home";
    back.textContent="← होम पर वापस जाएँ";
    page.insertBefore(back,page.firstChild);
   }
   window.scrollTo({top:0,behavior:"instant"});
  }
 };
 document.addEventListener("click",event=>{
  const link=event.target.closest('a[href^="#"]');
  if(!link)return;
  const id=link.getAttribute("href").slice(1);
  if(!id||id==="langToggle")return;
  if(location.hash==="#"+id){route();}
 });
 window.addEventListener("hashchange",route);
 window.addEventListener("DOMContentLoaded",route,{once:true});
 route();
})();
