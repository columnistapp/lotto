/* Shared website locale selection: exact legal locale list. */
(function(){
"use strict";
const catalog=[["tr-tr","Türkçe"],["en-us","English"],["de-de","Deutsch"],["it-it","Italiano"],["ja-jp","日本語"],["pt-br","Português (Brasil)"],["es-es","Español (España)"],["ar","العربية"],["ko-kr","한국어"],["zh-hans","简体中文"],["th","ไทย"],["fr-fr","Français"],["vi","Tiếng Việt"],["pl","Polski"],["nl-nl","Nederlands"],["el-gr","Ελληνικά"],["ru-ru","Русский"],["id","Bahasa Indonesia"],["hi-in","हिन्दी"],["sv-se","Svenska"],["no-no","Norsk"],["da-dk","Dansk"],["cs-cz","Čeština"],["fi-fi","Suomi"],["zh-hant","繁體中文"]];
const codes=new Set(catalog.map(x=>x[0]));
const bases=Object.fromEntries(catalog.filter(x=>!x[0].startsWith("zh-")).map(x=>[x[0].split("-")[0],x[0]]));
Object.assign(bases,{nb:"no-no",nn:"no-no",in:"id",iw:""});
function normalize(value){
 const code=String(value||"").trim().toLowerCase().replace(/_/g,"-");
 if(codes.has(code))return code;
 if(code==="zh"||/^zh-(hans|cn|sg|my)(-|$)/.test(code))return "zh-hans";
 if(/^zh-(hant|tw|hk|mo)(-|$)/.test(code))return "zh-hant";
 return bases[code.split("-")[0]]||"";
}
function resolve(){
 const q=new URLSearchParams(location.search).get("lang");
 if(q!==null)return normalize(q)||"en-us";
 const hash=location.hash.slice(1);
 if(hash&&normalize(hash))return normalize(hash);
 return normalize(navigator.language||(navigator.languages||[])[0])||"en-us";
}
function apply(code){document.documentElement.lang=code;document.documentElement.dir=code==="ar"?"rtl":"ltr";}
function select(el,code){el.replaceChildren(...catalog.map(([value,label])=>{const o=document.createElement("option");o.value=value;o.lang=value;o.textContent=label;return o;}));el.value=code;}
function navigate(code){const url=new URL(location.href);url.searchParams.set("lang",code);if(normalize(url.hash.slice(1)))url.hash="";location.href=url.toString();}
window.ColumnistLocale={catalog,normalize,resolve,apply,select,navigate};
})();
