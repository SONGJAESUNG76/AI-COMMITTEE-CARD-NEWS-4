(()=>{
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const notes=typeof NOTES==="undefined"?{}:NOTES,$=i=>document.getElementById(i),len=s=>[...s].length;
const OPTIONAL=["numUnit","caption"];   // 비워 두어도 되는 칸
let edits={},problems=[],cur=0;
// 직접 고친 문구(edits)가 있으면 content.js의 문구 대신 씁니다.
const base=(id,path)=>path.split(".").reduce((o,k)=>o?.[k],PAGES.find(p=>p.id===id));
const value=(id,path)=>edits[`${id}.${path}`]??base(id,path)??"";
const hint=kind=>`${LABELS[kind]||""} ${LIMITS[kind]}자`;
// t: 글 한 칸. 빈 칸은 이름과 한도를 보여 주고, 글자수 규격을 넘으면 붉게 표시합니다.
function t(kind,path,tag="span",cls=""){const p=PAGES[cur],s=value(p.id,path),over=len(s)>LIMITS[kind];
 if(over)problems.push(`${cur+1}쪽 ${kind} ${len(s)}/${LIMITS[kind]}자: ${s}`);
 return `<${tag} class="${cls}${over?" over":""}${s===""?" empty":""}${OPTIONAL.includes(kind)?" opt":""}" data-slot="${p.id}.${path}" data-kind="${kind}">${esc(s===""?hint(kind):s)}</${tag}>`}
const each=(a,f)=>a.map((_,i)=>f(i)).join("");
const num=k=>`<div><div class="n">${t("numValue",k+".0")}${t("numUnit",k+".1","small")}</div>${t("numLabel",k+".2","div","nl")}</div>`;
const title=p=>`<h2 class="title">${each(p.title,i=>t("titleLine","title."+i))}</h2>`;
// 머리글: "4. AI 솔루션 > FAST TF와 파워북"처럼 큰 카테고리를 함께 보여 줍니다.
const chap=p=>{const n=CATEGORIES.findIndex(c=>c.pages.includes(p.of||p.id)),c=CATEGORIES[n],own=p.of?`<span>${esc(value(p.of,"chapter"))}</span>`:t("chapter","chapter");
 return `<div class="chapter">${c?`${n+1}. ${c.group?esc(value("toc","groups."+c.group))+" &gt; ":""}`:""}${own}</div>`};
const nth=id=>PAGES.findIndex(p=>p.id===id)+1;
const tocRow=(id,html,cls="")=>`<a class="${cls}" href="#${nth(id)}"><b>${html}</b><i>${nth(id)}</i></a>`;
const name=id=>esc(value(id,"chapter"));
const toc=()=>PAGES.filter(p=>p.chapter&&!CATEGORIES.some(c=>c.pages.includes(p.id))).map(p=>tocRow(p.id,name(p.id))).join("")
 +CATEGORIES.map((c,i)=>c.group?tocRow(c.pages[0],`${i+1}. ${t("chapter","groups."+c.group)}`)+c.pages.map(id=>tocRow(id,name(id),"s")).join(""):tocRow(c.pages[0],`${i+1}. ${name(c.pages[0])}`)).join("");
const head=p=>chap(p)+title(p);
const pic=(v,cls)=>v.src?`<img class="${cls}" src="${esc(v.src)}" alt="${esc(v.alt)}">`:`<div class="${cls} nopic"><b>그림 자리</b><span>${esc(v.alt)}</span></div>`;
const lead=()=>t("lead","lead","p","lead");
function visual(v,id){if(v.kind==="image")return v.src?`<div class="photo shot${v.tall?" tall":""}">${pic(v,"")}${t("photoCaption","visual.caption","p","")}</div>`:pic(v,"photo");const k=i=>"visual.items."+i;
 const b=v.kind==="nums"?`<div class="row">${each(v.items,i=>num(k(i)))}</div>${ART[id+".side"]||""}`
 :v.kind==="pyramid"?`<div class="pyr">${each(v.items,i=>`<div>${t("pyrHead",k(i)+".0")}${t("pyrNum",k(i)+".1","b")}</div>`)}</div>`
 :`<div class="row">${each(v.items,i=>`<div class="cell">${t("cellHead",k(i)+".0","b")}${t("cellText",k(i)+".1")}</div>`)}</div>`;
 return `<div class="visual ${v.kind}">${b}${"caption" in v?t("caption","visual.caption","p","cap"):""}</div>`}
// 주요성과 그림의 아이콘: 방패, 서버, 전구, 학사모, 트로피
const ICONS=['<path d="M12 3l7 3v5c0 5-3 8-7 10-4-2-7-5-7-10V6z"/><path d="M9 12l2 2 4-4"/>','<rect x="4" y="4" width="16" height="7" rx="1.5"/><rect x="4" y="13" width="16" height="7" rx="1.5"/><path d="M8 7.5h.01M8 16.5h.01M12 7.5h4M12 16.5h4"/>','<path d="M9 18h6M10 21h4M8.5 15A6 6 0 1 1 15.5 15c-.6.6-.8 1.3-.8 3H9.300c0-1.700-.2-2.400-.8-3z"/>','<path d="M2 9l10-5 10 5-10 5z"/><path d="M6 11.500V16c2 2.500 10 2.500 12 0v-4.500M22 9v6"/>','<path d="M7 4h10v5a5 5 0 0 1-10 0zM7 6H4c0 3 1 4.500 3.400 5M17 6h3c0 3-1 4.500-3.400 5M12 14v4M8 20.500h8"/>'];
const icon=i=>`<svg viewBox="0 0 24 24" aria-hidden="true">${ICONS[i]}</svg>`;
const T={
 photos:p=>chap(p)+each(p.photos,i=>`<div class="ph" style="top:${58+i*256}px">${pic(p.photos[i],"")}${t("caption",`photos.${i}.caption`,"p","")}</div>`),
 cover:p=>`<img src="assets/robot.jpg" alt="한국전력공사 로고가 새겨진 AI 로봇"><div class="sh"></div>${COVER_ART}<h1>${each(p.title,i=>t("coverTitle","title."+i))}</h1>${t("coverSub","sub","p","sub")}${t("org","org","p","org")}`,
 toc:()=>`<h2 class="title">차례</h2><nav class="toc">${toc()}</nav>`,
 std:p=>head(p)+lead()+visual(p.visual,p.id),
 story:p=>head(p)+t("storyLead","lead","p","lead")+`<div class="steps5">${each(p.steps,i=>`<div class="st">${icon(i)}<div><div class="sh1">${t("stepHead",`steps.${i}.0`,"b")}${t("stepFig",`steps.${i}.1`,"i")}</div>${t("stepText",`steps.${i}.2`,"p")}</div></div>`)}</div>`
  +`<div class="result">${icon(4)}<div><div class="sh1">${t("stepHead","result.0","b")}${t("stepFig","result.1","i")}</div>${t("resultText","result.2","p")}</div></div>`,
 figure:p=>chap(p)+pic(p,"figure")+t("caption","caption","p","cap"),
 detail:p=>chap(p)+each(p.blocks,i=>`<div class="block b${i+1}">${t("blockHead",`blocks.${i}.0`,"h3")}${t("blockText",`blocks.${i}.1`,"p")}${ART[`${p.id}.${i}`]||""}</div>`),
 stats:p=>head(p)+lead()+`<div class="hero">${num("hero")}</div><div class="grid">${each(p.nums,i=>num("nums."+i))}</div>`,
 table:p=>head(p)+`<div class="table">${each(p.rows,i=>`<div>${t("rowHead",`rows.${i}.0`,"b")}${t("rowText",`rows.${i}.1`)}</div>`)}</div>`,
 awards:p=>head(p)+`<div class="awards">${each(p.groups,g=>`<section>${t("awardGroup",`groups.${g}.name`,"h3")}${each(p.groups[g].items,i=>`<div class="aw">${icon(4)}<div>${t("awardName",`groups.${g}.items.${i}.0`,"b")}${t("awardHost",`groups.${g}.items.${i}.1`)}</div></div>`)}</section>`)}</div>`,
 back:p=>`<img src="assets/robot.jpg" alt="한국전력공사 로고가 새겨진 AI 로봇">`+COVER_ART.replace(/(id="|url\(#)(warm|dawn|sky)/g,"$1b-$2")+title(p)};
const stage=$("stage"),N=PAGES.length;
let at=1,shown=[],guard=()=>true;   // guard: 쪽을 넘겨도 되는지 수정 화면이 답합니다.
function render(){problems=[];
 stage.innerHTML=PAGES.map((p,i)=>{cur=i;const n=i+1;
 return `<section class="pg pg-${p.type}" id="page-${n}" aria-label="${n}쪽">${T[p.type](p)}${notes[p.id]?`<div class="note">${esc(notes[p.id])}</div>`:""}${["cover","back"].includes(p.type)?"":`<div class="foot"><span>${esc(FOOTER)}</span><span>${n}</span></div>`}</section>`}).join("");
 window.EBOOK_PROBLEMS=problems;problems.forEach(x=>console.warn("글자수 초과",x));draw()}
// 스마트폰 세로 화면에 맞춘 고정 판형 360 x 640. 화면 크기에 맞춰 통째로 확대, 축소합니다.
function draw(){const W=$("view").clientWidth,H=$("view").clientHeight,m=W<600?0:16;shown=[at];
 [...stage.children].forEach((x,i)=>x.hidden=i+1!==at);
 stage.style.transform=`scale(${Math.min(W/360,(H-m*2)/640)}) translate(-50%,-50%)`;
 $("no").textContent=at+" / "+N;$("prev").disabled=at===1;$("next").disabled=at===N}
function go(n){n=Math.max(1,Math.min(N,n));if(!shown.includes(n)&&!guard())return false;at=n;draw();history.replaceState(null,"","#"+at);return true}
const step=d=>{const n=d>0?shown.at(-1)+1:shown[0]-1;if(n>=1&&n<=N)go(n)};
$("prev").onclick=()=>step(-1);$("next").onclick=()=>step(1);$("toc").onclick=()=>go(2);
stage.addEventListener("click",e=>{const a=e.target.closest(".toc a");if(a){e.preventDefault();if(document.body.classList.contains("editing")&&e.target.closest("[data-slot]"))return;go(+a.getAttribute("href").slice(1))}});
addEventListener("keydown",e=>{if(e.target.closest?.("textarea,input"))return;if(["ArrowRight","PageDown"].includes(e.key))step(1);if(["ArrowLeft","PageUp"].includes(e.key))step(-1)});
let x0=null;$("view").addEventListener("touchstart",e=>{x0=e.touches.length===1?e.touches[0].clientX:null},{passive:true});
$("view").addEventListener("touchend",e=>{if(x0===null)return;const d=e.changedTouches[0].clientX-x0;if(Math.abs(d)>45)step(d<0?1:-1);x0=null});
addEventListener("resize",draw);addEventListener("hashchange",()=>go(+location.hash.slice(1)||1));
at=Math.max(1,Math.min(N,+location.hash.slice(1)||1));render();
window.EBOOK={base,value,hint,len,draw,go,render,setEdits(e){edits=e},setGuard(f){guard=f}};
})();
