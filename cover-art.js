/* 표지 그림: 로봇 머리 위에 둥글게 놓인, 불 켜진 마을과 전력망. 금빛 선과 점은 AI가 전기의 흐름을 고르는 모습입니다. */
const COVER_ART=(()=>{
const CX=203,CY=318,R=192;                       // 마을이 놓이는 둥근 땅 (머리 윤곽을 따라감)
const rad=a=>a*Math.PI/180,pt=(a,r=R)=>[CX+r*Math.sin(rad(a)),CY-r*Math.cos(rad(a))].map(v=>+v.toFixed(1));
const on=(a,body,s=1)=>{const[x,y]=pt(a);return `<g transform="translate(${x} ${y}) rotate(${a}) scale(${s})">${body}</g>`};
const house=(w,h,wall,roof)=>`<path d="M${-w/2-3} ${-h}L0 ${-h-w*.55}L${w/2+3} ${-h}z" fill="${roof}"/><rect x="${-w/2}" y="${-h}" width="${w}" height="${h+2}" fill="${wall}"/><circle cx="0" cy="${-h*.55}" r="${w*.9}" fill="url(#warm)"/><rect x="${-w*.3}" y="${-h*.75}" width="${w*.24}" height="${h*.36}" rx="1" fill="#fff3c4"/><rect x="${w*.07}" y="${-h*.75}" width="${w*.24}" height="${h*.36}" rx="1" fill="#fff3c4"/>`;
const tree=(r,c)=>`<path d="M0 2V${-r*1.4}" stroke="#7a4a32" stroke-width="2"/><circle cx="0" cy="${-r*1.9}" r="${r}" fill="${c}"/>`;
const H=58,tower=`<path d="M-10 2L-3-${H}H3L10 2M-15-${H-10}H15M-12-${H-22}H12M-7-24L6-36M7-24L-6-36M-9-6L7-24M9-6L-7-24" fill="none" stroke="#ffe3ae" stroke-width="1.900" stroke-linecap="round" stroke-linejoin="round"/>`;
const wind=`<path d="M0 2V-46" stroke="#fff1d6" stroke-width="2.400" stroke-linecap="round"/>${[20,140,260].map(a=>`<path d="M0-46c3-6 3-14 0-22-3 8-3 16 0 22z" fill="#fff1d6" transform="rotate(${a} 0 -46)"/>`).join("")}<circle cx="0" cy="-46" r="2.600" fill="#f7b955"/>`;
// 철탑 팔 끝의 실제 위치: 각도 a, 옆으로 dx, 높이 h
const arm=(a,dx,h)=>{const[x,y]=pt(a),t=rad(a);return[x+dx*Math.cos(t)+h*Math.sin(t),y+dx*Math.sin(t)-h*Math.cos(t)]};
const T=[-35,0,35],wires=[],dots=[];
const wire=(p,q,sag)=>{const m=[(p[0]+q[0])/2,(p[1]+q[1])/2+sag];wires.push(`M${p.map(v=>v.toFixed(1))}Q${m.map(v=>v.toFixed(1))} ${q.map(v=>v.toFixed(1))}`);
 for(const k of [.25,.5,.75])dots.push([0,1].map(i=>(1-k)**2*p[i]+2*k*(1-k)*m[i]+k*k*q[i]))};
for(let i=0;i<2;i++){wire(arm(T[i],15,H-10),arm(T[i+1],-15,H-10),6);wire(arm(T[i],12,H-22),arm(T[i+1],-12,H-22),6)}
wire([-8,128],arm(T[0],-15,H-10),6);wire(arm(T[2],15,H-10),[368,128],6);
const arc=(a,b,r)=>`M${pt(a,r)}A${r} ${r} 0 0 1 ${pt(b,r)}`;
return `<svg class="cover-art" viewBox="0 10 360 250" aria-hidden="true"><defs>
<radialGradient id="warm"><stop offset="0" stop-color="#ffc766" stop-opacity=".75"/><stop offset="1" stop-color="#ffc766" stop-opacity="0"/></radialGradient>
<radialGradient id="dawn"><stop offset="0" stop-color="#ffb35c" stop-opacity=".72"/><stop offset=".45" stop-color="#f58b4c" stop-opacity=".34"/><stop offset="1" stop-color="#f58b4c" stop-opacity="0"/></radialGradient><mask id="sky" maskUnits="userSpaceOnUse" x="-60" y="-40" width="480" height="320"><rect x="-60" y="-40" width="480" height="320" fill="#fff"/><circle cx="${CX}" cy="${CY}" r="${R}" fill="#000"/></mask></defs>
<g mask="url(#sky)"><ellipse cx="${CX}" cy="125" rx="215" ry="115" fill="url(#dawn)"/></g>
<path d="${arc(-54,50,R)}" fill="none" stroke="#ffd58a" stroke-width="3" stroke-linecap="round"/>
${on(-49,wind,.85)}${on(-42.5,tree(6,"#f0a94e"))}${on(-35,tower)}${on(-26,house(18,17,"#f2a45c","#b8502f"))}${on(-19,tree(7,"#e9b44c"))}${on(-11.5,house(21,20,"#ea8a55","#a8452f"))}
${on(0,tower)}${on(10,house(18,17,"#f4b169","#b8502f"))}${on(17.5,house(16,24,"#e8804f","#a8452f"))}${on(25,tree(7,"#f0a94e"))}${on(35,tower)}${on(44,house(17,15,"#f2a45c","#a8452f"))}
<path d="${wires.join("")}" fill="none" stroke="#ffcf73" stroke-width="1.500" stroke-linecap="round"/>
${dots.map(([x,y],i)=>`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="7" fill="url(#warm)"/><circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${i%3===1?2.4:1.6}" fill="#fff6d8"/>`).join("")}</svg>`;
})();
