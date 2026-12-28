const $=s=>document.querySelector(s);
const messages=$("#messages"), promptBox=$("#prompt");
const starter = "Система готова. Поки що я працюю в деморежимі — підключення справжнього AI додамо через захищений сервер.";
function addMessage(text,who){
  const row=document.createElement("div"); row.className="msg "+who;
  if(who==="bot"){const av=document.createElement("div");av.className="avatar";av.textContent="R";row.append(av);}
  const bubble=document.createElement("div");bubble.className="bubble";bubble.textContent=text;row.append(bubble);
  messages.append(row);messages.scrollTop=messages.scrollHeight;
}
function demoReply(text){
  const t=text.toLowerCase();
  if(/привіт|хай|hello|вітаю/.test(t)) return "Вітаю! Я ROKIZ. Зараз це демоверсія інтерфейсу. Коли підключимо захищений сервер, я зможу відповідати як повноцінний AI.";
  if(/хто ти|що ти/.test(t)) return "Я ROKIZ — твій персональний AI-проєкт. Тут уже є чат-інтерфейс, голосове введення та Creative Studio у режимі попереднього перегляду.";
  if(/допоможи|ідея|проєкт/.test(t)) return "Опиши, що хочеш створити. Я збережу повідомлення в цьому демочаті, а справжні AI-відповіді підключимо через сервер, щоб API-ключ не зберігався в Safari.";
  return "Повідомлення отримано. Це локальний деморежим без підключення AI-моделі, тому я поки не можу згенерувати повноцінну відповідь. Після підключення захищеного сервера цей чат стане справжнім.";
}
function send(){
  const value=promptBox.value.trim(); if(!value)return;
  addMessage(value,"user");promptBox.value="";
  setTimeout(()=>addMessage(demoReply(value),"bot"),350);
}
$("#send").addEventListener("click",send);
promptBox.addEventListener("keydown",e=>{if(e.key==="Enter"&&!e.shiftKey){e.preventDefault();send();}});
$("#clear").addEventListener("click",()=>{messages.innerHTML="";addMessage(starter,"bot");});
document.querySelectorAll(".tile").forEach(b=>b.addEventListener("click",()=>{
  $("#toolNotice").textContent=b.dataset.tool+": це попередній екран. Реальну генерацію підключимо через серверний модуль, коли буде готова backend-частина.";
}));
$("#mic").addEventListener("click",()=>{
  const SpeechRecognition=window.SpeechRecognition||window.webkitSpeechRecognition;
  if(!SpeechRecognition){$("#voiceStatus").textContent="На цій версії Safari голосове розпізнавання може бути недоступне. Можеш скористатися диктуванням клавіатури iPhone.";return;}
  const rec=new SpeechRecognition();rec.lang="uk-UA";rec.interimResults=false;
  $("#voiceStatus").textContent="Слухаю… Дозволь доступ до мікрофона, якщо Safari запитає.";
  rec.onresult=e=>{promptBox.value=(promptBox.value+" "+e.results[0][0].transcript).trim();$("#voiceStatus").textContent="Голос розпізнано.";};
  rec.onerror=()=>$("#voiceStatus").textContent="Не вдалося запустити мікрофон. Перевір дозвіл Safari.";
  rec.onend=()=>{if($("#voiceStatus").textContent==="Слухаю… Дозволь доступ до мікрофона, якщо Safari запитає.")$("#voiceStatus").textContent="Готово.";};
  rec.start();
});
if("serviceWorker" in navigator) window.addEventListener("load",()=>navigator.serviceWorker.register("./sw.js").catch(()=>{}));
