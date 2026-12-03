"use strict";var ReactGrabText=(()=>{var Vt="text",Ft="text",Wt="Text";var re="data-react-grab-text-editing",Y="data-react-grab-text-flash",ne="data-react-grab-text-ui",K="data-react-grab-ignore",W="data-react-grab-ignore-events",xe="data-react-grab-input";var Kt=new Set(["INPUT","TEXTAREA","SELECT","OPTION","IMG","VIDEO","AUDIO","CANVAS","IFRAME","SCRIPT","STYLE","HTML","BODY"]),jt="deck",J="data-react-grab-deck-ui",lt="react-grab-deck",dt="react-grab-deck-mode",oe=50,Xt=`
--
`,Zt=1600,zt=5;var ut="http://www.w3.org/2000/svg",qt=window.matchMedia("(prefers-reduced-motion: reduce)").matches,Yt={back:"M5.566 4.657A4.505 4.505 0 0 1 6.75 4.5h10.5c.41 0 .806.055 1.183.157A3 3 0 0 0 15.75 3h-7.5a3 3 0 0 0-2.684 1.657Z",mid:"M5.25 7.5c-.41 0-.806.055-1.184.157A3 3 0 0 1 6.75 6h10.5a3 3 0 0 1 2.683 1.657A4.505 4.505 0 0 0 18.75 7.5H5.25Z",front:"M2.25 12a3 3 0 0 1 3-3h13.5a3 3 0 0 1 3 3v6a3 3 0 0 1-3 3H5.25a3 3 0 0 1-3-3v-6Z"},Jt={opacity:0,tx:0,ty:3,scale:.94,delayMs:0},fo={back:{collapsed:Jt,expanded:{opacity:.55,tx:.75,ty:-6,scale:.84,delayMs:0}},mid:{collapsed:Jt,expanded:{opacity:.8,tx:.35,ty:-3,scale:.92,delayMs:35}},front:{collapsed:{opacity:1,tx:0,ty:0,scale:1,delayMs:0},expanded:{opacity:1,tx:0,ty:0,scale:1,delayMs:70}}},go=(e,t,n)=>{let o=qt?"":` ${t.delayMs}ms`;e.style.transition=qt?"none":`opacity 200ms cubic-bezier(0.32, 0.72, 0, 1)${o}, transform 300ms cubic-bezier(0.34, 1.56, 0.64, 1)${o}`,e.style.transformOrigin=n,e.style.opacity=String(t.opacity),e.style.transform=`translate(${t.tx}px, ${t.ty}px) scale(${t.scale})`},Qt=()=>{let e=document.createElementNS(ut,"svg");e.setAttribute("width","14"),e.setAttribute("height","14"),e.setAttribute("viewBox","0 0 24 24"),e.setAttribute("fill","currentColor"),e.setAttribute("aria-hidden","true"),e.style.display="block",e.style.pointerEvents="none",e.style.overflow="visible";let t=Object.keys(Yt).map(i=>{let s=document.createElementNS(ut,"g"),a=document.createElementNS(ut,"path");return a.setAttribute("d",Yt[i]),s.append(a),e.append(s),{key:i,group:s}}),n=!1,o=!1,r=()=>{let i=n||o;for(let{key:s,group:a}of t){let c=fo[s];go(a,i?c.expanded:c.collapsed,"12px 16px")}};return r(),{svg:e,setActive:i=>{n=i,i&&(o=!1),r()},setPreview:i=>{n||(o=i,r())}}};var en="http://www.w3.org/2000/svg",ho=()=>{let e=document.createElementNS(en,"svg");return e.setAttribute("width","14"),e.setAttribute("height","14"),e.setAttribute("viewBox","0 0 24 24"),e.setAttribute("fill","currentColor"),e.setAttribute("aria-hidden","true"),e.style.display="block",e.style.pointerEvents="none",e},tn=e=>{let t=ho();for(let{d:n,fillRule:o,clipRule:r}of[e].flat()){let i=document.createElementNS(en,"path");i.setAttribute("d",n),o&&i.setAttribute("fill-rule",o),r&&i.setAttribute("clip-rule",r),t.append(i)}return t};var bo=()=>tn({d:"M5.625 3.75a2.625 2.625 0 1 0 0 5.25h12.75a2.625 2.625 0 0 0 0-5.25H5.625ZM3.75 11.25a.75.75 0 0 0 0 1.5h16.5a.75.75 0 0 0 0-1.5H3.75ZM3 15.75a.75.75 0 0 1 .75-.75h16.5a.75.75 0 0 1 0 1.5H3.75a.75.75 0 0 1-.75-.75ZM3.75 18.75a.75.75 0 0 0 0 1.5h16.5a.75.75 0 0 0 0-1.5H3.75Z"});var nn=bo;var on=()=>tn({d:"M20.285 6.709a1 1 0 0 1 .006 1.414l-9.2 9.25a1 1 0 0 1-1.435.01L3.71 12.09a1 1 0 0 1 1.414-1.414l5.2 5.2 8.49-8.54a1 1 0 0 1 1.471.373z",fillRule:"evenodd",clipRule:"evenodd"});var pt="group contain-layout flex items-center justify-center cursor-pointer interactive-scale a11y-hitbox",mt="relative contain-layout flex items-center justify-center shrink-0",rn="relative overflow-visible flex items-center shrink-0",sn=4,Eo="text-[var(--rg-text-primary)]",vo="text-[var(--rg-text-secondary)] group-hover:text-[var(--rg-text-primary)] transition-[color] duration-150 ease-drawer";var ft=e=>{e.setAttribute(K,"true"),e.setAttribute(W,"true")},Q=(e,t)=>{e.setAttribute("class",t?Eo:vo)};var Be=(e,t,n,o=!1)=>{let r=document.createElement("div");r.className=mt;let i=document.createElement("button");return i.type="button",i.setAttribute(J,e),i.className=pt,i.setAttribute("aria-label",t),i.title=t,ft(i),Q(n,o),i.append(n),r.append(i),{wrapper:r,button:i}};var gt="data-react-grab-deck-face",ht="opacity 160ms ease, transform 220ms cubic-bezier(0.34, 1.56, 0.64, 1)",xo=e=>({opacity:e?"1":"0",transform:e?"scale(1)":"scale(0.82)"}),an=()=>{let e=document.createElement("div");e.className=mt;let t=document.createElement("button");t.type="button",t.setAttribute(J,"mode-toggle"),t.className=`${pt} relative`,t.setAttribute("aria-live","polite"),t.setAttribute("aria-pressed","false"),ft(t);let n=document.createElement("span");Object.assign(n.style,{position:"relative",display:"block",width:"14px",height:"14px",overflow:"visible"});let o=document.createElement("span");o.setAttribute(gt,"stack"),Object.assign(o.style,{position:"absolute",inset:"0",display:"flex",alignItems:"center",justifyContent:"center",transition:ht,pointerEvents:"none",overflow:"visible"});let r=Qt(),i=r.svg;o.append(i);let s=document.createElement("span");s.setAttribute(gt,"count"),Object.assign(s.style,{position:"absolute",inset:"0",display:"flex",alignItems:"center",justifyContent:"center",transition:ht,pointerEvents:"none",fontSize:"13px",lineHeight:"14px",letterSpacing:"-0.02em",fontVariantNumeric:"tabular-nums"});let a=document.createElement("span");a.setAttribute(gt,"check"),Object.assign(a.style,{position:"absolute",inset:"0",display:"flex",alignItems:"center",justifyContent:"center",transition:ht,pointerEvents:"none"});let c=on();a.append(c),n.append(o,s,a),t.append(n),e.append(t);let f=!1,w="stack",v=(d,h=0)=>{w=d,d==="count"&&(s.textContent=String(h));for(let[y,b]of[["stack",o],["count",s],["check",a]])Object.assign(b.style,xo(y===d));Q(i,f&&d==="stack"),Q(c,d==="check"),d!=="stack"&&r.setPreview(!1),d==="count"&&(s.className="text-[var(--rg-text-primary)] font-variant-numeric tabular-nums transition-[color] duration-150 ease-drawer")},x=d=>{f=d,t.setAttribute("aria-pressed",d?"true":"false"),r.setActive(d),d||r.setPreview(!1),w==="stack"&&Q(i,d)},S=()=>{if(w!=="stack"||f){r.setPreview(!1);return}r.setPreview(t.matches(":hover"))};return t.addEventListener("pointerenter",S),t.addEventListener("pointerleave",()=>r.setPreview(!1)),t.addEventListener("focus",S),t.addEventListener("blur",()=>r.setPreview(!1)),v("stack"),{wrapper:e,button:t,setFace:v,setBatchActive:x}};var H=[],bt=new Set,cn=!1,yo=e=>typeof e=="object"&&e!==null&&typeof e.id=="string"&&typeof e.content=="string",me=()=>{if(!cn){cn=!0;try{let e=window.sessionStorage.getItem(lt);if(!e)return;let t=JSON.parse(e);Array.isArray(t)&&(H=t.filter(yo).slice(-oe))}catch{}}},Ao=()=>{try{window.sessionStorage.setItem(lt,JSON.stringify(H))}catch{}},Ne=()=>{Ao();let e=ie();for(let t of bt)t(e);window.dispatchEvent(new CustomEvent("react-grab-deck:change",{detail:{items:e}}))},wo=()=>typeof crypto<"u"&&"randomUUID"in crypto?crypto.randomUUID():`${Date.now()}-${Math.random().toString(36).slice(2)}`,ie=()=>(me(),[...H]),ln=e=>{me();let t=e.trim();if(!t)return null;let n={id:wo(),content:t};return H.length>=oe&&console.warn(`[react-grab-text] deck full (${oe}) \u2014 dropping the oldest grab to queue this one`),H=[...H,n].slice(-oe),Ne(),n},ye=e=>{me();let t=new Set(e),n=H.filter(o=>!t.has(o.id));n.length!==H.length&&(H=n,Ne())},dn=(e,t)=>{me();let n=t.trim();if(!n){ye([e]);return}let o=H.findIndex(r=>r.id===e);o!==-1&&H[o].content!==n&&(H=H.map(r=>r.id===e?{...r,content:n}:r),Ne())},un=()=>{me(),H.length!==0&&(H=[],Ne())},He=e=>(me(),bt.add(e),e(ie()),()=>{bt.delete(e)});var To=e=>{let t=e.indexOf("```");if(t===-1)return{comment:null,body:e.trim()};let n=e.slice(0,t).trim()||null,o=e.slice(t+3),r=o.lastIndexOf("```"),i=r===-1?o.trim():o.slice(0,r).replace(/^\n/,"").trim();return{comment:n,body:i}},pn=e=>{let{comment:t,body:n}=To(e);return{comment:t,body:n.trim()}};var gn=3,Ae="\u2026",ko=/<([a-z][\w-]*)\b[^>]*>/i,So=/(?:^|\s)in ([A-Z][\w$.]*)(?= \(at |\]|$)/m,Io=e=>e.replace(/&lt;/g,"<").replace(/&gt;/g,">").replace(/&quot;/g,'"').replace(/&amp;/g,"&"),mn=(e,t)=>{let n=e.match(new RegExp(`^${t}:\\n"""\\n([\\s\\S]*?)\\n"""$`,"m"));if(n)return n[1];let o=e.match(new RegExp(`^${t}: "(.*)"$`,"m"));return o?o[1]:null},fn=e=>e.match(/\s+|[\p{L}\p{N}\p{M}'’_-]+|[^\s\p{L}\p{N}\p{M}]/gu)??[],hn=e=>/[\p{L}\p{N}]/u.test(e),Oe=(e,t)=>{let n=t?[...e].reverse():e,o=[],r=0;for(let a of n){if(hn(a)){if(r===gn)break;r+=1}o.push(a)}let i=o.length<e.length,s=(t?o.reverse():o).join("");return i?t?`${Ae}${s.trimStart()}`:`${s.trimEnd()}${Ae}`:s},_o=4e4,Ro=(e,t)=>{if(e.length*t.length>_o)return[{kind:"removed",tokens:e},{kind:"added",tokens:t}];let n=Array.from({length:e.length+1},()=>new Uint16Array(t.length+1));for(let a=e.length-1;a>=0;a-=1)for(let c=t.length-1;c>=0;c-=1)n[a][c]=e[a]===t[c]?n[a+1][c+1]+1:Math.max(n[a+1][c],n[a][c+1]);let o=[],r=(a,c)=>{let f=o[o.length-1];f?.kind===a?f.tokens.push(c):o.push({kind:a,tokens:[c]})},i=0,s=0;for(;i<e.length&&s<t.length;)e[i]===t[s]?(r("same",e[i]),i+=1,s+=1):n[i+1][s]>=n[i][s+1]?(r("removed",e[i]),i+=1):(r("added",t[s]),s+=1);for(;i<e.length;)r("removed",e[i++]);for(;s<t.length;)r("added",t[s++]);return o},Co=e=>e.filter(hn).length,Lo=(e,t)=>{let n=Ro(fn(e),fn(t)),o=[],r=s=>{if(!s)return;let a=o[o.length-1];a?.kind==="same"?a.text+=s:o.push({kind:"same",text:s})},i=(s,a)=>{let c=a.trim();if(!c){s==="added"&&r(a);return}let[,f="",w=""]=a.match(/^(\s*)[\s\S]*?(\s*)$/)??[];r(f);let v=o[o.length-1];!f&&v&&v.kind!=="same"&&r(" "),o.push({kind:s,text:c}),r(w)};for(let[s,a]of n.entries()){if(a.kind!=="same"){i(a.kind,a.tokens.join(""));continue}if(s===0)r(Oe(a.tokens,!0));else if(s===n.length-1)r(Oe(a.tokens,!1));else if(Co(a.tokens)>gn*2){let c=Oe(a.tokens,!1),f=Oe(a.tokens,!0);r(`${c.slice(0,-Ae.length)} ${Ae} ${f.slice(Ae.length)}`)}else r(a.tokens.join(""))}return o},Mo=e=>{let t=e.match(ko);if(!t||t.index===void 0)return{element:null,text:null,component:null};let n=e.slice(t.index),o=n.match(So),r=o?.index===void 0?n:n.slice(0,o.index),i=Io(r.replace(/<[^>]*>/g," ").replace(/[\[\]`]/g,"")).replace(/\s+/g," ").trim();return{element:t[1].toLowerCase(),text:i||null,component:o?.[1]??null}},Po=e=>e.split(`
`).map(t=>t.trim()).find(t=>t&&!/^`{3,}$/.test(t))??"",bn=e=>{let{comment:t,body:n}=pn(e),o=Mo(n),r={element:o.element,component:o.component},i=mn(e,"BEFORE"),s=mn(e,"AFTER");return i!==null&&s!==null?{kind:"text",parts:Lo(i,s),...r}:t?{kind:"comment",parts:[{kind:"same",text:t}],...r}:o.element?{kind:"grab",parts:[{kind:"same",text:o.text??`<${o.element}>`}],...r}:{kind:"note",parts:[{kind:"same",text:Po(n)}],...r}},En={text:"Text edit",comment:"Comment",grab:"Grab",note:"Note"};var $o="[data-react-grab]",Do=["--rg-panel-bg","--rg-text-primary","--rg-text-primary-85","--rg-text-secondary","--rg-border-subtle","--rg-border-button","--rg-surface-hover","--rg-surface-active","--rg-submit-bg","--rg-submit-fg","--rg-shadow","--rg-error-text"],m={panelBg:"var(--rg-panel-bg, #161616)",text:"var(--rg-text-primary, #ffffff)",text85:"var(--rg-text-primary-85, #ffffffd9)",textMuted:"var(--rg-text-secondary, #a7a7a7)",borderSubtle:"var(--rg-border-subtle, #ffffff1a)",borderButton:"var(--rg-border-button, #ffffff33)",surfaceHover:"var(--rg-surface-hover, #ffffff1a)",surfaceActive:"var(--rg-surface-active, #ffffff26)",submitBg:"var(--rg-submit-bg, #ffffff)",submitFg:"var(--rg-submit-fg, #161616)",shadow:"var(--rg-shadow, 0 2px 8px #00000014)",errorText:"var(--rg-error-text, #f87171)",font:"Geist, ui-sans-serif, system-ui, sans-serif",easeDrawer:"cubic-bezier(0.32, 0.72, 0, 1)",easeSpring:"cubic-bezier(0.34, 1.56, 0.64, 1)"},Ge=e=>{let t=document.querySelector($o);if(!t)return;let n=getComputedStyle(t);for(let o of Do){let r=n.getPropertyValue(o).trim();r&&e.style.setProperty(o,r)}};var Ue="data-deck-item-id",vn="react-grab-deck-panel-styles",Fe="http://www.w3.org/2000/svg",E=e=>`[${J}="${e}"]`,g=E("panel"),Bo=320,xn=220,We=120,Et=75,No=`
${g} *:not(svg, svg *) { all: revert; }
${g} {
  position: fixed;
  flex-direction: column;
  box-sizing: border-box;
  width: min(${Bo}px, calc(100vw - 24px));
  max-height: min(400px, 52vh);
  overflow: hidden;
  border-radius: 14px;
  corner-shape: superellipse(1.25);
  background: ${m.panelBg};
  color: ${m.text};
  filter: drop-shadow(${m.shadow});
  font: 500 13px/16px ${m.font};
  letter-spacing: normal;
  text-align: left;
  -webkit-font-smoothing: antialiased;
  font-synthesis: none;
  z-index: 2147483645;
  opacity: 0;
  transform: scale(0.92);
  pointer-events: none;
  transition: opacity ${We}ms ${m.easeDrawer}, transform ${We}ms ${m.easeDrawer};
}
${g}[data-state="open"] {
  opacity: 1;
  transform: none;
  pointer-events: auto;
  transition: opacity ${xn}ms ${m.easeSpring}, transform ${xn}ms ${m.easeSpring};
}
${g} [hidden] { display: none !important; }
${g} *, ${g} *::before, ${g} *::after { box-sizing: border-box; }
${g} button {
  appearance: none;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  margin: 0;
  padding: 0;
  border: 0;
  background: none;
  font: inherit;
  color: inherit;
  cursor: pointer;
}
${g} button:focus-visible {
  outline: 1px solid ${m.borderButton};
  outline-offset: 1px;
}

${g} ${E("panel-header")} {
  display: flex;
  flex: none;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  height: 28px;
  padding: 0 4px 0 8px;
}
${g} ${E("panel-title")} { display: flex; align-items: baseline; gap: 4px; min-width: 0; }
${g} ${E("panel-count")} { color: ${m.textMuted}; font-variant-numeric: tabular-nums; }
${g} ${E("clear-all")},
${g} ${E("panel-back")} {
  height: 20px;
  padding: 0 6px;
  border-radius: 6px;
  color: ${m.textMuted};
  transition: color 150ms ease-out, background-color 150ms ease-out;
}
${g} ${E("panel-back")} { gap: 2px; margin-left: -4px; padding: 0 6px 0 2px; color: ${m.text}; }
${g} ${E("clear-all")}:hover,
${g} ${E("panel-back")}:hover { color: ${m.text}; background: ${m.surfaceHover}; }
${g} ${E("panel-position")} {
  padding-right: 4px;
  color: ${m.textMuted};
  font-variant-numeric: tabular-nums;
}

${g} ${E("panel-list")} {
  position: relative;
  flex: 1;
  min-height: 0;
  overflow-y: auto;
  overscroll-behavior: contain;
  border-top: 0.5px solid ${m.borderSubtle};
  scrollbar-width: thin;
  scrollbar-color: ${m.borderButton} transparent;
}
${g} ${E("panel-highlight")} {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 0;
  background: ${m.surfaceHover};
  opacity: 0;
  pointer-events: none;
  transition: top ${Et}ms ease-out, height ${Et}ms ease-out, opacity ${Et}ms ease-out;
}
${g} ${E("panel-item")} {
  position: relative;
  display: flex;
  align-items: flex-start;
  gap: 8px;
  padding: 6px 6px 6px 8px;
}
${g} ${E("panel-index")} {
  flex: none;
  min-width: 12px;
  color: ${m.textMuted};
  line-height: 16px;
  font-variant-numeric: tabular-nums;
  text-align: right;
}
${g} ${E("panel-summary")} {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  align-items: stretch;
  gap: 2px;
  text-align: left;
  cursor: pointer;
}
${g} ${E("panel-summary")}::after {
  content: "";
  position: absolute;
  inset: 0;
}
${g} ${E("panel-summary")}:focus-visible { outline: none; }
${g} ${E("panel-item")}:has(${E("panel-summary")}:focus-visible) {
  box-shadow: inset 0 0 0 1px ${m.borderButton};
}
${g} ${E("panel-summary-text")} {
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 2;
  overflow: hidden;
  color: ${m.text85};
  font-weight: 400;
  overflow-wrap: anywhere;
}
${g} ${E("panel-summary-text")}[data-kind="text"] { color: ${m.textMuted}; }
${g} ${E("panel-summary-text")} del {
  color: ${m.textMuted};
  text-decoration: line-through;
  text-decoration-color: ${m.textMuted};
}
${g} ${E("panel-summary-text")} ins {
  color: ${m.text};
  font-weight: 500;
  text-decoration: none;
}
${g} ${E("panel-meta")} {
  overflow: hidden;
  color: ${m.textMuted};
  font-size: 12px;
  line-height: 16px;
  white-space: nowrap;
  text-overflow: ellipsis;
}
${g} ${E("panel-preview")} {
  flex: 1;
  min-width: 0;
  min-height: 16px;
  margin: 0;
  padding: 0;
  border: 0;
  border-radius: 0;
  background: transparent;
  color: ${m.text};
  font: 400 13px/16px ${m.font};
  resize: none;
  outline: none;
  overflow: hidden;
  overflow-wrap: anywhere;
}
${g}[data-editing] ${E("panel-item")}:not([data-editing]) { display: none; }
${g} ${E("delete-item")} {
  position: relative;
  z-index: 1;
  flex: none;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 16px;
  height: 16px;
  border-radius: 4px;
  color: ${m.textMuted};
  opacity: 0;
  transition: opacity 150ms ease-out, color 150ms ease-out, background-color 150ms ease-out;
}
${g} ${E("panel-item")}:hover ${E("delete-item")},
${g} ${E("panel-item")}:focus-within ${E("delete-item")} { opacity: 1; }
${g} ${E("delete-item")}:hover { color: ${m.text}; background: ${m.surfaceActive}; }

${g} ${E("panel-footer")} {
  display: flex;
  flex: none;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 6px 6px 6px 8px;
  border-top: 0.5px solid ${m.borderSubtle};
}
${g} ${E("panel-mode-toggle")} {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  height: 24px;
  color: ${m.textMuted};
  transition: color 150ms ease-out;
}
${g} ${E("panel-mode-toggle")}:hover,
${g} ${E("panel-mode-toggle")}[aria-pressed="true"] { color: ${m.text}; }
${g} ${E("panel-switch")} {
  position: relative;
  width: 22px;
  height: 12px;
  border-radius: 9999px;
  background: ${m.surfaceActive};
  transition: background-color 200ms ${m.easeDrawer};
}
${g} ${E("panel-switch")}::after {
  content: "";
  position: absolute;
  top: 2px;
  left: 2px;
  width: 8px;
  height: 8px;
  border-radius: 9999px;
  background: ${m.textMuted};
  transition: transform 200ms ${m.easeDrawer}, background-color 200ms ${m.easeDrawer};
}
${g} [aria-pressed="true"] ${E("panel-switch")} { background: ${m.text}; }
${g} [aria-pressed="true"] ${E("panel-switch")}::after { transform: translateX(10px); background: ${m.panelBg}; }
${g} ${E("copy-all")} {
  height: 28px;
  padding: 0 12px;
  font-variant-numeric: tabular-nums;
  border-radius: 9999px;
  background: ${m.submitBg};
  color: ${m.submitFg};
  transition: transform 400ms ${m.easeSpring};
}
${g} ${E("copy-all")}:active {
  transform: scale(0.97);
  transition: transform 60ms cubic-bezier(0, 0, 0.2, 1);
}
@media (prefers-reduced-motion: reduce) {
  ${g}, ${g} *, ${g} *::after { transition: none !important; animation: none !important; }
}
`,Ho=()=>{if(document.getElementById(vn))return;let e=document.createElement("style");e.id=vn,e.setAttribute(K,"true"),e.textContent=No,document.head.appendChild(e)},Ke=e=>{e.setAttribute(K,"true"),e.setAttribute(W,"true")},B=(e,t)=>{let n=document.createElement(e);return n.setAttribute(J,t),n},we=(e,t)=>{let n=B("button",e);return n.type="button",n.title=t,n.setAttribute("aria-label",t),Ke(n),n},Oo=()=>{let e=document.createElementNS(Fe,"svg");e.setAttribute("viewBox","0 0 24 24"),e.setAttribute("width","10"),e.setAttribute("height","10"),e.setAttribute("aria-hidden","true");let t=document.createElementNS(Fe,"path");return t.setAttribute("d","M6 6l12 12M18 6L6 18"),t.setAttribute("fill","none"),t.setAttribute("stroke","currentColor"),t.setAttribute("stroke-width","2.5"),t.setAttribute("stroke-linecap","round"),e.append(t),e},Go=()=>{let e=document.createElementNS(Fe,"svg");e.setAttribute("viewBox","0 0 24 24"),e.setAttribute("width","14"),e.setAttribute("height","14"),e.setAttribute("aria-hidden","true");let t=document.createElementNS(Fe,"path");return t.setAttribute("d","M15 18l-6-6 6-6"),t.setAttribute("fill","none"),t.setAttribute("stroke","currentColor"),t.setAttribute("stroke-width","2"),t.setAttribute("stroke-linecap","round"),t.setAttribute("stroke-linejoin","round"),e.append(t),e},Uo=()=>{Ho();let e=B("div","panel");return Ke(e),e.style.display="none",e},yn=e=>{e.style.height="auto",e.style.height=`${e.scrollHeight}px`},vt=(e,t,n)=>{let o=bn(n);e.setAttribute("data-kind",o.kind),e.replaceChildren(...o.parts.map(r=>{if(r.kind==="same")return document.createTextNode(r.text);let i=document.createElement(r.kind==="removed"?"del":"ins");return i.textContent=r.text,i})),t.textContent=[En[o.kind],o.element?`<${o.element}>`:null,o.component].filter(Boolean).join(" \xB7 ")},An=e=>{e.addEventListener("mousedown",t=>t.stopPropagation()),e.addEventListener("pointerdown",t=>t.stopPropagation())},Ve=e=>{e.addEventListener("mousedown",t=>t.preventDefault())},Vo=(e,t,n)=>{let o=e.content,r=null,i=B("article","panel-item");i.setAttribute(Ue,e.id);let s=B("span","panel-index");s.setAttribute("data-deck-item-index","true");let a=B("button","panel-summary");a.type="button",a.title="Edit this item",a.setAttribute("aria-expanded","false"),Ke(a),An(a);let c=B("span","panel-summary-text"),f=B("span","panel-meta");a.append(c,f);let w=we("delete-item","Remove from deck");w.append(Oo()),w.setAttribute(Ue,e.id),Ve(w),w.addEventListener("click",h=>{h.stopPropagation(),v(),t.onRemoveItem(e.id)});let v=()=>{let h=r;if(!h)return;r=null;let y=h.value;if(h.remove(),a.hidden=!1,a.setAttribute("aria-expanded","false"),i.removeAttribute("data-editing"),n.onEditEnd(i),!y.trim()){t.onRemoveItem(e.id);return}o=y.trim(),vt(c,f,o),t.onUpdateItem(e.id,y)},x=()=>{let h=r;v(),h&&i.isConnected&&a.focus({preventScroll:!0})},S=()=>{r||(r=B("textarea","panel-preview"),r.value=o,r.rows=1,r.spellcheck=!1,r.setAttribute(Ue,e.id),r.setAttribute("aria-label","Deck item"),Ke(r),An(r),r.addEventListener("input",()=>{r&&yn(r)}),r.addEventListener("blur",v),r.addEventListener("keydown",h=>{h.stopPropagation(),h.key==="Escape"&&(h.preventDefault(),x())}),a.hidden=!0,a.setAttribute("aria-expanded","true"),i.setAttribute("data-editing",""),n.onEditStart(i),a.after(r),yn(r),r.focus({preventScroll:!0}),r.setSelectionRange(0,0),i.scrollIntoView({block:"nearest"}))};a.addEventListener("click",h=>{h.stopPropagation(),S()}),i.append(s,a,w);let d=h=>{r||h===o||(o=h,vt(c,f,o))};return vt(c,f,o),{row:i,setIndex:h=>{s.textContent=String(h+1)},setContent:d,field:()=>r,close:x,commit:v}},Fo=e=>{let t=B("div","panel-highlight");t.setAttribute("aria-hidden","true");let n=null,o=c=>{t.style.top=`${c.offsetTop}px`,t.style.height=`${c.offsetHeight}px`},r=c=>{if(c.hasAttribute("data-editing")){i();return}let f=n===null;n=c,f?(t.style.transitionProperty="opacity",o(c),t.offsetHeight,t.style.transitionProperty=""):o(c),t.style.opacity="1"},i=()=>{n=null,t.style.opacity="0"},s=()=>{n?.isConnected?o(n):n&&i()},a=c=>c instanceof Element?c.closest(E("panel-item")):null;return e.addEventListener("pointerover",c=>{let f=a(c.target);f&&f!==n&&r(f)}),e.addEventListener("pointerleave",i),e.addEventListener("focusin",c=>{let f=a(c.target);f&&r(f)}),e.addEventListener("focusout",c=>{a(c.relatedTarget)||i()}),{element:t,hide:i,refresh:s}},wn=()=>{let e=Uo(),t=B("div","panel-header"),n=B("div","panel-title"),o=document.createElement("span");o.textContent="Deck";let r=B("span","panel-count");n.append(o,r);let i=we("clear-all","Clear all deck items");i.textContent="Clear";let s=we("panel-back","Back to all items");s.title="Back to all items (Esc)";let a=document.createElement("span");a.textContent="All items",s.append(Go(),a),s.hidden=!0;let c=B("span","panel-position");c.hidden=!0,t.append(s,n,c,i);let f=B("div","panel-list"),w=Fo(f),v=B("div","panel-rows");f.append(w.element,v);let x=B("div","panel-footer"),S=we("panel-mode-toggle","Turn batch mode off"),d=document.createElement("span");d.textContent="Batch";let h=B("span","panel-switch");h.setAttribute("aria-hidden","true"),S.append(d,h);let y=we("copy-all","Copy all deck items");y.textContent="Copy all",x.append(S,y),e.append(t,f,x);let b=null,T=new Map,k=null,I=()=>{let l=k!==null;if(s.hidden=!l,n.hidden=l,i.hidden=l,c.hidden=!l,l){let U=Array.prototype.indexOf.call(v.children,k);c.textContent=`${U+1} of ${v.children.length}`}},L={onEditStart:l=>{k=l,e.setAttribute("data-editing",""),w.hide(),I()},onEditEnd:l=>{k===l&&(k=null,e.removeAttribute("data-editing"),I())}},O=()=>{let l=k?.getAttribute(Ue);return l?T.get(l):void 0};Ve(s),Ve(S),Ve(y),s.addEventListener("click",l=>{l.stopPropagation(),O()?.close()}),S.addEventListener("click",l=>{l.stopPropagation();let U=O();U?.commit(),U&&S.focus({preventScroll:!0}),b?.onToggleMode()}),i.addEventListener("click",l=>{l.stopPropagation(),b?.onClearAll()}),y.addEventListener("click",l=>{l.stopPropagation(),O()?.commit(),b?.onCopyAll()});let p=l=>{S.title=l?"Batch mode on: grabs queue in the deck":"Batch mode off: grabs copy to the clipboard only",S.setAttribute("aria-label",l?"Turn batch mode off":"Turn batch mode on"),S.setAttribute("aria-pressed",String(l))};return p(!0),{panel:e,hasFocusedField:()=>v.contains(document.activeElement)&&document.activeElement instanceof HTMLTextAreaElement&&document.activeElement.matches(`textarea${E("panel-preview")}`),setBatchActive:p,sync:(l,U)=>{if(l.length===0){v.replaceChildren(),T.clear(),k=null,e.removeAttribute("data-editing"),I(),w.hide();return}b=U,Ge(e);let P=l.length===1?"item":"items";r.textContent=`${l.length} ${P}`,y.textContent=`Copy ${l.length} ${P}`,y.setAttribute("aria-label",`Copy all ${l.length} deck ${P}`),y.title=`Copy all ${l.length} deck ${P}`;let $=new Set(l.map(R=>R.id));for(let[R,C]of T)$.has(R)||C.field()===document.activeElement||(C.row.remove(),T.delete(R));let G=[];for(let[R,C]of l.entries()){let V=T.get(C.id);V?V.setContent(C.content):(V=Vo(C,U,L),T.set(C.id,V)),V.setIndex(R),G.push(V.row)}for(let[R,C]of G.entries())v.children[R]!==C&&v.insertBefore(C,v.children[R]??null);for(;v.children.length>G.length;)v.lastElementChild?.remove();I(),w.refresh(),e.style.display="flex"}}};var se="batch",xt=new Set,Tn=!1,Wo=e=>e==="single"||e==="batch",yt=()=>{if(!Tn){Tn=!0;try{let e=window.sessionStorage.getItem(dt);Wo(e)&&(se=e)}catch{}}},Ko=()=>{try{window.sessionStorage.setItem(dt,se)}catch{}},jo=()=>{Ko();for(let e of xt)e(se)},kn=()=>(yt(),se),At=()=>kn()==="batch",Xo=e=>{yt(),se!==e&&(se=e,jo())},wt=()=>(Xo(At()?"single":"batch"),kn()),Sn=e=>(yt(),xt.add(e),e(se),()=>{xt.delete(e)});var je=16,kt=8,In=12,Te=28,_n=125,zo="http://www.w3.org/2000/svg",qo="M2 12C2 6.47715 6.47715 2 12 2C17.5228 2 22 6.47715 22 12C22 17.5228 17.5228 22 12 22C6.47715 22 2 17.5228 2 12ZM17.7071 10.7071C18.0976 10.3166 18.0976 9.68342 17.7071 9.29289C17.3166 8.90237 16.6834 8.90237 16.2929 9.29289L11 14.5858L8.70711 12.2929C8.31658 11.9024 7.68342 11.9024 7.29289 12.2929C6.90237 12.6834 6.90237 13.3166 7.29289 13.7071L10.2929 16.7071C10.6834 17.0976 11.3166 17.0976 11.7071 16.7071L17.7071 10.7071Z",fe=(e,t)=>{let n=document.createElementNS(zo,e);for(let[o,r]of Object.entries(t))n.setAttribute(o,r);return n},Tt=(e,t)=>{let n=fe("svg",{viewBox:"0 0 24 24",width:"14",height:"14","aria-hidden":"true"});if(n.style.flexShrink="0",n.style.color=t,e==="check")return n.append(fe("path",{fill:"currentColor","fill-rule":"evenodd","clip-rule":"evenodd",d:qo})),n;n.append(fe("circle",{cx:"12",cy:"12",r:"10",fill:"currentColor"}));let o=e==="minus"?"M8 12h8":"M9 9l6 6M15 9l-6 6";return n.append(fe("path",{d:o,fill:"none",stroke:m.panelBg,"stroke-width":"2","stroke-linecap":"round","stroke-linejoin":"round"})),n},Yo=()=>{let e=fe("svg",{width:String(je),height:String(kt),viewBox:`0 0 ${je} ${kt}`,"aria-hidden":"true"});return e.append(fe("path",{fill:m.panelBg,d:"M0 8 L7.2929 0.7071 A1 1 0 0 1 8.7071 0.7071 L16 8 Z"})),Object.assign(e.style,{position:"absolute",display:"block"}),e},Xe=()=>{let e=document.createElement("div");e.setAttribute(K,"true"),e.setAttribute(W,"true"),e.setAttribute(ne,"true"),e.setAttribute("role","status"),e.setAttribute("aria-live","polite"),Ge(e),Object.assign(e.style,{position:"fixed",pointerEvents:"none",top:"0",left:"0",zIndex:String(2147483646),fontFamily:m.font,fontSize:"13px",WebkitFontSmoothing:"antialiased",userSelect:"none",filter:`drop-shadow(${m.shadow})`,visibility:"hidden",opacity:"0",transition:`opacity ${_n}ms ease-out`});let t=Yo(),n=document.createElement("div");Object.assign(n.style,{display:"flex",alignItems:"center",gap:"4px",boxSizing:"border-box",height:`${Te}px`,padding:"6px 10px 6px 8px",borderRadius:"9999px",background:m.panelBg,whiteSpace:"nowrap"}),e.append(t,n),document.body.appendChild(e);let o=(r,i)=>{let s=document.createElement("span");s.textContent=i,Object.assign(s.style,{color:m.text,fontSize:"13px",lineHeight:"16px",fontWeight:"500"}),n.replaceChildren(r,s)};return{showCopied:(r="Copied")=>{o(Tt("check",m.text85),r)},showNoChange:()=>{o(Tt("minus",m.textMuted),"No text change")},showError:r=>{o(Tt("cross",m.errorText),r)},reposition:r=>{let i=e.getBoundingClientRect().width,s=8,a=r.left+r.width/2,c=r.bottom+In,f=c+Te<=window.innerHeight-s;f||(c=r.top-In-Te),c=Math.max(c,s);let w=window.innerWidth-i-s,v=Math.min(Math.max(a-i/2,s),w),x=Te/2+je/2,S=Math.min(Math.max(a-v,x),i-x);Object.assign(t.style,{left:`${S-je/2}px`,top:f?`${1-kt}px`:`${Te-1}px`,transform:f?"none":"rotate(180deg)"}),e.style.top=`${c}px`,e.style.left=`${v}px`,e.style.visibility="visible",requestAnimationFrame(()=>{e.style.opacity="1"})},destroy:()=>{e.style.opacity="0",window.setTimeout(()=>e.remove(),_n)}}};var Ze=e=>{let t=null,n=null,o=()=>{if(!t||!n)return;let i=getComputedStyle(t);e.style.flexDirection=getComputedStyle(n).flexDirection,e.style.marginRight=i.marginRight,e.style.marginBottom=i.marginBottom},r=new MutationObserver(o);return{attach:i=>{i===t&&i.parentElement===n||(r.disconnect(),t=i,n=i.parentElement,r.observe(i,{attributes:!0,attributeFilter:["class","style"]}),n&&r.observe(n,{attributes:!0,attributeFilter:["class","style"]}),o())},destroy:()=>r.disconnect()}};var ge=e=>{let t=e.closest("[data-react-grab-toolbar-panel]");if(!t)return"bottom";let n=t.getBoundingClientRect();return getComputedStyle(t).flexDirection==="column"?n.left+n.width/2<window.innerWidth/2?"left":"right":n.top+n.height/2<window.innerHeight/2?"top":"bottom"};var Rn="[data-react-grab]",Jo='[data-react-grab-toolbar-action="text"]',Qo=500,er=20,Cn=e=>e?e.parentElement??e:null,tr=()=>{window.dispatchEvent(new MouseEvent("mousedown"))},Ln=e=>{let t=0,n=!1,o=!1,r="idle",i,s=null,a=document.createElement("div");a.setAttribute(J,"controls"),a.className=rn,Object.assign(a.style,{gap:`${sn}px`});let c=Ze(a),f=an(),w=f.button,v=Be("panel-toggle","Review deck items",nn(),!1),x=v.button;x.setAttribute("aria-expanded","false"),v.wrapper.style.display="none";let S=wn(),d=S.panel;a.append(f.wrapper,v.wrapper);let h=()=>r==="flash"?"check":t>0?"count":"stack",y=()=>{let A=x.getBoundingClientRect(),Z=d.offsetHeight||240,z=10,F=ge(x);if(F==="left"||F==="right"){let ue=x.closest("[data-react-grab-toolbar-panel]").getBoundingClientRect(),pe=d.offsetWidth||420,Ce=F==="left"?ue.right+z:ue.left-z-pe;d.style.left=`${Math.max(12,Math.min(Ce,window.innerWidth-pe-12))}px`;let ve=Math.max(12,Math.min(A.top,window.innerHeight-Math.min(Z,360)-12));d.style.top=`${ve}px`,d.style.right="auto",d.style.bottom="auto",d.style.maxHeight=`${Math.min(360,window.innerHeight-24)}px`,d.style.transformOrigin=`${F==="left"?"0":"100%"} ${A.top+A.height/2-ve}px`;return}let q=A.top-z,de=q>=Math.min(Z,200)||q>window.innerHeight-A.bottom;de?(d.style.top="auto",d.style.bottom=`${window.innerHeight-A.top+z}px`):(d.style.bottom="auto",d.style.top=`${A.bottom+z}px`);let ee=d.offsetWidth||420,te=A.right-ee;te=Math.max(12,Math.min(te,window.innerWidth-ee-12)),d.style.left=`${te}px`,d.style.right="auto",d.style.transformOrigin=`${A.left+A.width/2-te}px ${de?"100%":"0"}`,d.style.maxHeight=de?`${Math.max(160,Math.min(360,q-8))}px`:`${Math.max(160,Math.min(360,window.innerHeight-A.bottom-z-12))}px`},b,T=()=>{if(o&&t>0){window.clearTimeout(b),b=void 0;let A=!d.isConnected;A&&(d.removeAttribute("data-state"),document.body.append(d)),d.style.display="flex",y(),x.setAttribute("aria-expanded","true"),A&&d.offsetHeight,d.setAttribute("data-state","open");return}let u=document.activeElement;u instanceof HTMLElement&&d.contains(u)&&u.blur(),x.setAttribute("aria-expanded","false"),!(!d.isConnected||b!==void 0)&&(d.removeAttribute("data-state"),b=window.setTimeout(()=>{b=void 0,d.style.display="none",d.remove()},We))},k=()=>r==="flash"?"Deck copied to clipboard":r==="copying"?`Copying ${t} deck items`:t>0?t>=oe?`Copy all ${t} deck items \u2014 deck full (${oe})`:`Copy all ${t} deck items`:n?"Batch mode on \u2014 grabs queue in the deck":"Batch mode off \u2014 grabs copy to clipboard only",I=()=>{f.setBatchActive(n),S.setBatchActive(n),f.setFace(h(),t);let u=k();w.title=u,w.setAttribute("aria-label",u)},L=()=>{let u=t>0;v.wrapper.style.display=u?"":"none",u||(o=!1);let A=x.querySelector("svg");A&&Q(A,o),x.title=o?"Close deck panel":"Review deck items",x.setAttribute("aria-label",o?"Close deck panel":"Review deck items")},O=u=>{let A=Xe();A.showCopied(`Copied ${u} ${u===1?"item":"items"}`),requestAnimationFrame(()=>A.reposition(w.getBoundingClientRect())),window.setTimeout(()=>A.destroy(),1600)},p=()=>{if(r!=="idle"||t===0)return;let u=t;o=!1,$("copying"),e().then(A=>{A&&(O(u),ie().length===0&&$("flash"))}).catch(()=>{}).finally(()=>{r==="copying"&&$("idle")})},D={onCopyAll:p,onClearAll:()=>{un()},onRemoveItem:u=>{ye([u])},onUpdateItem:(u,A)=>{dn(u,A)},onToggleMode:()=>{wt()}},_=u=>{if(u.length===0){S.sync([],D),o=!1,T();return}S.sync(u,D),T(),o&&y()},l=(u=ie())=>{I(),L(),_(u)},U=()=>{o&&(o=!1,l())},P=u=>{if(!o)return;let A=u.composedPath();A.includes(d)||A.includes(a)||U()};window.addEventListener("pointerdown",P,!0);let $=u=>{if(r!==u){if(i!==void 0&&(window.clearTimeout(i),i=void 0),r=u,u==="flash"){I(),i=window.setTimeout(()=>{i=void 0,r="idle",l()},Zt);return}l()}},G=u=>{s&&(s.peak=Math.max(s.peak,Math.hypot(u.clientX-s.x,u.clientY-s.y)))},R=()=>{window.removeEventListener("pointermove",G),window.removeEventListener("pointerup",R),window.removeEventListener("pointercancel",R)};w.addEventListener("pointerdown",u=>{s={x:u.clientX,y:u.clientY,peak:0},window.addEventListener("pointermove",G),window.addEventListener("pointerup",R),window.addEventListener("pointercancel",R)}),w.addEventListener("click",()=>{let u=s!==null&&s.peak>zt;if(s=null,!(u||r!=="idle")){if(t>0){p();return}wt()}}),x.addEventListener("click",()=>{t!==0&&(o=!o,o&&tr(),l())});let C=()=>{o&&y()};window.addEventListener("resize",C),window.addEventListener("scroll",C,!0);let V=new ResizeObserver(()=>{let u=ge(x);o&&(u==="left"||u==="right")&&y()});V.observe(d);let ce=null,Ee=0,Re=()=>{Ee+=1,Ee===er&&console.warn("[react-grab-text] deck UI found no toolbar anchor after 10s \u2014 host toolbar markup may have changed");let u=document.querySelector(Rn)?.shadowRoot?.querySelector(Rn),A=u?.querySelectorAll("[data-react-grab-toolbar-action]"),Z=u?.querySelector(Jo),z=A?.length?A[A.length-1]:null,F=Cn(Z)??Cn(z);if(!F?.parentElement)return;c.attach(F);let q=u?.querySelector(`[${J}="controls"]`);q&&q!==a&&q.remove(),a.isConnected&&a.previousElementSibling===F&&a.parentElement===F.parentElement||(a.isConnected&&a.remove(),F.insertAdjacentElement("afterend",a));let ee=ge(x);ee!==ce&&(ce=ee,o&&y()),Ee=0};Re();let j=window.setInterval(Re,Qo),X=He(u=>{t=u.length,t===0&&(o=!1),t>0&&r==="flash"?$("idle"):l(u)}),le=Sn(u=>{n=u==="batch",l()});return{update:u=>{t=u,t===0&&(o=!1),t>0&&r==="flash"?$("idle"):l()},destroy:()=>{window.clearInterval(j),c.destroy(),window.removeEventListener("resize",C),window.removeEventListener("scroll",C,!0),V.disconnect(),window.removeEventListener("pointerdown",P,!0),i!==void 0&&window.clearTimeout(i),window.clearTimeout(b),R(),X(),le(),d.remove(),a.remove()}}};var qe=e=>At()?ln(e):null;var Mn=e=>e.map((t,n)=>`${n+1}.
${t.content}`).join(Xt);var Ye=async e=>{if(navigator.clipboard&&window.isSecureContext)try{return await navigator.clipboard.writeText(e),!0}catch{}let t=document.createElement("textarea");t.value=e,t.setAttribute("readonly",""),t.setAttribute(K,"true"),t.setAttribute(W,"true"),t.setAttribute(ne,"true"),t.style.position="fixed",t.style.top="0",t.style.left="0",t.style.opacity="0";let n=document.activeElement,o=window.getSelection(),r=o&&o.rangeCount>0?o.getRangeAt(0).cloneRange():null;document.body.appendChild(t),t.select();let i=!1;try{i=document.execCommand("copy")}catch{i=!1}return t.remove(),n instanceof HTMLElement&&n.isConnected&&n.focus({preventScroll:!0}),r&&o&&(o.removeAllRanges(),o.addRange(r)),i};var nr=e=>{let t=e.match(/`+/g)?.reduce((o,r)=>Math.max(o,r.length),0)??0,n="`".repeat(Math.max(3,t+1));return n+`
`+e+`
`+n},or=async()=>{let e=ie(),t=Mn(e),n=e.length>0&&await Ye(t);n&&ye(e.map(r=>r.id));let o={itemCount:e.length,output:t,didCopy:n};return window.dispatchEvent(new CustomEvent("react-grab-deck:copy",{detail:o})),o},Pn=()=>({name:jt,hooks:{transformCopyContent:nr,onCopySuccess:(e,t)=>{qe(t)}},setup:()=>{let e=Ln(async()=>(await or()).didCopy),t=He(n=>e.update(n.length));return{cleanup:()=>{t(),e.destroy()}}}});var $n=e=>{if(!e.includes("%"))return e;try{return decodeURIComponent(e)}catch{return e}};var rr=(e,t)=>{let n=[t];if(e.componentName&&n.push(`in ${e.componentName}`),e.filePath){let o=e.lineNumber?`:${e.lineNumber}`:"";n.push(`(at ${$n(e.filePath)}${o})`)}return`[${n.join(" ")}]`},Dn=(e,t,n)=>{let o=n?t:t.trim();return o.includes(`
`)?`${e}:
"""
${o}
"""`:`${e}: "${o}"`},Bn=({source:e,elementPreview:t,before:n,after:o,textTransform:r,preserveWhitespace:i})=>[["Edit this text in the source: make the rendered text read as AFTER instead of BEFORE. Preserve surrounding markup, interpolations, and formatting.",!!r&&r!=="none"?` NOTE: this element renders with CSS text-transform: ${r}; BEFORE/AFTER are shown as rendered \u2014 keep the source string's original casing.`:""].join(""),"",rr(e,t),Dn("BEFORE",n,i),Dn("AFTER",o,i)].join(`
`);var cr=new Set(["contenteditable","spellcheck",re,Y,xe]),lr=e=>e.replace(/&/g,"&amp;").replace(/"/g,"&quot;"),dr=e=>e.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;"),Nn=(e,t)=>{let n=Array.from(e);return n.length<=t?e:`${n.slice(0,t-1).join("")}\u2026`},Hn=(e,t)=>{let n=e.tagName.toLowerCase(),o=[];for(let a of Array.from(e.attributes)){if(o.length>=4)break;if(cr.has(a.name))continue;let c=Nn(a.value,40);o.push(`${a.name}="${lr(c)}"`)}let r=o.length>0?` ${o.join(" ")}`:"",i=t.trim().split(`
`)[0]??"",s=dr(Nn(i,60));return`<${n}${r}>${s}</${n}>`};var On=(e,t)=>{if(typeof document.caretPositionFromPoint=="function"){let n=document.caretPositionFromPoint(e,t);if(!n)return null;try{let o=document.createRange();return o.setStart(n.offsetNode,n.offset),o.collapse(!0),o}catch{return null}}return typeof document.caretRangeFromPoint=="function"?document.caretRangeFromPoint(e,t):null};var Gn="react-grab-text-styles",Un=()=>{if(document.getElementById(Gn))return;let e=document.createElement("style");e.id=Gn,e.setAttribute(K,"true"),e.setAttribute(ne,"true"),e.textContent=`
[${re}] {
  outline: 1.5px solid #a855f7 !important;
  outline-offset: 2px !important;
  cursor: text !important;
}
[${Y}] {
  outline: 1.5px solid #22c55e !important;
  outline-offset: 2px !important;
  transition: outline-color 0.9s ease 0.5s;
}
[${Y}="fading"] {
  outline-color: transparent !important;
}
`,document.head.appendChild(e)};var Je=null,ae=null,Qe=0,et=!1,Se=()=>Je,ur=(e,t)=>{let n=window.getSelection();if(!n)return;if(t){let r=On(t.x,t.y);if(r&&e.contains(r.startContainer)){n.removeAllRanges(),n.addRange(r);return}}let o=document.createRange();o.selectNodeContents(e),o.collapse(!1),n.removeAllRanges(),n.addRange(o)},pr=e=>{let t=window.getSelection();!t||!t.anchorNode||e.contains(t.anchorNode)&&t.removeAllRanges()},ke=new WeakMap,Vn=e=>{let t=ke.get(e);t&&(cancelAnimationFrame(t.frame),window.clearTimeout(t.timeout),ke.delete(e))},mr=e=>{Vn(e),e.setAttribute(Y,"true");let t=requestAnimationFrame(()=>{let o=requestAnimationFrame(()=>{e.setAttribute(Y,"fading")}),r=ke.get(e);r&&(r.frame=o)}),n=window.setTimeout(()=>{e.removeAttribute(Y),ke.delete(e)},1600);ke.set(e,{frame:t,timeout:n})},fr=e=>e.key==="Enter"||e.code==="Enter"||e.code==="NumpadEnter",gr=(e,t)=>{let n=e;return t?.().then(o=>{n=o}).catch(()=>{}),()=>n},Fn=e=>{let t=ae;if(!t)return!1;let n=e.composedPath()[0]??e.target;return n instanceof Node&&t.element.contains(n)},Wn=e=>{let t=ae;if(!t||e.isComposing||e.keyCode===229)return;let n=Fn(e);if(e.key==="Escape"){n?(e.preventDefault(),e.stopImmediatePropagation(),t.cancel()):t.commit();return}if(n){if(fr(e)&&!e.shiftKey){e.preventDefault(),e.stopImmediatePropagation(),t.commit();return}if(e.key==="Tab"){e.preventDefault(),e.stopImmediatePropagation(),t.commit();return}e.stopImmediatePropagation()}},tt=e=>{Fn(e)&&e.stopImmediatePropagation()},Kn=e=>{let t=ae;if(!t)return;let n=e.composedPath()[0]??e.target;n instanceof Node&&(t.element.contains(n)||t.commit())},jn=()=>{window.addEventListener("keydown",Wn,{capture:!0}),window.addEventListener("keyup",tt,{capture:!0}),window.addEventListener("keypress",tt,{capture:!0}),window.addEventListener("pointerdown",Kn,{capture:!0})},hr=()=>{window.removeEventListener("keydown",Wn,{capture:!0}),window.removeEventListener("keyup",tt,{capture:!0}),window.removeEventListener("keypress",tt,{capture:!0}),window.removeEventListener("pointerdown",Kn,{capture:!0})},Xn=()=>{Qe+=1,et=!1,jn();let e=!1;return()=>{e||(e=!0,Qe-=1,Qe===0&&!et&&hr())}},br=()=>{Qe>0||et||(et=!0,jn())},Zn=e=>{Je?.commit({quiet:!0}),br();let{element:t,source:n,resolveSource:o,caretPoint:r,onFinish:i}=e;Un(),Vn(t),t.removeAttribute(Y);let s=t.innerHTML,a=t.innerText,c=Hn(t,a),f=getComputedStyle(t),w=f.textTransform,v=f.whiteSpace.startsWith("pre"),x=gr(n,o),S=t.getAttribute("contenteditable"),d=t.hasAttribute(W),h=document.activeElement,y=t.getBoundingClientRect(),b=!0,T=D=>{if(t.getAttribute("contenteditable")!=="true")return;D.preventDefault();let _=D.clipboardData?.getData("text/plain");_&&document.execCommand("insertText",!1,_)};t.setAttribute("contenteditable","plaintext-only"),t.isContentEditable||t.setAttribute("contenteditable","true"),t.setAttribute(re,"true"),t.setAttribute(xe,"true"),t.setAttribute(W,"true"),t.addEventListener("paste",T),t.focus({preventScroll:!0}),ur(t,r);let k=D=>{let _=Xe();D(_),_.reposition(t.isConnected?t.getBoundingClientRect():y),window.setTimeout(()=>{_.destroy()},1600)},I=()=>{b=!1,Je=null,ae=null,t.removeEventListener("paste",T),t.removeAttribute(re),t.removeAttribute(xe),d||t.removeAttribute(W),S===null?t.removeAttribute("contenteditable"):t.setAttribute("contenteditable",S),pr(t),t.blur(),h instanceof HTMLElement&&h.isConnected&&h!==document.body&&h.focus({preventScroll:!0})},L=()=>{b&&(I(),t.isConnected&&(t.innerHTML=s),i?.(null))},O=async D=>{if(!b)return null;let _=!!D?.quiet,l=t.innerText;if(I(),v?l===a:l.trim()===a.trim()){let R=t.isConnected&&t.innerHTML!==s;return R&&(t.innerHTML=s),!_&&(R||l!==a)&&k(C=>C.showNoChange()),i?.(null),null}let P=Bn({source:x(),elementPreview:c,before:a,after:l,textTransform:w,preserveWhitespace:v});t.isConnected&&mr(t);let $=await Ye(P);$&&qe(P),_||k(R=>{$?R.showCopied():R.showError("Copy failed")});let G={before:a,after:l,payload:P,didCopy:$};return window.dispatchEvent(new CustomEvent("react-grab-text:edit",{detail:G})),i?.(G),G},p={commit:O,cancel:L,isActive:()=>b};return ae&&ae.commit({quiet:!0}),Je=p,ae={element:t,commit:O,cancel:L},p};var It=e=>!(e instanceof HTMLElement)||Kt.has(e.tagName)||e.closest(`svg, [${ne}]`)||e.querySelector("input, textarea, select, iframe, canvas, video, audio")?!1:e.innerText.trim().length>0;var he=null,nt=0,Er=e=>e.composedPath().some(t=>t instanceof Element&&t.getAttributeNames().some(n=>n.startsWith("data-react-grab"))),zn=e=>{Er(e)||(he={x:e.clientX,y:e.clientY,recordedAt:Date.now()})},qn=()=>{nt+=1,nt===1&&window.addEventListener("pointerdown",zn,{capture:!0,passive:!0});let e=!1;return()=>{e||(e=!0,nt-=1,nt===0&&(window.removeEventListener("pointerdown",zn,{capture:!0}),he=null))}},Yn=()=>!he||Date.now()-he.recordedAt>1e4?null:{x:he.x,y:he.y};var xr=e=>({filePath:e.filePath,lineNumber:e.lineNumber,componentName:e.componentName,tagName:e.tagName}),yr=(e,t,n)=>async()=>{if(!e||n.filePath&&n.componentName)return n;let o=await e.getSource(t).catch(()=>null);return{filePath:n.filePath??o?.filePath,lineNumber:n.lineNumber??o?.lineNumber??void 0,componentName:n.componentName??o?.componentName??e.getDisplayName(t)??void 0,tagName:n.tagName}},Jn=()=>{let e=null,t=null,n=()=>{let r=t;return t=null,r&&Date.now()-r.recordedAt<=1e4?{x:r.x-window.scrollX,y:r.y-window.scrollY}:Yn()??void 0};return{name:Vt,hooks:{onDragStart:(r,i)=>{t={x:r,y:i,recordedAt:Date.now()}},onStateChange:r=>{r.isActive?Se()?.commit():t=null}},setup:r=>{e=r;let i=qn(),s=Xn();return{cleanup:()=>{Se()?.commit({quiet:!0}),e=null,t=null,i(),s()}}},actions:[{id:Ft,label:Wt,shortcut:"T",shortcutModifier:!1,showInToolbarMenu:!0,enabled:r=>r.elements.length<=1&&It(r.element),onAction:r=>{let{element:i}=r;if(!It(i))return;let s=xr(r);r.hideContextMenu();let a=n();e?.deactivate(),Zn({element:i,source:s,resolveSource:yr(e,i,s),caretPoint:a})}}]}};var Qn=(e,t,n,o)=>t<=n?[[t,n]]:o<=e?[[o,e]]:[[Math.min(e,n),Math.max(e,n)],[Math.min(t,o),Math.max(t,o)]],eo=(e,t)=>{let n=[],o=(e.top+e.bottom)/2,r=(e.left+e.right)/2;for(let[i,s]of Qn(e.left,e.right,t.left,t.right))i===void 0||s===void 0||i===s||n.push({x1:i,y1:o,x2:s,y2:o,value:s-i});for(let[i,s]of Qn(e.top,e.bottom,t.top,t.bottom))i===void 0||s===void 0||i===s||n.push({x1:r,y1:i,x2:r,y2:s,value:s-i});return n},be=e=>String(Math.round(e*10)/10);var Ct="http://www.w3.org/2000/svg",M=8,Rt=22,to="negative-margin",Ie=(e,t)=>{let n=document.createElementNS(Ct,e);for(let[o,r]of Object.entries(t))n.setAttribute(o,String(r));return n},no=e=>{let t=document.createElement("div");t.setAttribute("data-react-grab-measure","overlay"),t.setAttribute("data-react-grab-ignore","true"),t.style.cssText=`all:initial;position:fixed;inset:0;pointer-events:none;z-index:${2147483646};`;let n=t.attachShadow({mode:"open"}),o=document.createElement("style");o.textContent=`
    :host { --measure-ink: #7c3aed; --measure-anchor: #2563eb; }
    svg { position:fixed; inset:0; width:100%; height:100%; overflow:hidden; }
    .details, .hint { position:fixed; box-sizing:border-box; margin:0; color:#fafafa;
      background:#202024; border:1px solid #414147; border-radius:6px;
      box-shadow:0 2px 8px #0002; font:12px/1.5 -apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;
      font-variant-numeric:tabular-nums; -webkit-font-smoothing:antialiased; }
    .details { padding:6px 9px; max-width:calc(100vw - 16px); white-space:pre-wrap; }
    .hint { width:max-content; padding:5px 10px;
      max-width:calc(100vw - 16px); text-align:center; }
    text { font:11px -apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;
      font-variant-numeric:tabular-nums; fill:white; }
  `;let r=document.createElementNS(Ct,"svg");r.setAttribute("aria-hidden","true");let i=Ie("pattern",{id:to,width:6,height:6,patternUnits:"userSpaceOnUse",patternTransform:"rotate(45)"});i.append(Ie("rect",{width:6,height:6,fill:"#f59e0b26"}),Ie("line",{x1:0,y1:0,x2:0,y2:6,stroke:"#f59e0b","stroke-width":2,"stroke-opacity":.5}));let s=Ie("defs",{});s.append(i),r.append(s);let a=document.createElement("div");a.className="details",a.setAttribute("data-measure-details","");let c=document.createElement("div");c.className="hint",c.setAttribute("data-measure-hint",""),c.setAttribute("role","status"),n.append(o,r,a,c),document.body.append(t);let f="",w={text:"",maxWidth:"",width:0,height:0},v=(h,y)=>{r.append(Ie(h,y))},x=(h,y,b,T,k,I="none")=>{v("rect",{x:h,y,width:Math.max(0,b),height:Math.max(0,T),fill:k,stroke:I})},S=(h,y,b,T,k,I=!1)=>{v("line",{x1:h,y1:y,x2:b,y2:T,stroke:k,"stroke-width":1,...I?{"stroke-dasharray":"3 3"}:{}})},d=(h,y,b)=>{let T=b.length*7+12,k=Math.max(M,Math.min(h-T/2,innerWidth-T-M)),I=Math.max(M,Math.min(y-Rt/2,innerHeight-Rt-M));v("rect",{x:k,y:I,width:T,height:Rt,rx:4,fill:"var(--measure-ink)"});let L=document.createElementNS(Ct,"text");L.setAttribute("x",String(k+T/2)),L.setAttribute("y",String(I+15)),L.setAttribute("text-anchor","middle"),L.setAttribute("data-measure-distance",b),L.textContent=b,r.append(L)};return{host:t,render:(h,y)=>{let b=h??y,T=b?.getBoundingClientRect(),k=y?.getBoundingClientRect(),I=b?getComputedStyle(b):null,L=["Top","Right","Bottom","Left"].map(N=>parseFloat(I?.getPropertyValue(`padding-${N.toLowerCase()}`)??"0")||0),O=["top","right","bottom","left"].map(N=>parseFloat(I?.getPropertyValue(`margin-${N}`)??"0")||0),p=["top","right","bottom","left"].map(N=>parseFloat(I?.getPropertyValue(`border-${N}-width`)??"0")||0),D=b?`${b.localName}${b.id?`#${b.id}`:""}`:"",_=e.closest("[data-react-grab-toolbar-panel]")?.getBoundingClientRect()??e.getBoundingClientRect(),l=ge(e),U=JSON.stringify([T,k,L,O,p,D,h===y,innerWidth,innerHeight,_,l]);if(U===f)return;f=U;let P=b instanceof HTMLElement&&T&&b.offsetWidth?T.width/b.offsetWidth:1,$=b instanceof HTMLElement&&T&&b.offsetHeight?T.height/b.offsetHeight:1;r.replaceChildren(s);let G=y?"Hover another element to measure \xB7 Click to change anchor \xB7 Esc to clear":"Measure \xB7 Hover to inspect \xB7 Click to anchor \xB7 Esc to exit",C=`${Math.min(l==="left"||l==="right"?260:600,window.innerWidth-M*2)}px`;(G!==w.text||C!==w.maxWidth)&&(c.textContent=G,c.style.maxWidth=C,w={text:G,maxWidth:C,width:c.offsetWidth,height:c.offsetHeight});let{width:V,height:ce}=w,Ee=l==="left"?_.right+M:l==="right"?_.left-V-M:_.left+(_.width-V)/2,Re=l==="top"?_.bottom+M:l==="bottom"?_.top-ce-M:_.top+(_.height-ce)/2;if(c.style.left=`${Math.max(M,Math.min(Ee,window.innerWidth-V-M))}px`,c.style.top=`${Math.max(M,Math.min(Re,window.innerHeight-ce-M))}px`,a.hidden=!T,!T||!b)return;let{left:j,top:X,right:le,bottom:u,width:A,height:Z}=T,[z=0,F=0,q=0,de=0]=L,[ee=0,te=0,ue=0,pe=0]=O,[Ce=0,ve=0,Mt=0,Pt=0]=p,uo="#f59e0b30",Le=N=>N<0?`url(#${to})`:uo,$t=Math.abs(ee)*$,Dt=Math.abs(te)*P,Bt=Math.abs(ue)*$,Nt=Math.abs(pe)*P;x(j,ee<0?X:X-$t,A,$t,Le(ee)),x(te<0?le-Dt:le,X,Dt,Z,Le(te)),x(j,ue<0?u-Bt:u,A,Bt,Le(ue)),x(pe<0?j:j-Nt,X,Nt,Z,Le(pe));let ot=j+Pt*P,rt=X+Ce*$,Ht=Math.max(0,A-(Pt+ve)*P),Ot=Math.max(0,Z-(Ce+Mt)*$),Me="#22c55e35";x(ot,rt,Ht,z*$,Me),x(le-(ve+F)*P,rt,F*P,Ot,Me),x(ot,u-(Mt+q)*$,Ht,q*$,Me),x(ot,rt,de*P,Ot,Me),x(j,X,A,Z,"#7c3aed08","var(--measure-ink)");for(let N of[j,le])S(N,0,N,window.innerHeight,"#7c3aed35",!0);for(let N of[X,u])S(0,N,window.innerWidth,N,"#7c3aed35",!0);if(k&&h&&h!==y){x(k.left,k.top,k.width,k.height,"none","var(--measure-anchor)");for(let N of eo(k,T)){let{x1:it,y1:Pe,x2:st,y2:$e,value:mo}=N,De=Pe===$e;S(it,Pe,st,$e,"var(--measure-ink)");for(let[at,ct]of[[it,Pe],[st,$e]])at===void 0||ct===void 0||S(at-(De?0:3),ct-(De?3:0),at+(De?0:3),ct+(De?3:0),"var(--measure-ink)");d((it+st)/2,(Pe+$e)/2,`${be(mo)} px`)}}a.textContent=`${h===y?"Anchor \xB7 ":""}${D}  ${be(A)} \xD7 ${be(Z)} px
Padding  ${L.map(be).join("  ")}
Margin    ${O.map(be).join("  ")}
Top \xB7 Right \xB7 Bottom \xB7 Left`;let po=a.offsetWidth,Gt=a.offsetHeight,Ut=X-Gt-M;a.style.left=`${Math.max(M,Math.min(j,window.innerWidth-po-M))}px`,a.style.top=`${Math.max(M,Math.min(Ut>=M?Ut:u+M,window.innerHeight-Gt-M))}px`},destroy:()=>t.remove()}};var Ar=500,wr=20,Tr=5,ro="[data-react-grab], [data-react-grab-ignore], [data-react-grab-ignore-events]",kr=()=>{let e=document.createElementNS("http://www.w3.org/2000/svg","svg");e.setAttribute("width","14"),e.setAttribute("height","14"),e.setAttribute("viewBox","0 0 24 24"),e.setAttribute("aria-hidden","true"),e.style.pointerEvents="none";let t=document.createElementNS(e.namespaceURI,"path");return t.setAttribute("d","M3 7h18v10H3z M7 7v5 M11 7v3 M15 7v5 M19 7v3"),t.setAttribute("fill","none"),t.setAttribute("stroke","currentColor"),t.setAttribute("stroke-width","1.8"),t.setAttribute("stroke-linejoin","round"),e.append(t),e},_e=e=>e.composedPath().some(t=>t instanceof Element&&t.matches(ro)),oo=(e,t)=>{let n=document.elementFromPoint(e,t);for(;n?.shadowRoot;){let o=n.shadowRoot.elementFromPoint(e,t);if(!o||o===n)break;n=o}return!n||n.closest(ro)||n===document.documentElement?null:n},io=()=>{let e=()=>{};return{name:"measure",hooks:{onStateChange:t=>{t.isActive&&e()}},setup:t=>{let n=null,o=null,r=null,i=0,s=null,a=kr(),{wrapper:c,button:f}=Be("measure","Measure",a);f.removeAttribute("data-react-grab-deck-ui"),f.setAttribute("data-react-grab-measure","toggle"),f.setAttribute("aria-pressed","false");let w=Ze(c);e=()=>{cancelAnimationFrame(i),n?.destroy(),n=null,o=null,r=null,f.setAttribute("aria-pressed","false"),Q(a,!1)};let v=()=>{if(!n)return;o&&!o.isConnected&&(o=null);let p=r?oo(r.x,r.y):null;n.render(p??o,o),i=requestAnimationFrame(v)};f.addEventListener("click",p=>{if(p.stopPropagation(),s&&s.peak>Tr){s=null;return}if(s=null,n){e();return}Se()?.commit(),t.deactivate(),n=no(f),f.setAttribute("aria-pressed","true"),Q(a,!0),v()});let x=p=>{s&&(s.peak=Math.max(s.peak,Math.hypot(p.clientX-s.x,p.clientY-s.y))),n&&(r=_e(p)?null:{x:p.clientX,y:p.clientY})},S=p=>{if(p.composedPath().includes(f)){s={x:p.clientX,y:p.clientY,peak:0};return}if(n){if(_e(p)){e();return}p.preventDefault(),p.stopPropagation()}},d=p=>{!n||_e(p)||(p.preventDefault(),p.stopPropagation(),p.button===0&&(o=oo(p.clientX,p.clientY),r={x:p.clientX,y:p.clientY}))},h=p=>{!n||_e(p)||(p.preventDefault(),p.stopPropagation())},y=p=>{!n||_e(p)||(p.preventDefault(),p.stopPropagation())},b=p=>{n&&(p.code==="Escape"||p.key==="Escape"?(p.preventDefault(),p.stopPropagation(),o?o=null:e()):p.key==="Tab"&&e())},T=p=>{p.relatedTarget||(r=null)},k=()=>{s=null};window.addEventListener("pointermove",x,!0),window.addEventListener("pointerdown",S,!0),window.addEventListener("click",d,!0),window.addEventListener("auxclick",d,!0),window.addEventListener("dblclick",d,!0),window.addEventListener("contextmenu",h,!0),window.addEventListener("pointerup",y,!0),window.addEventListener("keydown",b,!0),window.addEventListener("mouseout",T),window.addEventListener("blur",k),window.addEventListener("pointercancel",k);let I=0,L=()=>{I+=1,I===wr&&console.warn("[react-grab-text] measure found no toolbar anchor after 10s \u2014 host toolbar markup may have changed");let p=document.querySelector("[data-react-grab]")?.shadowRoot,D=p?.querySelectorAll("[data-react-grab-toolbar-action]"),l=(p?.querySelector('[data-react-grab-toolbar-action="text"]')??(D?.length?D[D.length-1]:null))?.parentElement;l?.parentElement&&c.nextElementSibling!==l&&l.before(c),l&&w.attach(l),n&&!c.isConnected&&e(),l&&(I=0)};L();let O=window.setInterval(L,Ar);return{cleanup:()=>{e(),window.clearInterval(O),w.destroy(),window.removeEventListener("pointermove",x,!0),window.removeEventListener("pointerdown",S,!0),window.removeEventListener("click",d,!0),window.removeEventListener("auxclick",d,!0),window.removeEventListener("dblclick",d,!0),window.removeEventListener("contextmenu",h,!0),window.removeEventListener("pointerup",y,!0),window.removeEventListener("keydown",b,!0),window.removeEventListener("mouseout",T),window.removeEventListener("blur",k),window.removeEventListener("pointercancel",k),c.remove()}}}}};var Sr=()=>window.__REACT_GRAB__,so=e=>{let t=Sr();if(!t||typeof t.registerPlugin!="function")return!1;try{t.registerPlugin(e())}catch(n){console.error("[react-grab-text] Failed to register plugin:",n)}return!0},Lt=e=>{if(typeof window>"u"||so(e))return;let t=()=>{so(e)};window.addEventListener("react-grab:init",t,{once:!0})},ao=()=>{Lt(Jn)},co=()=>{Lt(Pn)},lo=()=>{Lt(io)};ao();co();lo();})();
