/* NYAY SAATHI Section Information Center.
   Educational starter set only; verified official statute text takes precedence. */
(()=>{
 const input=document.getElementById("sectionSearch"),button=document.getElementById("sectionSearchBtn"),results=document.getElementById("sectionResults");
 if(!input||!button||!results)return;
 const sources={
  ipc:"https://www.indiacode.nic.in/bitstream/123456789/4219/1/THE-INDIAN-PENAL-CODE-1860.pdf",
  bns:"https://www.indiacode.nic.in/bitstream/123456789/20062/1/a2023-45.pdf",
  map:"https://www.ncrb.mha.gov.in/uploads/SankalanPortal/SectionTableBNS.html"
 };
 const records=[
  {law:"ipc",number:"IPC 498A",title:"पति या पति के रिश्तेदार द्वारा महिला के साथ क्रूरता",en:"Husband or relative of husband subjecting a woman to cruelty",keys:["498a","498 a","क्रूरता","दहेज उत्पीड़न","cruelty"],meaning:"यह प्रावधान पति या पति के रिश्तेदार द्वारा महिला के साथ कानूनी अर्थ में क्रूरता करने से संबंधित था। “क्रूरता” में ऐसा जानबूझकर आचरण शामिल था जिससे गंभीर चोट/स्वास्थ्य को खतरा हो, या गैरकानूनी संपत्ति/मूल्यवान सुरक्षा की मांग पूरी कराने के लिए उत्पीड़न हो।",punishment:"अधिकतम 3 वर्ष का कारावास और जुर्माना।",successor:"BNS 85 (अपराध और सजा) तथा BNS 86 (क्रूरता की परिभाषा)।",caution:"पुरानी IPC धारा; घटना की तारीख और बचत/संक्रमण प्रावधान जाँचना जरूरी।",source:sources.ipc},
  {law:"ipc",number:"IPC 506",title:"आपराधिक धमकी के लिए सजा",en:"Punishment for criminal intimidation",keys:["506","धमकी","criminal intimidation","जान से मारने की धमकी"],meaning:"यह IPC धारा 503 में परिभाषित आपराधिक धमकी के लिए सजा बताती थी। सामान्य रूप से व्यक्ति, प्रतिष्ठा या संपत्ति को नुकसान की धमकी के साथ डर पैदा करने या किसी को ऐसा काम करने/न करने के लिए मजबूर करने का आशय महत्वपूर्ण होता है।",punishment:"सामान्य स्थिति में अधिकतम 2 वर्ष, जुर्माना या दोनों। मृत्यु, गंभीर चोट आदि जैसी निर्दिष्ट गंभीर धमकियों के लिए अधिकतम 7 वर्ष, जुर्माना या दोनों हो सकते थे।",successor:"BNS 351(2) सामान्य दंड और 351(3) निर्दिष्ट गंभीर धमकियों के लिए।",caution:"केवल कठोर शब्द या विवाद अपने-आप अपराध सिद्ध नहीं करते; पूरी कानूनी परिभाषा और तथ्य देखने होते हैं।",source:sources.ipc},
  {law:"bns",number:"BNS 85",title:"पति या पति के रिश्तेदार द्वारा महिला के साथ क्रूरता",en:"Husband or relative of husband subjecting a woman to cruelty",keys:["85","पति","क्रूरता","498a","498 a","दहेज उत्पीड़न","cruelty"],meaning:"जो पति या पति का रिश्तेदार किसी महिला के साथ धारा 86 में परिभाषित क्रूरता करता है, उसके लिए यह दंड प्रावधान है।",punishment:"अधिकतम 3 वर्ष का कारावास और जुर्माना।",successor:"IPC 498A का संबंधित नया प्रावधान; क्रूरता की परिभाषा अलग से BNS 86 में है।",caution:"BNS 1 जुलाई 2024 से लागू हुई; पुरानी तारीख की घटना पर IPC और संक्रमण/बचत नियम लागू हो सकते हैं।",source:sources.bns},
  {law:"bns",number:"BNS 86",title:"क्रूरता की परिभाषा",en:"Cruelty defined",keys:["86","क्रूरता","498a","498 a","दहेज उत्पीड़न","cruelty"],meaning:"BNS 85 के लिए क्रूरता में (क) ऐसा जानबूझकर आचरण जो महिला को आत्महत्या की ओर धकेलने या उसके जीवन/अंग/शारीरिक या मानसिक स्वास्थ्य को गंभीर चोट/खतरे की संभावना रखता हो; या (ख) गैरकानूनी संपत्ति/मूल्यवान सुरक्षा की मांग मनवाने के उद्देश्य से उत्पीड़न, अथवा मांग पूरी न होने के कारण उत्पीड़न शामिल है।",punishment:"धारा 86 पर अलग सजा नहीं लिखी; दंड BNS 85 में है: अधिकतम 3 वर्ष और जुर्माना।",successor:"यह BNS 85 की परिभाषा है; IPC 498A की Explanation से संबंधित।",caution:"धारा 85 और 86 को साथ पढ़ना चाहिए।",source:sources.bns},
  {law:"bns",number:"BNS 351(2)",title:"आपराधिक धमकी — सामान्य दंड",en:"Criminal intimidation — general punishment",keys:["351","351(2)","धमकी","criminal intimidation","506"],meaning:"BNS 351(1) में व्यक्ति, प्रतिष्ठा या संपत्ति को नुकसान की धमकी और डर पैदा करने या किसी को कानूनी रूप से बाध्य न होने वाला काम करने/कानूनी अधिकार वाले काम से रुकने के लिए मजबूर करने का आशय बताया गया है। उपधारा (2) सामान्य दंड देती है।",punishment:"अधिकतम 2 वर्ष का कारावास, जुर्माना या दोनों।",successor:"IPC 506 के सामान्य दंड वाले हिस्से से संबंधित।",caution:"धमकी का संदर्भ, आशय और अन्य तथ्य महत्वपूर्ण हैं।",source:sources.bns},
  {law:"bns",number:"BNS 351(3)",title:"आपराधिक धमकी — निर्दिष्ट गंभीर धमकियाँ",en:"Criminal intimidation — specified aggravated threats",keys:["351","351(3)","धमकी","जान से मारने की धमकी","गंभीर चोट","506"],meaning:"यह उपधारा मृत्यु या गंभीर चोट पहुँचाने, आग से संपत्ति नष्ट करने, कुछ गंभीर अपराध करने या महिला पर निर्दिष्ट प्रकार का आरोप लगाने जैसी कानून में बताई धमकियों के लिए है।",punishment:"अधिकतम 7 वर्ष का कारावास, जुर्माना या दोनों।",successor:"IPC 506 के गंभीर धमकी वाले हिस्से से संबंधित।",caution:"किसी आरोप को इस उपधारा में रखना तथ्यों और कानून की जाँच के बाद ही तय हो सकता है।",source:sources.bns}
 ];
 let filter="all";
 const normalize=s=>s.toLowerCase().replace(/[\s._-]/g,"").replace(/धारा|section|ipc|bns|भादंसं|भारतीयदंडसंहिता/g,"");
 function addText(parent,tag,text,cls){const el=document.createElement(tag);if(cls)el.className=cls;el.textContent=text;parent.appendChild(el);return el;}
 function render(){
  const q=normalize(input.value.trim());
  const matches=records.filter(r=>(filter==="all"||r.law===filter)&&(!q||normalize([r.number,r.title,r.en,...r.keys].join(" ")).includes(q)||normalize(r.keys.join(" ")).includes(q)));
  results.replaceChildren();
  if(!matches.length){addText(results,"p",document.documentElement.lang==="en"?"No matching section in this starter set. Try 498A, 506, 85, 86 or 351.":"इस शुरुआती सूची में मिलती-जुलती धारा नहीं मिली। 498A, 506, 85, 86 या 351 खोजें।","section-empty");return;}
  matches.forEach(r=>{
   const card=document.createElement("article");card.className="section-result-card";
   const top=addText(card,"div","","section-result-top");
   addText(top,"span",r.number,"section-result-number");
   addText(top,"span",r.law==="ipc"?"INDIAN PENAL CODE, 1860":"BHARATIYA NYAYA SANHITA, 2023","section-result-law");
   addText(card,"h3",document.documentElement.lang==="en"?r.en:r.title);
   addText(card,"p",document.documentElement.lang==="en"?"Plain-language overview: "+r.meaning:"सरल अर्थ: "+r.meaning);
   addText(card,"p",(document.documentElement.lang==="en"?"Punishment: ":"सजा: ")+r.punishment,"section-punishment");
   addText(card,"p",(document.documentElement.lang==="en"?"Related provision: ":"संबंधित धारा: ")+r.successor);
   addText(card,"p",(document.documentElement.lang==="en"?"Date / scope note: ":"तारीख़ / लागू होने की सावधानी: ")+r.caution);
   const a=document.createElement("a");a.href=r.source;a.target="_blank";a.rel="noopener noreferrer";a.textContent=document.documentElement.lang==="en"?"Official statute PDF ↗":"आधिकारिक अधिनियम PDF ↗";card.appendChild(a);
   const map=document.createElement("a");map.href=sources.map;map.target="_blank";map.rel="noopener noreferrer";map.textContent=document.documentElement.lang==="en"?"NCRB IPC–BNS table ↗":"NCRB की IPC–BNS तुलना ↗";card.appendChild(map);
   results.appendChild(card);
  });
 }
 button.addEventListener("click",render);
 input.addEventListener("input",render);
 input.addEventListener("keydown",e=>{if(e.key==="Enter"){e.preventDefault();render();}});
 document.querySelectorAll("[data-law-filter]").forEach(b=>b.addEventListener("click",()=>{filter=b.dataset.lawFilter;document.querySelectorAll("[data-law-filter]").forEach(x=>x.classList.toggle("active",x===b));render();}));
 const langButton=document.getElementById("langToggle");
 langButton?.addEventListener("click",()=>setTimeout(()=>{const en=document.documentElement.lang==="en";const title=document.querySelector("[data-section-title]"),intro=document.querySelector("[data-section-intro]"),label=document.querySelector("[data-section-search-label]"),hint=document.getElementById("sectionSearchHint");if(title)title.textContent=en?"Section Information Center":"धारा जानकारी केंद्र";if(intro)intro.textContent=en?"Search selected IPC and BNS provisions in simple language.":"IPC और BNS की चुनी हुई धाराएँ सरल भाषा में खोजें और तुलना करें।";if(label)label.textContent=en?"Search by section number or topic":"धारा नंबर या विषय खोजें";if(hint)hint.textContent=en?"Examples: 498A, 506, 85, 86, 351 or “intimidation”.":"उदाहरण: 498A, 506, 85, 86, 351 या “धमकी”।";document.getElementById("sectionSearchBtn").textContent=en?"Search":"खोजें";document.querySelectorAll("[data-law-filter]").forEach((b,i)=>b.textContent=(en?["All","Old IPC","New BNS"]:["सभी","पुराना IPC","नया BNS"])[i]);render();},0));
 document.querySelectorAll('a[href="#section-center"]').forEach(a=>a.addEventListener("click",()=>{setTimeout(()=>input.focus({preventScroll:true}),250);}));
})();
