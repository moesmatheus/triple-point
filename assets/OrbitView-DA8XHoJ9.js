import{c as e,i as t,l as n,n as r,t as i,u as a}from"./preact-CN_i4WcB.js";import{i as o}from"./types-BU71aHQ-.js";import{$t as s,At as c,Ct as l,Et as u,Lt as d,Tt as f,a as p,ht as m,yt as h}from"./settings-cNDPczp3.js";import{U as g,W as _,b as v,c as y,pt as b,tn as x,ut as S}from"./common-BHGZxwpc.js";var C=Object.defineProperty,w=(e,t)=>{let n=Object.setPrototypeOf({},null);for(var r in e)C(n,r,{get:e[r],enumerable:!0});return t&1||C(n,Symbol.toStringTag,{value:`Module`}),t&2?n:Object.preventExtensions(n)},T=w({DEFAULT_PREFS:()=>D,getPrefs:()=>I,loadPrefs:()=>ee,onPrefsChange:()=>re,prefs:()=>N,resetPrefs:()=>ne,setPrefs:()=>te,subscribe:()=>ie}),E=`triple-point.prefs`,D={uiScale:1,reducedMotion:!1,quality:x().touch?`medium`:`high`,frameRate:`balanced`,volume:{master:.8,music:.6,world:.8,ui:.7},muted:!1,autosaveMinutes:1},O=[`low`,`medium`,`high`,`ultra`],k=[`saver`,`balanced`,`max`];function A(e){let t=e&&typeof e==`object`?e:{},n=(e,t,n,r)=>typeof e==`number`&&isFinite(e)?Math.max(t,Math.min(n,e)):r,r=t.volume??{};return{uiScale:n(t.uiScale,.75,1.6,D.uiScale),reducedMotion:typeof t.reducedMotion==`boolean`?t.reducedMotion:typeof matchMedia==`function`&&matchMedia(`(prefers-reduced-motion: reduce)`).matches,quality:O.includes(t.quality)?t.quality:D.quality,frameRate:k.includes(t.frameRate)?t.frameRate:D.frameRate,volume:{master:n(r.master,0,1,D.volume.master),music:n(r.music,0,1,D.volume.music),world:n(r.world,0,1,D.volume.world),ui:n(r.ui,0,1,D.volume.ui)},muted:!!t.muted,autosaveMinutes:[0,1,3,5,10,15].includes(t.autosaveMinutes)?t.autosaveMinutes:D.autosaveMinutes,lastSeed:typeof t.lastSeed==`number`?t.lastSeed:void 0,launchCamera:typeof t.launchCamera==`boolean`?t.launchCamera:void 0}}function j(e){let t=e;return t&&typeof t==`object`&&!t.v&&t.autosaveMinutes===3?{...t,autosaveMinutes:D.autosaveMinutes}:e}function M(){try{return A(j(JSON.parse(localStorage.getItem(E)??`null`)))}catch{return A(null)}}var N={value:M()},P=new Set;function F(e){try{for(let t of[`master`,`music`,`world`,`ui`])b.setVolume(t,e.volume[t]);b.setMuted(e.muted)}catch{}}F(N.value),typeof window<`u`&&addEventListener(`storage`,e=>{if(e.key===E||e.key===null){N.value=M(),F(N.value);for(let e of P)e(N.value);try{dispatchEvent(new Event(`tp:prefs`))}catch{}}});function I(){return N.value}var ee=I;function te(e){let t=A({...N.value,...e,volume:{...N.value.volume,...e.volume??{}}});N.value=t;try{localStorage.setItem(E,JSON.stringify({...t,v:2}))}catch{}F(t);for(let e of P)e(t);try{dispatchEvent(new Event(`tp:prefs`))}catch{}return t}function ne(){return te({...D,volume:{...D.volume}})}function re(e){return P.add(e),()=>{P.delete(e)}}var ie=re;function ae(e,t,n,r,i){let a=Math.min(t,r),s=Math.max(t,r),c=Math.min(n,i),l=Math.max(n,i),u=new Set;for(let t=c;t<=l;t++)for(let n=a;n<=s;n++){let r=e.at(n,t);r&&!o[r.proto].unique&&u.add(r.id)}return[...u].sort((e,t)=>e-t)}function oe(e,t,n=`Blueprint`){let r=t.map(t=>e.state.entities.get(t)).filter(e=>!!e&&!o[e.proto].unique);if(!r.length)return null;let i=1/0,a=1/0,c=-1/0,l=-1/0;for(let e of r){let[t,n]=s(o[e.proto],e.dir);i=Math.min(i,e.x),a=Math.min(a,e.y),c=Math.max(c,e.x+t),l=Math.max(l,e.y+n)}return{name:n,w:c-i,h:l-a,entities:r.map(e=>{let t=p(e),n={proto:e.proto,x:e.x-i,y:e.y-a,dir:e.dir};return t&&(n.settings=t),n})}}var L=e=>e===`left`?`right`:e===`right`?`left`:e;function se(e,t=1){let n=e,r=(t%4+4)%4;for(let e=0;e<r;e++){let e=n.h;n={...n,w:n.h,h:n.w,entities:n.entities.map(t=>{let n=o[t.proto],[,r]=s(n,t.dir),i=n.rotatable?(t.dir+1)%4:t.dir;return{...t,x:e-t.y-r,y:t.x,dir:i}})}}return n}function R(e){let t=e.ports??[],n=(e,t,n,r,i)=>`${e},${t},${n},${r},${i??``}`,r=new Set(t.map(e=>n(e.x,e.y,e.dir,e.io,e.fluid)));return t.every(t=>r.has(n(e.w-1-t.x,t.y,t.dir===1?3:t.dir===3?1:t.dir,t.io,t.fluid)))}function ce(e,t){for(let t of e.entities){let e=o[t.proto];if(!R(e))return{error:`Cannot mirror: ${e.name} has asymmetric pipe ports`}}return{...e,entities:e.entities.map(n=>{let r=o[n.proto],[i,a]=s(r,n.dir),c=n.dir;r.rotatable&&(c=(t===`h`?[0,3,2,1]:[2,1,0,3])[n.dir]);let l={...n,dir:c,x:t===`h`?e.w-n.x-i:n.x,y:t===`v`?e.h-n.y-a:n.y};return n.settings&&(n.settings.inPriority||n.settings.outPriority)&&(l.settings={...n.settings,inPriority:L(n.settings.inPriority),outPriority:L(n.settings.outPriority)}),l})}}function z(e,t,n){return e.entities.map(e=>({proto:e.proto,x:t+e.x,y:n+e.y,dir:e.dir,settings:e.settings}))}var B=`TP1.`,V=`ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_`;function le(e){let t=``;for(let n=0;n<e.length;n+=3){let r=e[n]<<16|(e[n+1]??0)<<8|(e[n+2]??0);t+=V[r>>18&63]+V[r>>12&63]+(n+1<e.length?V[r>>6&63]:``)+(n+2<e.length?V[r&63]:``)}return t}function ue(e){let t=[];for(let n of e){let e=V.indexOf(n===`+`?`-`:n===`/`?`_`:n);if(e<0)return null;t.push(e)}if(t.length%4==1)return null;let n=new Uint8Array(Math.floor(t.length*3/4)),r=0;for(let e=0;e<t.length;e+=4){let i=t[e]<<18|t[e+1]<<12|(t[e+2]??0)<<6|(t[e+3]??0);n[r++]=i>>16&255,e+2<t.length&&(n[r++]=i>>8&255),e+3<t.length&&(n[r++]=i&255)}return n}function de(e){let t={n:e.name,w:e.w,h:e.h,e:e.entities.map(e=>e.settings?[e.proto,e.x,e.y,e.dir,e.settings]:[e.proto,e.x,e.y,e.dir])};return B+le(new TextEncoder().encode(JSON.stringify(t)))}var fe=new Set([`none`,`left`,`right`]),H=e=>typeof e==`string`&&e.length<64;function pe(e){if(!e||typeof e!=`object`)return;let t=e,n={};return(t.recipe===null||H(t.recipe))&&(n.recipe=t.recipe),typeof t.clock==`number`&&isFinite(t.clock)&&(n.clock=Math.max(.01,Math.min(10,t.clock))),Array.isArray(t.filters)&&(n.filters=t.filters.filter(H).slice(0,5)),typeof t.limit==`number`&&isFinite(t.limit)&&(n.limit=Math.max(0,Math.round(t.limit))),Array.isArray(t.requests)&&(n.requests=t.requests.filter(e=>e&&H(e.id)&&typeof e.n==`number`&&e.n>0).slice(0,40).map(e=>({id:e.id,n:Math.round(e.n)}))),H(t.inPriority)&&fe.has(t.inPriority)&&(n.inPriority=t.inPriority),H(t.outPriority)&&fe.has(t.outPriority)&&(n.outPriority=t.outPriority),(t.splitFilter===null||H(t.splitFilter))&&(n.splitFilter=t.splitFilter),(t.payload===null||H(t.payload))&&(n.payload=t.payload),typeof t.auto==`boolean`&&(n.auto=t.auto),(t.mode===`in`||t.mode===`out`)&&(n.mode=t.mode),Object.keys(n).length?n:void 0}function me(e){let t=e.replace(/\s+/g,``);if(!t)return{error:`Paste a blueprint string first`};if(!t.startsWith(`TP1.`))return{error:`Not a Triple Point blueprint string (they start with TP1.)`};let n=ue(t.slice(4));if(!n)return{error:`The string is damaged: it contains characters a blueprint never has`};let r;try{r=JSON.parse(new TextDecoder(`utf-8`,{fatal:!0}).decode(n))}catch{return{error:`The string is incomplete: copy all of it`}}if(!r||!Array.isArray(r.e)||!r.e.length)return{error:`This blueprint is empty`};if(r.e.length>2e4)return{error:`Blueprint too large (over 20 000 structures)`};let i=[],a=0,c=0;for(let e of r.e){if(!Array.isArray(e)||e.length<4)return{error:`The string is damaged`};let[t,n,r,l,u]=e,d=o[t];if(!d)return{error:`Unknown building “${String(t).slice(0,30)}”: made with another version?`};if(d.unique)return{error:`${d.name} cannot be part of a blueprint`};if(![n,r].every(e=>Number.isInteger(e)&&e>=0&&e<2e3)||![0,1,2,3].includes(l))return{error:`The string is damaged`};let f=d.rotatable?l:0,[p,m]=s(d,f);a=Math.max(a,n+p),c=Math.max(c,r+m);let h={proto:t,x:n,y:r,dir:f},g=pe(u);g&&(h.settings=g),i.push(h)}return{name:typeof r.n==`string`&&r.n.trim()?r.n.trim().slice(0,60):`Imported blueprint`,w:a,h:c,entities:i}}var U=273.16,W=6.11657,he=647.096,ge=220640;function _e(e){let t=e/U,n=-21.2144006*t**.00333333333+27.3203819*t**1.20666667-6.1059813*t**1.70333333;return W*Math.exp(n/t)}function ve(e){if(e>647.096)return NaN;let t=1-e/he,n=-7.85951783*t+1.84408259*t**1.5-11.7866497*t**3+22.6807411*t**3.5-15.9618719*t**4+1.80122502*t**7.5;return ge*Math.exp(he/e*n)}function ye(e){let t=e/U;return W*(1+1195393.37*(1-t**3)+80818.3159*(1-t**25.75)+3338.2686*(1-t**103.75))}function be(e){if(e<=6.11657)return U;let t=251.165,n=U;for(let r=0;r<60;r++){let r=(t+n)/2;ye(r)>e?t=r:n=r}return(t+n)/2}function xe(e,t){return e>=647.096&&t>=220640?`supercritical`:e<273.16?t<_e(e)?`vapour`:t<ye(e)?`solid`:`liquid`:e>647.096?`vapour`:t>ve(e)?`liquid`:`vapour`}var Se={T0:170,T1:330,logP0:-1,logP1:3.5};function Ce(e,t,n,r,i){let a=[],o=10**(i.logP0-.5),s=10**(i.logP1+.5);for(let i=0;i<=r;i++){let c=t+(n-t)*i/r,l=e(c);isFinite(l)&&a.push([c,Math.max(o,Math.min(s,l))])}return a}function we(e,t=40){let n=[],r=10**(e.logP1+.5);for(let e=0;e<=t;e++){let i=W*(r/W)**+(e/t);n.push([be(i),i])}return n}var Te=w({PhaseDiagram:()=>Oe}),Ee={T0:192,T1:336,logP0:-.7,logP1:3.3};function De(e,t,n,r){let i=e-2*r,a=t-2*r,o=e=>r+(e-n.T0)/(n.T1-n.T0)*i,s=e=>r+(n.logP1-Math.log10(Math.max(1e-12,e)))/(n.logP1-n.logP0)*a,c=(e,t)=>({T:n.T0+(e-r)/i*(n.T1-n.T0),P:10**(n.logP1-(t-r)/a*(n.logP1-n.logP0))}),l=e=>e.map(([e,t])=>`${o(e).toFixed(1)},${s(t).toFixed(1)}`).join(` `),u=e=>e.map(([e,t],n)=>`${n?`L`:`M`}${o(e).toFixed(1)} ${s(t).toFixed(1)}`).join(``),d=Ce(_e,n.T0,U,60,n),f=Ce(ve,U,Math.min(n.T1,he),60,n),p=we(n,20),m=10**(n.logP1+.5),h=10**(n.logP0-.5),g=f[f.length-1][1];return{X:o,Y:s,inv:c,W:i,H:a,line:u,solid:l([[n.T0-5,d[0][1]],...d,...p,[n.T0-5,m]]),liquid:l([...p,[n.T1+5,m],[n.T1+5,g],...f.slice().reverse()]),vapour:l([[n.T0-5,h],[n.T0-5,d[0][1]],...d,...f,[n.T1+5,g],[n.T1+5,h]]),curves:[u(d),u(f),u(p)]}}function Oe({game:n,width:o,height:s,compact:c=!1,forecastSols:l}){let[u,d,f,p]=y(n,e=>{let t=e.state.planet;return[Math.round(t.Tsite*20)/20,Math.round(t.pressure*1e3)/1e3,t.phase,t.history.length]},c?2:6),h=c?Se:Ee,g=c?3:0,_=r(()=>De(o,s,h,g),[o,s,c]),{X:v,Y:b}=_,x=n.state.planet.history,C=r(()=>{let e=Math.max(1,Math.floor(x.length/(c?60:300))),t=[];for(let n=0;n<x.length;n+=e)t.push([x[n].T,x[n].P]);return t.push([u,d]),_.line(t)},[p,u,d,_]),w=r(()=>{try{let e=n.climate.forecast(l??(c?24:48));return e.length>1?_.line([[u,d],...e.slice(1).map(e=>[e.T,e.P])]):null}catch{return null}},[Math.floor(performance.now()/2500),p,f,_]),T=m.indexOf(f)>=3,E=r(()=>`pd`+Math.random().toString(36).slice(2,8),[]),D=t(null),[O,k]=e(null),A=e=>{let t=D.current.getBoundingClientRect();k(_.inv((e.clientX-t.left)*o/t.width,(e.clientY-t.top)*s/t.height))},j=x[0],M=v(u),N=b(d),P=v(U),F=b(W),I=o<700,ee=I?24:40;return i(`svg`,{ref:D,class:`pd ${c?`is-compact`:`is-big`}${T?` has-liquid`:``}`,width:o,height:s,viewBox:`0 0 ${o} ${s}`,onPointerMove:c?void 0:A,onPointerLeave:c?void 0:()=>k(null),role:`img`,"aria-label":`Ice, water and vapour by warmth and air pressure. Mars is at ${u.toFixed(1)} K and ${d.toFixed(2)} millibar: ${xe(u,d)}.`,children:[i(`defs`,{children:[i(`clipPath`,{id:`${E}-clip`,children:i(`rect`,{x:g,y:g,width:_.W,height:_.H})}),!c&&i(a,{children:[i(`linearGradient`,{id:`${E}-ice`,x1:`0`,y1:`1`,x2:`1`,y2:`0`,children:[i(`stop`,{offset:`0`,"stop-color":`#C9D1D1`}),i(`stop`,{offset:`1`,"stop-color":`#F3F5F3`})]}),i(`linearGradient`,{id:`${E}-vap`,x1:`0`,y1:`0`,x2:`1`,y2:`1`,children:[i(`stop`,{offset:`0`,"stop-color":`#EBD0B0`}),i(`stop`,{offset:`1`,"stop-color":`#C98558`})]}),i(`linearGradient`,{id:`${E}-liq`,x1:`0`,y1:`0`,x2:`0`,y2:`1`,children:[i(`stop`,{offset:`0`,"stop-color":`#2F7F9F`}),i(`stop`,{offset:`1`,"stop-color":`#7DB7CB`})]}),i(`marker`,{id:`${E}-to`,viewBox:`0 0 10 10`,refX:`6`,refY:`5`,markerWidth:`5`,markerHeight:`5`,orient:`auto`,children:i(`path`,{d:`M0 0L10 5L0 10Z`,fill:`var(--signal)`})})]})]}),i(`g`,{"clip-path":`url(#${E}-clip)`,children:[i(`polygon`,{points:_.vapour,class:`pd-reg pd-reg-vap`,style:c?void 0:{fill:`url(#${E}-vap)`}}),i(`polygon`,{points:_.solid,class:`pd-reg pd-reg-ice`,style:c?void 0:{fill:`url(#${E}-ice)`}}),i(`polygon`,{points:_.liquid,class:`pd-reg pd-reg-liq`+(T?` is-earned`:``),style:c||!T?void 0:{fill:`url(#${E}-liq)`}}),_.curves.map(e=>i(`path`,{d:e,class:`pd-curve`},e)),!c&&i(`g`,{class:`pd-names`,style:{fontSize:`${ee}px`},children:[i(`text`,{x:I?14:28,y:ee+(I?8:18),children:`Ice`}),i(`text`,{x:o-(I?14:28),y:ee+(I?8:18),"text-anchor":`end`,class:T?`is-earned`:`is-water`,children:`Water`}),i(`text`,{x:o-(I?14:28),y:s-(I?16:28),"text-anchor":`end`,children:`Vapour`})]}),i(`g`,{class:`pd-tp`,children:i(`circle`,{cx:P,cy:F,r:c?2:7})}),!c&&i(`text`,{x:P+16,y:F+22,class:`pd-lbl`,children:`Triple point`}),i(`path`,{d:C,class:`pd-trail`}),w&&i(`path`,{d:w,class:`pd-forecast`,"marker-end":c?void 0:`url(#${E}-to)`}),!c&&j&&Math.hypot(v(j.T)-M,b(j.P)-N)>24&&i(`g`,{class:`pd-start`,children:[i(`circle`,{r:`5`,cx:v(j.T),cy:b(j.P)}),i(`text`,{x:v(j.T),y:b(j.P)+24,class:`pd-lbl`,"text-anchor":`middle`,children:`Landfall`})]}),i(`g`,{class:`pd-dot`,transform:`translate(${M.toFixed(1)} ${N.toFixed(1)})`,children:[i(`circle`,{r:c?7:20,class:`pd-pulse`}),i(`circle`,{r:c?3:10,class:`pd-dot-c`})]}),O&&i(`g`,{class:`pd-at`,"pointer-events":`none`,children:[i(`path`,{d:`M${v(O.T)} 0V${s}M0 ${b(O.P)}H${o}`}),i(`text`,{x:v(O.T)+(v(O.T)>o-170?-10:10),y:b(O.P)<34?b(O.P)+22:b(O.P)-10,"text-anchor":v(O.T)>o-170?`end`:`start`,children:[S.n(O.T,0),` K, `,S.mbar(O.P)]})]})]})]})}var ke=3389.5,G={lat:12,lon:78},Ae=[{name:`Olympus Mons`,lat:18.65,lon:226.2,peak:21.9,r:300,cliff:.28,exp:1.25,caldera:45},{name:`Ascraeus Mons`,lat:11.8,lon:255.5,peak:18.2,r:230,cliff:0,exp:1.5,caldera:30},{name:`Pavonis Mons`,lat:1.5,lon:247,peak:14,r:190,cliff:0,exp:1.6,caldera:25},{name:`Arsia Mons`,lat:-8.35,lon:239.9,peak:17.8,r:220,cliff:0,exp:1.55,caldera:55},{name:`Alba Mons`,lat:40.5,lon:250.4,peak:6.8,r:700,cliff:0,exp:.9,caldera:60},{name:`Elysium Mons`,lat:25,lon:147.2,peak:12.6,r:170,cliff:0,exp:1.5,caldera:7},{name:`Hecates Tholus`,lat:32.1,lon:150.2,peak:4.8,r:90,cliff:0,exp:1.4,caldera:6},{name:`Albor Tholus`,lat:18.8,lon:150.4,peak:3.9,r:80,cliff:0,exp:1.4,caldera:10},{name:`Apollinaris Mons`,lat:-9.3,lon:174.4,peak:3.2,r:140,cliff:0,exp:1.3,caldera:15},{name:`Tharsis Tholus`,lat:13.4,lon:269.2,peak:8,r:75,cliff:0,exp:1.4,caldera:15}],je=[{name:`Hellas Planitia`,lat:-42.4,lon:70.5,floor:-7.2,r:1150,rim:1.6},{name:`Argyre Planitia`,lat:-49.7,lon:316,floor:-3,r:880,rim:1.4},{name:`Isidis Planitia`,lat:12.9,lon:87,floor:-3.9,r:650,rim:.9},{name:`Utopia Planitia`,lat:46.7,lon:117.5,floor:-5,r:1600,rim:0},{name:`Chryse Planitia`,lat:27,lon:320,floor:-3.8,r:750,rim:0},{name:`Acidalia Planitia`,lat:46,lon:338,floor:-4.4,r:900,rim:0},{name:`Amazonis Planitia`,lat:24,lon:196,floor:-3.9,r:700,rim:0}],Me=[{name:`Huygens`,lat:-14,lon:55.6,r:233,depth:1.8,peak:.6},{name:`Schiaparelli`,lat:-2.7,lon:16.7,r:230,depth:1.6,peak:.4},{name:`Cassini`,lat:23.8,lon:32.1,r:207,depth:1.5,peak:0},{name:`Antoniadi`,lat:21.5,lon:60.8,r:197,depth:1.4,peak:0},{name:`Herschel`,lat:-14.4,lon:129.9,r:152,depth:2,peak:.4},{name:`Newton`,lat:-40.8,lon:201.9,r:149,depth:2.2,peak:.4},{name:`Copernicus`,lat:-48.8,lon:191.2,r:147,depth:2,peak:.4},{name:`Kepler`,lat:-47.1,lon:140.9,r:117,depth:1.8,peak:.3},{name:`Galle`,lat:-50.6,lon:329,r:115,depth:2,peak:.3},{name:`Lyot`,lat:50.8,lon:29.3,r:118,depth:2,peak:.5},{name:`Gale`,lat:-5.4,lon:137.8,r:77,depth:4.4,peak:5},{name:`Gusev`,lat:-14.5,lon:175.4,r:83,depth:1.8,peak:0},{name:`Holden`,lat:-26.4,lon:325.9,r:77,depth:2,peak:0},{name:`Mie`,lat:48.5,lon:139.6,r:52,depth:1.6,peak:.3},{name:`Korolev`,lat:73,lon:164.5,r:41,depth:2,peak:0},{name:`Jezero`,lat:18.4,lon:77.5,r:25,depth:.5,peak:0}],Ne=[[[-6.8,255,98,2.5],[-7,262,112,3.5],[-7.4,270,98,5.5],[-8,278,119,6.5],[-9.6,286,210,7],[-12,293,154,6.5],[-13.2,300,112,6],[-12.8,308,112,5],[-11,316,154,4],[-7.5,322,168,3],[-1.5,325.5,154,2]],[[-6.5,283,126,6],[-5.5,289,154,6.5],[-4.2,293.5,98,5]],[[-11,309,84,4],[-8,311.5,98,4],[-7,314,84,3]]],Pe=[[[1,280,60,1.6],[10,283,100,1.3],[20,289,140,1.1],[24.5,299,130,1],[25.5,310,110,.8],[26,316,90,.5]],[[-1.5,325.5,70,1.5],[6,323,70,1.4],[14,323,70,1.2],[20,325,60,.8]],[[-3,342,50,1.3],[5,339,50,1.2],[12,334,50,1],[19,328,50,.7]],[[-28,182,18,1.5],[-22,179,18,1.5],[-17,176.5,15,1.2]],[[-33,92,25,1.6],[-36,86,28,2],[-38,81,25,1.6]],[[19,338,14,1.2],[22,342.5,14,1.2],[24.5,345,12,.8]],[[15,73,12,.6],[20,75.5,12,.6],[25,78.5,12,.5]],[[17,76.5,10,.5],[23,79.5,10,.5]],[[80.5,300,70,1.4],[83,312,60,1.4],[85,330,45,1]]],Fe=[[9,69,9,-1],[2,71,7,-.9],[16,67,6,-.8],[-6,74,7,-.7],[-2,2,6,-.9],[-4,352,5,-.7],[-7,18,7,-.8],[-9,32,7,-.8],[-10,46,7,-.7],[-14,60,6,-.5],[-24,330,11,-.85],[-20,316,8,-.7],[-30,345,8,-.6],[-12,325,5,-.5],[-15,310,4,-.4],[46,330,10,-1],[53,342,8,-.8],[37,326,6,-.7],[30,330,4,-.5],[-17,105,10,-.85],[-12,121,7,-.7],[-22,140,10,-.85],[-25,160,9,-.8],[-29,198,9,-.85],[-33,214,8,-.75],[-26,271,5,-.8],[-28,24,8,-.6],[-33,42,6,-.5],[-30,85,6,-.4],[46,92,9,-.6],[50,110,7,-.5],[44,175,5,-.5],[80,180,8,-.8],[78,120,6,-.6],[77,240,6,-.6],[22,8,18,.7],[10,240,22,.8],[24,200,12,.5],[22,150,12,.5],[-42,70,15,.7],[-50,316,10,.4],[-20,260,10,.3]],K={north:{lat:87.5,lon:10,r:640,h:2.8},south:{lat:-86.5,lon:330,r:720,h:3},southCap:{lat:-87,lon:315},northCap:{lat:88,lon:0}},Ie=[{name:`Olympus Mons`,lat:18.65,lon:226.2,rank:0,kind:`mons`},{name:`Ascraeus Mons`,lat:11.8,lon:255.5,rank:1,kind:`mons`},{name:`Pavonis Mons`,lat:1.5,lon:247,rank:1,kind:`mons`},{name:`Arsia Mons`,lat:-8.35,lon:239.9,rank:1,kind:`mons`},{name:`Alba Mons`,lat:40.5,lon:250.4,rank:1,kind:`mons`},{name:`Elysium Mons`,lat:25,lon:147.2,rank:0,kind:`mons`},{name:`Valles Marineris`,lat:-11.5,lon:292,rank:0,kind:`canyon`},{name:`Noctis Labyrinthus`,lat:-7,lon:257,rank:2,kind:`canyon`},{name:`Kasei Valles`,lat:22,lon:295,rank:2,kind:`canyon`},{name:`Hellas Planitia`,lat:-42.4,lon:70.5,rank:0,kind:`plain`},{name:`Argyre Planitia`,lat:-49.7,lon:316,rank:0,kind:`plain`},{name:`Isidis Planitia`,lat:13.5,lon:88.5,rank:0,kind:`plain`},{name:`Utopia Planitia`,lat:46.7,lon:117.5,rank:0,kind:`plain`},{name:`Chryse Planitia`,lat:27,lon:320,rank:0,kind:`plain`},{name:`Acidalia Planitia`,lat:46,lon:338,rank:1,kind:`plain`},{name:`Amazonis Planitia`,lat:24,lon:196,rank:1,kind:`plain`},{name:`Arcadia Planitia`,lat:47,lon:184,rank:2,kind:`plain`},{name:`Elysium Planitia`,lat:3,lon:154,rank:2,kind:`plain`},{name:`Vastitas Borealis`,lat:70,lon:30,rank:1,kind:`plain`},{name:`Syrtis Major`,lat:8.5,lon:68,rank:0,kind:`terra`},{name:`Arabia Terra`,lat:22,lon:5,rank:0,kind:`terra`},{name:`Tharsis`,lat:0,lon:262,rank:1,kind:`terra`},{name:`Noachis Terra`,lat:-45,lon:350,rank:1,kind:`terra`},{name:`Terra Cimmeria`,lat:-32,lon:145,rank:1,kind:`terra`},{name:`Terra Sirenum`,lat:-39,lon:210,rank:1,kind:`terra`},{name:`Terra Sabaea`,lat:-2,lon:42,rank:1,kind:`terra`},{name:`Meridiani Planum`,lat:0,lon:357,rank:2,kind:`plain`},{name:`Solis Planum`,lat:-26,lon:270,rank:2,kind:`plain`},{name:`Planum Boreum`,lat:85,lon:0,rank:0,kind:`polar`},{name:`Planum Australe`,lat:-84,lon:160,rank:0,kind:`polar`},{name:`Gale`,lat:-5.4,lon:137.8,rank:2,kind:`crater`},{name:`Jezero`,lat:18.4,lon:77.5,rank:2,kind:`crater`},{name:`Gusev`,lat:-14.5,lon:175.4,rank:2,kind:`crater`},{name:`Huygens`,lat:-14,lon:55.6,rank:2,kind:`crater`},{name:`Schiaparelli`,lat:-2.7,lon:16.7,rank:2,kind:`crater`}],q=Math.PI/180;function J(e,t,n=[0,0,0]){let r=e*q,i=t*q,a=Math.cos(r);return n[0]=a*Math.cos(i),n[1]=Math.sin(r),n[2]=-a*Math.sin(i),n}function Le(e,t,n){let r=Math.asin(Math.max(-1,Math.min(1,t/(Math.hypot(e,t,n)||1))))/q,i=Math.atan2(-n,e)/q;return i<0&&(i+=360),[r,i]}function Re(e,t,n,r){let i=J(e,t),a=J(n,r);return Math.acos(Math.max(-1,Math.min(1,i[0]*a[0]+i[1]*a[1]+i[2]*a[2])))/q}var ze=(()=>{let e=[];for(let t=0;t<96;t++){let n=Math.asin(((t+.5)/96*2-1)*Math.sin(58*q))/q,r=(G.lon+t*137.50776)%360;je.some(e=>e.r>800&&Re(n,r,e.lat,e.lon)<e.r/3389.5/q*.55)||Re(n,r,G.lat,G.lon)<6||e.push({lat:n,lon:r})}return e.sort((e,t)=>Re(e.lat,e.lon,G.lat,G.lon)-Re(t.lat,t.lon,G.lat,G.lon))})();function Be(e){return ze.slice(0,Math.max(0,Math.min(e,ze.length)))}var Ve=`#version 300 es
in vec2 aPos;
void main() { gl_Position = vec4(aPos, 0.0, 1.0); }`,He=`
#define PI 3.14159265359
#define TAU 6.28318530718
const float RM = ${ke.toFixed(1)};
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
`,Y=e=>Number.isInteger(e)?e.toFixed(1):String(e),X=(e,t)=>`dirOf(${Y(e)}, ${Y(t)})`;function Ue(e,t){let n=[];for(let r of e)for(let e=0;e<r.length-1;e++){let[i,a]=[r[e],r[e+1]];n.push(`  ${t}(p, ${X(i[0],i[1])}, ${X(a[0],a[1])}, ${Y(i[2])}, ${Y(a[2])}, ${Y(i[3])}, ${Y(a[3])}, h, valley);`)}return n.join(`
`)}var We=`#version 300 es
precision highp float;
uniform vec2 uSize;
out vec4 o;
${He}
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
  h += 6.2 * exp(-pow(arcKm(p, ${X(-2,255)}) / 2300.0, 2.0));
  h += 2.2 * exp(-pow(arcKm(p, ${X(25,147)}) / 800.0, 2.0));
  h += 0.9 * exp(-pow(arcKm(p, ${X(8.4,69.5)}) / 600.0, 2.0));

  // ---- impact basins (absolute floors)
${je.map(e=>`  basin(p, ${X(e.lat,e.lon)}, ${Y(e.r)}, ${Y(e.floor)}, ${Y(e.rim)}, h);`).join(`
`)}

  // ---- polar plateaus
  float nd = arcKm(p, ${X(K.north.lat,K.north.lon)}) / ${Y(K.north.r)};
  float sd = arcKm(p, ${X(K.south.lat,K.south.lon)}) / ${Y(K.south.r)};
  float pld = max(smoothstep(1.0, 0.72, nd + 0.12 * fbm(p * 8.0, 3)), smoothstep(1.0, 0.7, sd + 0.12 * fbm(p * 8.0 + 2.0, 3)));
  h += ${Y(K.north.h)} * smoothstep(1.0, 0.72, nd + 0.12 * fbm(p * 8.0, 3)) * (0.8 + 0.2 * (1.0 - nd));
  h += ${Y(K.south.h)} * smoothstep(1.0, 0.7, sd + 0.12 * fbm(p * 8.0 + 2.0, 3)) * (0.8 + 0.2 * (1.0 - sd));

  // ---- shields
${Ae.map(e=>`  shield(p, ${X(e.lat,e.lon)}, ${Y(e.r)}, ${Y(e.peak)}, ${Y(e.cliff)}, ${Y(e.exp)}, ${Y(e.caldera)}, h);`).join(`
`)}

  // ---- canyons and channels
  float valley = 0.0, chan = 0.0;
${Ue(Ne,`trench`)}
${Ue(Pe,`trench`).replace(/, valley\);/g,`, chan);`)}

  // ---- craters: named, then a power-law population (dense on old highlands, sparse on lava plains and lowlands)
${Me.map(e=>`  bowl(p, ${X(e.lat,e.lon)}, ${Y(e.r)}, ${Y(e.depth)}, ${Y(e.peak)}, h);`).join(`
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
${Fe.map(e=>`  alb += ${Y(e[3])} * 0.46 * exp(-pow(degrees(acos(clamp(dot(aw, ${X(e[0],e[1])}), -1.0, 1.0))) / ${Y(e[2])}, 2.0)) * (0.75 + 0.5 * fbm(p * 9.0 + ${Y(e[0]*.13)}, 3));`).join(`
`)}
  alb += crAlb + 0.05 * pld - 0.16 * valley - 0.04 * chan + 0.06 * smoothstep(5.0, 16.0, h) + 0.10 * smoothstep(-4.5, -7.0, h);
  alb = clamp(alb, 0.02, 1.0);

  // ---- polar ice priority field: 1 at the cap centres, falling to 0 at 1200 km, troughs cut lower
  float nIce = 1.0 - arcKm(p, ${X(K.northCap.lat,K.northCap.lon)}) / 1200.0;
  float sIce = 1.0 - arcKm(p, ${X(K.southCap.lat,K.southCap.lon)}) / 1200.0;
  float ice = (p.y > 0.0 ? nIce - 0.2 * troughs(p, 1.0) : sIce - 0.12 * troughs(p, -1.0)) + 0.05 * fbm(p * 9.0, 5) + 0.025 * fbm(p * 40.0, 3);

  // ---- habitability: valleys, channels and crater floors hold water and soil first
  float hab = clamp(0.55 * max(valley, chan) + 0.25 * (-crAlb * 4.0) + 0.35 * (0.5 + 0.5 * fbm(p * 7.0 + 11.0, 4)), 0.0, 1.0);

  o = vec4(h, alb, clamp(ice, 0.0, 1.0), hab);
}`,Ge=`#version 300 es
precision highp float;
uniform vec2 uSize;
out vec4 o;
${He}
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
}`,Ke=`#version 300 es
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
}`,qe=`#version 300 es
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
${He}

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
}`,Je=14400,Ye=Math.sin(d.latitudeDeg*Math.PI/180)**1.5,Z=(e,t,n)=>{let r=Math.max(0,Math.min(1,(n-e)/(t-e)));return r*r*(3-2*r)},Q=(e,t,n)=>Math.max(t,Math.min(n,e)),Xe=e=>e.inventory===`1993`?100:12,Ze=(e,t)=>(e-t*Ye)/(1-Ye),Qe=(e,t)=>(t?d.seaMaxFraction:d.seaMaxFractionNoFlood)*Z(d.seaStartT,d.seaFullT,e),$e=e=>Z(-1.5,.8,Math.log10(Math.max(1e-4,e))),et=e=>Q(Math.log10(1+e)/3.4,0,1.4),tt=new Set([`belt`,`underground`,`splitter`,`pipe`,`pipe_underground`,`pole`,`container`,`dike`,`spoil`]),nt=new Set([`working`,`low_power`,`charging`,`discharging`]);function rt(e){let t=0;for(let n of e){let e=o[n.proto]?.kind;e&&!tt.has(e)&&nt.has(n.status)&&t++}return t}function it(e){let t=c(e),n=t+d.startSolTime;return{Ls:u(t).Ls,solTime:n-Math.floor(n),sols:t}}function at(e,t){return{lat:f(e)*180/Math.PI,lon:((G.lon-(t-.5)*360)%360+360)%360}}function ot(e,t,n){let r=0;return t>=d.tippingP&&(r=1),r>=1&&e>=d.thawT&&(r=2),r>=2&&e>=d.tripleT&&t>d.tripleP&&(r=3),r>=3&&n>=d.genesisBio&&(r=4),r}function st(e,t,n,r,i=0){let a=$e(r);return{wet:a,cloud:Q(.05+.5*a+i,0,.9),open:Z(271,276.5,e)}}function ct(e,t,n,r,i){let{Ls:a,solTime:o}=it(r),s=e.seaLevel>-999?Qe(e.Tsite,n.flooding):0,c=st(e.Tsite,e.Teq,e.Tpole,e.pH2O,.15*t.cloud),l=(e.impacts??[]).map(e=>(e.at-r)/Je).filter(e=>e>0);return{time:r/Je,Ls:a,solTime:o,pressure:e.pressure,pCO2:e.pCO2,tau:t.tau,storm:t.storm?{kind:t.storm.kind,amount:Q(1-Math.exp(-t.tau*.32),0,.97)}:null,Tmax:e.Teq,Tpole:e.Tpole,Tsite:e.Tsite,capFrac:Q(e.cap/Xe(n),0,1),seaFrac:s,...c,bio:e.biosphere,lights:et(i),active:i,network:e.network??0,mirrors:e.mirrors,tugs:l,phase:m.indexOf(e.phase)}}function lt(e,t,n){let{Ls:r,solTime:i}=it(e.t),a=Xe(t),o=Ze(e.T,e.Tpole),s=o/1.1,c=n.tick>0?Q(e.t/n.tick,0,1):1,u=e.t>n.tick,d=l(s),f=Math.max(.1,e.P-(n.pN2+n.pO2)*(u?1:c)-d-.116),p=e.cap===void 0?Q(1-(e.P-6.1)/a,0,1):Q(e.cap/a,0,1),m=e.bio??(u?n.bio:0);return{time:e.t/Je,Ls:r,solTime:i,pressure:e.P,pCO2:f,tau:.4,storm:null,Tmax:o,Tpole:e.Tpole,Tsite:e.T,capFrac:p,seaFrac:Qe(e.T,t.flooding),...st(e.T,o,e.Tpole,d),bio:m,lights:e.act===void 0?0:et(e.act),network:e.net??0,mirrors:e.mir??(u?n.mirrors:Math.round(n.mirrors*Z(.5,1,c))),tugs:[],phase:ot(e.T,e.P,m)}}function ut(e,t){if(t<=e[0].t)return e[0];let n=0,r=e.length-1;if(t>=e[r].t)return e[r];for(;r-n>1;){let i=n+r>>1;e[i].t<=t?n=i:r=i}let i=e[n],a=e[r],o=(t-i.t)/(a.t-i.t||1),s=(e,t)=>e===void 0||t===void 0?e??t:e+(t-e)*o;return{t,T:i.T+(a.T-i.T)*o,P:Math.exp(Math.log(i.P)+(Math.log(a.P)-Math.log(i.P))*o),Tpole:i.Tpole+(a.Tpole-i.Tpole)*o,bio:s(i.bio,a.bio),cap:s(i.cap,a.cap),net:s(i.net,a.net),mir:s(i.mir,a.mir),act:s(i.act,a.act)}}function dt(e,t,n,r=82,i=.5){let a=Z(210,285,e),o=Math.min(e-20,148+(e-208)*.9+25*Z(6,300,t)),s=Ze(e,o),c=l(s/1.1),u=Z(272,285,e)*.6;return{time:n,Ls:r,solTime:i,pressure:t,pCO2:t*.95,tau:.4*(1-.6*a),storm:null,Tmax:s,Tpole:o,Tsite:e,capFrac:Q(1-(t-6.1)/100,0,1),seaFrac:Qe(e,!0),...st(e,s,o,c),bio:u,lights:.25+.9*a,network:Math.round(18*Z(240,280,e)),mirrors:Math.round(6*Z(230,260,e)),tugs:[],phase:ot(e,t,u)}}function ft(e){let t=h(Math.max(.05,e.pCO2)),n=t=>Q(.5-.5*(t?1:-1)*Math.sin(f(e.Ls))/Math.sin(25.19*Math.PI/180),0,1),r=Q((t+32-e.Tpole)/32,0,1);return{southCapKm:e.capFrac>.002?80+230*Math.sqrt(e.capFrac):0,northCapKm:560*(1-Z(212,262,e.Tpole))+60*(1-Z(240,275,e.Tpole)),frostN:38*n(!0)*r,frostS:40*n(!1)*r,winterDrop:40/(1+e.pressure/100)}}var pt=-10,mt=35;function ht(e,t={}){let n=!!t.transparent,r=t.maxDpr??1.5,i=t.fps?1e3/t.fps-2:0,a=Math.tan((t.fov??26)*Math.PI/180/2),o=e.getContext(`webgl2`,{alpha:n,premultipliedAlpha:!0,antialias:!1,depth:!1,stencil:!1,powerPreference:`low-power`,preserveDrawingBuffer:!1}),s=e=>({ok:!1,error:e,setFrame(){},start(){},stop(){},draw(){},project:()=>null,pick:()=>null,levelFor:()=>-100,radiusPx:()=>0,stats:()=>({gpuMs:null,frameMs:0,fps:0,width:0,height:0}),dispose(){}});if(!o)return s(`WebGL2 is not available`);let c=!!o.getExtension(`EXT_color_buffer_float`);o.getExtension(`OES_texture_float_linear`);let l=o.getExtension(`EXT_texture_filter_anisotropic`),u=o.getExtension(`EXT_disjoint_timer_query_webgl2`),d=(e,t)=>{let n=o.createShader(e);if(o.shaderSource(n,t),o.compileShader(n),!o.getShaderParameter(n,o.COMPILE_STATUS)){let e=o.getShaderInfoLog(n);throw o.deleteShader(n),Error(e??`shader`)}return n},f=e=>{let t=o.createProgram(),n=d(o.VERTEX_SHADER,Ve),r=d(o.FRAGMENT_SHADER,e);if(o.attachShader(t,n),o.attachShader(t,r),o.bindAttribLocation(t,0,`aPos`),o.linkProgram(t),o.deleteShader(n),o.deleteShader(r),!o.getProgramParameter(t,o.LINK_STATUS))throw Error(o.getProgramInfoLog(t)??`link`);let i={},a=o.getProgramParameter(t,o.ACTIVE_UNIFORMS);for(let e=0;e<a;e++){let n=o.getActiveUniform(t,e),r=n.name.replace(/\[0\]$/,``);i[r]=o.getUniformLocation(t,n.name)}return{p:t,u:i}},p,m,h,g;try{p=f(c?We:We.replace(`o = vec4(h, alb`,`o = vec4((h - (${pt}.0)) / ${mt}.0, alb`)),m=f(Ge),h=f(Ke),g=f(qe)}catch(e){return s(String(e.message??e))}let _=o.createVertexArray(),v=o.createBuffer();o.bindVertexArray(_),o.bindBuffer(o.ARRAY_BUFFER,v),o.bufferData(o.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),o.STATIC_DRAW),o.enableVertexAttribArray(0),o.vertexAttribPointer(0,2,o.FLOAT,!1,0,0);let y=t.quality===`low`?1024:2048,b=y/2,x=1024,S=(e,t,n,r,i)=>{let a=o.createTexture();o.bindTexture(o.TEXTURE_2D,a);let s=Math.floor(Math.log2(Math.max(e,t)))+1;return o.texStorage2D(o.TEXTURE_2D,s,n,e,t),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_WRAP_S,o.REPEAT),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_WRAP_T,o.CLAMP_TO_EDGE),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_MIN_FILTER,o.LINEAR_MIPMAP_LINEAR),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_MAG_FILTER,o.LINEAR),l&&o.texParameterf(o.TEXTURE_2D,l.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(8,o.getParameter(l.MAX_TEXTURE_MAX_ANISOTROPY_EXT))),a},C=c?S(y,b,o.RGBA16F,o.RGBA,o.HALF_FLOAT):S(y,b,o.RGBA8,o.RGBA,o.UNSIGNED_BYTE),w=S(x,512,o.RGBA8,o.RGBA,o.UNSIGNED_BYTE),T=S(512,512,o.RGBA8,o.RGBA,o.UNSIGNED_BYTE);o.texParameteri(o.TEXTURE_2D,o.TEXTURE_WRAP_T,o.REPEAT);let E=o.createFramebuffer(),D=(e,t,n,r)=>{o.bindFramebuffer(o.FRAMEBUFFER,E),o.framebufferTexture2D(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,e,0),o.viewport(0,0,t,n),o.useProgram(r.p),o.uniform2f(r.u.uSize,t,n),o.drawArrays(o.TRIANGLES,0,3),o.bindTexture(o.TEXTURE_2D,e),o.generateMipmap(o.TEXTURE_2D)};D(C,y,b,p),D(w,x,512,m),D(T,512,512,h);let O=(()=>{let e=Math.round(Math.log2(y/256));o.framebufferTexture2D(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,C,e);let t=new Float32Array(32768);if(c){let e=new Float32Array(131072);o.readPixels(0,0,256,128,o.RGBA,o.FLOAT,e);for(let n=0;n<32768;n++)t[n]=e[n*4]}else{let e=new Uint8Array(131072);o.readPixels(0,0,256,128,o.RGBA,o.UNSIGNED_BYTE,e);for(let n=0;n<32768;n++)t[n]=e[n*4]/255*mt+pt}let n=Array.from({length:32768},(e,t)=>t).sort((e,n)=>t[e]-t[n]),r=new Float32Array(32768),i=new Float32Array(32768),a=0;for(let e=0;e<128;e++)a+=Math.cos(((e+.5)/128-.5)*Math.PI)*256;let s=0;for(let e=0;e<n.length;e++){let o=n[e],c=Math.floor(o/256);s+=Math.cos(((c+.5)/128-.5)*Math.PI)/a,r[e]=t[o],i[e]=s}return{lv:r,cum:i}})();o.bindFramebuffer(o.FRAMEBUFFER,null);let k=e=>{if(!(e>0))return-100;let{lv:t,cum:n}=O,r=0,i=n.length-1;for(;r<i;){let t=r+i>>1;n[t]<e?r=t+1:i=t}let a=Math.max(0,r-1),o=n[r]>n[a]?(e-n[a])/(n[r]-n[a]):0;return t[a]+(t[r]-t[a])*Math.max(0,Math.min(1,o))},A=null,j=null,M=1,N=1,P={pos:[0,0,3],right:[1,0,0],up:[0,1,0],fwd:[0,0,-1]},F=new Float32Array(9),I=new Float32Array(128),ee=new Float32Array(64),te=new Float32Array(64),ne=[0,0,0];function re(e){let t=J(Math.max(-88.5,Math.min(88.5,e.lat)),e.lon);P.pos=[t[0]*e.dist,t[1]*e.dist,t[2]*e.dist];let n=[-t[0],-t[1],-t[2]],r=[n[1]*0-n[2],n[2]*0-n[0]*0,+n[0]-n[1]*0],i=Math.hypot(r[0],r[1],r[2])||1;r=r.map(e=>e/i);let a=[r[1]*n[2]-r[2]*n[1],r[2]*n[0]-r[0]*n[2],r[0]*n[1]-r[1]*n[0]];P.right=r,P.up=a,P.fwd=n,F.set([r[0],r[1],r[2],a[0],a[1],a[2],-n[0],-n[1],-n[2]])}let ie=null,ae=0,oe=0,L=0,se=performance.now(),R=null,ce=0;function z(t=0){if(!A||o.isContextLost())return;let r=performance.now(),{state:i,view:s,sunLock:l}=A(t);re(s);let d=e.width,f=e.height;o.bindFramebuffer(o.FRAMEBUFFER,null),o.viewport(0,0,d,f),n&&(o.clearColor(0,0,0,0),o.clear(o.COLOR_BUFFER_BIT));let{p,u:m}=g;o.useProgram(p),o.activeTexture(o.TEXTURE0),o.bindTexture(o.TEXTURE_2D,C),o.uniform1i(m.uBase,0),o.activeTexture(o.TEXTURE1),o.bindTexture(o.TEXTURE_2D,w),o.uniform1i(m.uCloud,1),o.activeTexture(o.TEXTURE2),o.bindTexture(o.TEXTURE_2D,T),o.uniform1i(m.uNoise,2),o.uniform2f(m.uRes,d,f),o.uniform2f(m.uBaseSize,y,b),o.uniform3f(m.uCamPos,P.pos[0],P.pos[1],P.pos[2]),o.uniformMatrix3fv(m.uCamBasis,!1,F),o.uniform1f(m.uTanHalf,a),o.uniform1f(m.uPixAng,2*a/f);let h=at(i.Ls,i.solTime),_=l==null?h.lon:s.lon+l,v=J(h.lat,_,ne);o.uniform3f(m.uSun,v[0],v[1],v[2]),o.uniform1f(m.uSubLat,h.lat),o.uniform1f(m.uTime,i.time);let x=ft(i),S=3168/Math.log(123e8/Math.max(.05,i.pCO2));o.uniform4f(m.uTemp,i.Tmax,i.Tpole,S,x.winterDrop),o.uniform4f(m.uIce,x.southCapKm>0?1-x.southCapKm/1200:2,x.northCapKm>0?1-x.northCapKm/1200:2,x.frostN,x.frostS),o.uniform4f(m.uSea,k(i.seaFrac),i.open,266,0);let E=Math.log10(Math.max(1,i.pressure)),D=.008+.022*Math.max(0,Math.min(1,(E-.78)/2.2));o.uniform4f(m.uAtm,i.pressure,i.storm?Math.min(i.tau,3)*.6:i.tau,D,.05*i.wet);let O=Math.exp(-(((i.Ls-95)/40)**2));o.uniform4f(m.uWeather,i.cloud,i.wet,.32*(.3+.7*O),.25*(1-i.wet));let M=J(G.lat,G.lon,ne);o.uniform4f(m.uStorm,M[0],M[1],M[2],i.storm?.kind===`global`?-2:Math.cos(28*Math.PI/180)),o.uniform1f(m.uStormAmt,i.storm?i.storm.amount:0),o.uniform1f(m.uBio,i.bio),o.uniform1f(m.uExag,5),o.uniform1f(m.uOpaque,+!n),o.uniform1f(m.uExposure,1.25),o.uniform2f(m.uElev,c?1:mt,c?0:pt);let N=0;if(i.lights>.01){let e=J(G.lat,G.lon,ne);I.set([e[0],e[1],e[2],i.lights],0),N=1}let oe=Be(Math.min(31,Math.ceil(i.network)));for(let e=0;e<oe.length;e++){let t=Math.max(0,Math.min(1,i.network-e)),n=J(oe[e].lat,oe[e].lon,ne);I.set([n[0],n[1],n[2],.25+.45*t],N*4),N++}o.uniform4fv(m.uLights,I),o.uniform1i(m.uNLights,N);let se=Math.min(16,Math.round(i.mirrors));for(let e=0;e<se;e++){let t=e/Math.max(1,se)*Math.PI*2+i.time*.05,n=[v[0]*.55,-1.42,v[2]*.55],r=[n[0]+Math.cos(t)*.16,n[1]+Math.sin(t*1.7)*.03,n[2]+Math.sin(t)*.16];ee.set([r[0],r[1],r[2],.55+.45*Math.sin(i.time*9+e*2.3)**2],e*4)}o.uniform4fv(m.uPts,ee),o.uniform1i(m.uNPts,se);let z=0;for(let e=0;e<i.tugs.length&&z<8;e++){let t=i.tugs[e];if(t>4||t<=0)continue;let n=J(52+6*Math.sin(e*1.7),(40+e*67)%360),r=[n[0]+.7*Math.sin(e+1),n[1]+.5,n[2]+.7*Math.cos(e*2+1)],a=Math.hypot(r[0],r[1],r[2]);r[0]/=a,r[1]/=a,r[2]/=a;let o=1.02+t*.9,s=[n[0]+r[0]*(o-1),n[1]+r[1]*(o-1),n[2]+r[2]*(o-1)],c=[s[0]+r[0]*.3,s[1]+r[1]*.3,s[2]+r[2]*.3];te.set([s[0],s[1],s[2],1.3,c[0],c[1],c[2],0],z*8),z++}o.uniform4fv(m.uStreak,te),o.uniform1i(m.uNStreak,z),u&&!R&&L%30==0&&(R=o.createQuery(),o.beginQuery(u.TIME_ELAPSED_EXT,R),ce=L),o.drawArrays(o.TRIANGLES,0,3),u&&R&&ce===L&&o.endQuery(u.TIME_ELAPSED_EXT),u&&R&&ce!==L&&o.getQueryParameter(R,o.QUERY_RESULT_AVAILABLE)&&(o.getParameter(u.GPU_DISJOINT_EXT)||(ie=o.getQueryParameter(R,o.QUERY_RESULT)/1e6),o.deleteQuery(R),R=null),L++,ae=ae*.9+(performance.now()-r)*.1,j?.()}let B=0,V=!1,le=!0,ue=0,de=0,fe=e=>{if(B=0,!V||!le||document.hidden||(B=requestAnimationFrame(fe),e-de<i))return;let t=ue?Math.min(.1,(e-ue)/1e3):0;ue=e,de=e,z(t),e-se>1e3&&(oe=Math.round(L*1e3/(e-se)),L=0,se=e)},H=()=>{V&&le&&!document.hidden&&!B&&(ue=0,B=requestAnimationFrame(fe))},pe=()=>{let t=e.getBoundingClientRect();M=Math.max(1,e.clientWidth||t.width),N=Math.max(1,e.clientHeight||t.height);let n=t.width>0&&e.clientWidth>0?t.width/e.clientWidth:1,i=Math.min(r,window.devicePixelRatio||1)*n,a=Math.max(1,Math.round(M*i)),o=Math.max(1,Math.round(N*i));(e.width!==a||e.height!==o)&&(e.width=a,e.height=o,V||z())},me=new ResizeObserver(pe);me.observe(e);let U=new IntersectionObserver(e=>{le=e.some(e=>e.isIntersecting),H()});U.observe(e);let W=()=>H();document.addEventListener(`visibilitychange`,W);let he=e=>{e.preventDefault(),V=!1};e.addEventListener(`webglcontextlost`,he),pe();let ge=(e,t)=>{let n=J(e,t),r=[n[0]-P.pos[0],n[1]-P.pos[1],n[2]-P.pos[2]],i=r[0]*P.fwd[0]+r[1]*P.fwd[1]+r[2]*P.fwd[2];if(i<=0)return null;let o=(r[0]*P.right[0]+r[1]*P.right[1]+r[2]*P.right[2])/(i*a),s=(r[0]*P.up[0]+r[1]*P.up[1]+r[2]*P.up[2])/(i*a),c=Math.hypot(r[0],r[1],r[2]),l=-(n[0]*r[0]+n[1]*r[1]+n[2]*r[2])/c;return{x:(o*N+M)/2,y:(N-s*N)/2,facing:l}},_e=(e,t)=>{let n=(e*2-M)/N,r=(N-t*2)/N,i=[0,1,2].map(e=>P.right[e]*n*a+P.up[e]*r*a+P.fwd[e]),o=Math.hypot(i[0],i[1],i[2]);i[0]/=o,i[1]/=o,i[2]/=o;let s=P.pos[0]*i[0]+P.pos[1]*i[1]+P.pos[2]*i[2],c=P.pos[0]**2+P.pos[1]**2+P.pos[2]**2-1,l=s*s-c;if(l<0)return null;let u=-s-Math.sqrt(l);if(u<0)return null;let[d,f]=Le(P.pos[0]+i[0]*u,P.pos[1]+i[1]*u,P.pos[2]+i[2]*u);return{lat:d,lon:f}},ve=!1;return{ok:!0,error:null,setFrame(e,t){A=e,j=t??null,V||z()},start(){V=!0,H()},stop(){V=!1,B&&cancelAnimationFrame(B),B=0},draw(){z(0)},project:ge,pick:_e,levelFor:k,radiusPx(e){return N/2/(Math.sqrt(e*e-1)*a)},stats:()=>({gpuMs:ie,frameMs:ae,fps:oe,width:e.width,height:e.height}),dispose(){ve||(ve=!0,V=!1,B&&cancelAnimationFrame(B),B=0,me.disconnect(),U.disconnect(),document.removeEventListener(`visibilitychange`,W),e.removeEventListener(`webglcontextlost`,he),R&&o.deleteQuery(R),o.deleteTexture(C),o.deleteTexture(w),o.deleteTexture(T),o.deleteFramebuffer(E),o.deleteBuffer(v),o.deleteVertexArray(_),o.deleteProgram(p.p),o.deleteProgram(m.p),o.deleteProgram(h.p),o.deleteProgram(g.p),o.getExtension(`WEBGL_lose_context`)?.loseContext())}}}var gt=14400,_t=e=>e/gt;function vt({frame:r,after:a,options:o,class:s,onGlobe:c}){let l=t(null),u=t(r);u.current=r;let d=t(a);d.current=a;let[f,p]=e(null);return n(()=>{let e=ht(l.current,o);if(!e.ok)p(e.error),c?.(null);else return e.setFrame(e=>u.current(e),()=>d.current?.()),e.start(),c?.(e),()=>{c?.(null),e.dispose()}},[]),i(`div`,{class:`ov-canvas `+(s??``),children:[i(`canvas`,{ref:l,"aria-hidden":`true`}),f&&i(`p`,{class:`ov-err`,children:[`The orbital view needs WebGL 2. `,f]})]})}function yt(e,t){let n=e.state.planet,r=e.state.tick,i=n.history.map(e=>({t:e.t,T:e.T,P:e.P,Tpole:e.Tpole,bio:e.bio,...bt(e)}));i.push({t:r,T:n.Tsite,P:n.pressure,Tpole:n.Tpole,bio:n.biosphere,cap:n.cap,net:n.network??0,mir:n.mirrors});let a=[];try{a=e.climate.forecast(t)}catch{a=[]}let o=a[0]?.sol??_t(r);for(let e of a.slice(1))i.push({t:r+(e.sol-o)*gt,T:e.T,P:e.P,Tpole:e.Tpole});let s=e=>{let t=i.find(e);return t?{sol:_t(t.t),fc:t.t>r}:null},c=[],l=(e,t)=>{t&&t.sol>.05&&c.push({name:e,...t})};return l(`Tipping`,s(e=>e.P>=d.tippingP)),l(`Thaw`,s(e=>e.P>=d.tippingP&&e.T>=d.thawT)),l(`Triple point`,s(e=>e.T>=d.tripleT&&e.P>d.tripleP)),l(`Genesis`,s(e=>(e.bio??0)>=d.genesisBio&&e.t<=r)),{pts:i,now:_t(r),end:_t(i[i.length-1].t),marks:c}}function bt(e){let t=e;return{...t.cap===void 0?{}:{cap:t.cap},...t.net===void 0?{}:{net:t.net},...t.mir===void 0?{}:{mir:t.mir},...t.act===void 0?{}:{act:t.act}}}var xt=new WeakMap;function St(e){let t=performance.now(),n=xt.get(e);if(n&&t-n.at<1e3)return n.n;let r=rt(e.state.entities.values());return xt.set(e,{at:t,n:r}),r}function Ct(e){let t=e.state.planet;return{tick:e.state.tick,entities:e.state.entities.size,network:t.network??0,mirrors:t.mirrors,bio:t.biosphere,pN2:t.pN2,pO2:t.pO2}}var $=(e,t,n)=>Math.max(t,Math.min(n,e));function wt(e,n,r,i={min:1.32,max:9}){let a=t(null),o=t(new Map),s=()=>{let[e,t]=[...o.current.values()];return Math.max(20,Math.hypot(e.x-t.x,e.y-t.y))},c=e=>{o.current.delete(e.pointerId);let[t]=[...o.current];t?a.current={x:t[1].x,y:t[1].y,id:t[0]}:a.current?.id===e.pointerId&&(a.current=null)};return{onPointerDown(e){o.current.set(e.pointerId,{x:e.clientX,y:e.clientY}),e.currentTarget.setPointerCapture(e.pointerId),a.current={x:e.clientX,y:e.clientY,id:e.pointerId}},onPointerMove(t){let n=o.current;if(n.has(t.pointerId)&&n.size>1){let o=s();n.set(t.pointerId,{x:t.clientX,y:t.clientY}),e.dist=$(1+(e.dist-1)*o/s(),i.min,i.max),a.current?.id===t.pointerId&&(a.current.x=t.clientX,a.current.y=t.clientY),r();return}n.has(t.pointerId)&&n.set(t.pointerId,{x:t.clientX,y:t.clientY});let c=a.current;if(!c||c.id!==t.pointerId)return;let l=t.currentTarget.clientHeight||600,u=2*Math.tan(13*Math.PI/180)*(e.dist-.85)/l*180/Math.PI;e.lon=((e.lon-(t.clientX-c.x)*u/Math.max(.3,Math.cos(e.lat*Math.PI/180)))%360+360)%360,e.lat=$(e.lat+(t.clientY-c.y)*u,-85,85),c.x=t.clientX,c.y=t.clientY,r()},onPointerUp:c,onPointerCancel:c,onWheel(t){t.preventDefault(),e.dist=$(1+(e.dist-1)*Math.exp(t.deltaY*.0012),i.min,i.max),r()},onDblClick(t){let a=t.currentTarget,o=a.getBoundingClientRect(),s=a.clientWidth>0&&o.width>0?a.clientWidth/o.width:1,c=n()?.pick((t.clientX-o.left)*s,(t.clientY-o.top)*s);c&&(e.lat=$(c.lat,-85,85),e.lon=c.lon,e.dist=$(1+(e.dist-1)*.7,i.min,i.max),r())}}}function Tt(e){return Ie.map(t=>{let n=document.createElement(`span`);return n.className=`ov-lbl is-${t.kind}`,n.textContent=t.name,e.appendChild(n),{el:n,name:t.name,lat:t.lat,lon:t.lon,rank:t.rank,w:t.name.length*7+12}})}function Et(e,t,n,r,i,a,o){let s=[];if(i){let t=e.project(G.lat,G.lon);t&&t.facing>.05?(i.style.transform=`translate(${t.x.toFixed(1)}px, ${t.y.toFixed(1)}px)`,i.style.opacity=String($(t.facing*4,0,1)),s.push([t.x-8,t.y-8,t.x+120,t.y+22])):i.style.opacity=`0`}let c=r<2.3?2:+(r<3.6);for(let r of t){let t=n&&r.rank<=c?e.project(r.lat,r.lon):null;if(!t||t.facing<.22){r.el.style.opacity=`0`;continue}let i=t.x-r.w/2,l=t.y-7,u=[i,l,i+r.w,l+14];i<4||u[2]>a-4||l<4||u[3]>o-4||s.some(e=>e[0]<u[2]&&u[0]<e[2]&&e[1]<u[3]&&u[1]<e[3])?r.el.style.opacity=`0`:(s.push(u),r.el.style.opacity=String($((t.facing-.22)*4,0,1)),r.el.style.transform=`translate(${(t.x-r.w/2).toFixed(1)}px, ${(t.y-7).toFixed(1)}px)`)}}var Dt=16,Ot=null;function kt({session:r}){let a=r.game,o=t(Ot??{lat:G.lat+8,lon:G.lon,dist:5.6}).current,s=t(null),c=t(null),l=t(null),u=t(null),d=t([]),[f,p]=e(!0),[m,h]=e(!0),[g,y]=e(()=>yt(a,60)),[b,x]=e(null),[C,w]=e(!1),[T,E]=e(null),D=t(null);D.current=b;let O=t(null),k=t({showLabels:f,day:m});k.current={showLabels:f,day:m},n(()=>()=>{Ot={...o}},[]),n(()=>{let e=setInterval(()=>y(yt(a,60)),2e3);return()=>clearInterval(e)},[a]),n(()=>{let e=setInterval(()=>E(O.current&&{...O.current}),250);return()=>clearInterval(e)},[]),n(()=>{if(!C)return;let e=0,t=performance.now(),n=D.current??0;n>=g.end-.01&&(n=0);let r=Math.max(1,g.end)/Dt,i=a=>{n=Math.min(g.end,n+(a-t)/1e3*r),t=a,D.current=n,x(n),n>=g.end?w(!1):e=requestAnimationFrame(i)};return e=requestAnimationFrame(i),()=>cancelAnimationFrame(e)},[C,g.end]);let A=()=>{let e=D.current,t;return e===null?t=ct(a.state.planet,a.state.env,a.state.settings,a.state.tick,St(a)):(t=lt(ut(g.pts,e*gt),a.state.settings,Ct(a)),t.time=performance.now()/1e3*.08),O.current=t,{state:t,view:o,sunLock:e!==null||k.current.day?38:null}},j=()=>{let e=s.current,t=c.current;e&&t&&(!d.current.length&&l.current&&(d.current=Tt(l.current)),Et(e,d.current,k.current.showLabels,o.dist,u.current,t.clientWidth,t.clientHeight-96))},M=wt(o,()=>s.current,()=>{},{min:1.32,max:9}),N=(e,t,n)=>{o.lat=e,o.lon=t,n&&(o.dist=n)},P=e=>{let t=4*(o.dist-1)/3;if(e.key===`ArrowLeft`)o.lon-=t;else if(e.key===`ArrowRight`)o.lon+=t;else if(e.key===`ArrowUp`)o.lat=$(o.lat+t,-85,85);else if(e.key===`ArrowDown`)o.lat=$(o.lat-t,-85,85);else if(e.key===`+`||e.key===`=`)o.dist=$(1+(o.dist-1)*.85,1.32,9);else if(e.key===`-`)o.dist=$(1+(o.dist-1)/.85,1.32,9);else if(e.key===` `)w(e=>!e);else return;e.preventDefault(),e.stopPropagation()},F=T;return i(`div`,{class:`ov-stage`,ref:c,tabIndex:0,onKeyDown:P,...M,role:`img`,"aria-label":`Mars from orbit. Drag to turn the planet, scroll to zoom, double-click to centre a point.`,children:[i(vt,{frame:A,after:j,options:{quality:`high`,maxDpr:1.5},onGlobe:e=>{s.current=e}}),i(`div`,{class:`ov-labels`,ref:l}),i(`div`,{class:`ov-site`,ref:u,children:[i(`i`,{}),i(`span`,{children:a.state.settings.name})]}),i(`div`,{class:`ov-cap kw-num`,children:[i(`b`,{children:[`Sol `,S.n(b??g.now,0)]}),F&&i(`span`,{title:`Under water`,children:[i(v,{id:`water`,size:34}),S.pct(F.seaFrac)]}),F&&i(`span`,{title:`Alive`,children:[i(v,{id:`bio_seeder`,size:34}),S.pct(F.bio)]})]}),i(`div`,{class:`ov-nav`,onPointerDown:e=>e.stopPropagation(),onDblClick:e=>e.stopPropagation(),children:[i(_,{label:`Centre on the landing site`,onClick:()=>N(G.lat+8,G.lon),children:`◎`}),i(_,{label:`North pole`,onClick:()=>N(72,o.lon),children:`N`}),i(_,{label:`South pole`,onClick:()=>N(-72,o.lon),children:`S`}),i(_,{label:`Zoom in`,onClick:()=>{o.dist=$(1+(o.dist-1)*.8,1.32,9)},children:`+`}),i(_,{label:`Zoom out`,onClick:()=>{o.dist=$(1+(o.dist-1)/.8,1.32,9)},children:`−`}),i(_,{label:`Names`,active:f,onClick:()=>p(e=>!e),children:`Aa`}),i(_,{label:`Night and day as they are now`,active:!m,onClick:()=>h(e=>!e),children:i(`svg`,{viewBox:`0 0 16 16`,width:`16`,height:`16`,"aria-hidden":`true`,children:[i(`circle`,{cx:`8`,cy:`8`,r:`6.5`,fill:`none`,stroke:`currentColor`,"stroke-width":`1.6`}),i(`path`,{d:`M8 1.5A6.5 6.5 0 0 1 8 14.5Z`,fill:`currentColor`})]})})]}),i(At,{tl:g,scrub:b,playing:C,onScrub:e=>{w(!1),x(e)},onPlay:()=>w(e=>!e),onLive:()=>{w(!1),x(null)}})]})}function At({tl:n,scrub:r,playing:a,onScrub:o,onPlay:s,onLive:c}){let l=t(null),u=Math.max(.001,n.end),d=e=>`${$(e/u,0,1)*100}%`,f=e=>{let t=l.current.getBoundingClientRect();return $((e.clientX-t.left)/t.width,0,1)*u},[p,m]=e(!1),h=r??n.now,v=e=>e.stopPropagation();return i(`div`,{class:`ov-tl`,onPointerDown:v,onWheel:v,onDblClick:v,children:[i(_,{label:a?`Pause`:`Play the record from landfall`,onClick:s,children:a?`❚❚`:`▶`}),i(`div`,{class:`ov-track`,ref:l,onPointerDown:e=>{e.currentTarget.setPointerCapture(e.pointerId),m(!0),o(f(e))},onPointerMove:e=>{p&&o(f(e))},onPointerUp:()=>m(!1),children:[i(`i`,{class:`ov-rec`,style:{width:d(n.now)}}),i(`i`,{class:`ov-fc`,style:{left:d(n.now),width:`calc(${d(u)} - ${d(n.now)})`}}),i(`i`,{class:`ov-now`,style:{left:d(n.now)}}),jt(n.marks,u).map(e=>i(`i`,{class:`ov-mark`+(e.fc?` is-fc`:``),style:{left:d(e.sol)},title:`${e.name} · sol ${S.n(e.sol,1)}`,children:e.row>=0&&i(`em`,{style:{bottom:`${21+e.row*11}px`},children:e.name})},e.name)),i(`b`,{class:`ov-thumb`,style:{left:d(h)}})]}),i(g,{size:`sm`,kind:r===null?`ghost`:`default`,active:r===null,onClick:c,children:`Now`})]})}function jt(e,t){let n=[-1,-1];return e.map(e=>{let r=e.sol/t,i=e.name.length*.0085+.02,a=[0,1].find(e=>n[e]<0||r-i/2>n[e])??-1;return a>=0&&(n[a]=r+i/2),{...e,row:a}})}function Mt({session:a,seconds:o=14}){let s=a.game,c=r(()=>yt(s,0),[]),l=t({lat:18,lon:G.lon-30,dist:4.4}).current,[u,d]=e(0),f=t(performance.now()),p=t(0),m=e=>{let t=(performance.now()-f.current)/1e3,n=$(t%(o+3)/o,0,1),r=n*n*(3-2*n);p.current=r*c.now,l.lon=(l.lon+e*6)%360;let i=lt(ut(c.pts,p.current*gt),s.state.settings,Ct(s));return i.time=t*.06,{state:i,view:l,sunLock:42}};n(()=>{let e=setInterval(()=>d(p.current),120);return()=>clearInterval(e)},[]);let h=c.marks.filter(e=>e.sol<=u+.01).pop();return i(`div`,{class:`ov-hero`,children:[i(vt,{frame:m,options:{quality:`high`,maxDpr:1.5}}),i(`div`,{class:`ov-hero-cap kw-num`,children:[i(`b`,{children:[`sol `,S.n(u,0)]}),i(`span`,{children:h?h.name:`Landfall`})]})]})}var Nt={T:208,P:6.1},Pt=Math.tan(13*Math.PI/180),Ft=[`frozen`,`tipping`,`thaw`,`triple point`,`genesis`];function It({width:r,height:a,plain:o}){let s=I().reducedMotion,c=t({lat:14,lon:G.lon-40,dist:5}).current,[l,u]=e(!1),d=t(performance.now()),[f,p]=e({T:``,P:``,phase:``});n(()=>{let e=()=>{let e=dt(Nt.T,Nt.P,0);p({T:`${S.n(Nt.T,0)} K`,P:S.mbar(Nt.P),phase:Ft[e.phase]??``})};e();let t=setInterval(e,250);return()=>clearInterval(t)},[]);let m=e=>{s||(c.lon=(c.lon+e*2.2)%360);let t=(performance.now()-d.current)/1e3;return{state:dt(Nt.T,Nt.P,t*.05,82,.5),view:c,sunLock:-32}},h=Math.max(24,Math.min(a/2-14,o?r/2-22:(r-230)/2)),g=o?r/2:r-36-h,_=a/2,v=Math.ceil(2*Math.max(g,r-g)),y=Math.ceil(a);return c.dist=1/Math.sin(Math.atan(2*h/y*Pt)),i(`figure`,{class:`ov-plate`,style:{width:`${r}px`,height:`${a}px`},"aria-hidden":`true`,children:[i(`div`,{class:`ov-plate-globe`+(l?` is-on`:``),style:{left:`${Math.round(g-v/2)}px`,top:`${Math.round(_-y/2)}px`,width:`${v}px`,height:`${y}px`},children:i(vt,{class:`ov-menu`,frame:m,after:l?void 0:()=>u(!0),options:{quality:`low`,maxDpr:1.5,fps:s?4:30}})}),!o&&i(`figcaption`,{children:[i(`b`,{children:`PLATE II`}),i(`span`,{class:`ov-plate-t`,children:`Mars from orbit`}),i(`dl`,{class:`kw-num`,children:[i(`div`,{children:[i(`dt`,{children:`site`}),i(`dd`,{children:f.T})]}),i(`div`,{children:[i(`dt`,{children:`air`}),i(`dd`,{children:f.P})]}),i(`div`,{children:[i(`dt`,{children:`state`}),i(`dd`,{children:f.phase})]})]})]})]})}export{ne as C,T as S,w as T,ce as _,Oe as a,I as b,U as c,ve as d,z as f,ae as g,de as h,Nt as i,be as l,me as m,Mt as n,Te as o,oe as p,kt as r,W as s,It as t,_e as u,se as v,te as w,re as x,D as y};