/*
 * COLUMNIST STORE AVAILABILITY
 * true  = active, clickable, and eligible for automatic device redirection
 * false = hidden, with no link and no automatic redirection
 *
 * When a store is ready, change only its value from false to true.
 */
window.COLUMNIST_STORE_CONFIG = Object.freeze({
  ios: false,
  macos: false,
  android: true,
  huawei: false,
  windows: true,
  harmony: false
});

/* Publication planning flags retained; inactive stores are hidden on both pages. */
window.COLUMNIST_STORE_ON_HOLD = Object.freeze({
  huawei: true,
  harmony: true
});

/*
 * Official, unmodified, locally hosted artwork; no third-party requests.
 * Apple: developer.apple.com/app-store/marketing/guidelines/
 * Google: partnermarketinghub.withgoogle.com/brands/google-play/
 * Huawei: AppGallery Connect, Download badges of all languages.
 * Microsoft: github.com/microsoft/app-store-badge/tree/04e2f38e29e5d8a24ddb465778dde36869839a0d/src/images
 * Huawei languages missing from the official package use its English PNG.
 * Only published/active stores show badges. One Apple badge per layout.
 */
(function(){
  "use strict";
  var base=new URL(".",document.currentScript.src);
  var huaweiLanguages=["ar","cs-cz","da-dk","el-gr","es-es","fr-fr","id","it-it","ja-jp","ko-kr","nl-nl","pl","pt-br","ru-ru","tr-tr"];
  var badgeLanguages=["en-us","tr-tr","de-de","it-it","ja-jp","pt-br","es-es","ar","ko-kr","zh-hans","zh-hant","th","fr-fr","vi","pl","nl-nl","el-gr","ru-ru","id","hi-in","sv-se","no-no","da-dk","cs-cz","fi-fi"];
  function badgeFor(store,lang){
    var code=badgeLanguages.indexOf(lang)>=0?lang:"en-us",id=store.id,ext="svg";
    if(id==="harmony")id="huawei";
    if(id==="huawei"&&huaweiLanguages.indexOf(code)<0){code="en-us";ext="png";}
    return {file:"store-badges/"+id+"-"+code+"."+ext,alt:store.name};
  }
  var defaults={ios:false,macos:false,android:false,huawei:false,windows:false,harmony:false};
  var stores=[
    {id:"ios",href:"https://apps.apple.com/app/id6826434377",name:"App Store for iOS",device:"phone"},
    {id:"macos",href:"https://apps.apple.com/app/id6826434377",name:"Mac App Store",device:"laptop"},
    {id:"android",href:"https://play.google.com/store/apps/details?id=com.columnist.lottoanalyticsai&utm_source=columnist_website&utm_campaign=website",name:"Google Play",device:"phone"},
    {id:"windows",href:"https://apps.microsoft.com/detail/9NXHVVZXZLC4?cid=columnist_website",name:"Microsoft Store",device:"desktop"},
    {id:"huawei",href:"https://appgallery.cloud.huawei.com/appDetail?pkgName=com.columnist.lottoanalyticsai",name:"HUAWEI AppGallery for Android™",device:"phone"},
    {id:"harmony",href:"https://appgallery.cloud.huawei.com/appDetail?pkgName=com.columnist.lottoanalyticsai.next",name:"HUAWEI AppGallery for HarmonyOS",device:"phone"}
  ];
  var shapes={
    phone:'<rect x="6" y="2" width="12" height="20" rx="2"/><path d="M10 18h4"/>',
    laptop:'<rect x="4" y="4" width="16" height="12" rx="1"/><path d="M2 20h20l-2-4H4z"/>',
    desktop:'<rect x="3" y="3" width="18" height="13" rx="1"/><path d="M12 16v4m-5 1h10"/>'
  };
  var titles={"en-us":"Trademarks","tr-tr":"Ticari markalar","de-de":"Marken","it-it":"Marchi","ja-jp":"商標","pt-br":"Marcas comerciais","es-es":"Marcas comerciales","ar":"العلامات التجارية","ko-kr":"상표","zh-hans":"商标","zh-hant":"商標","th":"เครื่องหมายการค้า","fr-fr":"Marques commerciales","vi":"Nhãn hiệu","pl":"Znaki towarowe","nl-nl":"Handelsmerken","el-gr":"Εμπορικά σήματα","ru-ru":"Товарные знаки","id":"Merek dagang","hi-in":"ट्रेडमार्क","sv-se":"Varumärken","no-no":"Varemerker","da-dk":"Varemærker","cs-cz":"Ochranné známky","fi-fi":"Tavaramerkit"};
  var creditPatterns={
  "en-us": [
    "{m} are trademarks of {o}.",
    "{m} are service marks of {o}.",
    "iOS is a trademark or registered trademark of Cisco in the U.S. and other countries.",
    "the Apple logo",
    "the Google Play logo",
    "the Microsoft logo",
    "the AppGallery logo"
  ],
  "tr-tr": [
    "{m}, {o} şirketinin ticari markalarıdır.",
    "{m}, {o} şirketinin hizmet markalarıdır.",
    "iOS, Cisco şirketinin ABD ve diğer ülkelerdeki ticari markası veya tescilli ticari markasıdır.",
    "Apple logosu",
    "Google Play logosu",
    "Microsoft logosu",
    "AppGallery logosu"
  ],
  "de-de": [
    "{m} sind Marken von {o}.",
    "{m} sind Dienstleistungsmarken von {o}.",
    "iOS ist eine Marke oder eingetragene Marke von Cisco in den USA und anderen Ländern.",
    "das Apple-Logo",
    "das Google Play-Logo",
    "das Microsoft-Logo",
    "das AppGallery-Logo"
  ],
  "it-it": [
    "{m} sono marchi di {o}.",
    "{m} sono marchi di servizio di {o}.",
    "iOS è un marchio o un marchio registrato di Cisco negli Stati Uniti e in altri Paesi.",
    "il logo Apple",
    "il logo Google Play",
    "il logo Microsoft",
    "il logo AppGallery"
  ],
  "ja-jp": [
    "{m} は {o} の商標です。",
    "{m} は {o} のサービスマークです。",
    "iOS は米国およびその他の国における Cisco の商標または登録商標です。",
    "Apple ロゴ",
    "Google Play ロゴ",
    "Microsoft ロゴ",
    "AppGallery ロゴ"
  ],
  "pt-br": [
    "{m} são marcas comerciais de {o}.",
    "{m} são marcas de serviço de {o}.",
    "iOS é uma marca comercial ou marca registrada da Cisco nos Estados Unidos e em outros países.",
    "o logotipo Apple",
    "o logotipo Google Play",
    "o logotipo Microsoft",
    "o logotipo AppGallery"
  ],
  "es-es": [
    "{m} son marcas comerciales de {o}.",
    "{m} son marcas de servicio de {o}.",
    "iOS es una marca comercial o registrada de Cisco en Estados Unidos y otros países.",
    "el logotipo de Apple",
    "el logotipo de Google Play",
    "el logotipo de Microsoft",
    "el logotipo de AppGallery"
  ],
  "ar": [
    "{m} علامات تجارية مملوكة لشركة {o}.",
    "{m} علامات خدمة مملوكة لشركة {o}.",
    "iOS علامة تجارية أو علامة تجارية مسجلة لشركة Cisco في الولايات المتحدة ودول أخرى.",
    "شعار Apple",
    "شعار Google Play",
    "شعار Microsoft",
    "شعار AppGallery"
  ],
  "ko-kr": [
    "{m}은(는) {o}의 상표입니다.",
    "{m}은(는) {o}의 서비스표입니다.",
    "iOS는 미국 및 기타 국가에서 Cisco의 상표 또는 등록 상표입니다.",
    "Apple 로고",
    "Google Play 로고",
    "Microsoft 로고",
    "AppGallery 로고"
  ],
  "zh-hans": [
    "{m} 是 {o} 的商标。",
    "{m} 是 {o} 的服务标志。",
    "iOS 是 Cisco 在美国及其他国家或地区的商标或注册商标。",
    "Apple 标志",
    "Google Play 标志",
    "Microsoft 标志",
    "AppGallery 标志"
  ],
  "zh-hant": [
    "{m} 是 {o} 的商標。",
    "{m} 是 {o} 的服務標章。",
    "iOS 是 Cisco 在美國及其他國家或地區的商標或註冊商標。",
    "Apple 標誌",
    "Google Play 標誌",
    "Microsoft 標誌",
    "AppGallery 標誌"
  ],
  "th": [
    "{m} เป็นเครื่องหมายการค้าของ {o}",
    "{m} เป็นเครื่องหมายบริการของ {o}",
    "iOS เป็นเครื่องหมายการค้าหรือเครื่องหมายการค้าจดทะเบียนของ Cisco ในสหรัฐอเมริกาและประเทศอื่น ๆ",
    "โลโก้ Apple",
    "โลโก้ Google Play",
    "โลโก้ Microsoft",
    "โลโก้ AppGallery"
  ],
  "fr-fr": [
    "{m} sont des marques commerciales de {o}.",
    "{m} sont des marques de service de {o}.",
    "iOS est une marque commerciale ou une marque déposée de Cisco aux États-Unis et dans d’autres pays.",
    "le logo Apple",
    "le logo Google Play",
    "le logo Microsoft",
    "le logo AppGallery"
  ],
  "vi": [
    "{m} là các nhãn hiệu của {o}.",
    "{m} là các nhãn hiệu dịch vụ của {o}.",
    "iOS là nhãn hiệu hoặc nhãn hiệu đã đăng ký của Cisco tại Hoa Kỳ và các quốc gia khác.",
    "logo Apple",
    "logo Google Play",
    "logo Microsoft",
    "logo AppGallery"
  ],
  "pl": [
    "{m} są znakami towarowymi należącymi do {o}.",
    "{m} są znakami usługowymi należącymi do {o}.",
    "iOS jest znakiem towarowym lub zastrzeżonym znakiem towarowym Cisco w Stanach Zjednoczonych i innych krajach.",
    "logo Apple",
    "logo Google Play",
    "logo Microsoft",
    "logo AppGallery"
  ],
  "nl-nl": [
    "{m} zijn handelsmerken van {o}.",
    "{m} zijn dienstmerken van {o}.",
    "iOS is een handelsmerk of gedeponeerd handelsmerk van Cisco in de Verenigde Staten en andere landen.",
    "het Apple-logo",
    "het Google Play-logo",
    "het Microsoft-logo",
    "het AppGallery-logo"
  ],
  "el-gr": [
    "Τα {m} είναι εμπορικά σήματα της {o}.",
    "Τα {m} είναι σήματα υπηρεσιών της {o}.",
    "Το iOS είναι εμπορικό σήμα ή καταχωρισμένο εμπορικό σήμα της Cisco στις ΗΠΑ και σε άλλες χώρες.",
    "το λογότυπο Apple",
    "το λογότυπο Google Play",
    "το λογότυπο Microsoft",
    "το λογότυπο AppGallery"
  ],
  "ru-ru": [
    "{m} являются товарными знаками {o}.",
    "{m} являются знаками обслуживания {o}.",
    "iOS является товарным знаком или зарегистрированным товарным знаком Cisco в США и других странах.",
    "логотип Apple",
    "логотип Google Play",
    "логотип Microsoft",
    "логотип AppGallery"
  ],
  "id": [
    "{m} adalah merek dagang milik {o}.",
    "{m} adalah merek jasa milik {o}.",
    "iOS adalah merek dagang atau merek dagang terdaftar Cisco di Amerika Serikat dan negara lain.",
    "logo Apple",
    "logo Google Play",
    "logo Microsoft",
    "logo AppGallery"
  ],
  "hi-in": [
    "{m}, {o} के ट्रेडमार्क हैं।",
    "{m}, {o} के सेवा चिह्न हैं।",
    "iOS, अमेरिका और अन्य देशों में Cisco का ट्रेडमार्क या पंजीकृत ट्रेडमार्क है।",
    "Apple लोगो",
    "Google Play लोगो",
    "Microsoft लोगो",
    "AppGallery लोगो"
  ],
  "sv-se": [
    "{m} är varumärken som tillhör {o}.",
    "{m} är tjänstevarumärken som tillhör {o}.",
    "iOS är ett varumärke eller registrerat varumärke som tillhör Cisco i USA och andra länder.",
    "Apple-logotypen",
    "Google Play-logotypen",
    "Microsoft-logotypen",
    "AppGallery-logotypen"
  ],
  "no-no": [
    "{m} er varemerker som tilhører {o}.",
    "{m} er tjenestemerker som tilhører {o}.",
    "iOS er et varemerke eller registrert varemerke som tilhører Cisco i USA og andre land.",
    "Apple-logoen",
    "Google Play-logoen",
    "Microsoft-logoen",
    "AppGallery-logoen"
  ],
  "da-dk": [
    "{m} er varemærker tilhørende {o}.",
    "{m} er tjenestemærker tilhørende {o}.",
    "iOS er et varemærke eller registreret varemærke tilhørende Cisco i USA og andre lande.",
    "Apple-logoet",
    "Google Play-logoet",
    "Microsoft-logoet",
    "AppGallery-logoet"
  ],
  "cs-cz": [
    "{m} jsou ochranné známky společnosti {o}.",
    "{m} jsou známky služeb společnosti {o}.",
    "iOS je ochranná známka nebo registrovaná ochranná známka společnosti Cisco v USA a dalších zemích.",
    "logo Apple",
    "logo Google Play",
    "logo Microsoft",
    "logo AppGallery"
  ],
  "fi-fi": [
    "{m} ovat yhtiön {o} tavaramerkkejä.",
    "{m} ovat yhtiön {o} palvelumerkkejä.",
    "iOS on Ciscon tavaramerkki tai rekisteröity tavaramerkki Yhdysvalloissa ja muissa maissa.",
    "Apple-logo",
    "Google Play -logo",
    "Microsoft-logo",
    "AppGallery-logo"
  ]
};
  function icon(store){
    return '<span class="store-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" focusable="false">'+shapes[store.device]+'</svg></span>';
  }
  function render(nav,strings,lang,notice){
    var config=window.COLUMNIST_STORE_CONFIG||defaults;
    // iOS and macOS share one listing. Keep both device redirects, but show one link.
    var active=stores.filter(function(store){
      return config[store.id]===true && !(store.id==="macos" && config.ios===true);
    });
    nav.innerHTML="";
    nav.hidden=active.length===0;
    nav.setAttribute("data-count",String(active.length));
    var panel=nav.closest("#platforms");
    if(panel)panel.hidden=active.length===0;
    var appleBadgeShown=false,used={};
    active.forEach(function(store){
      var card=document.createElement("a");
      card.className="store";
      card.setAttribute("data-store",store.id);
      card.href=store.href;
      var asset=badgeFor(store,lang);
      var apple=store.id==="ios"||store.id==="macos";
      if(apple&&config.ios&&config.macos)asset.alt="App Store (iOS, macOS)";
      function addLabel(text){
        var name=document.createElement("span");
        name.className="store-name";name.textContent=text;card.appendChild(name);
      }
      if(asset&&/^store-badges\/[a-z0-9_.-]+\.(svg|png)$/i.test(asset.file)){
        if(apple)appleBadgeShown=true;
        used[store.id]=true;
        card.classList.add("has-badge");
        var img=document.createElement("img");
        img.className="store-badge";img.alt=asset.alt;img.src=new URL(asset.file+(store.id==="windows"?"?v=dark1":""),base).href;
        card.appendChild(img);
        // AppGallery uses the same badge for both platforms: distinguish the two destinations only when needed.
        if(config.huawei===true&&config.harmony===true&&(store.id==="huawei"||store.id==="harmony")){
          addLabel(store.id==="huawei"?"Android™":"HarmonyOS");
        }
        img.addEventListener("error",function(){
          card.innerHTML="";
          card.classList.remove("has-badge");
          card.insertAdjacentHTML("afterbegin",icon(store));
          addLabel(store.name);
        });
      }else{
        card.insertAdjacentHTML("beforeend",icon(store));
        addLabel(store.name);
      }
      nav.appendChild(card);
    });
    if(notice){
      notice.innerHTML="";
      notice.hidden=active.length===0;
      if(active.length){
        var heading=document.createElement("h2");
        heading.textContent=titles[lang]||titles["en-us"];notice.appendChild(heading);
        var p=document.createElement("p"),pattern=creditPatterns[lang]||creditPatterns["en-us"];
        function marks(items,owner,service){
          var conjunctions={"en-us":" and ","tr-tr":" ve ","de-de":" und ","it-it":" e ","pt-br":" e ","es-es":" y ","fr-fr":" et ","vi":" và ","pl":" i ","nl-nl":" en ","el-gr":" και ","ru-ru":" и ","id":" dan ","hi-in":" और ","sv-se":" och ","no-no":" og ","da-dk":" og ","cs-cz":" a ","fi-fi":" ja ","ar":" و","th":" และ ","ko-kr":" 및 ","zh-hans":"和","zh-hant":"及","ja-jp":"および"};
          var sep=lang==="ar"?"، ":(lang==="zh-hans"||lang==="zh-hant"||lang==="ja-jp"?"、":", ");
          var label=items.length>1?items.slice(0,-1).join(sep)+(conjunctions[lang]||" and ")+items[items.length-1]:items[0];
          var template=pattern[service?1:0];
          if(items.length===1&&lang==="en-us")template=service?"{m} is a service mark of {o}.":"{m} is a trademark of {o}.";
          if(items.length===1&&lang==="tr-tr")template=service?"{m}, {o} şirketinin hizmet markasıdır.":"{m}, {o} şirketinin ticari markasıdır.";
          return template.replace("{m}",label).replace("{o}",owner);
        }
        var lines=[];
        if(config.ios===true||config.macos===true){
          var appleMarks=["Apple"];
          if(appleBadgeShown)appleMarks.push(pattern[3]);
          if(config.macos===true)appleMarks.push("macOS");
          lines.push(marks(appleMarks,"Apple Inc.",false));
          var serviceMarks=[];
          if(config.ios===true)serviceMarks.push("App Store");
          if(config.macos===true)serviceMarks.push("Mac App Store");
          lines.push(marks(serviceMarks,"Apple Inc.",true));
          if(config.ios===true)lines.push(pattern[2]);
        }
        if(config.android===true||config.huawei===true){
          var googleMarks=[];
          if(config.huawei===true)googleMarks.push("Android");
          if(config.android===true){googleMarks.push("Google Play");if(used.android)googleMarks.push(pattern[4]);}
          lines.push(marks(googleMarks,"Google LLC",false));
        }
        if(config.windows===true){
          var msMarks=["Microsoft","Microsoft Store"];
          if(used.windows)msMarks.push(pattern[5]);
          lines.push(marks(msMarks,lang==="en-us"?"the Microsoft group of companies":"Microsoft",false));
        }
        if(config.huawei===true||config.harmony===true){
          var huaweiMarks=["HUAWEI","AppGallery"];
          if(config.harmony===true)huaweiMarks.push("HarmonyOS");
          if(used.huawei||used.harmony)huaweiMarks.push(pattern[6]);
          lines.push(marks(huaweiMarks,"Huawei Technologies Co., Ltd.",false));
        }
        p.lang=lang;p.dir=lang==="ar"?"rtl":"ltr";p.textContent=lines.join(" ");notice.appendChild(p);
      }
    }
    return {config:config,stores:stores};
  }
  window.ColumnistStores=Object.freeze({render:render});
})();
