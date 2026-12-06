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
 const replay=el('button',{type:'button',class:'cp-replay','aria-haspopup':'dialog'},'▶ '+L[0]);
 replay.lang=tag(initial);replay.dir=root.dir;root.after(replay);
 const close=el('button',{type:'button',class:'cp-close','aria-label':closeLabels[initial],autofocus:''},'×');
 const title=el('h2',{id:'columnist-promo-title'},L[0]);root.setAttribute('aria-labelledby',title.id);
 const video=el('video',{class:'cp-video',playsinline:'',preload:'metadata','aria-label':L[0]});
 video.defaultMuted=true;video.muted=true;
 video.addEventListener('volumechange',()=>{if(!video.muted)video.muted=true;});
 const audio=el('audio',{preload:'none'});
 const controls=el('div',{class:'cp-controls'}),play=el('button',{type:'button'},L[1]),sound=el('button',{type:'button','aria-pressed':'false'},L[3]);
 const seek=el('input',{type:'range',min:'0',max:'49.95',step:'.05',value:'0','aria-label':L[8],dir:'ltr'}),time=el('span',{class:'cp-time',dir:'ltr'},'0:00 / 0:50');
 const picks=el('div',{class:'cp-picks'}),audioSelect=el('select',{'aria-label':L[5]}),subSelect=el('select',{'aria-label':L[6]});
 subSelect.append(el('option',{value:'off'},L[7]));
 for(const [code,name] of Object.entries(names)){for(const s of [audioSelect,subSelect])s.append(el('option',{value:code,lang:tag(code)},name));}
 audioSelect.value=initial;subSelect.value=initial;
 for(const [text,select] of [[L[5],audioSelect],[L[6],subSelect]]){const label=el('label');label.append(el('span',{},text),select);picks.append(label);}
 const status=el('p',{class:'cp-status',role:'status'});status.hidden=true;
 controls.append(play,sound,seek,time);root.append(close,title,video,audio,controls,picks,status);
 let wanted=false,audible=false,loaded='',serial=0,track=null,starting=false,waitingAudio=false;
 function error(){status.textContent=L[9];status.hidden=false;}
 function clear(){status.hidden=true;status.textContent='';}
 function syncUI(){play.textContent=wanted?L[2]:L[1];sound.textContent=audible?L[4]:L[3];sound.setAttribute('aria-pressed',String(audible));}
 function align(){if(Number.isFinite(audio.duration)&&Math.abs(audio.currentTime-video.currentTime)>.12)audio.currentTime=Math.min(video.currentTime,audio.duration);}
 function setCaptions(){if(track){track.track.mode='disabled';track.remove();track=null;}if(subSelect.value==='off')return;const code=subSelect.value;const t=el('track',{kind:'subtitles',srclang:tag(code),label:names[code],src:asset('subtitles/'+code+'.vtt')});track=t;video.append(t);t.track.mode='showing';t.addEventListener('load',()=>{if(track===t)t.track.mode='showing';});t.addEventListener('error',()=>{if(track===t)error();});}
 async function playVideo(token){if(token!==serial||!wanted||!root.open)return;try{await video.play();}catch(e){if(token===serial){wanted=false;audio.pause();syncUI();if(e.name!=='NotAllowedError')error();}}}
 function stop(){serial++;wanted=false;starting=false;waitingAudio=false;video.pause();audio.pause();syncUI();}
 async function start(){
   if(!root.open)return;
   const token=++serial;wanted=true;clear();syncUI();
   if(video.ended||video.currentTime>=49.94)video.currentTime=0;
   if(!audible){starting=false;waitingAudio=false;audio.pause();await playVideo(token);return;}
   starting=true;waitingAudio=false;video.pause();audio.pause();
   try{if(loaded!==audioSelect.value){loaded=audioSelect.value;audio.src=asset('audio/'+loaded+'.mp3');}
       audio.currentTime=video.currentTime;await audio.play();if(token!==serial||!wanted||!root.open)return;
       starting=false;align();await playVideo(token);
   }catch(e){if(token!==serial)return;starting=false;waitingAudio=false;audible=false;audio.pause();loaded='';error();syncUI();await playVideo(token);}
 }
 play.addEventListener('click',()=>wanted?stop():start());
 sound.addEventListener('click',()=>{audible=!audible;syncUI();clear();if(wanted)start();else if(!audible)audio.pause();});
 audioSelect.addEventListener('change',()=>{if(wanted&&audible)start();});subSelect.addEventListener('change',()=>{clear();setCaptions();});
 seek.addEventListener('input',()=>{video.currentTime=Number(seek.value);if(audible&&loaded===audioSelect.value)audio.currentTime=video.currentTime;});
 video.addEventListener('seeked',()=>{if(audible&&loaded===audioSelect.value)align();});
 video.addEventListener('waiting',()=>{if(!starting&&audible)audio.pause();});
 video.addEventListener('playing',()=>{if(wanted&&audible&&!starting&&audio.paused){const token=serial;align();audio.play().catch(()=>{if(token===serial){audible=false;syncUI();error();}});}});
 audio.addEventListener('waiting',()=>{if(wanted&&audible&&!starting){waitingAudio=true;video.pause();}});
 audio.addEventListener('playing',()=>{if(waitingAudio&&wanted&&audible&&!starting){waitingAudio=false;align();playVideo(serial);}});
 audio.addEventListener('error',()=>{if(audible&&wanted&&!starting){audible=false;waitingAudio=false;loaded='';syncUI();error();playVideo(serial);}});
 video.addEventListener('ended',()=>{if(root.open)root.close();});video.addEventListener('error',()=>{if(root.open){stop();error();}});
 video.addEventListener('loadedmetadata',()=>{seek.max=String(video.duration);});
 const fmt=n=>`${Math.floor(n/60)}:${String(Math.floor(n%60)).padStart(2,'0')}`;
 function tick(){if(!video.seeking){seek.value=String(video.currentTime);time.textContent=fmt(video.currentTime)+' / '+fmt(Number.isFinite(video.duration)?Math.ceil(video.duration):50);}if(wanted&&audible&&!starting&&!waitingAudio&&!video.paused&&!audio.paused&&video.readyState>=3&&audio.readyState>=3)align();}
 video.addEventListener('timeupdate',tick);
 let timer=null;
 function openPromo(){
   if(root.open)return;
   audible=false;clear();syncUI();root.showModal();document.documentElement.classList.add('cp-modal-open');
   video.src=asset('Columnist_Lotto_Analytics_AI_Multilingual.mp4');setCaptions();
   timer=setInterval(tick,200);tick();
   if(!matchMedia('(prefers-reduced-motion: reduce)').matches)start();
 }
 function cleanup(){
   stop();audible=false;syncUI();clearInterval(timer);timer=null;
   if(track){track.track.mode='disabled';track.remove();track=null;}
   video.removeAttribute('src');video.load();audio.removeAttribute('src');audio.load();loaded='';
   document.documentElement.classList.remove('cp-modal-open');replay.focus({preventScroll:true});
 }
 root.addEventListener('close',cleanup);
 close.addEventListener('click',()=>root.close());replay.addEventListener('click',openPromo);
 window.addEventListener('pagehide',()=>{if(root.open){root.close();}stop();});
 syncUI();openPromo();
})();
