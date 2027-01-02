// Run after every edit to data/data.js, assets/app.js or index.html:  node tools/build.mjs
// Writes the content into plain HTML so search engines and AI tools can read it without JavaScript:
//   index.html (filled in place, between the g: markers), hi/index.html,
//   schemes/<id>/, hi/schemes/<id>/ and sitemap.xml.
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { fileURLToPath } from "node:url";

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const SITE = "https://cgcsr.in";
const read = f => fs.readFileSync(path.join(ROOT, f), "utf8");
const write = (f, s) => { const p = path.join(ROOT, f); fs.mkdirSync(path.dirname(p), {recursive:true}); fs.writeFileSync(p, s); };
const esc = s => String(s).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const ld = o => `<script type="application/ld+json">${JSON.stringify(o).replace(/</g, "\\u003c")}</script>`;
const cut = (s, n=155) => s.length <= n ? s : s.slice(0, n).replace(/\s+\S*$/, "") + "…";

const template = read("index.html");

// Run the real app.js against a stub page, so the static HTML always matches what visitors see.
function runApp(lang) {
  const els = {};
  const mk = () => ({value:"", innerHTML:"", textContent:"", options:[], dataset:{}, classList:{toggle(){}}, addEventListener(){}, setAttribute(){}});
  const labels = {};
  const window = {scrollY:0, addEventListener(){}};
  const document = {
    documentElement:{dataset:{page:lang}},
    getElementById:id => els[id] ??= mk(),
    querySelectorAll:() => [...template.matchAll(/data-i="(\w+)"/g)].map(m => ({dataset:{i:m[1]}, set textContent(v){ labels[m[1]] = v; }})),
  };
  const ctx = vm.createContext({window, document, navigator:{language:"en"}, console});
  vm.runInContext(read("data/data.js"), ctx);
  // T, card, govCard and internCard are private to app.js; hand them out from inside its block.
  const app = read("assets/app.js");
  const end = app.lastIndexOf("}");
  vm.runInContext(app.slice(0, end) + "\nwindow.__x={T:T[L],card,govCard,internCard};\n}", ctx);
  return {els, labels, D:window.CGCSR, ...window.__x};
}

const META = {
  en:{title:"CSR and Government Schemes, Internships in Chhattisgarh | cgcsr.in", home:"All schemes",
    desc:"Find free coaching, scholarships, health care, skill training and pensions in Chhattisgarh: company CSR and State Government schemes, internships and apprenticeships, with sources. Independent site, not a government website.",
    more:"See all schemes and check which may apply to you", other:"हिंदी में पढ़ें", related:"Similar schemes"},
  hi:{title:"छत्तीसगढ़ की सीएसआर और सरकारी योजनाएं, इंटर्नशिप | cgcsr.in", home:"सभी योजनाएं",
    desc:"छत्तीसगढ़ में निःशुल्क कोचिंग, छात्रवृत्ति, इलाज, कौशल प्रशिक्षण और पेंशन: सीएसआर और राज्य सरकार की योजनाएं, इंटर्नशिप और अप्रेंटिसशिप, स्रोत सहित। स्वतंत्र वेबसाइट, सरकारी वेबसाइट नहीं।",
    more:"सभी योजनाएं देखें और जानें कि आपके लिए क्या हो सकता है", other:"Read in English", related:"मिलती-जुलती योजनाएं"},
};
const pre = l => l === "hi" ? "/hi" : "";
const head = (l, p, title, desc, data) => {
  const url = x => SITE + pre(x) + p;
  return `<link rel="canonical" href="${url(l)}">
<link rel="alternate" hreflang="en" href="${url("en")}">
<link rel="alternate" hreflang="hi" href="${url("hi")}">
<link rel="alternate" hreflang="x-default" href="${url("en")}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="cgcsr.in">
<meta property="og:locale" content="${l === "hi" ? "hi_IN" : "en_IN"}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${url(l)}">
${ld(data)}`;
};
const setMeta = (h, l, title, desc) => h
  .replace(/<html lang="en"[^>]*>/, () => l === "hi" ? '<html lang="hi" data-page="hi">' : '<html lang="en">')
  .replace(/<title>.*?<\/title>/, () => `<title>${esc(title)}</title>`)
  .replace(/<meta name="description" content="[^"]*">/, () => `<meta name="description" content="${esc(desc)}">`);
const fill = (h, id, v) => {
  const re = new RegExp(`<!--g:${id}-->[\\s\\S]*?<!--/g:${id}-->`);
  if (!re.test(h)) throw new Error("marker missing in index.html: " + id);
  return h.replace(re, () => `<!--g:${id}-->${v}<!--/g:${id}-->`);
};

const css = template.match(/<style>[\s\S]*?<\/style>/)[0];
const fonts = template.match(/<link rel="stylesheet"[^>]*>/)[0];
const counter = template.match(/<script data-goatcounter[^>]*><\/script>/)[0];
const urls = [];

for (const dir of ["schemes", "hi"]) fs.rmSync(path.join(ROOT, dir), {recursive:true, force:true}); // both are fully generated

for (const l of ["en", "hi"]) {
  const {els, labels, D, T, card, govCard, internCard} = runApp(l), m = META[l];

  let h = setMeta(template, l, m.title, m.desc);
  h = h.replace(/(<(\w+)[^>]*\bdata-i="(\w+)"[^>]*>)[^<]*(<\/\2>)/g, (_, a, _t, k, z) => a + esc(labels[k]) + z);
  if (l === "hi") h = h.replace(/(id="lang"[^>]*>)[^<]*/, "$1English");
  h = fill(h, "head", "\n" + head(l, "/", m.title, m.desc, {"@context":"https://schema.org","@type":"WebSite",name:"cgcsr.in",alternateName:"CSR for CG",url:SITE + "/",inLanguage:["en","hi"]}) + "\n");
  for (const id of ["cards","orgs","gcards","gov","icards","ilinks","aboutBody"]) h = fill(h, id, els[id].innerHTML);
  for (const id of ["upd","count","gcount","icount","gjump","ijump"]) h = fill(h, id, esc(els[id].textContent));
  write(l === "hi" ? "hi/index.html" : "index.html", h);
  urls.push([pre(l) + "/", D.updated]);

  const all = [...D.schemes.map(s => [s, card]), ...D.govSchemes.map(s => [s, govCard]), ...D.internships.map(s => [s, internCard])];
  for (const [s, render] of all) {
    const p = `/schemes/${s.id}/`, name = s.name[l];
    const title = `${name} | cgcsr.in`, desc = cut((s.simple ? s.simple[l] + " " : "") + s.what[l]);
    const near = all.filter(([o, r]) => o !== s && r === render && o.needs.some(n => s.needs.includes(n))).slice(0, 5);
    const crumbs = {"@context":"https://schema.org","@type":"BreadcrumbList",itemListElement:[
      {"@type":"ListItem",position:1,name:m.home,item:SITE + pre(l) + "/"},{"@type":"ListItem",position:2,name,item:SITE + pre(l) + p}]};
    const body = render(s).replace(/<h3>[\s\S]*?<\/h3>/, "").replace(/<details>/g, "<details open>");
    write(`${pre(l).slice(1)}${p}index.html`.replace(/^\//, ""), `<!DOCTYPE html>
<html lang="${l}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
${head(l, p, title, desc, crumbs)}
<link rel="preconnect" href="https://fonts.googleapis.com">
${fonts}
${css}
${counter}
</head>
<body>
<div class="notice">${esc(T.notice)}</div>
<header>
  <div class="top wrap">
    <a class="logo" href="${pre(l)}/">cgcsr<span>.in</span></a>
    <nav><a href="${pre(l)}/">${esc(m.home)}</a><a href="${pre(l === "hi" ? "en" : "hi")}${p}" lang="${l === "hi" ? "en" : "hi"}">${m.other}</a></nav>
  </div>
  <div class="band wrap"><h1>${esc(name)}</h1></div>
</header>
<main class="band"><div class="wrap about">
${body}
${near.length ? `<h2 class="links-h">${esc(m.related)}</h2><ul>${near.map(([o]) => `<li><a href="${pre(l)}/schemes/${o.id}/">${esc(o.name[l])}</a></li>`).join("")}</ul>` : ""}
<p><a href="${pre(l)}/">${esc(m.more)}</a></p>
</div></main>
<footer class="band"><div class="wrap"><p><b>cgcsr.in</b> · ${esc(T.fNot)}</p><p><a href="mailto:contact@cgcsr.in">contact@cgcsr.in</a></p></div></footer>
</body>
</html>
`);
    urls.push([pre(l) + p, s.verified]);
  }
}
write("sitemap.xml", `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map(([u, d]) => `<url><loc>${SITE}${u}</loc><lastmod>${d}</lastmod></url>`).join("\n")}
</urlset>
`);
console.log(`built ${urls.length} pages`);
