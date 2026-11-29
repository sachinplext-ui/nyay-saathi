/* NYAY SAATHI focused-page navigation. Use the browser's native click event for both mouse and touch. */
(()=>{
 const main=document.querySelector("main"); if(!main)return;
 const sections=[...main.children].filter(el=>el.tagName==="SECTION"||el.classList.contains("notice"));
 const footer=document.querySelector("footer");
 const getPage=id=>{
  let node=document.getElementById(id);
  if(!node)return null;
  while(node&&node.parentElement!==main)node=node.parentElement;
  return node&&sections.includes(node)?node:null;
 };
 const show=id=>{
  const page=id&&id!=="home"?getPage(id):null;
  document.body.classList.toggle("page-mode",!!page);
  sections.forEach(x=>{x.hidden=!!page&&x!==page;});
  if(footer)footer.hidden=!!page;
  if(page&&!page.querySelector(":scope > .page-back-link")){
   const back=document.createElement("a");
   back.className="page-back-link";
   back.href="#home";
   back.textContent="← होम पर वापस जाएँ";
   page.prepend(back);
  }
  window.scrollTo(0,0);
 };
 const route=id=>{
  if(id==="home"){
   history.pushState({nyayPage:"home"},"","#home");
   show("home");
   return;
  }
  if(!getPage(id))return;
  history.pushState({nyayPage:id},"","#"+id);
  show(id);
 };
 const anchorFrom=e=>{
  const path=typeof e.composedPath==="function"?e.composedPath():[e.target];
  for(const item of path){
   if(item&&item.tagName==="A"&&item.getAttribute("href")?.startsWith("#"))return item;
  }
  return e.target?.closest?.('a[href^="#"]')||null;
 };
 // A single click handler works for mouse, touchscreen taps, keyboard activation,
 // and assistive technology. Avoid competing pointerup/touchend/click handlers.
 document.addEventListener("click",e=>{
  if(e.defaultPrevented||e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
  const a=anchorFrom(e); if(!a)return;
  const id=decodeURIComponent(a.getAttribute("href").slice(1));
  if(!id||id==="langToggle"||(id!=="home"&&!getPage(id)))return;
  e.preventDefault();
  e.stopPropagation();
  route(id);
 },true);
 window.addEventListener("popstate",()=>show(decodeURIComponent(location.hash.slice(1))||"home"));
 window.addEventListener("hashchange",()=>show(decodeURIComponent(location.hash.slice(1))||"home"));
 show(decodeURIComponent(location.hash.slice(1))||"home");
})();