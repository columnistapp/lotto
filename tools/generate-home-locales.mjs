// Regenerate static localized homepages from the approved ASO source and existing site UI translations.
import fs from 'node:fs';
import path from 'node:path';
const root=process.cwd();
const base="https://columnistapp.github.io/lotto/",app="Columnist: Lotto Analytics AI",tags={"en-us":"en-US","tr-tr":"tr-TR","de-de":"de-DE","it-it":"it-IT","ja-jp":"ja-JP","pt-br":"pt-BR","es-es":"es-ES","ko-kr":"ko-KR","zh-hans":"zh-Hans","zh-hant":"zh-Hant","fr-fr":"fr-FR","nl-nl":"nl-NL","el-gr":"el-GR","ru-ru":"ru-RU","hi-in":"hi-IN","sv-se":"sv-SE","no-no":"no-NO","da-dk":"da-DK","cs-cz":"cs-CZ","fi-fi":"fi-FI"};
const catalog=JSON.parse(fs.readFileSync(path.join(root,'app/site-languages.js'),'utf8').match(/const catalog=(\[[^\n]+\]);/)[1]);
const oldText=JSON.parse(fs.readFileSync(path.join(root,'app/home-translations.js'),'utf8').match(/window\.ColumnistHomeText=(\{[\s\S]*?\});/)[1]);
const data=JSON.parse(fs.readFileSync(path.join(root,'app/home-aso.json'),'utf8'));
let template=fs.readFileSync(path.join(root,'tools/home-template.html.tmpl'),'utf8');
const footerMap=JSON.parse(template.match(/const footerBrandTranslations=(\{[^\n]+\});/)[1]);
const privacyMap=JSON.parse(template.match(/const websitePrivacyTranslations=(\{[^\n]+\});/)[1]);
const esc=s=>s.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");
const url=c=>base+"lang/"+c+"/";
function render(c,isLegacy=false){
 const d=data[c],p=d.paragraphs,strings=oldText[c],title=app+" — "+d.title,canonical=url(c),lang=tags[c]||c;
 let s=template.replace('<html lang="en">',`<html lang="${lang}" dir="${c==="ar"?"rtl":"ltr"}"${isLegacy?"":` data-home-locale="${c}"`}>`);
 if(!isLegacy)s=s.replace("<head>","<head>\n<base href=\"../../\">");
 s=s.replace(/<title>[^<]*<\/title>/,`<title>${esc(title)}</title>\n<link rel="canonical" href="${canonical}">`);
 for(const [attr,k,value] of [["name","description",d.description],["property","og:title",title],["property","og:description",d.description],["property","og:url",canonical],["name","twitter:title",title],["name","twitter:description",d.description]]){
  const re=new RegExp(`<meta ${attr}="${k}" content="[^"]*">`);if(!re.test(s))throw Error("Missing "+k);s=s.replace(re,()=>`<meta ${attr}="${k}" content="${esc(value)}">`);
 }
 const sd={"@context":"https://schema.org","@graph":[{"@type":"WebPage","@id":canonical+"#webpage",url:canonical,name:title,description:d.description,inLanguage:lang,mainEntity:{"@id":base+"#software"}},{"@type":"SoftwareApplication","@id":base+"#software",name:app,url:base,description:d.description,applicationCategory:"UtilitiesApplication",image:base+"app/og-image-english-exact.jpg",publisher:{"@type":"Organization",name:"Columnist App"}}]};
 s=s.replace(/(<script type="application\/ld\+json" id="homeStructuredData">)[\s\S]*?(<\/script>)/,(_,a,b)=>a+JSON.stringify(sd).replace(/</g,"\\u003c")+b);
 const fill=(id,value)=>{const re=new RegExp(`(<([a-z][a-z0-9]*)\\b[^>]*\\bid="${id}"[^>]*>)[\\s\\S]*?(<\\/\\2>)`);if(!re.test(s))throw Error("Missing "+id);s=s.replace(re,(_,a,tag,b)=>a+esc(value.replaceAll("{app}",app))+b)};
 const keys=["featuresTitle","featuresIntro","analysisTitle","analysisText","aiTitle","aiText","simTitle","simText","notice","platformsTitle","platformsText","footerTerms","footerPrivacy","contactLink","languageLabel","accountDeletionLink"];
 keys.forEach((id,i)=>fill(id,({0:title,1:p[0],2:d.cards[0],4:d.cards[1],6:d.cards[2],8:p.at(-1)+(/^(ja-jp|zh-hans|zh-hant)$/.test(c)?"":" ")+(c==="th"?strings[8].slice(strings[8].indexOf("การออกรางวัลลอตเตอรี่")):strings[8].slice(strings[8].search(/[.。।]/)+1)).trim()})[i]||strings[i]));
 fill("footerCopyright",footerMap[c]);["websitePrivacyTitle","websitePrivacyText","websitePrivacyLink"].forEach((id,i)=>fill(id,privacyMap[c][i]));
 const content=p.slice(1,-1).map((v,i)=>[0,2,5,8].includes(i)?`<h2${i===0?' id="asoHeading"':""}>${esc(v)}</h2>`:`<p>${esc(v)}</p>`).join("\n");
 s=s.replace(/<section class="aso-details" id="asoDetails" aria-labelledby="asoHeading"><\/section>/,()=>`<section class="aso-details" id="asoDetails" aria-labelledby="asoHeading">\n${content}\n</section>`);
 s=s.replace("<!-- HOME-LANGUAGE-OPTIONS -->",catalog.map(([code,label])=>`<option value="${code}" lang="${tags[code]||code}"${code===c?" selected":""}>${esc(label)}</option>`).join(""));
 s=s.replace("<!-- HOME-LANGUAGE-LINKS -->",catalog.map(([code,label])=>`<a href="${url(code)}" lang="${tags[code]||code}" hreflang="${tags[code]||code}">${esc(label)}</a>`).join(" "));
 s=s.replace('id="footerTerms" href="./terms/"',`id="footerTerms" href="./terms/?lang=${c}"`).replace('id="footerPrivacy" href="./privacy/"',`id="footerPrivacy" href="./privacy/?lang=${c}"`).replace('id="accountDeletionLink" href="./users/"',`id="accountDeletionLink" href="./users/?lang=${c}"`);
 return s;
}
for(const [c] of catalog){const target=path.join(root,'lang',c,'index.html');fs.mkdirSync(path.dirname(target),{recursive:true});fs.writeFileSync(target,render(c));}
fs.writeFileSync(path.join(root,'index.html'),render('en-us',true));
fs.writeFileSync(path.join(root,'sitemap.xml'),'<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+catalog.map(([c])=>'  <url><loc>'+url(c)+'</loc></url>').join('\n')+'\n</urlset>\n');
