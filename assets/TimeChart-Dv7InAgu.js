import{c as e,i as t,l as n,n as r,t as i,u as a}from"./preact-CN_i4WcB.js";import{Nt as o,d as s,fn as c,h as l,mt as u,o as d,rt as f,t as p,tt as m,wt as h}from"./useDevice-5yQX2lMn.js";import{Et as g,Nt as _,St as v,an as y,ht as b,ut as x,xt as S,yt as C}from"./settings-BHjcYa-P.js";var w=Object.defineProperty,T=(e,t)=>{let n=Object.setPrototypeOf({},null);for(var r in e)w(n,r,{get:e[r],enumerable:!0});return t&1||w(n,Symbol.toStringTag,{value:`Module`}),t&2?n:Object.preventExtensions(n)},E=T({DEFAULT_PREFS:()=>O,getPrefs:()=>L,loadPrefs:()=>R,onPrefsChange:()=>B,prefs:()=>P,resetPrefs:()=>ee,setPrefs:()=>z,subscribe:()=>V}),D=`triple-point.prefs`,O={uiScale:1,reducedMotion:!1,quality:c().touch?`medium`:`high`,frameRate:`balanced`,volume:{master:.8,music:.6,world:.8,ui:.7},muted:!1,autosaveMinutes:1},k=[`low`,`medium`,`high`,`ultra`],A=[`saver`,`balanced`,`max`];function j(e){let t=e&&typeof e==`object`?e:{},n=(e,t,n,r)=>typeof e==`number`&&isFinite(e)?Math.max(t,Math.min(n,e)):r,r=t.volume??{};return{uiScale:n(t.uiScale,.75,1.6,O.uiScale),reducedMotion:typeof t.reducedMotion==`boolean`?t.reducedMotion:typeof matchMedia==`function`&&matchMedia(`(prefers-reduced-motion: reduce)`).matches,quality:k.includes(t.quality)?t.quality:O.quality,frameRate:A.includes(t.frameRate)?t.frameRate:O.frameRate,volume:{master:n(r.master,0,1,O.volume.master),music:n(r.music,0,1,O.volume.music),world:n(r.world,0,1,O.volume.world),ui:n(r.ui,0,1,O.volume.ui)},muted:!!t.muted,autosaveMinutes:[0,1,3,5,10,15].includes(t.autosaveMinutes)?t.autosaveMinutes:O.autosaveMinutes,lastSeed:typeof t.lastSeed==`number`?t.lastSeed:void 0,launchCamera:typeof t.launchCamera==`boolean`?t.launchCamera:void 0}}function M(e){let t=e;return t&&typeof t==`object`&&!t.v&&t.autosaveMinutes===3?{...t,autosaveMinutes:O.autosaveMinutes}:e}function N(){try{return j(M(JSON.parse(localStorage.getItem(D)??`null`)))}catch{return j(null)}}var P={value:N()},F=new Set;function I(e){try{for(let t of[`master`,`music`,`world`,`ui`])o.setVolume(t,e.volume[t]);o.setMuted(e.muted)}catch{}}I(P.value),typeof window<`u`&&addEventListener(`storage`,e=>{if(e.key===D||e.key===null){P.value=N(),I(P.value);for(let e of F)e(P.value);try{dispatchEvent(new Event(`tp:prefs`))}catch{}}});function L(){return P.value}var R=L;function z(e){let t=j({...P.value,...e,volume:{...P.value.volume,...e.volume??{}}});P.value=t;try{localStorage.setItem(D,JSON.stringify({...t,v:2}))}catch{}I(t);for(let e of F)e(t);try{dispatchEvent(new Event(`tp:prefs`))}catch{}return t}function ee(){return z({...O,volume:{...O.volume}})}function B(e){return F.add(e),()=>{F.delete(e)}}var V=B,H=273.16,U=6.11657,W=647.096,G=220640,te=62.8,K={T:288.15,P:1013.25};function q(e){let t=e/H,n=-21.2144006*t**.00333333333+27.3203819*t**1.20666667-6.1059813*t**1.70333333;return U*Math.exp(n/t)}function J(e){if(e>647.096)return NaN;let t=1-e/W,n=-7.85951783*t+1.84408259*t**1.5-11.7866497*t**3+22.6807411*t**3.5-15.9618719*t**4+1.80122502*t**7.5;return G*Math.exp(W/e*n)}function ne(e){let t=e/H;return U*(1+1195393.37*(1-t**3)+80818.3159*(1-t**25.75)+3338.2686*(1-t**103.75))}function re(e){if(e<=6.11657)return H;let t=251.165,n=H;for(let r=0;r<60;r++){let r=(t+n)/2;ne(r)>e?t=r:n=r}return(t+n)/2}function ie(e){let t=54.842763-6763.22/e-4.21*Math.log(e)+367e-6*e+Math.tanh(.0415*(e-218.8))*(53.878-1331.22/e-9.44523*Math.log(e)+.014025*e);return Math.exp(t)/100}function ae(e){if(e<6.11657)return NaN;if(e>=220640)return W;let t=H,n=W;for(let r=0;r<60;r++){let r=(t+n)/2;J(r)<e?t=r:n=r}return(t+n)/2}function oe(e,t){return e>=647.096&&t>=220640?`supercritical`:e<273.16?t<q(e)?`vapour`:t<ne(e)?`solid`:`liquid`:e>647.096?`vapour`:t>J(e)?`liquid`:`vapour`}function se(e){return e<6.11657?null:[re(e),ae(e)]}var ce=e=>123e8*Math.exp(-3168/e),le={T0:150,T1:400,logP0:-2,logP1:4},ue={T0:170,T1:330,logP0:-1,logP1:3.5};function de(e,t,n,r,i){let a=[],o=10**(i.logP0-.5),s=10**(i.logP1+.5);for(let i=0;i<=r;i++){let c=t+(n-t)*i/r,l=e(c);isFinite(l)&&a.push([c,Math.max(o,Math.min(s,l))])}return a}function fe(e,t=40){let n=[],r=10**(e.logP1+.5);for(let e=0;e<=t;e++){let i=U*(r/U)**+(e/t);n.push([re(i),i])}return n}var pe=T({PhaseDiagram:()=>De,PhaseFigure:()=>_e,meltingP:()=>ne}),me={l:58,r:18,t:30,b:40},he={l:3,r:3,t:3,b:3};function ge(e,t,n,r){let i=n?he:me,a=e-i.l-i.r,o=t-i.t-i.b,s=e=>i.l+(e-r.T0)/(r.T1-r.T0)*a,c=e=>i.t+(r.logP1-Math.log10(Math.max(1e-12,e)))/(r.logP1-r.logP0)*o,l=(e,t)=>({T:r.T0+(e-i.l)/a*(r.T1-r.T0),P:10**(r.logP1-(t-i.t)/o*(r.logP1-r.logP0))}),u=e=>e.map(([e,t])=>`${s(e).toFixed(1)},${c(t).toFixed(1)}`).join(` `),d=n?36:120,f=de(q,r.T0,H,d,r),p=de(J,H,Math.min(r.T1,W),d,r),m=fe(r,n?12:40),h=10**(r.logP1+.5),g=10**(r.logP0-.5),_=u([[r.T0-5,f[0][1]],...f,...m,[r.T0-5,h]]),v=u([...m,[r.T1+5,h],[r.T1+5,p[p.length-1][1]],...p.slice().reverse()]),y=u([[r.T0-5,g],[r.T0-5,f[0][1]],...f,...p,[r.T1+5,p[p.length-1][1]],[r.T1+5,g]]),b=e=>e.map(([e,t],n)=>`${n?`L`:`M`}${s(e).toFixed(1)} ${c(t).toFixed(1)}`).join(``),x=Math.max(r.T0,200),S=n?``:b(de(ie,x,H,40,r)),C=n?``:b(de(ce,r.T0,220,60,r).filter(([,e])=>e<=10**r.logP1)),w=e=>e.map(([e,t])=>[s(e),c(t)]);return{pad:i,W:a,H:o,X:s,Y:c,inv:l,solid:_,liquid:v,vapour:y,sub:b(f),vap:b(p),melt:b(m),superc:S,co2:C,subS:w(f),vapS:w(p)}}function _e(n){let{width:o,height:s,compact:c=!1,earned:l=0,dot:u,trail:d,forecast:f,pole:p,start:m,interactive:h,intro:g,caption:_,marks:v}=n,y=n.view??(c?ue:le),b=r(()=>ge(o,s,c,y),[o,s,c,y.T0,y.T1,y.logP0,y.logP1]),{X:x,Y:S,pad:C,W:w,H:T}=b,[E,D]=e(null),O=t(null),k=r(()=>`pd`+Math.random().toString(36).slice(2,8),[]),A=l>=3,j=`url(#${k}-clip)`,M=[],N=[];if(!c){for(let e=Math.ceil(y.logP0);e<=Math.floor(y.logP1);e++){let t=S(10**e);M.push(i(`path`,{d:`M${C.l} ${t}H${C.l+w}`,class:`pd-grid-major`},`d`+e)),N.push(i(`text`,{x:C.l-7,y:t+3,class:`pd-axis-txt`,"text-anchor":`end`,children:e>=3?`${10**(e-3)} bar`:e>=0?String(10**e):`0.${`0`.repeat(-e-1)}1`},`dl`+e));for(let t=2;t<=9;t++){let n=t*10**e;if(Math.log10(n)>y.logP1)break;M.push(i(`path`,{d:`M${C.l} ${S(n)}H${C.l+w}`,class:`pd-grid-minor`},`m${e}-${t}`)),N.push(i(`path`,{d:`M${C.l-3} ${S(n)}H${C.l}`,class:`pd-tick`},`mt${e}-${t}`))}N.push(i(`path`,{d:`M${C.l-6} ${t}H${C.l}`,class:`pd-tick`},`dt`+e))}for(let e=Math.ceil(y.T0/10)*10;e<=y.T1;e+=10){let t=x(e),n=e%50==0;M.push(i(`path`,{d:`M${t} ${C.t}V${C.t+T}`,class:n?`pd-grid-major`:`pd-grid-minor`},`t`+e)),N.push(i(`path`,{d:`M${t} ${C.t+T}v${n?6:3}`,class:`pd-tick`},`tt`+e)),n&&N.push(i(`text`,{x:t,y:C.t+T+17,class:`pd-axis-txt`,"text-anchor":`middle`,children:e},`tl`+e))}for(let e=-100;e<=120;e+=50){let t=e+273.15;if(t<y.T0||t>y.T1)continue;let n=x(t);N.push(i(`path`,{d:`M${n} ${C.t}v-5`,class:`pd-tick`},`c`+e)),N.push(i(`text`,{x:n,y:C.t-9,class:`pd-axis-txt is-c`,"text-anchor":`middle`,children:e===0?`0 °C`:`${e<0?`−`:``}${Math.abs(e)}`},`cl`+e))}}let P=r(()=>{if(!d||d.length<2)return[];let e=[],t=Math.min(8,d.length-1),n=(d.length-1)/t;for(let r=0;r<t;r++){let i=Math.floor(r*n),a=Math.min(d.length-1,Math.ceil((r+1)*n)),o=``;for(let e=i;e<=a;e++)o+=`${e===i?`M`:`L`}${x(d[e].T).toFixed(1)} ${S(d[e].P).toFixed(1)}`;e.push({d:o,o:.18+.82*((r+1)/t)})}return e},[d,b]),F=r(()=>{if(!f||f.length<2)return null;let e=``;return f.forEach((t,n)=>{e+=`${n?`L`:`M`}${x(t.T).toFixed(1)} ${S(t.P).toFixed(1)}`}),e},[f,b]),I=e=>{if(!h||!O.current)return;let t=O.current.getBoundingClientRect(),n=(e.clientX-t.left)*o/t.width,r=(e.clientY-t.top)*s/t.height;n<C.l||n>C.l+w||r<C.t||r>C.t+T?D(null):D(b.inv(n,r))},L=u&&isFinite(u.T)&&isFinite(u.P),R=x(H),z=S(U),ee=f&&f.length>1?f[f.length-1]:null,B=ve(o,y,s),V=c?null:Te({X:x,Y:S,pad:C,W:w,H:T,view:y,tpx:R,tpy:z,caption:!!_,liquidEarned:A,dot:L?u:null,fcEnd:ee,pole:p??null,start:m??null,txt:B,subS:b.subS,vapS:b.vapS});return i(`svg`,{ref:O,class:`pd`+(c?` is-compact`:` is-full`)+(g?` is-intro`:``)+(A?` has-liquid`:``)+(n.class?` `+n.class:``),width:o,height:s,viewBox:`0 0 ${o} ${s}`,onPointerMove:I,onPointerLeave:()=>D(null),role:`img`,"aria-label":L?`Phase diagram of water. Planet at ${u.T.toFixed(1)} K and ${u.P.toFixed(2)} millibar: ${oe(u.T,u.P)} water is stable.`:`Phase diagram of water`,children:[i(`defs`,{children:[i(`clipPath`,{id:`${k}-clip`,children:i(`rect`,{x:C.l,y:C.t,width:w,height:T})}),i(`pattern`,{id:`${k}-ice`,width:`6`,height:`6`,patternUnits:`userSpaceOnUse`,patternTransform:`rotate(45)`,children:i(`path`,{d:`M0 0V6`,class:`pd-hatch-ice`})}),i(`pattern`,{id:`${k}-unk`,width:`9`,height:`9`,patternUnits:`userSpaceOnUse`,children:i(`circle`,{cx:`4.5`,cy:`4.5`,r:`0.7`,class:`pd-hatch-unk`})}),i(`pattern`,{id:`${k}-liq`,width:`14`,height:`5`,patternUnits:`userSpaceOnUse`,children:i(`path`,{d:`M0 2.5 Q3.5 0.5 7 2.5 T14 2.5`,class:`pd-hatch-liq`})})]}),i(`rect`,{x:C.l,y:C.t,width:w,height:T,class:`pd-bg`}),i(`g`,{"clip-path":j,children:[i(`polygon`,{points:b.vapour,class:`pd-reg pd-reg-vap`}),i(`polygon`,{points:b.solid,class:`pd-reg pd-reg-ice`}),i(`polygon`,{points:b.solid,fill:`url(#${k}-ice)`,class:`pd-reg-tex`}),i(`polygon`,{points:b.liquid,class:`pd-reg pd-reg-liq`+(A?` is-earned`:``)}),i(`polygon`,{points:b.liquid,fill:`url(#${k}-${A?`liq`:`unk`})`,class:`pd-reg-tex`}),M,!c&&i(`path`,{d:b.co2,class:`pd-co2`,id:`${k}-co2`}),!c&&i(`path`,{d:b.superc,class:`pd-superc`}),i(`path`,{d:b.sub,class:`pd-curve pd-draw`,id:`${k}-sub`}),i(`path`,{d:b.vap,class:`pd-curve pd-draw`,id:`${k}-vap`}),i(`path`,{d:b.melt,class:`pd-curve pd-draw`}),!c&&i(a,{children:[V.subTxt&&i(`text`,{class:`pd-curve-txt`,dy:`-4`,children:i(`textPath`,{href:`#${k}-sub`,startOffset:`${ye*100}%`,children:`sublimation`})}),V.vapTxt&&i(`text`,{class:`pd-curve-txt`,dy:`-4`,children:i(`textPath`,{href:`#${k}-vap`,startOffset:`${be*100}%`,children:`vaporisation`})}),i(`text`,{class:`pd-curve-txt is-co2`,dy:`-4`,children:i(`textPath`,{href:`#${k}-co2`,startOffset:`30%`,children:B.co2})}),i(`text`,{x:x(273.16)-5,y:S(10**(y.logP1-.25)),class:`pd-curve-txt`,transform:`rotate(-90 ${x(273.16)-5} ${S(10**(y.logP1-.25))})`,"text-anchor":`end`,children:B.melting}),i(`text`,{x:V.ice[0],y:V.ice[1],class:`pd-region`,children:`ICE Ih`}),i(`text`,{x:V.liq[0],y:V.liq[1],class:`pd-region`+(A?` is-earned`:``),children:`LIQUID`}),!A&&i(`text`,{x:V.liq[0],y:V.liq[1]+14,class:`pd-region-sub`,children:`not yet reached`}),i(`text`,{x:V.vap[0],y:V.vap[1],class:`pd-region`,children:`VAPOUR`}),i(`g`,{class:`pd-ref`,children:[i(`path`,{d:`M${C.l} ${S(62.8)}h10`,class:`pd-ref-line`}),i(`text`,{x:C.l+13,y:S(62.8)+3,children:B.armstrong})]}),V.earth&&i(`g`,{class:`pd-ref pd-earth`,children:[i(`path`,{d:`M0 -4.5 L4.5 0 L0 4.5 L-4.5 0 Z`,transform:`translate(${x(K.T)} ${S(K.P)})`}),i(we,{l:V.earth})]}),V.boil&&i(`g`,{class:`pd-ref`,children:[i(`path`,{d:`M${x(373.124)} ${S(1013.25)-4}v8`,class:`pd-ref-line`}),i(we,{l:V.boil})]})]}),i(`g`,{class:`pd-tp`,children:[i(`circle`,{cx:R,cy:z,r:c?2:3.5}),!c&&i(`path`,{d:`M${R} ${z} L${R+26} ${z+26} H${R+40}`,class:`pd-leader`})]}),!c&&i(`text`,{x:R+43,y:z+29,class:`pd-tp-txt`,children:[i(`tspan`,{class:`pd-tp-name`,children:`TRIPLE POINT`}),R+175<C.l+w-3?i(`tspan`,{x:R+43,dy:`12`,children:`273.16 K · 6.117 mbar`}):i(a,{children:[i(`tspan`,{x:R+43,dy:`12`,children:`273.16 K`}),i(`tspan`,{x:R+43,dy:`12`,children:`6.117 mbar`})]})]}),!c&&m&&!(L&&Math.hypot(x(m.T)-x(u.T),S(m.P)-S(u.P))<16)&&i(`g`,{class:`pd-ref pd-start`,children:[i(`circle`,{r:`3`,cx:x(m.T),cy:S(m.P)}),V.start&&i(we,{l:V.start})]}),v?.map((e,t)=>i(`g`,{class:`pd-ref pd-mark`,transform:`translate(${x(e.T)} ${S(e.P)})`,children:[i(`circle`,{r:`3`}),i(`text`,{x:`6`,y:`-6`,children:e.label})]},t)),P.map((e,t)=>i(`path`,{d:e.d,class:`pd-trail`,style:{opacity:e.o}},t)),F&&i(`path`,{d:F,class:`pd-forecast`}),!c&&f&&f.map((e,t)=>t>0&&e.sol!==void 0&&t%10==0?i(`circle`,{cx:x(e.T),cy:S(e.P),r:`1.6`,class:`pd-fc-tick`},t):null),V?.fc&&i(we,{l:V.fc,class:`pd-fc-txt`}),!c&&p&&i(`g`,{class:`pd-pole`,children:[i(`circle`,{r:`3.2`,cx:x(p.T),cy:S(p.P)}),V.pole&&i(we,{l:V.pole})]}),L&&i(`g`,{class:`pd-dot`,transform:`translate(${x(u.T).toFixed(1)} ${S(u.P).toFixed(1)})`,children:[i(`circle`,{r:c?7:10,class:`pd-pulse`}),i(`circle`,{r:c?3:4.6,class:`pd-dot-c`})]})]}),!c&&i(a,{children:[i(`rect`,{x:C.l,y:C.t,width:w,height:T,class:`pd-frame`}),N,i(`text`,{x:C.l-44,y:C.t+T/2,class:`pd-axis-name`,transform:`rotate(-90 ${C.l-44} ${C.t+T/2})`,"text-anchor":`middle`,children:`PRESSURE · mbar (log)`}),i(`text`,{x:C.l+w/2,y:s-6,class:`pd-axis-name`,"text-anchor":`middle`,children:`TEMPERATURE · K`}),B.crit&&i(`text`,{x:C.l+w-4,y:C.t+12,class:`pd-crit`,"text-anchor":`end`,children:B.crit}),V?.read&&i(`g`,{class:`pd-readout`,children:[i(`rect`,{x:V.read.box[0],y:V.read.box[1],width:V.read.box[2]-V.read.box[0],height:V.read.box[3]-V.read.box[1]}),i(`text`,{x:V.read.box[0]+7,y:V.read.box[3]-5,children:V.read.text})]}),_&&i(`g`,{class:`pd-cartouche`,transform:`translate(${C.l+w-236} ${C.t+T-44})`,children:[i(`rect`,{width:`236`,height:`44`}),i(`path`,{d:`M0 18H236M168 18V44`}),i(`text`,{x:`8`,y:`13`,class:`pd-c-title`,children:`FIG. 1 · PHASE DIAGRAM OF H₂O`}),i(`text`,{x:`8`,y:`30`,children:`IAPWS R14-08 (2011)`}),i(`text`,{x:`8`,y:`40`,children:`Wagner & Pruss (2002)`}),i(`text`,{x:`176`,y:`30`,children:`SCALE`}),i(`text`,{x:`176`,y:`40`,children:`log P`})]}),E&&i(Ee,{hover:E,X:x,Y:S,pad:C,W:w,H:T})]})]})}function ve(e,t,n){let r=e<560;return{crit:647.096>t.T1&&!r?`critical point off scale → ${W} K · ${h.n(G/1e3,1)} bar`:null,armstrong:r?`Armstrong limit`:`Armstrong limit · blood boils at 37 °C`,melting:r||n<450?`melting`:`melting · slope −13.5 MPa/K`,earth:r?`Earth`:`Earth, sea level`,boil:r?`100 °C`:`100 °C at 1 atm`,co2:r?`CO₂ frost`:`CO₂ frost · polar cap`}}var ye=.54,be=.38;function xe(e,t,n,r){if(e.length<2)return null;let i=0;for(let t=1;t<e.length;t++)i+=Math.hypot(e[t][0]-e[t-1][0],e[t][1]-e[t-1][1]);let a=i*t,o=a+n,s=0,c=[1/0,1/0,-1/0,-1/0];for(let t=1;t<e.length;t++){let n=Math.hypot(e[t][0]-e[t-1][0],e[t][1]-e[t-1][1]);if(s+n>=a&&s<=o)for(let n of[e[t-1],e[t]])c[0]=Math.min(c[0],n[0]),c[1]=Math.min(c[1],n[1]),c[2]=Math.max(c[2],n[0]),c[3]=Math.max(c[3],n[1]);s+=n}return isFinite(c[0])?[c[0]-r,c[1]-r,c[2]+r,c[3]+r]:null}var Se=(e,t)=>e[0]<t[2]&&t[0]<e[2]&&e[1]<t[3]&&t[1]<e[3],Ce=(e,t)=>e.length*t;function we({l:e,class:t}){return i(`text`,{x:e.x,y:e.y,"text-anchor":e.anchor,class:t,children:[e.text,e.sub&&i(`tspan`,{x:e.x,dy:`10`,children:e.sub})]})}function Te(e){let{X:t,Y:n,pad:r,W:i,H:a,view:o,tpx:s,tpy:c}=e,l=r.l+3,u=r.t+3,d=r.l+i-3,f=r.t+a-3,p=[],m=e=>e[0]>=l&&e[2]<=d&&e[1]>=u&&e[3]<=f&&!p.some(t=>Se(t,e)),g=e=>{p.push(e)},_=(e,t,n,r,i=5.3)=>{let a=Ce(n,i);for(let[i,o,s]of r){let r=e+i,c=t+o,l=[s===`end`?r-a:r,c-8,s===`end`?r:r+a,c+2];if(m(l))return g(l),{x:r,y:c,anchor:s,text:n,box:l}}return null},v=e=>[[e,3,`start`],[-e,3,`end`],[e-2,-e+1,`start`],[-e+2,-e+1,`end`],[e-2,e+7,`start`],[-e+2,e+7,`end`]];g([s-13,r.t,s+3,c+4]),g([s+40,c+19,s+43+118,c+(s+175<d?45:57)]),e.caption&&g([r.l+i-238,r.t+a-46,r.l+i,r.t+a]),e.txt.crit&&g([d-1-Ce(e.txt.crit,4.9),r.t,d,r.t+16]),g([r.l,n(te)-7,r.l+13+Ce(e.txt.armstrong,4.9),n(te)+5]);let y=(e,r,i)=>{let a=Math.max(8,Math.ceil((t(i)-t(r))/5)),o=t(r),s=n(e(r));for(let c=1;c<=a;c++){let l=r+(i-r)*c/a,d=t(l),p=n(e(l));Math.max(s,p)>=u-2&&Math.min(s,p)<=f+2&&g([Math.min(o,d)-1.5,Math.min(s,p)-1.5,Math.max(o,d)+1.5,Math.max(s,p)+1.5]),o=d,s=p}};y(q,o.T0,H),y(J,H,Math.min(o.T1,W));let b=xe(e.subS,ye,62,11),x=xe(e.vapS,be,64,11),S=e=>!(b&&Se(e,b))&&!(x&&Se(e,x)),C=(e,t)=>{let n=t*15.2;for(let[t,r]of e){let e=[t-2,r-13,t+n,r+3];if(m(e)&&S(e))return g(e),[t,r]}let[r,i]=e[0];return g([r-2,i-13,r+n,i+3]),[r,i]},w=Math.min(n(.12),r.t+a-12),T=C([[t(o.T0+(H-o.T0)*.24),w],[l+10,w],[l+10,Math.min(n(.6),w)],[l+10,Math.min(n(2.5),w)],[l+10,r.t+a-12]],6),E=Math.max(r.t+36,n(10**(o.logP1-.72))),D=t(Math.min(318,o.T1-60)),O=C([[D,E],[s+14,E],[D,E+16]],6);e.liquidEarned||g([O[0],O[1]+4,O[0]+84,O[1]+17]);let k=Math.max(c+(s+175<d?62:84),Math.min(n(.35),r.t+a-56)),A=Math.min(Math.max(s+52,t(320)),d-105),j=C([[A,k],[A,k+24],[A+20,k+48]],6),M=null;if(e.dot){let r=t(e.dot.T),i=n(e.dot.P),a=`${h.n(e.dot.T,1)} K · ${h.mbar(e.dot.P)}`,o=Ce(a,6.05)+14,s=[[r+14,i-23,r+14+o,i-23+17],[r-14-o,i-23,r-14,i-23+17],[r+14,i+6,r+14+o,i+6+17],[r-14-o,i+6,r-14,i+6+17]],c=s.find(e=>m(e)&&S(e))??s.find(m);if(!c){let e=s[r+14+o<=d?0:1],t=Math.max(l,Math.min(d-o,e[0])),n=Math.max(u,Math.min(f-17,e[1]));c=[t,n,t+o,n+17]}g([r-11,i-11,r+11,i+11]),g(c),M={box:c,text:a}}let N=!(b&&M&&Se(M.box,b)),P=!(x&&M&&Se(M.box,x));P&&x&&g(x),N&&b&&g(b);let F=null;if(o.T1>=373){let r=t(373.124),i=n(1013.25),a=[r+4,i+5,r+6+Ce(`at 1 atm`,4.8),i+26];!e.txt.boil.endsWith(`atm`)&&m([r+4,i+5,r+6+Ce(e.txt.boil,4.8),i+16])?(F={x:r+5,y:i+14,anchor:`start`,text:e.txt.boil,box:a},g(F.box)):e.txt.boil.endsWith(`atm`)&&m(a)?(F={x:r+5,y:i+14,anchor:`start`,text:`100 °C`,sub:`at 1 atm`,box:a},g(a)):F=_(r,i,e.txt.boil,[[-6,-10,`end`],[-4,-8,`end`],[-10,-15,`end`]],4.8)}let I=K.T<=o.T1?_(t(K.T),n(K.P),e.txt.earth,[...v(8),[8,-13,`start`],[8,21,`start`],[-8,-13,`end`],[-8,21,`end`]]):null,L=null;if(e.fcEnd&&e.dot&&Math.abs(t(e.fcEnd.T)-t(e.dot.T))+Math.abs(n(e.fcEnd.P)-n(e.dot.P))>18){let r=Math.max(l,Math.min(d,t(e.fcEnd.T))),i=Math.max(u+10,Math.min(f,n(e.fcEnd.P)));g([r-3,i-3,r+3,i+3]),L=_(r,i,e.fcEnd.sol===void 0?`forecast`:`+${Math.round(e.fcEnd.sol)} sols`,[[6,-6,`start`],[-6,-6,`end`],[6,12,`start`],[-6,12,`end`],[0,-10,`end`],[0,16,`end`]],5.5)}let R=e.pole?(g([t(e.pole.T)-4,n(e.pole.P)-4,t(e.pole.T)+4,n(e.pole.P)+4]),_(t(e.pole.T),n(e.pole.P),`pole`,v(7))):null,z=e.start?_(t(e.start.T),n(e.start.P),`landfall`,[[-6,-6,`end`],[6,12,`start`],[-6,12,`end`],[6,-6,`start`]]):null;return{ice:T,liq:O,vap:j,read:M,fc:L,pole:R,start:z,earth:I,boil:F,subTxt:N,vapTxt:P}}function Ee({hover:e,X:t,Y:n,pad:r,W:a,H:o}){let s=oe(e.T,e.P),c=se(e.P),l=s===`solid`?`ice Ih`:s,u=t(e.T),d=n(e.P),f=u>r.l+a-250?u-244:u+12,p=d>r.t+o-70?d-66:d+12,m=c?`liquid from ${h.n(c[0],2)} to ${h.n(c[1],1)} K`:`no liquid below 6.117 mbar`,g=e.T<273.16?q(e.T):J(e.T);return i(`g`,{class:`pd-hover`,"pointer-events":`none`,children:[i(`path`,{d:`M${u} ${r.t}V${r.t+o}M${r.l} ${d}H${r.l+a}`,class:`pd-cross`}),i(`g`,{transform:`translate(${f} ${p})`,children:[i(`rect`,{width:`232`,height:`54`}),i(`text`,{x:`8`,y:`15`,children:[i(`tspan`,{class:`pd-h-k`,children:`T`}),` `,h.n(e.T,1),` K (`,h.n(e.T-273.15,1),` °C)  `,i(`tspan`,{class:`pd-h-k`,children:`P`}),` `,h.mbar(e.P)]}),i(`text`,{x:`8`,y:`30`,class:`pd-h-phase`,children:[l.toUpperCase(),` is stable here`]}),i(`text`,{x:`8`,y:`45`,class:`pd-h-sub`,children:[m,` · e`,i(`tspan`,{dy:`2`,"font-size":`7`,children:`sat`}),i(`tspan`,{dy:`-2`,children:[` `,g<.01?h.n(g*100,2)+` Pa`:h.mbar(g)]})]})]})]})}function De({game:e,width:t,height:n,compact:a,interactive:o,caption:c,forecastSols:l}){let[u,d,f,p,m]=s(e,e=>{let t=e.state.planet;return[Math.round(t.Tsite*20)/20,Math.round(t.pressure*1e3)/1e3,t.phase,t.history.length,Math.round(t.Tpole*10)/10]},a?2:6),h=e.state.planet.history,g=r(()=>{let e=Math.max(1,Math.floor(h.length/(a?60:400))),t=[];for(let n=0;n<h.length;n+=e)t.push({T:h[n].T,P:h[n].P});return t.push({T:u,P:d}),t},[p,a,u,d]),_=h.length?{T:h[0].T,P:h[0].P}:null,v=Math.floor(performance.now()/2500),y=r(()=>{try{let t=e.climate.forecast(l??(a?24:48));if(!t.length)return;let n=t[0].sol;return[{T:u,P:d,sol:0},...t.slice(1).map(e=>({T:e.T,P:e.P,sol:e.sol-n}))]}catch{return}},[v,p,f]);return i(_e,{width:t,height:n,compact:a,earned:x.indexOf(f),dot:{T:u,P:d},trail:g,forecast:y,pole:a?null:{T:m,P:d},start:_,interactive:o??!a,caption:c})}var Oe=3389.5,Y={lat:12,lon:78},ke=[{name:`Olympus Mons`,lat:18.65,lon:226.2,peak:21.9,r:300,cliff:.28,exp:1.25,caldera:45},{name:`Ascraeus Mons`,lat:11.8,lon:255.5,peak:18.2,r:230,cliff:0,exp:1.5,caldera:30},{name:`Pavonis Mons`,lat:1.5,lon:247,peak:14,r:190,cliff:0,exp:1.6,caldera:25},{name:`Arsia Mons`,lat:-8.35,lon:239.9,peak:17.8,r:220,cliff:0,exp:1.55,caldera:55},{name:`Alba Mons`,lat:40.5,lon:250.4,peak:6.8,r:700,cliff:0,exp:.9,caldera:60},{name:`Elysium Mons`,lat:25,lon:147.2,peak:12.6,r:170,cliff:0,exp:1.5,caldera:7},{name:`Hecates Tholus`,lat:32.1,lon:150.2,peak:4.8,r:90,cliff:0,exp:1.4,caldera:6},{name:`Albor Tholus`,lat:18.8,lon:150.4,peak:3.9,r:80,cliff:0,exp:1.4,caldera:10},{name:`Apollinaris Mons`,lat:-9.3,lon:174.4,peak:3.2,r:140,cliff:0,exp:1.3,caldera:15},{name:`Tharsis Tholus`,lat:13.4,lon:269.2,peak:8,r:75,cliff:0,exp:1.4,caldera:15}],Ae=[{name:`Hellas Planitia`,lat:-42.4,lon:70.5,floor:-7.2,r:1150,rim:1.6},{name:`Argyre Planitia`,lat:-49.7,lon:316,floor:-3,r:880,rim:1.4},{name:`Isidis Planitia`,lat:12.9,lon:87,floor:-3.9,r:650,rim:.9},{name:`Utopia Planitia`,lat:46.7,lon:117.5,floor:-5,r:1600,rim:0},{name:`Chryse Planitia`,lat:27,lon:320,floor:-3.8,r:750,rim:0},{name:`Acidalia Planitia`,lat:46,lon:338,floor:-4.4,r:900,rim:0},{name:`Amazonis Planitia`,lat:24,lon:196,floor:-3.9,r:700,rim:0}],je=[{name:`Huygens`,lat:-14,lon:55.6,r:233,depth:1.8,peak:.6},{name:`Schiaparelli`,lat:-2.7,lon:16.7,r:230,depth:1.6,peak:.4},{name:`Cassini`,lat:23.8,lon:32.1,r:207,depth:1.5,peak:0},{name:`Antoniadi`,lat:21.5,lon:60.8,r:197,depth:1.4,peak:0},{name:`Herschel`,lat:-14.4,lon:129.9,r:152,depth:2,peak:.4},{name:`Newton`,lat:-40.8,lon:201.9,r:149,depth:2.2,peak:.4},{name:`Copernicus`,lat:-48.8,lon:191.2,r:147,depth:2,peak:.4},{name:`Kepler`,lat:-47.1,lon:140.9,r:117,depth:1.8,peak:.3},{name:`Galle`,lat:-50.6,lon:329,r:115,depth:2,peak:.3},{name:`Lyot`,lat:50.8,lon:29.3,r:118,depth:2,peak:.5},{name:`Gale`,lat:-5.4,lon:137.8,r:77,depth:4.4,peak:5},{name:`Gusev`,lat:-14.5,lon:175.4,r:83,depth:1.8,peak:0},{name:`Holden`,lat:-26.4,lon:325.9,r:77,depth:2,peak:0},{name:`Mie`,lat:48.5,lon:139.6,r:52,depth:1.6,peak:.3},{name:`Korolev`,lat:73,lon:164.5,r:41,depth:2,peak:0},{name:`Jezero`,lat:18.4,lon:77.5,r:25,depth:.5,peak:0}],Me=[[[-6.8,255,98,2.5],[-7,262,112,3.5],[-7.4,270,98,5.5],[-8,278,119,6.5],[-9.6,286,210,7],[-12,293,154,6.5],[-13.2,300,112,6],[-12.8,308,112,5],[-11,316,154,4],[-7.5,322,168,3],[-1.5,325.5,154,2]],[[-6.5,283,126,6],[-5.5,289,154,6.5],[-4.2,293.5,98,5]],[[-11,309,84,4],[-8,311.5,98,4],[-7,314,84,3]]],Ne=[[[1,280,60,1.6],[10,283,100,1.3],[20,289,140,1.1],[24.5,299,130,1],[25.5,310,110,.8],[26,316,90,.5]],[[-1.5,325.5,70,1.5],[6,323,70,1.4],[14,323,70,1.2],[20,325,60,.8]],[[-3,342,50,1.3],[5,339,50,1.2],[12,334,50,1],[19,328,50,.7]],[[-28,182,18,1.5],[-22,179,18,1.5],[-17,176.5,15,1.2]],[[-33,92,25,1.6],[-36,86,28,2],[-38,81,25,1.6]],[[19,338,14,1.2],[22,342.5,14,1.2],[24.5,345,12,.8]],[[15,73,12,.6],[20,75.5,12,.6],[25,78.5,12,.5]],[[17,76.5,10,.5],[23,79.5,10,.5]],[[80.5,300,70,1.4],[83,312,60,1.4],[85,330,45,1]]],Pe=[[9,69,9,-1],[2,71,7,-.9],[16,67,6,-.8],[-6,74,7,-.7],[-2,2,6,-.9],[-4,352,5,-.7],[-7,18,7,-.8],[-9,32,7,-.8],[-10,46,7,-.7],[-14,60,6,-.5],[-24,330,11,-.85],[-20,316,8,-.7],[-30,345,8,-.6],[-12,325,5,-.5],[-15,310,4,-.4],[46,330,10,-1],[53,342,8,-.8],[37,326,6,-.7],[30,330,4,-.5],[-17,105,10,-.85],[-12,121,7,-.7],[-22,140,10,-.85],[-25,160,9,-.8],[-29,198,9,-.85],[-33,214,8,-.75],[-26,271,5,-.8],[-28,24,8,-.6],[-33,42,6,-.5],[-30,85,6,-.4],[46,92,9,-.6],[50,110,7,-.5],[44,175,5,-.5],[80,180,8,-.8],[78,120,6,-.6],[77,240,6,-.6],[22,8,18,.7],[10,240,22,.8],[24,200,12,.5],[22,150,12,.5],[-42,70,15,.7],[-50,316,10,.4],[-20,260,10,.3]],X={north:{lat:87.5,lon:10,r:640,h:2.8},south:{lat:-86.5,lon:330,r:720,h:3},southCap:{lat:-87,lon:315},northCap:{lat:88,lon:0}},Fe=[{name:`Olympus Mons`,lat:18.65,lon:226.2,rank:0,kind:`mons`},{name:`Ascraeus Mons`,lat:11.8,lon:255.5,rank:1,kind:`mons`},{name:`Pavonis Mons`,lat:1.5,lon:247,rank:1,kind:`mons`},{name:`Arsia Mons`,lat:-8.35,lon:239.9,rank:1,kind:`mons`},{name:`Alba Mons`,lat:40.5,lon:250.4,rank:1,kind:`mons`},{name:`Elysium Mons`,lat:25,lon:147.2,rank:0,kind:`mons`},{name:`Valles Marineris`,lat:-11.5,lon:292,rank:0,kind:`canyon`},{name:`Noctis Labyrinthus`,lat:-7,lon:257,rank:2,kind:`canyon`},{name:`Kasei Valles`,lat:22,lon:295,rank:2,kind:`canyon`},{name:`Hellas Planitia`,lat:-42.4,lon:70.5,rank:0,kind:`plain`},{name:`Argyre Planitia`,lat:-49.7,lon:316,rank:0,kind:`plain`},{name:`Isidis Planitia`,lat:13.5,lon:88.5,rank:0,kind:`plain`},{name:`Utopia Planitia`,lat:46.7,lon:117.5,rank:0,kind:`plain`},{name:`Chryse Planitia`,lat:27,lon:320,rank:0,kind:`plain`},{name:`Acidalia Planitia`,lat:46,lon:338,rank:1,kind:`plain`},{name:`Amazonis Planitia`,lat:24,lon:196,rank:1,kind:`plain`},{name:`Arcadia Planitia`,lat:47,lon:184,rank:2,kind:`plain`},{name:`Elysium Planitia`,lat:3,lon:154,rank:2,kind:`plain`},{name:`Vastitas Borealis`,lat:70,lon:30,rank:1,kind:`plain`},{name:`Syrtis Major`,lat:8.5,lon:68,rank:0,kind:`terra`},{name:`Arabia Terra`,lat:22,lon:5,rank:0,kind:`terra`},{name:`Tharsis`,lat:0,lon:262,rank:1,kind:`terra`},{name:`Noachis Terra`,lat:-45,lon:350,rank:1,kind:`terra`},{name:`Terra Cimmeria`,lat:-32,lon:145,rank:1,kind:`terra`},{name:`Terra Sirenum`,lat:-39,lon:210,rank:1,kind:`terra`},{name:`Terra Sabaea`,lat:-2,lon:42,rank:1,kind:`terra`},{name:`Meridiani Planum`,lat:0,lon:357,rank:2,kind:`plain`},{name:`Solis Planum`,lat:-26,lon:270,rank:2,kind:`plain`},{name:`Planum Boreum`,lat:85,lon:0,rank:0,kind:`polar`},{name:`Planum Australe`,lat:-84,lon:160,rank:0,kind:`polar`},{name:`Gale`,lat:-5.4,lon:137.8,rank:2,kind:`crater`},{name:`Jezero`,lat:18.4,lon:77.5,rank:2,kind:`crater`},{name:`Gusev`,lat:-14.5,lon:175.4,rank:2,kind:`crater`},{name:`Huygens`,lat:-14,lon:55.6,rank:2,kind:`crater`},{name:`Schiaparelli`,lat:-2.7,lon:16.7,rank:2,kind:`crater`}],Ie=Math.PI/180;function Le(e,t,n=[0,0,0]){let r=e*Ie,i=t*Ie,a=Math.cos(r);return n[0]=a*Math.cos(i),n[1]=Math.sin(r),n[2]=-a*Math.sin(i),n}function Re(e,t,n){let r=Math.asin(Math.max(-1,Math.min(1,t/(Math.hypot(e,t,n)||1))))/Ie,i=Math.atan2(-n,e)/Ie;return i<0&&(i+=360),[r,i]}function ze(e,t,n,r){let i=Le(e,t),a=Le(n,r);return Math.acos(Math.max(-1,Math.min(1,i[0]*a[0]+i[1]*a[1]+i[2]*a[2])))/Ie}var Be=(()=>{let e=[];for(let t=0;t<96;t++){let n=Math.asin(((t+.5)/96*2-1)*Math.sin(58*Ie))/Ie,r=(Y.lon+t*137.50776)%360;Ae.some(e=>e.r>800&&ze(n,r,e.lat,e.lon)<e.r/3389.5/Ie*.55)||ze(n,r,Y.lat,Y.lon)<6||e.push({lat:n,lon:r})}return e.sort((e,t)=>ze(e.lat,e.lon,Y.lat,Y.lon)-ze(t.lat,t.lon,Y.lat,Y.lon))})();function Ve(e){return Be.slice(0,Math.max(0,Math.min(e,Be.length)))}var He=`#version 300 es
in vec2 aPos;
void main() { gl_Position = vec4(aPos, 0.0, 1.0); }`,Ue=`
#define PI 3.14159265359
#define TAU 6.28318530718
const float RM = ${Oe.toFixed(1)};
float hash13(vec3 p) { p = fract(p * 0.1031); p += dot(p, p.zyx + 31.32); return fract((p.x + p.y) * p.z); }
vec3 hash33(vec3 p) { p = fract(p * vec3(0.1031, 0.1030, 0.0973)); p += dot(p, p.yxz + 33.33); return fract((p.xxy + p.yxx) * p.zyx); }
float vnoise(vec3 x) {
  vec3 i = floor(x), f = fract(x), u = f * f * f * (f * (f * 6.0 - 15.0) + 10.0);
  float a = hash13(i), b = hash13(i + vec3(1, 0, 0)), c = hash13(i + vec3(0, 1, 0)), d = hash13(i + vec3(1, 1, 0));
  float e = hash13(i + vec3(0, 0, 1)), f1 = hash13(i + vec3(1, 0, 1)), g = hash13(i + vec3(0, 1, 1)), h = hash13(i + vec3(1, 1, 1));
  return mix(mix(mix(a, b, u.x), mix(c, d, u.x), u.y), mix(mix(e, f1, u.x), mix(g, h, u.x), u.y), u.z) * 2.0 - 1.0;
}
float fbm(vec3 p, int oct) { float s = 0.0, a = 0.5; for (int i = 0; i < 8; i++) { if (i >= oct) break; s += a * vnoise(p); p = p * 2.03 + vec3(1.7, 9.2, 3.1); a *= 0.5; } return s; }
vec3 dirOf(float latD, float lonD) { float a = radians(latD), b = radians(lonD); return vec3(cos(a) * cos(b), sin(a), -cos(a) * sin(b)); }
float arcKm(vec3 a, vec3 b) { return acos(clamp(dot(a, b), -1.0, 1.0)) * RM; }
`,Z=e=>Number.isInteger(e)?e.toFixed(1):String(e),Q=(e,t)=>`dirOf(${Z(e)}, ${Z(t)})`;function We(e,t){let n=[];for(let r of e)for(let e=0;e<r.length-1;e++){let[i,a]=[r[e],r[e+1]];n.push(`  ${t}(p, ${Q(i[0],i[1])}, ${Q(a[0],a[1])}, ${Z(i[2])}, ${Z(a[2])}, ${Z(i[3])}, ${Z(a[3])}, h, valley);`)}return n.join(`
`)}var Ge=`#version 300 es
precision highp float;
uniform vec2 uSize;
out vec4 o;
${Ue}
float tharsis = 0.0, crAlb = 0.0;

// absolute-elevation shield: mixes towards the summit along a flank profile with an optional basal escarpment
void shield(vec3 p, vec3 c, float r, float peak, float cliff, float ex, float cal, inout float h) {
  float dk = arcKm(p, c), x = dk / r;
  if (x >= 1.0) return;
  float s = (cliff + (1.0 - cliff) * pow(1.0 - x, ex)) * smoothstep(1.0, 0.975, x);
  h = mix(h, peak, s);
  h -= min(3.0, peak * 0.14) * smoothstep(cal, cal * 0.65, dk);
  tharsis = max(tharsis, smoothstep(1.2, 0.5, x));
}
void basin(vec3 p, vec3 c, float r, float fl, float rim, inout float h) {
  float x = arcKm(p, c) / r;
  if (x > 1.7) return;
  float n = 0.12 * fbm(p * 7.0, 3);
  h = mix(h, fl + 0.35 * fbm(p * 5.0 + 4.0, 3), 1.0 - smoothstep(0.42, 1.0 + n, x));
  h += rim * exp(-pow((x - 1.0 - n) / 0.2, 2.0));
}
void bowl(vec3 p, vec3 c, float r, float depth, float peak, inout float h) {
  float x = arcKm(p, c) / r;
  if (x > 1.6) return;
  h += -depth * (1.0 - smoothstep(0.62, 1.0, x)) + 0.3 * depth * exp(-pow((x - 1.0) / 0.14, 2.0)) + peak * exp(-pow(x / 0.22, 2.0));
  crAlb += -0.10 * (1.0 - smoothstep(0.5, 0.95, x)) + 0.05 * exp(-pow((x - 1.05) / 0.2, 2.0));
}
void trench(vec3 p, vec3 a, vec3 b, float wa, float wb, float da, float db, inout float h, inout float valley) {
  vec3 ab = b - a; float s = clamp(dot(p - a, ab) / dot(ab, ab), 0.0, 1.0);
  vec3 c = normalize(a + ab * s);
  float d = arcKm(p, c), w = mix(wa, wb, s), dp = mix(da, db, s);
  if (d > w * 1.6) return;
  d += w * 0.22 * fbm(p * 60.0, 3);
  float k = 1.0 - smoothstep(w * 0.42, w, d);
  h -= dp * k;
  valley = max(valley, 1.0 - smoothstep(w * 0.3, w * 1.5, d));
}
void craters(vec3 p, float scale, float dens, inout float h) {
  vec3 q = p * scale, i = floor(q);
  for (int z = -1; z <= 1; z++) for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) {
    vec3 cell = i + vec3(x, y, z); vec3 r = hash33(cell);
    if (r.x > dens) continue;
    vec3 cs = normalize((cell + 0.15 + 0.7 * hash33(cell + 17.0)) / scale);
    float R = (0.10 + 0.32 * r.y * r.y) / scale;
    float d = length(p - cs) / R;
    if (d > 1.6) continue;
    float rk = R * RM, depth = 0.14 * pow(rk, 0.5) * (0.4 + 0.6 * r.z);
    float fresh = r.z;
    h += -depth * (1.0 - smoothstep(0.55, 1.0, d)) + 0.2 * depth * exp(-pow((d - 1.0) / 0.16, 2.0)) * fresh;
    crAlb += -0.06 * (1.0 - smoothstep(0.4, 0.95, d)) * (1.0 - fresh) + 0.04 * fresh * exp(-pow((d - 1.1) / 0.3, 2.0));
  }
}
// spiral troughs of the polar layered deposits: ten arms, wound so a trough turns ~100 deg across the plateau
float troughs(vec3 p, float hand) {
  float colat = acos(clamp(abs(p.y), 0.0, 1.0)), th = atan(-p.z, p.x);
  float ph = colat * 190.0 + hand * th * 10.0 + 2.5 * fbm(p * 14.0, 3);
  float lane = smoothstep(0.8, 0.97, sin(ph));
  return lane * smoothstep(-0.2, 0.25, fbm(p * 9.0 + 3.0, 3)) * smoothstep(0.004, 0.03, colat);
}

void main() {
  vec2 uv = gl_FragCoord.xy / uSize;
  float lon = uv.x * TAU, lat = (uv.y - 0.5) * PI;
  vec3 p = vec3(cos(lat) * cos(lon), sin(lat), -cos(lat) * sin(lon));
  float latD = degrees(lat);

  // ---- crustal dichotomy: southern highlands, northern lowlands; boundary latitude varies with longitude
  vec3 w = normalize(p + 0.07 * vec3(fbm(p * 3.0, 4), fbm(p * 3.0 + 5.2, 4), fbm(p * 3.0 + 9.7, 4)));
  float wl = degrees(asin(w.y)), wlon = atan(-w.z, w.x);
  float bnd = 18.0 + 24.0 * cos(wlon - radians(15.0));
  float low = smoothstep(-3.0, 3.0, wl - bnd);
  float high = 1.5 + 1.1 * smoothstep(-5.0, -60.0, latD) + 1.0 * fbm(p * 2.2 + 1.0, 5);
  float lowl = -4.3 + 0.45 * fbm(p * 2.6 + 7.0, 5);
  float h = mix(high, lowl, low);

  // ---- volcanic rises
  h += 6.2 * exp(-pow(arcKm(p, ${Q(-2,255)}) / 2300.0, 2.0));
  h += 2.2 * exp(-pow(arcKm(p, ${Q(25,147)}) / 800.0, 2.0));
  h += 0.9 * exp(-pow(arcKm(p, ${Q(8.4,69.5)}) / 600.0, 2.0));

  // ---- impact basins (absolute floors)
${Ae.map(e=>`  basin(p, ${Q(e.lat,e.lon)}, ${Z(e.r)}, ${Z(e.floor)}, ${Z(e.rim)}, h);`).join(`
`)}

  // ---- polar plateaus
  float nd = arcKm(p, ${Q(X.north.lat,X.north.lon)}) / ${Z(X.north.r)};
  float sd = arcKm(p, ${Q(X.south.lat,X.south.lon)}) / ${Z(X.south.r)};
  float pld = max(smoothstep(1.0, 0.72, nd + 0.12 * fbm(p * 8.0, 3)), smoothstep(1.0, 0.7, sd + 0.12 * fbm(p * 8.0 + 2.0, 3)));
  h += ${Z(X.north.h)} * smoothstep(1.0, 0.72, nd + 0.12 * fbm(p * 8.0, 3)) * (0.8 + 0.2 * (1.0 - nd));
  h += ${Z(X.south.h)} * smoothstep(1.0, 0.7, sd + 0.12 * fbm(p * 8.0 + 2.0, 3)) * (0.8 + 0.2 * (1.0 - sd));

  // ---- shields
${ke.map(e=>`  shield(p, ${Q(e.lat,e.lon)}, ${Z(e.r)}, ${Z(e.peak)}, ${Z(e.cliff)}, ${Z(e.exp)}, ${Z(e.caldera)}, h);`).join(`
`)}

  // ---- canyons and channels
  float valley = 0.0, chan = 0.0;
${We(Me,`trench`)}
${We(Ne,`trench`).replace(/, valley\);/g,`, chan);`)}

  // ---- craters: named, then a power-law population (dense on old highlands, sparse on lava plains and lowlands)
${je.map(e=>`  bowl(p, ${Q(e.lat,e.lon)}, ${Z(e.r)}, ${Z(e.depth)}, ${Z(e.peak)}, h);`).join(`
`)}
  float dens = clamp((1.0 - 0.85 * low) * (1.0 - 0.85 * tharsis) * (1.0 - pld), 0.05, 1.0);
  craters(p, 7.0, 0.22 * dens, h);
  craters(p, 17.0, 0.40 * dens, h);
  craters(p, 41.0, 0.55 * dens, h);
  craters(p, 90.0, 0.65 * dens, h);

  // ---- fine relief
  h += (0.28 - 0.12 * low) * fbm(p * 14.0 + 2.0, 4) + 0.08 * fbm(p * 60.0, 3);

  // ---- albedo: dust-bright and sand-dark provinces with ragged edges
  float alb = 0.52 + 0.10 * fbm(p * 5.0, 4) - 0.06 * low;
  vec3 aw = normalize(p + 0.05 * vec3(fbm(p * 6.0 + 1.0, 4), fbm(p * 6.0 + 2.0, 4), fbm(p * 6.0 + 3.0, 4)));
${Pe.map(e=>`  alb += ${Z(e[3])} * 0.46 * exp(-pow(degrees(acos(clamp(dot(aw, ${Q(e[0],e[1])}), -1.0, 1.0))) / ${Z(e[2])}, 2.0)) * (0.75 + 0.5 * fbm(p * 9.0 + ${Z(e[0]*.13)}, 3));`).join(`
`)}
  alb += crAlb + 0.05 * pld - 0.16 * valley - 0.04 * chan + 0.06 * smoothstep(5.0, 16.0, h) + 0.10 * smoothstep(-4.5, -7.0, h);
  alb = clamp(alb, 0.02, 1.0);

  // ---- polar ice priority field: 1 at the cap centres, falling to 0 at 1200 km, troughs cut lower
  float nIce = 1.0 - arcKm(p, ${Q(X.northCap.lat,X.northCap.lon)}) / 1200.0;
  float sIce = 1.0 - arcKm(p, ${Q(X.southCap.lat,X.southCap.lon)}) / 1200.0;
  float ice = (p.y > 0.0 ? nIce - 0.2 * troughs(p, 1.0) : sIce - 0.12 * troughs(p, -1.0)) + 0.05 * fbm(p * 9.0, 5) + 0.025 * fbm(p * 40.0, 3);

  // ---- habitability: valleys, channels and crater floors hold water and soil first
  float hab = clamp(0.55 * max(valley, chan) + 0.25 * (-crAlb * 4.0) + 0.35 * (0.5 + 0.5 * fbm(p * 7.0 + 11.0, 4)), 0.0, 1.0);

  o = vec4(h, alb, clamp(ice, 0.0, 1.0), hab);
}`,Ke=`#version 300 es
precision highp float;
uniform vec2 uSize;
out vec4 o;
${Ue}
void main() {
  vec2 uv = gl_FragCoord.xy / uSize;
  float lon = uv.x * TAU, lat = (uv.y - 0.5) * PI;
  vec3 p = vec3(cos(lat) * cos(lon), sin(lat), -cos(lat) * sin(lon));
  vec3 w = p + 0.35 * vec3(fbm(p * 3.0, 4), fbm(p * 3.0 + 3.1, 4), fbm(p * 3.0 + 6.3, 4));
  float a = 0.5 + 0.55 * fbm(w * 5.0, 6);
  a = a * (0.7 + 0.3 * (1.0 - abs(fbm(w * 13.0, 3))));
  vec3 w2 = p + 0.4 * vec3(fbm(p * 2.5 + 9.0, 4), fbm(p * 2.5 + 1.3, 4), fbm(p * 2.5 + 4.4, 4));
  float b = 0.5 + 0.55 * fbm(w2 * 6.0 + 20.0, 6);
  float d = 0.5 + 0.6 * fbm(w * 2.4 + 40.0, 5);
  // cirrus: streaks stretched east-west
  float c = 0.5 + 0.6 * fbm(vec3(p.x * 3.0, p.y * 26.0, p.z * 3.0) + 0.6 * fbm(p * 4.0, 3), 5);
  o = vec4(clamp(a, 0.0, 1.0), clamp(b, 0.0, 1.0), clamp(d, 0.0, 1.0), clamp(c, 0.0, 1.0));
}`,qe=`#version 300 es
precision highp float;
uniform vec2 uSize;
out vec4 o;
float h2(vec2 p, float per, float k) { p = mod(p, per); vec3 q = fract(vec3(p.xyx) * 0.1031 + k); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
float vn(vec2 x, float per, float k) {
  vec2 i = floor(x), f = fract(x), u = f * f * (3.0 - 2.0 * f);
  return mix(mix(h2(i, per, k), h2(i + vec2(1, 0), per, k), u.x), mix(h2(i + vec2(0, 1), per, k), h2(i + vec2(1, 1), per, k), u.x), u.y);
}
float pf(vec2 uv, float base, float k) { float s = 0.0, a = 0.5, n = 0.0; float per = base; for (int i = 0; i < 5; i++) { s += a * vn(uv * per, per, k + float(i)); n += a; per *= 2.0; a *= 0.5; } return s / n; }
void main() {
  vec2 uv = gl_FragCoord.xy / uSize;
  o = vec4(pf(uv, 8.0, 0.1), pf(uv, 4.0, 0.37), vn(uv * 128.0, 128.0, 0.71), vn(uv * 64.0, 64.0, 0.93));
}`,Je=`#version 300 es
precision highp float;
uniform sampler2D uBase, uCloud, uNoise;
uniform vec2 uRes, uBaseSize;
uniform vec3 uCamPos; uniform mat3 uCamBasis; uniform float uTanHalf, uPixAng;
uniform vec3 uSun;
uniform float uTime;
uniform vec4 uTemp;          // Tmax, Tpole, CO2 frost point, winter drop amplitude
uniform float uSubLat;       // subsolar latitude, deg
uniform vec4 uIce;           // south cap threshold, north cap threshold, north frost colat, south frost colat
uniform vec4 uSea;           // level km (-100 none), open water 0..1, sea-ice temperature, unused
uniform vec4 uAtm;           // pressure mbar, dust tau, scale height (R), haze tau
uniform vec4 uWeather;       // cloud cover 0..1, wetness, orographic cloud, polar hood
uniform vec4 uStorm;         // centre dir, cos radius (<= -1: global)
uniform float uStormAmt, uBio, uExag, uOpaque, uExposure;
uniform vec2 uElev;          // elevation decode: km = r * x + y (identity for the float map)
uniform vec4 uLights[32]; uniform int uNLights;
uniform vec4 uPts[16]; uniform int uNPts;
uniform vec4 uStreak[16]; uniform int uNStreak;
out vec4 o;
${Ue}

vec2 uvOf(vec3 p) { return vec2(fract(atan(-p.z, p.x) / TAU + 1.0), asin(clamp(p.y, -1.0, 1.0)) / PI + 0.5); }

vec3 rockColour(float alb, float h) {
  vec3 dark = vec3(0.055, 0.040, 0.031), mid = vec3(0.21, 0.105, 0.052), bright = vec3(0.50, 0.26, 0.115);
  vec3 c = alb < 0.5 ? mix(dark, mid, alb * 2.0) : mix(mid, bright, alb * 2.0 - 1.0);
  return c * (1.0 + 0.04 * clamp(h / 10.0, -1.0, 1.0));
}

void main() {
  vec2 ndc = (gl_FragCoord.xy * 2.0 - uRes) / uRes.y;
  vec3 rd = normalize(uCamBasis * vec3(ndc * uTanHalf, -1.0));
  vec3 ro = uCamPos;
  float b = dot(ro, rd), c = dot(ro, ro) - 1.0, disc = b * b - c;
  float tHit = disc > 0.0 ? -b - sqrt(disc) : -1.0;
  bool hit = tHit > 0.0;
  float tFar = hit ? tHit : 1e9;

  vec3 sun = uSun;
  float P = uAtm.x, H = uAtm.z;
  vec3 tauR = P / 1013.0 * vec3(0.045, 0.10, 0.24);
  vec3 tauD = vec3(0.30, 0.255, 0.20) * (0.35 * uAtm.y + uAtm.w);
  vec3 dustCol = vec3(1.0, 0.62, 0.36);

  vec3 col = vec3(0.0); float alpha = uOpaque;

  if (!hit) {
    // stars, dim
    vec3 q = rd * 260.0; vec3 cell = floor(q); float r = hash13(cell);
    float s = step(0.9965, r) * smoothstep(0.5, 0.05, length(fract(q) - 0.5)) * (0.4 + 0.6 * hash13(cell + 3.0));
    col += uOpaque * s * vec3(0.55, 0.55, 0.6) * 0.6;
  } else {
    vec3 p = ro + rd * tHit;
    vec2 uv = uvOf(p);
    vec2 dx = dFdx(uv), dy = dFdy(uv); dx.x -= round(dx.x); dy.x -= round(dy.x);
    vec4 B = textureGrad(uBase, uv, dx, dy);
    float h = B.r * uElev.x + uElev.y, alb = B.g, iceF = B.b, hab = B.a;
    float lat = asin(clamp(p.y, -1.0, 1.0)), cl = max(cos(lat), 0.06), lon = atan(-p.z, p.x);
    float sl = abs(sin(lat)), latD = degrees(lat), colat = 90.0 - abs(latD);

    // relief normal: central differences at a step that matches the screen footprint
    float pxKm = uPixAng * tHit * RM;
    float texKm = PI * RM / uBaseSize.y;
    float stepT = max(1.0, pxKm / texKm), lod = log2(stepT);
    vec2 du = vec2(stepT / uBaseSize.x / cl, 0.0), dv = vec2(0.0, stepT / uBaseSize.y);
    float hE = textureLod(uBase, uv + du, lod).r * uElev.x, hW = textureLod(uBase, uv - du, lod).r * uElev.x;
    float hN = textureLod(uBase, clamp(uv + dv, 0.0, 1.0), lod).r * uElev.x, hS = textureLod(uBase, clamp(uv - dv, 0.0, 1.0), lod).r * uElev.x;
    float kmE = du.x * TAU * RM * cl, kmN = dv.y * PI * RM;
    vec3 east = vec3(-sin(lon), 0.0, -cos(lon)), north = vec3(-sin(lat) * cos(lon), cos(lat), sin(lat) * sin(lon));
    vec3 gF = (hE - hW) / (2.0 * kmE) * east + (hN - hS) / (2.0 * kmN) * north;
    // the same slope over an 8x wider kernel: regional relief (Tharsis, Valles, basin rims) keeps the full exaggeration,
    // small craters get much less. Mars' craters are shallow and dust-filled; exaggerated equally they read as the Moon,
    // worst at low sun, where the fine relief is damped further.
    float lodC = lod + 3.0;
    float cE = textureLod(uBase, uv + du * 8.0, lodC).r * uElev.x, cW = textureLod(uBase, uv - du * 8.0, lodC).r * uElev.x;
    float cN = textureLod(uBase, clamp(uv + dv * 8.0, 0.0, 1.0), lodC).r * uElev.x, cS = textureLod(uBase, clamp(uv - dv * 8.0, 0.0, 1.0), lodC).r * uElev.x;
    vec3 gC = (cE - cW) / (16.0 * kmE) * east + (cN - cS) / (16.0 * kmN) * north;
    float fineK = mix(0.12, 0.5, smoothstep(0.05, 0.5, dot(p, sun)));
    vec3 n = normalize(p - uExag * (gC + fineK * (gF - gC)));

    // local climate: the model's summer profile, a winter drop in the dark hemisphere, an adiabatic lapse with height
    float Tsum = uTemp.x - (uTemp.x - uTemp.y) * pow(sl, 1.5);
    float wint = clamp(0.5 - 0.5 * sign(latD) * sin(radians(uSubLat)) / 0.4256, 0.0, 1.0);
    // height for weather: elevation blurred to ~150 km, so the lapse rate and mountain clouds belong to the great
    // volcanoes and uplands, not to every crater rim (which otherwise lights up as a lone white speck)
    float hAir = textureLod(uBase, uv, max(lod, 0.0) + 4.0).r * uElev.x + uElev.y;
    float Tloc = Tsum - uTemp.w * wint * sl - 2.5 * max(hAir, 0.0);
    // an open ocean under a thicker atmosphere carries heat polewards, which the model's one-line profile leaves out:
    // pull the local temperature a third of the way to the tropical maximum, so a warm planet keeps its snow to the
    // high latitudes and the cold uplands instead of whitening a whole winter hemisphere
    float carry = 0.36 * uSea.y * step(-50.0, uSea.x);
    Tloc += carry * (uTemp.x - Tloc);

    // ground
    vec4 N1 = texture(uNoise, uv * vec2(24.0, 12.0)), N2 = texture(uNoise, uv * vec2(96.0, 48.0) + 0.31);
    float n1 = N1.r * 2.0 - 1.0, n2 = N1.g * 2.0 - 1.0;
    float grain = (N2.r * 2.0 - 1.0) * smoothstep(3.0, 0.5, stepT);
    vec3 ground = rockColour(clamp(alb + 0.05 * grain, 0.0, 1.0), h);

    // polar caps: water ice in the north, the CO2 residual cap in the south, seasonal CO2 frost in winter
    float isN = step(0.0, latD);
    float thr = isN > 0.5 ? uIce.y : uIce.x;
    // the cap's margin is ragged: outliers and bays at a few hundred km, not a drawn line
    float ice = smoothstep(thr - 0.012, thr + 0.03, iceF + 0.018 * n1 + 0.01 * n2);
    float fEdge = isN > 0.5 ? uIce.z : uIce.w;
    float frost = smoothstep(fEdge + 2.0, fEdge - 3.0, colat + 4.0 * n1) * smoothstep(0.0, 4.0, fEdge);
    vec3 iceCol = isN > 0.5 ? vec3(0.70, 0.66, 0.60) : vec3(0.80, 0.79, 0.78);
    ground = mix(ground, iceCol * (0.78 + 0.22 * smoothstep(thr, thr + 0.12, iceF)) * (0.94 + 0.06 * grain), ice);
    ground = mix(ground, vec3(0.74, 0.70, 0.66), frost * 0.7 * (1.0 - ice));

    // water: brine and ice crust before the triple point, open sea after; sea ice where it is cold
    float wetL = 0.0; vec3 water = vec3(0.0);
    // the shoreline follows the relief, roughened by noise at ~100-900 km so the sea's edge along the smooth dichotomy
    // slope wanders into bays and headlands instead of tracing a clean contour
    float nC = texture(uNoise, uv * vec2(190.0, 95.0) + 0.57).g * 2.0 - 1.0;
    float rough = 1.3 * n1 + 0.8 * n2 + 0.25 * nC;
    float depth = uSea.x - h + 0.6 * rough;
    float coast = uSea.x > -50.0 ? exp(-max(-depth, 0.0) / 1.1) : 0.0;
    // a small crater below the sea's level but in ground that stands above it is not reached by the sea: water needs
    // the surrounding country (elevation blurred to ~150 km) to lie low too, so the coast is the sea's and the uplands
    // do not fill with a scatter of single-crater ponds
    float reach = smoothstep(-0.7, 0.1, uSea.x - hAir + rough);
    // damp, darker ground for a few hundred metres of height above the shore (salt-stained mud before the triple point)
    if (uSea.x > -50.0 && depth > -0.45 && reach > 0.0) ground *= 1.0 - 0.22 * smoothstep(-0.45, 0.0, depth) * reach;
    if (depth > 0.0 && reach > 0.0) {
      wetL = smoothstep(0.0, 0.16, depth) * reach;
      vec3 deep = vec3(0.004, 0.022, 0.055), shallow = vec3(0.02, 0.10, 0.12);
      vec3 open = mix(shallow, deep, smoothstep(0.0, 3.2, depth));
      vec3 brine = mix(vec3(0.07, 0.068, 0.064), vec3(0.03, 0.032, 0.034), smoothstep(0.0, 1.5, depth));
      water = mix(brine, open, uSea.y);
      // the sea's heat store damps the winter: water freezes on the summer temperature less a third of the winter
      // drop, and the pack breaks into floes and open leads towards its edge rather than ending in a white wall
      float Tw = Tsum - 0.3 * uTemp.w * wint * sl + 3.0;
      Tw += carry * (uTemp.x - Tw);
      float seaIce = smoothstep(uSea.z + 1.0, uSea.z - 5.0, Tw + 4.0 * n1 + 2.5 * n2);
      seaIce *= mix(smoothstep(0.25, 0.6, N2.b + 0.5 * seaIce), 1.0, smoothstep(0.55, 0.9, seaIce));
      vec3 floe = mix(vec3(0.42, 0.46, 0.50), vec3(0.62, 0.64, 0.66), smoothstep(-0.4, 0.5, n2)) * (1.0 - 0.35 * smoothstep(0.55, 0.75, N2.b));
      // without a water cycle nothing snows on the ice and the wind dusts it: tan like the polar layered deposits
      floe = mix(vec3(0.27, 0.23, 0.20) * (0.9 + 0.2 * smoothstep(-0.4, 0.5, n2)), floe, max(uSea.y, smoothstep(0.15, 0.6, uWeather.y)));
      // thin ice on shallow water (small crater ponds, the shore) is dark and wet-looking; only deep water carries the
      // thick snow-covered pack, so a scatter of frozen ponds never reads as white specks
      floe = mix(vec3(0.17, 0.155, 0.145), floe, smoothstep(0.08, 0.7, depth));
      water = mix(water, floe, seaIce);
      // before the triple point the brine pools sit under a dusty ice crust: dull, not snow-white, so a field of small
      // crater ponds reads as wet ground and not as scattered white specks
      water = mix(water, mix(vec3(0.20, 0.17, 0.15), vec3(0.34, 0.33, 0.32), smoothstep(-0.3, 0.6, n2)), (1.0 - uSea.y) * 0.6 * (1.0 - seaIce));
      // the frozen margin is dusted by the land wind: near the shore the ice takes the colour of the ground it borders
      water = mix(water, ground * 0.92, (1.0 - uSea.y) * 0.75 * (1.0 - smoothstep(0.05, 0.55 + 0.25 * nC, depth)));
      ground = mix(ground, water, wetL);
      n = normalize(mix(n, p, wetL));
    }
    // snow once there is a water cycle
    // snow once there is a water cycle: lying snow needs the ground well below freezing, so a warm planet keeps it on
    // the cold uplands and high latitudes; near the line it is patchy (ragged edge, rock and scrub showing through)
    float snowT = Tloc + 6.0 * n1 + 3.0 * n2;
    float snow = uWeather.y * smoothstep(253.0, 241.0, snowT) * (1.0 - wetL);
    ground = mix(ground, vec3(0.74, 0.75, 0.76), snow * mix(0.45, 0.86, smoothstep(241.0, 228.0, snowT)));

    // life: from the coasts and valleys outwards, where it is warm enough
    float warm = smoothstep(262.0, 280.0, Tloc) * (1.0 - smoothstep(305.0, 325.0, Tloc));
    float score = 0.55 * (uSea.x > -50.0 ? exp(-max(-depth, 0.0) / 2.2) : 0.0) + 0.45 * hab + 0.1 * grain;
    // the global cover is a fraction of the whole surface, so at genesis (a quarter) most warm lowland is green:
    // the threshold falls four times as fast as the cover grows, starting from the coasts and valleys
    float gate = 1.0 - uBio * 4.0;
    float g = smoothstep(gate, gate + 0.2, score + 0.08 * n2) * warm * (1.0 - wetL) * (1.0 - snow) * (1.0 - ice);
    // first lichen and crust (olive-grey), then grass and scrub, then dense cover where it is wettest; the lush tone
    // is a real chlorophyll green, dark and saturated, so it holds up under the thicker atmosphere's haze
    float lush = smoothstep(0.0, 0.35, score - gate) * smoothstep(0.08, 0.45, uBio);
    vec3 crust = vec3(0.11, 0.115, 0.05), grass = vec3(0.066, 0.122, 0.032), forest = vec3(0.026, 0.090, 0.030);
    vec3 green = mix(crust, grass, smoothstep(0.04, 0.3, uBio));
    green = mix(green, forest, lush * (0.6 + 0.4 * hab));
    green *= (0.9 + 0.25 * (n1 * 0.5 + 0.5)) * (0.78 + 0.45 * alb);
    ground = mix(ground, green, g * 0.96);

    // lighting
    float ndlG = dot(p, sun);
    float ndl = dot(n, sun);
    float term = smoothstep(-0.03, 0.12, ndlG);
    float mu = max(dot(p, -rd), 0.0);
    // wrapped: the dusty sky lights the slopes turned from the Sun, so crater walls near the terminator go dim brown
    // rather than black, as in orbital images of Mars and unlike the airless Moon
    float diff = clamp((ndl + 0.22) / 1.22, 0.0, 1.0) * smoothstep(-0.03, 0.12, ndlG) * mix(1.0, smoothstep(-0.1, 0.25, ndl), 0.35);
    diff = pow(diff, 0.92) * pow(max(mu, 0.02), 0.08);   // Minnaert-like dusty regolith, flatter than Lambert
    float am = 1.0 / (max(ndlG, 0.0) + 0.06);
    vec3 sunT = exp(-(tauR + tauD) * min(am, 12.0) * 0.6);
    vec3 sky = (vec3(1.0) - exp(-(tauR * 1.5 + tauD * 0.6))) * term * 0.35;
    vec3 lit = ground * (diff * sunT * 1.15 + sky);
    // sun glint on open water
    if (wetL > 0.0) {
      vec3 hv = normalize(sun - rd);
      float hd = max(dot(p, hv), 0.0);
      float spec = (pow(hd, 900.0) * 1.4 + pow(hd, 60.0) * 0.035) * term * (0.3 + 0.7 * pow(1.0 - mu, 5.0) + 0.3);
      lit += wetL * uSea.y * spec * sunT;
    }

    // clouds: two drifting fields cross-faded, zonal winds by latitude band; orographic clouds on Tharsis; polar hood
    float wind = 0.022 * cos(2.0 * lat) - 0.012 * cos(6.0 * lat);
    // zonal winds shear any advected texture into arcs over time, so advect in two staggered 3-sol cycles and
    // cross-fade between them (flow-map style): the pattern keeps moving and never winds up
    float cyc = uTime / 3.0, f0 = fract(cyc), f1 = fract(cyc + 0.5), wf = abs(f0 * 2.0 - 1.0);
    vec2 o0 = vec2(wind * f0 * 3.0 + floor(cyc) * 0.173, 0.0), o1 = vec2(wind * f1 * 3.0 + floor(cyc + 0.5) * 0.291 + 0.5, 0.021);
    float ca = mix(texture(uCloud, uv + o0).r, texture(uCloud, uv + o1).r, wf);
    float cb = mix(texture(uCloud, uv * vec2(1.0, 1.0) + o1.yx + o0).g, texture(uCloud, uv + o1 + 0.37).g, wf);
    float cc = texture(uCloud, uv + o0 * 1.6 + 0.11).a;
    float cfield = mix(ca, cb, 0.35 + 0.3 * sin(uTime * 0.7 + lat * 3.0));
    float cov = uWeather.x * (0.8 + 0.3 * cos(lat * 6.0)) ;
    cfield += 0.12 * (N2.g - 0.5) + 0.06 * (cc - 0.5);
    float thrC = mix(0.88, 0.36, clamp(cov, 0.0, 1.0));
    // where clouds may form is decided on a blurred copy of the field (about 9 deg), so a lone noise peak never makes
    // an isolated puff; the full-resolution field then gives the edges and texture inside that mask
    float caB = mix(textureLod(uCloud, uv + o0, 4.7).r, textureLod(uCloud, uv + o1, 4.7).r, wf);
    float cbB = mix(textureLod(uCloud, uv * vec2(1.0, 1.0) + o1.yx + o0, 4.7).g, textureLod(uCloud, uv + o1 + 0.37, 4.7).g, wf);
    float cfB = mix(caB, cbB, 0.35 + 0.3 * sin(uTime * 0.7 + lat * 3.0));
    float cmask = smoothstep(thrC - 0.06, thrC + 0.04, cfB);
    float dens = cmask * smoothstep(thrC - 0.1, thrC + 0.12, cfield) * 0.92;
    dens = max(dens, uWeather.z * 0.85 * smoothstep(9.0, 16.0, hAir) * smoothstep(0.5, 0.62, cfield + 0.3 * (cc - 0.5)));
    dens = max(dens, uWeather.w * wint * smoothstep(40.0, 15.0, colat) * (0.5 + 0.5 * cb));
    vec2 sOff = vec2(dot(sun, east) / (TAU * cl), dot(sun, north) / PI) * 0.01;
    float shadowC = smoothstep(thrC - 0.04, thrC + 0.14, texture(uCloud, uv + sOff + o0).r);
    lit *= 1.0 - 0.35 * shadowC * cov;
    vec3 cloudLit = vec3(0.92, 0.91, 0.89) * (smoothstep(-0.08, 0.35, ndlG) * sunT + sky * 1.5);
    lit = mix(lit, cloudLit, dens);

    // dust storm veil
    float sm = uStorm.w <= -1.0 ? 1.0 : smoothstep(uStorm.w - 0.06, uStorm.w + 0.06, dot(p, uStorm.xyz) + 0.08 * n1);
    float dustTex = texture(uCloud, uv + vec2(0.01 * uTime, 0.0)).b;
    float veil = uStormAmt * sm * (0.55 + 0.45 * dustTex);
    lit = mix(lit, dustCol * 0.42 * (smoothstep(-0.1, 0.35, ndlG) * sunT + sky), clamp(veil, 0.0, 0.97));

    // night side: the factory and the seed-factory network. Each site is a small cluster of lights (works, yards, a
    // spur along the access road), spreading as its activity grows; cloud and dust swallow them
    float night = smoothstep(0.08, -0.14, ndlG);
    if (night > 0.0 && uNLights > 0) {
      vec4 N3 = texture(uNoise, uv * vec2(400.0, 200.0));
      float speck = smoothstep(0.35, 0.8, N3.b) * (0.6 + 0.4 * N3.a);
      float L = 0.0;
      for (int i = 0; i < 32; i++) {
        if (i >= uNLights) break;
        vec4 li = uLights[i];
        float w = clamp(li.w, 0.0, 1.5);
        float R = 0.002 + 0.011 * w * w;                    // cluster radius, rad (1 rad = 3390 km): the main works outgrow the outposts
        vec3 dp = p - li.xyz;
        if (dot(dp, dp) > R * R * 9.0) continue;
        vec3 e = normalize(cross(vec3(0.0, 1.0, 0.0), li.xyz) + vec3(1e-5, 0.0, 0.0)), nn = cross(li.xyz, e);
        vec2 q = vec2(dot(dp, e), dot(dp, nn));
        float s2 = R * R * 0.05;
        float c = 0.0;
        for (int k = 0; k < 6; k++) {
          float fk = float(k), h = fract(sin(fk * 12.9898 + float(i) * 78.233) * 43758.5453);
          float r = R * sqrt((fk + 0.5) / 6.0) * (0.5 + 0.8 * h), th = fk * 2.39996 + float(i) * 1.7 + h * 2.5;
          vec2 o = r * vec2(cos(th), sin(th));
          float wk = k == 0 ? 1.0 : (0.35 + 0.5 * h) * smoothstep(0.1 * fk, 0.1 * fk + 0.35, w);
          c += wk * exp(-dot(q - o, q - o) / (s2 * (k == 0 ? 2.2 : 0.5 + h)));
        }
        L += w * c * (0.25 + 1.1 * speck) + w * 0.025 * exp(-dot(q, q) / (R * R * 1.5));
      }
      lit += night * L * vec3(1.0, 0.58, 0.26) * (1.0 - 0.75 * dens) * (1.0 - 0.85 * clamp(veil, 0.0, 1.0)) * 1.3;
    }

    // atmosphere along the view path to the ground; the column scales with the local surface pressure (H = 11 km)
    float col0 = exp(-h / 11.0);
    tauR *= col0; tauD *= col0;
    float mv = min(1.0 / (mu + 0.035), 30.0);
    vec3 trans = exp(-(tauR + tauD) * mv * 0.5);
    float sunlit = smoothstep(-0.2, 0.25, ndlG);
    vec3 insc = (vec3(1.0) - exp(-tauR * mv)) * vec3(0.55, 0.75, 1.0) * 0.55 + (vec3(1.0) - exp(-tauD * mv * 0.5)) * dustCol * 0.32;
    col = lit * trans + insc * sunlit * 0.5;
    alpha = 1.0;
  }

  // limb: grazing column density through an exponential shell (Chapman), lit where the tangent point sees the sun
  if (!hit || disc > 0.0) {
    float tc = max(-b, 0.0);
    vec3 cp = ro + rd * tc;
    float hmin = length(cp);
    if (!hit && hmin < 1.0 + 14.0 * H) {
      float col1 = exp(-(hmin - 1.0) / H) * sqrt(TAU * hmin / H);
      vec3 tR = tauR * col1, tD = tauD * col1;
      float lt = smoothstep(-0.32, 0.22, dot(cp / hmin, sun));
      float fwd = 0.55 + 1.6 * pow(max(dot(rd, sun), 0.0), 6.0);
      vec3 sc = (vec3(1.0) - exp(-tR)) * vec3(0.62, 0.80, 1.0) * 1.15 + (vec3(1.0) - exp(-tD)) * dustCol * 0.5 * fwd;
      col += sc * lt;
      alpha = max(alpha, clamp(max(sc.r, max(sc.g, sc.b)) * lt * 1.4, 0.0, 1.0));
    }
  }

  // mirrors: glints above the south pole
  for (int i = 0; i < 16; i++) {
    if (i >= uNPts) break;
    vec3 v = uPts[i].xyz - ro; float tp = dot(v, rd);
    if (tp <= 0.0 || tp > tFar) continue;
    float px = length(v - rd * tp) / (tp * uPixAng);
    float g = uPts[i].w * (exp(-px * px * 0.6) + 0.18 * exp(-px * 0.35));
    col += g * vec3(1.0, 0.94, 0.82);
    alpha = max(alpha, clamp(g, 0.0, 1.0));
  }
  // incoming bodies: streaks, bright head, fading tail
  for (int i = 0; i < 8; i++) {
    if (i >= uNStreak) break;
    vec3 A = uStreak[i * 2].xyz, Bt = uStreak[i * 2 + 1].xyz; float w = uStreak[i * 2].w;
    vec3 u = Bt - A, w0 = ro - A;
    float a = dot(u, u), bb = dot(u, rd), d = dot(u, w0), e = dot(rd, w0);
    float den = a - bb * bb;
    float s = den > 1e-6 ? clamp((d - bb * e) / den, 0.0, 1.0) : 0.0;
    vec3 q = A + u * s; float tq = dot(q - ro, rd);
    if (tq <= 0.0 || tq > tFar) continue;
    float px = length(q - ro - rd * tq) / (tq * uPixAng);
    float g = w * exp(-px * px * 0.8) * pow(1.0 - s, 2.0);
    col += g * vec3(1.0, 0.86, 0.66);
    alpha = max(alpha, clamp(g, 0.0, 1.0));
  }

  // ACES fit (Narkowicz 2015): keeps mid-tone contrast, so albedo provinces stay legible
  col *= uExposure;
  col = clamp((col * (2.51 * col + 0.03)) / (col * (2.43 * col + 0.59) + 0.14), 0.0, 1.0);
  col = pow(col, vec3(1.0 / 2.2));
  // opaque: deep space behind; transparent: premultiplied, so the glow never outshines its own alpha
  if (uOpaque > 0.5) o = vec4(col + vec3(0.010, 0.010, 0.014) * (1.0 - min(alpha, 1.0)), 1.0);
  else o = vec4(col, clamp(max(alpha, max(col.r, max(col.g, col.b))), 0.0, 1.0));
}`,Ye=14400,Xe=Math.sin(_.latitudeDeg*Math.PI/180)**1.5,Ze=(e,t,n)=>{let r=Math.max(0,Math.min(1,(n-e)/(t-e)));return r*r*(3-2*r)},Qe=(e,t,n)=>Math.max(t,Math.min(n,e)),$e=e=>e.inventory===`1993`?100:12,et=(e,t)=>(e-t*Xe)/(1-Xe),tt=(e,t)=>(t?_.seaMaxFraction:_.seaMaxFractionNoFlood)*Ze(_.seaStartT,_.seaFullT,e),nt=e=>Ze(-1.5,.8,Math.log10(Math.max(1e-4,e))),rt=e=>Qe(Math.log10(1+e)/3.4,0,1.4),it=new Set([`belt`,`underground`,`splitter`,`pipe`,`pipe_underground`,`pole`,`container`,`dike`,`spoil`]),at=new Set([`working`,`low_power`,`charging`,`discharging`]);function ot(e){let t=0;for(let n of e){let e=y[n.proto]?.kind;e&&!it.has(e)&&at.has(n.status)&&t++}return t}function st(e){let t=g(e),n=t+_.startSolTime;return{Ls:v(t).Ls,solTime:n-Math.floor(n),sols:t}}function ct(e,t){return{lat:S(e)*180/Math.PI,lon:((Y.lon-(t-.5)*360)%360+360)%360}}function lt(e,t,n){let r=0;return t>=_.tippingP&&(r=1),r>=1&&e>=_.thawT&&(r=2),r>=2&&e>=_.tripleT&&t>_.tripleP&&(r=3),r>=3&&n>=_.genesisBio&&(r=4),r}function ut(e,t,n,r,i=0){let a=nt(r);return{wet:a,cloud:Qe(.05+.5*a+i,0,.9),open:Ze(271,276.5,e)}}function dt(e,t,n,r,i){let{Ls:a,solTime:o}=st(r),s=e.seaLevel>-999?tt(e.Tsite,n.flooding):0,c=ut(e.Tsite,e.Teq,e.Tpole,e.pH2O,.15*t.cloud),l=(e.impacts??[]).map(e=>(e.at-r)/Ye).filter(e=>e>0);return{time:r/Ye,Ls:a,solTime:o,pressure:e.pressure,pCO2:e.pCO2,tau:t.tau,storm:t.storm?{kind:t.storm.kind,amount:Qe(1-Math.exp(-t.tau*.32),0,.97)}:null,Tmax:e.Teq,Tpole:e.Tpole,Tsite:e.Tsite,capFrac:Qe(e.cap/$e(n),0,1),seaFrac:s,...c,bio:e.biosphere,lights:rt(i),active:i,network:e.network??0,mirrors:e.mirrors,tugs:l,phase:x.indexOf(e.phase)}}function ft(e,t,n){let{Ls:r,solTime:i}=st(e.t),a=$e(t),o=et(e.T,e.Tpole),s=o/1.1,c=n.tick>0?Qe(e.t/n.tick,0,1):1,l=e.t>n.tick,u=C(s),d=Math.max(.1,e.P-(n.pN2+n.pO2)*(l?1:c)-u-.116),f=e.cap===void 0?Qe(1-(e.P-6.1)/a,0,1):Qe(e.cap/a,0,1),p=e.bio??(l?n.bio:0);return{time:e.t/Ye,Ls:r,solTime:i,pressure:e.P,pCO2:d,tau:.4,storm:null,Tmax:o,Tpole:e.Tpole,Tsite:e.T,capFrac:f,seaFrac:tt(e.T,t.flooding),...ut(e.T,o,e.Tpole,u),bio:p,lights:e.act===void 0?0:rt(e.act),network:e.net??0,mirrors:e.mir??(l?n.mirrors:Math.round(n.mirrors*Ze(.5,1,c))),tugs:[],phase:lt(e.T,e.P,p)}}function pt(e,t){if(t<=e[0].t)return e[0];let n=0,r=e.length-1;if(t>=e[r].t)return e[r];for(;r-n>1;){let i=n+r>>1;e[i].t<=t?n=i:r=i}let i=e[n],a=e[r],o=(t-i.t)/(a.t-i.t||1),s=(e,t)=>e===void 0||t===void 0?e??t:e+(t-e)*o;return{t,T:i.T+(a.T-i.T)*o,P:Math.exp(Math.log(i.P)+(Math.log(a.P)-Math.log(i.P))*o),Tpole:i.Tpole+(a.Tpole-i.Tpole)*o,bio:s(i.bio,a.bio),cap:s(i.cap,a.cap),net:s(i.net,a.net),mir:s(i.mir,a.mir),act:s(i.act,a.act)}}function mt(e,t,n,r=82,i=.5){let a=Ze(210,285,e),o=Math.min(e-20,148+(e-208)*.9+25*Ze(6,300,t)),s=et(e,o),c=C(s/1.1),l=Ze(272,285,e)*.6;return{time:n,Ls:r,solTime:i,pressure:t,pCO2:t*.95,tau:.4*(1-.6*a),storm:null,Tmax:s,Tpole:o,Tsite:e,capFrac:Qe(1-(t-6.1)/100,0,1),seaFrac:tt(e,!0),...ut(e,s,o,c),bio:l,lights:.25+.9*a,network:Math.round(18*Ze(240,280,e)),mirrors:Math.round(6*Ze(230,260,e)),tugs:[],phase:lt(e,t,l)}}function ht(e){let t=b(Math.max(.05,e.pCO2)),n=t=>Qe(.5-.5*(t?1:-1)*Math.sin(S(e.Ls))/Math.sin(25.19*Math.PI/180),0,1),r=Qe((t+32-e.Tpole)/32,0,1);return{southCapKm:e.capFrac>.002?80+230*Math.sqrt(e.capFrac):0,northCapKm:560*(1-Ze(212,262,e.Tpole))+60*(1-Ze(240,275,e.Tpole)),frostN:38*n(!0)*r,frostS:40*n(!1)*r,winterDrop:40/(1+e.pressure/100)}}var gt=-10,_t=35;function vt(e,t={}){let n=!!t.transparent,r=t.maxDpr??1.5,i=t.fps?1e3/t.fps-2:0,a=Math.tan((t.fov??26)*Math.PI/180/2),o=e.getContext(`webgl2`,{alpha:n,premultipliedAlpha:!0,antialias:!1,depth:!1,stencil:!1,powerPreference:`low-power`,preserveDrawingBuffer:!1}),s=e=>({ok:!1,error:e,setFrame(){},start(){},stop(){},draw(){},project:()=>null,pick:()=>null,levelFor:()=>-100,radiusPx:()=>0,stats:()=>({gpuMs:null,frameMs:0,fps:0,width:0,height:0}),dispose(){}});if(!o)return s(`WebGL2 is not available`);let c=!!o.getExtension(`EXT_color_buffer_float`);o.getExtension(`OES_texture_float_linear`);let l=o.getExtension(`EXT_texture_filter_anisotropic`),u=o.getExtension(`EXT_disjoint_timer_query_webgl2`),d=(e,t)=>{let n=o.createShader(e);if(o.shaderSource(n,t),o.compileShader(n),!o.getShaderParameter(n,o.COMPILE_STATUS)){let e=o.getShaderInfoLog(n);throw o.deleteShader(n),Error(e??`shader`)}return n},f=e=>{let t=o.createProgram(),n=d(o.VERTEX_SHADER,He),r=d(o.FRAGMENT_SHADER,e);if(o.attachShader(t,n),o.attachShader(t,r),o.bindAttribLocation(t,0,`aPos`),o.linkProgram(t),o.deleteShader(n),o.deleteShader(r),!o.getProgramParameter(t,o.LINK_STATUS))throw Error(o.getProgramInfoLog(t)??`link`);let i={},a=o.getProgramParameter(t,o.ACTIVE_UNIFORMS);for(let e=0;e<a;e++){let n=o.getActiveUniform(t,e),r=n.name.replace(/\[0\]$/,``);i[r]=o.getUniformLocation(t,n.name)}return{p:t,u:i}},p,m,h,g;try{p=f(c?Ge:Ge.replace(`o = vec4(h, alb`,`o = vec4((h - (${gt}.0)) / ${_t}.0, alb`)),m=f(Ke),h=f(qe),g=f(Je)}catch(e){return s(String(e.message??e))}let _=o.createVertexArray(),v=o.createBuffer();o.bindVertexArray(_),o.bindBuffer(o.ARRAY_BUFFER,v),o.bufferData(o.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),o.STATIC_DRAW),o.enableVertexAttribArray(0),o.vertexAttribPointer(0,2,o.FLOAT,!1,0,0);let y=t.quality===`low`?1024:2048,b=y/2,x=1024,S=(e,t,n,r,i)=>{let a=o.createTexture();o.bindTexture(o.TEXTURE_2D,a);let s=Math.floor(Math.log2(Math.max(e,t)))+1;return o.texStorage2D(o.TEXTURE_2D,s,n,e,t),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_WRAP_S,o.REPEAT),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_WRAP_T,o.CLAMP_TO_EDGE),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_MIN_FILTER,o.LINEAR_MIPMAP_LINEAR),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_MAG_FILTER,o.LINEAR),l&&o.texParameterf(o.TEXTURE_2D,l.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(8,o.getParameter(l.MAX_TEXTURE_MAX_ANISOTROPY_EXT))),a},C=c?S(y,b,o.RGBA16F,o.RGBA,o.HALF_FLOAT):S(y,b,o.RGBA8,o.RGBA,o.UNSIGNED_BYTE),w=S(x,512,o.RGBA8,o.RGBA,o.UNSIGNED_BYTE),T=S(512,512,o.RGBA8,o.RGBA,o.UNSIGNED_BYTE);o.texParameteri(o.TEXTURE_2D,o.TEXTURE_WRAP_T,o.REPEAT);let E=o.createFramebuffer(),D=(e,t,n,r)=>{o.bindFramebuffer(o.FRAMEBUFFER,E),o.framebufferTexture2D(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,e,0),o.viewport(0,0,t,n),o.useProgram(r.p),o.uniform2f(r.u.uSize,t,n),o.drawArrays(o.TRIANGLES,0,3),o.bindTexture(o.TEXTURE_2D,e),o.generateMipmap(o.TEXTURE_2D)};D(C,y,b,p),D(w,x,512,m),D(T,512,512,h);let O=(()=>{let e=Math.round(Math.log2(y/256));o.framebufferTexture2D(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,C,e);let t=new Float32Array(32768);if(c){let e=new Float32Array(131072);o.readPixels(0,0,256,128,o.RGBA,o.FLOAT,e);for(let n=0;n<32768;n++)t[n]=e[n*4]}else{let e=new Uint8Array(131072);o.readPixels(0,0,256,128,o.RGBA,o.UNSIGNED_BYTE,e);for(let n=0;n<32768;n++)t[n]=e[n*4]/255*_t+gt}let n=Array.from({length:32768},(e,t)=>t).sort((e,n)=>t[e]-t[n]),r=new Float32Array(32768),i=new Float32Array(32768),a=0;for(let e=0;e<128;e++)a+=Math.cos(((e+.5)/128-.5)*Math.PI)*256;let s=0;for(let e=0;e<n.length;e++){let o=n[e],c=Math.floor(o/256);s+=Math.cos(((c+.5)/128-.5)*Math.PI)/a,r[e]=t[o],i[e]=s}return{lv:r,cum:i}})();o.bindFramebuffer(o.FRAMEBUFFER,null);let k=e=>{if(!(e>0))return-100;let{lv:t,cum:n}=O,r=0,i=n.length-1;for(;r<i;){let t=r+i>>1;n[t]<e?r=t+1:i=t}let a=Math.max(0,r-1),o=n[r]>n[a]?(e-n[a])/(n[r]-n[a]):0;return t[a]+(t[r]-t[a])*Math.max(0,Math.min(1,o))},A=null,j=null,M=1,N=1,P={pos:[0,0,3],right:[1,0,0],up:[0,1,0],fwd:[0,0,-1]},F=new Float32Array(9),I=new Float32Array(128),L=new Float32Array(64),R=new Float32Array(64),z=[0,0,0];function ee(e){let t=Le(Math.max(-88.5,Math.min(88.5,e.lat)),e.lon);P.pos=[t[0]*e.dist,t[1]*e.dist,t[2]*e.dist];let n=[-t[0],-t[1],-t[2]],r=[n[1]*0-n[2],n[2]*0-n[0]*0,+n[0]-n[1]*0],i=Math.hypot(r[0],r[1],r[2])||1;r=r.map(e=>e/i);let a=[r[1]*n[2]-r[2]*n[1],r[2]*n[0]-r[0]*n[2],r[0]*n[1]-r[1]*n[0]];P.right=r,P.up=a,P.fwd=n,F.set([r[0],r[1],r[2],a[0],a[1],a[2],-n[0],-n[1],-n[2]])}let B=null,V=0,H=0,U=0,W=performance.now(),G=null,te=0;function K(t=0){if(!A||o.isContextLost())return;let r=performance.now(),{state:i,view:s,sunLock:l}=A(t);ee(s);let d=e.width,f=e.height;o.bindFramebuffer(o.FRAMEBUFFER,null),o.viewport(0,0,d,f),n&&(o.clearColor(0,0,0,0),o.clear(o.COLOR_BUFFER_BIT));let{p,u:m}=g;o.useProgram(p),o.activeTexture(o.TEXTURE0),o.bindTexture(o.TEXTURE_2D,C),o.uniform1i(m.uBase,0),o.activeTexture(o.TEXTURE1),o.bindTexture(o.TEXTURE_2D,w),o.uniform1i(m.uCloud,1),o.activeTexture(o.TEXTURE2),o.bindTexture(o.TEXTURE_2D,T),o.uniform1i(m.uNoise,2),o.uniform2f(m.uRes,d,f),o.uniform2f(m.uBaseSize,y,b),o.uniform3f(m.uCamPos,P.pos[0],P.pos[1],P.pos[2]),o.uniformMatrix3fv(m.uCamBasis,!1,F),o.uniform1f(m.uTanHalf,a),o.uniform1f(m.uPixAng,2*a/f);let h=ct(i.Ls,i.solTime),_=l==null?h.lon:s.lon+l,v=Le(h.lat,_,z);o.uniform3f(m.uSun,v[0],v[1],v[2]),o.uniform1f(m.uSubLat,h.lat),o.uniform1f(m.uTime,i.time);let x=ht(i),S=3168/Math.log(123e8/Math.max(.05,i.pCO2));o.uniform4f(m.uTemp,i.Tmax,i.Tpole,S,x.winterDrop),o.uniform4f(m.uIce,x.southCapKm>0?1-x.southCapKm/1200:2,x.northCapKm>0?1-x.northCapKm/1200:2,x.frostN,x.frostS),o.uniform4f(m.uSea,k(i.seaFrac),i.open,266,0);let E=Math.log10(Math.max(1,i.pressure)),D=.008+.022*Math.max(0,Math.min(1,(E-.78)/2.2));o.uniform4f(m.uAtm,i.pressure,i.storm?Math.min(i.tau,3)*.6:i.tau,D,.05*i.wet);let O=Math.exp(-(((i.Ls-95)/40)**2));o.uniform4f(m.uWeather,i.cloud,i.wet,.32*(.3+.7*O),.25*(1-i.wet));let M=Le(Y.lat,Y.lon,z);o.uniform4f(m.uStorm,M[0],M[1],M[2],i.storm?.kind===`global`?-2:Math.cos(28*Math.PI/180)),o.uniform1f(m.uStormAmt,i.storm?i.storm.amount:0),o.uniform1f(m.uBio,i.bio),o.uniform1f(m.uExag,5),o.uniform1f(m.uOpaque,+!n),o.uniform1f(m.uExposure,1.25),o.uniform2f(m.uElev,c?1:_t,c?0:gt);let N=0;if(i.lights>.01){let e=Le(Y.lat,Y.lon,z);I.set([e[0],e[1],e[2],i.lights],0),N=1}let H=Ve(Math.min(31,Math.ceil(i.network)));for(let e=0;e<H.length;e++){let t=Math.max(0,Math.min(1,i.network-e)),n=Le(H[e].lat,H[e].lon,z);I.set([n[0],n[1],n[2],.25+.45*t],N*4),N++}o.uniform4fv(m.uLights,I),o.uniform1i(m.uNLights,N);let W=Math.min(16,Math.round(i.mirrors));for(let e=0;e<W;e++){let t=e/Math.max(1,W)*Math.PI*2+i.time*.05,n=[v[0]*.55,-1.42,v[2]*.55],r=[n[0]+Math.cos(t)*.16,n[1]+Math.sin(t*1.7)*.03,n[2]+Math.sin(t)*.16];L.set([r[0],r[1],r[2],.55+.45*Math.sin(i.time*9+e*2.3)**2],e*4)}o.uniform4fv(m.uPts,L),o.uniform1i(m.uNPts,W);let K=0;for(let e=0;e<i.tugs.length&&K<8;e++){let t=i.tugs[e];if(t>4||t<=0)continue;let n=Le(52+6*Math.sin(e*1.7),(40+e*67)%360),r=[n[0]+.7*Math.sin(e+1),n[1]+.5,n[2]+.7*Math.cos(e*2+1)],a=Math.hypot(r[0],r[1],r[2]);r[0]/=a,r[1]/=a,r[2]/=a;let o=1.02+t*.9,s=[n[0]+r[0]*(o-1),n[1]+r[1]*(o-1),n[2]+r[2]*(o-1)],c=[s[0]+r[0]*.3,s[1]+r[1]*.3,s[2]+r[2]*.3];R.set([s[0],s[1],s[2],1.3,c[0],c[1],c[2],0],K*8),K++}o.uniform4fv(m.uStreak,R),o.uniform1i(m.uNStreak,K),u&&!G&&U%30==0&&(G=o.createQuery(),o.beginQuery(u.TIME_ELAPSED_EXT,G),te=U),o.drawArrays(o.TRIANGLES,0,3),u&&G&&te===U&&o.endQuery(u.TIME_ELAPSED_EXT),u&&G&&te!==U&&o.getQueryParameter(G,o.QUERY_RESULT_AVAILABLE)&&(o.getParameter(u.GPU_DISJOINT_EXT)||(B=o.getQueryParameter(G,o.QUERY_RESULT)/1e6),o.deleteQuery(G),G=null),U++,V=V*.9+(performance.now()-r)*.1,j?.()}let q=0,J=!1,ne=!0,re=0,ie=0,ae=e=>{if(q=0,!J||!ne||document.hidden||(q=requestAnimationFrame(ae),e-ie<i))return;let t=re?Math.min(.1,(e-re)/1e3):0;re=e,ie=e,K(t),e-W>1e3&&(H=Math.round(U*1e3/(e-W)),U=0,W=e)},oe=()=>{J&&ne&&!document.hidden&&!q&&(re=0,q=requestAnimationFrame(ae))},se=()=>{let t=e.getBoundingClientRect();M=Math.max(1,e.clientWidth||t.width),N=Math.max(1,e.clientHeight||t.height);let n=t.width>0&&e.clientWidth>0?t.width/e.clientWidth:1,i=Math.min(r,window.devicePixelRatio||1)*n,a=Math.max(1,Math.round(M*i)),o=Math.max(1,Math.round(N*i));(e.width!==a||e.height!==o)&&(e.width=a,e.height=o,J||K())},ce=new ResizeObserver(se);ce.observe(e);let le=new IntersectionObserver(e=>{ne=e.some(e=>e.isIntersecting),oe()});le.observe(e);let ue=()=>oe();document.addEventListener(`visibilitychange`,ue);let de=e=>{e.preventDefault(),J=!1};e.addEventListener(`webglcontextlost`,de),se();let fe=(e,t)=>{let n=Le(e,t),r=[n[0]-P.pos[0],n[1]-P.pos[1],n[2]-P.pos[2]],i=r[0]*P.fwd[0]+r[1]*P.fwd[1]+r[2]*P.fwd[2];if(i<=0)return null;let o=(r[0]*P.right[0]+r[1]*P.right[1]+r[2]*P.right[2])/(i*a),s=(r[0]*P.up[0]+r[1]*P.up[1]+r[2]*P.up[2])/(i*a),c=Math.hypot(r[0],r[1],r[2]),l=-(n[0]*r[0]+n[1]*r[1]+n[2]*r[2])/c;return{x:(o*N+M)/2,y:(N-s*N)/2,facing:l}},pe=(e,t)=>{let n=(e*2-M)/N,r=(N-t*2)/N,i=[0,1,2].map(e=>P.right[e]*n*a+P.up[e]*r*a+P.fwd[e]),o=Math.hypot(i[0],i[1],i[2]);i[0]/=o,i[1]/=o,i[2]/=o;let s=P.pos[0]*i[0]+P.pos[1]*i[1]+P.pos[2]*i[2],c=P.pos[0]**2+P.pos[1]**2+P.pos[2]**2-1,l=s*s-c;if(l<0)return null;let u=-s-Math.sqrt(l);if(u<0)return null;let[d,f]=Re(P.pos[0]+i[0]*u,P.pos[1]+i[1]*u,P.pos[2]+i[2]*u);return{lat:d,lon:f}},me=!1;return{ok:!0,error:null,setFrame(e,t){A=e,j=t??null,J||K()},start(){J=!0,oe()},stop(){J=!1,q&&cancelAnimationFrame(q),q=0},draw(){K(0)},project:fe,pick:pe,levelFor:k,radiusPx(e){return N/2/(Math.sqrt(e*e-1)*a)},stats:()=>({gpuMs:B,frameMs:V,fps:H,width:e.width,height:e.height}),dispose(){me||(me=!0,J=!1,q&&cancelAnimationFrame(q),q=0,ce.disconnect(),le.disconnect(),document.removeEventListener(`visibilitychange`,ue),e.removeEventListener(`webglcontextlost`,de),G&&o.deleteQuery(G),o.deleteTexture(C),o.deleteTexture(w),o.deleteTexture(T),o.deleteFramebuffer(E),o.deleteBuffer(v),o.deleteVertexArray(_),o.deleteProgram(p.p),o.deleteProgram(m.p),o.deleteProgram(h.p),o.deleteProgram(g.p),o.getExtension(`WEBGL_lose_context`)?.loseContext())}}}var yt=14400,bt=e=>e/yt;function xt({frame:r,after:a,options:o,class:s,onGlobe:c}){let l=t(null),u=t(r);u.current=r;let d=t(a);d.current=a;let[f,p]=e(null);return n(()=>{let e=vt(l.current,o);if(!e.ok)p(e.error),c?.(null);else return e.setFrame(e=>u.current(e),()=>d.current?.()),e.start(),c?.(e),()=>{c?.(null),e.dispose()}},[]),i(`div`,{class:`ov-canvas `+(s??``),children:[i(`canvas`,{ref:l,"aria-hidden":`true`}),f&&i(`p`,{class:`ov-err`,children:[`The orbital view needs WebGL 2. `,f]})]})}function St(e,t){let n=e.state.planet,r=e.state.tick,i=n.history.map(e=>({t:e.t,T:e.T,P:e.P,Tpole:e.Tpole,bio:e.bio,...Ct(e)}));i.push({t:r,T:n.Tsite,P:n.pressure,Tpole:n.Tpole,bio:n.biosphere,cap:n.cap,net:n.network??0,mir:n.mirrors});let a=[];try{a=e.climate.forecast(t)}catch{a=[]}let o=a[0]?.sol??bt(r);for(let e of a.slice(1))i.push({t:r+(e.sol-o)*yt,T:e.T,P:e.P,Tpole:e.Tpole});let s=e=>{let t=i.find(e);return t?{sol:bt(t.t),fc:t.t>r}:null},c=[],l=(e,t)=>{t&&t.sol>.05&&c.push({name:e,...t})};return l(`Tipping`,s(e=>e.P>=_.tippingP)),l(`Thaw`,s(e=>e.P>=_.tippingP&&e.T>=_.thawT)),l(`Triple point`,s(e=>e.T>=_.tripleT&&e.P>_.tripleP)),l(`Genesis`,s(e=>(e.bio??0)>=_.genesisBio&&e.t<=r)),{pts:i,now:bt(r),end:bt(i[i.length-1].t),marks:c}}function Ct(e){let t=e;return{...t.cap===void 0?{}:{cap:t.cap},...t.net===void 0?{}:{net:t.net},...t.mir===void 0?{}:{mir:t.mir},...t.act===void 0?{}:{act:t.act}}}var wt=new WeakMap;function Tt(e){let t=performance.now(),n=wt.get(e);if(n&&t-n.at<1e3)return n.n;let r=ot(e.state.entities.values());return wt.set(e,{at:t,n:r}),r}function Et(e){let t=e.state.planet;return{tick:e.state.tick,entities:e.state.entities.size,network:t.network??0,mirrors:t.mirrors,bio:t.biosphere,pN2:t.pN2,pO2:t.pO2}}var Dt=[`northern spring`,`northern summer`,`northern autumn`,`northern winter`],Ot=e=>Dt[Math.floor((e%360+360)%360/90)],kt=e=>{let t=e*24,n=Math.floor(t),r=Math.floor((t-n)*60);return`${String(n).padStart(2,`0`)}:${String(r).padStart(2,`0`)}`},$=(e,t,n)=>Math.max(t,Math.min(n,e));function At(e,n,r,i={min:1.32,max:9}){let a=t(null),o=t(new Map),s=()=>{let[e,t]=[...o.current.values()];return Math.max(20,Math.hypot(e.x-t.x,e.y-t.y))},c=e=>{o.current.delete(e.pointerId);let[t]=[...o.current];t?a.current={x:t[1].x,y:t[1].y,id:t[0]}:a.current?.id===e.pointerId&&(a.current=null)};return{onPointerDown(e){o.current.set(e.pointerId,{x:e.clientX,y:e.clientY}),e.currentTarget.setPointerCapture(e.pointerId),a.current={x:e.clientX,y:e.clientY,id:e.pointerId}},onPointerMove(t){let n=o.current;if(n.has(t.pointerId)&&n.size>1){let o=s();n.set(t.pointerId,{x:t.clientX,y:t.clientY}),e.dist=$(1+(e.dist-1)*o/s(),i.min,i.max),a.current?.id===t.pointerId&&(a.current.x=t.clientX,a.current.y=t.clientY),r();return}n.has(t.pointerId)&&n.set(t.pointerId,{x:t.clientX,y:t.clientY});let c=a.current;if(!c||c.id!==t.pointerId)return;let l=t.currentTarget.clientHeight||600,u=2*Math.tan(13*Math.PI/180)*(e.dist-.85)/l*180/Math.PI;e.lon=((e.lon-(t.clientX-c.x)*u/Math.max(.3,Math.cos(e.lat*Math.PI/180)))%360+360)%360,e.lat=$(e.lat+(t.clientY-c.y)*u,-85,85),c.x=t.clientX,c.y=t.clientY,r()},onPointerUp:c,onPointerCancel:c,onWheel(t){t.preventDefault(),e.dist=$(1+(e.dist-1)*Math.exp(t.deltaY*.0012),i.min,i.max),r()},onDblClick(t){let a=t.currentTarget,o=a.getBoundingClientRect(),s=a.clientWidth>0&&o.width>0?a.clientWidth/o.width:1,c=n()?.pick((t.clientX-o.left)*s,(t.clientY-o.top)*s);c&&(e.lat=$(c.lat,-85,85),e.lon=c.lon,e.dist=$(1+(e.dist-1)*.7,i.min,i.max),r())}}}function jt(e){return Fe.map(t=>{let n=document.createElement(`span`);return n.className=`ov-lbl is-${t.kind}`,n.textContent=t.name,e.appendChild(n),{el:n,name:t.name,lat:t.lat,lon:t.lon,rank:t.rank,w:t.name.length*7+12}})}function Mt(e,t,n,r,i,a,o){let s=[];if(i){let t=e.project(Y.lat,Y.lon);t&&t.facing>.05?(i.style.transform=`translate(${t.x.toFixed(1)}px, ${t.y.toFixed(1)}px)`,i.style.opacity=String($(t.facing*4,0,1)),s.push([t.x-8,t.y-8,t.x+120,t.y+22])):i.style.opacity=`0`}let c=r<2.3?2:+(r<3.6);for(let r of t){let t=n&&r.rank<=c?e.project(r.lat,r.lon):null;if(!t||t.facing<.22){r.el.style.opacity=`0`;continue}let i=t.x-r.w/2,l=t.y-7,u=[i,l,i+r.w,l+14];i<4||u[2]>a-4||l<4||u[3]>o-4||s.some(e=>e[0]<u[2]&&u[0]<e[2]&&e[1]<u[3]&&u[1]<e[3])?r.el.style.opacity=`0`:(s.push(u),r.el.style.opacity=String($((t.facing-.22)*4,0,1)),r.el.style.transform=`translate(${(t.x-r.w/2).toFixed(1)}px, ${(t.y-7).toFixed(1)}px)`)}}var Nt=16,Pt=null;function Ft({session:r}){let a=r.game,o=t(Pt??{lat:Y.lat+8,lon:Y.lon,dist:5.6}).current,s=t(null),c=t(null),l=t(null),m=t(null),g=t([]),[_,v]=e(!0),[y,b]=e(`day`),[x,S]=e(()=>St(a,60)),[C,w]=e(null),[T,E]=e(!1),[D,O]=e(null),k=t(null);k.current=C;let A=t(null),j=t({showLabels:_,lighting:y});j.current={showLabels:_,lighting:y},n(()=>()=>{Pt={...o}},[]),n(()=>{let e=setInterval(()=>S(St(a,60)),2e3);return()=>clearInterval(e)},[a]),n(()=>{let e=setInterval(()=>O(A.current&&{...A.current}),250);return()=>clearInterval(e)},[]),n(()=>{if(!T)return;let e=0,t=performance.now(),n=k.current??0;n>=x.end-.01&&(n=0);let r=Math.max(1,x.end)/Nt,i=a=>{n=Math.min(x.end,n+(a-t)/1e3*r),t=a,k.current=n,w(n),n>=x.end?E(!1):e=requestAnimationFrame(i)};return e=requestAnimationFrame(i),()=>cancelAnimationFrame(e)},[T,x.end]);let M=()=>{let e=k.current,t;return e===null?t=dt(a.state.planet,a.state.env,a.state.settings,a.state.tick,Tt(a)):(t=ft(pt(x.pts,e*yt),a.state.settings,Et(a)),t.time=performance.now()/1e3*.08),A.current=t,{state:t,view:o,sunLock:e!==null||j.current.lighting===`day`?38:null}},N=()=>{let e=s.current,t=c.current;e&&t&&(!g.current.length&&l.current&&(g.current=jt(l.current)),Mt(e,g.current,j.current.showLabels,o.dist,m.current,t.clientWidth,t.clientHeight-96))},P=At(o,()=>s.current,()=>{},{min:1.32,max:9}),F=(e,t,n)=>{o.lat=e,o.lon=t,n&&(o.dist=n)},I=e=>{let t=4*(o.dist-1)/3;if(e.key===`ArrowLeft`)o.lon-=t;else if(e.key===`ArrowRight`)o.lon+=t;else if(e.key===`ArrowUp`)o.lat=$(o.lat+t,-85,85);else if(e.key===`ArrowDown`)o.lat=$(o.lat-t,-85,85);else if(e.key===`+`||e.key===`=`)o.dist=$(1+(o.dist-1)*.85,1.32,9);else if(e.key===`-`)o.dist=$(1+(o.dist-1)/.85,1.32,9);else if(e.key===` `)E(e=>!e);else return;e.preventDefault(),e.stopPropagation()},L=D,R=C??x.now,z=C!==null&&C>x.now+.01;return i(`div`,{class:`ov`,children:[i(`div`,{class:`ov-stage`,ref:c,tabIndex:0,onKeyDown:I,...P,role:`img`,"aria-label":`Mars from orbit. Drag to turn the planet, scroll to zoom, double-click to centre a point.`,children:[i(xt,{frame:M,after:N,options:{quality:`high`,maxDpr:1.5},onGlobe:e=>{s.current=e}}),i(`div`,{class:`ov-labels`,ref:l}),i(`div`,{class:`ov-site`,ref:m,children:[i(`i`,{}),i(`span`,{children:[i(`b`,{children:`Landing site`}),a.state.settings.name]})]}),i(`div`,{class:`ov-cap kw-num`,children:[i(`b`,{children:C===null?`Mars today`:z?`Mars to come`:`Mars as it was`}),L&&i(`span`,{children:[`Sol `,h.n(R,0),`, `,Ot(L.Ls)]}),i(`span`,{children:[`seen from `,h.n(Math.round((o.dist-1)*Oe/100)*100,0),` km`]})]}),i(`div`,{class:`ov-nav`,children:[i(f,{label:`Centre on the landing site`,onClick:()=>F(Y.lat+8,Y.lon),children:`◎`}),i(f,{label:`North pole`,onClick:()=>F(72,o.lon),children:`N`}),i(f,{label:`South pole`,onClick:()=>F(-72,o.lon),children:`S`}),i(f,{label:`Zoom in`,onClick:()=>{o.dist=$(1+(o.dist-1)*.8,1.32,9)},children:`+`}),i(f,{label:`Zoom out`,onClick:()=>{o.dist=$(1+(o.dist-1)/.8,1.32,9)},children:`−`})]}),i(Lt,{tl:x,scrub:C,playing:T,onScrub:e=>{E(!1),w(e)},onPlay:()=>E(e=>!e),onLive:()=>{E(!1),w(null)}})]}),i(`aside`,{class:`ov-side`,children:[i(`div`,{class:`kw-section`,children:[C===null?`Now`:z?`Forecast`:`Record`,` `,i(`small`,{class:`kw-num`,children:[`sol `,h.n(R,1)]})]}),L&&i(It,{s:L,live:C===null}),i(`div`,{class:`kw-section`,children:`View`}),i(`div`,{class:`ov-opts`,children:[i(u,{value:_,onChange:v,label:`Names`,hint:`named regions, volcanoes and basins`}),i(`div`,{class:`ov-light`,children:[i(`span`,{children:`Lighting`}),i(d,{small:!0,value:C===null?y:`day`,onChange:e=>b(e),options:[{value:`real`,label:`Real Sun`,title:`Sun position from the season and the time of day at the landing site`},{value:`day`,label:`Day side`,title:`Keep the sunlit side facing you`}]})]}),i(`p`,{class:`ov-hint`,children:p(`Drag to turn · scroll to zoom · double-click to centre · Space plays the record`,`Drag to turn · pinch to zoom · tap twice to centre`)})]})]})]})}function It({s:e,live:t}){let n=[[`Pressure`,`${h.n(e.pressure,+(e.pressure<100))} mbar`],[`Site, summer mean`,`${h.n(e.Tsite,1)} K`,`${h.n(e.Tsite-273.15,0)} °C`],[`Pole`,`${h.n(e.Tpole,0)} K`],[`South cap CO₂ left`,h.pct(e.capFrac)],[`Planet under water`,h.pct(e.seaFrac,+(e.seaFrac<.1&&e.seaFrac>0)),e.seaFrac>0?e.open>.5?`open water`:`brine under ice`:void 0],[`Cloud cover`,h.pct(e.cloud)],[`Life`,h.pct(e.bio,+(e.bio>0&&e.bio<.1))],[`Seed factories`,h.n(Math.round(e.network),0)],[`Mirrors`,h.n(Math.round(e.mirrors),0)]];return t&&n.push([`Local time at the site`,kt(e.solTime)]),t&&e.active!==void 0&&n.push([`Machines at work`,h.n(e.active,0),`the lights on the night side`]),t&&e.storm&&n.push([`Dust storm`,`τ ${h.n(e.tau,1)}`,e.storm.kind]),t&&e.tugs.length&&n.push([`Bodies inbound`,String(e.tugs.length),`first in ${h.n(Math.min(...e.tugs),1)} sols`]),i(`dl`,{class:`ov-read`,children:n.map(([e,t,n])=>i(`div`,{children:[i(`dt`,{children:e}),i(`dd`,{class:`kw-num`,children:[t,n&&i(`small`,{children:n})]})]},e))})}function Lt({tl:n,scrub:r,playing:a,onScrub:o,onPlay:s,onLive:c}){let l=t(null),u=Math.max(.001,n.end),d=e=>`${$(e/u,0,1)*100}%`,p=e=>{let t=l.current.getBoundingClientRect();return $((e.clientX-t.left)/t.width,0,1)*u},[g,_]=e(!1),v=r??n.now,y=e=>e.stopPropagation();return i(`div`,{class:`ov-tl`,onPointerDown:y,onWheel:y,onDblClick:y,children:[i(f,{label:a?`Pause`:`Play the record from landfall`,onClick:s,children:a?`❚❚`:`▶`}),i(`div`,{class:`ov-track`,ref:l,onPointerDown:e=>{e.currentTarget.setPointerCapture(e.pointerId),_(!0),o(p(e))},onPointerMove:e=>{g&&o(p(e))},onPointerUp:()=>_(!1),children:[i(`i`,{class:`ov-rec`,style:{width:d(n.now)}}),i(`i`,{class:`ov-fc`,style:{left:d(n.now),width:`calc(${d(u)} - ${d(n.now)})`}}),i(`i`,{class:`ov-now`,style:{left:d(n.now)},children:i(`em`,{children:`now`})}),Rt(n.marks,u).map(e=>i(`i`,{class:`ov-mark`+(e.fc?` is-fc`:``),style:{left:d(e.sol)},title:`${e.name} · sol ${h.n(e.sol,1)}`,children:e.row>=0&&i(`em`,{style:{bottom:`${21+e.row*11}px`},children:e.name})},e.name)),i(`b`,{class:`ov-thumb`,style:{left:d(v)}}),i(`span`,{class:`ov-ends kw-num`,children:[i(`span`,{children:`landfall`}),i(`span`,{children:[`+`,h.n(n.end-n.now,0),` sols forecast`]})]})]}),i(m,{size:`sm`,kind:r===null?`ghost`:`default`,active:r===null,onClick:c,children:`Live`})]})}function Rt(e,t){let n=[-1,-1];return e.map(e=>{let r=e.sol/t,i=e.name.length*.0085+.02,a=[0,1].find(e=>n[e]<0||r-i/2>n[e])??-1;return a>=0&&(n[a]=r+i/2),{...e,row:a}})}function zt({session:a,seconds:o=14}){let s=a.game,c=r(()=>St(s,0),[]),l=t({lat:18,lon:Y.lon-30,dist:4.4}).current,[u,d]=e(0),f=t(performance.now()),p=t(0),m=e=>{let t=(performance.now()-f.current)/1e3,n=$(t%(o+3)/o,0,1),r=n*n*(3-2*n);p.current=r*c.now,l.lon=(l.lon+e*6)%360;let i=ft(pt(c.pts,p.current*yt),s.state.settings,Et(s));return i.time=t*.06,{state:i,view:l,sunLock:42}};n(()=>{let e=setInterval(()=>d(p.current),120);return()=>clearInterval(e)},[]);let g=c.marks.filter(e=>e.sol<=u+.01).pop();return i(`div`,{class:`ov-hero`,children:[i(xt,{frame:m,options:{quality:`high`,maxDpr:1.5}}),i(`div`,{class:`ov-hero-cap kw-num`,children:[i(`b`,{children:[`sol `,h.n(u,0)]}),i(`span`,{children:g?g.name:`Landfall`})]})]})}var Bt={T:208,P:6.1},Vt=Math.tan(13*Math.PI/180),Ht=[`frozen`,`tipping`,`thaw`,`triple point`,`genesis`];function Ut({width:r,height:a,plain:o}){let s=L().reducedMotion,c=t({lat:14,lon:Y.lon-40,dist:5}).current,[l,u]=e(!1),d=t(performance.now()),[f,p]=e({T:``,P:``,phase:``});n(()=>{let e=()=>{let e=mt(Bt.T,Bt.P,0);p({T:`${h.n(Bt.T,0)} K`,P:h.mbar(Bt.P),phase:Ht[e.phase]??``})};e();let t=setInterval(e,250);return()=>clearInterval(t)},[]);let m=e=>{s||(c.lon=(c.lon+e*2.2)%360);let t=(performance.now()-d.current)/1e3;return{state:mt(Bt.T,Bt.P,t*.05,82,.5),view:c,sunLock:-32}},g=Math.max(24,Math.min(a/2-14,o?r/2-22:(r-230)/2)),_=o?r/2:r-36-g,v=a/2,y=Math.ceil(2*Math.max(_,r-_)),b=Math.ceil(a);return c.dist=1/Math.sin(Math.atan(2*g/b*Vt)),i(`figure`,{class:`ov-plate`,style:{width:`${r}px`,height:`${a}px`},"aria-hidden":`true`,children:[i(`div`,{class:`ov-plate-globe`+(l?` is-on`:``),style:{left:`${Math.round(_-y/2)}px`,top:`${Math.round(v-b/2)}px`,width:`${y}px`,height:`${b}px`},children:i(xt,{class:`ov-menu`,frame:m,after:l?void 0:()=>u(!0),options:{quality:`low`,maxDpr:1.5,fps:s?4:30}})}),!o&&i(`figcaption`,{children:[i(`b`,{children:`PLATE II`}),i(`span`,{class:`ov-plate-t`,children:`Mars from orbit`}),i(`dl`,{class:`kw-num`,children:[i(`div`,{children:[i(`dt`,{children:`site`}),i(`dd`,{children:f.T})]}),i(`div`,{children:[i(`dt`,{children:`air`}),i(`dd`,{children:f.P})]}),i(`div`,{children:[i(`dt`,{children:`state`}),i(`dd`,{children:f.phase})]})]})]})]})}function Wt({hist:t,fc:n,width:r,height:a,title:o,yFmt:s=e=>h.n(e),xFmt:c=e=>`sol ${h.n(e,0)}`,refs:u,min:d,max:f,area:p,unit:m,extra:g}){let[_,v]=e(null),y=r-42-10,b=a-8-18,x=[...t,...n??[],...(g??[]).flatMap(e=>e.pts)];if(x.length<2)return i(`div`,{class:`tc tc-empty`,style:{width:r+`px`,height:a+`px`},children:[o&&i(`div`,{class:`tc-title`,children:o}),i(`span`,{children:`no record yet`})]});let S=Math.min(...x.map(e=>e.x)),C=Math.max(...x.map(e=>e.x)),w=d??Math.min(...x.map(e=>e.y)),T=f??Math.max(...x.map(e=>e.y));if(u)for(let e of u)d===void 0&&e.y<w&&e.y>w-(T-w)*.5&&(w=e.y),f===void 0&&e.y>T&&e.y<T+(T-w)*.5&&(T=e.y);T-w<1e-9&&(T=w+1);let E=l(w,T,4),D=E.ticks.filter(e=>e>=w-1e-9),O=f??E.top,k=d??Math.min(w,D[0]??w),A=e=>42+(C>S?(e-S)/(C-S):1)*y,j=e=>8+b-(e-k)/(O-k||1)*b,M=e=>e.map((e,t)=>`${t?`L`:`M`}${A(e.x).toFixed(1)} ${j(e.y).toFixed(1)}`).join(``),N=l(S,C,4).ticks.filter(e=>e>=S&&e<=C),P=(e,t)=>{if(!e?.length)return null;let n=e[0];for(let r of e)Math.abs(r.x-t)<Math.abs(n.x-t)&&(n=r);return n},F=_===null?null:P(t,_),I=_!==null&&n?.length&&_>(t[t.length-1]?.x??-1/0)?P(n,_):null,L=I??F;return i(`div`,{class:`tc`,children:[o&&i(`div`,{class:`tc-title`,children:[o,L&&i(`span`,{class:`tc-read kw-num`,children:[c(L.x),` · `,i(`b`,{children:[s(L.y),m?` `+m:``]}),I?` forecast`:``]})]}),i(`svg`,{width:r,height:a,viewBox:`0 0 ${r} ${a}`,onPointerMove:e=>{let t=e.currentTarget.getBoundingClientRect(),n=(e.clientX-t.left)*r/t.width;v(n<42?null:S+(n-42)/y*(C-S))},onPointerLeave:()=>v(null),children:[D.map(e=>i(`g`,{children:[i(`path`,{d:`M42 ${j(e)}H${42+y}`,class:`tc-grid`}),i(`text`,{x:37,y:j(e)+3,class:`tc-y`,children:s(e)})]},e)),N.map(e=>i(`text`,{x:A(e),y:a-4,class:`tc-x`,children:h.n(e,0)},e)),i(`path`,{d:`M42 8V${8+b}H${42+y}`,class:`tc-axis`}),u?.filter(e=>e.y>=k&&e.y<=O).map(e=>i(`g`,{children:[i(`path`,{d:`M42 ${j(e.y)}H${42+y}`,class:`tc-ref`}),i(`text`,{x:42+y-3,y:j(e.y)-3,class:`tc-refl`,children:e.label})]},e.label)),p&&t.length>1&&i(`path`,{d:`${M(t)}L${A(t[t.length-1].x)} ${j(k)}L${A(t[0].x)} ${j(k)}Z`,class:`tc-area`}),g?.map(e=>i(`path`,{d:M(e.pts),class:`tc-extra`},e.label)),n&&n.length>0&&t.length>0&&i(`path`,{d:M([t[t.length-1],...n]),class:`tc-fc`}),i(`path`,{d:M(t),class:`tc-line`}),t.length>0&&i(`circle`,{cx:A(t[t.length-1].x),cy:j(t[t.length-1].y),r:`2.5`,class:`tc-now`}),L&&i(`g`,{class:`tc-hover`,children:[i(`path`,{d:`M${A(L.x)} 8V${8+b}`}),i(`circle`,{cx:A(L.x),cy:j(L.y),r:`3`})]})]})]})}export{E as _,Bt as a,T as b,te as c,re as d,q as f,B as g,L as h,Ft as i,U as l,O as m,Ut as n,De as o,J as p,zt as r,pe as s,Wt as t,H as u,ee as v,z as y};