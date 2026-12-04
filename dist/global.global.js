"use strict";var ReactGrabText=(()=>{var Vt="text",Ft="text",Wt="Text";var ie="data-react-grab-text-editing",J="data-react-grab-text-flash",oe="data-react-grab-text-ui",j="data-react-grab-ignore",K="data-react-grab-ignore-events",xe="data-react-grab-input";var Kt=new Set(["INPUT","TEXTAREA","SELECT","OPTION","IMG","VIDEO","AUDIO","CANVAS","IFRAME","SCRIPT","STYLE","HTML","BODY"]),jt="deck",Q="data-react-grab-deck-ui",lt="react-grab-deck",dt="react-grab-deck-mode",re=50,Xt=`
--
`,Zt=1600,zt=5;var ut="http://www.w3.org/2000/svg",qt=window.matchMedia("(prefers-reduced-motion: reduce)").matches,Yt={back:"M5.566 4.657A4.505 4.505 0 0 1 6.75 4.5h10.5c.41 0 .806.055 1.183.157A3 3 0 0 0 15.75 3h-7.5a3 3 0 0 0-2.684 1.657Z",mid:"M5.25 7.5c-.41 0-.806.055-1.184.157A3 3 0 0 1 6.75 6h10.5a3 3 0 0 1 2.683 1.657A4.505 4.505 0 0 0 18.75 7.5H5.25Z",front:"M2.25 12a3 3 0 0 1 3-3h13.5a3 3 0 0 1 3 3v6a3 3 0 0 1-3 3H5.25a3 3 0 0 1-3-3v-6Z"},Jt={opacity:0,tx:0,ty:3,scale:.94,delayMs:0},go={back:{collapsed:Jt,expanded:{opacity:.55,tx:.75,ty:-6,scale:.84,delayMs:0}},mid:{collapsed:Jt,expanded:{opacity:.8,tx:.35,ty:-3,scale:.92,delayMs:35}},front:{collapsed:{opacity:1,tx:0,ty:0,scale:1,delayMs:0},expanded:{opacity:1,tx:0,ty:0,scale:1,delayMs:70}}},ho=(e,t,n)=>{let o=qt?"":` ${t.delayMs}ms`;e.style.transition=qt?"none":`opacity 200ms cubic-bezier(0.32, 0.72, 0, 1)${o}, transform 300ms cubic-bezier(0.34, 1.56, 0.64, 1)${o}`,e.style.transformOrigin=n,e.style.opacity=String(t.opacity),e.style.transform=`translate(${t.tx}px, ${t.ty}px) scale(${t.scale})`},Qt=()=>{let e=document.createElementNS(ut,"svg");e.setAttribute("width","14"),e.setAttribute("height","14"),e.setAttribute("viewBox","0 0 24 24"),e.setAttribute("fill","currentColor"),e.setAttribute("aria-hidden","true"),e.style.display="block",e.style.pointerEvents="none",e.style.overflow="visible";let t=Object.keys(Yt).map(i=>{let a=document.createElementNS(ut,"g"),s=document.createElementNS(ut,"path");return s.setAttribute("d",Yt[i]),a.append(s),e.append(a),{key:i,group:a}}),n=!1,o=!1,r=()=>{let i=n||o;for(let{key:a,group:s}of t){let c=go[a];ho(s,i?c.expanded:c.collapsed,"12px 16px")}};return r(),{svg:e,setActive:i=>{n=i,i&&(o=!1),r()},setPreview:i=>{n||(o=i,r())}}};var en="http://www.w3.org/2000/svg",bo=()=>{let e=document.createElementNS(en,"svg");return e.setAttribute("width","14"),e.setAttribute("height","14"),e.setAttribute("viewBox","0 0 24 24"),e.setAttribute("fill","currentColor"),e.setAttribute("aria-hidden","true"),e.style.display="block",e.style.pointerEvents="none",e},tn=e=>{let t=bo();for(let{d:n,fillRule:o,clipRule:r}of[e].flat()){let i=document.createElementNS(en,"path");i.setAttribute("d",n),o&&i.setAttribute("fill-rule",o),r&&i.setAttribute("clip-rule",r),t.append(i)}return t};var Eo=()=>tn({d:"M5.625 3.75a2.625 2.625 0 1 0 0 5.25h12.75a2.625 2.625 0 0 0 0-5.25H5.625ZM3.75 11.25a.75.75 0 0 0 0 1.5h16.5a.75.75 0 0 0 0-1.5H3.75ZM3 15.75a.75.75 0 0 1 .75-.75h16.5a.75.75 0 0 1 0 1.5H3.75a.75.75 0 0 1-.75-.75ZM3.75 18.75a.75.75 0 0 0 0 1.5h16.5a.75.75 0 0 0 0-1.5H3.75Z"});var nn=Eo;var on=()=>tn({d:"M20.285 6.709a1 1 0 0 1 .006 1.414l-9.2 9.25a1 1 0 0 1-1.435.01L3.71 12.09a1 1 0 0 1 1.414-1.414l5.2 5.2 8.49-8.54a1 1 0 0 1 1.471.373z",fillRule:"evenodd",clipRule:"evenodd"});var pt="group contain-layout flex items-center justify-center cursor-pointer interactive-scale a11y-hitbox",mt="relative contain-layout flex items-center justify-center shrink-0",rn="relative overflow-visible flex items-center shrink-0",sn=4,vo="text-[var(--rg-text-primary)]",xo="text-[var(--rg-text-secondary)] group-hover:text-[var(--rg-text-primary)] transition-[color] duration-150 ease-drawer";var ft=e=>{e.setAttribute(j,"true"),e.setAttribute(K,"true")},ee=(e,t)=>{e.setAttribute("class",t?vo:xo)};var Be=(e,t,n,o=!1)=>{let r=document.createElement("div");r.className=mt;let i=document.createElement("button");return i.type="button",i.setAttribute(Q,e),i.className=pt,i.setAttribute("aria-label",t),i.title=t,ft(i),ee(n,o),i.append(n),r.append(i),{wrapper:r,button:i}};var gt="data-react-grab-deck-face",ht="opacity 160ms ease, transform 220ms cubic-bezier(0.34, 1.56, 0.64, 1)",yo=e=>({opacity:e?"1":"0",transform:e?"scale(1)":"scale(0.82)"}),an=()=>{let e=document.createElement("div");e.className=mt;let t=document.createElement("button");t.type="button",t.setAttribute(Q,"mode-toggle"),t.className=`${pt} relative`,t.setAttribute("aria-live","polite"),t.setAttribute("aria-pressed","false"),ft(t);let n=document.createElement("span");Object.assign(n.style,{position:"relative",display:"block",width:"14px",height:"14px",overflow:"visible"});let o=document.createElement("span");o.setAttribute(gt,"stack"),Object.assign(o.style,{position:"absolute",inset:"0",display:"flex",alignItems:"center",justifyContent:"center",transition:ht,pointerEvents:"none",overflow:"visible"});let r=Qt(),i=r.svg;o.append(i);let a=document.createElement("span");a.setAttribute(gt,"count"),Object.assign(a.style,{position:"absolute",inset:"0",display:"flex",alignItems:"center",justifyContent:"center",transition:ht,pointerEvents:"none",fontSize:"13px",lineHeight:"14px",letterSpacing:"-0.02em",fontVariantNumeric:"tabular-nums"});let s=document.createElement("span");s.setAttribute(gt,"check"),Object.assign(s.style,{position:"absolute",inset:"0",display:"flex",alignItems:"center",justifyContent:"center",transition:ht,pointerEvents:"none"});let c=on();s.append(c),n.append(o,a,s),t.append(n),e.append(t);let m=!1,w="stack",A=(l,S=0)=>{w=l,l==="count"&&(a.textContent=String(S));for(let[f,h]of[["stack",o],["count",a],["check",s]])Object.assign(h.style,yo(f===l));ee(i,m&&l==="stack"),ee(c,l==="check"),l!=="stack"&&r.setPreview(!1),l==="count"&&(a.className="text-[var(--rg-text-primary)] font-variant-numeric tabular-nums transition-[color] duration-150 ease-drawer")},E=l=>{m=l,t.setAttribute("aria-pressed",l?"true":"false"),r.setActive(l),l||r.setPreview(!1),w==="stack"&&ee(i,l)},k=()=>{if(w!=="stack"||m){r.setPreview(!1);return}r.setPreview(t.matches(":hover"))};return t.addEventListener("pointerenter",k),t.addEventListener("pointerleave",()=>r.setPreview(!1)),t.addEventListener("focus",k),t.addEventListener("blur",()=>r.setPreview(!1)),A("stack"),{wrapper:e,button:t,setFace:A,setBatchActive:E}};var G=[],bt=new Set,cn=!1,Ao=e=>typeof e=="object"&&e!==null&&typeof e.id=="string"&&typeof e.content=="string",me=()=>{if(!cn){cn=!0;try{let e=window.sessionStorage.getItem(lt);if(!e)return;let t=JSON.parse(e);Array.isArray(t)&&(G=t.filter(Ao).slice(-re))}catch{}}},wo=()=>{try{window.sessionStorage.setItem(lt,JSON.stringify(G))}catch{}},Ne=()=>{wo();let e=se();for(let t of bt)t(e);window.dispatchEvent(new CustomEvent("react-grab-deck:change",{detail:{items:e}}))},To=()=>typeof crypto<"u"&&"randomUUID"in crypto?crypto.randomUUID():`${Date.now()}-${Math.random().toString(36).slice(2)}`,se=()=>(me(),[...G]),ln=e=>{me();let t=e.trim();if(!t)return null;let n={id:To(),content:t};return G.length>=re&&console.warn(`[react-grab-text] deck full (${re}) \u2014 dropping the oldest grab to queue this one`),G=[...G,n].slice(-re),Ne(),n},ye=e=>{me();let t=new Set(e),n=G.filter(o=>!t.has(o.id));n.length!==G.length&&(G=n,Ne())},dn=(e,t)=>{me();let n=t.trim();if(!n){ye([e]);return}let o=G.findIndex(r=>r.id===e);o!==-1&&G[o].content!==n&&(G=G.map(r=>r.id===e?{...r,content:n}:r),Ne())},un=()=>{me(),G.length!==0&&(G=[],Ne())},He=e=>(me(),bt.add(e),e(se()),()=>{bt.delete(e)});var ko=e=>{let t=e.indexOf("```");if(t===-1)return{comment:null,body:e.trim()};let n=e.slice(0,t).trim()||null,o=e.slice(t+3),r=o.lastIndexOf("```"),i=r===-1?o.trim():o.slice(0,r).replace(/^\n/,"").trim();return{comment:n,body:i}},pn=e=>{let{comment:t,body:n}=ko(e);return{comment:t,body:n.trim()}};var hn=3,Ae="\u2026",So=/<([a-z][\w-]*)\b[^>]*>/i,Io=/(?:^|\s)in ([A-Z][\w$.]*)(?= \(at |\]|$)/m,_o=e=>e.replace(/&lt;/g,"<").replace(/&gt;/g,">").replace(/&quot;/g,'"').replace(/&amp;/g,"&"),mn=(e,t)=>{let n=e.match(new RegExp(`^${t}:\\n"""\\n([\\s\\S]*?)\\n"""$`,"m"));if(n)return n[1];let o=e.match(new RegExp(`^${t}: "(.*)"$`,"m"));return o?o[1]:null},fn=e=>e.match(/\s+|[\p{L}\p{N}\p{M}'’_-]+|[^\s\p{L}\p{N}\p{M}]/gu)??[],bn=e=>/[\p{L}\p{N}]/u.test(e),Oe=(e,t)=>{let n=t?[...e].reverse():e,o=[],r=0;for(let s of n){if(bn(s)){if(r===hn)break;r+=1}o.push(s)}let i=o.length<e.length,a=(t?o.reverse():o).join("");return i?t?`${Ae}${a.trimStart()}`:`${a.trimEnd()}${Ae}`:a},Ro=4e4,Co=(e,t)=>{if(e.length*t.length>Ro)return[{kind:"removed",tokens:e},{kind:"added",tokens:t}];let n=Array.from({length:e.length+1},()=>new Uint16Array(t.length+1));for(let s=e.length-1;s>=0;s-=1)for(let c=t.length-1;c>=0;c-=1)n[s][c]=e[s]===t[c]?n[s+1][c+1]+1:Math.max(n[s+1][c],n[s][c+1]);let o=[],r=(s,c)=>{let m=o[o.length-1];m?.kind===s?m.tokens.push(c):o.push({kind:s,tokens:[c]})},i=0,a=0;for(;i<e.length&&a<t.length;)e[i]===t[a]?(r("same",e[i]),i+=1,a+=1):n[i+1][a]>=n[i][a+1]?(r("removed",e[i]),i+=1):(r("added",t[a]),a+=1);for(;i<e.length;)r("removed",e[i++]);for(;a<t.length;)r("added",t[a++]);return o},Lo=e=>e.filter(bn).length,Mo=(e,t)=>{let n=Co(fn(e),fn(t)),o=[],r=a=>{if(!a)return;let s=o[o.length-1];s?.kind==="same"?s.text+=a:o.push({kind:"same",text:a})},i=(a,s)=>{let c=s.trim();if(!c){a==="added"&&r(s);return}let[,m="",w=""]=s.match(/^(\s*)[\s\S]*?(\s*)$/)??[];r(m);let A=o[o.length-1];!m&&A&&A.kind!=="same"&&r(" "),o.push({kind:a,text:c}),r(w)};for(let[a,s]of n.entries()){if(s.kind!=="same"){i(s.kind,s.tokens.join(""));continue}if(a===0)r(Oe(s.tokens,!0));else if(a===n.length-1)r(Oe(s.tokens,!1));else if(Lo(s.tokens)>hn*2){let c=Oe(s.tokens,!1),m=Oe(s.tokens,!0);r(`${c.slice(0,-Ae.length)} ${Ae} ${m.slice(Ae.length)}`)}else r(s.tokens.join(""))}return o},gn=e=>{let t=e.match(So);if(!t||t.index===void 0)return{element:null,text:null,component:null};let n=e.slice(t.index),o=n.match(Io),r=o?.index===void 0?n:n.slice(0,o.index),i=_o(r.replace(/<[^>]*>/g," ").replace(/[\[\]`]/g,"")).replace(/\s+/g," ").trim();return{element:t[1].toLowerCase(),text:i||null,component:o?.[1]??null}},Po=e=>e.split(`
`).map(t=>t.trim()).find(t=>t&&!/^`{3,}$/.test(t))??"",En=e=>{let t=mn(e,"BEFORE"),n=mn(e,"AFTER");if(t!==null&&n!==null){let{element:s,component:c}=gn(e);return{kind:"text",parts:Mo(t,n),element:s,component:c}}let{comment:o,body:r}=pn(e),i=gn(r),a={element:i.element,component:i.component};return o?{kind:"comment",parts:[{kind:"same",text:o}],...a}:i.element?{kind:"grab",parts:[{kind:"same",text:i.text??`<${i.element}>`}],...a}:{kind:"note",parts:[{kind:"same",text:Po(r)}],...a}},vn={text:"Text edit",comment:"Comment",grab:"Grab",note:"Note"};var $o="[data-react-grab]",Do=["--rg-panel-bg","--rg-text-primary","--rg-text-primary-85","--rg-text-secondary","--rg-border-subtle","--rg-border-button","--rg-surface-hover","--rg-surface-active","--rg-submit-bg","--rg-submit-fg","--rg-shadow","--rg-error-text"],p={panelBg:"var(--rg-panel-bg, #161616)",text:"var(--rg-text-primary, #ffffff)",text85:"var(--rg-text-primary-85, #ffffffd9)",textMuted:"var(--rg-text-secondary, #a7a7a7)",borderSubtle:"var(--rg-border-subtle, #ffffff1a)",borderButton:"var(--rg-border-button, #ffffff33)",surfaceHover:"var(--rg-surface-hover, #ffffff1a)",surfaceActive:"var(--rg-surface-active, #ffffff26)",submitBg:"var(--rg-submit-bg, #ffffff)",submitFg:"var(--rg-submit-fg, #161616)",shadow:"var(--rg-shadow, 0 2px 8px #00000014)",errorText:"var(--rg-error-text, #f87171)",font:"Geist, ui-sans-serif, system-ui, sans-serif",easeDrawer:"cubic-bezier(0.32, 0.72, 0, 1)",easeSpring:"cubic-bezier(0.34, 1.56, 0.64, 1)"},Ge=e=>{let t=document.querySelector($o);if(!t)return;let n=getComputedStyle(t);for(let o of Do){let r=n.getPropertyValue(o).trim();r&&e.style.setProperty(o,r)}};var Ue="data-deck-item-id",xn="react-grab-deck-panel-styles",Fe="http://www.w3.org/2000/svg",b=e=>`[${Q}="${e}"]`,g=b("panel"),Bo=320,yn=220,We=120,Et=75,No=`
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
  background: ${p.panelBg};
  color: ${p.text};
  filter: drop-shadow(${p.shadow});
  font: 500 13px/16px ${p.font};
  letter-spacing: normal;
  text-align: left;
  -webkit-font-smoothing: antialiased;
  font-synthesis: none;
  z-index: 2147483645;
  opacity: 0;
  transform: scale(0.92);
  pointer-events: none;
  transition: opacity ${We}ms ${p.easeDrawer}, transform ${We}ms ${p.easeDrawer};
}
${g}[data-state="open"] {
  opacity: 1;
  transform: none;
  pointer-events: auto;
  transition: opacity ${yn}ms ${p.easeSpring}, transform ${yn}ms ${p.easeSpring};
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
  outline: 1px solid ${p.borderButton};
  outline-offset: 1px;
}

${g} ${b("panel-header")} {
  display: flex;
  flex: none;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  height: 28px;
  padding: 0 4px 0 8px;
}
${g} ${b("panel-title")} { display: flex; align-items: baseline; gap: 4px; min-width: 0; }
${g} ${b("panel-count")} { color: ${p.textMuted}; font-variant-numeric: tabular-nums; }
${g} ${b("clear-all")},
${g} ${b("panel-back")} {
  height: 20px;
  padding: 0 6px;
  border-radius: 6px;
  color: ${p.textMuted};
  transition: color 150ms ease-out, background-color 150ms ease-out;
}
${g} ${b("panel-back")} { gap: 2px; margin-left: -4px; padding: 0 6px 0 2px; color: ${p.text}; }
${g} ${b("clear-all")}:hover,
${g} ${b("panel-back")}:hover { color: ${p.text}; background: ${p.surfaceHover}; }
${g} ${b("panel-position")} {
  padding-right: 4px;
  color: ${p.textMuted};
  font-variant-numeric: tabular-nums;
}

${g} ${b("panel-list")} {
  position: relative;
  flex: 1;
  min-height: 0;
  overflow-y: auto;
  overscroll-behavior: contain;
  border-top: 0.5px solid ${p.borderSubtle};
  scrollbar-width: thin;
  scrollbar-color: ${p.borderButton} transparent;
}
${g} ${b("panel-highlight")} {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 0;
  background: ${p.surfaceHover};
  opacity: 0;
  pointer-events: none;
  transition: top ${Et}ms ease-out, height ${Et}ms ease-out, opacity ${Et}ms ease-out;
}
${g} ${b("panel-item")} {
  position: relative;
  display: flex;
  align-items: flex-start;
  gap: 8px;
  padding: 6px 6px 6px 8px;
}
${g} ${b("panel-index")} {
  flex: none;
  min-width: 12px;
  color: ${p.textMuted};
  line-height: 16px;
  font-variant-numeric: tabular-nums;
  text-align: right;
}
${g} ${b("panel-summary")} {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  align-items: stretch;
  gap: 2px;
  text-align: left;
  cursor: pointer;
}
${g} ${b("panel-summary")}::after {
  content: "";
  position: absolute;
  inset: 0;
}
${g} ${b("panel-summary")}:focus-visible { outline: none; }
${g} ${b("panel-item")}:has(${b("panel-summary")}:focus-visible) {
  box-shadow: inset 0 0 0 1px ${p.borderButton};
}
${g} ${b("panel-summary-text")} {
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 2;
  overflow: hidden;
  color: ${p.text85};
  font-weight: 400;
  overflow-wrap: anywhere;
}
${g} ${b("panel-summary-text")}[data-kind="text"] { color: ${p.textMuted}; }
${g} ${b("panel-summary-text")} del {
  color: ${p.textMuted};
  text-decoration: line-through;
  text-decoration-color: ${p.textMuted};
}
${g} ${b("panel-summary-text")} ins {
  color: ${p.text};
  font-weight: 500;
  text-decoration: none;
}
${g} ${b("panel-meta")} {
  overflow: hidden;
  color: ${p.textMuted};
  font-size: 12px;
  line-height: 16px;
  white-space: nowrap;
  text-overflow: ellipsis;
}
${g} ${b("panel-preview")} {
  flex: 1;
  min-width: 0;
  min-height: 16px;
  margin: 0;
  padding: 0;
  border: 0;
  border-radius: 0;
  background: transparent;
  color: ${p.text};
  font: 400 13px/16px ${p.font};
  resize: none;
  outline: none;
  overflow: hidden;
  overflow-wrap: anywhere;
}
${g}[data-editing] ${b("panel-item")}:not([data-editing]) { display: none; }
${g} ${b("delete-item")} {
  position: relative;
  z-index: 1;
  flex: none;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 16px;
  height: 16px;
  border-radius: 4px;
  color: ${p.textMuted};
  opacity: 0;
  transition: opacity 150ms ease-out, color 150ms ease-out, background-color 150ms ease-out;
}
${g} ${b("panel-item")}:hover ${b("delete-item")},
${g} ${b("panel-item")}:focus-within ${b("delete-item")} { opacity: 1; }
${g} ${b("delete-item")}:hover { color: ${p.text}; background: ${p.surfaceActive}; }

${g} ${b("panel-footer")} {
  display: flex;
  flex: none;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 6px 6px 6px 8px;
  border-top: 0.5px solid ${p.borderSubtle};
}
${g} ${b("panel-mode-toggle")} {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  height: 24px;
  color: ${p.textMuted};
  transition: color 150ms ease-out;
}
${g} ${b("panel-mode-toggle")}:hover,
${g} ${b("panel-mode-toggle")}[aria-pressed="true"] { color: ${p.text}; }
${g} ${b("panel-switch")} {
  position: relative;
  width: 22px;
  height: 12px;
  border-radius: 9999px;
  background: ${p.surfaceActive};
  transition: background-color 200ms ${p.easeDrawer};
}
${g} ${b("panel-switch")}::after {
  content: "";
  position: absolute;
  top: 2px;
  left: 2px;
  width: 8px;
  height: 8px;
  border-radius: 9999px;
  background: ${p.textMuted};
  transition: transform 200ms ${p.easeDrawer}, background-color 200ms ${p.easeDrawer};
}
${g} [aria-pressed="true"] ${b("panel-switch")} { background: ${p.text}; }
${g} [aria-pressed="true"] ${b("panel-switch")}::after { transform: translateX(10px); background: ${p.panelBg}; }
${g} ${b("copy-all")} {
  height: 28px;
  padding: 0 12px;
  font-variant-numeric: tabular-nums;
  border-radius: 9999px;
  background: ${p.submitBg};
  color: ${p.submitFg};
  transition: transform 400ms ${p.easeSpring};
}
${g} ${b("copy-all")}:active {
  transform: scale(0.97);
  transition: transform 60ms cubic-bezier(0, 0, 0.2, 1);
}
@media (prefers-reduced-motion: reduce) {
  ${g}, ${g} *, ${g} *::after { transition: none !important; animation: none !important; }
}
`,Ho=()=>{if(document.getElementById(xn))return;let e=document.createElement("style");e.id=xn,e.setAttribute(j,"true"),e.textContent=No,document.head.appendChild(e)},Ke=e=>{e.setAttribute(j,"true"),e.setAttribute(K,"true")},N=(e,t)=>{let n=document.createElement(e);return n.setAttribute(Q,t),n},we=(e,t)=>{let n=N("button",e);return n.type="button",n.title=t,n.setAttribute("aria-label",t),Ke(n),n},Oo=()=>{let e=document.createElementNS(Fe,"svg");e.setAttribute("viewBox","0 0 24 24"),e.setAttribute("width","10"),e.setAttribute("height","10"),e.setAttribute("aria-hidden","true");let t=document.createElementNS(Fe,"path");return t.setAttribute("d","M6 6l12 12M18 6L6 18"),t.setAttribute("fill","none"),t.setAttribute("stroke","currentColor"),t.setAttribute("stroke-width","2.5"),t.setAttribute("stroke-linecap","round"),e.append(t),e},Go=()=>{let e=document.createElementNS(Fe,"svg");e.setAttribute("viewBox","0 0 24 24"),e.setAttribute("width","14"),e.setAttribute("height","14"),e.setAttribute("aria-hidden","true");let t=document.createElementNS(Fe,"path");return t.setAttribute("d","M15 18l-6-6 6-6"),t.setAttribute("fill","none"),t.setAttribute("stroke","currentColor"),t.setAttribute("stroke-width","2"),t.setAttribute("stroke-linecap","round"),t.setAttribute("stroke-linejoin","round"),e.append(t),e},Uo=()=>{Ho();let e=N("div","panel");return Ke(e),e.style.display="none",e},An=e=>{e.style.height="auto",e.style.height=`${e.scrollHeight}px`},vt=(e,t,n)=>{let o=En(n);e.setAttribute("data-kind",o.kind),e.replaceChildren(...o.parts.map(r=>{if(r.kind==="same")return document.createTextNode(r.text);let i=document.createElement(r.kind==="removed"?"del":"ins");return i.textContent=r.text,i})),t.textContent=[vn[o.kind],o.element?`<${o.element}>`:null,o.component].filter(Boolean).join(" \xB7 ")},wn=e=>{e.addEventListener("mousedown",t=>t.stopPropagation()),e.addEventListener("pointerdown",t=>t.stopPropagation())},Ve=(e,t)=>{e.addEventListener("mousedown",n=>{t()&&n.preventDefault()})},Vo=(e,t,n)=>{let o=e.content,r=null,i=N("article","panel-item");i.setAttribute(Ue,e.id);let a=N("span","panel-index");a.setAttribute("data-deck-item-index","true");let s=N("button","panel-summary");s.type="button",s.title="Edit this item",s.setAttribute("aria-expanded","false"),Ke(s),wn(s);let c=N("span","panel-summary-text"),m=N("span","panel-meta");s.append(c,m);let w=we("delete-item","Remove from deck");w.append(Oo()),w.setAttribute(Ue,e.id),Ve(w,()=>r!==null),w.addEventListener("click",f=>{f.stopPropagation(),A({save:!1}),t.onRemoveItem(e.id)});let A=({save:f})=>{let h=r;if(!h)return;r=null;let x=h.value;if(h.remove(),s.hidden=!1,s.setAttribute("aria-expanded","false"),i.removeAttribute("data-editing"),n.onEditEnd(i),!!f){if(!x.trim()){t.onRemoveItem(e.id);return}o=x.trim(),vt(c,m,o),t.onUpdateItem(e.id,x)}},E=()=>A({save:!0}),k=()=>{let f=r;E(),f&&i.isConnected&&s.focus({preventScroll:!0})},l=()=>{r||(r=N("textarea","panel-preview"),r.value=o,r.rows=1,r.spellcheck=!1,r.setAttribute(Ue,e.id),r.setAttribute("aria-label","Deck item"),Ke(r),wn(r),r.addEventListener("input",()=>{r&&An(r)}),r.addEventListener("blur",E),r.addEventListener("keydown",f=>{f.stopPropagation(),f.key==="Escape"&&(f.preventDefault(),k())}),s.hidden=!0,s.setAttribute("aria-expanded","true"),i.setAttribute("data-editing",""),n.onEditStart(i),s.after(r),An(r),r.focus({preventScroll:!0}),r.setSelectionRange(0,0),i.scrollIntoView({block:"nearest"}))};s.addEventListener("click",f=>{f.stopPropagation(),l()}),i.append(a,s,w);let S=f=>{r||f===o||(o=f,vt(c,m,o))};return vt(c,m,o),{row:i,setIndex:f=>{a.textContent=String(f+1)},setContent:S,field:()=>r,close:k,commit:E}},Fo=e=>{let t=N("div","panel-highlight");t.setAttribute("aria-hidden","true");let n=null,o=c=>{t.style.top=`${c.offsetTop}px`,t.style.height=`${c.offsetHeight}px`},r=c=>{if(c.hasAttribute("data-editing")){i();return}let m=n===null;n=c,m?(t.style.transitionProperty="opacity",o(c),t.offsetHeight,t.style.transitionProperty=""):o(c),t.style.opacity="1"},i=()=>{n=null,t.style.opacity="0"},a=()=>{n?.isConnected?o(n):n&&i()},s=c=>c instanceof Element?c.closest(b("panel-item")):null;return e.addEventListener("pointerover",c=>{let m=s(c.target);m&&m!==n&&r(m)}),e.addEventListener("pointerleave",i),e.addEventListener("focusin",c=>{let m=s(c.target);m&&r(m)}),e.addEventListener("focusout",c=>{s(c.relatedTarget)||i()}),{element:t,hide:i,refresh:a}},Tn=()=>{let e=Uo(),t=N("div","panel-header"),n=N("div","panel-title"),o=document.createElement("span");o.textContent="Deck";let r=N("span","panel-count");n.append(o,r);let i=we("clear-all","Clear all deck items");i.textContent="Clear";let a=we("panel-back","Back to all items");a.title="Back to all items (Esc)";let s=document.createElement("span");s.textContent="All items",a.append(Go(),s),a.hidden=!0;let c=N("span","panel-position");c.hidden=!0,t.append(a,n,c,i);let m=N("div","panel-list"),w=Fo(m),A=N("div","panel-rows");m.append(w.element,A);let E=N("div","panel-footer"),k=we("panel-mode-toggle","Turn batch mode off"),l=document.createElement("span");l.textContent="Batch";let S=N("span","panel-switch");S.setAttribute("aria-hidden","true"),k.append(l,S);let f=we("copy-all","Copy all deck items");f.textContent="Copy all",E.append(k,f),e.append(t,m,E);let h=null,x=new Map,T=null,_=()=>{let v=T!==null;if(a.hidden=!v,n.hidden=v,i.hidden=v,c.hidden=!v,v){let C=Array.prototype.indexOf.call(A.children,T);c.textContent=`${C+1} of ${A.children.length}`}},M={onEditStart:v=>{T=v,e.setAttribute("data-editing",""),w.hide(),_()},onEditEnd:v=>{T===v&&(T=null,e.removeAttribute("data-editing"),_())}},U=()=>{let v=T?.getAttribute(Ue);return v?x.get(v):void 0},u=()=>T!==null;Ve(a,u),Ve(k,u),Ve(f,u),a.addEventListener("click",v=>{v.stopPropagation(),U()?.close()}),k.addEventListener("click",v=>{v.stopPropagation();let C=U();C?.commit(),C&&k.focus({preventScroll:!0}),h?.onToggleMode()}),i.addEventListener("click",v=>{v.stopPropagation(),h?.onClearAll()}),f.addEventListener("click",v=>{v.stopPropagation(),U()?.commit(),h?.onCopyAll()});let D=v=>{k.title=v?"Batch mode on: grabs queue in the deck":"Batch mode off: grabs copy to the clipboard only",k.setAttribute("aria-label",v?"Turn batch mode off":"Turn batch mode on"),k.setAttribute("aria-pressed",String(v))};return D(!0),{panel:e,hasFocusedField:()=>A.contains(document.activeElement)&&document.activeElement instanceof HTMLTextAreaElement&&document.activeElement.matches(`textarea${b("panel-preview")}`),setBatchActive:D,sync:(v,C)=>{if(v.length===0){A.replaceChildren(),x.clear(),T=null,e.removeAttribute("data-editing"),_(),w.hide();return}h=C,Ge(e);let L=v.length===1?"item":"items";r.textContent=`${v.length} ${L}`,f.textContent=`Copy ${v.length} ${L}`,f.setAttribute("aria-label",`Copy all ${v.length} deck ${L}`),f.title=`Copy all ${v.length} deck ${L}`;let W=new Set(v.map(P=>P.id));for(let[P,B]of x)W.has(P)||B.field()===document.activeElement||(B.row.remove(),x.delete(P));let H=[];for(let[P,B]of v.entries()){let V=x.get(B.id);V?V.setContent(B.content):(V=Vo(B,C,M),x.set(B.id,V)),V.setIndex(P),H.push(V.row)}for(let[P,B]of H.entries())A.children[P]!==B&&A.insertBefore(B,A.children[P]??null);for(;A.children.length>H.length;)A.lastElementChild?.remove();_(),w.refresh(),e.style.display="flex"}}};var ae="batch",xt=new Set,kn=!1,Wo=e=>e==="single"||e==="batch",yt=()=>{if(!kn){kn=!0;try{let e=window.sessionStorage.getItem(dt);Wo(e)&&(ae=e)}catch{}}},Ko=()=>{try{window.sessionStorage.setItem(dt,ae)}catch{}},jo=()=>{Ko();for(let e of xt)e(ae)},Sn=()=>(yt(),ae),At=()=>Sn()==="batch",Xo=e=>{yt(),ae!==e&&(ae=e,jo())},wt=()=>(Xo(At()?"single":"batch"),Sn()),In=e=>(yt(),xt.add(e),e(ae),()=>{xt.delete(e)});var je=16,kt=8,_n=12,Te=28,Rn=125,zo="http://www.w3.org/2000/svg",qo="M2 12C2 6.47715 6.47715 2 12 2C17.5228 2 22 6.47715 22 12C22 17.5228 17.5228 22 12 22C6.47715 22 2 17.5228 2 12ZM17.7071 10.7071C18.0976 10.3166 18.0976 9.68342 17.7071 9.29289C17.3166 8.90237 16.6834 8.90237 16.2929 9.29289L11 14.5858L8.70711 12.2929C8.31658 11.9024 7.68342 11.9024 7.29289 12.2929C6.90237 12.6834 6.90237 13.3166 7.29289 13.7071L10.2929 16.7071C10.6834 17.0976 11.3166 17.0976 11.7071 16.7071L17.7071 10.7071Z",fe=(e,t)=>{let n=document.createElementNS(zo,e);for(let[o,r]of Object.entries(t))n.setAttribute(o,r);return n},Tt=(e,t)=>{let n=fe("svg",{viewBox:"0 0 24 24",width:"14",height:"14","aria-hidden":"true"});if(n.style.flexShrink="0",n.style.color=t,e==="check")return n.append(fe("path",{fill:"currentColor","fill-rule":"evenodd","clip-rule":"evenodd",d:qo})),n;n.append(fe("circle",{cx:"12",cy:"12",r:"10",fill:"currentColor"}));let o=e==="minus"?"M8 12h8":"M9 9l6 6M15 9l-6 6";return n.append(fe("path",{d:o,fill:"none",stroke:p.panelBg,"stroke-width":"2","stroke-linecap":"round","stroke-linejoin":"round"})),n},Yo=()=>{let e=fe("svg",{width:String(je),height:String(kt),viewBox:`0 0 ${je} ${kt}`,"aria-hidden":"true"});return e.append(fe("path",{fill:p.panelBg,d:"M0 8 L7.2929 0.7071 A1 1 0 0 1 8.7071 0.7071 L16 8 Z"})),Object.assign(e.style,{position:"absolute",display:"block"}),e},Xe=()=>{let e=document.createElement("div");e.setAttribute(j,"true"),e.setAttribute(K,"true"),e.setAttribute(oe,"true"),e.setAttribute("role","status"),e.setAttribute("aria-live","polite"),Ge(e),Object.assign(e.style,{position:"fixed",pointerEvents:"none",top:"0",left:"0",zIndex:String(2147483646),fontFamily:p.font,fontSize:"13px",WebkitFontSmoothing:"antialiased",userSelect:"none",filter:`drop-shadow(${p.shadow})`,visibility:"hidden",opacity:"0",transition:`opacity ${Rn}ms ease-out`});let t=Yo(),n=document.createElement("div");Object.assign(n.style,{display:"flex",alignItems:"center",gap:"4px",boxSizing:"border-box",height:`${Te}px`,padding:"6px 10px 6px 8px",borderRadius:"9999px",background:p.panelBg,whiteSpace:"nowrap"}),e.append(t,n),document.body.appendChild(e);let o=(r,i)=>{let a=document.createElement("span");a.textContent=i,Object.assign(a.style,{color:p.text,fontSize:"13px",lineHeight:"16px",fontWeight:"500"}),n.replaceChildren(r,a)};return{showCopied:(r="Copied")=>{o(Tt("check",p.text85),r)},showNoChange:()=>{o(Tt("minus",p.textMuted),"No text change")},showError:r=>{o(Tt("cross",p.errorText),r)},reposition:r=>{let i=e.getBoundingClientRect().width,a=8,s=r.left+r.width/2,c=r.bottom+_n,m=c+Te<=window.innerHeight-a;m||(c=r.top-_n-Te),c=Math.max(c,a);let w=window.innerWidth-i-a,A=Math.min(Math.max(s-i/2,a),w),E=Te/2+je/2,k=Math.min(Math.max(s-A,E),i-E);Object.assign(t.style,{left:`${k-je/2}px`,top:m?`${1-kt}px`:`${Te-1}px`,transform:m?"none":"rotate(180deg)"}),e.style.top=`${c}px`,e.style.left=`${A}px`,e.style.visibility="visible",requestAnimationFrame(()=>{e.style.opacity="1"})},destroy:()=>{e.style.opacity="0",window.setTimeout(()=>e.remove(),Rn)}}};var Ze=e=>{let t=null,n=null,o=()=>{if(!t||!n)return;let i=getComputedStyle(t);e.style.flexDirection=getComputedStyle(n).flexDirection,e.style.marginRight=i.marginRight,e.style.marginBottom=i.marginBottom},r=new MutationObserver(o);return{attach:i=>{i===t&&i.parentElement===n||(r.disconnect(),t=i,n=i.parentElement,r.observe(i,{attributes:!0,attributeFilter:["class","style"]}),n&&r.observe(n,{attributes:!0,attributeFilter:["class","style"]}),o())},destroy:()=>r.disconnect()}};var ge=e=>{let t=e.closest("[data-react-grab-toolbar-panel]");if(!t)return"bottom";let n=t.getBoundingClientRect();return getComputedStyle(t).flexDirection==="column"?n.left+n.width/2<window.innerWidth/2?"left":"right":n.top+n.height/2<window.innerHeight/2?"top":"bottom"};var Cn="[data-react-grab]",Jo='[data-react-grab-toolbar-action="text"]',Qo=500,er=20,Ln=e=>e?e.parentElement??e:null,tr=()=>{window.dispatchEvent(new MouseEvent("mousedown"))},Mn=e=>{let t=0,n=!1,o=!1,r="idle",i,a=null,s=document.createElement("div");s.setAttribute(Q,"controls"),s.className=rn,Object.assign(s.style,{gap:`${sn}px`});let c=Ze(s),m=an(),w=m.button,A=Be("panel-toggle","Review deck items",nn(),!1),E=A.button;E.setAttribute("aria-expanded","false"),A.wrapper.style.display="none";let k=Tn(),l=k.panel;s.append(m.wrapper,A.wrapper);let S=()=>r==="flash"?"check":t>0?"count":"stack",f=()=>{let y=E.getBoundingClientRect(),z=l.offsetHeight||240,q=10,F=ge(E);if(F==="left"||F==="right"){let ue=E.closest("[data-react-grab-toolbar-panel]").getBoundingClientRect(),pe=l.offsetWidth||420,Ce=F==="left"?ue.right+q:ue.left-q-pe;l.style.left=`${Math.max(12,Math.min(Ce,window.innerWidth-pe-12))}px`;let ve=Math.max(12,Math.min(y.top,window.innerHeight-Math.min(z,360)-12));l.style.top=`${ve}px`,l.style.right="auto",l.style.bottom="auto",l.style.maxHeight=`${Math.min(360,window.innerHeight-24)}px`,l.style.transformOrigin=`${F==="left"?"0":"100%"} ${y.top+y.height/2-ve}px`;return}let Y=y.top-q,de=Y>=Math.min(z,200)||Y>window.innerHeight-y.bottom;de?(l.style.top="auto",l.style.bottom=`${window.innerHeight-y.top+q}px`):(l.style.bottom="auto",l.style.top=`${y.bottom+q}px`);let te=l.offsetWidth||420,ne=y.right-te;ne=Math.max(12,Math.min(ne,window.innerWidth-te-12)),l.style.left=`${ne}px`,l.style.right="auto",l.style.transformOrigin=`${y.left+y.width/2-ne}px ${de?"100%":"0"}`,l.style.maxHeight=de?`${Math.max(160,Math.min(360,Y-8))}px`:`${Math.max(160,Math.min(360,window.innerHeight-y.bottom-q-12))}px`},h,x=()=>{if(o&&t>0){window.clearTimeout(h),h=void 0;let y=!l.isConnected;y&&(l.removeAttribute("data-state"),document.body.append(l)),l.style.display="flex",f(),E.setAttribute("aria-expanded","true"),y&&l.offsetHeight,l.setAttribute("data-state","open");return}let d=document.activeElement;d instanceof HTMLElement&&l.contains(d)&&d.blur(),E.setAttribute("aria-expanded","false"),!(!l.isConnected||h!==void 0)&&(l.removeAttribute("data-state"),h=window.setTimeout(()=>{h=void 0,l.style.display="none",l.remove()},We))},T=()=>r==="flash"?"Deck copied to clipboard":r==="copying"?`Copying ${t} deck items`:t>0?t>=re?`Copy all ${t} deck items \u2014 deck full (${re})`:`Copy all ${t} deck items`:n?"Batch mode on \u2014 grabs queue in the deck":"Batch mode off \u2014 grabs copy to clipboard only",_=()=>{m.setBatchActive(n),k.setBatchActive(n),m.setFace(S(),t);let d=T();w.title=d,w.setAttribute("aria-label",d)},M=()=>{let d=t>0;A.wrapper.style.display=d?"":"none",d||(o=!1);let y=E.querySelector("svg");y&&ee(y,o),E.title=o?"Close deck panel":"Review deck items",E.setAttribute("aria-label",o?"Close deck panel":"Review deck items")},U=d=>{let y=Xe();y.showCopied(`Copied ${d} ${d===1?"item":"items"}`),requestAnimationFrame(()=>y.reposition(w.getBoundingClientRect())),window.setTimeout(()=>y.destroy(),1600)},u=()=>{if(r!=="idle"||t===0)return;let d=t;o=!1,L("copying"),e().then(y=>{y&&(U(d),se().length===0&&L("flash"))}).catch(()=>{}).finally(()=>{r==="copying"&&L("idle")})},D={onCopyAll:u,onClearAll:()=>{un()},onRemoveItem:d=>{ye([d])},onUpdateItem:(d,y)=>{dn(d,y)},onToggleMode:()=>{wt()}},R=d=>{if(d.length===0){k.sync([],D),o=!1,x();return}k.sync(d,D),x(),o&&f()},I=(d=se())=>{_(),M(),R(d)},v=()=>{o&&(o=!1,I())},C=d=>{if(!o)return;let y=d.composedPath();y.includes(l)||y.includes(s)||v()};window.addEventListener("pointerdown",C,!0);let L=d=>{if(r!==d){if(i!==void 0&&(window.clearTimeout(i),i=void 0),r=d,d==="flash"){_(),i=window.setTimeout(()=>{i=void 0,r="idle",I()},Zt);return}I()}},W=d=>{a&&(a.peak=Math.max(a.peak,Math.hypot(d.clientX-a.x,d.clientY-a.y)))},H=()=>{window.removeEventListener("pointermove",W),window.removeEventListener("pointerup",H),window.removeEventListener("pointercancel",H)};w.addEventListener("pointerdown",d=>{a={x:d.clientX,y:d.clientY,peak:0},window.addEventListener("pointermove",W),window.addEventListener("pointerup",H),window.addEventListener("pointercancel",H)}),w.addEventListener("click",()=>{let d=a!==null&&a.peak>zt;if(a=null,!(d||r!=="idle")){if(t>0){u();return}wt()}}),E.addEventListener("click",()=>{t!==0&&(o=!o,o&&tr(),I())});let P=()=>{o&&f()};window.addEventListener("resize",P),window.addEventListener("scroll",P,!0);let B=new ResizeObserver(()=>{let d=ge(E);o&&(d==="left"||d==="right")&&f()});B.observe(l);let V=null,Ee=0,Re=()=>{Ee+=1,Ee===er&&console.warn("[react-grab-text] deck UI found no toolbar anchor after 10s \u2014 host toolbar markup may have changed");let d=document.querySelector(Cn)?.shadowRoot?.querySelector(Cn),y=d?.querySelectorAll("[data-react-grab-toolbar-action]"),z=d?.querySelector(Jo),q=y?.length?y[y.length-1]:null,F=Ln(z)??Ln(q);if(!F?.parentElement)return;c.attach(F);let Y=d?.querySelector(`[${Q}="controls"]`);Y&&Y!==s&&Y.remove(),s.isConnected&&s.previousElementSibling===F&&s.parentElement===F.parentElement||(s.isConnected&&s.remove(),F.insertAdjacentElement("afterend",s));let te=ge(E);te!==V&&(V=te,o&&f()),Ee=0};Re();let X=window.setInterval(Re,Qo),Z=He(d=>{t=d.length,t===0&&(o=!1),t>0&&r==="flash"?L("idle"):I(d)}),le=In(d=>{n=d==="batch",I()});return{update:d=>{t=d,t===0&&(o=!1),t>0&&r==="flash"?L("idle"):I()},destroy:()=>{window.clearInterval(X),c.destroy(),window.removeEventListener("resize",P),window.removeEventListener("scroll",P,!0),B.disconnect(),window.removeEventListener("pointerdown",C,!0),i!==void 0&&window.clearTimeout(i),window.clearTimeout(h),H(),Z(),le(),l.remove(),s.remove()}}};var qe=e=>At()?ln(e):null;var Pn=e=>e.map((t,n)=>`${n+1}.
${t.content}`).join(Xt);var Ye=async e=>{if(navigator.clipboard&&window.isSecureContext)try{return await navigator.clipboard.writeText(e),!0}catch{}let t=document.createElement("textarea");t.value=e,t.setAttribute("readonly",""),t.setAttribute(j,"true"),t.setAttribute(K,"true"),t.setAttribute(oe,"true"),t.style.position="fixed",t.style.top="0",t.style.left="0",t.style.opacity="0";let n=document.activeElement,o=window.getSelection(),r=o&&o.rangeCount>0?o.getRangeAt(0).cloneRange():null;document.body.appendChild(t),t.select();let i=!1;try{i=document.execCommand("copy")}catch{i=!1}return t.remove(),n instanceof HTMLElement&&n.isConnected&&n.focus({preventScroll:!0}),r&&o&&(o.removeAllRanges(),o.addRange(r)),i};var nr=e=>{let t=e.match(/`+/g)?.reduce((o,r)=>Math.max(o,r.length),0)??0,n="`".repeat(Math.max(3,t+1));return n+`
`+e+`
`+n},or=async()=>{let e=se(),t=Pn(e),n=e.length>0&&await Ye(t);n&&ye(e.map(r=>r.id));let o={itemCount:e.length,output:t,didCopy:n};return window.dispatchEvent(new CustomEvent("react-grab-deck:copy",{detail:o})),o},$n=()=>({name:jt,hooks:{transformCopyContent:nr,onCopySuccess:(e,t)=>{qe(t)}},setup:()=>{let e=Mn(async()=>(await or()).didCopy),t=He(n=>e.update(n.length));return{cleanup:()=>{t(),e.destroy()}}}});var Dn=e=>{if(!e.includes("%"))return e;try{return decodeURIComponent(e)}catch{return e}};var rr=(e,t)=>{let n=[t];if(e.componentName&&n.push(`in ${e.componentName}`),e.filePath){let o=e.lineNumber?`:${e.lineNumber}`:"";n.push(`(at ${Dn(e.filePath)}${o})`)}return`[${n.join(" ")}]`},Bn=(e,t,n)=>{let o=n?t:t.trim();return o.includes(`
`)?`${e}:
"""
${o}
"""`:`${e}: "${o}"`},Nn=({source:e,elementPreview:t,before:n,after:o,textTransform:r,preserveWhitespace:i})=>[["Edit this text in the source: make the rendered text read as AFTER instead of BEFORE. Preserve surrounding markup, interpolations, and formatting.",!!r&&r!=="none"?` NOTE: this element renders with CSS text-transform: ${r}; BEFORE/AFTER are shown as rendered \u2014 keep the source string's original casing.`:""].join(""),"",rr(e,t),Bn("BEFORE",n,i),Bn("AFTER",o,i)].join(`
`);var cr=new Set(["contenteditable","spellcheck",ie,J,xe]),lr=e=>e.replace(/&/g,"&amp;").replace(/"/g,"&quot;"),dr=e=>e.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;"),Hn=(e,t)=>{let n=Array.from(e);return n.length<=t?e:`${n.slice(0,t-1).join("")}\u2026`},On=(e,t)=>{let n=e.tagName.toLowerCase(),o=[];for(let s of Array.from(e.attributes)){if(o.length>=4)break;if(cr.has(s.name))continue;let c=Hn(s.value,40);o.push(`${s.name}="${lr(c)}"`)}let r=o.length>0?` ${o.join(" ")}`:"",i=t.trim().split(`
`)[0]??"",a=dr(Hn(i,60));return`<${n}${r}>${a}</${n}>`};var Gn=(e,t)=>{if(typeof document.caretPositionFromPoint=="function"){let n=document.caretPositionFromPoint(e,t);if(!n)return null;try{let o=document.createRange();return o.setStart(n.offsetNode,n.offset),o.collapse(!0),o}catch{return null}}return typeof document.caretRangeFromPoint=="function"?document.caretRangeFromPoint(e,t):null};var Un="react-grab-text-styles",Vn=()=>{if(document.getElementById(Un))return;let e=document.createElement("style");e.id=Un,e.setAttribute(j,"true"),e.setAttribute(oe,"true"),e.textContent=`
[${ie}] {
  outline: 1.5px solid #a855f7 !important;
  outline-offset: 2px !important;
  cursor: text !important;
}
[${J}] {
  outline: 1.5px solid #22c55e !important;
  outline-offset: 2px !important;
  transition: outline-color 0.9s ease 0.5s;
}
[${J}="fading"] {
  outline-color: transparent !important;
}
`,document.head.appendChild(e)};var Je=null,ce=null,Qe=0,et=!1,Se=()=>Je,ur=(e,t)=>{let n=window.getSelection();if(!n)return;if(t){let r=Gn(t.x,t.y);if(r&&e.contains(r.startContainer)){n.removeAllRanges(),n.addRange(r);return}}let o=document.createRange();o.selectNodeContents(e),o.collapse(!1),n.removeAllRanges(),n.addRange(o)},pr=e=>{let t=window.getSelection();!t||!t.anchorNode||e.contains(t.anchorNode)&&t.removeAllRanges()},ke=new WeakMap,Fn=e=>{let t=ke.get(e);t&&(cancelAnimationFrame(t.frame),window.clearTimeout(t.timeout),ke.delete(e))},mr=e=>{Fn(e),e.setAttribute(J,"true");let t=requestAnimationFrame(()=>{let o=requestAnimationFrame(()=>{e.setAttribute(J,"fading")}),r=ke.get(e);r&&(r.frame=o)}),n=window.setTimeout(()=>{e.removeAttribute(J),ke.delete(e)},1600);ke.set(e,{frame:t,timeout:n})},fr=e=>e.key==="Enter"||e.code==="Enter"||e.code==="NumpadEnter",gr=(e,t)=>{let n=e;return t?.().then(o=>{n=o}).catch(()=>{}),()=>n},Wn=e=>{let t=ce;if(!t)return!1;let n=e.composedPath()[0]??e.target;return n instanceof Node&&t.element.contains(n)},Kn=e=>{let t=ce;if(!t||e.isComposing||e.keyCode===229)return;let n=Wn(e);if(e.key==="Escape"){n?(e.preventDefault(),e.stopImmediatePropagation(),t.cancel()):t.commit();return}if(n){if(fr(e)&&!e.shiftKey){e.preventDefault(),e.stopImmediatePropagation(),t.commit();return}if(e.key==="Tab"){e.preventDefault(),e.stopImmediatePropagation(),t.commit();return}e.stopImmediatePropagation()}},tt=e=>{Wn(e)&&e.stopImmediatePropagation()},jn=e=>{let t=ce;if(!t)return;let n=e.composedPath()[0]??e.target;n instanceof Node&&(t.element.contains(n)||t.commit())},Xn=()=>{window.addEventListener("keydown",Kn,{capture:!0}),window.addEventListener("keyup",tt,{capture:!0}),window.addEventListener("keypress",tt,{capture:!0}),window.addEventListener("pointerdown",jn,{capture:!0})},hr=()=>{window.removeEventListener("keydown",Kn,{capture:!0}),window.removeEventListener("keyup",tt,{capture:!0}),window.removeEventListener("keypress",tt,{capture:!0}),window.removeEventListener("pointerdown",jn,{capture:!0})},Zn=()=>{Qe+=1,et=!1,Xn();let e=!1;return()=>{e||(e=!0,Qe-=1,Qe===0&&!et&&hr())}},br=()=>{Qe>0||et||(et=!0,Xn())},zn=e=>{Je?.commit({quiet:!0}),br();let{element:t,source:n,resolveSource:o,caretPoint:r,onFinish:i}=e;Vn(),Fn(t),t.removeAttribute(J);let a=t.innerHTML,s=t.innerText,c=On(t,s),m=getComputedStyle(t),w=m.textTransform,A=m.whiteSpace.startsWith("pre"),E=gr(n,o),k=t.getAttribute("contenteditable"),l=t.hasAttribute(K),S=document.activeElement,f=t.getBoundingClientRect(),h=!0,x=D=>{if(t.getAttribute("contenteditable")!=="true")return;D.preventDefault();let R=D.clipboardData?.getData("text/plain");R&&document.execCommand("insertText",!1,R)};t.setAttribute("contenteditable","plaintext-only"),t.isContentEditable||t.setAttribute("contenteditable","true"),t.setAttribute(ie,"true"),t.setAttribute(xe,"true"),t.setAttribute(K,"true"),t.addEventListener("paste",x),t.focus({preventScroll:!0}),ur(t,r);let T=D=>{let R=Xe();D(R),R.reposition(t.isConnected?t.getBoundingClientRect():f),window.setTimeout(()=>{R.destroy()},1600)},_=()=>{h=!1,Je=null,ce=null,t.removeEventListener("paste",x),t.removeAttribute(ie),t.removeAttribute(xe),l||t.removeAttribute(K),k===null?t.removeAttribute("contenteditable"):t.setAttribute("contenteditable",k),pr(t),t.blur(),S instanceof HTMLElement&&S.isConnected&&S!==document.body&&S.focus({preventScroll:!0})},M=()=>{h&&(_(),t.isConnected&&(t.innerHTML=a),i?.(null))},U=async D=>{if(!h)return null;let R=!!D?.quiet,I=t.innerText;if(_(),A?I===s:I.trim()===s.trim()){let H=t.isConnected&&t.innerHTML!==a;return H&&(t.innerHTML=a),!R&&(H||I!==s)&&T(P=>P.showNoChange()),i?.(null),null}let C=Nn({source:E(),elementPreview:c,before:s,after:I,textTransform:w,preserveWhitespace:A});t.isConnected&&mr(t);let L=await Ye(C);L&&qe(C),R||T(H=>{L?H.showCopied():H.showError("Copy failed")});let W={before:s,after:I,payload:C,didCopy:L};return window.dispatchEvent(new CustomEvent("react-grab-text:edit",{detail:W})),i?.(W),W},u={commit:U,cancel:M,isActive:()=>h};return ce&&ce.commit({quiet:!0}),Je=u,ce={element:t,commit:U,cancel:M},u};var It=e=>!(e instanceof HTMLElement)||Kt.has(e.tagName)||e.closest(`svg, [${oe}]`)||e.querySelector("input, textarea, select, iframe, canvas, video, audio")?!1:e.innerText.trim().length>0;var he=null,nt=0,Er=e=>e.composedPath().some(t=>t instanceof Element&&t.getAttributeNames().some(n=>n.startsWith("data-react-grab"))),qn=e=>{Er(e)||(he={x:e.clientX,y:e.clientY,recordedAt:Date.now()})},Yn=()=>{nt+=1,nt===1&&window.addEventListener("pointerdown",qn,{capture:!0,passive:!0});let e=!1;return()=>{e||(e=!0,nt-=1,nt===0&&(window.removeEventListener("pointerdown",qn,{capture:!0}),he=null))}},Jn=()=>!he||Date.now()-he.recordedAt>1e4?null:{x:he.x,y:he.y};var xr=e=>({filePath:e.filePath,lineNumber:e.lineNumber,componentName:e.componentName,tagName:e.tagName}),yr=(e,t,n)=>async()=>{if(!e||n.filePath&&n.componentName)return n;let o=await e.getSource(t).catch(()=>null);return{filePath:n.filePath??o?.filePath,lineNumber:n.lineNumber??o?.lineNumber??void 0,componentName:n.componentName??o?.componentName??e.getDisplayName(t)??void 0,tagName:n.tagName}},Qn=()=>{let e=null,t=null,n=()=>{let r=t;return t=null,r&&Date.now()-r.recordedAt<=1e4?{x:r.x-window.scrollX,y:r.y-window.scrollY}:Jn()??void 0};return{name:Vt,hooks:{onDragStart:(r,i)=>{t={x:r,y:i,recordedAt:Date.now()}},onStateChange:r=>{r.isActive?Se()?.commit():t=null}},setup:r=>{e=r;let i=Yn(),a=Zn();return{cleanup:()=>{Se()?.commit({quiet:!0}),e=null,t=null,i(),a()}}},actions:[{id:Ft,label:Wt,shortcut:"T",shortcutModifier:!1,showInToolbarMenu:!0,enabled:r=>r.elements.length<=1&&It(r.element),onAction:r=>{let{element:i}=r;if(!It(i))return;let a=xr(r);r.hideContextMenu();let s=n();e?.deactivate(),zn({element:i,source:a,resolveSource:yr(e,i,a),caretPoint:s})}}]}};var eo=(e,t,n,o)=>t<=n?[[t,n]]:o<=e?[[o,e]]:[[Math.min(e,n),Math.max(e,n)],[Math.min(t,o),Math.max(t,o)]],to=(e,t)=>{let n=[],o=(e.top+e.bottom)/2,r=(e.left+e.right)/2;for(let[i,a]of eo(e.left,e.right,t.left,t.right))i===void 0||a===void 0||i===a||n.push({x1:i,y1:o,x2:a,y2:o,value:a-i});for(let[i,a]of eo(e.top,e.bottom,t.top,t.bottom))i===void 0||a===void 0||i===a||n.push({x1:r,y1:i,x2:r,y2:a,value:a-i});return n},be=e=>String(Math.round(e*10)/10);var Ct="http://www.w3.org/2000/svg",$=8,Rt=22,no="negative-margin",Ie=(e,t)=>{let n=document.createElementNS(Ct,e);for(let[o,r]of Object.entries(t))n.setAttribute(o,String(r));return n},oo=e=>{let t=document.createElement("div");t.setAttribute("data-react-grab-measure","overlay"),t.setAttribute("data-react-grab-ignore","true"),t.style.cssText=`all:initial;position:fixed;inset:0;pointer-events:none;z-index:${2147483646};`;let n=t.attachShadow({mode:"open"}),o=document.createElement("style");o.textContent=`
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
  `;let r=document.createElementNS(Ct,"svg");r.setAttribute("aria-hidden","true");let i=Ie("pattern",{id:no,width:6,height:6,patternUnits:"userSpaceOnUse",patternTransform:"rotate(45)"});i.append(Ie("rect",{width:6,height:6,fill:"#f59e0b26"}),Ie("line",{x1:0,y1:0,x2:0,y2:6,stroke:"#f59e0b","stroke-width":2,"stroke-opacity":.5}));let a=Ie("defs",{});a.append(i),r.append(a);let s=document.createElement("div");s.className="details",s.setAttribute("data-measure-details","");let c=document.createElement("div");c.className="hint",c.setAttribute("data-measure-hint",""),c.setAttribute("role","status"),n.append(o,r,s,c),document.body.append(t);let m="",w={text:"",maxWidth:"",width:0,height:0},A=(S,f)=>{r.append(Ie(S,f))},E=(S,f,h,x,T,_="none")=>{A("rect",{x:S,y:f,width:Math.max(0,h),height:Math.max(0,x),fill:T,stroke:_})},k=(S,f,h,x,T,_=!1)=>{A("line",{x1:S,y1:f,x2:h,y2:x,stroke:T,"stroke-width":1,..._?{"stroke-dasharray":"3 3"}:{}})},l=(S,f,h)=>{let x=h.length*7+12,T=Math.max($,Math.min(S-x/2,innerWidth-x-$)),_=Math.max($,Math.min(f-Rt/2,innerHeight-Rt-$));A("rect",{x:T,y:_,width:x,height:Rt,rx:4,fill:"var(--measure-ink)"});let M=document.createElementNS(Ct,"text");M.setAttribute("x",String(T+x/2)),M.setAttribute("y",String(_+15)),M.setAttribute("text-anchor","middle"),M.setAttribute("data-measure-distance",h),M.textContent=h,r.append(M)};return{host:t,render:(S,f)=>{let h=S??f,x=h?.getBoundingClientRect(),T=f?.getBoundingClientRect(),_=h?getComputedStyle(h):null,M=["Top","Right","Bottom","Left"].map(O=>parseFloat(_?.getPropertyValue(`padding-${O.toLowerCase()}`)??"0")||0),U=["top","right","bottom","left"].map(O=>parseFloat(_?.getPropertyValue(`margin-${O}`)??"0")||0),u=["top","right","bottom","left"].map(O=>parseFloat(_?.getPropertyValue(`border-${O}-width`)??"0")||0),D=h?`${h.localName}${h.id?`#${h.id}`:""}`:"",R=e.closest("[data-react-grab-toolbar-panel]")?.getBoundingClientRect()??e.getBoundingClientRect(),I=ge(e),v=JSON.stringify([x,T,M,U,u,D,S===f,innerWidth,innerHeight,R,I]);if(v===m)return;m=v;let C=h instanceof HTMLElement&&x&&h.offsetWidth?x.width/h.offsetWidth:1,L=h instanceof HTMLElement&&x&&h.offsetHeight?x.height/h.offsetHeight:1;r.replaceChildren(a);let W=f?"Hover another element to measure \xB7 Click to change anchor \xB7 Esc to clear":"Measure \xB7 Hover to inspect \xB7 Click to anchor \xB7 Esc to exit",P=`${Math.min(I==="left"||I==="right"?260:600,window.innerWidth-$*2)}px`;(W!==w.text||P!==w.maxWidth)&&(c.textContent=W,c.style.maxWidth=P,w={text:W,maxWidth:P,width:c.offsetWidth,height:c.offsetHeight});let{width:B,height:V}=w,Ee=I==="left"?R.right+$:I==="right"?R.left-B-$:R.left+(R.width-B)/2,Re=I==="top"?R.bottom+$:I==="bottom"?R.top-V-$:R.top+(R.height-V)/2;if(c.style.left=`${Math.max($,Math.min(Ee,window.innerWidth-B-$))}px`,c.style.top=`${Math.max($,Math.min(Re,window.innerHeight-V-$))}px`,s.hidden=!x,!x||!h)return;let{left:X,top:Z,right:le,bottom:d,width:y,height:z}=x,[q=0,F=0,Y=0,de=0]=M,[te=0,ne=0,ue=0,pe=0]=U,[Ce=0,ve=0,Mt=0,Pt=0]=u,po="#f59e0b30",Le=O=>O<0?`url(#${no})`:po,$t=Math.abs(te)*L,Dt=Math.abs(ne)*C,Bt=Math.abs(ue)*L,Nt=Math.abs(pe)*C;E(X,te<0?Z:Z-$t,y,$t,Le(te)),E(ne<0?le-Dt:le,Z,Dt,z,Le(ne)),E(X,ue<0?d-Bt:d,y,Bt,Le(ue)),E(pe<0?X:X-Nt,Z,Nt,z,Le(pe));let ot=X+Pt*C,rt=Z+Ce*L,Ht=Math.max(0,y-(Pt+ve)*C),Ot=Math.max(0,z-(Ce+Mt)*L),Me="#22c55e35";E(ot,rt,Ht,q*L,Me),E(le-(ve+F)*C,rt,F*C,Ot,Me),E(ot,d-(Mt+Y)*L,Ht,Y*L,Me),E(ot,rt,de*C,Ot,Me),E(X,Z,y,z,"#7c3aed08","var(--measure-ink)");for(let O of[X,le])k(O,0,O,window.innerHeight,"#7c3aed35",!0);for(let O of[Z,d])k(0,O,window.innerWidth,O,"#7c3aed35",!0);if(T&&S&&S!==f){E(T.left,T.top,T.width,T.height,"none","var(--measure-anchor)");for(let O of to(T,x)){let{x1:it,y1:Pe,x2:st,y2:$e,value:fo}=O,De=Pe===$e;k(it,Pe,st,$e,"var(--measure-ink)");for(let[at,ct]of[[it,Pe],[st,$e]])at===void 0||ct===void 0||k(at-(De?0:3),ct-(De?3:0),at+(De?0:3),ct+(De?3:0),"var(--measure-ink)");l((it+st)/2,(Pe+$e)/2,`${be(fo)} px`)}}s.textContent=`${S===f?"Anchor \xB7 ":""}${D}  ${be(y)} \xD7 ${be(z)} px
Padding  ${M.map(be).join("  ")}
Margin    ${U.map(be).join("  ")}
Top \xB7 Right \xB7 Bottom \xB7 Left`;let mo=s.offsetWidth,Gt=s.offsetHeight,Ut=Z-Gt-$;s.style.left=`${Math.max($,Math.min(X,window.innerWidth-mo-$))}px`,s.style.top=`${Math.max($,Math.min(Ut>=$?Ut:d+$,window.innerHeight-Gt-$))}px`},destroy:()=>t.remove()}};var Ar=500,wr=20,Tr=5,io="[data-react-grab], [data-react-grab-ignore], [data-react-grab-ignore-events]",kr=()=>{let e=document.createElementNS("http://www.w3.org/2000/svg","svg");e.setAttribute("width","14"),e.setAttribute("height","14"),e.setAttribute("viewBox","0 0 24 24"),e.setAttribute("aria-hidden","true"),e.style.pointerEvents="none";let t=document.createElementNS(e.namespaceURI,"path");return t.setAttribute("d","M3 7h18v10H3z M7 7v5 M11 7v3 M15 7v5 M19 7v3"),t.setAttribute("fill","none"),t.setAttribute("stroke","currentColor"),t.setAttribute("stroke-width","1.8"),t.setAttribute("stroke-linejoin","round"),e.append(t),e},_e=e=>e.composedPath().some(t=>t instanceof Element&&t.matches(io)),ro=(e,t)=>{let n=document.elementFromPoint(e,t);for(;n?.shadowRoot;){let o=n.shadowRoot.elementFromPoint(e,t);if(!o||o===n)break;n=o}return!n||n.closest(io)||n===document.documentElement?null:n},so=()=>{let e=()=>{};return{name:"measure",hooks:{onStateChange:t=>{t.isActive&&e()}},setup:t=>{let n=null,o=null,r=null,i=0,a=null,s=kr(),{wrapper:c,button:m}=Be("measure","Measure",s);m.removeAttribute("data-react-grab-deck-ui"),m.setAttribute("data-react-grab-measure","toggle"),m.setAttribute("aria-pressed","false");let w=Ze(c);e=()=>{cancelAnimationFrame(i),n?.destroy(),n=null,o=null,r=null,m.setAttribute("aria-pressed","false"),ee(s,!1)};let A=()=>{if(!n)return;o&&!o.isConnected&&(o=null);let u=r?ro(r.x,r.y):null;n.render(u??o,o),i=requestAnimationFrame(A)};m.addEventListener("click",u=>{if(u.stopPropagation(),a&&a.peak>Tr){a=null;return}if(a=null,n){e();return}Se()?.commit(),t.deactivate(),n=oo(m),m.setAttribute("aria-pressed","true"),ee(s,!0),A()});let E=u=>{a&&(a.peak=Math.max(a.peak,Math.hypot(u.clientX-a.x,u.clientY-a.y))),n&&(r=_e(u)?null:{x:u.clientX,y:u.clientY})},k=u=>{if(u.composedPath().includes(m)){a={x:u.clientX,y:u.clientY,peak:0};return}if(n){if(_e(u)){e();return}u.preventDefault(),u.stopPropagation()}},l=u=>{!n||_e(u)||(u.preventDefault(),u.stopPropagation(),u.button===0&&(o=ro(u.clientX,u.clientY),r={x:u.clientX,y:u.clientY}))},S=u=>{!n||_e(u)||(u.preventDefault(),u.stopPropagation())},f=u=>{!n||_e(u)||(u.preventDefault(),u.stopPropagation())},h=u=>{n&&(u.code==="Escape"||u.key==="Escape"?(u.preventDefault(),u.stopPropagation(),o?o=null:e()):u.key==="Tab"&&e())},x=u=>{u.relatedTarget||(r=null)},T=()=>{a=null};window.addEventListener("pointermove",E,!0),window.addEventListener("pointerdown",k,!0),window.addEventListener("click",l,!0),window.addEventListener("auxclick",l,!0),window.addEventListener("dblclick",l,!0),window.addEventListener("contextmenu",S,!0),window.addEventListener("pointerup",f,!0),window.addEventListener("keydown",h,!0),window.addEventListener("mouseout",x),window.addEventListener("blur",T),window.addEventListener("pointercancel",T);let _=0,M=()=>{_+=1,_===wr&&console.warn("[react-grab-text] measure found no toolbar anchor after 10s \u2014 host toolbar markup may have changed");let u=document.querySelector("[data-react-grab]")?.shadowRoot,D=u?.querySelectorAll("[data-react-grab-toolbar-action]"),I=(u?.querySelector('[data-react-grab-toolbar-action="text"]')??(D?.length?D[D.length-1]:null))?.parentElement;I?.parentElement&&c.nextElementSibling!==I&&I.before(c),I&&w.attach(I),n&&!c.isConnected&&e(),I&&(_=0)};M();let U=window.setInterval(M,Ar);return{cleanup:()=>{e(),window.clearInterval(U),w.destroy(),window.removeEventListener("pointermove",E,!0),window.removeEventListener("pointerdown",k,!0),window.removeEventListener("click",l,!0),window.removeEventListener("auxclick",l,!0),window.removeEventListener("dblclick",l,!0),window.removeEventListener("contextmenu",S,!0),window.removeEventListener("pointerup",f,!0),window.removeEventListener("keydown",h,!0),window.removeEventListener("mouseout",x),window.removeEventListener("blur",T),window.removeEventListener("pointercancel",T),c.remove()}}}}};var Sr=()=>window.__REACT_GRAB__,ao=e=>{let t=Sr();if(!t||typeof t.registerPlugin!="function")return!1;try{t.registerPlugin(e())}catch(n){console.error("[react-grab-text] Failed to register plugin:",n)}return!0},Lt=e=>{if(typeof window>"u"||ao(e))return;let t=()=>{ao(e)};window.addEventListener("react-grab:init",t,{once:!0})},co=()=>{Lt(Qn)},lo=()=>{Lt($n)},uo=()=>{Lt(so)};co();lo();uo();})();
