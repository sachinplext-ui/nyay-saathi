/* NYAY SAATHI focused page navigation — robust direct-child section routing. */
(()=>{
 const main=document.querySelector("main");
 if(!main)return;
 const sections=Array.from(main.children).filter(el=>el.tagName==="SECTION"||el.classList.contains("notice"));
 const footer=document.querySelector("footer");
 const getPage=id=>{
  let node=document.getElementById(id);
  if(!node)return null;
  while(node&&node.parentElement!==main)node=node.parentElement;
  return node&&sections.includes(node)?node:null;
 };
 const showPage=id=>{
  const page=id&&id!=="home"?getPage(id):null;
  const home=!page;
  document.body.classList.toggle("page-mode",!home);
  sections.forEach(section=>{section.hidden=!home&&section!==page;});
  if(footer)footer.hidden=!home;
  if(page){
   let back=page.querySelector(":scope > .page-back-link");
   if(!back){
    back=document.createElement("a");
    back.className="page-back-link";
    back.href="#home";
    back.textContent="← होम पर वापस जाएँ";
    page.insertBefore(back,page.firstChild);
   }
  }
  window.scrollTo(0,0);
 };
 const current=()=>decodeURIComponent((location.hash||"#home").slice(1));
 document.addEventListener("click",event=>{
  const link=event.target.closest("a[href^='#']");
  if(!link)return;
  const id=decodeURIComponent(link.getAttribute("href").slice(1));
  if(!id||id==="langToggle"||!getPage(id)&&id!=="home")return;
  event.preventDefault();
  event.stopPropagation();
  if(current()!==id)history.pushState({nyayPage:id},"","#"+id);
  showPage(id);
 },true);
 window.addEventListener("popstate",()=>showPage(current()));
 window.addEventListener("hashchange",()=>showPage(current()));
 showPage(current());
})();
