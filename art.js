/* 자세히 쪽의 단락 그림. 316 x 100 칸에 작은 그림 조각을 배치해 만듭니다.
   ART의 이름은 "쪽id.단락번호"(0부터)이고, 지우면 그 단락의 그림이 사라집니다. */
const ART=(()=>{
const D="#0b3a50",T="#11617e",L="#8fb7c6",W="#fff",G="#f0b63f",P="#cfe0e6";
const at=(x,y,s,body)=>`<g transform="translate(${x} ${y}) scale(${s})">${body}</g>`;
const line=(d,c=T,w=2.5,x="")=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${x}/>`;
const box=(x,y,w,h,c,r=3)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}"/>`;
const dot=(x,y,r,c)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;
const fill=(d,c)=>`<path d="${d}" fill="${c}"/>`;
// 그림 조각: 가운데가 (0,0), 크기는 약 56 x 56
const O={
 person:(c=T)=>dot(0,-13,9,c)+fill("M-17 22c0-15 6-22 17-22s17 7 17 22z",c),
 data:(c=T)=>[14,0,-14].map(y=>fill(`M-22 ${y-6}v11c0 8 44 8 44 0v-11z`,c)+`<ellipse cx="0" cy="${y-6}" rx="22" ry="6" fill="${L}"/>`).join(""),
 chip:(c=D)=>line("M-10-28v56M0-28v56M10-28v56M-28-10h56M-28 0h56M-28 10h56",L,3)+box(-20,-20,40,40,c,6)+`<text x="0" y="6.500" text-anchor="middle" font-size="18" font-weight="800" fill="${W}">AI</text>`,
 npu:()=>line("M-10-28v56M0-28v56M10-28v56M-28-10h56M-28 0h56M-28 10h56",L,3)+box(-20,-20,40,40,T,6)+fill("M4-15l-15 18h9l-3 13 15-19H1z",G),
 server:(c=D)=>box(-18,-27,36,54,c,4)+[-18,-3,12].map(y=>box(-13,y-3,26,9,T,2)+dot(8,y+1.5,2,G)+line(`M-9 ${y+1.5}h9`,L,2)).join(""),
 gear:(c=T)=>[0,45,90,135].map(a=>`<rect x="-5" y="-25" width="10" height="50" rx="2.500" fill="${c}" transform="rotate(${a})"/>`).join("")+dot(0,0,18,c)+dot(0,0,7,W),
 doc:(c=W)=>`<path d="M-17-25h23l11 11v39h-34z" fill="${c}" stroke="${T}" stroke-width="2.500" stroke-linejoin="round"/>`+line("M6-25v11h11",T)+line("M-9-6h18M-9 3h18M-9 12h11",L),
 shield:(c=T)=>fill("M0-27l22 8v16c0 15-9 24-22 30-13-6-22-15-22-30v-16z",c)+line("M-9 0l7 7 12-13",W,4),
 cloud:(c=L)=>fill("M-20 16a13 13 0 0 1-1-26 18 18 0 0 1 34-5 15.500 15.500 0 0 1 8 31z",c),
 phone:()=>box(-15,-27,30,54,D,6)+box(-11,-20,22,37,W,2)+at(0,-2,.5,O.bell()),
 bell:(c=G)=>fill("M0-24c12 0 16 9 16 20 0 9 3 13 6 17h-44c3-4 6-8 6-17 0-11 4-20 16-20z",c)+fill("M-7 17h14a7 7 0 0 1-14 0z",c),
 tower:(c=D)=>line("M-15 27L-4-27H4L15 27M-20-13h40M-15-2h30M-9 0L11 14M9 0l-20 14M-20-13v5M20-13v5M-12 14h24",c,2.6),
 house:(c=T)=>fill("M-25 0L0-24 25 0h-6v24h-38V0z",c)+box(-6,7,12,17,W,1),
 factory:(c=T)=>fill("M-27 25V-3l15 9V-3l15 9v-31h9l3 50z",c)+box(-20,11,7,7,W,1)+box(-6,11,7,7,W,1),
 building:(c=T)=>box(-15,-25,30,50,c,2)+[-18,-7,4].map(y=>box(-9,y,6,6,W,1)+box(3,y,6,6,W,1)).join("")+box(-4,15,8,10,W,1),
 bubble:(c=T)=>fill("M-20-18h40a5 5 0 0 1 5 5v20a5 5 0 0 1-5 5H-6l-10 11V12h-4a5 5 0 0 1-5-5v-20a5 5 0 0 1 5-5z",c),
 talk:(c=T)=>O.bubble(c)+line("M-14-7h28M-14 2h17",W,3),
 yes:(c=T)=>O.bubble(c)+line("M-9-3l7 7 12-13",W,4),
 laptop:()=>box(-24,-21,48,33,D,4)+box(-19,-16,38,23,W,1)+box(-31,14,62,6,T,3),
 code:()=>box(-27,-22,54,44,D,5)+dot(-20,-15,2,G)+dot(-13,-15,2,L)+line("M-10-3l-8 7 8 7M10-3l8 7-8 7M3-5l-6 18",W,3),
 lens:()=>`<circle cx="-4" cy="-4" r="17" fill="none" stroke="${G}" stroke-width="5"/>`+line("M9 9l15 15",G,6.5),
 lock:(c=D)=>line("M-10-4v-9a10 10 0 0 1 20 0v9",c,5)+box(-18,-4,36,28,c,5)+dot(0,8,4,G)+line("M0 9v6",G,3),
 door:()=>box(-20,-27,40,54,L,2)+box(-15,-22,30,49,W,0)+fill("M-15-22l19 7v42l-19 0z",T)+dot(-1,5,2.2,G),
 globe:()=>dot(0,0,24,T)+line("M-24 0h48M0-24c-15 14-15 34 0 48M0-24c15 14 15 34 0 48M-20-12h40M-20 12h40",W,2),
 bars:()=>box(-24,6,11,18,L,1)+box(-8,-4,11,28,T,1)+box(8,-18,11,42,D,1),
 trophy:()=>line("M-15-18h-9c0 10 3 15 12 16M15-18h9c0 10-3 15-12 16",G,4)+fill("M-16-25h32v14c0 11-6 18-16 18s-16-7-16-18z",G)+box(-3,5,6,12,G,0)+box(-13,16,26,8,D,2),
 cert:()=>box(-27,-21,54,38,W,3)+`<rect x="-27" y="-21" width="54" height="38" rx="3" fill="none" stroke="${T}" stroke-width="2.500"/>`+line("M-17-10h34M-17-1h18",L)+fill("M8 10l-3 18 8-5 8 5-3-18z",T)+dot(13,7,9,G),
 cap:()=>fill("M-30-8L0-21 30-8 0 5z",D)+fill("M-17 1v12c5 8 29 8 34 0V1L0 9z",T)+line("M26-7v18",G,3)+dot(26,13,3.5,G),
 book:()=>fill("M0-17c-8-6-18-7-28-5v38c10-2 20-1 28 5 8-6 18-7 28-5v-38c-10-2-20-1-28 5z",T)+line("M0-16v35",W,2.5)+line("M-20-10c5 0 9 1 13 3M-20 0c5 0 9 1 13 3M20-10c-5 0-9 1-13 3M20 0c-5 0-9 1-13 3",L),
 robot:()=>line("M0-20v-8",D,3)+dot(0,-28,4,G)+box(-24,-20,48,38,D,9)+box(-17,-12,34,20,W,6)+dot(-8,-2,3.6,T)+dot(8,-2,3.6,T)+box(-30,-7,5,13,T,2)+box(25,-7,5,13,T,2)+line("M-6 13h12",L,2.5),
 plane:(c=T)=>fill("M27-3c0 3-3 4-7 4H7L-4 21h-7l6-20h-13l-5 7h-5l3-11-3-11h5l5 7h13l-6-20h7L7-7h13c4 0 7 1 7 4z",c),
 heart:(c=G)=>fill("M0 21C-34-1-22-23-9-21c5 0 8 4 9 7 1-3 4-7 9-7 13-2 25 20-9 42z",c),
 clock:()=>dot(0,0,23,G)+dot(0,0,18,W)+line("M0-11V0l8 6",D,3.5),
 bolt:(c=G)=>fill("M6-26l-22 30h13l-5 22 23-31H2z",c),
 eye:()=>fill("M-26 0c13-20 39-20 52 0-13 20-39 20-52 0z",T)+dot(0,0,10,W)+dot(0,0,5.5,D),
 target:()=>dot(0,0,25,T)+dot(0,0,17,W)+dot(0,0,9,G)};
const o=(n,x,y=50,s=1,c)=>at(x,y,s,O[n](c));
const arrow=(a,b,y=50,c=T)=>line(`M${a} ${y}H${b}M${b-7} ${y-6}l7 6-7 6`,c,3);
const ground=(y=78)=>line(`M14 ${y}h288`,L,2);
const scene=(label,...b)=>`<svg class="art" viewBox="0 0 316 100" role="img" aria-label="${label}">${b.join("")}</svg>`;
const side=(label,...b)=>`<svg class="side" viewBox="0 0 132 200" role="img" aria-label="${label}">${b.flat().join("")}</svg>`;
return {
"advisory-more.0":scene("데이터를 다듬어 AI가 쓰는 모습",o("data",58),arrow(94,120),o("gear",158),arrow(196,222),o("chip",260)),
"advisory-more.1":scene("안전하게 지키며 데이터의 문을 여는 모습",ground(),o("shield",50,50),arrow(80,102),o("door",138,51),arrow(168,190),o("person",218,57,.95,L),o("person",246,56,1,T),o("person",274,57,.95,D)),
"forum-more.0":scene("여러 분야 전문가가 의견을 나누는 모습",o("talk",70,27,.75),o("bubble",158,24,.75,G),o("talk",246,27,.75,D),o("person",48,70,.95,D),o("person",92,70,.95,T),o("person",136,70,.95,L),o("person",180,70,.95,D),o("person",224,70,.95,T),o("person",268,70,.95,L)),
"forum-more.1":scene("공항, 발전소, 클라우드, 업무 AI 사례",o("plane",46,50,.95),o("factory",122,50,.95,D),o("cloud",196,50,1.05,T),o("robot",268,53,.9)),
"cert-more.0":scene("발전설비의 이상 신호를 감지해 경보를 울리는 모습",o("factory",50,50,1.05),line("M90 54h28l7-9 7 9h10l9-32 11 55 9-23h28",D,3),line("M151 22l11 55",G,4),o("bell",254,52,1.05),line("M222 38c-4 8-4 17 0 25M286 38c4 8 4 17 0 25",G,3.5)),
"cert-more.1":scene("위험관리, 설명, 이용자 보호, 관리와 감독, 문서 관리",[["shield",36,.68,T],["talk",97,.68,T],["heart",158,.68,G],["eye",219,.72],["doc",280,.68]].map(([n,x,s,c])=>dot(x,50,27,W)+o(n,x,50,s,c)).join("")),
"infra-more.0":scene("외부의 GPU 자원을 빌려 사내에서 개발하는 모습",o("cloud",78,52,1.75,W),o("server",66,54,.62),o("server",94,54,.62),arrow(140,172),o("laptop",226,51,1.15),o("chip",226,43.5,.36)),
"infra-more.1":scene("수요에 맞춰 서버를 단계적으로 늘리는 모습",ground(80),o("server",46,61,.7),o("server",110,58,.8),o("server",142,58,.8),o("server",206,53,1),o("server",246,53,1),o("server",286,53,1),line("M40 32C90 28 130 24 174 14M165 11l9 3-5 8",G,3.5)),
"aidc-more.0":scene("전기를 아끼는 국산 AI반도체",o("npu",66,50,1.15),arrow(108,134),o("server",164,50),arrow(192,218),o("bolt",248,50,1),line("M282 26v44M274 61l8 9 8-9",T,4)),
"aidc-more.1":scene("전력망과 데이터센터가 전력을 주고받는 모습",ground(80),o("tower",56,52,1),o("server",246,53,.95),o("server",282,53,.95),line("M92 40c16-14 28-14 44 0s28 14 44 0 20-12 34-4M206 31l8 5-6 8",G,3.5),line("M214 62c-16 12-28 12-44 0s-28-12-44 0-20 10-34 3M100 58l-8 7 9 5",T,3)),
"platform-more.0":scene("업무 성격에 맞는 AI를 골라 쓰는 모습",o("globe",50,50,1.05),line("M118 50H86M93 44l-7 6 7 6",T,3),o("person",158,51,1.2,D),arrow(198,230),o("lock",266,50,1.05,T)),
"platform-more.1":scene("개발 도구로 전력설비 특화 서비스를 만드는 모습",o("code",54,50,1),line("M100 50h16M108 42v16",T,3.5),o("gear",152,50,.95),arrow(188,214),o("tower",254,50,1.05),o("bolt",286,32,.45)),
"sol-standard-more.0":scene("두 개의 상을 받은 모습",o("trophy",116,52,1.25),o("trophy",200,52,1.25),[[62,30],[158,20],[254,30],[44,66],[272,66]].map(([x,y])=>fill(`M${x} ${y-8}l2.500 5.500 5.500 2.500-5.500 2.500-2.500 5.500-2.500-5.500-5.500-2.500 5.500-2.500z`,T)).join("")),
"sol-standard-more.1":scene("더 많은 문서를 익혀 정확히 답하는 모습",o("doc",42,46,.95),o("doc",56,50,.95),o("doc",70,54,.95),arrow(100,124),o("chip",160,50),arrow(196,220),o("target",258,50,1.05),line("M258 50l24-26",D,3.5)),
"sol-bill-more.0":scene("사용량 급증을 예측해 휴대폰으로 알리는 모습",ground(82),box(32,60,16,22,L,1),box(56,54,16,28,L,1),box(80,58,16,24,L,1),box(104,50,16,32,T,1),box(128,20,16,62,G,1),line("M26 42h126",D,2,'stroke-dasharray="5 6"'),arrow(168,200),o("phone",246,49,1.25)),
"sol-bill-more.1":scene("주택에서 공장으로 서비스를 넓히는 모습",ground(80),o("house",54,56,1),arrow(94,128),o("building",164,54,1.02,D),arrow(192,218),o("factory",264,54,1.04)),
"sol-welfare-more.0":scene("네 기관이 함께 이웃을 돌보는 모습",line("M60 28L158 50 60 74M256 28L158 50l98 24",L,3),dot(158,50,30,W),o("heart",158,51,.95),[["tower",60,28],["person",256,28],["building",60,74],["cloud",256,74]].map(([n,x,y])=>dot(x,y,21,W)+o(n,x,y,.55,n==="cloud"?T:undefined)).join("")),
"sol-welfare-more.1":scene("한 가구를 살펴본 뒤 여러 가구로 넓히는 모습",ground(80),o("house",58,57,.95),o("lens",68,46,1.05),arrow(112,142),o("house",178,62,.72),o("house",222,62,.72,G),o("house",266,62,.72,D)),
"sol-fast-more.0":scene("파워북을 네 기관과 함께 쓰는 모습",line("M158 50L48 28M158 50L48 74M158 50l110-22M158 50l110 24",L,3),dot(158,50,36,W),o("book",158,51,1),[[48,28],[48,74],[268,28],[268,74]].map(([x,y],i)=>dot(x,y,21,W)+o("building",x,y,.55,i%2?D:T)).join("")),
"sol-fast-more.1":scene("다음 기수로 점점 커지는 팀",o("person",46,56,1,L),arrow(76,98),o("person",124,57,.95,T),o("person",150,56,1,T),arrow(180,202),o("person",228,57,.95,D),o("person",280,57,.95,D),o("person",254,54,1.1,G)),
"culture-more.0":scene("활용, 융합, 개발로 올라가는 배움의 계단",box(24,74,84,16,L,2),box(116,60,84,30,T,2),box(208,46,84,44,D,2),o("book",66,56,.62),o("laptop",158,44,.68),o("gear",250,26,.68)),
"culture-more.1":scene("진단하고 배워 인증받고 다음 교육으로 나아가는 모습",o("lens",44,50,.9),arrow(72,92),o("cap",130,50,.95),arrow(168,188),o("cert",226,50,.92),line("M262 64c14-2 20-14 20-32M274 39l8-8 8 8",G,4)),
"goals2027-more.0":scene("전력망, 전력거래, 고객서비스, 일하는 방식",[["tower",44,.78],["bars",120,.85],["yes",196,.8],["laptop",272,.72]].map(([n,x,s])=>dot(x,50,32,W)+o(n,x,50,s)).join("")),
"goals2027-more.1":scene("반복업무는 AI가 맡고 사람은 핵심업무에 집중하는 모습",o("doc",38,46,.85),o("doc",50,50,.85),o("doc",62,54,.85),arrow(88,110),o("robot",150,54,1),arrow(188,210),o("person",240,54,1.1,T),o("clock",280,36,.7)),
// 남색 숫자 칸의 오른쪽 그림. 132 x 200 칸이고 이름은 "쪽id.side"
"infra.side":side("GPU가 가득 꽂힌 서버",box(20,10,92,166,T,8),[22,58,94,130].map(y=>box(29,y,74,29,"#0a3042",4)+[36,50,64].map(x=>box(x,y+7,9,15,L,1.5)).join("")+dot(84,y+14.5,3,G)+dot(94,y+14.5,3,G)).join(""),box(30,176,14,7,L,2),box(88,176,14,7,L,2),dot(104,164,27,"#0b3a50"),dot(104,164,23,G),at(104,164,.68,O.bolt(D))),
"sol-standard.side":side("쌓인 규정에서 답을 찾아 주는 모습",`<g transform="rotate(-7 52 118)">${box(12,66,76,102,L,5)}</g>`,box(22,62,76,106,W,5),line("M34 82h34M34 97h52M34 112h52M34 127h30M34 142h22",L,4),box(32,91,56,12,"#f8dc9c",3),line("M36 97h46",T,4),at(92,32,1.25,O.bubble(G)),[78,92,106].map(x=>dot(x,28,4,D)).join(""),`<circle cx="88" cy="142" r="21" fill="#dcebf0" stroke="${G}" stroke-width="7"/>`,line("M104 158l18 20",G,9),line("M79 142l7 7 12-13",T,4.5)),
"sol-bill.side":side("전기요금이 늘기 전에 휴대폰으로 알리는 모습",box(22,14,82,168,L,14),box(28,22,70,152,W,8),box(52,26,22,5,L,2.5),box(38,132,10,26,L,2),box(52,122,10,36,L,2),box(66,110,10,48,T,2),box(80,92,10,66,G,2),line("M35 161h58",L,2),box(36,44,54,34,P,6),at(63,61,.75,O.bolt(T)),dot(104,34,26,"#0b3a50"),dot(104,34,22,G),at(104,34,.62,O.bell(D))),
"culture.side":side("많은 직원이 함께 배우는 모습",at(66,44,1.45,fill("M-30-8L0-21 30-8 0 5z",W)+fill("M-17 1v12c5 8 29 8 34 0V1L0 9z",L)+line("M26-7v18",G,3)+dot(26,13,3.5,G)),o("person",30,122,1,T),o("person",102,122,1,T),o("person",66,118,1.15,G),o("person",16,164,1,L),o("person",49,164,1,W),o("person",83,164,1,W),o("person",116,164,1,L))
};
})();
