"use strict";
const REPO="twinkling0808/mainhub";
const OWNER=document.documentElement.dataset.mode==="owner";
const T={
 blue:{n:"파란물결",bg:"#F7F8F3",ban:"#1A5CB0",ink:"#17283F",sub:"#6B7A90",acc:"#1A5CB0",line:"#DDE3EC"},
 yellow:{n:"개나리",bg:"#FFFFFF",ban:"#FFD51F",ink:"#2C2C2A",sub:"#8A8D91",acc:"#F2B800",line:"#ECECEC"},
 pear:{n:"배꽃",bg:"#FAF8F4",ban:"#00462A",ink:"#1C2420",sub:"#76837A",acc:"#00462A",line:"#E7E9DC"},
 daybook:{n:"데이북",bg:"#2A2741",ban:"#2A2741",ink:"#F6F1E7",sub:"#A9A2C4",acc:"#F5A257",line:"#413D63"},
 mint:{n:"민트",bg:"#FFFFFF",ban:"#0E9F7E",ink:"#17302A",sub:"#7A8F88",acc:"#0E9F7E",line:"#E3EEE9"},
 sky:{n:"스카이",bg:"#FFFFFF",ban:"#1C8FE0",ink:"#14283D",sub:"#73879C",acc:"#1C8FE0",line:"#E3EAF2"},
 coral:{n:"코랄",bg:"#FFFFFF",ban:"#E5584F",ink:"#2B1E20",sub:"#8E7B7F",acc:"#E5584F",line:"#F1E6E8"},
 mustard:{n:"머스타드",bg:"#FAF3EA",ban:"#B9771C",ink:"#2B2520",sub:"#8C7F72",acc:"#B9771C",line:"#EADCCB"},
 indigo:{n:"인디고",bg:"#FFFFFF",ban:"#3B4CCA",ink:"#1C2030",sub:"#7A8095",acc:"#3B4CCA",line:"#E6E8EF"}
};
const SLUGS={"비서학":"secretary","오피스시뮬레이션":"officesim","비서실무":"practice","사무환경관리":"officeenv"};
const app=document.getElementById("app");
let D=null,ui={dirty:false,open:null};
const esc=s=>String(s==null?"":s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const uid=()=>Math.random().toString(36).slice(2,8);
const safeUrl=u=>{u=String(u||"").trim();if(!u)return"";if(!/^https?:\/\//i.test(u))u="https://"+u;try{const x=new URL(u);return/^https?:$/.test(x.protocol)?x.href:""}catch(e){return""}};
const th=k=>T[k]||T.blue;
const imgOk=s=>typeof s==="string"&&/^data:image\/(jpeg|png|webp);base64,/.test(s);
function iconSrc(x){
 const u=safeUrl(x.long)||safeUrl(x.short);if(!u)return[];
 try{const o=new URL(u);if(o.hostname==="url.kr")return[];const d=o.origin+o.pathname.replace(/[^\/]*$/,"");return[d+"apple-touch-icon.png",d+"icon-192.png",d+"favicon.ico",o.origin+"/apple-touch-icon.png",o.origin+"/favicon.ico"];}catch(e){return[];}
}
function iconHtml(x){
 const l=esc((x.name||"?").trim().charAt(0).toUpperCase());
 if(imgOk(x.img))return '<span class="ai"><img alt="" src="'+x.img+'"></span>';
 const us=x.kind==="apk"?[]:iconSrc(x);
 return '<span class="ai" data-l="'+l+'">'+(us.length?'<img alt="" src="'+esc(us[0])+'" data-n="0" data-u="'+esc(us.join("|"))+'">':l)+'</span>';
}
document.addEventListener("error",e=>{const i=e.target;if(!i||i.tagName!=="IMG"||!i.dataset.u)return;const L=i.dataset.u.split("|"),n=+i.dataset.n+1;if(n<L.length){i.dataset.n=n;i.src=L[n];return;}const p=i.parentNode;if(p)p.textContent=p.dataset.l||"";},true);
const tag=x=>x.kind==="apk"?'<span class="tag">APK</span>':"";
const onBan=c=>{const n=parseInt(c.slice(1),16),L=(0.299*(n>>16)+0.587*(n>>8&255)+0.114*(n&255))/255;return L>0.62?"#1F1F1F":"#FFFFFF";};
function setTheme(k){const t=th(k),r=document.documentElement.style;["bg","ink","sub","acc","line","ban"].forEach(p=>r.setProperty("--"+p,t[p]));r.setProperty("--onban",onBan(t.ban));const m=document.querySelector('meta[name="theme-color"]');if(m)m.content=t.bg;}
const CH='<svg class="ch" viewBox="0 0 24 24"><path d="M9 5l7 7-7 7"/></svg>';
const GEAR='<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/></svg>';
const QRI='<svg viewBox="0 0 24 24"><rect x="3.5" y="3.5" width="6" height="6" rx="1"/><rect x="14.5" y="3.5" width="6" height="6" rx="1"/><rect x="3.5" y="14.5" width="6" height="6" rx="1"/><path d="M14.5 14.5h2.5v2.5h-2.5zM14.5 20.5h2M20.5 18v2.5"/></svg>';
const BK='<svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></svg>';
const base=()=>location.origin+location.pathname.replace(/[^/]*$/,"")+"index.html";
const subj=id=>D.subjects.find(s=>s.id===id);
const subjBySlug=sl=>D.subjects.find(s=>s.slug===sl);
function appLink(x){const fb=siteUrl(x);if(x.kind==="apk"&&x.scheme&&x.pkg&&/Android/i.test(navigator.userAgent))return{h:"intent://open#Intent;scheme="+x.scheme+";package="+x.pkg+";S.browser_fallback_url="+encodeURIComponent(fb)+";end",t:""};return{h:fb,t:' target="_blank" rel="noopener"'};}
const subjUrl=s=>s.short?safeUrl(s.short):base()+"#/s/"+s.slug;
const siteUrl=x=>safeUrl(x.short)||safeUrl(x.long);
const num=i=>String(i+1).padStart(2,"0");

/* ---------- student / public view ---------- */
function isOwnerDevice(){try{return localStorage.getItem("hub_owner")==="1";}catch(e){return false;}}
if(OWNER){try{localStorage.setItem("hub_owner","1");}catch(e){}}
function viewSubject(s){
 setTheme(s.theme);
 const sites=(s.sites||[]).filter(x=>siteUrl(x));
 return '<div class="page"><div class="bar band">'+(isOwnerDevice()?'<a class="back" href="hub.html#/s/'+esc(s.id)+'">'+BK+'Hub</a>':'')+'</div><div class="head band"><div class="term"><i></i>'+esc(s.term||"")+'</div><h1>'+esc(s.name)+'</h1>'+(s.intro?'<div class="intro">'+esc(s.intro)+'</div>':'')+'</div><div class="list">'+
  sites.map(x=>'<a class="li" href="'+esc(siteUrl(x))+'" target="_blank" rel="noopener"><div class="t"><div class="n">'+esc(x.name)+'</div>'+(x.desc?'<div class="m">'+esc(x.desc)+'</div>':'')+'</div>'+CH+'</a>').join("")+'</div></div>';
}

/* ---------- owner: hub ---------- */
function viewHub(){
 setTheme(D.hub.theme);
 const subs=D.subjects.map(s=>'<div class="li rel"><a class="cover" href="#/s/'+esc(s.id)+'" aria-label="'+esc(s.name)+'"></a><span class="dt" style="background:'+th(s.theme).acc+'"></span><div class="t"><div class="n">'+esc(s.name)+'</div><div class="m">사이트 '+(s.sites||[]).length+'</div></div>'+CH+'</div>').join("");
 const per=D.personal.filter(x=>siteUrl(x)).map(x=>{const L=appLink(x);return '<div class="li rel"><a class="cover" href="'+esc(L.h)+'"'+L.t+' aria-label="'+esc(x.name)+'"></a>'+iconHtml(x)+'<div class="t"><div class="n">'+esc(x.name)+tag(x)+'</div>'+(x.desc?'<div class="m">'+esc(x.desc)+'</div>':'')+'</div>'+CH+'</div>';}).join("");
 return '<div class="page"><div class="bar band"><span></span><a class="gear" href="#/settings" aria-label="Settings">'+GEAR+'</a></div><div class="head band"><h1>'+esc(D.hub.title)+'</h1></div>'+
  '<div class="sec">CLASS</div><div class="list">'+(subs||'<div class="empty">설정에서 과목을 추가하세요</div>')+'</div>'+
  '<div class="sec">PERSONAL</div><div class="list">'+(per||'<div class="empty">설정에서 사이트를 추가하세요</div>')+'</div></div>';
}

function viewHubSubject(id){
 const s=subj(id);if(!s)return viewHub();
 setTheme(s.theme);
 const qb=(k,i)=>'<button class="qb" data-a="hubqr" data-k="'+k+'" data-sid="'+esc(s.id)+'" data-id="'+esc(i)+'" aria-label="QR">'+QRI+'</button>';
 const sites=(s.sites||[]).filter(x=>siteUrl(x)).map(x=>'<div class="li rel"><a class="cover" href="'+esc(siteUrl(x))+'" target="_blank" rel="noopener" aria-label="'+esc(x.name)+'"></a><div class="t"><div class="n">'+esc(x.name)+'</div>'+(x.desc?'<div class="m">'+esc(x.desc)+'</div>':'')+'</div>'+qb("ssite",x.id)+CH+'</div>').join("");
 const stu='<div class="li rel"><a class="cover" href="index.html#/s/'+esc(s.slug)+'" target="_blank" rel="noopener" aria-label="학생 화면"></a><div class="t"><div class="n">학생 화면</div></div>'+qb("subj",s.id)+CH+'</div>';
 return '<div class="page"><div class="bar band"><a class="back" href="#/">'+BK+'Hub</a></div><div class="head band"><div class="term"><i></i>'+esc(s.term||"")+'</div><h1>'+esc(s.name)+'</h1></div><div class="list">'+stu+sites+'</div></div>';
}

/* ---------- owner: settings ---------- */
const PEN='<svg viewBox="0 0 24 24"><path d="M4 20h4L19 9l-4-4L4 16v4z"/><path d="M13.5 6.5l4 4"/></svg>';
function sbar(href,label){return '<div class="ebar"><a class="back" href="'+href+'">'+BK+esc(label)+'</a><span class="emode">'+PEN+'설정 모드</span><button class="save'+(ui.dirty?'':' hide')+'" data-a="save">저장</button></div>';}
const EHINT='<div class="ehint">여기서 바꾼 내용은 <b>저장</b>을 눌러야 실제 화면에 반영돼요.</div>';
function preview(k,name,term){const t=th(k);return '<div class="pv"><div class="pvb" style="background:'+t.ban+';color:'+onBan(t.ban)+'"><div class="pvt">'+esc(term||"미리보기")+'</div><div class="pvn">'+esc(name||"")+'</div></div><div class="pvl" style="background:'+t.bg+';color:'+t.ink+';border-color:'+t.line+'">'+esc(t.n)+' 테마 · 실제 화면 미리보기</div></div>';}
function swatches(cur,act){return '<div class="sw">'+Object.keys(T).map(k=>'<button type="button" class="'+(k===cur?'on':'')+'" style="background:'+T[k].ban+'" data-a="'+act+'" data-v="'+k+'" aria-label="'+esc(T[k].n)+'"></button>').join("")+'</div>';}
function fld(label,attrs,val,ph){return '<div class="fld"><label>'+label+'</label><input type="text" '+attrs+' value="'+esc(val)+'"'+(ph?' placeholder="'+ph+'"':'')+'></div>';}
function viewSettings(){
 setTheme(D.hub.theme);
 const subs=D.subjects.map(s=>'<a class="li" href="#/settings/s/'+esc(s.id)+'"><span class="dt" style="background:'+th(s.theme).acc+'"></span><div class="t"><div class="n" style="font-size:16px">'+esc(s.name)+'</div></div>'+CH+'</a>').join("");
 return '<div class="page">'+sbar("#/","Hub")+'<div class="head"><h1>Settings</h1>'+EHINT+'</div>'+
  '<div class="list"><a class="li" href="#/settings/hub"><div class="t"><div class="n" style="font-size:16px">허브 이름 · 색</div></div>'+CH+'</a></div>'+
  '<div class="sec"><span>과목</span><button class="lnk" data-a="addsubj">+ 과목 추가</button></div><div class="list">'+subs+'</div>'+
  '<div class="sec">PERSONAL</div><div class="list"><a class="li" href="#/settings/personal"><div class="t"><div class="n" style="font-size:16px">웹앱 · APK</div><div class="m">'+D.personal.length+'개</div></div>'+CH+'</a></div></div>';
}
function viewHubSettings(){
 setTheme(D.hub.theme);
 return '<div class="page">'+sbar("#/settings","Settings")+'<div class="head"><h1>Hub</h1>'+EHINT+'</div><div class="list">'+fld("허브 이름",'data-p="title"',D.hub.title)+'<div class="fld" style="padding-bottom:0"><label>색 테마</label></div>'+swatches(D.hub.theme,"hubtheme")+preview(D.hub.theme,D.hub.title,"")+'</div></div>';
}
function kindRows(x){
 const k=x.kind==="apk"?"apk":"web";
 return '<div class="fld"><label>종류</label><div class="kind"><button type="button" class="'+(k==="web"?'on':'')+'" data-a="kind" data-v="web" data-id="'+esc(x.id)+'">웹앱</button><button type="button" class="'+(k==="apk"?'on':'')+'" data-a="kind" data-v="apk" data-id="'+esc(x.id)+'">APK</button></div></div>'+
  '<div class="fld"><label>아이콘</label><div class="icrow">'+iconHtml(x)+'<button type="button" class="lnk" data-a="pickicon" data-id="'+esc(x.id)+'">이미지 선택</button>'+(imgOk(x.img)?'<button type="button" class="lnk" style="color:var(--sub);font-weight:500" data-a="icclear" data-id="'+esc(x.id)+'">지우기</button>':(k==="web"?'<span class="m" style="margin:0">주소에서 자동</span>':''))+'<input type="file" accept="image/*" hidden data-file="'+esc(x.id)+'"></div></div>';
}
function sitesBlock(list,title,personal){
 const rows=list.map((x,i)=>{
  const open=ui.open===x.id;
  let h='<div class="blk'+(open?' open':'')+'"><button type="button" class="li" data-a="opensite" data-id="'+esc(x.id)+'">'+(personal?iconHtml(x):'')+'<div class="t"><div class="n" style="font-size:16px">'+esc(x.name||"새 사이트")+tag(x)+'</div></div>'+CH+'</button>';
  if(open)h+='<div class="form">'+fld("이름",'data-k="name" data-id="'+esc(x.id)+'"',x.name)+fld("짧은 주소",'data-k="short" data-id="'+esc(x.id)+'"',x.short,"url.kr/…")+fld("긴 주소 (선택)",'data-k="long" data-id="'+esc(x.id)+'"',x.long)+fld("한 줄 설명 (선택)",'data-k="desc" data-id="'+esc(x.id)+'"',x.desc)+(personal?kindRows(x):'')+stamp(x)+
   '<div class="acts"><button data-a="sitemove" data-v="-1" data-id="'+esc(x.id)+'"'+(i===0?' disabled':'')+'>위로</button><button data-a="sitemove" data-v="1" data-id="'+esc(x.id)+'"'+(i===list.length-1?' disabled':'')+'>아래로</button><button data-a="siteqr" data-id="'+esc(x.id)+'">QR</button><button class="danger" data-a="sitedel" data-id="'+esc(x.id)+'">삭제</button><button data-a="closesite" style="margin-left:auto;color:var(--ink);font-weight:600">완료</button></div></div>';
  return h+'</div>';
 }).join("");
 return '<div class="sec"><span>'+title+'</span><button class="lnk" data-a="addsite">+ 사이트 추가</button></div><div class="list">'+(rows||'<div class="empty">사이트가 없어요</div>')+'</div>';
}
function viewSubjectSettings(id){
 const s=subj(id);if(!s){location.hash="#/settings";return"";}
 setTheme(s.theme);
 const i=D.subjects.indexOf(s);
 return '<div class="page">'+sbar("#/settings","Settings")+'<div class="head"><h1>'+esc(s.name)+'</h1>'+EHINT+'</div><div class="list">'+
  fld("과목 이름",'data-s="name"',s.name)+fld("학기",'data-s="term"',s.term)+fld("한 줄 소개 (선택)",'data-s="intro"',s.intro)+fld("짧은 주소 (선택)",'data-s="short"',s.short,"url.kr/…")+
  '<div class="fld" style="padding-bottom:0"><label>색 테마</label></div>'+swatches(s.theme,"stheme")+preview(s.theme,s.name,s.term)+
  '<div class="acts"><a class="lnk" href="index.html#/s/'+esc(s.slug)+'" style="font-weight:500;color:var(--sub)">학생 화면 보기</a><button data-a="subjqr" data-id="'+esc(s.id)+'">QR</button><button data-a="subjmove" data-v="-1" data-id="'+esc(s.id)+'"'+(i===0?' disabled':'')+'>위로</button><button data-a="subjmove" data-v="1" data-id="'+esc(s.id)+'"'+(i===D.subjects.length-1?' disabled':'')+'>아래로</button><button class="danger" data-a="subjdel" data-id="'+esc(s.id)+'">삭제</button></div></div>'+
  sitesBlock(s.sites,"사이트",false)+'</div>';
}
function viewPersonalSettings(){
 setTheme(D.hub.theme);
 return '<div class="page">'+sbar("#/settings","Settings")+'<div class="head"><h1>Personal</h1>'+EHINT+'</div>'+sitesBlock(D.personal,"사이트",true)+'</div>';
}

/* ---------- render / route ---------- */
function curList(){const h=location.hash;if(h.indexOf("#/settings/s/")===0){const s=subj(decodeURIComponent(h.slice(13)));return s?s.sites:[];}return D.personal;}
function render(){
 if(!D){app.innerHTML="";return;}
 const h=location.hash.replace(/^#/,"")||"/";let out="";
 if(!OWNER){
  const s=h.indexOf("/s/")===0?subjBySlug(decodeURIComponent(h.slice(3))):null;
  if(s){out=viewSubject(s);document.title=s.name;}else{out='<div class="blank"></div>';document.title=" ";}
 }else{
  document.title=D.hub.title;
  if(h==="/settings")out=viewSettings();
  else if(h==="/settings/hub")out=viewHubSettings();
  else if(h==="/settings/personal")out=viewPersonalSettings();
  else if(h.indexOf("/settings/s/")===0)out=viewSubjectSettings(decodeURIComponent(h.slice(12)));
  else if(h.indexOf("/s/")===0)out=viewHubSubject(decodeURIComponent(h.slice(3)));
  else out=viewHub();
 }
 if(OWNER&&h.indexOf("/settings")===0){const st=stamp(h.indexOf("/settings/s/")===0?metaOf():D.hub);const i=out.lastIndexOf("</div>");out=out.slice(0,i)+st+out.slice(i);}
 const ed=OWNER&&h.indexOf("/settings")===0;document.body.classList.toggle("edit",ed);
 if(ed){const m=document.querySelector('meta[name="theme-color"]');if(m)m.content="#2B2F36";}
 app.innerHTML=out;
}
window.addEventListener("hashchange",()=>{ui.open=null;render();window.scrollTo(0,0);});

/* ---------- QR (owner only) ---------- */
function drawQR(canvas,text){
 const q=qrcode(0,"M");q.addData(text);q.make();
 const n=q.getModuleCount(),m=4,sc=10;canvas.width=canvas.height=(n+m*2)*sc;
 const c=canvas.getContext("2d");c.fillStyle="#fff";c.fillRect(0,0,canvas.width,canvas.height);c.fillStyle="#111";
 for(let r=0;r<n;r++)for(let k=0;k<n;k++)if(q.isDark(r,k))c.fillRect((k+m)*sc,(r+m)*sc,sc,sc);
}
function showQR(title,url){
 if(!url){toast("주소를 먼저 적어 주세요");return;}
 if(typeof qrcode==="undefined"){toast("QR을 불러오지 못했어요");return;}
 const ov=document.createElement("div");ov.className="ov";
 ov.innerHTML='<div class="mc"><div class="nm">'+esc(title)+'</div><canvas></canvas><div class="u">'+esc(url.replace(/^https?:\/\//,""))+'</div><button>PNG 저장</button></div>';
 document.body.appendChild(ov);
 const cv=ov.querySelector("canvas");drawQR(cv,url);
 ov.addEventListener("click",e=>{if(e.target===ov)ov.remove();});
 ov.querySelector("button").onclick=()=>{const a=document.createElement("a");a.href=cv.toDataURL("image/png");a.download="QR-"+title.replace(/[\\/:*?"<>|]/g,"")+".png";document.body.appendChild(a);a.click();a.remove();};
}
function toast(m){const t=document.createElement("div");t.className="toast";t.textContent=m;document.body.appendChild(t);setTimeout(()=>t.remove(),2600);}
function metaOf(){const m=location.hash.match(/^#\/settings\/s\/(.+)$/);return m?subj(decodeURIComponent(m[1])):null;}
function dirty(){const m=metaOf();(ui.touched=ui.touched||[]).push(m||D.hub);if(ui.open){const o=curList().find(z=>z.id===ui.open);if(o)ui.touched.push(o);}ui.dirty=true;const b=document.querySelector(".save");if(b)b.classList.remove("hide");}
function slugFor(name){let b=SLUGS[name]||("s"+uid());let s=b,n=2;while(D.subjects.some(x=>x.slug===s))s=b+n++;return s;}
function move(arr,item,d){const i=arr.indexOf(item),j=i+d;if(i<0||j<0||j>=arr.length)return;arr.splice(i,1);arr.splice(j,0,item);}

/* ---------- actions (owner) ---------- */
if(OWNER){
document.addEventListener("click",e=>{
 const b=e.target.closest("[data-a]");if(!b)return;
 const a=b.dataset.a,v=b.dataset.v,id=b.dataset.id;
 const hs=location.hash;
 if(a==="save"){save();return;}
 if(a==="hubqr"){const s=subj(b.dataset.sid||id);if(b.dataset.k==="subj"){if(s)showQR(s.name,subjUrl(s));}else{const x=s&&(s.sites||[]).find(z=>z.id===id);if(x)showQR(x.name,siteUrl(x));}return;}
 if(a==="hubtheme"){D.hub.theme=v;dirty();render();return;}
 if(a==="stheme"){const s=subj(decodeURIComponent(hs.slice(13)));if(s){s.theme=v;dirty();render();}return;}
 if(a==="addsubj"){const s={id:uid(),created:today(),slug:"",name:"새 과목",term:"",intro:"",short:"",theme:"blue",sites:[]};s.slug=slugFor(s.name);D.subjects.push(s);dirty();location.hash="#/settings/s/"+s.id;return;}
 if(a==="subjmove"){const s=subj(id);move(D.subjects,s,+v);dirty();render();return;}
 if(a==="subjdel"){const s=subj(id);if(s&&confirm("‘"+s.name+"’ 과목을 삭제할까요?")){D.subjects=D.subjects.filter(x=>x!==s);dirty();location.hash="#/settings";}return;}
 if(a==="subjqr"){const s=subj(id);if(s)showQR(s.name,subjUrl(s));return;}
 if(a==="addsite"){const l=curList(),x={id:uid(),created:today(),name:"",short:"",long:"",desc:""};l.push(x);ui.open=x.id;dirty();render();return;}
 if(a==="opensite"){ui.open=ui.open===id?null:id;render();return;}
 if(a==="closesite"){const x=curList().find(z=>z.id===ui.open);if(x&&(!x.name.trim()||(!safeUrl(x.short)&&!safeUrl(x.long)))){toast("이름과 주소를 적어 주세요");return;}ui.open=null;render();return;}
 if(a==="sitemove"){const l=curList(),x=l.find(z=>z.id===id);move(l,x,+v);dirty();render();return;}
 if(a==="sitedel"){const l=curList(),x=l.find(z=>z.id===id);if(x&&confirm("‘"+(x.name||"새 사이트")+"’ 을(를) 삭제할까요?")){l.splice(l.indexOf(x),1);ui.open=null;dirty();render();}return;}
 if(a==="kind"){const x=curList().find(z=>z.id===id);if(x){x.kind=v;dirty();render();}return;}
 if(a==="pickicon"){const f=document.querySelector('input[data-file="'+id+'"]');if(f)f.click();return;}
 if(a==="icclear"){const x=curList().find(z=>z.id===id);if(x){x.img="";dirty();render();}return;}
 if(a==="siteqr"){const x=curList().find(z=>z.id===id);if(x)showQR(x.name||"QR",siteUrl(x));return;}
});
function shrink(file,max){return new Promise((res,rej)=>{const i=new Image();i.onload=()=>{const k=Math.min(1,max/Math.max(i.width,i.height));const c=document.createElement("canvas");c.width=Math.max(1,Math.round(i.width*k));c.height=Math.max(1,Math.round(i.height*k));c.getContext("2d").drawImage(i,0,0,c.width,c.height);URL.revokeObjectURL(i.src);res(c.toDataURL("image/png"));};i.onerror=rej;i.src=URL.createObjectURL(file);});}
document.addEventListener("change",async e=>{
 const t=e.target;if(!t.dataset||!t.dataset.file)return;const f=t.files&&t.files[0];if(!f)return;
 try{const d=await shrink(f,128);const x=curList().find(z=>z.id===t.dataset.file);if(x){x.img=d;dirty();render();}}catch(err){toast("이미지를 읽지 못했어요");}
});
document.addEventListener("input",e=>{
 const t=e.target;
 if(t.dataset.k){const x=curList().find(z=>z.id===t.dataset.id);if(x){x[t.dataset.k]=t.value;dirty();}return;}
 if(t.dataset.s){const s=subj(decodeURIComponent(location.hash.slice(13)));if(s){s[t.dataset.s]=t.value;dirty();}return;}
 if(t.dataset.p==="title"){D.hub.title=t.value;dirty();}
});
}

/* ---------- save to GitHub (owner) ---------- */
function askToken(){
 return new Promise(res=>{
  const ov=document.createElement("div");ov.className="ov";
  ov.innerHTML='<div class="mc"><div class="nm">GitHub 토큰</div><input type="password" placeholder="토큰 붙여넣기"><button>확인</button></div>';
  document.body.appendChild(ov);
  const i=ov.querySelector("input");i.focus();
  const done=()=>{const v=i.value.trim();ov.remove();res(v);};
  ov.querySelector("button").onclick=done;
  i.addEventListener("keydown",k=>{if(k.key==="Enter")done();});
  ov.addEventListener("click",k=>{if(k.target===ov){ov.remove();res("");}});
 });
}
function today(){const d=new Date(),p=n=>String(n).padStart(2,"0");return d.getFullYear()+"-"+p(d.getMonth()+1)+"-"+p(d.getDate());}
function stamp(o){if(!o)return"";const f=v=>(v||"").replace(/-/g,".");const c=(o.created||"").slice(0,7),u=o.updated||"";if(!c&&!u)return"";return '<div class="stamp">'+(c?'만듦 '+f(c):'')+(c&&u?' · ':'')+(u?'수정 '+f(u):'')+'</div>';}
async function save(){
 (ui.touched||[]).forEach(o=>{o.updated=today();});ui.touched=[];
 let tk="";try{tk=localStorage.getItem("hub_token")||"";}catch(e){}
 if(!tk){tk=await askToken();if(!tk)return;}
 const api="https://api.github.com/repos/"+REPO+"/contents/data.json";
 const H={Authorization:"Bearer "+tk,Accept:"application/vnd.github+json"};
 try{
  const g=await fetch(api,{headers:H,cache:"no-store"});
  if(g.status===401||g.status===403||g.status===404){try{localStorage.removeItem("hub_token");}catch(e){}toast("토큰을 확인해 주세요");return;}
  const sha=g.ok?(await g.json()).sha:undefined;
  const content=btoa(unescape(encodeURIComponent(JSON.stringify(D,null,1))));
  const p=await fetch(api,{method:"PUT",headers:Object.assign({"Content-Type":"application/json"},H),body:JSON.stringify({message:"update",content,sha})});
  if(!p.ok){toast("저장 실패 ("+p.status+")");return;}
  try{localStorage.setItem("hub_token",tk);}catch(e){}
  ui.dirty=false;const sb=document.querySelector(".save");if(sb)sb.classList.add("hide");
  toast("저장됨 · 1분쯤 뒤 반영돼요");
 }catch(err){toast("저장 실패");}
}

/* ---------- boot ---------- */
fetch("data.json?"+Date.now(),{cache:"no-store"}).then(r=>r.json()).then(d=>{D=d;render();}).catch(()=>{app.innerHTML='<div class="blank"></div>';});
