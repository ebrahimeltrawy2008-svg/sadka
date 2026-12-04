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

/* quran */
let Q=[],cur=0,fs=store.get("fs",0);
const list=$("#surahList"),body=$("#rBody");
function applyFs(){root.style.setProperty("--fs",(2.05+fs*0.2)+"rem")}
function norm(s){return s.replace(/[\u064B-\u065F\u0670\u06D6-\u06ED\u0640]/g,"").replace(/[آأإٱ]/g,"ا").replace(/ة/g,"ه").replace(/ى/g,"ي")}
function buildList(filter){
  const f=filter?norm(filter.trim()):"";
  list.innerHTML="";
  Q.forEach(s=>{
    if(f&&!(norm(s.name).includes(f)||String(s.n)===f||s.en.toLowerCase().includes(f.toLowerCase())))return;
    const li=document.createElement("li"),b=document.createElement("button");
    b.dataset.n=s.n;if(s.n===cur)b.className="on";
    b.innerHTML='<span class="num">'+ar(s.n)+'</span><span><span class="sn">'+s.name+'</span><span class="sm">'+s.type+' · '+ar(s.a.length)+' آية</span></span>';
    b.onclick=()=>{openSurah(s.n,0);$("#surahPanel").classList.remove("open")};
    li.appendChild(b);list.appendChild(li)});
}
function openSurah(n,ayah,noScroll){
  cur=n;const s=Q[n-1];
  $("#rTitle").textContent="سورة "+s.name;
  $("#rMeta").textContent=s.type+" · "+ar(s.a.length)+" آية";
  let h="";
  h+='<div class="sbanner">سورة '+s.name+'</div>';
  if(n!==1&&n!==9)h+='<p class="sbism">بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ</p>';
  h+=s.a.map((t,i)=>'<span class="ay" data-a="'+(i+1)+'">'+t+' <span class="an">'+ar(i+1)+'</span></span>').join(" ");
  body.innerHTML=h;
  buildList($("#surahSearch").value);
  const on=list.querySelector(".on");if(on){list.scrollTop=on.offsetTop-list.clientHeight/2+on.offsetHeight/2}
  store.set("last",{s:n,a:ayah||0});
  $("#prevS").disabled=n<=1;$("#nextS").disabled=n>=114;
  if(ayah){const el=body.querySelector('[data-a="'+ayah+'"]');if(el){el.classList.add("mark");if(!noScroll)el.scrollIntoView({block:"center"})}}
  else if(!noScroll){const r=$("#reader");window.scrollTo({top:r.getBoundingClientRect().top+scrollY-70,behavior:"smooth"})}
  showResume();
}
body.addEventListener("click",e=>{const a=e.target.closest(".ay");if(!a)return;
  body.querySelectorAll(".mark").forEach(x=>x.classList.remove("mark"));a.classList.add("mark");
  store.set("last",{s:cur,a:+a.dataset.a});showResume()});
function showResume(){const l=store.get("last",null),r=$("#resume");
  if(l&&l.a){r.hidden=false;r.textContent="آخر موضع علّمته: سورة "+Q[l.s-1].name+"، الآية "+ar(l.a)}else r.hidden=true}
$("#prevS").onclick=()=>cur>1&&openSurah(cur-1,0);
$("#nextS").onclick=()=>cur<114&&openSurah(cur+1,0);
$("#fsUp").onclick=()=>{fs=Math.min(fs+1,5);store.set("fs",fs);applyFs()};
$("#fsDown").onclick=()=>{fs=Math.max(fs-1,-3);store.set("fs",fs);applyFs()};
$("#surahSearch").oninput=e=>buildList(e.target.value);
$("#listBtn").onclick=()=>$("#surahPanel").classList.toggle("open");
document.querySelectorAll(".feat").forEach(b=>b.onclick=()=>{if(Q.length){openSurah(+b.dataset.s,0);location.hash="#quran"}});
applyFs();
fetch("data/quran.json").then(r=>r.json()).then(d=>{Q=d;buildList("");
  const l=store.get("last",null);
  openSurah(l?l.s:1,l?l.a:0,true);
  const of=$("#openFatiha");if(of)of.onclick=()=>openSurah(1,0);
}).catch(()=>{body.innerHTML='<p class="placeholder">تعذّر تحميل المصحف. تأكد من الاتصال وأعد تحميل الصفحة.</p>'});

/* adhkar */
const tabs=$("#tabs"),al=$("#adhkarList");
const CAT={morning:"الصباح والمساء",sleep:"النوم",wake:"الاستيقاظ",afterprayer:"بعد الصلاة",istighfar:"الاستغفار",tasbih:"فضل التسبيح",salawat:"الصلاة على النبي",distress:"الكرب"};
let A=[],cnt=store.get("cnt",{});
function drawAdhkar(id){
  tabs.querySelectorAll(".tab").forEach(t=>t.classList.toggle("on",t.dataset.id===id));
  const c=A.find(x=>x.id===id);al.innerHTML="";
  c.items.forEach((it,i)=>{
    const key=id+":"+i,left=cnt[key]==null?it.c:cnt[key];
    const d=document.createElement("div");d.className="zk";
    const p=document.createElement("p");p.textContent=it.t;d.appendChild(p);
    const f=document.createElement("div");f.className="zk-foot";
    const tag=document.createElement("span");tag.className="tag";tag.textContent="التكرار: "+ar(it.c);
    const cn=document.createElement("div");cn.className="counter";
    const b=document.createElement("button");b.className="cbtn"+(left===0?" done":"");
    b.textContent=left===0?"تم ✓":ar(left)+" متبقٍ";
    b.onclick=()=>{const l=cnt[key]==null?it.c:cnt[key];if(l>0){cnt[key]=l-1;store.set("cnt",cnt);const n=cnt[key];b.textContent=n===0?"تم ✓":ar(n)+" متبقٍ";b.classList.toggle("done",n===0);if(navigator.vibrate)navigator.vibrate(10)}};
    const r=document.createElement("button");r.className="reset";r.textContent="إعادة";
    r.onclick=()=>{delete cnt[key];store.set("cnt",cnt);b.textContent=ar(it.c)+" متبقٍ";b.classList.remove("done")};
    cn.append(b,r);f.append(tag,cn);d.appendChild(f);al.appendChild(d)});
}
fetch("data/adhkar.json").then(r=>r.json()).then(d=>{
  A=d.filter(x=>CAT[x.id]);
  A.forEach(c=>{const t=document.createElement("button");t.className="tab";t.dataset.id=c.id;t.textContent=CAT[c.id];t.onclick=()=>drawAdhkar(c.id);tabs.appendChild(t)});
  drawAdhkar(A[0].id);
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
