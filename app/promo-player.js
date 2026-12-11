/* Columnist multilingual promo — no external services, one shared MP4. */
(() => {
 'use strict';
 const root=document.getElementById('columnist-promo'); if(!root||typeof root.showModal!=='function')return;
 const base=new URL('../Media/promo/',document.currentScript.src);
 const asset=path=>new URL(path,base).href;
 const names={'en':'English','tr':'Türkçe','de-de':'Deutsch','fr-fr':'Français','es-es':'Español','it-it':'Italiano','pt-br':'Português (Brasil)','nl-nl':'Nederlands','ru-ru':'Русский','pl':'Polski','cs-cz':'Čeština','da-dk':'Dansk','sv-se':'Svenska','no-no':'Norsk','fi-fi':'Suomi','el-gr':'Ελληνικά','ar':'العربية','hi-in':'हिन्दी','id':'Bahasa Indonesia','th':'ไทย','vi':'Tiếng Việt','ja-jp':'日本語','ko-kr':'한국어','zh-hans':'简体中文','zh-hant':'繁體中文'};
 // Title, play, pause, enable sound, mute, audio language, captions, off, position, error
 const labels={
 en:['Introduction','Play','Pause','Enable sound','Mute','Audio language','Subtitles','Off','Playback position','Playback unavailable. Try again.'],
 tr:['Tanıtım','Oynat','Duraklat','Sesi aç','Sesi kapat','Seslendirme dili','Altyazı','Kapalı','Oynatma konumu','Oynatma başarısız. Tekrar deneyin.'],
 'de-de':['Vorstellung','Abspielen','Pause','Ton einschalten','Stumm','Audiosprache','Untertitel','Aus','Wiedergabeposition','Wiedergabe nicht möglich. Erneut versuchen.'],
 'fr-fr':['Présentation','Lire','Pause','Activer le son','Couper le son','Langue audio','Sous-titres','Désactivés','Position de lecture','Lecture impossible. Réessayez.'],
 'es-es':['Presentación','Reproducir','Pausa','Activar sonido','Silenciar','Idioma del audio','Subtítulos','Desactivados','Posición de reproducción','No se puede reproducir. Inténtalo de nuevo.'],
 'it-it':['Presentazione','Riproduci','Pausa','Attiva audio','Disattiva audio','Lingua audio','Sottotitoli','Disattivati','Posizione di riproduzione','Riproduzione non disponibile. Riprova.'],
 'pt-br':['Apresentação','Reproduzir','Pausar','Ativar som','Silenciar','Idioma do áudio','Legendas','Desativadas','Posição da reprodução','Não foi possível reproduzir. Tente novamente.'],
 'nl-nl':['Introductie','Afspelen','Pauzeren','Geluid aan','Dempen','Audiotaal','Ondertiteling','Uit','Afspeelpositie','Afspelen niet mogelijk. Probeer opnieuw.'],
 'ru-ru':['Знакомство','Воспроизвести','Пауза','Включить звук','Выключить звук','Язык озвучивания','Субтитры','Выкл.','Позиция воспроизведения','Не удалось воспроизвести. Повторите попытку.'],
 pl:['Prezentacja','Odtwórz','Wstrzymaj','Włącz dźwięk','Wycisz','Język dźwięku','Napisy','Wyłączone','Pozycja odtwarzania','Nie można odtworzyć. Spróbuj ponownie.'],
 'cs-cz':['Představení','Přehrát','Pozastavit','Zapnout zvuk','Ztlumit','Jazyk zvuku','Titulky','Vypnuto','Pozice přehrávání','Přehrávání se nezdařilo. Zkuste to znovu.'],
 'da-dk':['Introduktion','Afspil','Pause','Slå lyd til','Slå lyd fra','Lydsprog','Undertekster','Fra','Afspilningsposition','Afspilning mislykkedes. Prøv igen.'],
 'sv-se':['Introduktion','Spela upp','Pausa','Slå på ljud','Stäng av ljud','Ljudspråk','Undertexter','Av','Uppspelningsposition','Uppspelningen misslyckades. Försök igen.'],
 'no-no':['Introduksjon','Spill av','Pause','Slå på lyd','Demp','Lydspråk','Undertekster','Av','Avspillingsposisjon','Avspilling mislyktes. Prøv igjen.'],
 'fi-fi':['Esittely','Toista','Tauko','Ota ääni käyttöön','Mykistä','Äänen kieli','Tekstitys','Pois','Toistokohta','Toisto epäonnistui. Yritä uudelleen.'],
 'el-gr':['Παρουσίαση','Αναπαραγωγή','Παύση','Ενεργοποίηση ήχου','Σίγαση','Γλώσσα ήχου','Υπότιτλοι','Ανενεργοί','Θέση αναπαραγωγής','Η αναπαραγωγή απέτυχε. Δοκιμάστε ξανά.'],
 ar:['مقدمة','تشغيل','إيقاف مؤقت','تشغيل الصوت','كتم الصوت','لغة الصوت','الترجمة النصية','إيقاف','موضع التشغيل','تعذّر التشغيل. حاول مرة أخرى.'],
 'hi-in':['परिचय','चलाएँ','रोकें','आवाज़ चालू करें','आवाज़ बंद करें','ऑडियो भाषा','उपशीर्षक','बंद','प्लेबैक स्थिति','प्लेबैक विफल रहा। फिर से कोशिश करें।'],
 id:['Pengenalan','Putar','Jeda','Aktifkan suara','Bisukan','Bahasa audio','Subtitel','Nonaktif','Posisi pemutaran','Pemutaran gagal. Coba lagi.'],
 th:['แนะนำ','เล่น','หยุดชั่วคราว','เปิดเสียง','ปิดเสียง','ภาษาเสียง','คำบรรยาย','ปิด','ตำแหน่งการเล่น','ไม่สามารถเล่นได้ โปรดลองอีกครั้ง'],
 vi:['Giới thiệu','Phát','Tạm dừng','Bật âm thanh','Tắt âm thanh','Ngôn ngữ âm thanh','Phụ đề','Tắt','Vị trí phát','Không thể phát. Vui lòng thử lại.'],
 'ja-jp':['紹介','再生','一時停止','音声をオン','ミュート','音声言語','字幕','オフ','再生位置','再生できません。もう一度お試しください。'],
 'ko-kr':['소개','재생','일시 정지','소리 켜기','음소거','음성 언어','자막','끄기','재생 위치','재생할 수 없습니다. 다시 시도하세요.'],
 'zh-hans':['介绍','播放','暂停','开启声音','静音','音频语言','字幕','关闭','播放位置','无法播放，请重试。'],
 'zh-hant':['介紹','播放','暫停','開啟聲音','靜音','音訊語言','字幕','關閉','播放位置','無法播放，請重試。']};
 const map=value=>{const k=String(value||'').toLowerCase(); return k==='en-us'?'en':k==='tr-tr'?'tr':k;};
 const locale=map(window.ColumnistLocale?.resolve?.()||'en-us');
 const initial=Object.hasOwn(names,locale)?locale:'en', L=labels[initial];
 const tag=k=>({'no-no':'nb-NO','zh-hans':'zh-Hans','zh-hant':'zh-Hant'}[k]||k);
 root.lang=tag(initial);root.dir=initial==='ar'?'rtl':'ltr';
 function el(t,attrs={},text=''){const n=document.createElement(t);for(const [k,v] of Object.entries(attrs))n.setAttribute(k,v);if(text)n.textContent=text;return n;}
 const closeLabels={"en":"Close","tr":"Kapat","de-de":"Schließen","fr-fr":"Fermer","es-es":"Cerrar","it-it":"Chiudi","pt-br":"Fechar","nl-nl":"Sluiten","ru-ru":"Закрыть","pl":"Zamknij","cs-cz":"Zavřít","da-dk":"Luk","sv-se":"Stäng","no-no":"Lukk","fi-fi":"Sulje","el-gr":"Κλείσιμο","ar":"إغلاق","hi-in":"बंद करें","id":"Tutup","th":"ปิด","vi":"Đóng","ja-jp":"閉じる","ko-kr":"닫기","zh-hans":"关闭","zh-hant":"關閉"};
 const extra={
 en:['Quality','Auto','Full screen','Exit full screen','Loading…','Settings'],tr:['Kalite','Otomatik','Tam ekran','Tam ekrandan çık','Yükleniyor…','Ayarlar'],
 'de-de':['Qualität','Auto','Vollbild','Vollbild verlassen','Laden…','Einstellungen'],'fr-fr':['Qualité','Auto','Plein écran','Quitter le plein écran','Chargement…','Paramètres'],
 'es-es':['Calidad','Auto','Pantalla completa','Salir de pantalla completa','Cargando…','Ajustes'],'it-it':['Qualità','Auto','Schermo intero','Esci da schermo intero','Caricamento…','Impostazioni'],
 'pt-br':['Qualidade','Auto','Tela cheia','Sair da tela cheia','Carregando…','Configurações'],'nl-nl':['Kwaliteit','Auto','Volledig scherm','Volledig scherm sluiten','Laden…','Instellingen'],
 'ru-ru':['Качество','Авто','Полный экран','Выйти из полноэкранного режима','Загрузка…','Настройки'],pl:['Jakość','Auto','Pełny ekran','Zamknij pełny ekran','Ładowanie…','Ustawienia'],
 'cs-cz':['Kvalita','Auto','Celá obrazovka','Ukončit celou obrazovku','Načítání…','Nastavení'],'da-dk':['Kvalitet','Auto','Fuld skærm','Afslut fuld skærm','Indlæser…','Indstillinger'],
 'sv-se':['Kvalitet','Auto','Helskärm','Avsluta helskärm','Laddar…','Inställningar'],'no-no':['Kvalitet','Auto','Fullskjerm','Avslutt fullskjerm','Laster…','Innstillinger'],
 'fi-fi':['Laatu','Auto','Koko näyttö','Poistu koko näytöstä','Ladataan…','Asetukset'],'el-gr':['Ποιότητα','Αυτόματα','Πλήρης οθόνη','Έξοδος πλήρους οθόνης','Φόρτωση…','Ρυθμίσεις'],
 ar:['الجودة','تلقائي','ملء الشاشة','الخروج من ملء الشاشة','جارٍ التحميل…','الإعدادات'],'hi-in':['गुणवत्ता','ऑटो','पूर्ण स्क्रीन','पूर्ण स्क्रीन से बाहर निकलें','लोड हो रहा है…','सेटिंग्स'],
 id:['Kualitas','Otomatis','Layar penuh','Keluar dari layar penuh','Memuat…','Pengaturan'],th:['คุณภาพ','อัตโนมัติ','เต็มหน้าจอ','ออกจากเต็มหน้าจอ','กำลังโหลด…','การตั้งค่า'],
 vi:['Chất lượng','Tự động','Toàn màn hình','Thoát toàn màn hình','Đang tải…','Cài đặt'],'ja-jp':['画質','自動','全画面','全画面を終了','読み込み中…','設定'],
 'ko-kr':['화질','자동','전체 화면','전체 화면 종료','로딩 중…','설정'],'zh-hans':['画质','自动','全屏','退出全屏','加载中…','设置'],'zh-hant':['畫質','自動','全螢幕','退出全螢幕','載入中…','設定']};
 const X=extra[initial]||extra.en;
 const icons={play:'<path d="m9 5 12 7-12 7z" fill="currentColor" stroke="none"/>',pause:'<path d="M9 5v14M16 5v14" stroke-width="3.5"/>',mute:'<path d="M3 9h4l5-4v14l-5-4H3z"/><path d="m16 9 6 6m0-6-6 6"/>',sound:'<path d="M3 9h4l5-4v14l-5-4H3z"/><path d="M16 8a6 6 0 0 1 0 8m3-11a10 10 0 0 1 0 14"/>',close:'<path d="m6 6 12 12M18 6 6 18"/>',full:'<path d="M9 3H3v6m12-6h6v6M3 15v6h6m12-6v6h-6"/>',exit:'<path d="M3 9h6V3m12 6h-6V3M9 21v-6H3m12 6v-6h6"/>',settings:'<circle cx="12" cy="12" r="3"/><path d="M12 2v3m0 14v3M2 12h3m14 0h3M5 5l2 2m10 10 2 2M19 5l-2 2M7 17l-2 2"/>',replay:'<path d="M4 12a8 8 0 1 1 2 5M4 4v8h8"/>'};
 function icon(b,k,label){b.innerHTML='<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">'+icons[k]+'</svg>';b.setAttribute('aria-label',label);b.title=label;}
 function button(k,label,cls){const b=el('button',{type:'button',class:cls||'cp-btn'});icon(b,k,label);return b;}
 const replay=button('replay',L[0],'cp-replay');replay.append(el('span',{},L[0]));replay.lang=tag(initial);replay.dir=root.dir;root.after(replay);
 const title=el('h2',{id:'columnist-promo-title'},L[0]);root.setAttribute('aria-labelledby',title.id);
 const close=button('close',closeLabels[initial],'cp-btn cp-close');
 const video=el('video',{class:'cp-video',playsinline:'',preload:'auto','aria-label':L[0],poster:asset('poster.jpg')});
 video.defaultMuted=true;video.muted=true;video.addEventListener('volumechange',()=>{if(!video.muted)video.muted=true;});
 const audio=el('audio',{preload:'none'});
 const stage=el('div',{class:'cp-stage'}),top=el('div',{class:'cp-top'}),bottom=el('div',{class:'cp-bottom'}),bar=el('div',{class:'cp-bar'}),timeline=el('div',{class:'cp-timeline'});
 const play=button('play',L[1]),sound=button('mute',L[3]),full=button('full',X[2]),cc=button('settings',L[6]),language=button('settings',L[5]),center=button('play',L[1],'cp-center');
 const seek=el('input',{type:'range',min:'0',max:'50',step:'.05',value:'0','aria-label':L[8],dir:'ltr'}),time=el('span',{class:'cp-time',dir:'ltr'},'0:00 / 0:50');
 const picks=el('div',{class:'cp-picks',hidden:''}),audioSelect=el('select',{'aria-label':L[5]}),subSelect=el('select',{'aria-label':L[6]}),quality=el('select',{'aria-label':X[0]});
 const qualityBadge=el('button',{type:'button',class:'cp-btn cp-quality','aria-label':X[0],title:X[0]},'HD');
 cc.innerHTML='<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="5" width="20" height="14" rx="3"/><path d="M10 9a2.5 2.5 0 0 0-4 2v2a2.5 2.5 0 0 0 4 2m8-6a2.5 2.5 0 0 0-4 2v2a2.5 2.5 0 0 0 4 2"/></svg>';cc.classList.add('cp-cc');
 language.innerHTML='<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 14v-2a9 9 0 0 1 18 0v2"/><rect x="3" y="12" width="5" height="8" rx="2"/><rect x="16" y="12" width="5" height="8" rx="2"/></svg>';
 const captions=el('div',{class:'cp-captions','aria-hidden':'true',hidden:''}),captionText=el('span');captions.append(captionText);
 const menuTitle=el('div',{class:'cp-menu-title'}),menuList=el('div',{class:'cp-menu-list'});picks.append(menuTitle,menuList);picks.id='cp-option-panel';
 const menus=new Map([[qualityBadge,[X[0],quality]],[cc,[L[6],subSelect]],[language,[L[5],audioSelect]]]);let menuButton=null;
 for(const b of menus.keys()){b.setAttribute('aria-expanded','false');b.setAttribute('aria-controls',picks.id);}
 for(const [v,t] of [['auto',X[1]],['hd','HD · 720p'],['sd','SD · 480p']])quality.append(el('option',{value:v},t));
 subSelect.append(el('option',{value:'off'},L[7]));
 for(const [code,name] of Object.entries(names))for(const s of [audioSelect,subSelect])s.append(el('option',{value:code,lang:tag(code)},name));
 audioSelect.value=initial;subSelect.value=initial;
 
 const loading=el('div',{class:'cp-loading',role:'status',hidden:''});loading.append(el('span',{class:'cp-spinner','aria-hidden':'true'}),el('span',{},X[4]));
 const status=el('p',{class:'cp-status',role:'status',hidden:''});
 top.append(title,close);timeline.append(seek,time);bar.append(play,sound,language,cc,qualityBadge,full);bottom.append(timeline,bar,status);stage.append(video,audio,top,center,loading,captions,bottom,picks);root.append(stage);
 let wanted=false,audible=false,loaded='',serial=0,track=null,starting=false,waitingAudio=false,buffering=false,switching=false,current='',timer=null,hideTimer=null,stallTimer=null,pendingTime=0;
 const sources={hd:'promo-hd.mp4',sd:'promo-sd.mp4'};
 const connection=()=>navigator.connection||navigator.mozConnection||navigator.webkitConnection;
 function preferred(){const c=connection();return c&&(c.saveData||/^(slow-2g|2g|3g)$/.test(c.effectiveType||'')||(c.downlink>0&&c.downlink<2.5))?'sd':'hd';}
 function error(){status.textContent=L[9];status.hidden=false;showControls();}
 function clear(){status.hidden=true;status.textContent='';}
 function showControls(){stage.classList.remove('cp-idle');clearTimeout(hideTimer);if(wanted&& !buffering&&!switching&&picks.hidden&&status.hidden&&!matchMedia('(prefers-reduced-motion: reduce)').matches)hideTimer=setTimeout(()=>{if(!stage.contains(document.activeElement)||!document.activeElement.matches(':focus-visible'))stage.classList.add('cp-idle');},3000);}
 function syncUI(){icon(play,wanted?'pause':'play',wanted?L[2]:L[1]);icon(center,wanted?'pause':'play',wanted?L[2]:L[1]);icon(sound,audible?'sound':'mute',audible?L[4]:L[3]);sound.setAttribute('aria-pressed',String(audible));center.hidden=wanted||buffering||switching;loading.hidden=!(root.open&&(buffering||switching));qualityBadge.textContent=current.toUpperCase()||'HD';cc.classList.toggle('cp-selected',subSelect.value!=='off');showControls();}
 function align(){if(Number.isFinite(audio.duration)&&Math.abs(audio.currentTime-video.currentTime)>.18)audio.currentTime=Math.min(video.currentTime,audio.duration);}
 function renderCaptions(){const active=track?.track?.activeCues;const lines=active?Array.from(active).map(c=>c.getCueAsHTML().textContent).join('\n'):'';captionText.textContent=lines;captions.hidden=!lines||subSelect.value==='off';}
 function setCaptions(){if(track){track.track.mode='disabled';track.remove();track=null;}renderCaptions();cc.classList.toggle('cp-selected',subSelect.value!=='off');if(subSelect.value==='off')return;const code=subSelect.value,t=el('track',{kind:'subtitles',srclang:tag(code),label:names[code],src:asset('subtitles/'+code+'.vtt')});track=t;video.append(t);t.track.mode='hidden';t.track.addEventListener('cuechange',renderCaptions);t.addEventListener('load',()=>{if(track===t){t.track.mode='hidden';renderCaptions();}});t.addEventListener('error',()=>{if(track===t)error();});}
 function bufferedAhead(){const t=video.currentTime;for(let i=0;i<video.buffered.length;i++)if(video.buffered.start(i)<=t+.1&&video.buffered.end(i)>=t)return video.buffered.end(i)-t;return 0;}
 function ready(){return video.readyState>=3&&(bufferedAhead()>=Math.min(3,Math.max(0,(video.duration||50)-video.currentTime))||video.readyState>=4);}
 function loadQuality(mode,position=0){serial++;clearTimeout(stallTimer);current=mode;pendingTime=position;switching=true;buffering=true;starting=false;waitingAudio=false;video.pause();audio.pause();video.src=asset(sources[mode]);video.load();setCaptions();syncUI();}
 function stall(){if(!wanted||!root.open)return;buffering=true;audio.pause();video.pause();syncUI();clearTimeout(stallTimer);if(quality.value==='auto'&&current==='hd')stallTimer=setTimeout(()=>{if(root.open&&wanted&&buffering&&current==='hd')loadQuality('sd',switching?pendingTime:video.currentTime);},4000);}
 async function playVideo(token){if(token!==serial||!wanted||!root.open)return;try{await video.play();}catch(e){if(token===serial){wanted=false;buffering=false;audio.pause();syncUI();if(e.name!=='NotAllowedError'&&e.name!=='AbortError')error();}}}
 function stop(){serial++;wanted=false;starting=false;waitingAudio=false;buffering=false;clearTimeout(stallTimer);video.pause();audio.pause();syncUI();}
 async function start(){if(!root.open||!wanted||switching||starting||waitingAudio)return;if(!ready()){stall();return;}clearTimeout(stallTimer);buffering=false;const token=++serial;syncUI();if(!audible){audio.pause();await playVideo(token);return;}starting=true;video.pause();audio.pause();try{if(loaded!==audioSelect.value){loaded=audioSelect.value;audio.src=asset('audio/'+loaded+'.mp3');}audio.currentTime=video.currentTime;await audio.play();if(token!==serial||!wanted||!root.open)return;starting=false;align();await playVideo(token);}catch(e){if(token!==serial)return;starting=false;waitingAudio=false;audible=false;audio.pause();loaded='';error();syncUI();await playVideo(token);}}
 function toggle(){if(wanted)stop();else{wanted=true;clear();syncUI();if(video.error){loadQuality(current||preferred(),video.currentTime||0);stall();}else if(switching)stall();else start();}}
 play.addEventListener('click',toggle);center.addEventListener('click',toggle);video.addEventListener('click',()=>{if(stage.classList.contains('cp-idle'))showControls();else toggle();});
 sound.addEventListener('click',()=>{audible=!audible;starting=false;waitingAudio=false;serial++;syncUI();clear();if(wanted&&!switching)start();else if(!audible)audio.pause();});
 audioSelect.addEventListener('change',()=>{if(wanted&&audible&&!switching){starting=false;waitingAudio=false;serial++;start();}});subSelect.addEventListener('change',()=>{clear();setCaptions();});
 quality.addEventListener('change',()=>{const mode=quality.value==='auto'?preferred():quality.value;if(mode!==current)loadQuality(mode,switching?pendingTime:video.currentTime);});
 function closeMenu(restore=false){const previous=menuButton;menuButton=null;picks.hidden=true;stage.classList.remove('cp-menu-open');for(const b of menus.keys())b.setAttribute('aria-expanded','false');if(restore&&previous)previous.focus({preventScroll:true});showControls();}
 function openMenu(b){if(menuButton===b){closeMenu(true);return;}closeMenu();menuButton=b;const [label,select]=menus.get(b);menuTitle.textContent=label;menuList.replaceChildren();for(const opt of select.options){const item=el('button',{type:'button',class:'cp-option','aria-pressed':String(opt.value===select.value)});item.append(el('span',{},opt.textContent),el('span',{class:'cp-check','aria-hidden':'true'},opt.value===select.value?'✓':''));item.addEventListener('click',()=>{select.value=opt.value;select.dispatchEvent(new Event('change'));closeMenu(true);});menuList.append(item);}picks.hidden=false;stage.classList.add('cp-menu-open');b.setAttribute('aria-expanded','true');const active=menuList.querySelector('[aria-pressed="true"]');if(active){menuList.scrollTop=Math.max(0,active.offsetTop-menuList.offsetTop-menuList.clientHeight/2);active.focus({preventScroll:true});}showControls();}
 for(const b of menus.keys())b.addEventListener('click',()=>openMenu(b));
 stage.addEventListener('pointerdown',e=>{if(menuButton&&!picks.contains(e.target)&&![...menus.keys()].some(b=>b.contains(e.target)))closeMenu();});
 root.addEventListener('cancel',e=>{if(menuButton){e.preventDefault();closeMenu(true);}});
 seek.addEventListener('input',()=>{if(switching)return;video.currentTime=Number(seek.value);if(audible&&loaded===audioSelect.value)align();});
 video.addEventListener('loadedmetadata',()=>{seek.max=String(video.duration);if(switching&&pendingTime>0)video.currentTime=Math.min(pendingTime,Math.max(0,video.duration-.1));switching=false;if(wanted){stall();if(ready()&&!video.seeking)start();}else{buffering=false;syncUI();}});
 function resume(){if(root.open&&wanted&&buffering&&!switching&&!video.seeking&&!waitingAudio&&ready())start();}
 for(const evt of ['progress','canplay','canplaythrough','seeked'])video.addEventListener(evt,resume);
 video.addEventListener('waiting',()=>{if(!starting&&!switching)stall();});
 video.addEventListener('playing',()=>{buffering=false;clearTimeout(stallTimer);syncUI();if(wanted&&audible&&!starting&&audio.paused){const token=serial;align();audio.play().catch(()=>{if(token===serial){audible=false;syncUI();error();}});}});
 audio.addEventListener('waiting',()=>{if(wanted&&audible&&!starting){waitingAudio=true;buffering=true;video.pause();syncUI();}});
 audio.addEventListener('playing',()=>{if(waitingAudio&&wanted&&audible&&!starting){waitingAudio=false;buffering=false;align();playVideo(serial);}});
 audio.addEventListener('error',()=>{if(audible&&wanted&&!starting){audible=false;waitingAudio=false;loaded='';syncUI();error();if(!switching)start();}});
 video.addEventListener('ended',()=>{if(root.open)root.close();});video.addEventListener('error',()=>{if(!root.open)return;if(current==='hd'&&quality.value==='auto'){loadQuality('sd',switching?pendingTime:video.currentTime);return;}switching=false;stop();error();});
 function fmt(n){return Math.floor(n/60)+':'+String(Math.floor(n%60)).padStart(2,'0');}
 function tick(){renderCaptions();if(!switching&&!video.seeking){seek.value=String(video.currentTime);time.textContent=fmt(video.currentTime)+' / '+fmt(Number.isFinite(video.duration)?Math.ceil(video.duration):50);const d=Number(seek.max)||50;seek.style.setProperty('--played',Math.min(100,100*video.currentTime/d)+'%');seek.style.setProperty('--buffered',Math.min(100,100*(video.currentTime+bufferedAhead())/d)+'%');}if(wanted&&audible&&!starting&&!waitingAudio&&!video.paused&&!audio.paused&&video.readyState>=3&&audio.readyState>=3)align();resume();}
 video.addEventListener('timeupdate',tick);
 function fullscreenUI(){const active=document.fullscreenElement===root||root.classList.contains('cp-expanded');icon(full,active?'exit':'full',active?X[3]:X[2]);}
 full.addEventListener('click',async()=>{if(document.fullscreenElement===root){await document.exitFullscreen().catch(()=>{});}else if(root.classList.contains('cp-expanded')){root.classList.remove('cp-expanded');}else{try{if(!root.requestFullscreen)throw Error();await root.requestFullscreen();}catch{root.classList.add('cp-expanded');}}fullscreenUI();});
 document.addEventListener('fullscreenchange',fullscreenUI);
 for(const event of ['pointermove','keydown','focusin'])stage.addEventListener(event,showControls);
 function openPromo(){if(root.open)return;audible=false;wanted=!matchMedia('(prefers-reduced-motion: reduce)').matches;clear();root.showModal();document.documentElement.classList.add('cp-modal-open');closeMenu();loadQuality(quality.value==='auto'?preferred():quality.value);if(wanted)stall();timer=setInterval(tick,250);showControls();}
 function cleanup(){stop();audible=false;switching=false;buffering=false;clearInterval(timer);clearTimeout(hideTimer);clearTimeout(stallTimer);if(document.fullscreenElement===root)document.exitFullscreen().catch(()=>{});root.classList.remove('cp-expanded');fullscreenUI();if(track){track.track.mode='disabled';track.remove();track=null;}renderCaptions();closeMenu();video.removeAttribute('src');video.load();audio.removeAttribute('src');audio.load();loaded='';document.documentElement.classList.remove('cp-modal-open');replay.focus({preventScroll:true});}
 root.addEventListener('close',cleanup);close.addEventListener('click',()=>root.close());replay.addEventListener('click',openPromo);window.addEventListener('pagehide',()=>{if(root.open)root.close();stop();});
 // Open only when the visitor clicks the floating introduction button.
})();
