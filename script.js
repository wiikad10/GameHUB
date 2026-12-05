const $=s=>document.querySelector(s),M=$("#main");
const LANG0=(()=>{try{return localStorage.getItem("gh_lang")||"en"}catch(e){return"en"}})();let LANG=LANG0;const T={"Pick a game": {"fr": "Choisis un jeu", "ar": "اختر لعبة"}, "Solo games and online games to play with friends.": {"fr": "Jeux solo et en ligne à partager avec tes amis.", "ar": "ألعاب فردية وألعاب أونلاين للعب مع الأصدقاء."}, "← Back": {"fr": "← Retour", "ar": "→ رجوع"}, "Create account / Log in": {"fr": "Créer un compte / Se connecter", "ar": "إنشاء حساب / تسجيل الدخول"}, "👋 Create an account to play with friends": {"fr": "👋 Crée un compte pour jouer avec tes amis", "ar": "👋 أنشئ حساباً للعب مع أصدقائك"}, "Log in on any device, keep your wins and add friends.": {"fr": "Connecte-toi sur n’importe quel appareil, garde tes victoires et ajoute des amis.", "ar": "سجّل الدخول من أي جهاز، واحتفظ بانتصاراتك وأضف أصدقاء."}, "👥 Friends": {"fr": "👥 Amis", "ar": "👥 الأصدقاء"}, "No friends yet — add one from your profile.": {"fr": "Pas encore d’amis — ajoutes-en depuis ton profil.", "ar": "لا أصدقاء بعد — أضف صديقاً من ملفك الشخصي."}, "Your profile": {"fr": "Ton profil", "ar": "ملفك الشخصي"}, "Nickname & avatar": {"fr": "Pseudo et avatar", "ar": "اللقب والصورة"}, "Save profile": {"fr": "Enregistrer", "ar": "حفظ الملف"}, "🏆 Wins": {"fr": "🏆 Victoires", "ar": "🏆 الانتصارات"}, "No wins yet — go play!": {"fr": "Aucune victoire — va jouer !", "ar": "لا انتصارات بعد — ابدأ اللعب!"}, "Add friend": {"fr": "Ajouter un ami", "ar": "إضافة صديق"}, "Log in": {"fr": "Se connecter", "ar": "تسجيل الدخول"}, "Create account": {"fr": "Créer un compte", "ar": "إنشاء حساب"}, "Account": {"fr": "Compte", "ar": "الحساب"}, "Invite": {"fr": "Inviter", "ar": "دعوة"}, "👥 Invite a friend": {"fr": "👥 Inviter un ami", "ar": "👥 ادعُ صديقاً"}, "Join": {"fr": "Rejoindre", "ar": "انضمام"}, "Create room": {"fr": "Créer une salle", "ar": "إنشاء غرفة"}, "Room code": {"fr": "Code de la salle", "ar": "رمز الغرفة"}, "🏆 Leaderboard": {"fr": "🏆 Classement", "ar": "🏆 المتصدرون"}, "Choose a nickname": {"fr": "Choisis un pseudo", "ar": "اختر لقباً"}, "Username (letters, numbers, _)": {"fr": "Nom d’utilisateur (lettres, chiffres, _)", "ar": "اسم المستخدم (أحرف، أرقام، _)"}, "Password (6+ characters)": {"fr": "Mot de passe (6+ caractères)", "ar": "كلمة المرور (6 أحرف فأكثر)"}, "Friend's username": {"fr": "Nom d’utilisateur de l’ami", "ar": "اسم مستخدم الصديق"}, "Play again": {"fr": "Rejouer", "ar": "العب مرة أخرى"}, "Log out": {"fr": "Se déconnecter", "ar": "تسجيل الخروج"}, "Create a room and share the code, or enter a friend’s code.": {"fr": "Crée une salle et partage le code, ou entre le code d’un ami.", "ar": "أنشئ غرفة وشارك الرمز، أو أدخل رمز صديق."}, "🤖 Play vs computer": {"fr": "🤖 Jouer contre l’ordinateur", "ar": "🤖 العب ضد الحاسوب"}, "👥 Play with a friend (online)": {"fr": "👥 Jouer avec un ami (en ligne)", "ar": "👥 العب مع صديق (أونلاين)"}, "Online": {"fr": "En ligne", "ar": "أونلاين"}, "Round": {"fr": "Manche", "ar": "الجولة"}, "Score": {"fr": "Score", "ar": "النتيجة"}, "🏳️ Guess the country": {"fr": "🏳️ Devine le pays", "ar": "🏳️ خمّن الدولة"}, "🌍 Guess the flag": {"fr": "🌍 Devine le drapeau", "ar": "🌍 خمّن العلم"}, "Which flag is this country’s?": {"fr": "Quel est le drapeau de ce pays ?", "ar": "أي علم يخص هذه الدولة؟"}, "Wrong password": {"fr": "Mot de passe incorrect", "ar": "كلمة المرور خاطئة"}, "That username is taken": {"fr": "Ce nom est déjà pris", "ar": "اسم المستخدم مستخدم مسبقاً"}, "No account with that username": {"fr": "Aucun compte avec ce nom", "ar": "لا يوجد حساب بهذا الاسم"}, "Username: 3–16 letters, numbers or _": {"fr": "Nom : 3–16 lettres, chiffres ou _", "ar": "الاسم: 3–16 حرفاً أو رقماً أو _"}, "Password must be at least 6 characters": {"fr": "Le mot de passe doit faire 6 caractères minimum", "ar": "كلمة المرور 6 أحرف على الأقل"}, "No player with that username": {"fr": "Aucun joueur avec ce nom", "ar": "لا يوجد لاعب بهذا الاسم"}, "Already your friend": {"fr": "Déjà ton ami", "ar": "صديقك بالفعل"}, "That's you!": {"fr": "C’est toi !", "ar": "هذا أنت!"}, "Word Guess": {"fr": "Mot Secret", "ar": "تخمين الكلمة"}, "Flag Guesser": {"fr": "Devine le Drapeau", "ar": "خمّن العلم"}, "Movie Names": {"fr": "Noms de Films", "ar": "أسماء الأفلام"}, "Hangman": {"fr": "Pendu", "ar": "المشنوق"}, "Memory Match": {"fr": "Mémoire", "ar": "لعبة الذاكرة"}, "Connect 4": {"fr": "Puissance 4", "ar": "أربعة في صف"}, "Snake": {"fr": "Serpent", "ar": "الأفعى"}, "Rock Paper Scissors": {"fr": "Pierre Feuille Ciseaux", "ar": "حجر ورقة مقص"}, "Trivia": {"fr": "Quiz", "ar": "أسئلة وأجوبة"}, "Mafia": {"fr": "Mafia", "ar": "المافيا"}, "Solo · 5 letters": {"fr": "Solo · 5 lettres", "ar": "فردي · 5 حروف"}, "Solo · 10 rounds": {"fr": "Solo · 10 manches", "ar": "فردي · 10 جولات"}, "Solo · emoji clues": {"fr": "Solo · indices emoji", "ar": "فردي · تلميحات إيموجي"}, "Computer or friend": {"fr": "Ordinateur ou ami", "ar": "الحاسوب أو صديق"}, "Online · 4+ players": {"fr": "En ligne · 4+ joueurs", "ar": "أونلاين · 4+ لاعبين"}, "Solo · classic": {"fr": "Solo · classique", "ar": "فردي · كلاسيكي"}, "Solo · 8 pairs": {"fr": "Solo · 8 paires", "ar": "فردي · 8 أزواج"}, "Solo · arcade": {"fr": "Solo · arcade", "ar": "فردي · أركيد"}, "Solo · slide & merge": {"fr": "Solo · glisse et fusionne", "ar": "فردي · اسحب وادمج"}, "First to 3": {"fr": "Premier à 3", "ar": "الأول إلى 3"}, "Solo · 8 questions": {"fr": "Solo · 8 questions", "ar": "فردي · 8 أسئلة"}};T["Which country does this flag belong to?"]={fr:"À quel pays appartient ce drapeau ?",ar:"إلى أي دولة ينتمي هذا العلم؟"};
const tr=x=>(T[x]&&T[x][LANG])||x;
T["Accounts and scores are saved in this browser."]={fr:"Les comptes et scores sont enregistrés dans ce navigateur.",ar:"يتم حفظ الحسابات والنتائج في هذا المتصفح."};
T["No scores yet — be the first!"]={fr:"Aucun score pour le moment — sois le premier !",ar:"لا توجد نتائج بعد — كن الأول!"};
T["Password hashing requires HTTPS or localhost."]={fr:"Le hachage du mot de passe nécessite HTTPS ou localhost.",ar:"يتطلب تشفير كلمة المرور HTTPS أو localhost."};
T["Add a valid username even when they're offline; invites appear when they're online."]={fr:"Ajoute un nom d'utilisateur valide, même hors ligne ; les invitations apparaîtront lorsqu'il sera en ligne.",ar:"أضف اسم مستخدم صالحاً حتى إذا كان غير متصل؛ ستظهر الدعوات عندما يكون متصلاً."};
Object.assign(T,{"Enter a room code":{fr:"Entre un code de salle",ar:"أدخل رمز الغرفة"},"Copy link":{fr:"Copier le lien",ar:"نسخ الرابط"},"Copied!":{fr:"Copié !",ar:"تم النسخ!"},"Connecting…":{fr:"Connexion…",ar:"جارٍ الاتصال…"},"Local tabs only":{fr:"Onglets locaux uniquement",ar:"علامات التبويب المحلية فقط"},"left the game":{fr:"a quitté la partie",ar:"غادر اللعبة"},"Search games…":{fr:"Rechercher un jeu…",ar:"ابحث عن لعبة…"},"All":{fr:"Tous",ar:"الكل"},"Multiplayer":{fr:"Multijoueur",ar:"جماعي"},"Words & Quiz":{fr:"Mots & Quiz",ar:"كلمات وأسئلة"},"Arcade & Puzzle":{fr:"Arcade & Puzzle",ar:"أركيد وألغاز"},"Surprise me!":{fr:"Jeu surprise !",ar:"لعبة عشوائية!"},"Total wins":{fr:"Victoires",ar:"مجموع الفوز"},"Best":{fr:"Record",ar:"الأفضل"},"wins":{fr:"victoires",ar:"فوز"},"No games match your search.":{fr:"Aucun jeu trouvé.",ar:"لا توجد ألعاب مطابقة."},"New game":{fr:"Nouvelle partie",ar:"لعبة جديدة"},"Pause":{fr:"Pause",ar:"إيقاف مؤقت"},"Resume":{fr:"Reprendre",ar:"استئناف"},"Paused":{fr:"En pause",ar:"متوقف مؤقتاً"},"Welcome back":{fr:"Bon retour",ar:"أهلاً بعودتك"},"Solo":{fr:"Solo",ar:"فردي"},"Time left":{fr:"Temps restant",ar:"الوقت المتبقي"},"Jump back in":{fr:"Reprendre",ar:"العب مجدداً"},"day streak":{fr:"j de série",ar:"أيام متتالية"},"New best!":{fr:"Nouveau record !",ar:"رقم قياسي جديد!"},"Profile saved":{fr:"Profil enregistré",ar:"تم حفظ الملف"}});
function setLang(l){LANG=l;try{localStorage.setItem("gh_lang",l)}catch(e){}document.documentElement.lang=l;document.documentElement.dir=l=="ar"?"rtl":"ltr";const b=document.getElementById("lang");if(b)b.textContent={en:"EN",fr:"FR",ar:"ع"}[l]}
const E=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=tr(x);return e};
const shuf=a=>[...a].sort(()=>Math.random()-.5),pick=a=>a[Math.random()*a.length|0];
let S={name:"",av:"🦊",wins:{},best:{},recent:[],streak:0,lastDay:""},onkey=null,cleanup=null,CAT="all",QRY="";
try{Object.assign(S,JSON.parse(localStorage.getItem("gh")||"{}"))}catch(e){}
if(!S.best)S.best={};if(!Array.isArray(S.recent))S.recent=[];
function toast(txt){try{document.querySelectorAll(".toast").forEach(x=>x.remove());const t=E("div","toast",txt);document.body.append(t);setTimeout(()=>t.remove(),2200)}catch(e){}}
function touchStreak(){const d=new Date(),k=d.toISOString().slice(0,10);if(S.lastDay===k)return;const y=new Date(d.getTime()-86400000).toISOString().slice(0,10);S.streak=S.lastDay===y?(S.streak||1)+1:1;S.lastDay=k;save()}
function addRecent(name){S.recent=[name,...S.recent.filter(x=>x!==name)].slice(0,4);touchStreak();save()}
function countUp(el,target,suffix){if(!target||typeof requestAnimationFrame==="undefined"){el.textContent=target+suffix;return}const t0=Date.now(),dur=460;const step=()=>{const p=Math.min(1,(Date.now()-t0)/dur),e=1-Math.pow(1-p,3);el.textContent=Math.round(target*e)+suffix;if(p<1)requestAnimationFrame(step)};requestAnimationFrame(step)}
function attachCardFX(b,idx){
 if(b.style&&b.style.setProperty)b.style.setProperty("--d",String(idx));
 b.onpointermove=e=>{const r=b.getBoundingClientRect();if(!r.width||!r.height)return;const x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;
  b.style.setProperty("--mx",(x*100).toFixed(1)+"%");b.style.setProperty("--my",(y*100).toFixed(1)+"%");
  b.style.transform=`perspective(600px) rotateX(${((.5-y)*9).toFixed(2)}deg) rotateY(${((x-.5)*9).toFixed(2)}deg) translateY(-3px)`};
 b.onpointerleave=()=>{b.style.transform=""};
}
function ripple(el,e){try{const r=el.getBoundingClientRect();if(!r.width)return;const s=E("span","rip"),sz=Math.max(r.width,r.height)*.6;
 s.style.cssText=`width:${sz}px;height:${sz}px;left:${(e?.clientX?e.clientX-r.left:r.width/2)-sz/2}px;top:${(e?.clientY?e.clientY-r.top:r.height/2)-sz/2}px`;
 el.append(s);setTimeout(()=>s.remove(),520)}catch(x){}}
(()=>{try{if(typeof requestAnimationFrame==="undefined"||typeof window==="undefined"||!window.addEventListener)return;
 if(window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches)return;
 const cv=document.createElement("canvas");if(!cv||!cv.getContext)return;const cx=cv.getContext("2d");if(!cx||!cx.arc)return;
 cv.id="fxbg";document.body.prepend(cv);
 let w=0,h=0,mx=-999,my=-999;
 const resize=()=>{w=cv.width=window.innerWidth||800;h=cv.height=window.innerHeight||600};resize();
 window.addEventListener("resize",resize);
 window.addEventListener("pointermove",e=>{mx=e.clientX;my=e.clientY},{passive:true});
 const pts=Array.from({length:28},()=>({x:Math.random()*w,y:Math.random()*h,vx:(Math.random()-.5)*.38,vy:(Math.random()-.5)*.38,r:1.4+Math.random()*2.2}));
 const draw=()=>{cx.clearRect(0,0,w,h);const dark=THEME==="dark"||(THEME==="auto"&&window.matchMedia&&window.matchMedia("(prefers-color-scheme: dark)").matches);
  const col=dark?"143,120,255":"108,76,241";
  for(let i=0;i<pts.length;i++){const p=pts[i];p.x+=p.vx;p.y+=p.vy;if(p.x<0||p.x>w)p.vx*=-1;if(p.y<0||p.y>h)p.vy*=-1;
   const dx=mx-p.x,dy=my-p.y,d2=dx*dx+dy*dy;if(d2<14400&&d2>1){const d=Math.sqrt(d2);p.x-=dx/d*.45;p.y-=dy/d*.45}
   cx.fillStyle=`rgba(${col},0.35)`;cx.beginPath();cx.arc(p.x,p.y,p.r,0,6.283);cx.fill();
   for(let j=i+1;j<pts.length;j++){const q=pts[j],dd=(p.x-q.x)**2+(p.y-q.y)**2;if(dd<13000){cx.strokeStyle=`rgba(${col},${((1-dd/13000)*.14).toFixed(3)})`;cx.lineWidth=1;cx.beginPath();cx.moveTo(p.x,p.y);cx.lineTo(q.x,q.y);cx.stroke()}}}
  requestAnimationFrame(draw)};requestAnimationFrame(draw);
}catch(e){}})();
const SFX=(()=>{
 let ctx=null,mute=false;try{mute=localStorage.getItem("gh_mute")==="1"}catch(e){}
 const AC=typeof AudioContext!=="undefined"?AudioContext:typeof webkitAudioContext!=="undefined"?webkitAudioContext:null;
 const upd=()=>{const b=document.querySelector("#sfx");if(b)b.textContent=mute?"🔇":"🔊"};
 const tone=(f,d=.08,tp="sine",v=.07,dl=0)=>{if(mute||!AC)return;try{if(!ctx)ctx=new AC();if(ctx.state==="suspended")ctx.resume();
  const t=ctx.currentTime+dl,o=ctx.createOscillator(),g=ctx.createGain();o.type=tp;o.frequency.setValueAtTime(f,t);
  g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(0.001,t+d);o.connect(g);g.connect(ctx.destination);o.start(t);o.stop(t+d)}catch(e){}};
 return{
  init:upd,
  toggle(){mute=!mute;try{localStorage.setItem("gh_mute",mute?"1":"0")}catch(e){}upd();if(!mute)tone(540,.06,"triangle",.06)},
  play(k){if(k==="move")tone(420,.05,"triangle",.05);else if(k==="ok"){tone(523,.07,"sine",.07);tone(659,.09,"sine",.07,.06)}else if(k==="bad")tone(190,.12,"sawtooth",.05);else if(k==="win")[523,659,784,1046].forEach((n,i)=>tone(n,.14,"triangle",.08,i*.07))}
 }
})();
function burst(){
 try{const cv=document.createElement("canvas");if(!cv||!cv.getContext||typeof requestAnimationFrame==="undefined")return;
  cv.className="confetti";const w=cv.width=window.innerWidth||600,h=cv.height=window.innerHeight||600;
  const cx=cv.getContext("2d");if(!cx||!cx.fillRect)return;document.body.append(cv);
  const cols=["#6c4cf1","#22a05b","#dfa219","#dc4444","#38bdf8","#f472b6"];
  const ps=Array.from({length:55},()=>({x:w/2+(Math.random()-.5)*160,y:h*.35,vx:(Math.random()-.5)*11,vy:-4-Math.random()*8,sz:5+Math.random()*6,c:pick(cols),r:Math.random()*6,vr:(Math.random()-.5)*.25}));
  let f=0;const step=()=>{f++;cx.clearRect(0,0,w,h);ps.forEach(p=>{p.x+=p.vx;p.y+=p.vy;p.vy+=.28;p.r+=p.vr;cx.save();cx.translate(p.x,p.y);cx.rotate(p.r);cx.fillStyle=p.c;cx.fillRect(-p.sz/2,-p.sz/2,p.sz,p.sz*.65);cx.restore()});
   if(f<95)requestAnimationFrame(step);else cv.remove()};requestAnimationFrame(step);
 }catch(e){}
}
let THEME="auto";try{THEME=localStorage.getItem("gh_theme")||"auto"}catch(e){}
function applyTheme(t){THEME=t;try{localStorage.setItem("gh_theme",t)}catch(e){}
 if(t==="auto")delete document.documentElement.dataset.theme;else document.documentElement.dataset.theme=t;
 const b=$("#theme");if(b)b.textContent=t==="dark"?"🌙":t==="light"?"☀️":"🌓"}
let tm=0;
const save=()=>{try{localStorage.setItem("gh",JSON.stringify(S))}catch(e){}clearTimeout(tm);tm=setTimeout(()=>{saveAcct().catch(()=>{})},300)};
const nm=()=>S.name||"Guest";
const win=g=>{S.wins[g]=(S.wins[g]||0)+1;SFX.play("win");burst();save()};
const bestScore=(g,v)=>{if(v>(S.best[g]||0)){S.best[g]=v;save();toast("⭐ "+tr("New best!")+" "+v)}return S.best[g]||0};
document.onkeydown=e=>{
 if(!e.ctrlKey&&!e.metaKey&&e.target.tagName!="INPUT"){
  if(e.key==="/"){const s=M.querySelector(".toolbar input");if(s){e.preventDefault();s.focus();return}}
  if(e.key==="Escape"&&!M.querySelector(".cards")){e.preventDefault();home();return}
 }
 if(onkey&&!e.ctrlKey&&!e.metaKey&&e.target.tagName!="INPUT")onkey(e)
};

/* ---------- ACCOUNTS (username + password) ---------- */
let AU=null,FR=[],hub=null,onlineU={};
try{AU=JSON.parse(localStorage.getItem("gh_auth")||"null")}catch(e){}
const hex=b=>[...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,"0")).join("");
async function hashPw(pw,salt){const k=await crypto.subtle.importKey("raw",new TextEncoder().encode(pw),"PBKDF2",false,["deriveBits"]);return hex(await crypto.subtle.deriveBits({name:"PBKDF2",salt:new TextEncoder().encode(salt),iterations:150000,hash:"SHA-256"},k,256))}
const uok=u=>/^[a-z0-9_]{3,16}$/.test(u);
function setAuth(u,h){AU={u,h,local:true};try{localStorage.setItem("gh_auth",JSON.stringify(AU))}catch(e){}}
function localAccounts(){let a;try{a=JSON.parse(localStorage.getItem("gh_accounts")||"[]")}catch(e){throw"Saved accounts could not be read"}if(!Array.isArray(a))throw"Saved accounts could not be read";return a}
function storeLocalAccount(d){const a=localAccounts(),i=a.findIndex(x=>x.u===d.u);if(i<0)a.push(d);else a[i]=d;try{localStorage.setItem("gh_accounts",JSON.stringify(a))}catch(e){throw"Could not save this account in this browser"}}
function applyAcct(d){S.name=d.name||S.name;S.av=d.av||S.av;const w={...(d.wins||{})};for(const k in S.wins)w[k]=Math.max(w[k]||0,S.wins[k]);S.wins=w;FR=d.friends||[]}
async function signup(u,pw){if(!uok(u))throw"Username: 3–16 letters, numbers or _";if(pw.length<6)throw"Password must be at least 6 characters";
 if(typeof crypto==="undefined"||!crypto.subtle)throw"Password hashing requires HTTPS or localhost.";
 if(localAccounts().some(x=>x.u===u))throw"That username is taken";
 const salt=hex(crypto.getRandomValues(new Uint8Array(12))),h=await hashPw(pw,salt),d={u,salt,hash:h,name:u,av:S.av,wins:S.wins,friends:[]};
 storeLocalAccount(d);setAuth(u,h);S.name=S.name||u;FR=[];await joinHub()}
async function login(u,pw){const d=localAccounts().find(x=>x.u===u);if(!d)throw"No account with that username";
 const h=await hashPw(pw,d.salt);if(h!==d.hash)throw"Wrong password";setAuth(u,h);applyAcct(d);save();await joinHub()}
function logout(){AU=null;FR=[];try{localStorage.removeItem("gh_auth")}catch(e){}if(hub){try{hub.leave()}catch(e){}hub=null}onlineU={};acct();home()}
async function resume(){if(!AU)return;try{const d=localAccounts().find(x=>x.u===AU.u);if(!d||d.hash!==AU.h){AU=null;localStorage.removeItem("gh_auth");return}applyAcct(d);await joinHub()}catch(e){}}
async function saveAcct(){if(!AU)return;const d={u:AU.u,name:S.name||AU.u,av:S.av,wins:S.wins,friends:FR};const a=localAccounts();const i=a.findIndex(x=>x.u===AU.u);if(i<0)return;a[i]={...a[i],...d};try{localStorage.setItem("gh_accounts",JSON.stringify(a))}catch(e){throw"Could not save this account in this browser"}}
async function addFriend(u){u=String(u).trim().toLowerCase();if(!AU)throw"Log in first";if(!uok(u))throw"Username: 3–16 letters, numbers or _";if(u==AU.u)throw"That's you!";
 if(FR.some(x=>String(x).trim().toLowerCase()===u))throw"Already your friend";FR.push(u);await saveAcct()}
async function joinHub(){if(hub||!AU)return;try{hub=await BrowserRoomService.join("hub");
 hub.presence({u:AU.u,name:nm(),av:S.av});
 hub.onPeers(ps=>{onlineU={};ps.forEach(p=>{if(p.presence&&p.presence.u&&!p.isMe)onlineU[p.presence.u]=p.presence});if(M.querySelector(".fl"))fillFriends(M.querySelector(".fl"))});
 hub.on("invite",m=>{const d=m&&m.data&&typeof m.data==="object"?m.data:m;if(d&&d.to===AU?.u&&typeof d.code=="string"&&G_ST[d.game])showInvite(d)})}catch(e){}}
const G_ST={};
function showInvite(d){document.querySelectorAll(".bn").forEach(x=>x.remove());const b=E("div","bn");const g=G_ST[d.game];
 b.append(E("span","","📨 "+String(d.name||d.from).slice(0,16)+" invited you to "+g[0]));const j=E("button","p","Join"),x=E("button","","✕");
 j.onclick=()=>{b.remove();g[1](String(d.code).slice(0,6))};x.onclick=()=>b.remove();b.append(j,x);document.body.append(b);setTimeout(()=>b.remove(),60000)}
function sendInvite(u,game,code){if(hub)hub.emit("invite",{to:u,from:AU.u,name:nm(),game,code})}
function fillFriends(box){box.textContent="";if(!FR.length){box.append(E("p","mu","No friends yet — add one from your profile."));return}
 FR.forEach(u=>{const on=onlineU[u],r=E("div","row");const l=E("span","");if(on){l.append(E("span","dot"))}l.append(document.createTextNode((on?on.av+" "+on.name+" (@"+u+")":"@"+u+" · offline")));l.style.flex="1";r.append(l);
  if(box.dataset.game&&on){const b=E("button","p","Invite");b.onclick=()=>{const code=box.code();sendInvite(u,box.dataset.game,code);box.go(code)};r.append(b)}box.append(r)})}

function acct(){$("#acct").textContent=S.av+" "+(AU?"@"+AU.u:nm())}
function clr(){if(cleanup)cleanup();cleanup=null;onkey=null;M.textContent="";return M}
function back(t){const b=E("button","","← Back");b.onclick=()=>{if(location.hash.startsWith("#room="))try{history.replaceState(null,"",location.pathname+location.search)}catch(e){}home()};return b}
setLang(LANG);SFX.init();applyTheme(THEME);
if($("#sfx"))$("#sfx").onclick=()=>SFX.toggle();
if($("#theme"))$("#theme").onclick=()=>applyTheme({auto:"dark",dark:"light",light:"auto"}[THEME]);
$("#lang").onclick=()=>{setLang({en:"fr",fr:"ar",ar:"en"}[LANG]);acct();home()};$("#logo").onclick=home;$("#acct").onclick=profile;

function home(){clr();
 const extra=n=>()=>ExtraGames[n]({E,tr,win,bestScore,SFX,back:home});
 const G=[
  ["🔤","Word Guess","Solo · 5 letters",word,"words",false],
  ["🏳️","Flag Guesser","Solo · 10 rounds",flag,"words",false],
   ["🗺️","Map Guesser","Solo · 10 rounds",mapGuesser,"words",false],
  ["🎬","Movie Names","Solo · emoji clues",movie,"words",false],
  ["⭕","XO","Computer or friend",xo,"online",true],
  ["🏆","Quiz Competition","Online · 6 rounds",()=>lobby("comp","Quiz Competition",competitionRoom),"online",true],
  ["🎲","Monopoly","Room · 2–8 players",MonopolyGame.menu,"online",true],
  ["🕵️","Mafia","Online · 7 players",()=>lobby("mafia","Mafia",mafia),"online",true],
  ["🪢","Hangman","Solo · classic",hang,"words",false],
  ["🧠","Memory Match","Solo · 8 pairs",memory,"arcade",false],
  ["🔴","Connect 4","Computer or friend",c4,"online",true],
  ["♟️","Chess","Two players · local or room",chessMenu,"online",true],
  ["🏷️","Logo Guess","Solo · clues",logoG,"words",false],
  ["⚽","Football Stars","Solo · clues",footG,"words",false],
  ["🍥","Anime Guess","Solo · clues",animeG,"words",false],
  ["🎨","Draw & Guess","Online · 2+ players",()=>lobby("draw","Draw & Guess",drawGame),"online",true],
  ["🟦","Simon","Solo · repeat the pattern",simon,"arcade",false],
  ["💣","Minesweeper","Solo · clear the grid",extra("minesweeper"),"arcade",false],
  ["⚫","Reversi","Solo · vs computer",extra("reversi"),"arcade",false],
  ["🔲","15 Puzzle","Solo · slide the tiles",extra("puzzle15"),"arcade",false],
  ["🔠","Word Scramble","Solo · 10 words",extra("wordScramble"),"words",false]
 ];
 G.forEach(g=>{if(g[3]&&["Mafia","XO","Connect 4","Draw & Guess","Chess","Monopoly"].includes(g[1])){const k={Mafia:["mafia",mafia],XO:["xo",xoOnline],"Connect 4":["c4",c4on],"Draw & Guess":["draw",drawGame],Chess:["chess",chessOnline],Monopoly:["monopoly",MonopolyGame.online]}[g[1]];G_ST[k[0]]=[g[1],k[1]]}});
 G_ST.comp=["Quiz Competition",competitionRoom];
 const totW=Object.values(S.wins).reduce((a,b)=>a+b,0);
 const hero=E("div","hero"),ht=E("div"),hs=E("div","stats"),wst=E("span","stat");
 ht.append(E("h2","",S.av+" "+tr("Welcome back")+", "+nm()),E("p","mu","Solo games and online games to play with friends."));
 countUp(wst,totW," 🏆 "+tr("Total wins"));hs.append(wst);
 if(S.streak>0)hs.append(E("span","stat","🔥 "+S.streak+" "+tr("day streak")));
 const rnd=E("button","p","🎲 "+tr("Surprise me!"));rnd.onclick=e=>{ripple(rnd,e);SFX.play("move");const g=pick(G);addRecent(g[1]);g[3]()};
 hs.append(rnd);hero.append(ht,hs);M.append(hero);
 if(!AU){const a=E("div","box auth");a.append(E("b","","👋 Create an account to play with friends"));const bb=E("button","p","Create account / Log in");bb.onclick=authScreen;a.append(bb);M.append(a)}
 const recList=S.recent.map(n=>G.find(g=>g[1]===n)).filter(Boolean);
 if(recList.length){const rc=E("div","recent");rc.append(E("span","mu","⚡ "+tr("Jump back in")+":"));recList.forEach(g=>{const b=E("button","",g[0]+" "+tr(g[1]));b.onclick=()=>{SFX.play("move");addRecent(g[1]);g[3]()};rc.append(b)});M.append(rc)}
 const tb=E("div","toolbar"),srch=E("input"),tabs=E("div","tabs"),c=E("div","cards");
 srch.placeholder=tr("Search games…")+" (/)";srch.value=QRY;
 const cats=[["all","All"],["online","Multiplayer"],["words","Words & Quiz"],["arcade","Arcade & Puzzle"]];
 const renderCards=()=>{
  c.textContent="";
  const q=QRY.trim().toLowerCase();
  const list=G.filter(g=>(CAT==="all"||g[4]===CAT)&&(!q||g[1].toLowerCase().includes(q)||tr(g[1]).toLowerCase().includes(q)||tr(g[2]).toLowerCase().includes(q)));
  if(!list.length){c.append(E("p","mu","No games match your search."));return}
  list.forEach((g,idx)=>{
   const b=E("button","gc"),trw=E("div","toprow"),bd=E("span","badge"+(g[5]?" on":""),g[5]?"Online":"Solo");
   trw.append(E("div","i",g[0]),bd);
   const meta=[tr(g[2])];
   if(S.wins[g[1]])meta.push("🏆 "+S.wins[g[1]]);
   if(S.best&&S.best[g[1]])meta.push("⭐ "+S.best[g[1]]);
   b.append(trw,E("h3","",g[1]),E("small","",meta.join(" · ")));
   attachCardFX(b,idx);
   b.onclick=e=>{ripple(b,e);SFX.play("move");addRecent(g[1]);g[3]()};c.append(b);
  });
 };
 const drawTabs=()=>{tabs.textContent="";cats.forEach(([k,lb])=>{const t=E("button","tab"+(CAT===k?" on":""),lb);t.onclick=()=>{CAT=k;drawTabs();renderCards()};tabs.append(t)})};
 srch.oninput=()=>{QRY=srch.value;renderCards()};
 tb.append(srch);M.append(tb,tabs,c);drawTabs();renderCards();
 if(AU){const f=E("div","box");f.append(E("b","","👥 Friends"));const fl=E("div","fl");f.append(fl);M.append(f);fillFriends(fl)}
 const lb=E("div","box");M.append(lb);lb.append(E("b","","🏆 Leaderboard"));
 {let rows=[];try{rows=localAccounts().map(a=>({name:a.name||a.u,av:a.av||"👤",u:a.u,total:Object.values(a.wins||{}).reduce((x,y)=>x+y,0)}))}catch(e){}
  if(!AU){const gt=Object.values(S.wins).reduce((x,y)=>x+y,0);if(gt>0)rows.push({name:nm(),av:S.av||"👤",u:"",total:gt})}
  rows=rows.filter(x=>x.total>0).sort((a,b)=>b.total-a.total).slice(0,10);
  if(!rows.length)lb.append(E("p","mu","No scores yet — be the first!"));
  else rows.forEach((x,i)=>{const r=E("div","lb-row"+((AU?x.u===AU.u:!x.u)?" me":""));
   const rk=i<3?["🥇","🥈","🥉"][i]:(i+1)+".";
   r.append(E("span","",rk+" "+x.av+" "+x.name),E("span","",x.total+" "+tr("wins")));lb.append(r)})}}


function authScreen(){clr();M.append(back(),E("h2","","Account"));
 const b=E("div","box auth"),u=E("input"),p=E("input"),er=E("div","err");u.placeholder=tr("Username (letters, numbers, _)");u.maxLength=16;u.autocapitalize="none";p.placeholder=tr("Password (6+ characters)");p.type="password";
 const li=E("button","p","Log in"),su=E("button","","Create account");
 const run=f=>async()=>{er.textContent="";li.disabled=su.disabled=true;try{await f(u.value.trim().toLowerCase(),p.value);acct();home()}catch(e){er.textContent=tr(String(e&&e.message||e));li.disabled=su.disabled=false}};
 li.onclick=run(login);su.onclick=run(signup);p.onkeydown=e=>{if(e.key=="Enter")li.onclick()};
 const r=E("div","row");r.append(li,su);b.append(u,p,r,er,E("p","mu","Your password is hashed, but this is a casual game account — don’t reuse a password from anywhere important."));
 b.append(E("p","msg","Accounts and scores are saved in this browser."));M.append(b)}

function profile(){clr();
 M.append(back(),E("h2","","Your profile"));
 const b=E("div","box");const inp=E("input");inp.placeholder=tr("Choose a nickname");inp.value=S.name;inp.maxLength=16;
 const av=E("div","row");
 ["🦊","🐼","🐯","🐸","🦄","🐙","🤖","👾","🦁","🐧"].forEach(a=>{const x=E("button","",a);if(a==S.av)x.className="p";x.onclick=()=>{S.av=a;[...av.children].forEach(y=>y.className="");x.className="p"};av.append(x)});
 const sv=E("button","p","Save profile");sv.onclick=()=>{S.name=inp.value.trim().slice(0,16);save();if(hub)hub.presence({u:AU.u,name:nm(),av:S.av});acct();toast("✅ "+tr("Profile saved"));home()};
 b.append(E("div","mu","Nickname & avatar"),inp,av,sv);
 const w=E("div","box");w.append(E("b","","🏆 Wins"));
 const k=Object.keys(S.wins);w.append(E("div","mu",k.length?k.map(x=>x+": "+S.wins[x]).join("  ·  "):"No wins yet — go play!"));
 if(AU){const fb=E("div","box");fb.append(E("b","","👥 Friends"));const fl=E("div","fl");fb.append(fl);fillFriends(fl);const fr=E("div","row"),fi=E("input"),fa=E("button","p","Add friend"),fe=E("div","err");fi.placeholder=tr("Friend's username");fi.autocapitalize="none";fa.onclick=async()=>{fe.textContent="";try{await addFriend(fi.value);fi.value="";fillFriends(fl)}catch(e){fe.textContent=tr(String(e&&e.message||e))}};fr.append(fi,fa);fb.append(fr,E("p","mu","Add a valid username even when they're offline; invites appear when they're online."),fe);const lo=E("button","",tr("Log out")+" @"+AU.u);lo.onclick=logout;fb.append(lo);M.append(b,w,fb)}else{const ab=E("button","p","Create account / Log in");ab.onclick=authScreen;M.append(b,w,ab)}
 M.append(E("p","mu","Accounts and scores are saved in this browser."))}

/* ---------- WORD GUESS ---------- */
function word(){clr();
 const W="apple brave crane dream eagle flame ghost house ivory jolly knife lemon magic night ocean piano queen river storm tiger unity vivid whale zebra beach candy dance earth fruit grape heart juice light money north pearl quiet robot sugar table uncle voice water young cloud plant smile sleep bread chair dream angel train green music happy world space".split(" ");
 W.push(...("adore alarm album alien ankle apple arena badge baker bamboo beach beard beast begun being below bench berry birth black blade blame blast blend blind block bloom board brain brand brave bread brick bride brief bring broad brown brush build burst cabin cable camel candy carry carve catch cause chain chair charm chart chase cheap check cheek chess chest chief child china choir civil claim class clean clear clerk climb clock close cloud coach coast coral couch could count court cover crack craft crane crash cream creek crime crisp cross crowd crown curve cycle daily dance dated dealt death debut delay depth devil diary diner dirty doubt dozen draft drama drawn dream dress drink drive earth eight elbow elder elect elite empty enemy enjoy enter equal error essay event every exact exist extra faith false fancy fault feast fence fever fiber field fifth fifty fight final first flame flash fleet flesh floor focus force frame fresh front fruit funny giant given glass globe glory grace grade grain grand grant grape graph grass great green greet group guard guess guest guide habit happy heart heavy hello honey honor horse hotel house human humor ideal image index inner input ivory joint judge juice knife known label labor large laser later laugh layer learn leave lemon level light limit local logic loose lucky lunch magic major maker march match maybe medal mercy metal might minor model money month moral motor mount mouse mouth movie music naive nerve never night ninth noble noise north ocean occur offer often onion opera orbit order other paint panel panic paper party peace peach pearl phase phone piano piece pilot pitch place plain plane plant plate point polar pound power press price pride prime prize proof proud queen quick quiet quite radio raise range rapid ratio reach react ready realm relax reply right river roast robot rough round route royal ruler rural salad scale scene scope score sense serve shade shake shame shape share shark sheep sheet shelf shell shine shirt shock shore short shown sight since skill sleep slice slide small smart smile smoke snake solid solve sorry sound south space spare speak speed spend spice spite split sport spray stack stage stair stake stand start state steam steel steep stone store storm story strip sugar suite super table taken taste teach thank their theme there thick thing think third those three throw tiger tight timer tired title today topic touch tough tower track trade train treat trend trial tribe trick tried troop trust truth twice uncle under unite unity until upper urban usual valid value video visit vital vivid voice waste watch water weird wheel where which while white whole woman world worry worth would write wrong wrote yearn yeast young youth zebra".split(" ")));
 for(let i=W.length-1;i>=0;i--)if(W[i].length!==5)W.splice(i,1);
 W.splice(0,W.length,...new Set(W));
 const t=pick(W);let g=[],cur="",over=false;const keys={};
 const grid=E("div","grid"),msg=E("div","msg"),kb=E("div","kb");
 M.append(back(),E("h2","","Word Guess"),E("p","mu","Guess the 5-letter word in 6 tries."),grid,msg,kb);
 const score=w=>{const r=Array(5).fill("no"),u=[...t];for(let i=0;i<5;i++)if(w[i]==t[i]){r[i]="ok";u[i]=null}
  for(let i=0;i<5;i++)if(r[i]!="ok"){const j=u.indexOf(w[i]);if(j>-1){r[i]="mid";u[j]=null}}return r};
 function draw(){grid.textContent="";grid.style.gridTemplateColumns="repeat(5,52px)";
  for(let i=0;i<6;i++){const w=g[i]||(i==g.length?cur:""),s=g[i]?score(g[i]):[];
   for(let j=0;j<5;j++)grid.append(E("div","cell "+(s[j]||(w[j]?"fill":"")),w[j]||""))}
  kb.textContent="";["qwertyuiop","asdfghjkl","⏎zxcvbnm⌫"].forEach(r=>{const d=E("div");[...r].forEach(k=>{const b=E("button",keys[k]||"",k);b.onclick=()=>key(k);d.append(b)});kb.append(d)})}
 function key(k){if(over)return;
  if(k=="⌫"||k=="Backspace")cur=cur.slice(0,-1);
  else if(k=="⏎"||k=="Enter"){if(cur.length<5){SFX.play("bad");msg.textContent="Need 5 letters";return}
   const s=score(cur);[...cur].forEach((c,i)=>{const o=keys[c];if(s[i]=="ok"||(s[i]=="mid"&&o!="ok")||!o)keys[c]=s[i]});
   g.push(cur);const w=cur==t;cur="";msg.textContent="";
   if(w){over=true;win("Word Guess");msg.textContent="🎉 You got it in "+g.length+"!"}else if(g.length==6){over=true;SFX.play("bad");msg.textContent="The word was "+t.toUpperCase()}else SFX.play("move")}
  else if(/^[a-z]$/.test(k)&&cur.length<5){cur+=k;SFX.play("move")}
  draw();if(over){const b=E("button","p","Play again");b.onclick=word;kb.prepend(b)}}
 onkey=e=>key(e.key.length==1?e.key.toLowerCase():e.key);draw()}

/* ---------- FLAGS ---------- */
const fl=c=>[...c].map(x=>String.fromCodePoint(127397+x.charCodeAt())).join("");
Object.assign(T,{"Chess":{fr:"Échecs",ar:"الشطرنج"},"Two players · local":{fr:"Deux joueurs · local",ar:"لاعبان · محلي"},"New game":{fr:"Nouvelle partie",ar:"لعبة جديدة"}});
const GD={"flag":[{"n":["France","France","فرنسا"],"s":"<rect x=\"0\" y=\"0\" width=\"30.1\" height=\"60\" fill=\"#002654\"/><rect x=\"30\" y=\"0\" width=\"30.1\" height=\"60\" fill=\"#fff\"/><rect x=\"60\" y=\"0\" width=\"30.1\" height=\"60\" fill=\"#ce1126\"/>"},{"n":["Italy","Italie","إيطاليا"],"s":"<rect x=\"0\" y=\"0\" width=\"30.1\" height=\"60\" fill=\"#009246\"/><rect x=\"30\" y=\"0\" width=\"30.1\" height=\"60\" fill=\"#fff\"/><rect x=\"60\" y=\"0\" width=\"30.1\" height=\"60\" fill=\"#ce2b37\"/>"},{"n":["Ireland","Irlande","أيرلندا"],"s":"<rect x=\"0\" y=\"0\" width=\"30.1\" height=\"60\" fill=\"#169b62\"/><rect x=\"30\" y=\"0\" width=\"30.1\" height=\"60\" fill=\"#fff\"/><rect x=\"60\" y=\"0\" width=\"30.1\" height=\"60\" fill=\"#ff883e\"/>"},{"n":["Ivory Coast","Côte d’Ivoire","ساحل العاج"],"s":"<rect x=\"0\" y=\"0\" width=\"30.1\" height=\"60\" fill=\"#f77f00\"/><rect x=\"30\" y=\"0\" width=\"30.1\" height=\"60\" fill=\"#fff\"/><rect x=\"60\" y=\"0\" width=\"30.1\" height=\"60\" fill=\"#009e60\"/>"},{"n":["Belgium","Belgique","بلجيكا"],"s":"<rect x=\"0\" y=\"0\" width=\"30.1\" height=\"60\" fill=\"#000\"/><rect x=\"30\" y=\"0\" width=\"30.1\" height=\"60\" fill=\"#fdda24\"/><rect x=\"60\" y=\"0\" width=\"30.1\" height=\"60\" fill=\"#ef3340\"/>"},{"n":["Romania","Roumanie","رومانيا"],"s":"<rect x=\"0\" y=\"0\" width=\"30.1\" height=\"60\" fill=\"#002b7f\"/><rect x=\"30\" y=\"0\" width=\"30.1\" height=\"60\" fill=\"#fcd116\"/><rect x=\"60\" y=\"0\" width=\"30.1\" height=\"60\" fill=\"#ce1126\"/>"},{"n":["Nigeria","Nigéria","نيجيريا"],"s":"<rect x=\"0\" y=\"0\" width=\"30.1\" height=\"60\" fill=\"#008751\"/><rect x=\"30\" y=\"0\" width=\"30.1\" height=\"60\" fill=\"#fff\"/><rect x=\"60\" y=\"0\" width=\"30.1\" height=\"60\" fill=\"#008751\"/>"},{"n":["Germany","Allemagne","ألمانيا"],"s":"<rect x=\"0\" y=\"0\" width=\"90\" height=\"20.1\" fill=\"#000\"/><rect x=\"0\" y=\"20\" width=\"90\" height=\"20.1\" fill=\"#d00\"/><rect x=\"0\" y=\"40\" width=\"90\" height=\"20.1\" fill=\"#ffce00\"/>"},{"n":["Netherlands","Pays-Bas","هولندا"],"s":"<rect x=\"0\" y=\"0\" width=\"90\" height=\"20.1\" fill=\"#ae1c28\"/><rect x=\"0\" y=\"20\" width=\"90\" height=\"20.1\" fill=\"#fff\"/><rect x=\"0\" y=\"40\" width=\"90\" height=\"20.1\" fill=\"#21468b\"/>"},{"n":["Russia","Russie","روسيا"],"s":"<rect x=\"0\" y=\"0\" width=\"90\" height=\"20.1\" fill=\"#fff\"/><rect x=\"0\" y=\"20\" width=\"90\" height=\"20.1\" fill=\"#0039a6\"/><rect x=\"0\" y=\"40\" width=\"90\" height=\"20.1\" fill=\"#d52b1e\"/>"},{"n":["Austria","Autriche","النمسا"],"s":"<rect x=\"0\" y=\"0\" width=\"90\" height=\"20.1\" fill=\"#c8102e\"/><rect x=\"0\" y=\"20\" width=\"90\" height=\"20.1\" fill=\"#fff\"/><rect x=\"0\" y=\"40\" width=\"90\" height=\"20.1\" fill=\"#c8102e\"/>"},{"n":["Ukraine","Ukraine","أوكرانيا"],"s":"<rect x=\"0\" y=\"0\" width=\"90\" height=\"30.1\" fill=\"#0057b7\"/><rect x=\"0\" y=\"30\" width=\"90\" height=\"30.1\" fill=\"#ffd700\"/>"},{"n":["Indonesia","Indonésie","إندونيسيا"],"s":"<rect x=\"0\" y=\"0\" width=\"90\" height=\"30.1\" fill=\"#e70011\"/><rect x=\"0\" y=\"30\" width=\"90\" height=\"30.1\" fill=\"#fff\"/>"},{"n":["Poland","Pologne","بولندا"],"s":"<rect x=\"0\" y=\"0\" width=\"90\" height=\"30.1\" fill=\"#fff\"/><rect x=\"0\" y=\"30\" width=\"90\" height=\"30.1\" fill=\"#dc143c\"/>"},{"n":["Japan","Japon","اليابان"],"s":"<rect x=\"0\" y=\"0\" width=\"90\" height=\"60\" fill=\"#fff\"/><circle cx=\"45\" cy=\"30\" r=\"18\" fill=\"#bc002d\"/>"},{"n":["Bangladesh","Bangladesh","بنغلاديش"],"s":"<rect x=\"0\" y=\"0\" width=\"90\" height=\"60\" fill=\"#006a4e\"/><circle cx=\"40\" cy=\"30\" r=\"18\" fill=\"#f42a41\"/>"},{"n":["Sweden","Suède","السويد"],"s":"<rect x=\"0\" y=\"0\" width=\"90\" height=\"60\" fill=\"#006aa7\"/><rect x=\"25\" y=\"0\" width=\"14\" height=\"60\" fill=\"#fecc00\"/><rect x=\"0\" y=\"23\" width=\"90\" height=\"14\" fill=\"#fecc00\"/>"},{"n":["Denmark","Danemark","الدنمارك"],"s":"<rect x=\"0\" y=\"0\" width=\"90\" height=\"60\" fill=\"#c8102e\"/><rect x=\"25\" y=\"0\" width=\"14\" height=\"60\" fill=\"#fff\"/><rect x=\"0\" y=\"23\" width=\"90\" height=\"14\" fill=\"#fff\"/>"},{"n":["Norway","Norvège","النرويج"],"s":"<rect x=\"0\" y=\"0\" width=\"90\" height=\"60\" fill=\"#ba0c2f\"/><rect x=\"25\" y=\"0\" width=\"14\" height=\"60\" fill=\"#fff\"/><rect x=\"0\" y=\"23\" width=\"90\" height=\"14\" fill=\"#fff\"/><rect x=\"28.5\" y=\"0\" width=\"7\" height=\"60\" fill=\"#00205b\"/><rect x=\"0\" y=\"26.5\" width=\"90\" height=\"7\" fill=\"#00205b\"/>"},{"n":["Finland","Finlande","فنلندا"],"s":"<rect x=\"0\" y=\"0\" width=\"90\" height=\"60\" fill=\"#fff\"/><rect x=\"25\" y=\"0\" width=\"14\" height=\"60\" fill=\"#003580\"/><rect x=\"0\" y=\"23\" width=\"90\" height=\"14\" fill=\"#003580\"/>"},{"n":["Switzerland","Suisse","سويسرا"],"s":"<rect x=\"0\" y=\"0\" width=\"90\" height=\"60\" fill=\"#d52b1e\"/><rect x=\"39\" y=\"12\" width=\"12\" height=\"36\" fill=\"#fff\"/><rect x=\"27\" y=\"24\" width=\"36\" height=\"12\" fill=\"#fff\"/>"},{"n":["Vietnam","Viêt Nam","فيتنام"],"s":"<rect x=\"0\" y=\"0\" width=\"90\" height=\"60\" fill=\"#da251d\"/><polygon points=\"45,13,49.041611394763045,25.437199146677862,62.119017293312766,25.437694101250948,51.53946460604548,33.124800853322135,55.58013454126451,45.56230589874905,45,37.876,34.41986545873549,45.56230589874905,38.46053539395452,33.12480085332214,27.880982706687238,25.43769410125094,40.958388605236955,25.437199146677862\" fill=\"#ff0\"/>"},{"n":["Morocco","Maroc","المغرب"],"s":"<rect x=\"0\" y=\"0\" width=\"90\" height=\"60\" fill=\"#c1272d\"/><polygon points=\"45,16,53.8167787843871,43.135254915624216,30.734152255572695,26.364745084375784,59.265847744427305,26.364745084375784,36.1832212156129,43.135254915624216\" fill=\"none\" stroke=\"#006233\" stroke-width=\"2.2\"/>"},{"n":["Algeria","Algérie","الجزائر"],"s":"<rect x=\"0\" y=\"0\" width=\"45\" height=\"60\" fill=\"#006233\"/><rect x=\"45\" y=\"0\" width=\"45\" height=\"60\" fill=\"#fff\"/><mask id=\"cr\"><rect width=\"90\" height=\"60\" fill=\"#fff\"/><circle cx=\"50\" cy=\"30\" r=\"12\" fill=\"#000\"/></mask><circle cx=\"45\" cy=\"30\" r=\"15\" fill=\"#d21034\" mask=\"url(#cr)\"/><polygon points=\"43.5,30,48.68216631111578,28.315995252182063,48.68237254218789,22.867076127786348,51.885333688884224,27.275223080814385,57.06762745781211,25.59161060780645,53.865,30,57.0676274578121,34.408389392193556,51.885333688884224,32.724776919185615,48.6823725421879,37.13292387221365,48.68216631111578,31.684004747817937\" fill=\"#d21034\"/>"},{"n":["Turkey","Turquie","تركيا"],"s":"<rect x=\"0\" y=\"0\" width=\"90\" height=\"60\" fill=\"#e30a17\"/><circle cx=\"30\" cy=\"30\" r=\"15\" fill=\"#fff\"/><circle cx=\"34\" cy=\"30\" r=\"12\" fill=\"#e30a17\"/><polygon points=\"41.5,30,46.68216631111578,28.315995252182063,46.68237254218789,22.867076127786348,49.885333688884224,27.275223080814385,55.06762745781211,25.59161060780645,51.865,30,55.0676274578121,34.408389392193556,49.885333688884224,32.724776919185615,46.6823725421879,37.13292387221365,46.68216631111578,31.684004747817937\" fill=\"#fff\"/>"},{"n":["Palestine","Palestine","فلسطين"],"s":"<rect x=\"0\" y=\"0\" width=\"90\" height=\"20.1\" fill=\"#000\"/><rect x=\"0\" y=\"20\" width=\"90\" height=\"20.1\" fill=\"#fff\"/><rect x=\"0\" y=\"40\" width=\"90\" height=\"20.1\" fill=\"#007a3d\"/><polygon points=\"0,0 38,30 0,60\" fill=\"#ce1126\"/>"},{"n":["United Arab Emirates","Émirats arabes unis","الإمارات"],"s":"<rect x=\"0\" y=\"0\" width=\"90\" height=\"20.1\" fill=\"#00732f\"/><rect x=\"0\" y=\"20\" width=\"90\" height=\"20.1\" fill=\"#fff\"/><rect x=\"0\" y=\"40\" width=\"90\" height=\"20.1\" fill=\"#000\"/><rect x=\"0\" y=\"0\" width=\"23\" height=\"60\" fill=\"#f00\"/>"}],"logo":[{"n":["Apple","Apple","آبل"],"c":[["Founded in a Californian tech scene in 1976","Fondée en Californie en 1976","تأسست في كاليفورنيا سنة 1976"],["Makes the iPhone","Fabrique l’iPhone","تصنع الآيفون"]]},{"n":["Nike","Nike","نايكي"],"c":[["American sportswear company","Équipementier sportif américain","شركة ملابس رياضية أمريكية"],["Slogan: Just Do It","Slogan : Just Do It","شعارها: Just Do It"]]},{"n":["Adidas","Adidas","أديداس"],"c":[["German sportswear company","Équipementier sportif allemand","شركة رياضية ألمانية"],["Famous for three stripes","Célèbre pour ses trois bandes","مشهورة بالخطوط الثلاثة"]]},{"n":["Toyota","Toyota","تويوتا"],"c":[["Japanese car maker","Constructeur automobile japonais","شركة سيارات يابانية"],["Makes the Corolla","Fabrique la Corolla","تصنع كورولا"]]},{"n":["Samsung","Samsung","سامسونج"],"c":[["South Korean giant","Géant sud-coréen","عملاق كوري جنوبي"],["Makes Galaxy phones","Fabrique les téléphones Galaxy","تصنع هواتف غالاكسي"]]},{"n":["Google","Google","جوجل"],"c":[["Started as a university research project","Né d’un projet de recherche universitaire","بدأت كمشروع بحث جامعي"],["Owns YouTube and Android","Possède YouTube et Android","تملك يوتيوب وأندرويد"]]},{"n":["IKEA","IKEA","إيكيا"],"c":[["Swedish company","Entreprise suédoise","شركة سويدية"],["Furniture you assemble yourself","Des meubles à monter soi-même","أثاث تركّبه بنفسك"]]},{"n":["McDonald’s","McDonald’s","ماكدونالدز"],"c":[["American fast food chain","Chaîne de restauration rapide américaine","سلسلة مطاعم وجبات سريعة أمريكية"],["Sells the Big Mac","Vend le Big Mac","تبيع بيغ ماك"]]},{"n":["Netflix","Netflix","نتفليكس"],"c":[["Began by renting DVDs by post","A débuté en louant des DVD par courrier","بدأت بتأجير أقراص DVD بالبريد"],["Streams Stranger Things","Diffuse Stranger Things","تعرض Stranger Things"]]},{"n":["Sony","Sony","سوني"],"c":[["Japanese electronics company","Entreprise japonaise d’électronique","شركة إلكترونيات يابانية"],["Makes the PlayStation","Fabrique la PlayStation","تصنع بلايستيشن"]]},{"n":["Ferrari","Ferrari","فيراري"],"c":[["Italian sports car maker","Constructeur italien de voitures de sport","شركة سيارات رياضية إيطالية"],["Based in Maranello","Basée à Maranello","مقرها مارانيلو"]]},{"n":["Lego","Lego","ليغو"],"c":[["Danish company","Entreprise danoise","شركة دنماركية"],["Plastic building bricks","Des briques de construction","مكعبات بناء بلاستيكية"]]},{"n":["Nintendo","Nintendo","نينتندو"],"c":[["Started by making playing cards","Fabriquait d’abord des cartes à jouer","بدأت بصناعة أوراق اللعب"],["Home of Mario","La maison de Mario","موطن ماريو"]]},{"n":["Spotify","Spotify","سبوتيفاي"],"c":[["Founded in Sweden","Fondée en Suède","تأسست في السويد"],["Music streaming","Musique en streaming","بث الموسيقى"]]}],"foot":[{"n":["Lionel Messi","Lionel Messi","ليونيل ميسي"],"c":[["Born in Rosario in 1987","Né à Rosario en 1987","ولد في روساريو سنة 1987"],["Spent many years at Barcelona","De longues années au Barça","لعب سنوات طويلة في برشلونة"],["Captain of the 2022 world champions","Capitaine des champions du monde 2022","قائد أبطال العالم 2022"]]},{"n":["Cristiano Ronaldo","Cristiano Ronaldo","كريستيانو رونالدو"],"c":[["Born on the island of Madeira","Né sur l’île de Madère","ولد في جزيرة ماديرا"],["Man United, Real Madrid, Juventus","Man United, Real Madrid, Juventus","مانشستر يونايتد، ريال مدريد، يوفنتوس"],["Won Euro 2016 with Portugal","Champion d’Europe 2016 avec le Portugal","بطل يورو 2016 مع البرتغال"]]},{"n":["Kylian Mbappé","Kylian Mbappé","كيليان مبابي"],"c":[["Born near Paris in 1998","Né près de Paris en 1998","ولد قرب باريس سنة 1998"],["Monaco, PSG, Real Madrid","Monaco, PSG, Real Madrid","موناكو، باريس، ريال مدريد"],["Hat-trick in the 2022 World Cup final","Triplé en finale du Mondial 2022","ثلاثية في نهائي مونديال 2022"]]},{"n":["Neymar","Neymar","نيمار"],"c":[["Brazilian forward","Attaquant brésilien","مهاجم برازيلي"],["Started at Santos","Formé à Santos","بدأ في سانتوس"],["Record transfer to PSG in 2017","Transfert record au PSG en 2017","انتقال قياسي إلى باريس 2017"]]},{"n":["Mohamed Salah","Mohamed Salah","محمد صلاح"],"c":[["Egyptian forward","Attaquant égyptien","مهاجم مصري"],["Played for Basel and Roma","Passé par Bâle et la Roma","لعب لبازل وروما"],["A Liverpool legend","Légende de Liverpool","أسطورة ليفربول"]]},{"n":["Erling Haaland","Erling Haaland","إيرلينغ هالاند"],"c":[["Born in Leeds, plays for Norway","Né à Leeds, joue pour la Norvège","ولد في ليدز ويلعب للنرويج"],["Starred at Dortmund","Révélé à Dortmund","تألق في دورتموند"],["Striker for Manchester City","Buteur de Manchester City","مهاجم مانشستر سيتي"]]},{"n":["Zinedine Zidane","Zinedine Zidane","زين الدين زيدان"],"c":[["Born in Marseille in 1972","Né à Marseille en 1972","ولد في مرسيليا سنة 1972"],["Two headers in the 1998 final","Doublé de la tête en finale 1998","هدفان بالرأس في نهائي 1998"],["Coached Real Madrid","A entraîné le Real Madrid","درّب ريال مدريد"]]},{"n":["Pelé","Pelé","بيليه"],"c":[["Brazilian legend","Légende brésilienne","أسطورة برازيلية"],["Long career at Santos","Longue carrière à Santos","مسيرة طويلة مع سانتوس"],["Won three World Cups","Trois Coupes du monde","فاز بثلاث كؤوس عالم"]]},{"n":["Diego Maradona","Diego Maradona","دييغو مارادونا"],"c":[["Argentine number 10","Numéro 10 argentin","الرقم 10 الأرجنتيني"],["Hero of Napoli","Héros de Naples","بطل نابولي"],["Led his country to the 1986 title","A mené son pays au titre en 1986","قاد بلاده للقب 1986"]]},{"n":["Luka Modrić","Luka Modrić","لوكا مودريتش"],"c":[["Croatian midfielder","Milieu croate","لاعب وسط كرواتي"],["Years at Real Madrid","Des années au Real Madrid","سنوات في ريال مدريد"],["Ballon d’Or 2018","Ballon d’Or 2018","الكرة الذهبية 2018"]]},{"n":["Achraf Hakimi","Achraf Hakimi","أشرف حكيمي"],"c":[["Born in Madrid, plays for Morocco","Né à Madrid, joue pour le Maroc","ولد في مدريد ويلعب للمغرب"],["Attacking right back","Latéral droit offensif","ظهير أيمن هجومي"],["Played for Inter and PSG","Passé par l’Inter et le PSG","لعب لإنتر وباريس"]]},{"n":["Riyad Mahrez","Riyad Mahrez","رياض محرز"],"c":[["Algerian winger born in France","Ailier algérien né en France","جناح جزائري ولد في فرنسا"],["Champion with Leicester in 2016","Champion avec Leicester en 2016","بطل مع ليستر 2016"],["Later played for Manchester City","A ensuite joué à Manchester City","لعب لاحقاً لمانشستر سيتي"]]},{"n":["Robert Lewandowski","Robert Lewandowski","روبرت ليفاندوفسكي"],"c":[["Polish striker","Buteur polonais","مهاجم بولندي"],["Five goals in nine minutes in 2015","Cinq buts en neuf minutes en 2015","خمسة أهداف في تسع دقائق 2015"],["Bayern then Barcelona","Bayern puis Barça","بايرن ثم برشلونة"]]},{"n":["Yassine Bounou","Yassine Bounou","ياسين بونو"],"c":[["Goalkeeper born in Montreal","Gardien né à Montréal","حارس ولد في مونتريال"],["Starred for Sevilla","Révélé au FC Séville","تألق مع إشبيلية"],["Penalty hero for Morocco in 2022","Héros des tirs au but du Maroc en 2022","بطل ركلات الترجيح للمغرب 2022"]]}],"anime":[{"n":["Naruto","Naruto","ناروتو"],"c":[["An orphan ninja wants to lead his village","Un ninja orphelin veut diriger son village","نينجا يتيم يريد قيادة قريته"],["A nine-tailed fox is sealed inside him","Un renard à neuf queues est scellé en lui","بداخله ثعلب بتسعة ذيول"]]},{"n":["One Piece","One Piece","ون بيس"],"c":[["A crew sails in search of a legendary treasure","Un équipage cherche un trésor légendaire","طاقم يبحر بحثاً عن كنز أسطوري"],["The captain’s body stretches like rubber","Le capitaine s’étire comme du caoutchouc","قبطانه جسمه كالمطاط"]]},{"n":["Dragon Ball","Dragon Ball","دراغون بول"],"c":[["A fighter with a tail grows stronger","Un combattant à queue ne cesse de progresser","مقاتل بذيل يزداد قوة"],["Seven orbs grant a wish","Sept boules exaucent un vœu","سبع كرات تحقق أمنية"]]},{"n":["Attack on Titan","L’Attaque des Titans","هجوم العمالقة"],"c":[["Humanity lives behind huge walls","L’humanité vit derrière d’immenses murs","البشرية تعيش خلف أسوار ضخمة"],["Giants devour people","Des géants dévorent les humains","عمالقة يلتهمون البشر"]]},{"n":["Death Note","Death Note","مذكرة الموت"],"c":[["A student finds a deadly notebook","Un lycéen trouve un cahier mortel","طالب يجد دفتراً قاتلاً"],["A genius detective called L hunts him","Le détective L le traque","يطارده المحقق L"]]},{"n":["Demon Slayer","Demon Slayer","قاتل الشياطين"],"c":[["A boy fights to cure his sister","Un garçon veut guérir sa sœur","فتى يقاتل لعلاج أخته"],["He uses breathing sword styles","Il utilise des souffles au sabre","يستخدم أساليب التنفس بالسيف"]]},{"n":["Hunter x Hunter","Hunter x Hunter","القناص"],"c":[["A boy takes a dangerous exam to find his father","Un garçon passe un examen pour trouver son père","فتى يخوض امتحاناً خطيراً ليجد أباه"],["Powers are called Nen","Les pouvoirs s’appellent le Nen","القوى تسمى نين"]]},{"n":["Detective Conan","Détective Conan","المحقق كونان"],"c":[["A teen detective is shrunk into a child","Un détective lycéen rajeunit en enfant","محقق مراهق يتحول إلى طفل"],["A secret black-clad organisation","Une organisation vêtue de noir","منظمة سرية ترتدي الأسود"]]},{"n":["Captain Tsubasa","Olive et Tom","الكابتن ماجد"],"c":[["A boy dreams of winning the World Cup","Un garçon rêve de gagner le Mondial","فتى يحلم بكأس العالم"],["The ball is his best friend","Le ballon est son meilleur ami","الكرة صديقته المفضلة"]]},{"n":["Jujutsu Kaisen","Jujutsu Kaisen","جوجوتسو كايسن"],"c":[["A student swallows a cursed finger","Un lycéen avale un doigt maudit","طالب يبتلع إصبعاً ملعوناً"],["Sorcerers fight curses","Des exorcistes combattent des fléaux","سحرة يحاربون اللعنات"]]},{"n":["My Hero Academia","My Hero Academia","أكاديمية بطلي"],"c":[["Most people have a superpower","La plupart des gens ont un pouvoir","معظم الناس لديهم قوى خارقة"],["A powerless boy inherits one","Un garçon sans pouvoir en hérite un","فتى بلا قوة يرث واحدة"]]},{"n":["Fullmetal Alchemist","Fullmetal Alchemist","الخيميائي المعدني"],"c":[["Two brothers practise alchemy","Deux frères pratiquent l’alchimie","أخوان يمارسان الخيمياء"],["One soul is bound to armour","Une âme est liée à une armure","روح أحدهما مربوطة بدرع"]]}],"draw":[["Cat","Chat","قطة"],["House","Maison","منزل"],["Sun","Soleil","شمس"],["Car","Voiture","سيارة"],["Tree","Arbre","شجرة"],["Fish","Poisson","سمكة"],["Pizza","Pizza","بيتزا"],["Plane","Avion","طائرة"],["Football","Ballon de foot","كرة قدم"],["Umbrella","Parapluie","مظلة"],["Camel","Chameau","جمل"],["Rocket","Fusée","صاروخ"],["Glasses","Lunettes","نظارات"],["Mountain","Montagne","جبل"],["Bicycle","Vélo","دراجة"],["Key","Clé","مفتاح"],["Crown","Couronne","تاج"],["Snake","Serpent","ثعبان"],["Ice cream","Glace","مثلجات"],["Lighthouse","Phare","منارة"],["Butterfly","Papillon","فراشة"],["Guitar","Guitare","قيثارة"]]};
GD.logo.push(
 {n:["Amazon","Amazon","أمازون"],c:[["An online shopping giant","Un géant du commerce en ligne","عملاق للتسوق عبر الإنترنت"],["Its logo has a curved arrow from A to Z","Son logo montre une flèche courbe de A à Z","شعاره سهم منحني من A إلى Z"]]},
 {n:["L’Oréal","L’Oréal","لوريال"],c:[["French cosmetics company","Entreprise française de cosmétiques","شركة مستحضرات تجميل فرنسية"],["Known for the slogan “Because You’re Worth It”","Connue pour son slogan « Parce que vous le valez bien »","معروفة بشعار «لأنك تستحق ذلك»"]]},
 {n:["YouTube","YouTube","يوتيوب"],c:[["A video-sharing platform","Une plateforme de partage de vidéos","منصة لمشاركة الفيديو"],["Its play button sits inside a red shape","Son bouton lecture est dans une forme rouge","زر التشغيل داخل شكل أحمر"]]},
 {n:["Puma","Puma","بوما"],c:[["German sportswear brand","Marque allemande de vêtements de sport","علامة ملابس رياضية ألمانية"],["Its logo features a leaping cat","Son logo représente un félin bondissant","شعارها يظهر قطاً يقفز"]]},
 {n:["Coca-Cola","Coca-Cola","كوكاكولا"],c:[["A beverage brand founded in Atlanta","Marque de boissons fondée à Atlanta","علامة مشروبات تأسست في أتلانتا"],["Its classic logo uses flowing script","Son logo classique utilise une écriture cursive","شعارها الكلاسيكي بخط متصل"]]},
 {n:["Microsoft","Microsoft","مايكروسوفت"],c:[["A technology company founded in 1975","Entreprise technologique fondée en 1975","شركة تقنية تأسست عام 1975"],["Its current logo uses four colored squares","Son logo actuel utilise quatre carrés colorés","شعارها الحالي يتكون من أربعة مربعات ملونة"]]},
 {n:["BMW","BMW","بي إم دبليو"],c:[["German automaker based in Munich","Constructeur allemand basé à Munich","شركة سيارات ألمانية مقرها ميونخ"],["Its badge has blue and white quadrants","Son emblème contient des quartiers bleus et blancs","شعارها مقسم إلى أجزاء زرقاء وبيضاء"]]}
);
GD.foot.push(
 {n:["Kevin De Bruyne","Kevin De Bruyne","كيفن دي بروين"],c:[["Belgian midfielder","Milieu de terrain belge","لاعب وسط بلجيكي"],["Known for his passing at Manchester City","Connu pour ses passes à Manchester City","اشتهر بتمريراته مع مانشستر سيتي"]]},
 {n:["Vinícius Júnior","Vinícius Júnior","فينيسيوس جونيور"],c:[["Brazilian winger","Ailier brésilien","جناح برازيلي"],["Won the Champions League with Real Madrid in 2022 and 2024","A remporté la Ligue des champions avec le Real en 2022 et 2024","فاز بدوري الأبطال مع ريال مدريد في 2022 و2024"]]},
 {n:["Harry Kane","Harry Kane","هاري كين"],c:[["England captain and striker","Capitaine anglais et avant-centre","قائد إنجلترا ومهاجمها"],["Became Tottenham’s all-time top scorer","Meilleur buteur de l’histoire de Tottenham","أصبح الهداف التاريخي لتوتنهام"]]},
 {n:["Jude Bellingham","Jude Bellingham","جود بيلينغهام"],c:[["English midfielder","Milieu anglais","لاعب وسط إنجليزي"],["Played for Dortmund before joining Real Madrid","A joué à Dortmund avant le Real Madrid","لعب لدورتموند قبل انتقاله إلى ريال مدريد"]]},
 {n:["Sadio Mané","Sadio Mané","ساديو ماني"],c:[["Forward from Senegal","Attaquant sénégalais","مهاجم سنغالي"],["Won the Africa Cup of Nations with Senegal in 2022","A remporté la CAN 2022 avec le Sénégal","فاز بكأس أمم أفريقيا 2022 مع السنغال"]]},
 {n:["Alexia Putellas","Alexia Putellas","أليكسيا بوتياس"],c:[["Spanish midfielder","Milieu espagnole","لاعبة وسط إسبانية"],["Won the Ballon d’Or Féminin in 2021 and 2022","A remporté le Ballon d’Or féminin en 2021 et 2022","فازت بالكرة الذهبية للسيدات في 2021 و2022"]]},
 {n:["Son Heung-min","Son Heung-min","سون هيونغ مين"],c:[["South Korean forward","Attaquant sud-coréen","مهاجم كوري جنوبي"],["Became Tottenham captain in 2023","Devenu capitaine de Tottenham en 2023","أصبح قائد توتنهام عام 2023"]]}
);
GD.anime.push(
 {n:["Bleach","Bleach","بليتش"],c:[["A teenager gains the powers of a Soul Reaper","Un adolescent reçoit les pouvoirs d’un Shinigami","مراهق يكتسب قوى حاصد الأرواح"],["Its hero is Ichigo Kurosaki","Son héros est Ichigo Kurosaki","بطله إيتشيغو كوروساكي"]]},
 {n:["Sailor Moon","Sailor Moon","سيلور مون"],c:[["A schoolgirl transforms into a guardian","Une écolière se transforme en gardienne","تتحول تلميذة إلى حارسة"],["The team protects Earth from dark forces","L’équipe protège la Terre des forces maléfiques","يحمي الفريق الأرض من قوى الظلام"]]},
 {n:["Spy x Family","Spy x Family","سباي × فاميلي"],c:[["A spy forms a pretend family for a mission","Un espion crée une fausse famille pour une mission","جاسوس يشكل عائلة مزيفة لمهمة"],["His adopted daughter can read minds","Sa fille adoptive peut lire dans les pensées","ابنته بالتبني تستطيع قراءة الأفكار"]]},
 {n:["Haikyu!!","Haikyu!!","هايكيو!!"],c:[["A high-school volleyball team chases a championship","Une équipe de volley lycéenne vise le championnat","فريق كرة طائرة مدرسي يسعى للبطولة"],["Its energetic short player is Shoyo Hinata","Son petit joueur énergique est Shoyo Hinata","لاعبه القصير النشيط هو شويو هيناتا"]]},
 {n:["Pokémon","Pokémon","بوكيمون"],c:[["Trainers catch creatures and battle with them","Des dresseurs capturent des créatures et les font combattre","مدربون يصطادون مخلوقات ويتبارزون بها"],["Ash travels with a yellow electric partner","Sacha voyage avec un partenaire électrique jaune","آش يسافر مع شريك كهربائي أصفر"]]},
 {n:["Slam Dunk","Slam Dunk","سلام دانك"],c:[["A delinquent joins a high-school basketball team","Un voyou rejoint une équipe de basket lycéenne","ينضم مشاغب إلى فريق كرة سلة مدرسي"],["The team dreams of winning the national tournament","L’équipe rêve du tournoi national","يحلم الفريق بالفوز بالبطولة الوطنية"]]},
 {n:["Frieren: Beyond Journey’s End","Frieren","فرييرين"],c:[["An elf mage travels after the hero’s party has disbanded","Une mage elfe voyage après la dissolution du groupe du héros","ساحرة إلف تسافر بعد انتهاء رحلة الأبطال"],["The story follows her long life and memories","L’histoire suit sa longue vie et ses souvenirs","تتبع القصة حياتها الطويلة وذكرياتها"]]}
);
GD.flag.push(
 {n:["Canada","Canada","كندا"],s:"<rect width=\"90\" height=\"60\" fill=\"#fff\"/><rect width=\"20\" height=\"60\" fill=\"#d80621\"/><rect x=\"70\" width=\"20\" height=\"60\" fill=\"#d80621\"/><polygon points=\"45,12 48,22 54,19 52,27 59,29 53,34 55,42 48,39 45,48 42,39 35,42 37,34 31,29 38,27 36,19 42,22\" fill=\"#d80621\"/>"},
 {n:["Brazil","Brésil","البرازيل"],s:"<rect width=\"90\" height=\"60\" fill=\"#009b3a\"/><polygon points=\"45,7 83,30 45,53 7,30\" fill=\"#ffdf00\"/><circle cx=\"45\" cy=\"30\" r=\"13\" fill=\"#002776\"/>"},
 {n:["United States","États-Unis","الولايات المتحدة"],s:"<rect width=\"90\" height=\"60\" fill=\"#b22234\"/><path d=\"M0 5h90M0 14h90M0 23h90M0 32h90M0 41h90M0 50h90\" stroke=\"#fff\" stroke-width=\"4.5\"/><rect width=\"39\" height=\"27\" fill=\"#3c3b6e\"/><circle cx=\"7\" cy=\"7\" r=\"1\" fill=\"#fff\"/><circle cx=\"16\" cy=\"7\" r=\"1\" fill=\"#fff\"/><circle cx=\"25\" cy=\"7\" r=\"1\" fill=\"#fff\"/><circle cx=\"34\" cy=\"7\" r=\"1\" fill=\"#fff\"/><circle cx=\"11\" cy=\"14\" r=\"1\" fill=\"#fff\"/><circle cx=\"20\" cy=\"14\" r=\"1\" fill=\"#fff\"/><circle cx=\"29\" cy=\"14\" r=\"1\" fill=\"#fff\"/><circle cx=\"7\" cy=\"21\" r=\"1\" fill=\"#fff\"/><circle cx=\"16\" cy=\"21\" r=\"1\" fill=\"#fff\"/><circle cx=\"25\" cy=\"21\" r=\"1\" fill=\"#fff\"/><circle cx=\"34\" cy=\"21\" r=\"1\" fill=\"#fff\"/>"},
 {n:["China","Chine","الصين"],s:"<rect width=\"90\" height=\"60\" fill=\"#de2910\"/><polygon points=\"16,9 18,15 24,15 19,19 21,25 16,21 11,25 13,19 8,15 14,15\" fill=\"#ffde00\"/>"},
 {n:["Greece","Grèce","اليونان"],s:"<rect width=\"90\" height=\"60\" fill=\"#0d5eaf\"/><path d=\"M0 7h90M0 20h90M0 33h90M0 46h90M0 59h90\" stroke=\"#fff\" stroke-width=\"6\"/><rect width=\"30\" height=\"27\" fill=\"#0d5eaf\"/><path d=\"M15 0v27M0 13.5h30\" stroke=\"#fff\" stroke-width=\"6\"/>"},
 {n:["Argentina","Argentine","الأرجنتين"],s:"<rect width=\"90\" height=\"60\" fill=\"#74acdf\"/><rect y=\"20\" width=\"90\" height=\"20\" fill=\"#fff\"/><circle cx=\"45\" cy=\"30\" r=\"6\" fill=\"#f6b40e\"/>"},
 {n:["South Korea","Corée du Sud","كوريا الجنوبية"],s:"<rect width=\"90\" height=\"60\" fill=\"#fff\"/><path d=\"M45 17a13 13 0 0 1 0 26a6.5 6.5 0 0 0 0-13a6.5 6.5 0 0 1 0-13\" fill=\"#cd2e3a\"/><path d=\"M45 43a13 13 0 0 1 0-26a6.5 6.5 0 0 0 0 13a6.5 6.5 0 0 1 0 13\" fill=\"#0047a0\"/>"},
 {n:["South Africa","Afrique du Sud","جنوب أفريقيا"],s:"<rect width=\"90\" height=\"60\" fill=\"#de3831\"/><rect y=\"30\" width=\"90\" height=\"30\" fill=\"#002395\"/><path d=\"M0 0v60l45-30z\" fill=\"#007a4d\" stroke=\"#fff\" stroke-width=\"14\"/><path d=\"M0 0v60l45-30z\" fill=\"#ffb612\" stroke=\"#000\" stroke-width=\"5\"/><path d=\"M0 0v60l45-30z\" fill=\"#007a4d\"/>"}
);
const li=()=>({en:0,fr:1,ar:2})[LANG];
const svgF=(s,w)=>{const e=document.createElement('span');e.innerHTML='<svg viewBox="0 0 90 60" width="'+w+'" style="border:1px solid #8884;border-radius:4px;display:block;margin:auto">'+s+'</svg>';return e};
Object.assign(T,{"Logo Guess": {"fr": "Devine le Logo", "ar": "خمّن الشعار"}, "Football Stars": {"fr": "Stars du Foot", "ar": "نجوم كرة القدم"}, "Anime Guess": {"fr": "Devine l’Anime", "ar": "خمّن الأنمي"}, "Draw & Guess": {"fr": "Dessine & Devine", "ar": "ارسم وخمّن"}, "Simon": {"fr": "Simon", "ar": "سايمون"}, "Math Rush": {"fr": "Calcul Rapide", "ar": "سباق الحساب"}, "Solo · clues": {"fr": "Solo · indices", "ar": "فردي · تلميحات"}, "Online · 2+ players": {"fr": "En ligne · 2+ joueurs", "ar": "أونلاين · لاعبان فأكثر"}, "Solo · repeat the pattern": {"fr": "Solo · répète la séquence", "ar": "فردي · كرّر النمط"}, "Solo · 30 seconds": {"fr": "Solo · 30 secondes", "ar": "فردي · 30 ثانية"}, "💡 Another clue": {"fr": "💡 Un autre indice", "ar": "💡 تلميح آخر"}, "Start game": {"fr": "Lancer la partie", "ar": "ابدأ اللعبة"}, "Need at least 2 players": {"fr": "Il faut 2 joueurs minimum", "ar": "يلزم لاعبان على الأقل"}, "Waiting for friends… share the code": {"fr": "En attente d’amis… partage le code", "ar": "بانتظار الأصدقاء… شارك الرمز"}, "Type your guess": {"fr": "Écris ta réponse", "ar": "اكتب تخمينك"}, "Guess": {"fr": "Deviner", "ar": "خمّن"}, "Skip": {"fr": "Passer", "ar": "تخطَّ"}, "Clear": {"fr": "Effacer", "ar": "مسح"}, "✏️ Your word:": {"fr": "✏️ Ton mot :", "ar": "✏️ كلمتك:"}, "is drawing": {"fr": "dessine", "ar": "يرسم"}, "guessed it!": {"fr": "a trouvé !", "ar": "خمّن الكلمة!"}, "The word was": {"fr": "Le mot était", "ar": "الكلمة كانت"}, "Game over": {"fr": "Partie terminée", "ar": "انتهت اللعبة"}, "Watch & guess!": {"fr": "Regarde et devine !", "ar": "شاهد وخمّن!"}, "Level": {"fr": "Niveau", "ar": "المستوى"}, "Watch…": {"fr": "Regarde…", "ar": "شاهد…"}, "Your turn!": {"fr": "À toi !", "ar": "دورك!"}, "Time": {"fr": "Temps", "ar": "الوقت"}, "Answer": {"fr": "Réponse", "ar": "الجواب"}});
Object.assign(T,{"Map Guesser":{fr:"Devine la carte",ar:"خمّن الدولة من الخريطة"},"What country is this?":{fr:"Quel est ce pays ?",ar:"ما هذه الدولة؟"},"Country outline":{fr:"Contour du pays",ar:"حدود الدولة"},"Correct!":{fr:"Correct !",ar:"صحيح!"},"Not quite — it was":{fr:"Pas tout à fait — c’était",ar:"ليس تماماً — كانت"}});
Object.assign(T,{"Minesweeper":{fr:"Démineur",ar:"كاسحة الألغام"},"Sudoku":{fr:"Sudoku",ar:"سودوكو"},"Reversi":{fr:"Reversi",ar:"ريفيرسي"},"Mastermind":{fr:"Mastermind",ar:"ماسترمايند"},"15 Puzzle":{fr:"Puzzle 15",ar:"لغز 15"},"Battleship":{fr:"Bataille navale",ar:"سفينة حربية"},"Word Scramble":{fr:"Mots mélangés",ar:"كلمات مبعثرة"},"Solo · clear the grid":{fr:"Solo · vide la grille",ar:"فردي · اكشف الشبكة"},"Solo · number puzzle":{fr:"Solo · puzzle de chiffres",ar:"فردي · لغز أرقام"},"Solo · vs computer":{fr:"Solo · contre l’ordinateur",ar:"فردي · ضد الحاسوب"},"Solo · crack the code":{fr:"Solo · décode le code",ar:"فردي · اكسر الرمز"},"Solo · slide the tiles":{fr:"Solo · fais glisser les tuiles",ar:"فردي · حرّك المربعات"},"Solo · 10 words":{fr:"Solo · 10 mots",ar:"فردي · 10 كلمات"}});

Object.assign(T,{"Monopoly":{fr:"Monopoly",ar:"مونوبولي"},"Room · 2–4 players":{fr:"Salle · 2–4 joueurs",ar:"غرفة · 2–4 لاعبين"},"Play locally":{fr:"Jouer en local",ar:"العب محلياً"},"Set up a local game":{fr:"Configurer une partie locale",ar:"إعداد لعبة محلية"},"Number of players":{fr:"Nombre de joueurs",ar:"عدد اللاعبين"},"Roll dice":{fr:"Lancer les dés",ar:"ارمِ النرد"},"Roll again":{fr:"Relancer les dés",ar:"أعد رمي النرد"},"End turn":{fr:"Terminer le tour",ar:"إنهاء الدور"},"Build a house":{fr:"Construire une maison",ar:"ابنِ منزلاً"},"Pay $50 and leave jail":{fr:"Payer 50 $ pour sortir de prison",ar:"ادفع 50$ للخروج من السجن"},"Your turn":{fr:"À ton tour",ar:"دورك"},"Roll 2 dice to begin.":{fr:"Lance 2 dés pour commencer.",ar:"ارمِ نردين للبدء."},"Only the host can start the game.":{fr:"Seul l’hôte peut lancer la partie.",ar:"يمكن للمضيف فقط بدء اللعبة."},"Waiting for the host to start…":{fr:"En attente du lancement par l’hôte…",ar:"بانتظار بدء المضيف…"},"Waiting for players… share the code":{fr:"En attente de joueurs… partage le code",ar:"بانتظار اللاعبين… شارك الرمز"},"Pass and play locally":{fr:"Jouer à tour de rôle en local",ar:"العبوا بالتناوب محلياً"},"Current player":{fr:"Joueur actuel",ar:"اللاعب الحالي"},"Property portfolio":{fr:"Portefeuille immobilier",ar:"الممتلكات"},"Buy property":{fr:"Acheter la propriété",ar:"اشترِ العقار"}});
Object.assign(T,{"Online · 7 players":{fr:"En ligne · 7 joueurs",ar:"أونلاين · 7 لاعبين"}});
Object.assign(T,{"Room · 2–8 players":{fr:"Salle · 2–8 joueurs",ar:"غرفة · 2–8 لاعبين"},"Tap a property to inspect it. On your turn, buy any unowned property you can afford.":{fr:"Touchez une propriété pour la consulter. À votre tour, achetez tout bien libre que vous pouvez payer.",ar:"المس عقاراً لعرض تفاصيله. في دورك، اشترِ أي عقار غير مملوك تستطيع دفع ثمنه."},"Property":{fr:"Propriété",ar:"عقار"},"Transit":{fr:"Transport",ar:"نقل"},"Utility":{fr:"Service public",ar:"مرفق"},"Base rent":{fr:"Loyer de base",ar:"الإيجار الأساسي"},"Improved rent up to":{fr:"Loyer amélioré jusqu’à",ar:"الإيجار بعد التطوير حتى"},"Owned by":{fr:"Propriété de",ar:"مملوك لـ"},"Not enough money":{fr:"Fonds insuffisants",ar:"المال لا يكفي"},"short by":{fr:"il manque",ar:"ينقصك"},"Available for purchase.":{fr:"Disponible à l’achat.",ar:"متاح للشراء."},"Available — wait for your turn to buy.":{fr:"Disponible — attends ton tour pour acheter.",ar:"متاح — انتظر دورك للشراء."}});
Object.assign(T,{"Player":{fr:"Joueur",ar:"لاعب"},"properties":{fr:"propriétés",ar:"عقارات"},"Bankrupt":{fr:"Faillite",ar:"مفلس"},"Total":{fr:"Total",ar:"المجموع"},"spectators":{fr:"spectateurs",ar:"متفرجون"},"In jail":{fr:"En prison",ar:"في السجن"},"No active players.":{fr:"Aucun joueur actif.",ar:"لا يوجد لاعبون نشطون."},"No properties yet.":{fr:"Aucune propriété pour le moment.",ar:"لا توجد عقارات بعد."},"Waiting for":{fr:"En attente de",ar:"بانتظار"},"Winner":{fr:"Vainqueur",ar:"الفائز"}});
/* ---------- FLAG GUESSER (SVG flags) ---------- */
function mapGuesser(){
 clr();
 let active=true;
 cleanup=()=>{active=false};
 M.append(back(),E("h2","","Map Guesser"));
 const questions=shuf(MAPS).slice(0,10),ci=li();
 let i=0,sc=0;
 const box=E("div");
 M.append(box);
 function next(){
  box.textContent="";
  if(i===questions.length){
   box.append(E("h2","",tr("Score")+": "+sc+"/10"));
   if(sc>=7)win("Map Guesser");
   const again=E("button","p","Play again");
   again.onclick=mapGuesser;
   box.append(again);
   return;
  }
  const q=questions[i],choices=shuf([q,...shuf(MAPS.filter(x=>x!==q)).slice(0,3)]);
  box.append(E("div","mu",tr("Round")+" "+(i+1)+"/10 · "+tr("Score")+" "+sc));
  box.append(E("div","mu",tr("What country is this?")));
  const picture=E("div","map-picture");
  const svg=document.createElementNS("http://www.w3.org/2000/svg","svg");
  svg.setAttribute("viewBox","0 0 1000 650");
  svg.setAttribute("role","img");
  svg.setAttribute("aria-label",tr("Country outline"));
  const shape=document.createElementNS("http://www.w3.org/2000/svg","path");
  shape.setAttribute("d",q.d);
  svg.append(shape);
  picture.append(svg);
  box.append(picture);
  const options=E("div","opts"),message=E("p","msg");
  choices.forEach(country=>{
   const button=E("button","",country.n[ci]);
   button.onclick=()=>{
    [...options.children].forEach((choice,index)=>{
     choice.disabled=true;
     if(choices[index]===q)choice.className="ok";
    });
    if(country===q){
     sc++;
     SFX.play("ok");
     message.textContent=tr("Correct!");
    }else{
     button.className="no";
     SFX.play("bad");
     message.textContent=tr("Not quite — it was")+" "+q.n[ci];
    }
    i++;
    setTimeout(()=>{if(active)next()},900);
   };
   options.append(button);
  });
  box.append(options,message);
 }
 next();
}

function flag(mode){clr();M.append(back(),E("h2","","Flag Guesser"));
 if(!mode){const r=E("div","row");[["🏳️ Guess the country","c"],["🌍 Guess the flag","f"]].forEach(([t,m])=>{const b=E("button","p",t);b.onclick=()=>flag(m);r.append(b)});M.append(r);return}
 const C=GD.flag,Q=shuf(C).slice(0,10),ci=li();let i=0,sc=0;const box=E("div");M.append(box);
 (function next(){box.textContent="";
  if(i==10){box.append(E("h2","",tr("Score")+": "+sc+"/10"));if(sc>=7)win("Flag Guesser");const b=E("button","p","Play again");b.onclick=()=>flag(mode);box.append(b);return}
  const q=Q[i],o=shuf([q,...shuf(C.filter(x=>x!=q)).slice(0,3)]);
  box.append(E("div","mu",tr("Round")+" "+(i+1)+"/10 · "+tr("Score")+" "+sc));
  box.append(E("div","mu",mode=="c"?"Which country does this flag belong to?":"Which flag is this country's?"));
  const big=E("div","big");if(mode=="c")big.append(svgF(q.s,200));else{big.textContent=q.n[ci];big.style.fontSize="38px"}box.append(big);
  const d=E("div","opts");
  o.forEach(x=>{const b=E("button","");if(mode=="c")b.textContent=x.n[ci];else b.append(svgF(x.s,110));b.onclick=()=>{[...d.children].forEach((y,k)=>{y.disabled=true;if(o[k]==q)y.className="ok"});
   if(x==q){sc++;SFX.play("ok")}else{b.className="no";SFX.play("bad")}i++;setTimeout(next,900)};d.append(b)});
  box.append(d)})()}

/* ---------- CLUE QUIZZES (logo / football / anime) ---------- */
function clueGame(key,title){clr();M.append(back(),E("h2","",title));
 const D=shuf(GD[key]).slice(0,10),ci=li();let i=0,sc=0,shown=1,done=false;const box=E("div");M.append(box);
 (function next(){box.textContent="";shown=1;done=false;
  if(i>=D.length){box.append(E("h2","",tr("Score")+": "+sc+"/"+D.length*3));if(sc>=D.length*1.8)win(title);const b=E("button","p","Play again");b.onclick=()=>clueGame(key,title);box.append(b);return}
  const q=D[i],o=shuf([q,...shuf(GD[key].filter(x=>x!=q)).slice(0,3)]),cl=E("div","box"),d=E("div","opts"),hb=E("button","","💡 Another clue");
  const showC=()=>{cl.textContent="";q.c.slice(0,shown).forEach(c=>cl.append(E("p","",c[ci]||c[0])))};showC();hb.disabled=q.c.length<2;
  hb.onclick=()=>{if(shown<q.c.length)shown++;showC();if(shown>=q.c.length)hb.disabled=true};
  o.forEach(x=>{const b=E("button","",x.n[ci]);b.onclick=()=>{if(done)return;done=true;[...d.children].forEach((y,k)=>{y.disabled=true;if(o[k]==q)y.className="ok"});
   if(x==q){sc+=Math.max(1,4-shown);SFX.play("ok")}else{b.className="no";SFX.play("bad")}hb.disabled=true;i++;setTimeout(next,1100)};d.append(b)});
  box.append(E("div","mu",tr("Round")+" "+(i+1)+"/"+D.length+" · "+tr("Score")+" "+sc),cl,hb,E("div","row"),d)})()}
const logoG=()=>clueGame("logo","Logo Guess"),footG=()=>clueGame("foot","Football Stars"),animeG=()=>clueGame("anime","Anime Guess");

/* ---------- SIMON ---------- */
function simon(){clr();M.append(back(),E("h2","","Simon"));
 const cols=["#d64545","#2e9e5b","#d6a21f","#4a7bd6"],seq=[];let k=0,busy=true,dead=false;
 const msg=E("div","msg"),g=E("div","opts");g.style.cssText="max-width:300px;margin:14px auto";const bs=cols.map((c,i)=>{const b=E("button","");b.style.cssText="height:110px;background:"+c+";opacity:.55";b.onclick=()=>tap(i);g.append(b);return b});M.append(msg,g);
 const flash=i=>new Promise(r=>{bs[i].style.opacity=1;setTimeout(()=>{bs[i].style.opacity=.55;setTimeout(r,160)},380)});
 async function round(){busy=true;k=0;seq.push(Math.random()*4|0);msg.textContent=tr("Level")+" "+seq.length+" · "+tr("Watch…");await new Promise(r=>setTimeout(r,600));for(const s of seq){if(dead)return;await flash(s)}msg.textContent=tr("Level")+" "+seq.length+" · "+tr("Your turn!");busy=false}
 function tap(i){if(busy)return;flash(i);if(seq[k]!=i){busy=true;msg.textContent="💥 "+tr("Level")+": "+(seq.length-1);if(seq.length-1>=8)win("Simon");const b=E("button","p","Play again");b.onclick=simon;M.append(b);return}k++;if(k==seq.length)setTimeout(round,500)}
 cleanup=()=>{dead=true};round()}

/* ---------- MATH RUSH ---------- */
function mathRush(){clr();M.append(back(),E("h2","","Math Rush"));
 const box=E("div","box"),q=E("div","big"),inp=E("input"),info=E("div","msg");q.style.fontSize="44px";inp.inputMode="numeric";inp.placeholder=tr("Answer");box.append(q,inp,info);M.append(box);
 let t=30,sc=0,a=0,iv=0;
 const nq=()=>{const x=2+Math.random()*(sc>6?20:9)|0,y=2+Math.random()*(sc>6?12:9)|0,o=Math.random()*3|0;if(o==0){a=x+y;q.textContent=x+" + "+y}else if(o==1){const m=Math.max(x,y),n=Math.min(x,y);a=m-n;q.textContent=m+" − "+n}else{a=x*y;q.textContent=x+" × "+y}inp.value=""};
 const ui=()=>info.textContent=tr("Time")+" "+t+" · "+tr("Score")+" "+sc;
 inp.oninput=()=>{if(inp.value.trim()===String(a)){sc++;nq();ui()}};
 iv=setInterval(()=>{t--;ui();if(t<=0){clearInterval(iv);inp.disabled=true;q.textContent=tr("Score")+": "+sc;if(sc>=12)win("Math Rush");const b=E("button","p","Play again");b.onclick=mathRush;box.append(b)}},1000);
 cleanup=()=>clearInterval(iv);nq();ui();inp.focus()}

/* ---------- DRAW & GUESS (online) ---------- */
const norm=s=>String(s).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f\u064b-\u065f\s]/g,"");
async function drawGame(code){clr();let dead=false;cleanup=()=>{dead=true};M.append(back(),E("h2","","Draw & Guess"),E("p","mu","Room "+code));
 const r=await room("draw",code);if(!r||dead){if(r)try{r.leave()}catch(e){}return}
 const me=()=>r.peers().find(p=>p.isMe)?.peer,host=()=>st.host||sorted(r)[0]?.peer,isH=()=>host()==me();
 const pn=p=>r.peers().find(x=>x.peer==p)?.presence?.name||"Player";
 let st={ph:"lobby",host:"",dr:"",turn:0,order:[],pts:{},gu:[],fd:[],clear:0,te:0},mw=-1,H={w:-1,tm:0},ik="",won=false,col="#000",sz=4,down=false,lx=0,ly=0,sb=[],sbt=0,tiv=0;
 const say=d=>r.emit("g",d),pub=()=>{say({t:"st",st});render()};
 const flushS=()=>{clearTimeout(sbt);sbt=0;if(sb.length){const segs=sb;sb=[];say({t:"sb",segs,c:col,w:col=="#ffffff"?18:sz})}};
 const top=E("div","pl"),info=E("div","box"),cv=document.createElement("canvas"),tools=E("div","row"),inp=E("div","row"),btns=E("div","row"),fd=E("div","box");
 cv.width=400;cv.height=300;cv.style.cssText="width:100%;max-width:420px;touch-action:none;background:#fff;border:1px solid var(--bd);border-radius:14px;display:block;margin:8px auto;box-shadow:var(--sh)";
 M.append(roomBar("draw",code,r),top,info,cv,tools,inp,btns,fd);const ctx=cv.getContext("2d");ctx.lineCap="round";
 const seg=(a,c,w)=>{ctx.strokeStyle=c;ctx.lineWidth=w||(c=="#ffffff"?18:4);ctx.beginPath();ctx.moveTo(a[0],a[1]);ctx.lineTo(a[2],a[3]);ctx.stroke()};
 const wipe=()=>ctx.clearRect(0,0,400,300),pos=e=>{const b=cv.getBoundingClientRect();return[(e.clientX-b.left)*400/b.width,(e.clientY-b.top)*300/b.height]};
 const mine=()=>st.ph=="turn"&&st.dr==me();
 cv.onpointerdown=e=>{if(!mine())return;down=true;[lx,ly]=pos(e);try{cv.setPointerCapture(e.pointerId)}catch(x){}};
 cv.onpointermove=e=>{if(!down)return;const[x,y]=pos(e),a=[lx,ly,x,y].map(Math.round);const w=col=="#ffffff"?18:sz;seg(a,col,w);sb.push(a);if(!sbt)sbt=setTimeout(flushS,35);lx=x;ly=y};
 cv.onpointerup=cv.onpointercancel=()=>{down=false;flushS()};
 function begin(){const ps=sorted(r).map(p=>p.peer);if(ps.length<2)return;st={ph:"turn",host:me(),dr:"",turn:0,order:shuf(ps),pts:{},gu:[],fd:[],clear:st.clear,te:0};newTurn()}
 function newTurn(){clearTimeout(H.tm);flushS();if(st.turn>=st.order.length){st.ph="over";st.dr="";st.te=0;return pub()}
  st.dr=st.order[st.turn++];st.gu=[];st.ph="turn";H.w=Math.random()*GD.draw.length|0;st.clear++;st.te=Date.now()+70000;wipe();H.tm=setTimeout(endTurn,70000);
  if(st.dr==me())mw=H.w;else say({t:"w",to:st.dr,w:H.w});pub()}
 function endTurn(){clearTimeout(H.tm);st.fd=[...st.fd,{k:"was",w:H.w}].slice(-8);newTurn()}
 function guess(p,text){if(st.ph!="turn"||p==st.dr||st.gu.includes(p))return;
  if(GD.draw[H.w].some(x=>norm(x)==norm(text))){st.gu.push(p);st.pts[p]=(st.pts[p]||0)+3;st.pts[st.dr]=(st.pts[st.dr]||0)+1;st.fd.push({k:"ok",n:pn(p)});SFX.play("ok");
   if(st.order.filter(x=>x!=st.dr&&r.peers().some(y=>y.peer==x)).every(x=>st.gu.includes(x)))return endTurn()}
  else st.fd.push({k:"g",n:pn(p),x:String(text).slice(0,30)});st.fd=st.fd.slice(-8);pub()}
 const off=r.on("g",m=>{const d=m.data||{};if(m.peer==me())return;
  if(d.t=="st"&&m.peer==host()){if(d.st.clear!==st.clear)wipe();const prevOk=st.fd.filter(x=>x.k=="ok").length;st=d.st;if(st.fd.filter(x=>x.k=="ok").length>prevOk)SFX.play("ok");render()}
  else if(d.t=="w"&&d.to==me()&&m.peer==host()){mw=d.w;render()}
  else if(d.t=="s"&&m.peer==st.dr&&st.ph=="turn"&&Array.isArray(d.a))seg(d.a,d.c=="#ffffff"?d.c:String(d.c).slice(0,7),d.w);
  else if(d.t=="sb"&&m.peer==st.dr&&st.ph=="turn"&&Array.isArray(d.segs)){const c=d.c=="#ffffff"?d.c:String(d.c).slice(0,7);d.segs.forEach(a=>{if(Array.isArray(a))seg(a,c,d.w)})}
  else if(d.t=="cl"&&m.peer==st.dr)wipe();
  else if(d.t=="gs"&&isH())guess(m.peer,d.text);
  else if(d.t=="skip"&&isH()&&m.peer==st.dr)endTurn()});
 let prevP=new Set(sorted(r).map(p=>p.peer));
 const op=r.onPeers(()=>{const cur=sorted(r);if(isH()&&st.ph!="lobby"&&cur.some(p=>!prevP.has(p.peer))){say({t:"st",st});if(st.ph=="turn"&&st.dr!=me()&&H.w>=0)say({t:"w",to:st.dr,w:H.w})}prevP=new Set(cur.map(p=>p.peer));render()});
 let barFill=null;
 tiv=setInterval(()=>{if(barFill&&st.ph=="turn"&&st.te){const pct=Math.max(0,Math.min(100,(st.te-Date.now())/700));barFill.style.width=pct+"%"}},300);
 cleanup=()=>{dead=true;clearTimeout(H.tm);clearTimeout(sbt);clearInterval(tiv);try{off&&off();op();r.leave()}catch(e){}};
 function render(){const ci=li(),ps=sorted(r);top.textContent="";ps.forEach(p=>top.append(E("span","chip",(p.peer==st.dr&&st.ph=="turn"?"✏️ ":"")+p.presence.av+" "+p.presence.name+" · "+(st.pts[p.peer]||0))));
  info.textContent="";barFill=null;const mm=st.ph=="turn"&&st.dr==me();
  if(st.ph=="lobby")info.append(E("p","msg",tr("Waiting for friends… share the code")+" "+code));
  else if(st.ph=="over"){info.append(E("b","",tr("Game over")));const mx=Math.max(0,...Object.values(st.pts));if(!won&&mx>0&&st.pts[me()]==mx){won=true;win("Draw & Guess")}}
  else{info.append(E("b","",mm&&mw>=0?tr("✏️ Your word:")+" "+GD.draw[mw][ci]:pn(st.dr)+" "+tr("is drawing")+" — "+tr("Watch & guess!")));
   if(st.te){const tb=E("div","tbar");barFill=E("i");barFill.style.width=Math.max(0,Math.min(100,(st.te-Date.now())/700))+"%";tb.append(barFill);info.append(tb)}}
  tools.textContent="";if(mm){["#000000","#d64545","#2e9e5b","#4a7bd6","#d6a21f","#ffffff"].forEach(c=>{const b=E("button","swatch"+(col==c?" on":""));b.style.background=c;b.onclick=()=>{flushS();col=c;render()};tools.append(b)});
   [["S",3],["M",6],["L",12]].forEach(([lb,w])=>{const b=E("button",sz==w?"p":"",lb);b.style.padding="6px 10px";b.onclick=()=>{flushS();sz=w;render()};tools.append(b)});
   const cb=E("button","","Clear");cb.onclick=()=>{flushS();wipe();say({t:"cl"})};tools.append(cb)}
  const k=st.ph+st.dr+st.gu.includes(me());if(k!=ik){ik=k;inp.textContent="";if(st.ph=="turn"&&!mm&&!st.gu.includes(me())){const i=E("input"),b=E("button","p","Guess");i.placeholder=tr("Type your guess");
   const go=()=>{const v=i.value.trim();if(!v)return;i.value="";if(isH())guess(me(),v);else say({t:"gs",text:v})};b.onclick=go;i.onkeydown=e=>{if(e.key=="Enter")go()};inp.append(i,b)}}
  btns.textContent="";if(isH()&&(st.ph=="lobby"||st.ph=="over")){const b=E("button","p",ps.length<2?"Need at least 2 players":"Start game");b.disabled=ps.length<2;b.onclick=begin;btns.append(b)}
  if(st.ph=="turn"&&(mm||isH())){const b=E("button","","Skip");b.onclick=()=>isH()?endTurn():say({t:"skip"});btns.append(b)}
  fd.textContent="";st.fd.forEach(f=>fd.append(E("div","",f.k=="was"?tr("The word was")+": "+GD.draw[f.w][ci]:f.k=="ok"?"✅ "+f.n+" "+tr("guessed it!"):f.n+": "+f.x)))}
 render()}


/* ---------- MOVIES ---------- */
const MOVIE_EXTRA=[
 ["🦖🧬🏝️","Jurassic World"],["🧑‍🚀🌌🪐","Interstellar"],["🧙‍♀️🧹✨","The Wizard of Oz"],
 ["🧜‍♀️🌊🐚","The Little Mermaid"],["🦸‍♀️🛡️⚔️","Wonder Woman"],["🕶️💊🖥️","The Matrix"],
 ["🦍🏙️🦖","King Kong"],["🐉👦🏹","How to Train Your Dragon"],["🏴‍☠️⚓🦜","Pirates of the Caribbean"],
 ["🧑‍🚀🌕🚀","Apollo 13"],["🦇🌃🦸","Batman Begins"],
 ["🦸‍♂️🛡️💥","Captain America"],["🏝️🏐✈️","Cast Away"],["🎹🌃❤️","La La Land"],
 ["🎩🐇🫖","Alice in Wonderland"],["🎈🤡🏚️","It"]
];
function movie(){clr();
 const Q=[["🦁👑","The Lion King"],["🚢🧊💔","Titanic"],["🕷️🧑","Spider-Man"],["🦈🌊","Jaws"],["👻🚫","Ghostbusters"],["🐠🔍","Finding Nemo"],["💍🌋🧙‍♂️","The Lord of the Rings"],["⚡👓🧙","Harry Potter"],["🦖🏝️","Jurassic Park"],["❄️👸⛄","Frozen"],["🐀👨‍🍳","Ratatouille"],["👽📞🏠","E.T."],["🦇🃏","The Dark Knight"],["🤠🧸","Toy Story"],["⚔️🌌","Star Wars"],["🐼🥋","Kung Fu Panda"],["🏠🎈👴","Up"],["🍫🏭","Charlie and the Chocolate Factory"],["🤖❤️🗑️","WALL-E"],["🧞‍♂️🪔","Aladdin"],["🌹🦁👸","Beauty and the Beast"],["🏎️⚡","Cars"],["🦸‍♂️💎∞","Avengers"],["😈👗","The Devil Wears Prada"]];
 Q.push(...MOVIE_EXTRA);const L=shuf(Q).slice(0,8);let i=0,sc=0,h=0;
 const nz=s=>s.toLowerCase().replace(/^the /,"").replace(/[^a-z0-9]/g,"");
 M.append(back(),E("h2","","Movie Names"));const box=E("div");M.append(box);
 (function next(){box.textContent="";h=0;
  if(i==L.length){box.append(E("h2","","Score: "+sc+"/"+L.length));if(sc>=5)win("Movie Names");const b=E("button","p","Play again");b.onclick=movie;box.append(b);return}
  const q=L[i];box.append(E("div","mu","Movie "+(i+1)+"/"+L.length+" · Score "+sc),E("div","big",q[0]));
  const m=E("div","msg"),r=E("div","row"),inp=E("input");inp.placeholder="Movie title…";
  const go=E("button","p","Guess"),hint=E("button","","💡 Hint"),skip=E("button","","Skip");
  r.append(inp,go,hint,skip);box.append(r,m);inp.focus();
  const fin=ok=>{if(ok)sc++;m.textContent=(ok?"✅ ":"❌ It was: ")+q[1];[go,hint,skip].forEach(b=>b.disabled=true);i++;setTimeout(next,1300)};
  go.onclick=()=>{if(nz(inp.value)==nz(q[1]))fin(true);else{m.textContent="Not quite — try again";inp.select()}};
  inp.onkeydown=e=>{if(e.key=="Enter")go.onclick()};
  hint.onclick=()=>{h++;const w=q[1].split(" ");m.textContent=h==1?w.length+" word(s), "+q[1].replace(/[^ ]/g,"_ ").trim():"Starts with: "+q[1].slice(0,h+1)+"…"};
  skip.onclick=()=>fin(false)})()}

/* ---------- SIX-ROUND ONLINE COMPETITION ---------- */
const COMP_WORDS=[
 ["ocean","A vast body of salt water"],["tiger","A striped big cat"],["house","A place where people live"],["plant","A living thing that grows in soil"],
 ["storm","A spell of very bad weather"],["piano","A keyboard instrument with strings"],["lemon","A sour yellow citrus fruit"],["grape","A small fruit used to make raisins"],
 ["bread","A baked food made from flour"],["chair","A seat with a back"],["cloud","A visible mass of tiny water droplets in the sky"],["crown","A royal headpiece"],
 ["river","A natural flowing stream of water"],["flame","The bright part of a fire"],["ghost","A spirit said to haunt places"],["light","The opposite of darkness"],
 ["pearl","A smooth gem formed inside an oyster"],["robot","A machine that can perform tasks"],["space","The region beyond Earth’s atmosphere"],["train","A vehicle that runs on railway tracks"],
 ["whale","A very large marine mammal"],["beach","A sandy or pebbly shore"],["smile","A happy expression made with your mouth"],["dream","A story your mind makes while you sleep"],
 ["sleep","The body’s regular state of rest"],["queen","A woman who rules a kingdom"],["heart","The organ that pumps blood"],["earth","The planet we live on"],
 ["eagle","A large bird of prey"],["candy","A sweet treat"],["flock","A group of birds or sheep"],["brick","A building block made from clay"],
 ["brush","A tool with bristles"],["clock","A device that tells the time"],["spoon","A utensil used for eating soup"],["shell","A hard outer covering found on some sea animals"],
 ["globe","A round model of the Earth"],["sugar","A sweet ingredient often added to tea"],["medal","A prize worn on a ribbon"],["olive","A small fruit used to make oil"]
];
const COMP_TYPES=["logo","foot","anime","word","flag","movie"];
function competitionQuestion(type){
 if(type==="word"){
  const item=pick(COMP_WORDS),choices=shuf([item[0],...shuf(COMP_WORDS.filter(x=>x[0]!==item[0])).slice(0,3)]);
  return{type,title:"Word Guess",prompt:"Which five-letter word matches this clue?",clue:item[1],answer:item[0],choices};
 }
 if(type==="movie"){
  const index=Math.random()*MOVIE_EXTRA.length|0,item=MOVIE_EXTRA[index];
  const choices=shuf([item[1],...shuf([...new Set(MOVIE_EXTRA.filter(x=>x[1]!==item[1]).map(x=>x[1]))]).slice(0,3)]);
  return{type,title:"Movie Names",prompt:"Name the movie from the emoji clues.",id:index,answer:item[1],choices};
 }
 const pool=type==="flag"?GD.flag:GD[type],index=Math.random()*pool.length|0,item=pool[index];
 const answer=item.n[li()];
 const choices=shuf([answer,...shuf(pool.filter(x=>x!==item)).slice(0,3).map(x=>x.n[li()])]);
 return{type,title:type==="foot"?"Football Stars":type==="anime"?"Anime Guess":type==="logo"?"Logo Guess":"Flag Guesser",
  prompt:type==="flag"?"Which country does this flag belong to?":"Identify the answer from the clues.",
  id:index,cue:type==="flag"?0:Math.random()*item.c.length|0,answer,choices};
}
function competitionRoom(code){
 clr();
 room("comp",code).then(r=>{
  if(!r)return;
  const me=()=>r.peers().find(p=>p.isMe)?.peer;
  const players=()=>sorted(r).map(p=>({id:p.peer,name:(!p.presence.name||p.presence.name==="Guest")?"Guest "+p.peer.slice(-4):p.presence.name,av:p.presence.av||"👤"}));
  let state=null,hostId=sorted(r)[0]?.peer,countdownNode=null;
  const statusBar=roomBar("comp",code,r);
  const isHost=()=>hostId===me();
  const emitState=()=>{if(isHost()&&state)r.emit("compState",state)};
  const questionPool=()=>shuf(COMP_TYPES);
  const start=()=>{
   if(!isHost()||players().length<2)return;
   state={phase:"question",round:0,rounds:questionPool().map(competitionQuestion),
    players:players().map(p=>({...p,score:0})),answers:[],deadline:Date.now()+20000,advanceAt:0,notice:""};
   emitState();render();
  };
  const reveal=notice=>{
   if(!isHost()||!state||state.phase!=="question")return;
   state.phase="reveal";state.notice=notice||"Round complete!";state.advanceAt=Date.now()+3500;emitState();render();
  };
  const advance=()=>{
   if(!isHost()||!state||state.phase!=="reveal")return;
   if(state.round+1>=state.rounds.length){state.phase="done";state.notice="Competition complete!";emitState();render();SFX.play("win");burst();return}
   state.round++;state.phase="question";state.answers=[];state.notice="";state.deadline=Date.now()+20000;state.advanceAt=0;emitState();render();
  };
  const norm=x=>String(x||"").normalize("NFKC").toLowerCase().trim().replace(/[^\p{L}\p{N}]/gu,"");
  const onAnswer=m=>{
   if(!isHost()||!state||state.phase!=="question")return;
   const d=m.data||{},p=state.players.find(x=>x.id===m.peer),q=state.rounds[state.round];
   if(!p||d.round!==state.round||Date.now()>state.deadline||state.answers.some(x=>x.id===m.peer))return;
   const correct=norm(d.answer)===norm(q.answer),first=correct&&!state.answers.some(x=>x.correct);
   const points=correct?100+(first?50:0):0;
   p.score+=points;state.answers.push({id:m.peer,correct,points});
   state.notice=p.name+(correct?" got it! +"+points+" points":" answered — no points this round.");
   if(state.answers.length>=state.players.length){state.phase="reveal";state.advanceAt=Date.now()+3500}
   emitState();render();
  };
  const renderStandings=()=>{
   const box=E("div","box");box.append(E("b","","🏆 Live standings"));
   const ordered=[...(state?.players||[])].sort((a,b)=>b.score-a.score||a.name.localeCompare(b.name));
   ordered.forEach((p,i)=>{const row=E("div","lb-row"+(p.id===me()?" me":""));
    row.append(E("span","",(i<3?["🥇","🥈","🥉"][i]:(i+1)+".")+" "+p.av+" "+p.name),E("b","",p.score+" pts"));box.append(row)});
   return box;
  };
  const makePrompt=q=>{
   const box=E("div","box competition-prompt");
   box.append(E("div","mu",q.title+" · Round "+(state.round+1)+" of 6"),E("h3","",q.prompt));
   if(q.type==="word")box.append(E("p","competition-clue","💡 "+q.clue));
   else if(q.type==="movie")box.append(E("div","big",MOVIE_EXTRA[q.id]?.[0]||"🎬"));
   else if(q.type==="flag"&&GD.flag[q.id])box.append(svgF(GD.flag[q.id].s,200));
   else if(["logo","foot","anime"].includes(q.type)&&GD[q.type][q.id]){
    const clue=GD[q.type][q.id].c[q.cue]?.[li()]||GD[q.type][q.id].c[q.cue]?.[0]||"";
    box.append(E("p","competition-clue","🧩 "+clue));
   }
   return box;
  };
  const submit=answer=>{if(!state||state.phase!=="question")return;r.emit("compAnswer",{round:state.round,answer})};
  function render(){
   if(!M.isConnected)return;
   M.textContent="";
   M.append(back(),E("h2","","🏆 Quiz Competition"),E("p","mu","Six mixed rounds · 100 points for a correct answer · +50 first-correct bonus."));
   M.append(statusBar);
   countdownNode=null;
   if(!state||state.phase==="lobby"){
    const roster=E("div","box");roster.append(E("b","","Players in this room"));
    players().forEach(p=>roster.append(E("div","lb-row","👤 "+p.av+" "+p.name)));
    roster.append(E("p","mu",players().length<2?"Share the room link and wait for at least one more player.":"The host can start when everyone is ready."));
    M.append(roster);
    if(isHost()){const b=E("button","p","Start 6-round competition");b.disabled=players().length<2;b.onclick=start;M.append(b)}
    return;
   }
   const q=state.rounds[state.round];
   if(state.phase==="done"){
    const hero=E("div","hero");hero.append(E("h2","","🏁 Competition complete!"));M.append(hero);
    const result=E("div","box");result.append(E("b","","Final ranking"));
    [...state.players].sort((a,b)=>b.score-a.score||a.name.localeCompare(b.name)).forEach((p,i)=>{
     const row=E("div","lb-row"+(p.id===me()?" me":""));
     row.append(E("span","",(i<3?["🥇","🥈","🥉"][i]:(i+1)+".")+" "+p.av+" "+p.name),E("b","",p.score+" pts"));result.append(row);
    });
    const top=Math.max(...state.players.map(p=>p.score));
    result.append(E("p","msg",state.players.filter(p=>p.score===top).length>1?"It’s a tie at the top!":"🏆 "+state.players.find(p=>p.score===top)?.name+" wins!"));
    M.append(result);if(isHost()){const again=E("button","p","Play another competition");again.onclick=()=>{state=null;render()};M.append(again)}
    return;
   }
   M.append(makePrompt(q));
   if(state.phase==="question"){
    const seconds=Math.max(0,Math.ceil((state.deadline-Date.now())/1000));
    countdownNode=E("div","chip","⏱️ "+seconds+" seconds left");M.append(countdownNode);
    const already=state.answers.some(x=>x.id===me());
    if(!state.players.some(x=>x.id===me()))M.append(E("p","msg","You joined after this competition started; you can watch the standings."));
    else if(already)M.append(E("p","msg","✅ Answer submitted — wait for the round to finish."));
    else{
     if(q.type==="word"){
      const row=E("div","row"),input=E("input"),button=E("button","p","Submit answer");
      input.placeholder="Your five-letter word";input.maxLength=20;
      const send=()=>{if(input.value.trim()){submit(input.value);input.disabled=true;button.disabled=true}};
      button.onclick=send;input.onkeydown=e=>{if(e.key==="Enter")send()};row.append(input,button);M.append(row);
     }else{
      const choices=E("div","opts");
      q.choices.forEach(choice=>{const b=E("button","",choice);b.onclick=()=>{submit(choice);[...choices.children].forEach(x=>x.disabled=true)};choices.append(b)});
      M.append(choices);
     }
    }
   }else{
    M.append(E("p","msg","✅ Answer: "+q.answer),E("p","msg",state.notice));
    if(isHost()){const next=E("button","p",state.round===5?"Show final ranking":"Next round");next.onclick=advance;M.append(next)}
   }
   M.append(renderStandings());
  }
  const offState=r.on("compState",m=>{if(m.peer===hostId&&m.data&&["question","reveal","done","lobby"].includes(m.data.phase)){state=m.data;render()}});
  const offAnswer=r.on("compAnswer",onAnswer);
  const offPeers=r.onPeers(()=>{
   const leader=sorted(r)[0]?.peer;
   if(leader&&leader!==hostId){hostId=leader;if(isHost()&&state){state.notice="Host reconnected — the competition continues.";emitState()}}
   if(isHost()&&state&&state.phase!=="lobby")emitState();
   render();
  });
  const timer=setInterval(()=>{
   if(!state)return;
   if(isHost()&&state.phase==="question"&&Date.now()>=state.deadline)reveal("⏰ Time is up!");
   else if(isHost()&&state.phase==="reveal"&&Date.now()>=state.advanceAt)advance();
   else if(state.phase==="question"&&countdownNode)countdownNode.textContent="⏱️ "+Math.max(0,Math.ceil((state.deadline-Date.now())/1000))+" seconds left";
  },1000);
  cleanup=()=>{clearInterval(timer);offState();offAnswer();offPeers();r.leave()};
  render();
 }).catch(e=>M.append(E("p","err","Could not open competition: "+String(e&&e.message||e))));
}

/* ---------- ROOMS ---------- */
const MqttPool=(()=>{
 const BROKERS=["wss://broker.emqx.io:8084/mqtt","wss://broker.hivemq.com:8884/mqtt","wss://test.mosquitto.org:8081/mqtt"];
 const PREFIX="ghub_v1_room_9f3a/",te=new TextEncoder(),td=new TextDecoder();
 const cid="gh_"+Math.random().toString(36).slice(2,12);
 const subs=new Map(),pending=new Map(),outQ=new Map(),readyFns=new Map(),stListeners=new Set();
 let ws=null,wsReady=false,bIdx=0,pid=1,pingTm=0,connTm=0,retryTm=0,backoff=1500,rx=new Uint8Array(0),state="idle";
 const setState=s=>{if(state==s)return;state=s;stListeners.forEach(fn=>{try{fn(s)}catch(e){}})};
 const encLen=n=>{const o=[];do{let d=n&127;n>>>=7;if(n>0)d|=128;o.push(d)}while(n>0);return o};
 const encStr=s=>{const b=te.encode(s);return[b.length>>8,b.length&255,...b]};
 const pkt=(h,b)=>{const l=encLen(b.length),o=new Uint8Array(1+l.length+b.length);o[0]=h;o.set(l,1);o.set(b,1+l.length);return o};
 const connectPkt=id=>pkt(0x10,[0,4,77,81,84,84,4,2,0,30,...encStr(id)]);
 const subPkt=(i,t)=>pkt(0x82,[i>>8,i&255,...encStr(t),0]);
 const unsubPkt=(i,t)=>pkt(0xA2,[i>>8,i&255,...encStr(t)]);
 const pubPkt=(t,s)=>{const tb=encStr(t),pb=te.encode(s),l=encLen(tb.length+pb.length),o=new Uint8Array(1+l.length+tb.length+pb.length);o[0]=0x30;o.set(l,1);o.set(tb,1+l.length);o.set(pb,1+l.length+tb.length);return o};
 const sendRaw=u8=>{if(ws&&ws.readyState===1)try{ws.send(u8);return true}catch(e){}return false};
 const flushTopic=t=>{const q=outQ.get(t);if(!q||!q.length)return;outQ.delete(t);q.forEach(m=>sendRaw(pubPkt(t,m)))};
 const subTopic=t=>{if(!wsReady)return;const i=pid=(pid%65000)+1;pending.set(i,t);sendRaw(subPkt(i,t))};
 const feed=chunk=>{
  const b=new Uint8Array(rx.length+chunk.byteLength);b.set(rx,0);b.set(new Uint8Array(chunk),rx.length);rx=b;
  while(rx.length>=2){
   const h=rx[0];let mult=1,rem=0,pos=1,x=0;
   while(true){if(pos>=rx.length)return;x=rx[pos++];rem+=(x&127)*mult;if((x&128)===0)break;mult*=128;if(pos>5){try{ws.close()}catch(e){}return}}
   if(rx.length<pos+rem)return;
   const body=rx.subarray(pos,pos+rem);rx=rx.subarray(pos+rem);const type=h>>4;
   if(type===2){if(body[1]===0){clearTimeout(connTm);wsReady=true;bIdx=0;backoff=1500;setState("online");
     clearInterval(pingTm);pingTm=setInterval(()=>sendRaw(new Uint8Array([0xC0,0x00])),20000);
     for(const t of subs.keys())subTopic(t)}else{try{ws.close()}catch(e){}}}
   else if(type===3){const qos=(h>>1)&3,tl=(body[0]<<8)|body[1];let off=2+tl;const t=td.decode(body.subarray(2,off));if(qos>0)off+=2;
    const msg=td.decode(body.subarray(off));const s=subs.get(t);if(s)s.forEach(fn=>{try{fn(msg)}catch(e){}})}
   else if(type===9){const i=(body[0]<<8)|body[1],t=pending.get(i);pending.delete(i);
    if(t){const rf=readyFns.get(t);if(rf)rf.forEach(fn=>{try{fn()}catch(e){}});flushTopic(t)}}
  }
 };
 function connect(){
  if(ws||!subs.size)return;
  clearTimeout(retryTm);
  if(typeof WebSocket==="undefined"){setState("local");return}
  if(state!=="online")setState("connecting");
  const url=BROKERS[bIdx];rx=new Uint8Array(0);pending.clear();
  let cur;try{cur=ws=new WebSocket(url,"mqtt");cur.binaryType="arraybuffer"}catch(e){fail();return}
  connTm=setTimeout(()=>{if(ws===cur&&!wsReady){try{cur.close()}catch(e){}fail()}},4000);
  cur.onopen=()=>{if(ws!==cur)return;sendRaw(connectPkt(cid))};
  cur.onmessage=e=>{if(ws===cur&&e.data instanceof ArrayBuffer)feed(e.data)};
  cur.onerror=()=>{};
  cur.onclose=()=>{if(ws!==cur)return;clearTimeout(connTm);clearInterval(pingTm);ws=null;const was=wsReady;wsReady=false;
   if(!subs.size){setState("idle");return}
   if(was){setState("connecting");retryTm=setTimeout(connect,1500)}else fail()};
 }
 function fail(){
  clearTimeout(connTm);clearInterval(pingTm);if(ws){try{ws.close()}catch(e){}ws=null}wsReady=false;
  bIdx++;if(bIdx<BROKERS.length){connect();return}
  bIdx=0;if(!subs.size){setState("idle");return}
  setState("local");retryTm=setTimeout(connect,backoff);backoff=Math.min(15000,backoff*2);
 }
 if(typeof window!=="undefined")window.addEventListener("online",()=>{if(subs.size&&!wsReady&&!ws){bIdx=0;backoff=1500;connect()}});
 return{
  prefix:PREFIX,
  status:()=>state,
  onStatus:fn=>{stListeners.add(fn);return()=>stListeners.delete(fn)},
  subscribe(topic,onMsg,onReady){
   let s=subs.get(topic);const first=!s;if(!s){s=new Set();subs.set(topic,s)}s.add(onMsg);
   if(onReady){let rf=readyFns.get(topic);if(!rf){rf=new Set();readyFns.set(topic,rf)}rf.add(onReady)}
   if(first){if(wsReady)subTopic(topic);else connect()}else if(wsReady&&onReady)onReady();
   return()=>{const ss=subs.get(topic);if(ss){ss.delete(onMsg);if(!ss.size){subs.delete(topic);outQ.delete(topic);if(wsReady){const i=pid=(pid%65000)+1;sendRaw(unsubPkt(i,topic))}}}
    const rf=readyFns.get(topic);if(rf&&onReady){rf.delete(onReady);if(!rf.size)readyFns.delete(topic)}
    if(!subs.size){clearTimeout(retryTm);clearTimeout(connTm);clearInterval(pingTm);if(ws){sendRaw(new Uint8Array([0xE0,0x00]));try{ws.close()}catch(e){}ws=null}wsReady=false;setState("idle")}}
  },
  publish(topic,msg,queue){
   if(wsReady)return sendRaw(pubPkt(topic,msg));
   if(queue&&(state==="connecting"||state==="idle")){let q=outQ.get(topic);if(!q){q=[];outQ.set(topic,q)}if(q.length<25)q.push(msg)}
   return false
  }
 }
})();

const BrowserRoomService={
 async join(roomId){
  const cleanId=String(roomId).replace(/[^a-zA-Z0-9_-]/g,"_");
  const topic=MqttPool.prefix+cleanId,bcName="ghub_v1_"+cleanId,lsKey="ghub_v1_sig_"+cleanId;
  const myId="p_"+Math.random().toString(36).slice(2,10)+"_"+Math.random().toString(36).slice(2,6);
  const joinedAt=Date.now();
  let myPres={},seq=0,left=false;
  const peersMap=new Map(),evMap=new Map(),peerFns=new Set(),stFns=new Set(),seen=new Set(),seenQ=[];
  peersMap.set(myId,{peer:myId,isMe:true,kind:"user",presence:myPres,joinedAt,lastSeen:Infinity});
  const nextMid=()=>myId+"_"+(++seq);
  const peersArr=()=>[...peersMap.values()];
  const notifyPeers=()=>{const arr=peersArr();peerFns.forEach(fn=>{try{fn(arr)}catch(e){}})};
  let bc=null;try{if(typeof BroadcastChannel!=="undefined")bc=new BroadcastChannel(bcName)}catch(e){}
  const sendPkt=(pkt,queue)=>{
   const raw=JSON.stringify(pkt);
   if(bc)try{bc.postMessage(pkt)}catch(e){}
   try{localStorage.setItem(lsKey,raw)}catch(e){}
   MqttPool.publish(topic,raw,queue);
  };
  const onPkt=pkt=>{
   if(left||!pkt||pkt.v!==1||typeof pkt.peer!=="string"||typeof pkt.mid!=="string"||pkt.peer===myId)return;
   if(seen.has(pkt.mid))return;
   seen.add(pkt.mid);seenQ.push(pkt.mid);if(seenQ.length>500)seen.delete(seenQ.shift());
   if(pkt.kind==="leave"){if(peersMap.delete(pkt.peer))notifyPeers();return}
   if(pkt.kind==="hello"||pkt.kind==="pres"){
    const prev=peersMap.get(pkt.peer),np=pkt.presence||prev?.presence||{},nj=typeof pkt.joinedAt==="number"?pkt.joinedAt:(prev?.joinedAt||Date.now());
    const ch=!prev||JSON.stringify(prev.presence)!==JSON.stringify(np)||prev.joinedAt!==nj;
    peersMap.set(pkt.peer,{peer:pkt.peer,isMe:false,kind:"user",presence:np,joinedAt:nj,lastSeen:Date.now()});
    if(ch)notifyPeers();
    if(pkt.kind==="hello")sendPkt({v:1,kind:"pres",peer:myId,presence:myPres,joinedAt,mid:nextMid()},false);
   }else if(pkt.kind==="ev"){
    const cur=peersMap.get(pkt.peer);
    if(cur)cur.lastSeen=Date.now();
    else if(pkt.pres){peersMap.set(pkt.peer,{peer:pkt.peer,isMe:false,kind:"user",presence:pkt.pres,joinedAt:pkt.joinedAt||Date.now(),lastSeen:Date.now()});notifyPeers()}
    const fns=evMap.get(pkt.ev);if(fns)fns.forEach(fn=>{try{fn({data:pkt.data,peer:pkt.peer})}catch(e){}});
   }
  };
  const onRaw=raw=>{try{onPkt(typeof raw==="string"?JSON.parse(raw):raw)}catch(e){}};
  if(bc)bc.onmessage=e=>onRaw(e.data);
  const onStorage=e=>{if(e.key===lsKey&&e.newValue)onRaw(e.newValue)};
  if(typeof window!=="undefined")window.addEventListener("storage",onStorage);
  const sendHello=()=>sendPkt({v:1,kind:"hello",peer:myId,presence:myPres,joinedAt,mid:nextMid()},false);
  const offMqtt=MqttPool.subscribe(topic,onRaw,sendHello);
  const offSt=MqttPool.onStatus(s=>stFns.forEach(fn=>{try{fn(s)}catch(e){}}));
  const hb=setInterval(()=>{
   if(left)return;
   sendPkt({v:1,kind:"pres",peer:myId,presence:myPres,joinedAt,mid:nextMid()},false);
   const now=Date.now();let rm=false;
   for(const[k,p]of peersMap)if(!p.isMe&&now-p.lastSeen>13000){peersMap.delete(k);rm=true}
   if(rm)notifyPeers();
  },4000);
  const sendLeave=()=>{if(!left){left=true;sendPkt({v:1,kind:"leave",peer:myId,mid:nextMid()},false)}};
  const onUnload=()=>sendLeave();
  if(typeof window!=="undefined")window.addEventListener("pagehide",onUnload);
  sendHello();
  return{
   peers:peersArr,
   presence(p){myPres=p||{};const me=peersMap.get(myId);if(me)me.presence=myPres;notifyPeers();sendPkt({v:1,kind:"pres",peer:myId,presence:myPres,joinedAt,mid:nextMid()},false)},
   emit(ev,data){if(left)return;const fns=evMap.get(ev);if(fns)fns.forEach(fn=>{try{fn({data,peer:myId})}catch(e){}});sendPkt({v:1,kind:"ev",peer:myId,ev,data,pres:myPres,joinedAt,mid:nextMid()},true)},
   on(ev,fn){let s=evMap.get(ev);if(!s){s=new Set();evMap.set(ev,s)}s.add(fn);return()=>s.delete(fn)},
   onPeers(fn){peerFns.add(fn);return()=>peerFns.delete(fn)},
   status:()=>MqttPool.status(),
   onStatus:fn=>{stFns.add(fn);return()=>stFns.delete(fn)},
   leave(){sendLeave();clearInterval(hb);offMqtt();offSt();if(bc)try{bc.close()}catch(e){}if(typeof window!=="undefined"){window.removeEventListener("storage",onStorage);window.removeEventListener("pagehide",onUnload)}evMap.clear();peerFns.clear();stFns.clear()}
  }
 }
};
function roomBar(game,code,r){
 const bar=E("div","row"),st=E("span","chip"),isWeb=location.protocol=="http:"||location.protocol=="https:",cp=E("button","",isWeb?"Copy link":"Room code");
 const upd=()=>{const s=r.status();st.textContent=s=="online"?"🟢 "+tr("Online"):s=="local"?"🟡 "+tr("Local tabs only"):"🔄 "+tr("Connecting…")};
 upd();if(r.onStatus)r.onStatus(upd);
 cp.onclick=()=>{const txt=isWeb?location.href.split("#")[0]+"#room="+game+"-"+code:code,lbl=tr(isWeb?"Copy link":"Room code");
  const done=()=>{cp.textContent="✅ "+tr("Copied!");setTimeout(()=>{cp.textContent=lbl},1600)};
  if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(txt).then(done).catch(()=>{prompt(tr("Room code"),txt)});
  else prompt(tr("Room code"),txt)};
 bar.append(st,cp);return bar;
}
function lobby(game,title,start){clr();
 M.append(back(),E("h2","",tr(title)+" · "+tr("Online")),E("p","mu","Create a room and share the code, or enter a friend’s code."));
 const r=E("div","row"),inp=E("input"),j=E("button","p","Join"),c=E("button","","Create room"),er=E("div","err");
 inp.placeholder=tr("Room code");inp.maxLength=6;r.append(inp,j,c);M.append(r,er);
 if(game=="chess"){const local=E("button","","👥 Play locally");local.onclick=()=>chess();const lr=E("div","row");lr.append(local);M.append(lr)}
 const go=code=>{code=code.trim().toUpperCase().replace(/[^A-Z0-9]/g,"");if(!code){er.textContent=tr("Enter a room code");inp.focus();return}er.textContent="";start(code)};
 j.onclick=()=>go(inp.value);c.onclick=()=>go(String(1000+Math.random()*9000|0));inp.onkeydown=e=>{if(e.key=="Enter")j.onclick()};
 if(AU){const f=E("div","box");f.append(E("b","","👥 Invite a friend"));const fl=E("div","fl");fl.dataset.game=game;let pc=String(1000+Math.random()*9000|0);fl.code=()=>pc;fl.go=go;f.append(fl);M.append(f);fillFriends(fl)}}
async function room(game,code){
 try{const r=await BrowserRoomService.join(game+"-"+code);
  r.presence({name:nm(),av:S.av});return r
 }catch(e){M.append(E("p","err","Could not join room: "+String(e&&e.message||e)));return null}}
const sorted=r=>[...r.peers()].filter(p=>p.presence&&p.presence.name&&p.kind!="agent").sort((a,b)=>(a.joinedAt||0)-(b.joinedAt||0)||(a.peer<b.peer?-1:a.peer>b.peer?1:0));

/* ---------- XO ---------- */
function xo(){clr();M.append(back(),E("h2","","XO"));
 const a=E("button","p","🤖 Play vs computer"),b=E("button","","👥 Play with a friend (online)");
 a.onclick=xoAI;b.onclick=()=>lobby("xo","XO",xoOnline);M.append(E("div","row"));M.lastChild.append(a,b)}
const LN=[[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];
const winLine=b=>{for(const l of LN)if(b[l[0]]&&b[l[0]]==b[l[1]]&&b[l[0]]==b[l[2]])return l;return null};
const winner=b=>{const l=winLine(b);if(l)return b[l[0]];return b.every(Boolean)?"draw":null};
function board(b,click){const wl=winLine(b)||[],d=E("div","xo");b.forEach((v,i)=>{const x=E("button",wl.includes(i)?"win":"",v);x.onclick=()=>click(i);d.append(x)});return d}
function best(b,p){const w=winner(b);if(w)return{s:w=="O"?1:w=="X"?-1:0};let r=null;
 b.forEach((v,i)=>{if(v)return;b[i]=p;const s=best(b,p=="O"?"X":"O").s;b[i]="";if(!r||(p=="O"?s>r.s:s<r.s))r={s,i}});return r}
 function xoAI(){clr();M.append(back(),E("h2","","XO vs Computer"),E("p","mu","You are X."));
 let b=Array(9).fill(""),box=E("div"),msg=E("div","msg");M.append(box,msg);
 const draw=()=>{box.textContent="";const w=winner(b);
  box.append(board(b,i=>{if(b[i]||winner(b))return;b[i]="X";SFX.play("move");if(!winner(b)){const m=best(b,"O");if(Math.random()<.2){b[pick(b.map((v,k)=>v?-1:k).filter(k=>k>=0))]="O"}else b[m.i]="O"}draw()}));
  const w2=winner(b);if(w2){msg.textContent=w2=="draw"?"It’s a draw!":w2=="X"?"🎉 You win!":"Computer wins";if(w2=="X")win("XO");else if(w2=="O")SFX.play("bad");const r=E("button","p","Again");r.onclick=xoAI;msg.append(" ",r)}else msg.textContent=""};
 draw()}
async function xoOnline(code){clr();let dead=false;cleanup=()=>{dead=true};M.append(back(),E("h2","","XO · Room "+code));
 const r=await room("xo",code);if(!r||dead){if(r)try{r.leave()}catch(e){}return}
 let paid=0,b=Array(9).fill(""),turn="X",players=null;const top=E("div","pl"),box=E("div"),msg=E("div","msg");M.append(roomBar("xo",code,r),top,box,msg);
 const me=()=>r.peers().find(p=>p.isMe)?.peer;
 const active=()=>players&&players.length===2?players:sorted(r).slice(0,2).map(p=>p.peer);
 const idx=p=>active().indexOf(p),mine=()=>["X","O"][idx(me())];
 const draw=()=>{const ps=sorted(r);if(!players&&ps.length>=2)players=ps.slice(0,2).map(p=>p.peer);
  top.textContent="";ps.forEach(p=>{const k=idx(p.peer);top.append(E("span","chip",(k>=0&&k<2?"XO"[k]+" · ":"👀 ")+p.presence.av+" "+p.presence.name+(p.isMe?" (you)":"")))});
  box.textContent="";box.append(board(b,i=>{if(!b[i]&&!winner(b)&&mine()==turn&&active().length>=2)r.emit("g",{t:"mv",i})}));
  const w=winner(b);msg.textContent=active().length<2?"Waiting for a friend… share code "+code:w?(w=="draw"?"Draw!":w+" wins!"):"Turn: "+turn+(mine()==turn?" (you)":"");
  if(w&&w==mine()&&!paid){paid=1;win("XO")}
  if(w){const n=E("button","p","Rematch");n.onclick=()=>r.emit("g",{t:"rs"});msg.append(" ",n)}};
 const offG=r.on("g",m=>{const d=m.data||{};if(d.t=="rs"){b=Array(9).fill("");turn="X";paid=0;const ps=sorted(r);players=ps.length>=2?ps.slice(0,2).map(p=>p.peer):null}
  else if(d.t=="sync"){if(Array.isArray(d.b)&&d.b.length==9){b=d.b;turn=d.turn||"X";if(Array.isArray(d.players))players=d.players}}
  else if(d.t=="mv"){if(!players){const ps=sorted(r);if(ps.length>=2)players=ps.slice(0,2).map(p=>p.peer)}if(["X","O"][idx(m.peer)]==turn&&!b[d.i]&&!winner(b)){b[d.i]=turn;turn=turn=="X"?"O":"X";SFX.play("move")}}draw()});
 let prevP=new Set(sorted(r).map(p=>p.peer));
 const offP=r.onPeers(()=>{const cur=sorted(r);
  if(cur.some(p=>!prevP.has(p.peer))&&(b.some(Boolean)||players)&&active()[0]==me())r.emit("g",{t:"sync",b,turn,players});
  prevP=new Set(cur.map(p=>p.peer));
  if(players&&!b.some(Boolean)&&players.some(id=>!cur.some(p=>p.peer==id)))players=cur.length>=2?cur.slice(0,2).map(p=>p.peer):null;
  draw()});
 cleanup=()=>{dead=true;try{offG&&offG();offP();r.leave()}catch(e){}};draw()}

/* ---------- MAFIA ---------- */
async function mafia(code){clr();let dead=false;cleanup=()=>{dead=true};M.append(back(),E("h2","","Mafia · Room "+code));
 const r=await room("mafia",code);if(!r||dead){if(r)try{r.leave()}catch(e){}return}
 let pd="",my="",myResult="",myPartners=[],acted="",st={phase:"lobby",host:"",alive:[],names:{},day:0,msg:"",winner:"",roles:null};
 const H={roles:{},killVotes:{},save:null,inspect:null,votes:{},acted:{}};
 const meP=()=>r.peers().find(p=>p.isMe),me=()=>meP()?.peer,host=()=>st.host||sorted(r)[0]?.peer,isHost=()=>host()==me();
 const nmOf=p=>st.names[p]||r.peers().find(x=>x.peer==p)?.presence?.name||"Player";
 const top=E("div","pl"),info=E("div","box"),act=E("div"),log=E("p","msg");M.append(roomBar("mafia",code,r),top,info,act,log);
 const say=d=>r.emit("g",d),pub=()=>say({t:"st",st}),alive=p=>st.alive.includes(p);
 function check(){const al=st.alive,mf=al.filter(p=>H.roles[p]=="mafia").length;
  if(!mf)return"Villagers";if(mf>=al.length-mf)return"Mafia";return""}
 function begin(){const ps=sorted(r).map(p=>p.peer);if(ps.length!=7)return;const o=shuf(ps),roles=["mafia","mafia","detective","doctor","villager","villager","villager"];
  H.roles={};o.forEach((p,i)=>H.roles[p]=roles[i]);H.killVotes={};H.save=null;H.inspect=null;H.votes={};H.acted={};
  myResult="";pd="";st={phase:"night",host:me(),alive:ps,names:Object.fromEntries(ps.map(p=>[p,nmOf(p)])),day:1,msg:"Night 1 falls. The town sleeps…",winner:"",roles:null};
  Object.entries(H.roles).forEach(([p,ro],k)=>{const partners=ro=="mafia"?Object.keys(H.roles).filter(x=>x!=p&&H.roles[x]=="mafia"):[];setTimeout(()=>say({t:"role",to:p,role:ro,partners}),k*80)});
  setTimeout(pub,ps.length*80+100)}
 function end(w){st.phase="over";st.winner=w;st.roles=H.roles;pub()}
 function night(){if(st.phase!="night")return;
  const nightRoles=st.alive.filter(p=>["mafia","doctor","detective"].includes(H.roles[p]));
  if(nightRoles.some(p=>!H.acted[p]))return;
  const counts={};Object.entries(H.killVotes).forEach(([p,v])=>{if(alive(p)&&H.roles[p]=="mafia"&&alive(v)&&H.roles[v]!="mafia")counts[v]=(counts[v]||0)+1});
  const max=Math.max(0,...Object.values(counts)),targets=Object.keys(counts).filter(p=>counts[p]==max&&max>0),victim=targets.length==1?targets[0]:null;
  if(victim&&victim!=H.save){st.alive=st.alive.filter(p=>p!=victim);st.msg="☠️ "+nmOf(victim)+" was killed in the night."}
  else st.msg=victim?"🛡️ Nobody died tonight — the doctor saved someone!":"🌙 The Mafia could not agree. Nobody died tonight.";
  const detective=nightRoles.find(p=>H.roles[p]=="detective");
  if(detective&&alive(detective)&&H.inspect&&alive(H.inspect))say({t:"investigation",to:detective,target:nmOf(H.inspect),isMafia:H.roles[H.inspect]=="mafia"});
  const w=check();if(w)return end(w);st.phase="day";H.votes={};H.acted={};pub()}
 function dayEnd(){if(st.phase!="day"||Object.keys(H.votes).length<st.alive.length)return;
  const counts={};Object.values(H.votes).forEach(v=>counts[v]=(counts[v]||0)+1);
  const max=Math.max(0,...Object.values(counts)),targets=Object.keys(counts).filter(p=>counts[p]==max&&max>0);
  if(targets.length==1&&max>st.alive.length/2){const out=targets[0];st.alive=st.alive.filter(p=>p!=out);st.msg="🗳️ "+nmOf(out)+" was voted out. They were "+H.roles[out]+"."}
  else st.msg=targets.length>1?"🗳️ Tie — nobody was voted out.":"🗳️ No majority — nobody was voted out.";
  const w=check();if(w)return end(w);st.phase="night";st.day++;st.msg+=" Night "+st.day+" falls…";H.killVotes={};H.save=null;H.inspect=null;H.acted={};pub()}
 const offG=r.on("g",m=>{const d=m.data||{};
  if(d.t=="st"&&m.peer==host()){if(d.st.phase=="night"&&d.st.day!=st.day)myResult="";st=d.st;draw()}
  else if(d.t=="role"&&d.to==me()&&m.peer==host()){my=d.role;myPartners=Array.isArray(d.partners)?d.partners:[];acted="";draw()}
  else if(d.t=="investigation"&&d.to==me()&&m.peer==host()){myResult=d.target+" is "+(d.isMafia?"Mafia":"not Mafia")+".";draw()}
  else if(d.t=="act"&&isHost()&&alive(m.peer)&&!H.acted[m.peer]){
   const ro=H.roles[m.peer],target=d.to;
   if(st.phase=="night"&&d.k=="kill"&&ro=="mafia"&&alive(target)&&H.roles[target]!="mafia"){H.killVotes[m.peer]=target;H.acted[m.peer]=true;night()}
   else if(st.phase=="night"&&d.k=="save"&&ro=="doctor"&&alive(target)){H.save=target;H.acted[m.peer]=true;night()}
   else if(st.phase=="night"&&d.k=="inspect"&&ro=="detective"&&alive(target)&&target!=m.peer){H.inspect=target;H.acted[m.peer]=true;night()}
   else if(st.phase=="day"&&d.k=="vote"&&alive(target)&&target!=m.peer){H.votes[m.peer]=target;H.acted[m.peer]=true;dayEnd()}
  }});
 function draw(){top.textContent="";const ps=st.phase=="lobby"?sorted(r).map(p=>p.peer):st.names&&Object.keys(st.names);
  ps.forEach(p=>{const x=r.peers().find(y=>y.peer==p),c=E("span","chip"+(st.phase!="lobby"&&!alive(p)?" dead":""),(x?.presence?.av||"👤")+" "+nmOf(p)+(p==me()?" (you)":""));top.append(c)});
  info.textContent="";act.textContent="";const key=st.phase+st.day;if(acted!=key&&!(st.phase=="night"||st.phase=="day"))acted="";
  log.textContent="";
  if(st.phase=="lobby"){const count=sorted(r).length;info.append(E("b","","Lobby"),E("p","mu","Exactly 7 players required: 2 Mafia, 1 Detective, 1 Doctor, and 3 Villagers. Share code "+code+"."));
   info.append(E("p","msg","Players in room: "+count+"/7"));
   if(isHost()){const b=E("button","p","Start game");b.disabled=count!=7;b.onclick=begin;act.append(b)}else act.append(E("p","msg","Waiting for the host to start…"))}
  else{const ro=my?{mafia:"🔪 Mafia — agree with your partner on one victim each night",doctor:"🩺 Doctor — protect one player each night",detective:"🕵️ Detective — investigate one player each night",villager:"🏘️ Villager — find and vote out the Mafia"}[my]:"👀 Spectating";
   info.append(E("b","",ro),E("p","",st.msg||""));
   if(my=="mafia"&&myPartners.length)info.append(E("p","mu","Your Mafia partner: "+myPartners.map(nmOf).join(", ")));
   if(myResult)info.append(E("p","msg","🔎 "+myResult));
   if(st.phase=="over"){info.append(E("h2","",st.winner+" win! 🎉"),E("div","mu",Object.entries(st.roles).map(([p,x])=>nmOf(p)+": "+x).join(" · ")));
    if(my&&pd!=st.msg+st.day){pd=st.msg+st.day;if((st.winner=="Mafia")==(my=="mafia"))win("Mafia")}if(isHost()){const b=E("button","p","Play again");b.onclick=begin;act.append(b)}}
   else if(my&&alive(me())){const chooser=(label,k,list)=>{act.append(E("p","",label));const d=E("div","opts");
     if(acted==key){act.append(E("p","msg","Done — waiting for others…"));return}
     list.forEach(p=>{const b=E("button","",nmOf(p));b.onclick=()=>{acted=key;say({t:"act",k,to:p});draw()};d.append(b)});act.append(d)};
    const al=st.alive;
    if(st.phase=="night"){
     if(my=="mafia")chooser("Vote with your Mafia partner on one victim:","kill",al.filter(p=>p!=me()&&!myPartners.includes(p)));
     else if(my=="doctor")chooser("Choose one player to protect:","save",al);
     else if(my=="detective")chooser("Choose one player to investigate:","inspect",al.filter(p=>p!=me()));
     else act.append(E("p","msg","😴 You sleep through the night…"))}
    else chooser("Vote to eliminate one player:","vote",al.filter(p=>p!=me()))}
   else act.append(E("p","msg","You’re out — watch the rest unfold."))}}
 let prevP=new Set(sorted(r).map(p=>p.peer));
 const off=r.onPeers(()=>{const cur=sorted(r);
  if(isHost()&&st.phase!="lobby"){
   if(cur.some(p=>!prevP.has(p.peer)))pub();
   if(st.phase=="night"||st.phase=="day"){const live=new Set(cur.map(p=>p.peer)),gone=st.alive.filter(p=>!live.has(p));
    if(gone.length){st.alive=st.alive.filter(p=>live.has(p));gone.forEach(p=>{delete H.votes[p];delete H.killVotes[p];delete H.acted[p];st.msg=(st.msg?st.msg+" · ":"")+"🚪 "+nmOf(p)+" "+tr("left the game")});
     const w=check();if(w)end(w);else if(st.phase=="night")night();else dayEnd();pub()}}
  }
  prevP=new Set(cur.map(p=>p.peer));draw()});
 cleanup=()=>{dead=true;try{offG&&offG();off();r.leave()}catch(e){}};draw()}

/* ---------- HANGMAN ---------- */
function hang(){clr();
 const W="javascript rainbow elephant mountain chocolate guitar pyramid volcano butterfly umbrella dolphin library keyboard galaxy treasure sandwich penguin bicycle desert island".split(" "),t=pick(W),ok=new Set(),bad=[];let over=false;
 const art=E("div","big"),wd=E("div","big"),kb=E("div","kb"),msg=E("div","msg");wd.style.cssText="font-size:30px;letter-spacing:6px;font-family:monospace";
 M.append(back(),E("h2","","Hangman"),art,wd,msg,kb);
 function g(k){if(over||!/^[a-z]$/.test(k)||ok.has(k)||bad.includes(k))return;if(t.includes(k)){ok.add(k);SFX.play("ok")}else{bad.push(k);SFX.play("bad")}draw()}
 function draw(){art.textContent=["😀","🙂","😐","😟","😨","😱","💀"][bad.length];wd.textContent=[...t].map(c=>ok.has(c)?c:"_").join(" ");
  const won=[...t].every(c=>ok.has(c));if(won&&!over){over=true;win("Hangman")}if(bad.length>=6)over=true;
  msg.textContent=won?"🎉 You got it!":bad.length>=6?"The word was "+t:"Wrong: "+bad.join(" ")+" ("+(6-bad.length)+" left)";kb.textContent="";
  if(over){const b=E("button","p","Play again");b.onclick=hang;kb.append(b);return}
  ["qwertyuiop","asdfghjkl","zxcvbnm"].forEach(r=>{const d=E("div");[...r].forEach(k=>{const b=E("button","",k);b.disabled=ok.has(k)||bad.includes(k);b.onclick=()=>g(k);d.append(b)});kb.append(d)})}
 onkey=e=>g(e.key.toLowerCase());draw()}

/* ---------- MEMORY ---------- */
function memory(){clr();
 const f=["🍎","🍌","🍇","🍒","🍉","🥝","🍍","🥑"],c=shuf([...f,...f]);let open=[],done=new Set(),mv=0,lock=false;
 const g=E("div"),msg=E("div","msg");g.style.cssText="display:grid;grid-template-columns:repeat(4,1fr);gap:8px;max-width:360px;margin:14px auto";
 M.append(back(),E("h2","","Memory Match"),msg,g);
 function draw(){g.textContent="";c.forEach((v,i)=>{const b=E("button","",open.includes(i)||done.has(i)?v:"❓");b.style.cssText="height:76px;font-size:32px;padding:0";if(done.has(i))b.disabled=true;b.onclick=()=>flip(i);g.append(b)});msg.textContent=done.size==16?"🎉 Done in "+mv+" moves!":"Moves: "+mv}
 function flip(i){if(lock||open.includes(i))return;open.push(i);SFX.play("move");
  if(open.length==2){mv++;const[a,b]=open;
   if(c[a]==c[b]){done.add(a);done.add(b);open=[];SFX.play("ok");if(done.size==16){win("Memory Match");draw();const r=E("button","p","Play again");r.onclick=memory;msg.append(" ",r);return}}
   else{lock=true;draw();setTimeout(()=>{open=[];lock=false;draw()},800);return}}draw()}
 draw()}

/* ---------- CONNECT 4 ---------- */
function c4(){clr();M.append(back(),E("h2","","Connect 4"));
 const a=E("button","p","🤖 Play vs computer"),b=E("button","","👥 Play with a friend (online)");a.onclick=c4ai;b.onclick=()=>lobby("c4","Connect 4",c4on);
 const r=E("div","row");r.append(a,b);M.append(r)}
const D4=[[0,1],[1,0],[1,1],[1,-1]];
function c4line(b){for(let r=0;r<6;r++)for(let c=0;c<7;c++){const p=b[r*7+c];if(!p)continue;for(const[dr,dc]of D4){const cells=[r*7+c];let k=1;while(k<4){const R=r+dr*k,C=c+dc*k;if(R<0||R>5||C<0||C>6||b[R*7+C]!=p)break;cells.push(R*7+C);k++}if(k==4)return cells}}return null}
function c4w(b){const l=c4line(b);if(l)return b[l[0]];return b.every(Boolean)?"draw":null}
const c4d=(b,c,p)=>{for(let r=5;r>=0;r--)if(!b[r*7+c]){b[r*7+c]=p;return true}return false};
function c4b(b,click){const wl=c4line(b)||[],d=E("div");d.style.cssText="display:grid;grid-template-columns:repeat(7,1fr);gap:5px;max-width:420px;margin:12px auto";
 for(let i=0;i<42;i++){const x=E("button","c4c"+(wl.includes(i)?" win":""),b[i]=="R"?"🔴":b[i]=="Y"?"🟡":"⚪");x.style.cssText="padding:6px;font-size:26px;border-radius:12px";x.onclick=()=>click(i%7);d.append(x)}return d}
function c4ai(){clr();M.append(back(),E("h2","","Connect 4 vs Computer"),E("p","mu","You are 🔴."));
 let b=Array(42).fill("");const box=E("div"),msg=E("div","msg");M.append(box,msg);
 const tr=(c,p)=>{const x=[...b];return c4d(x,c,p)?x:null};
 const ai=()=>{const cs=[0,1,2,3,4,5,6].filter(c=>tr(c,"Y"));for(const p of["Y","R"]){const m=cs.find(c=>c4w(tr(c,p))==p);if(m!=null)return m}return pick(cs.concat([3,3,2,4].filter(c=>cs.includes(c))))};
 const draw=()=>{box.textContent="";box.append(c4b(b,c=>{if(c4w(b)||!c4d(b,c,"R"))return;SFX.play("move");if(!c4w(b))c4d(b,ai(),"Y");draw()}));
  const w=c4w(b);msg.textContent=w?(w=="draw"?"Draw!":w=="R"?"🎉 You win!":"Computer wins"):"";
  if(w){if(w=="R")win("Connect 4");else if(w=="Y")SFX.play("bad");const r=E("button","p","Again");r.onclick=c4ai;msg.append(" ",r)}};draw()}
async function c4on(code){clr();let dead=false;cleanup=()=>{dead=true};M.append(back(),E("h2","","Connect 4 · Room "+code));
 const r=await room("c4",code);if(!r||dead){if(r)try{r.leave()}catch(e){}return}
 let paid=0,b=Array(42).fill(""),turn="R",players=null;const top=E("div","pl"),box=E("div"),msg=E("div","msg");M.append(roomBar("c4",code,r),top,box,msg);
 const me=()=>r.peers().find(p=>p.isMe)?.peer;
 const active=()=>players&&players.length===2?players:sorted(r).slice(0,2).map(p=>p.peer);
 const idx=p=>active().indexOf(p),mine=()=>["R","Y"][idx(me())],ic=p=>p=="R"?"🔴":"🟡";
 const draw=()=>{const ps=sorted(r);if(!players&&ps.length>=2)players=ps.slice(0,2).map(p=>p.peer);
  top.textContent="";ps.forEach(p=>{const k=idx(p.peer);top.append(E("span","chip",(k>=0&&k<2?ic("RY"[k]):"👀")+" "+p.presence.av+" "+p.presence.name+(p.isMe?" (you)":"")))});
  box.textContent="";box.append(c4b(b,c=>{if(!c4w(b)&&mine()==turn&&active().length>=2)r.emit("g",{t:"mv",c})}));
  const w=c4w(b);msg.textContent=active().length<2?"Waiting for a friend… share code "+code:w?(w=="draw"?"Draw!":ic(w)+" wins!"):"Turn: "+ic(turn)+(mine()==turn?" (you)":"");
  if(w&&w==mine()&&!paid){paid=1;win("Connect 4")}
  if(w){const n=E("button","p","Rematch");n.onclick=()=>r.emit("g",{t:"rs"});msg.append(" ",n)}};
 const offG=r.on("g",m=>{const d=m.data||{};if(d.t=="rs"){b=Array(42).fill("");turn="R";paid=0;const ps=sorted(r);players=ps.length>=2?ps.slice(0,2).map(p=>p.peer):null}
  else if(d.t=="sync"){if(Array.isArray(d.b)&&d.b.length==42){b=d.b;turn=d.turn||"R";if(Array.isArray(d.players))players=d.players}}
  else if(d.t=="mv"){if(!players){const ps=sorted(r);if(ps.length>=2)players=ps.slice(0,2).map(p=>p.peer)}if(Number.isInteger(d.c)&&d.c>=0&&d.c<7&&["R","Y"][idx(m.peer)]==turn&&!c4w(b)&&c4d(b,d.c,turn)){turn=turn=="R"?"Y":"R";SFX.play("move")}}draw()});
 let prevP=new Set(sorted(r).map(p=>p.peer));
 const offP=r.onPeers(()=>{const cur=sorted(r);
  if(cur.some(p=>!prevP.has(p.peer))&&(b.some(Boolean)||players)&&active()[0]==me())r.emit("g",{t:"sync",b,turn,players});
  prevP=new Set(cur.map(p=>p.peer));
  if(players&&!b.some(Boolean)&&players.some(id=>!cur.some(p=>p.peer==id)))players=cur.length>=2?cur.slice(0,2).map(p=>p.peer):null;
  draw()});
 cleanup=()=>{dead=true;try{offG&&offG();offP();r.leave()}catch(e){}};draw()}

/* ---------- SNAKE ---------- */
function snake(){clr();
 const N=15,cv=E('canvas');cv.width=cv.height=300;cv.style.cssText='display:block;margin:12px auto;border:2px solid var(--bd);border-radius:14px;background:var(--card);max-width:100%;box-shadow:var(--sh);touch-action:none';
 const msg=E('div','msg'),pad=E('div','row'),topB=E('div','row');pad.style.justifyContent='center';topB.style.justifyContent='center';
 let sn=[[7,7],[6,7],[5,7]],dir=[1,0],nd=[1,0],ap=[11,7],sc=0,dead=false,go=false,paused=false;
 const set=(x,y)=>{if(paused||dead||(x==-dir[0]&&y==-dir[1]))return;nd=[x,y];go=true};
 [['⬅️',-1,0],['⬆️',0,-1],['⬇️',0,1],['➡️',1,0]].forEach(([l,x,y])=>{const b=E('button','',l);b.onclick=()=>set(x,y);pad.append(b)});
 const pb=E('button','','Pause');pb.onclick=()=>{if(dead||!go)return;paused=!paused;pb.textContent=tr(paused?"Resume":"Pause");tick()};
 const rb=E('button','','New game');rb.onclick=snake;topB.append(pb,rb);
 M.append(back(),E('h2','','Snake'),msg,cv,pad,topB);const cx=cv.getContext('2d');
 function tick(){if(dead)return;
  if(go&&!paused){dir=nd;const h=[sn[0][0]+dir[0],sn[0][1]+dir[1]];
   if(h[0]<0||h[1]<0||h[0]>=N||h[1]>=N||sn.some(s=>s[0]==h[0]&&s[1]==h[1])){dead=true;SFX.play("bad");const bs=bestScore('Snake',sc);msg.textContent='Game over · '+tr('Score')+' '+sc+' · '+tr('Best')+' '+bs+' ';if(sc>=10)win('Snake');const b=E('button','p','Again');b.onclick=snake;msg.append(b)}
   else{sn.unshift(h);if(h[0]==ap[0]&&h[1]==ap[1]){sc++;SFX.play("ok");bestScore('Snake',sc);do{ap=[Math.random()*N|0,Math.random()*N|0]}while(sn.some(s=>s[0]==ap[0]&&s[1]==ap[1]))}else sn.pop()}}
  cx.clearRect(0,0,300,300);
  cx.fillStyle='rgba(128,128,140,.14)';for(let x=0;x<N;x++)for(let y=0;y<N;y++)cx.fillRect(x*20+9,y*20+9,2,2);
  cx.fillStyle='#dc4444';cx.beginPath();cx.arc(ap[0]*20+10,ap[1]*20+10,7,0,7);cx.fill();
  sn.forEach((s,i)=>{cx.fillStyle=i===0?'#1b874b':'#22a05b';cx.fillRect(s[0]*20+1,s[1]*20+1,18,18)});
  cx.fillStyle='#fff';cx.fillRect(sn[0][0]*20+5,sn[0][1]*20+5,3,3);cx.fillRect(sn[0][0]*20+12,sn[0][1]*20+5,3,3);
  if(!dead)msg.textContent=paused?tr('Paused'):go?tr('Score')+': '+sc+' · '+tr('Best')+': '+(S.best.Snake||sc)+' (10+)':'Press an arrow key or button to start'}
 const iv=setInterval(tick,130);cleanup=()=>clearInterval(iv);
 let sx,sy;cv.ontouchstart=e=>{sx=e.touches[0].clientX;sy=e.touches[0].clientY};cv.ontouchend=e=>{const dx=e.changedTouches[0].clientX-sx,dy=e.changedTouches[0].clientY-sy;if(Math.max(Math.abs(dx),Math.abs(dy))<18)return;if(Math.abs(dx)>Math.abs(dy))set(dx<0?-1:1,0);else set(0,dy<0?-1:1)};
 onkey=e=>{if(e.key===' '){e.preventDefault();pb.onclick();return}const m={ArrowLeft:[-1,0],a:[-1,0],ArrowUp:[0,-1],w:[0,-1],ArrowDown:[0,1],s:[0,1],ArrowRight:[1,0],d:[1,0]}[e.key];if(m){e.preventDefault();set(...m)}};tick()}

/* ---------- CHESS ---------- */
function chessMenu(){lobby("chess","Chess",chessOnline)}
async function chessOnline(code){clr();let dead=false;cleanup=()=>{dead=true};M.append(back(),E("h2","","Chess · Room "+code));
 const r=await room("chess",code);if(!r||dead){if(r)try{r.leave()}catch(e){}return}
 chess({r,code})}
function chess(roomCtx){
 const online=!!roomCtx,r=online?roomCtx.r:null;
 if(online)M.textContent="";else clr();
 const pieces={r:"♜",n:"♞",b:"♝",q:"♛",k:"♚",p:"♟",R:"♖",N:"♘",B:"♗",Q:"♕",K:"♔",P:"♙"};
 const startBoard=[
  "r","n","b","q","k","b","n","r",
  "p","p","p","p","p","p","p","p",
  "","","","","","","","",
  "","","","","","","","",
  "","","","","","","","",
  "","","","","","","","",
  "P","P","P","P","P","P","P","P",
  "R","N","B","Q","K","B","N","R"
 ];
 let board=[...startBoard],white=true,selected=-1,over=false,result="",castle={K:true,Q:true,k:true,q:true};
 const msg=E("div","msg"),top=E("div","pl"),frame=E("div","chess-frame"),grid=E("div","chessboard"),newb=E("button","p","New game");
 const files=cls=>{const d=E("div","chess-files "+cls);for(const f of "abcdefgh")d.append(E("span","",f));return d};
 const ranks=cls=>{const d=E("div","chess-ranks "+cls);for(const r of "87654321")d.append(E("span","",r));return d};
 frame.append(files("top"),ranks("left"),grid,ranks("right"),files("bottom"));
 const controls=E("div","row");controls.style.justifyContent="center";controls.append(newb);
 if(online)M.append(back(),E("h2","","Chess · Room "+roomCtx.code),roomBar("chess",roomCtx.code,r),top,msg,frame,controls);
 else M.append(back(),E("h2","","Chess"),msg,frame,controls);
 const me=()=>online?r.peers().find(p=>p.isMe)?.peer:null;
 const active=()=>online?sorted(r).slice(0,2).map(p=>p.peer):[];
 const playerColor=peer=>{const i=active().indexOf(peer);return i===0?true:i===1?false:null};
 newb.onclick=()=>{if(!online)chess();else if(active().includes(me()))r.emit("g",{t:"rs"})};
 const isWhite=p=>p&&p===p.toUpperCase();
 const sameSide=(a,b)=>a&&b&&isWhite(a)==isWhite(b);
 function kingSquare(w){
  const k=w?"K":"k";
  return board.indexOf(k);
 }
 function attacked(sq,w){
  for(let i=0;i<64;i++){
   const p=board[i];if(!p||isWhite(p)==(w?true:false))continue;
   if(p.toLowerCase()=="p"){
    const dr=w?1:-1, r=Math.floor(i/8), c=i%8, tr=Math.floor(sq/8), tc=sq%8;
    if(tr==r+dr&&Math.abs(tc-c)==1)return true;
   }else if(p.toLowerCase()=="n"){
    const dr=Math.abs(Math.floor(i/8)-Math.floor(sq/8)),dc=Math.abs(i%8-sq%8);if(dr*dc==2)return true;
   }else if(p.toLowerCase()=="k"){
    if(Math.max(Math.abs(Math.floor(i/8)-Math.floor(sq/8)),Math.abs(i%8-sq%8))==1)return true;
   }else if(p.toLowerCase()=="b"||p.toLowerCase()=="q"||p.toLowerCase()=="r"){
    const r=Math.floor(i/8),c=i%8,tr=Math.floor(sq/8),tc=sq%8,dr=tr-r,dc=tc-c;
    const diag=Math.abs(dr)==Math.abs(dc),straight=dr==0||dc==0;
    if((p.toLowerCase()=="b"&&!diag)||(p.toLowerCase()=="r"&&!straight)||(p.toLowerCase()=="q"&&!(diag||straight)))continue;
    const sr=dr==0?0:Math.sign(dr),sc=dc==0?0:Math.sign(dc),rr=r+sr,cc=c+sc;let clear=true;
    while(rr!=tr||cc!=tc){if(board[rr*8+cc]){clear=false;break}rr+=sr;cc+=sc}
    if(clear)return true;
   }
  }
  return false;
 }
 function inCheck(w){const k=kingSquare(w);return k>=0&&attacked(k,w);}
 function canCastle(w,kingside){
  const row=w?7:0,king=w?"K":"k",rook=w?"R":"r",right=w?(kingside?"K":"Q"):(kingside?"k":"q");
  const kingFrom=row*8+4,rookFrom=row*8+(kingside?7:0);
  const empty=kingside?[row*8+5,row*8+6]:[row*8+1,row*8+2,row*8+3];
  const path=kingside?[row*8+5,row*8+6]:[row*8+3,row*8+2];
  if(!castle[right]||board[kingFrom]!=king||board[rookFrom]!=rook||!empty.every(i=>!board[i])||inCheck(w))return false;
  board[kingFrom]="";
  const safe=path.every(i=>{board[i]=king;const ok=!attacked(i,w);board[i]="";return ok});
  board[kingFrom]=king;
  return safe;
 }
 function rawMoves(from){
  const p=board[from];if(!p)return[];
  const r=Math.floor(from/8),c=from%8,w=isWhite(p),out=[];
  const add=(tr,tc)=>{if(tr<0||tr>7||tc<0||tc>7)return false;const i=tr*8+tc;if(!board[i]){out.push(i);return true}if(!sameSide(p,board[i]))out.push(i);return false};
  const pl=p.toLowerCase();
  if(pl=="p"){const dr=w?-1:1,start=w?6:1;if(r+dr>=0&&r+dr<8&&!board[(r+dr)*8+c]){out.push((r+dr)*8+c);if(r==start&&!board[(r+2*dr)*8+c])out.push((r+2*dr)*8+c)}for(const dc of [-1,1]){const tr=r+dr,tc=c+dc;if(tr>=0&&tr<8&&tc>=0&&tc<8){const i=tr*8+tc;if(board[i]&&!sameSide(p,board[i]))out.push(i)}}}
  else if(pl=="n"){for(const [dr,dc] of [[-2,-1],[-2,1],[-1,-2],[-1,2],[1,-2],[1,2],[2,-1],[2,1]])add(r+dr,c+dc)}
  else if(pl=="k"){
   for(let dr=-1;dr<=1;dr++)for(let dc=-1;dc<=1;dc++)if(dr||dc)add(r+dr,c+dc);
   if(from==(w?60:4)){if(canCastle(w,true))out.push(from+2);if(canCastle(w,false))out.push(from-2)}
  }
  else{const dirs=pl=="b"?[[-1,-1],[-1,1],[1,-1],[1,1]]:pl=="r"?[[-1,0],[1,0],[0,-1],[0,1]]:[[-1,-1],[-1,1],[1,-1],[1,1],[-1,0],[1,0],[0,-1],[0,1]];
   for(const [dr,dc] of dirs){let tr=r+dr,tc=c+dc;while(tr>=0&&tr<8&&tc>=0&&tc<8){const i=tr*8+tc;if(!board[i])out.push(i);else{if(!sameSide(p,board[i]))out.push(i);break}tr+=dr;tc+=dc}}}
  return out;
 }
 function legalMoves(from){
  const p=board[from];if(!p)return[];
  const w=isWhite(p);
  return rawMoves(from).filter(to=>{
   if(board[to]==(w?"k":"K"))return false;
   const capture=board[to];board[to]=p;board[from]="";
   const safe=!inCheck(w);board[from]=p;board[to]=capture;return safe;
  });
 }
 function hasAnyMove(w){for(let i=0;i<64;i++)if(board[i]&&isWhite(board[i])==w&&legalMoves(i).length)return true;return false}
 function applyMove(from,to,peer){
  if(over||!Number.isInteger(from)||!Number.isInteger(to)||from<0||from>63||to<0||to>63)return false;
  const p=board[from];
  if(!p||isWhite(p)!==white||!legalMoves(from).includes(to))return false;
  if(online&&playerColor(peer)!==white)return false;
  const captured=board[to],isCastle=p.toLowerCase()=="k"&&Math.abs(to-from)==2;
  const revokeRookRight=(piece,square)=>{
   if(piece=="R"&&square==63)castle.K=false;
   if(piece=="R"&&square==56)castle.Q=false;
   if(piece=="r"&&square==7)castle.k=false;
   if(piece=="r"&&square==0)castle.q=false;
  };
  revokeRookRight(p,from);revokeRookRight(captured,to);
  if(p=="K"){castle.K=false;castle.Q=false}
  if(p=="k"){castle.k=false;castle.q=false}
  if(isCastle){
   const rookFrom=to>from?from+3:from-4,rookTo=to>from?from+1:from-1;
   board[rookTo]=board[rookFrom];board[rookFrom]="";
  }
  board[to]=p;board[from]="";
  if(p.toLowerCase()=="p"&&(to<8||to>=56))board[to]=white?"Q":"q";
  white=!white;selected=-1;SFX.play("move");
  if(!hasAnyMove(white)){
   over=true;const mate=inCheck(white);
   result=mate?(white?"Black wins by checkmate":"White wins by checkmate"):"Draw";
   if(mate&&(!online||playerColor(me())===!white))win("Chess");
  }else result="";
  draw();return true;
 }
 function draw(){
  grid.textContent="";
  if(online){
   const ps=sorted(r),players=active();top.textContent="";
   ps.forEach(p=>{const side=players.indexOf(p.peer),label=side==0?"White":side==1?"Black":"Spectator";
    top.append(E("span","chip",label+" · "+p.presence.av+" "+p.presence.name+(p.isMe?" (you)":"")))});
   newb.disabled=!players.includes(me());
  }
  const moves=selected>=0?legalMoves(selected):[];
  for(let i=0;i<64;i++){
   const r=Math.floor(i/8),c=i%8,p=board[i];
   const canMove=moves.includes(i),isCapture=canMove&&p&&!sameSide(board[selected],p);
   const sq=E("button","chess-square "+((r+c)%2?"dark":"light")+" "+(selected==i?"selected":"")+" "+(canMove?"move":"")+" "+(isCapture?"capture":""));
   if(p)sq.append(E("span","chess-piece "+(isWhite(p)?"white":"black"),pieces[p]));
   sq.setAttribute("aria-label",(p?pieces[p]+" ":"")+String.fromCharCode(97+c)+(8-r));
   sq.onclick=()=>click(i);grid.append(sq);
  }
  if(over){msg.textContent=result;return}
  if(online){
   const color=playerColor(me());
   msg.textContent=active().length<2?"Waiting for a second player · share room code "+roomCtx.code:
    color===null?"Spectating · "+(white?"White":"Black")+" to move":
    (white?"White":"Black")+" to move"+(color===white?" (you)":" (waiting for opponent)");
   return;
  }
  const check=inCheck(white);
  msg.textContent=(white?"White":"Black")+" to move"+(check?" · Check!":"");
 }
 function click(i){
  if(over)return;
  if(online&&(active().length<2||playerColor(me())!==white))return;
  const p=board[i];
  if(selected>=0){
   if(p&&isWhite(p)==white){selected=i;draw();SFX.play("move");return}
   if(legalMoves(selected).includes(i)){
    if(online)r.emit("g",{t:"mv",from:selected,to:i});
    else applyMove(selected,i);
    return;
   }
   selected=-1;
  }else if(p&&isWhite(p)==white){selected=i;SFX.play("move")}
  draw();
 }
 draw();
 if(online){
  const offG=r.on("g",m=>{const d=m.data||{};
   if(d.t=="mv")applyMove(d.from,d.to,m.peer);
   else if(d.t=="rs"&&active().includes(m.peer)){board=[...startBoard];white=true;selected=-1;over=false;result="";castle={K:true,Q:true,k:true,q:true};draw()}
   else if(d.t=="requestSync"&&active()[0]===me()&&m.peer!==me())r.emit("g",{t:"sync",board,white,over,result,castle});
   else if(d.t=="sync"&&m.peer==active()[0]&&Array.isArray(d.board)&&d.board.length==64&&d.board.every(p=>typeof p=="string"&&(!p||"rnbqkpRNBQKP".includes(p)))&&typeof d.white=="boolean"&&typeof d.over=="boolean"&&typeof d.result=="string"&&d.castle&&["K","Q","k","q"].every(k=>typeof d.castle[k]=="boolean")){
    board=d.board;white=d.white;over=d.over;result=d.result;castle=d.castle;selected=-1;draw()
   }
  });
  let prev=new Set(sorted(r).map(p=>p.peer));
  const offP=r.onPeers(()=>{const ps=sorted(r),joined=ps.some(p=>!prev.has(p.peer));
   prev=new Set(ps.map(p=>p.peer));
   if(joined&&active()[0]===me())r.emit("g",{t:"sync",board,white,over,result,castle});
   draw();
  });
  r.emit("g",{t:"requestSync"});
  cleanup=()=>{offG();offP();r.leave()};
 }
 onkey=e=>{if(e.key==="Escape"){selected=-1;draw()}};
}

/* ---------- 2048 ---------- */
function g2048(){clr();
 let b=Array(16).fill(0),sc=0,won=false;const msg=E('div','msg'),d=E('div'),pad=E('div','row');d.style.cssText='display:grid;grid-template-columns:repeat(4,1fr);gap:8px;max-width:340px;margin:12px auto;touch-action:none;padding:8px;background:var(--bd);border-radius:14px';pad.style.justifyContent='center';
 const add=()=>{const e=b.map((v,i)=>v?-1:i).filter(i=>i>=0);if(e.length)b[pick(e)]=Math.random()<.9?2:4};
 const line=l=>{const a=l.filter(Boolean),o=[];for(let i=0;i<a.length;i++){if(a[i]==a[i+1]){o.push(a[i]*2);sc+=a[i]*2;i++}else o.push(a[i])}while(o.length<4)o.push(0);return o};
 const mv=dir=>{const n=[...b];for(let k=0;k<4;k++){const idx=[0,1,2,3].map(j=>dir<2?k*4+j:j*4+k);if(dir%2)idx.reverse();const r=line(idx.map(i=>b[i]));idx.forEach((i,j)=>n[i]=r[j])}if(n.join()!=b.join()){b=n;SFX.play("move");bestScore('2048',sc);add();draw()}};
 const stuck=()=>b.every(Boolean)&&b.every((v,i)=>!(i%4<3&&b[i+1]==v)&&!(i<12&&b[i+4]==v));
 [['⬅️',0],['⬆️',2],['⬇️',3],['➡️',1]].forEach(([l,k])=>{const x=E('button','',l);x.onclick=()=>mv(k);pad.append(x)});
 const nb=E('button','','New game');nb.onclick=g2048;pad.append(nb);
 M.append(back(),E('h2','','2048'),msg,d,pad);
 function draw(){d.textContent='';b.forEach(v=>{const c=E('div','',v||'');c.style.cssText='height:76px;display:flex;align-items:center;justify-content:center;border-radius:10px;font-weight:800;font-size:'+(v>=1024?22:28)+'px;background:'+(v?'hsl('+(42-Math.log2(v)*11)+',82%,'+(v<8?84:58)+'%)':'var(--card)')+';color:'+(v?'#1d1d1f':'inherit')+';box-shadow:'+(v?'var(--sh)':'none');d.append(c)});
  if(!won&&b.includes(2048)){won=true;win('2048')}
  msg.textContent=tr('Score')+': '+sc+' · '+tr('Best')+': '+(S.best['2048']||sc)+(won?' · 🎉 2048!':'')+(stuck()?' · No moves left':'')}
 onkey=e=>{const k={ArrowLeft:0,ArrowRight:1,ArrowUp:2,ArrowDown:3}[e.key];if(k!=null){e.preventDefault();mv(k)}};
 let sx,sy;d.ontouchstart=e=>{sx=e.touches[0].clientX;sy=e.touches[0].clientY};d.ontouchend=e=>{const dx=e.changedTouches[0].clientX-sx,dy=e.changedTouches[0].clientY-sy;if(Math.max(Math.abs(dx),Math.abs(dy))<20)return;mv(Math.abs(dx)>Math.abs(dy)?(dx<0?0:1):(dy<0?2:3))};
 add();add();draw()}

/* ---------- ROCK PAPER SCISSORS ---------- */
function rps(){clr();const O=['✊','✋','✌️'];let me=0,cp=0;
 M.append(back(),E('h2','','Rock Paper Scissors'),E('p','mu','First to 3 wins.'));
 const sc=E('div','big'),msg=E('div','msg'),r=E('div','row');r.style.justifyContent='center';M.append(sc,msg,r);
 function draw(){sc.textContent=me+' – '+cp;r.textContent='';
  if(me==3||cp==3){msg.textContent=me==3?'🎉 You win the match!':'Computer wins the match';if(me==3&&!rps.p){rps.p=1;win('Rock Paper Scissors')}const b=E('button','p','Play again');b.onclick=()=>{rps.p=0;rps()};r.append(b);return}
  O.forEach((o,i)=>{const b=E('button','',o);b.style.fontSize='34px';b.onclick=()=>{const c=Math.random()*3|0;
   if(i==c)msg.textContent='You '+O[i]+' vs '+O[c]+' — draw';else if((i+1)%3==c)(cp++,msg.textContent='You '+O[i]+' vs '+O[c]+' — you lose the round');else(me++,msg.textContent='You '+O[i]+' vs '+O[c]+' — you win the round');draw()};r.append(b)})}
 rps.p=0;draw()}

/* ---------- TRIVIA ---------- */
function trivia(){clr();
 const Q=[['Capital of Australia?','Canberra','Sydney','Melbourne','Perth'],['Largest planet in our solar system?','Jupiter','Saturn','Neptune','Earth'],['Who painted the Mona Lisa?','Leonardo da Vinci','Michelangelo','Raphael','Van Gogh'],['How many continents are there?','7','5','6','8'],['Chemical symbol for gold?','Au','Ag','Gd','Go'],['Longest river in Africa?','Nile','Congo','Niger','Zambezi'],['Which language runs in web browsers?','JavaScript','Java','C#','Swift'],['Smallest prime number?','2','0','1','3'],['Which ocean is the largest?','Pacific','Atlantic','Indian','Arctic'],['Year the first iPhone launched?','2007','2005','2009','2010'],['How many players per football (soccer) team on the pitch?','11','9','10','12'],['Hardest natural substance?','Diamond','Quartz','Steel','Granite']];
 const L=shuf(Q).slice(0,8);let i=0,sc=0;M.append(back(),E('h2','','Trivia'));const box=E('div');M.append(box);
 (function next(){box.textContent='';
  if(i==L.length){box.append(E('h2','','Score: '+sc+'/'+L.length));if(sc>=6)win('Trivia');const b=E('button','p','Play again');b.onclick=trivia;box.append(b);return}
  const q=L[i];box.append(E('div','mu','Question '+(i+1)+'/'+L.length+' · Score '+sc),E('h3','',q[0]));
  const d=E('div','opts');shuf(q.slice(1)).forEach(a=>{const b=E('button','',a);b.onclick=()=>{[...d.children].forEach(y=>{y.disabled=true;if(y.textContent==q[1])y.className='ok'});if(a==q[1]){sc++;SFX.play("ok")}else{b.className='no';SFX.play("bad")}i++;setTimeout(next,900)};d.append(b)});box.append(d)})()}

acct();home();
if(AU&&!hub)resume();
(()=>{const m=location.hash.match(/^#room=(xo|c4|mafia|draw|chess|comp|monopoly)-([A-Za-z0-9]{1,8})$/i);if(m&&G_ST[m[1].toLowerCase()])G_ST[m[1].toLowerCase()][1](m[2].toUpperCase())})();