(function(){
"use strict";
const $=s=>document.querySelector(s);
const AR="٠١٢٣٤٥٦٧٨٩";
const ar=n=>String(n).replace(/\d/g,d=>AR[d]);
const store={get(k,d){try{const v=localStorage.getItem(k);return v==null?d:JSON.parse(v)}catch(e){return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};

/* theme */
const root=document.documentElement;
function setTheme(t){root.dataset.theme=t;store.set("theme",t);const m=document.querySelector('meta[name=theme-color]');if(m)m.content=t==="dark"?"#07201d":"#0b3b36"}
setTheme(store.get("theme",matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light"));
$("#themeBtn").onclick=()=>setTheme(root.dataset.theme==="dark"?"light":"dark");

/* tasbih */
const PHR=["سبحان الله","الحمد لله","الله أكبر","لا إله إلا الله","أستغفر الله","سبحان الله وبحمده","سبحان الله العظيم","اللهم اغفر لها","اللهم ارحمها","اللهم اعفُ عنها","اللهم ارفع درجاتها"];
let ts=store.get("ts",{i:0,n:0,total:0});
function drawTs(){$("#tsText").textContent=PHR[ts.i];$("#tsNum").textContent=ar(ts.n);$("#tsTotal").textContent=ar(ts.total);$("#tsArc").style.strokeDashoffset=578*(1-ts.n/33)}
$("#tsBtn").onclick=()=>{ts.n++;ts.total++;if(navigator.vibrate)navigator.vibrate(12);
 if(ts.n>=33){ts.n=0;ts.i=(ts.i+1)%PHR.length;if(navigator.vibrate)navigator.vibrate([30,40,30])}
 store.set("ts",ts);drawTs()};
$("#tsReset").onclick=()=>{ts={i:0,n:0,total:0};store.set("ts",ts);drawTs()};
drawTs();

/* quran: Al-Fatiha only */
let Q=[],fs=store.get("fs",0);
const body=$("#rBody");
function applyFs(){root.style.setProperty("--fs",(2.05+fs*0.2)+"rem")}
function openSurah(ayah,noScroll){
  const s=Q[0];
  $("#rTitle").textContent="سورة "+s.name;
  $("#rMeta").textContent=s.type+" · "+ar(s.a.length)+" آية";
  let h='<div class="sbanner">سورة '+s.name+'</div>';
  h+=s.a.map((t,i)=>'<span class="ay" data-a="'+(i+1)+'">'+t+' <span class="an">'+ar(i+1)+'</span></span>').join(" ");
  body.innerHTML=h;
  store.set("last",{s:1,a:ayah||0});
  if(ayah){const el=body.querySelector('[data-a="'+ayah+'"]');if(el)el.classList.add("mark")}
  showResume();
}
body.addEventListener("click",e=>{const a=e.target.closest(".ay");if(!a)return;
  body.querySelectorAll(".mark").forEach(x=>x.classList.remove("mark"));a.classList.add("mark");
  store.set("last",{s:1,a:+a.dataset.a});showResume()});
function showResume(){const l=store.get("last",null),r=$("#resume");
  if(l&&l.a){r.hidden=false;r.textContent="آخر موضع علّمته: سورة الفاتحة، الآية "+ar(l.a)}else r.hidden=true}
$("#fsUp").onclick=()=>{fs=Math.min(fs+1,5);store.set("fs",fs);applyFs()};
$("#fsDown").onclick=()=>{fs=Math.max(fs-1,-3);store.set("fs",fs);applyFs()};
applyFs();
fetch("data/quran.json").then(r=>r.json()).then(d=>{Q=d;
  const l=store.get("last",null);
  openSurah(l&&l.s===1?l.a:0,true);
}).catch(()=>{body.innerHTML='<p class="placeholder">تعذّر تحميل السورة. تأكد من الاتصال وأعد تحميل الصفحة.</p>'});

/* extra duas */
fetch("data/adhkar.json").then(r=>r.json()).then(d=>{
  const ex=$("#extraDuas");
  [["calamity","دعاء من أصيب بمصيبة"],["graves","دعاء زيارة القبور"],["afterburial","الدعاء بعد دفن الميت"],["condolence","دعاء التعزية"]].forEach(([id,t])=>{
    const c=d.find(x=>x.id===id);if(!c)return;
    c.items.forEach(it=>{const z=document.createElement("div");z.className="zk";const p=document.createElement("p");p.textContent=it.t;const g=document.createElement("span");g.className="tag";g.textContent=t;z.append(p,g);ex.appendChild(z)})});
});

/* share */
$("#shareBtn").onclick=async()=>{
  const data={title:document.title,text:"صدقة جارية عن روح المرحومة هبة عادل بسيوني. ادعُ لها واقرأ ما تيسّر.",url:location.href};
  if(navigator.share){try{await navigator.share(data)}catch(e){}}
  else if(navigator.clipboard){await navigator.clipboard.writeText(location.href);$("#shareBtn").textContent="تم نسخ الرابط"}
};
})();
