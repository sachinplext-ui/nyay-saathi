/* NYAY SAATHI All India Law Library — curated starter index, not exhaustive. */
(()=>{
 const input=document.getElementById("lawLibrarySearch"),results=document.getElementById("lawLibraryResults"),count=document.getElementById("lawLibraryCount");
 if(!input||!results||!count)return;
 const official="https://indiacode.gov.in/";
 const more=document.createElement("button");more.type="button";more.className="law-library-more";more.hidden=true;results.after(more);
 let expanded=false;
 const laws=[
  ["Bharatiya Nyaya Sanhita, 2023","2023","आपराधिक कानून","criminal","BNS — अपराध और दंड संबंधी नया केंद्रीय अधिनियम।"],
  ["Bharatiya Nagarik Suraksha Sanhita, 2023","2023","आपराधिक प्रक्रिया","criminal","BNSS — आपराधिक प्रक्रिया और जाँच/विचारण संबंधी कानून।"],
  ["Bharatiya Sakshya Adhiniyam, 2023","2023","साक्ष्य कानून","criminal","BSA — न्यायिक कार्यवाही में साक्ष्य संबंधी नया कानून।"],
  ["Protection of Children from Sexual Offences Act","2012","बाल संरक्षण","rights","बच्चों के संरक्षण से संबंधित विशेष केंद्रीय कानून।"],
  ["Scheduled Castes and Scheduled Tribes (Prevention of Atrocities) Act","1989","समानता और संरक्षण","rights","SC/ST समुदायों के विरुद्ध निर्दिष्ट अत्याचारों की रोकथाम का कानून।"],
  ["Right to Information Act","2005","सूचना का अधिकार","rights","सार्वजनिक प्राधिकरणों से सूचना प्राप्त करने का वैधानिक ढाँचा।"],
  ["Rights of Persons with Disabilities Act","2016","दिव्यांगजन अधिकार","rights","दिव्यांग व्यक्तियों के अधिकार और समावेशन संबंधी कानून।"],
  ["Protection of Women from Domestic Violence Act","2005","महिला संरक्षण","rights","घरेलू हिंसा से संरक्षण के लिए नागरिक राहतों का कानून।"],
  ["Dowry Prohibition Act","1961","दहेज निषेध","rights","दहेज देने/लेने और संबंधित आचरण पर कानून।"],
  ["Hindu Marriage Act","1955","विवाह और परिवार","family","हिंदू विवाह से संबंधित वैधानिक प्रावधान।"],
  ["Special Marriage Act","1954","विवाह और परिवार","family","विशेष विवाह और संबंधित पंजीकरण/वैवाहिक राहत का कानून।"],
  ["Hindu Succession Act","1956","उत्तराधिकार","family","हिंदू उत्तराधिकार संबंधी कानून।"],
  ["Juvenile Justice (Care and Protection of Children) Act","2015","बाल न्याय","family","बच्चों की देखभाल, संरक्षण और बाल न्याय व्यवस्था संबंधी कानून।"],
  ["Indian Contract Act","1872","अनुबंध","business","अनुबंध और संविदात्मक दायित्वों का सामान्य कानून।"],
  ["Negotiable Instruments Act","1881","वाणिज्यिक लेनदेन","business","परक्राम्य लिखतों से संबंधित कानून; चेक अनादरण के प्रावधान भी।"],
  ["Consumer Protection Act","2019","उपभोक्ता अधिकार","business","उपभोक्ता अधिकार, शिकायत निवारण और उपभोक्ता आयोगों का ढाँचा।"],
  ["Arbitration and Conciliation Act","1996","वैकल्पिक विवाद समाधान","business","मध्यस्थता/सुलह और संबंधित प्रक्रिया का कानून।"],
  ["Motor Vehicles Act","1988","मोटर वाहन","business","मोटर वाहनों, लाइसेंस, बीमा और सड़क परिवहन से संबंधित कानून।"],
  ["Information Technology Act","2000","डिजिटल और साइबर","digital","इलेक्ट्रॉनिक रिकॉर्ड, डिजिटल हस्ताक्षर और निर्दिष्ट साइबर अपराधों का कानून।"],
  ["Digital Personal Data Protection Act","2023","डेटा संरक्षण","digital","डिजिटल व्यक्तिगत डेटा के प्रसंस्करण और संरक्षण से संबंधित अधिनियम; commencement अलग से जाँचें।"],
  ["Copyright Act","1957","बौद्धिक संपदा","digital","कॉपीराइट और संबंधित अधिकारों का कानून।"],
  ["Trade Marks Act","1999","बौद्धिक संपदा","business","ट्रेडमार्क पंजीकरण और संरक्षण संबंधी कानून।"],
  ["Constitution of India","1950","संवैधानिक कानून","rights","भारत का सर्वोच्च संवैधानिक दस्तावेज; संशोधनों सहित आधिकारिक पाठ देखें।"],
  ["Environment (Protection) Act","1986","पर्यावरण","rights","पर्यावरण संरक्षण के लिए केंद्रीय कानून।"],
  ["Consumer Protection Act","1986","पुराना उपभोक्ता कानून","business","पुराना अधिनियम; 2019 के अधिनियम और repeal/savings स्थिति के साथ पढ़ें।"]
 ];
 let category="all";
 const norm=x=>x.toLowerCase().normalize("NFKC").replace(/[\s._-]/g,"");
 function render(){
  const q=norm(input.value.trim());
  const found=laws.filter(x=>(category==="all"||x[3]===category)&&(!q||norm(x.join(" ")).includes(q)));
  results.replaceChildren();
  const searching=Boolean(q);
  const visible=searching||expanded?found:found.slice(0,6);
  count.textContent=found.length+" / "+laws.length+" चुने हुए अधिनियम"+(searching?" मिले":" उपलब्ध")+" हैं";
  if(!found.length){const p=document.createElement("p");p.className="law-library-empty";p.textContent="इस चुनी हुई सूची में अधिनियम नहीं मिला। सभी अधिनियम और राज्य कानून India Code में खोजें।";results.appendChild(p);return;}
  visible.forEach(x=>{
   const card=document.createElement("article");card.className="law-library-card";
   const h=document.createElement("h3");h.textContent=x[0];card.appendChild(h);
   const meta=document.createElement("p");meta.textContent="वर्ष: "+x[1]+" • विषय: "+x[2];card.appendChild(meta);
   const desc=document.createElement("p");desc.textContent=x[4];card.appendChild(desc);
   const a=document.createElement("a");a.href=official;a.target="_blank";a.rel="noopener noreferrer";a.textContent="India Code पर अधिनियम खोजें ↗";card.appendChild(a);
   results.appendChild(card);
  });
  more.hidden=searching||found.length<=6;
  more.textContent=expanded?"कम दिखाएँ":"बाकी "+(found.length-6)+" कानून देखें";
 }
 more.addEventListener("click",()=>{expanded=!expanded;render();});
 input.addEventListener("input",()=>{expanded=false;render();});
 document.querySelectorAll("[data-law-category]").forEach(b=>b.addEventListener("click",()=>{category=b.dataset.lawCategory;expanded=false;document.querySelectorAll("[data-law-category]").forEach(x=>x.classList.toggle("active",x===b));render();}));
 render();
})();
