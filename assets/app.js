{
const D = window.CGCSR;
const T = {
  en:{notice:"Independent awareness website. Not a government website. Not linked to any company or government body. Always confirm with the official source.",
    navFind:"Find schemes",navOrgs:"Companies",navOther:"Govt schemes",navAbout:"About",toTop:"Back to top",
    title:"Company help programmes in Chhattisgarh, in one place",
    lead:"Companies working in Chhattisgarh run free coaching, scholarships, health care and skill training under CSR (Corporate Social Responsibility). This site also lists State Government schemes, internships and apprenticeships. Answer a few questions to see what may apply to you.",
    leadNote:"Every entry shows where the information came from and when we last checked it. Rules change, so confirm with the company before you apply.",
    fTitle:"Tell us about yourself",qDistrict:"Your district",qWho:"I am looking for help for",qGender:"Gender",qCat:"Social category",qInc:"Family income per year",qNeed:"Type of help",
    show:"Show programmes",reset:"Clear answers",rTitle:"Programmes that may apply",
    rSub:"\"Apply / get selected\" means a person can apply or be chosen. \"Area programme\" means it serves villages or areas, with no individual form.",
    oTitle:"Companies and their CSR pages",oSub:"Public sector and private companies working in Chhattisgarh. Where we have not yet found public information, we say so.",
    gTitle:"Chhattisgarh Government schemes",gSub:"Main State Government schemes, explained simply, with the steps to apply. These cards follow your answers above. Always check the official page: rules and dates change.",gLinks:"Official portals to search more schemes",gNone:"No State Government scheme in our list matched all your answers. Try \"Any / not sure\" for one question, or search myScheme below.",gTag:"Chhattisgarh Govt scheme",flow:"How to apply: step by step",docs:"Documents usually needed",notFor:"Not eligible",offPage:"Open official page",gn:(x)=>x===1?"1 government scheme":x+" government schemes",
    navIntern:"Internships",iTitle:"Internships and apprenticeships",iSub:"Training places, mostly paid, in companies and public sector units working in Chhattisgarh. These are not CSR schemes and not permanent jobs. Most calls open for only a few weeks, so we also list calls that have closed: register on the portals now and watch for the next one. We found no current official notice for NTPC, BALCO, Jindal or Adani in Chhattisgarh.",iLinks:"Official portals: register here first",in_:(x)=>x===1?"1 internship or apprenticeship":x+" internships and apprenticeships",intern:"Internship",appr:"Apprenticeship",closed:"Last call closed",pay:"Stipend",place:"Training place",
    aTitle:"About this website",fNot:"An independent, non-commercial awareness initiative. Not a government website and not affiliated with any government body or company.",fUpd:"Data last updated",
    any:"Any / not sure",allD:"All districts",
    who:{student:"A student",youth:"A young job seeker",women:"A woman or girl",child:"A child (health or schooling)",farmer:"A farmer or village",worker:"A worker or labourer",senior:"An elderly person"},
    gen:{female:"Female",male:"Male"},cat:{ST:"Scheduled Tribe (ST)",SC:"Scheduled Caste (SC)",OBC:"Other Backward Class (OBC)",GEN:"General"},
    inc:{a:"Up to ₹72,000",b:"₹72,001 to ₹2.5 lakh",c:"₹2.5 lakh to ₹8 lakh",d:"More than ₹8 lakh"},
    need:{education:"Education and coaching",health:"Health and treatment",skills:"Skill training and jobs",intern:"Internship or apprenticeship",livelihood:"Farming and livelihood",community:"Village facilities",financial:"Pension or cash support"},
    apply:"Apply / get selected",area:"Area programme",central:"Central PSU",state:"State PSU",private:"Private company",
    whoCan:"Who can benefit",what:"What you get",how:"How to get it",where:"Districts",allCG:"All of Chhattisgarh",
    off:"Rules from official source",news:"Rules from news report: confirm",srcs:"Sources",verified:"Last verified",offS:"official",newsS:"news report",
    n:(x)=>x===1?"1 programme found":x+" programmes found",
    none:"No programme matched all your answers. Try \"Any / not sure\" for one of the questions, or see the company list below. Not finding something does not mean you are not eligible for other schemes: also check myScheme.",
    gCentral:"Central public sector companies",gState:"State public sector companies",gPrivate:"Private companies",noLink:"No official page linked yet",
    about:`<h3>What this site is</h3><p>cgcsr.in is an independent, non-commercial awareness website. It brings together information that companies and the Government have already published about CSR (Corporate Social Responsibility) programmes in Chhattisgarh, so people can find them in one place.</p>
<h3>What this site is not</h3><p>This is <b>not</b> a government website and it is <b>not</b> run by or linked to any company or government body. We do not take applications, collect fees or select beneficiaries. Nobody from this site will ask you for money or documents.</p>
<h3>How we check information</h3><p>Every programme links to its source and shows the date we last checked it. "Rules from official source" means the eligibility comes from the company's or Government's own page. "Rules from news report" means we found it in a news report and it must be confirmed with the company. Programmes and rules change every year, so always confirm with the company before you apply.</p>
<h3>Why companies run these programmes</h3><p>Under Section 135 of the Companies Act, 2013, companies above certain size or profit limits must spend at least 2% of their average net profit on CSR. Company-wise and district-wise spending is published on the <a href="https://www.csr.gov.in/">National CSR Portal</a>.</p>
<h3>Found a mistake?</h3><p>Please tell us so we can correct it. Email <a href="mailto:contact@cgcsr.in">contact@cgcsr.in</a> with the programme name and what is wrong. We cannot process applications or answer questions about your personal eligibility: please contact the department or company for that.</p>`},
  hi:{notice:"स्वतंत्र जागरूकता वेबसाइट। यह सरकारी वेबसाइट नहीं है। किसी कंपनी या सरकारी संस्था से संबद्ध नहीं। हमेशा आधिकारिक स्रोत से पुष्टि करें।",
    navFind:"योजना खोजें",navOrgs:"कंपनियां",navOther:"सरकारी योजनाएं",navAbout:"परिचय",toTop:"ऊपर जाएं",
    title:"छत्तीसगढ़ में कंपनियों के सहायता कार्यक्रम, एक ही जगह",
    lead:"छत्तीसगढ़ में काम करने वाली कंपनियां सीएसआर (कॉरपोरेट सामाजिक दायित्व) के तहत निःशुल्क कोचिंग, छात्रवृत्ति, इलाज और कौशल प्रशिक्षण देती हैं। यहां राज्य सरकार की योजनाएं, इंटर्नशिप और अप्रेंटिसशिप भी हैं। कुछ सवालों के जवाब दें और देखें कि आपके लिए क्या हो सकता है।",
    leadNote:"हर जानकारी के साथ उसका स्रोत और हमारी पिछली जांच की तिथि दी गई है। नियम बदलते रहते हैं, इसलिए आवेदन से पहले कंपनी से पुष्टि करें।",
    fTitle:"अपने बारे में बताएं",qDistrict:"आपका ज़िला",qWho:"सहायता किसके लिए चाहिए",qGender:"लिंग",qCat:"सामाजिक वर्ग",qInc:"परिवार की वार्षिक आय",qNeed:"किस प्रकार की सहायता",
    show:"कार्यक्रम दिखाएं",reset:"जवाब हटाएं",rTitle:"आपके लिए संभावित कार्यक्रम",
    rSub:"\"आवेदन / चयन\" का अर्थ है कि व्यक्ति आवेदन कर सकता है या चुना जा सकता है। \"क्षेत्र कार्यक्रम\" गांवों या क्षेत्रों के लिए है, इसमें व्यक्तिगत फॉर्म नहीं होता।",
    oTitle:"कंपनियां और उनके सीएसआर पेज",oSub:"छत्तीसगढ़ में काम करने वाली सार्वजनिक और निजी कंपनियां। जहां हमें सार्वजनिक जानकारी अभी नहीं मिली, वहां हमने यह साफ़ लिखा है।",
    gTitle:"छत्तीसगढ़ शासन की योजनाएं",gSub:"राज्य सरकार की मुख्य योजनाएं, सरल भाषा में, आवेदन के चरणों के साथ। ये कार्ड ऊपर दिए आपके जवाबों के अनुसार दिखते हैं। हमेशा आधिकारिक पेज देखें: नियम और तिथियां बदलती हैं।",gLinks:"और योजनाएं खोजने के लिए आधिकारिक पोर्टल",gNone:"हमारी सूची की कोई राज्य सरकारी योजना आपके सभी जवाबों से मेल नहीं खाई। किसी एक सवाल में \"कोई भी / पता नहीं\" चुनें, या नीचे माईस्कीम पर खोजें।",gTag:"छत्तीसगढ़ शासन की योजना",flow:"आवेदन कैसे करें: चरण दर चरण",docs:"आमतौर पर ज़रूरी दस्तावेज़",notFor:"पात्र नहीं",offPage:"आधिकारिक पेज खोलें",gn:(x)=>x+" सरकारी योजनाएं",
    navIntern:"इंटर्नशिप",iTitle:"इंटर्नशिप और अप्रेंटिसशिप",iSub:"छत्तीसगढ़ में काम करने वाली कंपनियों और सार्वजनिक उपक्रमों में प्रशिक्षण, अधिकतर वज़ीफ़े के साथ। ये सीएसआर योजनाएं नहीं हैं और स्थायी नौकरी भी नहीं। अधिकतर आवेदन कुछ ही हफ्तों के लिए खुलते हैं, इसलिए हम बंद हो चुकी सूचनाएं भी दिखाते हैं: पोर्टल पर पंजीयन अभी कर लें और अगली सूचना देखते रहें। छत्तीसगढ़ में एनटीपीसी, बाल्को, जिंदल या अदाणी की कोई वर्तमान आधिकारिक सूचना हमें नहीं मिली।",iLinks:"आधिकारिक पोर्टल: पहले यहां पंजीयन करें",in_:(x)=>x+" इंटर्नशिप और अप्रेंटिसशिप",intern:"इंटर्नशिप",appr:"अप्रेंटिसशिप",closed:"पिछली सूचना बंद",pay:"वज़ीफ़ा",place:"प्रशिक्षण स्थान",
    aTitle:"इस वेबसाइट के बारे में",fNot:"एक स्वतंत्र, गैर-व्यावसायिक जागरूकता पहल। यह सरकारी वेबसाइट नहीं है और किसी सरकारी संस्था या कंपनी से संबद्ध नहीं है।",fUpd:"जानकारी पिछली बार अपडेट",
    any:"कोई भी / पता नहीं",allD:"सभी ज़िले",
    who:{student:"विद्यार्थी",youth:"नौकरी खोज रहे युवा",women:"महिला या बालिका",child:"बच्चा (इलाज या पढ़ाई)",farmer:"किसान या गांव",worker:"श्रमिक या मजदूर",senior:"बुज़ुर्ग"},
    gen:{female:"महिला",male:"पुरुष"},cat:{ST:"अनुसूचित जनजाति (एसटी)",SC:"अनुसूचित जाति (एससी)",OBC:"अन्य पिछड़ा वर्ग (ओबीसी)",GEN:"सामान्य"},
    inc:{a:"₹72,000 तक",b:"₹72,001 से ₹2.5 लाख",c:"₹2.5 लाख से ₹8 लाख",d:"₹8 लाख से अधिक"},
    need:{education:"शिक्षा और कोचिंग",health:"स्वास्थ्य और इलाज",skills:"कौशल प्रशिक्षण और रोज़गार",intern:"इंटर्नशिप या अप्रेंटिसशिप",livelihood:"खेती और आजीविका",community:"गांव की सुविधाएं",financial:"पेंशन या आर्थिक सहायता"},
    apply:"आवेदन / चयन",area:"क्षेत्र कार्यक्रम",central:"केंद्रीय सार्वजनिक उपक्रम",state:"राज्य सार्वजनिक उपक्रम",private:"निजी कंपनी",
    whoCan:"किसे लाभ",what:"क्या मिलता है",how:"कैसे प्राप्त करें",where:"ज़िले",allCG:"पूरा छत्तीसगढ़",
    off:"नियम आधिकारिक स्रोत से",news:"नियम समाचार से: पुष्टि करें",srcs:"स्रोत",verified:"पिछली जांच",offS:"आधिकारिक",newsS:"समाचार",
    n:(x)=>x+" कार्यक्रम मिले",
    none:"आपके सभी जवाबों से कोई कार्यक्रम मेल नहीं खाया। किसी एक सवाल में \"कोई भी / पता नहीं\" चुनें, या नीचे कंपनियों की सूची देखें। यहां कुछ न मिलने का मतलब यह नहीं कि आप अन्य योजनाओं के पात्र नहीं: माईस्कीम भी देखें।",
    gCentral:"केंद्रीय सार्वजनिक उपक्रम",gState:"राज्य सार्वजनिक उपक्रम",gPrivate:"निजी कंपनियां",noLink:"अभी कोई आधिकारिक पेज नहीं जोड़ा गया",
    about:`<h3>यह साइट क्या है</h3><p>cgcsr.in एक स्वतंत्र, गैर-व्यावसायिक जागरूकता वेबसाइट है। यह छत्तीसगढ़ में सीएसआर (कॉरपोरेट सामाजिक दायित्व) कार्यक्रमों के बारे में कंपनियों और सरकार द्वारा पहले से प्रकाशित जानकारी को एक जगह लाती है।</p>
<h3>यह साइट क्या नहीं है</h3><p>यह <b>सरकारी वेबसाइट नहीं</b> है और किसी कंपनी या सरकारी संस्था द्वारा <b>संचालित या संबद्ध नहीं</b> है। हम आवेदन नहीं लेते, कोई शुल्क नहीं लेते और लाभार्थियों का चयन नहीं करते। इस साइट की ओर से कोई भी आपसे पैसे या दस्तावेज़ नहीं मांगेगा।</p>
<h3>हम जानकारी कैसे जांचते हैं</h3><p>हर कार्यक्रम के साथ उसका स्रोत और हमारी पिछली जांच की तिथि दी गई है। "नियम आधिकारिक स्रोत से" का अर्थ है कि पात्रता कंपनी या सरकार के अपने पेज से ली गई है। "नियम समाचार से" का अर्थ है कि यह जानकारी समाचार से मिली है और कंपनी से पुष्टि ज़रूरी है। हिंदी पाठ इस साइट द्वारा किया गया अनुवाद है; अंतर होने पर आधिकारिक स्रोत मान्य होगा।</p>
<h3>कंपनियां ये कार्यक्रम क्यों चलाती हैं</h3><p>कंपनी अधिनियम, 2013 की धारा 135 के तहत तय आकार या मुनाफ़े से ऊपर की कंपनियों को अपने औसत शुद्ध लाभ का कम से कम 2% सीएसआर पर खर्च करना होता है। कंपनी और ज़िलेवार खर्च <a href="https://www.csr.gov.in/">राष्ट्रीय सीएसआर पोर्टल</a> पर प्रकाशित है।</p>
<h3>कोई गलती मिली?</h3><p>कृपया हमें बताएं ताकि हम सुधार सकें। कार्यक्रम का नाम और गलती लिखकर <a href="mailto:contact@cgcsr.in">contact@cgcsr.in</a> पर ईमेल करें। हम आवेदन स्वीकार नहीं करते और व्यक्तिगत पात्रता के सवालों का जवाब नहीं दे सकते: इसके लिए संबंधित विभाग या कंपनी से संपर्क करें।</p>`}
};
const esc = s => String(s).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const $ = id => document.getElementById(id);
const incLow = {a:0,b:72001,c:250001,d:800001};
let L = "en";
try { L = localStorage.getItem("cgcsr-lang") || (navigator.language||"").startsWith("hi") && "hi" || "en"; } catch(e) {}
if (document.documentElement.dataset.page==="hi") L = "hi"; // the /hi/ page always opens in Hindi
const pageUrl = s => (L==="hi" ? "/hi" : "") + "/schemes/" + s.id + "/"; // pages made by tools/build.mjs
const dName = n => { const d = D.districts.find(x => x[0]===n); return d ? (L==="hi" ? d[1] : d[0]) : n; };

function opts(sel, pairs) {
  const v = sel.value;
  sel.innerHTML = pairs.map(([k,t]) => `<option value="${esc(k)}">${esc(t)}</option>`).join("");
  if ([...sel.options].some(o => o.value===v)) sel.value = v;
}
function fillForm() {
  const t = T[L];
  opts($("fd"), [["",t.allD], ...D.districts.map(d => [d[0], L==="hi"?d[1]:d[0]])]);
  opts($("fr"), [["",t.any], ...Object.entries(t.who)]);
  opts($("fg"), [["",t.any], ...Object.entries(t.gen)]);
  opts($("fc"), [["",t.any], ...Object.entries(t.cat)]);
  opts($("fi"), [["",t.any], ...Object.entries(t.inc)]);
  opts($("fn"), [["",t.any], ...Object.entries(t.need)]);
}
function match(s, f) {
  if (f.d && s.districts!=="ALL" && !s.districts.includes(f.d)) return false;
  if (f.g==="male" && s.gender==="female") return false;
  if (f.c && s.category && !s.category.includes(f.c)) return false;
  if (f.i && s.incomeMax && incLow[f.i] > s.incomeMax) return false;
  if (f.r && !s.audience.includes(f.r) && !s.audience.includes("all")) return false;
  if (f.n && !s.needs.includes(f.n)) return false;
  return true;
}
function card(s) {
  const t = T[L], o = D.orgs.find(x => x.id===s.org) || {};
  const dist = s.districts==="ALL" ? t.allCG : s.districts.map(dName).join(", ");
  const src = s.sources.map(([lab,url,off]) => `<li><a href="${esc(url)}" target="_blank" rel="noopener">${esc(lab)}</a> (${off?t.offS:t.newsS})</li>`).join("");
  return `<article class="card">
    <div class="org">${esc(L==="hi"?o.hi:o.name)} · ${esc(t[o.type]||"")}</div>
    <h3><a href="${esc(pageUrl(s))}">${esc(s.name[L])}</a></h3>
    <div class="tags"><span class="tag ${s.kind==="apply"?"apply":""}">${esc(s.kind==="apply"?t.apply:t.area)}</span><span class="tag ${s.basis==="official"?"off":"news"}">${esc(s.basis==="official"?t.off:t.news)}</span></div>
    <p><span class="k">${t.what}:</span> ${esc(s.what[L])}</p>
    <div><span class="k">${t.whoCan}:</span><ul>${s.who[L].map(w => `<li>${esc(w)}</li>`).join("")}</ul></div>
    <p><span class="k">${t.how}:</span> ${esc(s.how[L])}</p>
    <p class="status">${esc(s.status[L])}</p>
    <details><summary>${t.where}</summary><p>${esc(dist)}</p></details>
    <div class="src"><span class="k">${t.srcs}:</span><ul>${src}</ul>${t.verified}: ${esc(s.verified)}</div>
  </article>`;
}
function govCard(s) {
  const t = T[L];
  const src = s.sources.map(([lab,url,off]) => `<li><a href="${esc(url)}" target="_blank" rel="noopener">${esc(lab)}</a> (${off?t.offS:t.newsS})</li>`).join("");
  const steps = s.steps[L];
  return `<article class="card gcard">
    <div class="org">${esc(s.dept[L])}</div>
    <h3><a href="${esc(pageUrl(s))}">${esc(s.name[L])}</a></h3>
    <div class="tags"><span class="tag gov">${esc(t.gTag)}</span><span class="tag ${s.basis==="official"?"off":"news"}">${esc(s.basis==="official"?t.off:t.news)}</span></div>
    <p class="simple">${esc(s.simple[L])}</p>
    <p><span class="k">${t.what}:</span> ${esc(s.what[L])}</p>
    <div><span class="k">${t.whoCan}:</span><ul>${s.who[L].map(w => `<li>${esc(w)}</li>`).join("")}</ul></div>
    ${s.notFor ? `<p><span class="k">${t.notFor}:</span> ${esc(s.notFor[L])}</p>` : ""}
    <div><span class="k">${t.flow}</span>
      <ol class="flow" aria-label="${esc(t.flow)}">${steps.map((x,i) => `<li><span class="n" aria-hidden="true">${i+1}</span><span>${esc(x)}</span></li>`).join("")}</ol></div>
    ${s.docs ? `<details><summary>${t.docs}</summary><p>${esc(s.docs[L])}</p></details>` : ""}
    <p class="status">${esc(s.status[L])}</p>
    ${s.sources[0][2] ? `<a class="btn offbtn" href="${esc(s.sources[0][1])}" target="_blank" rel="noopener">${esc(t.offPage)}</a>` : ""}
    <div class="src"><span class="k">${t.srcs}:</span><ul>${src}</ul>${t.verified}: ${esc(s.verified)}</div>
  </article>`;
}
const isOpen = s => !s.closes || Date.now() <= Date.parse(s.closes + "T23:59:59+05:30");
function internCard(s) {
  const t = T[L], o = D.orgs.find(x => x.id===s.org);
  const src = s.sources.map(([lab,url,off]) => `<li><a href="${esc(url)}" target="_blank" rel="noopener">${esc(lab)}</a> (${off?t.offS:t.newsS})</li>`).join("");
  return `<article class="card gcard">
    <div class="org">${esc(o ? (L==="hi"?o.hi:o.name)+" · "+(o.type==="central"&&o.id==="secr"?(L==="hi"?"भारतीय रेलवे":"Indian Railways"):t[o.type]) : s.dept[L])}</div>
    <h3><a href="${esc(pageUrl(s))}">${esc(s.name[L])}</a></h3>
    <div class="tags"><span class="tag gov">${esc(t[s.kind])}</span><span class="tag ${isOpen(s)?"apply":""}">${esc(isOpen(s)?s.when[L]:t.closed)}</span><span class="tag ${s.basis==="official"?"off":"news"}">${esc(s.basis==="official"?t.off:t.news)}</span></div>
    <p><span class="k">${t.what}:</span> ${esc(s.what[L])}</p>
    <p><span class="k">${t.pay}:</span> ${esc(s.pay[L])}</p>
    <p><span class="k">${t.place}:</span> ${esc(s.place[L])}</p>
    <div><span class="k">${t.whoCan}:</span><ul>${s.who[L].map(w => `<li>${esc(w)}</li>`).join("")}</ul></div>
    ${s.notFor ? `<p><span class="k">${t.notFor}:</span> ${esc(s.notFor[L])}</p>` : ""}
    <details><summary>${t.flow}</summary>
      <ol class="flow" aria-label="${esc(t.flow)}">${s.steps[L].map((x,i) => `<li><span class="n" aria-hidden="true">${i+1}</span><span>${esc(x)}</span></li>`).join("")}</ol></details>
    <p class="status">${esc(s.status[L])}</p>
    <a class="btn offbtn" href="${esc(s.apply[1])}" target="_blank" rel="noopener">${esc(t.offPage)}: ${esc(s.apply[0])}</a>
    <div class="src"><span class="k">${t.srcs}:</span><ul>${src}</ul>${t.verified}: ${esc(s.verified)}</div>
  </article>`;
}
function render() {
  const t = T[L];
  const f = {d:$("fd").value,r:$("fr").value,g:$("fg").value,c:$("fc").value,i:$("fi").value,n:$("fn").value};
  try { localStorage.setItem("cgcsr-f", JSON.stringify(f)); } catch(e) {}
  const list = D.schemes.filter(s => match(s,f)).sort((a,b) => (a.kind===b.kind?0:a.kind==="apply"?-1:1));
  const gl = D.govSchemes.filter(s => match(s,f));
  const byOpen = (a,b) => isOpen(b)-isOpen(a);
  const il = D.internships.filter(s => match(s,f)).sort(byOpen);
  // Once any question is answered, matching internships join the results. Before that they stay in their own section below.
  const merged = Object.values(f).some(Boolean) && il.length > 0;
  $("count").textContent = merged && !list.length ? "" : t.n(list.length);
  $("gjump").textContent = t.gn(gl.length);
  $("ijump").textContent = t.in_(il.length);
  $("ijump").setAttribute("href", merged ? "#rintern" : "#internships");
  $("cards").innerHTML = (list.length ? list.map(card).join("") : merged ? "" : `<div class="empty">${esc(t.none)}</div>`)
    + (merged ? `<h3 class="rh" id="rintern">${esc(t.in_(il.length))}</h3>` + il.map(internCard).join("") : "");
  $("gcount").textContent = t.gn(gl.length);
  $("gcards").innerHTML = gl.length ? gl.map(govCard).join("") : `<div class="empty">${esc(t.gNone)}</div>`;
  $("icount").textContent = t.in_(D.internships.length); // this section always shows the full list
  $("icards").innerHTML = [...D.internships].sort(byOpen).map(internCard).join("");
}
function renderStatic() {
  const t = T[L];
  document.documentElement.lang = L;
  document.querySelectorAll("[data-i]").forEach(el => { const v = t[el.dataset.i]; if (typeof v==="string") el.textContent = v; });
  $("lang").textContent = L==="hi" ? "English" : "हिंदी";
  $("totop").setAttribute("aria-label", t.toTop);
  const grp = [["central",t.gCentral],["state",t.gState],["private",t.gPrivate]];
  $("orgs").innerHTML = grp.map(([k,h]) => `<div><h3>${esc(h)}</h3><div class="olist">${D.orgs.filter(o => o.type===k).map(o => `
    <div class="o"><b>${esc(L==="hi"?o.hi:o.name)}</b>${esc(o.sector)}<br>${esc(t.where)}: ${esc(o.districts==="ALL"?t.allCG:o.districts.map(dName).join(", "))}
    ${o.links.length ? `<ul>${o.links.map(([l,u]) => `<li><a href="${esc(u)}" target="_blank" rel="noopener">${esc(l)}</a></li>`).join("")}</ul>` : `<div class="note">${esc(t.noLink)}</div>`}
    ${o.note ? `<div class="note">${esc(o.note[L])}</div>` : ""}</div>`).join("")}</div></div>`).join("");
  const links = list => list.map(g => `<div class="o"><b><a href="${esc(g.url)}" target="_blank" rel="noopener">${esc(g.name[L])}</a></b>${esc(g.note[L])}</div>`).join("");
  $("gov").innerHTML = links(D.govLinks);
  $("ilinks").innerHTML = links(D.internLinks);
  $("aboutBody").innerHTML = t.about;
  $("upd").textContent = D.updated;
  fillForm();
  render();
}
$("finder").addEventListener("submit", e => { e.preventDefault(); render(); $("results").scrollIntoView({behavior:"smooth"}); });
["fd","fr","fg","fc","fi","fn"].forEach(id => $(id).addEventListener("change", render));
$("reset").addEventListener("click", () => { ["fd","fr","fg","fc","fi","fn"].forEach(id => $(id).value=""); render(); });
$("lang").addEventListener("click", () => { L = L==="hi"?"en":"hi"; try { localStorage.setItem("cgcsr-lang", L); } catch(e) {} renderStatic(); });
{ const b = $("totop"), onS = () => b.classList.toggle("show", window.scrollY > 400);
  window.addEventListener("scroll", onS, {passive:true}); onS();
  b.addEventListener("click", () => { window.scrollTo({top:0}); if (location.hash) history.replaceState(null, "", location.pathname + location.search); $("top").focus({preventScroll:true}); }); }
fillForm();
try { const f = JSON.parse(localStorage.getItem("cgcsr-f")||"{}"); for (const [id,k] of [["fd","d"],["fr","r"],["fg","g"],["fc","c"],["fi","i"],["fn","n"]]) if (f[k]) $(id).value = f[k]; } catch(e) {}
renderStatic();
}
