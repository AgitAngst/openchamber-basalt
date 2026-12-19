(()=>{var yo=Object.defineProperty;var Oo=(e,r,n)=>r in e?yo(e,r,{enumerable:!0,configurable:!0,writable:!0,value:n}):e[r]=n;var It=(e,r,n)=>Oo(e,typeof r!="symbol"?r+"":r,n);var p="openchamber.sdk";var fe="data-oc-scrolling",Ge=`
:root {
  /* Quiet at rest like the app's own thumbs; hover gives a clear grab target. */
  --oc-scrollbar-thumb: color-mix(in srgb, var(--oc-muted, currentColor) 18%, transparent);
  --oc-scrollbar-thumb-hover: color-mix(in srgb, var(--oc-muted, currentColor) 36%, transparent);
  scrollbar-gutter: stable;
}
* {
  scrollbar-width: thin;
  scrollbar-color: transparent transparent;
}
:hover, [${fe}] {
  scrollbar-color: var(--oc-scrollbar-thumb) transparent;
}
/* Chromium's standard scrollbar properties otherwise override its pseudo-elements. */
@supports selector(::-webkit-scrollbar) {
  *, :hover, [${fe}] { scrollbar-width: auto; scrollbar-color: auto; }
  ::-webkit-scrollbar { width: 6px; height: 6px; background: transparent; }
  ::-webkit-scrollbar-track { background: transparent; }
  ::-webkit-scrollbar-thumb {
    background: transparent;
    border-radius: 999px;
    min-width: 24px;
    min-height: 24px;
  }
  :hover::-webkit-scrollbar-thumb, [${fe}]::-webkit-scrollbar-thumb { background: var(--oc-scrollbar-thumb); }
  ::-webkit-scrollbar-thumb:hover { background: var(--oc-scrollbar-thumb-hover); }
  ::-webkit-scrollbar-corner { background: transparent; }
  ::-webkit-scrollbar-button { display: none; width: 0; height: 0; }
}
@media (forced-colors: active) {
  *, :hover, [${fe}] { scrollbar-color: auto; }
  ::-webkit-scrollbar-thumb, ::-webkit-scrollbar-thumb:hover { background: CanvasText; }
}
`;function Ct(e){let r=e.documentElement;if(r.hasAttribute("data-oc-scrollbar-activity"))return;r.setAttribute("data-oc-scrollbar-activity","");let n=new WeakMap;e.addEventListener("scroll",S=>{let E=S.target===e?r:S.target;if(!(E instanceof Element))return;E.hasAttribute("data-oc-scrolling")||E.setAttribute("data-oc-scrolling","");let g=n.get(E);g!==void 0&&clearTimeout(g),n.set(E,setTimeout(()=>{n.delete(E),E.removeAttribute("data-oc-scrolling")},1e3))},{capture:!0,passive:!0})}var vo=`(${Ct.toString()})(document);`;var Nt=/^[a-z][a-z0-9-]{0,39}$/;var Mt=e=>Object(e)===e&&!Array.isArray(e),Ne=(e,r)=>Object.keys(e).every(n=>r.includes(n)),Lt=e=>String(e)===e&&e.length>=1&&e.length<=60,Gt=e=>String(e)===e&&e.length>=1&&e.length<=80,Pt=e=>{if(!Array.isArray(e)||e.length>4)return!1;let r=new Set;for(let n of e){if(!Mt(n)||!Nt.test(n.id)||!Lt(n.label)||n.disabled!==void 0&&n.disabled!==!0&&n.disabled!==!1||r.has(n.id))return!1;if(r.add(n.id),n.kind==="button"){if(!Ne(n,["kind","id","label","disabled"]))return!1;continue}if(n.kind!=="select"||!Ne(n,["kind","id","label","value","options","disabled"])||!Gt(n.value)||!Array.isArray(n.options)||n.options.length<1||n.options.length>16)return!1;let S=new Set;for(let E of n.options){if(!Mt(E)||!Ne(E,["value","label"])||!Gt(E.value)||!Lt(E.label)||S.has(E.value))return!1;S.add(E.value)}if(!S.has(n.value))return!1}return!0};var Pe=e=>"bytes"in e?e.bytes.byteLength:e.content.length,Dt=(e,r)=>{if(e.path!==r.path||e.readOnly!==r.readOnly)return!1;if(e.encoding==="text"||r.encoding==="text")return e.encoding==="text"&&r.encoding==="text"&&e.content===r.content;if(e.bytes.byteLength!==r.bytes.byteLength)return!1;for(let n=0;n<e.bytes.byteLength;n+=1)if(e.bytes[n]!==r.bytes[n])return!1;return!0};var Ht=/^[A-Za-z0-9_-]{1,80}$/;var $t=["left","right","top","bottom"];var Ft=(e,r=0,n={remaining:16e3})=>{if(--n.remaining<0||r>=32)return!1;if(e===null)return!0;let S=Array.isArray(e)?e:Object(e)===e?Object.values(e):[];for(let E of S)if(!Ft(E,r+1,n))return!1;return!0},De=e=>{if(e===null||e===!0||e===!1)return!0;if(Array.isArray(e))return Object.keys(e).every(r=>/^(0|[1-9]\d*)$/.test(r)&&Number(r)<e.length)&&e.every(De);if(Object(e)===e){let r=Object.getPrototypeOf(e);return(r===null||r===Object.prototype)&&Object.values(e).every(De)}return String(e)===e||Number.isFinite(e)},He=e=>{try{return String(e.id)!==e.id||!Ht.test(e.id)||!Number.isFinite(e.anchor.x)||Math.abs(e.anchor.x)>1e5||!Number.isFinite(e.anchor.y)||Math.abs(e.anchor.y)>1e5||!Number.isFinite(e.anchor.width)||!Number.isFinite(e.anchor.height)||e.anchor.width<=0||e.anchor.height<=0||e.anchor.width>1e5||e.anchor.height>1e5||!Number.isInteger(e.width)||e.width<160||e.width>640||!Number.isInteger(e.height)||e.height<48||e.height>480||e.side!==void 0&&!$t.includes(e.side)||e.focus!==void 0&&e.focus!==!0&&e.focus!==!1||!Ft(e.data)||!De(e.data)?!1:JSON.stringify(e.data).length<=16e3}catch{return!1}};var Bt=["file","directory","other","missing"],Fe=e=>!!(e&&"sessionId"in e),Xe=e=>!!(e&&"sent"in e&&!("sessionId"in e));var Vt=/^[0-9a-f]{7,64}$/i,Be=e=>Vt.test(e),_e=500,Se=32e3,zt=16e3,jt=128,Kt=200,Wt=2e3,Jt=16e3,Yt=80,Qt=200,Zt=16e3;var qt=2e3;var Ve=2e4,Te=1024,me=2e6;var he=64e3,xe=8e3,ze=4e3;var je=9e4;var eo=999,to=1e4,ie=500,oo=["HOST_UNAVAILABLE","HOST_TIMEOUT","HOST_REJECTED","DISCONNECTED","DISABLED","BAD_PATH","NO_INTEGRATION","NO_SERVICE","SERVICE_FAILED","REQUEST_FAILED","RESPONSE_TOO_LARGE","NO_SESSION","SESSION_BUSY","NOT_GRANTED","NO_DIRECTORY","NOT_FOUND","FILE_TOO_LARGE","DENIED","NO_MODEL","MODEL_FAILED","UNSUPPORTED"],ro=["stopped","starting","ready","failed"],Ro=new Set(oo),no=e=>Ro.has(e),so=e=>e&&no(e)?e:"HOST_REJECTED",K=e=>e===void 0?!1:e===null||e===!0||e===!1||String(e)===e?!0:Number(e)===e?Number.isFinite(e):Array.isArray(e)?e.every(K):Object(e)===e?Object.values(e).every(K):!1,io=e=>K(e)&&JSON.stringify(e).length<=Zt,Xt=e=>e?.trim().slice(0,Qt)??"",W=e=>{let r=e.id.trim().slice(0,jt),n=e.title.trim().slice(0,Kt),S=e.url.trim().slice(0,Wt),E=e.text?.trim().slice(0,Jt),g=e.author?.trim().slice(0,Yt),U=e.kind==="pull"?"pull":"issue",M={providerId:e.providerId.trim(),id:r,title:n||r,url:S,kind:U};if(E&&(M.text=E),g&&(M.author=g),U==="pull"){let $=Xt(e.branches?.head),F=Xt(e.branches?.base);$&&F&&(M.branches={head:$,base:F})}return io(e.data)&&(M.data=e.data),M},Ke=e=>{let r=W(e);return e.projectId&&(r.projectId=e.projectId),e.navigation&&(r.navigation=e.navigation),e.worktree&&(r.worktree=e.worktree),r},We=e=>{let r={text:e.text.trim().slice(0,zt)};return e.send&&(r.send=!0),r},Je=e=>e===null||!Number.isFinite(e)?null:Math.min(eo,Math.max(0,Math.round(e))),Ye=e=>Number.isFinite(e)?Math.min(to,Math.max(0,Math.ceil(e))):0;var J=e=>e.length>0&&e.length<=Te&&!e.includes("\0")&&!e.includes("\\");var be=e=>!e.startsWith("/")||e.includes("\0")||e.includes("\\")||e.includes("://")||e.length>qt?!1:!e.split("/").some(n=>n==="."||n===".."),wo=new Set(ro),Qe=e=>!!(e&&"status"in e&&wo.has(String(e.status))&&!("body"in e)),Ae=e=>!!(e&&"status"in e&&"body"in e&&Number.isInteger(e.status)),Ze=e=>!!(e&&"content"in e&&String(e.content)===e.content),qe=e=>!!(e&&"written"in e&&e.written===!0),et=e=>!!(e&&"entries"in e&&Array.isArray(e.entries)),Uo=new Set(Bt),tt=e=>!!(e&&"kind"in e&&"size"in e&&Uo.has(String(e.kind))&&Number.isFinite(e.size)),ot=e=>!!(e&&"text"in e&&String(e.text)===e.text&&!("status"in e)),Io=new Set(["workspace","shells","ready","directory","session","connection","settings","session-lifecycle","item","resolve","action","status-control-event","popover-closed","file-open","file-snapshot","file-saved"]),Co=e=>Object(e)===e?e:null,$e=e=>String(e)===e&&e.length>0,Mo=e=>{if(!$e(e.id))return null;if(e.ok===!0){let r={channel:p,v:1,type:"result",id:e.id,ok:!0};return Object(e.payload)===e.payload&&(r.payload=e.payload),r}return e.ok===!1&&$e(e.error)?{channel:p,v:1,type:"result",id:e.id,ok:!1,error:e.error,code:so($e(e.code)?e.code:void 0)}:null},rt=e=>{let r=Co(e);return!r||r.channel!==p||r.v!==1?null:r.type==="result"?Mo(r):!Io.has(String(r.type))||Object(r.payload)!==r.payload?null:r};var ao=e=>"key"in e&&"metaKey"in e&&"ctrlKey"in e,Lo=e=>(e.metaKey||e.ctrlKey)&&!e.altKey&&!e.shiftKey&&e.key.toLowerCase()==="s",a=class extends Error{constructor(n,S){super(S);It(this,"code");this.name="HostRequestError",this.code=n}},co=()=>Promise.reject(new a("BAD_PATH",'Request path must start with "/" and stay on the declared origin.')),ke=()=>Promise.reject(new a("BAD_PATH",`File path must be 1 to ${Te} characters without NUL or backslash.`)),ge=e=>{if(e!==void 0){if(Object(e)!==e||Array.isArray(e)||e.scope!==void 0&&e.scope!=="instance"&&e.scope!=="device")throw new a("HOST_REJECTED",'Storage scope must be "instance" or "device".');return e.scope==="device"?"device":void 0}},l=e=>(e.value+=1,`oc-${e.value}`),ct=(e={})=>{let r=e.target??("window"in globalThis?window:null);if(!r)throw new a("HOST_UNAVAILABLE","No window. connectHost runs in a browser frame.");let n=e.acceptSource??(t=>t===r.parent),S=e.requestTimeoutMs??Ve,E=new Set,g=new Set,U=new Set,M=new Set,$=new Set,F=new Set,q=new Set,ae=new Set,ce=new Set,ee=null,te=null,de=new Set,le=new Set,oe=null,re=null,Ie=!1,V=new Map,z=new Map,j=new Map,G=!1,d={value:0},c=null,N=null,ne=!1,se=!1,xt=null,bt=t=>t?{sessionId:t.id,phase:t.busy?"started":"completed"}:null,I=t=>{r.parent.postMessage(t,"*")},k=(t,o)=>{for(let s of t)try{s(o)}catch(i){console.error(i)}},At=t=>{if(!(t instanceof MessageEvent)||!n(t.source))return;let o=rt(t.data);if(!o)return;if(o.type==="workspace"){let i=z.get(o.payload.subscriptionId);i&&k([i],o.payload.snapshot);return}if(o.type==="shells"){let i=j.get(o.payload.subscriptionId);i&&k([i],o.payload.snapshot);return}if(o.type==="ready"){c=o.payload,N=bt(o.payload.session),k(E,o.payload),k(g,o.payload.directory),k(U,o.payload.session),N&&k(M,N),k($,o.payload.connection),k(F,o.payload.settings),k(q,o.payload.item);return}if(o.type==="directory"){c&&(c={...c,directory:o.payload.directory}),k(g,o.payload.directory);return}if(o.type==="session"){c&&(c={...c,session:o.payload.session}),o.payload.session?N?.sessionId!==o.payload.session.id&&(N=bt(o.payload.session)):N=null,k(U,o.payload.session);return}if(o.type==="session-lifecycle"){N=o.payload,k(M,o.payload);return}if(o.type==="connection"){c&&(c={...c,connection:o.payload.connection}),k($,o.payload.connection);return}if(o.type==="settings"){c&&(c={...c,settings:o.payload.settings}),k(F,o.payload.settings);return}if(o.type==="item"){c&&(c={...c,item:o.payload.item}),k(q,o.payload.item);return}if(o.type==="status-control-event"){k(ae,o.payload);return}if(o.type==="popover-closed"){k(ce,o.payload);return}if(o.type==="action"){let i=f=>{G||I({channel:p,v:1,type:"action-result",id:o.id,payload:f})},_=te;if(!_){i({ok:!1,error:"This extension does not handle background actions."});return}Promise.resolve().then(()=>_(o.payload)).then(()=>i({ok:!0}),f=>{let A=(f instanceof Error?f.message:String(f)).trim();i({ok:!1,error:(A||"Action failed.").slice(0,ie)})});return}if(o.type==="file-open"){let i=o.payload;if(re&&Dt(re,i))return;re=i,k(de,o.payload);return}if(o.type==="file-saved"){k(le,o.payload.version);return}if(o.type==="file-snapshot"){let i=A=>{G||I({channel:p,v:1,type:"file-snapshot-result",id:o.id,payload:A})},_=A=>i({error:(A.trim()||"Could not read the edited file.").slice(0,ie)}),f=oe;if(!f){_("This extension does not edit files.");return}Promise.resolve().then(()=>f(o.payload.purpose)).then(A=>{if(Pe(A)>2e7){_(`The file is over ${2e7} ${"bytes"in A?"bytes":"characters"}.`);return}if(A.version.length>256){_(`The snapshot version is over ${256} characters.`);return}i({snapshot:"bytes"in A?{bytes:A.bytes,version:A.version}:{content:A.content,version:A.version}})},A=>_(A instanceof Error?A.message:String(A)));return}if(o.type==="resolve"){let i=f=>{I({channel:p,v:1,type:"resolve-result",id:o.id,payload:f})},_=ee;if(!_){i({error:"This extension does not resolve commands."});return}Promise.resolve().then(()=>_(o.payload)).then(f=>i({item:f?W(f):null}),f=>{let A=(f instanceof Error?f.message:String(f)).trim();i({error:(A||"Command failed.").slice(0,ie)})});return}let s=V.get(o.id);if(s){if(clearTimeout(s.timer),V.delete(o.id),o.ok){s.resolve(o.payload);return}s.reject(new a(o.code,o.error))}};r.addEventListener("message",At),I({channel:p,v:1,type:"hello"});let y=(t,o=S)=>G||r.parent===r?Promise.reject(new a("HOST_UNAVAILABLE","No host frame. This page is not in an iframe.")):new Promise((s,i)=>{let _=setTimeout(()=>{V.delete(t.id),i(new a("HOST_TIMEOUT","Host did not answer in time."))},o);V.set(t.id,{resolve:s,reject:i,timer:_}),I(t)}),x=t=>y(t).then(()=>{}),b={channel:p,v:1},Ce=t=>{!G&&r.parent!==r&&I(t)},kt=()=>Ce({...b,type:"file-save"}),gt=t=>{!ao(t)||!Lo(t)||(t.preventDefault(),kt())},yt=t=>{!ao(t)||t.key!=="Escape"||c?.surface!=="popover"||!c.popover||(t.preventDefault(),wt(c.popover.id,"escape").catch(()=>{}))},pe=()=>{let t=c?.surface==="popover"?c.popover:void 0;if(!t)return;let o=ne||se;xt!==o&&(xt=o,Ut(t.id,o).catch(()=>{}))},ue=()=>{c?.surface!=="popover"||ne||(ne=!0,pe())},Ot=t=>{c?.surface!=="popover"||t.relatedTarget!==null||!ne||(ne=!1,pe())},vt=()=>{c?.surface!=="popover"||se||(se=!0,pe())},Rt=()=>{c?.surface!=="popover"||!se||(se=!1,pe())},L=(t,o=1024)=>{if(!t.trim()||t.length>o)throw new a("HOST_REJECTED",`Identity must contain 1 to ${o} characters.`)},Me=async t=>{t.kind!=="projects"&&L(t.projectId);let o=await y({...b,type:"workspace-read",id:l(d),payload:t});if(!o||!("kind"in o)||!("state"in o)||o.kind!==t.kind)throw new a("HOST_REJECTED","Host did not return workspace data.");return o},Le=async(t,o)=>{t.kind!=="projects"&&L(t.projectId);let s=l(d);z.set(s,o);try{await x({...b,type:"workspace-subscribe",id:l(d),payload:{subscriptionId:s,query:t}})}catch(i){throw z.delete(s),G||I({...b,type:"workspace-unsubscribe",id:l(d),payload:{subscriptionId:s}}),i}return()=>{!z.delete(s)||G||I({...b,type:"workspace-unsubscribe",id:l(d),payload:{subscriptionId:s}})}},go=async(t,o)=>{t.kind==="session"&&L(t.sessionId),t.kind==="project"&&L(t.projectId);let s=l(d);j.set(s,o);try{await x({...b,type:"shells-subscribe",id:l(d),payload:{subscriptionId:s,scope:t}})}catch(i){throw j.delete(s),G||I({...b,type:"shells-unsubscribe",id:l(d),payload:{subscriptionId:s}}),i}return()=>{!j.delete(s)||G||I({...b,type:"shells-unsubscribe",id:l(d),payload:{subscriptionId:s}})}},Ee=async t=>{if("key"in t&&(t.key.length===0||t.key.length>128))throw new a("HOST_REJECTED","Storage key must contain 1 to 128 characters.");if(t.op==="set"&&!K(t.value))throw new a("HOST_REJECTED","Storage values must be JSON.");if(t.op==="set"&&new TextEncoder().encode(JSON.stringify(t.value)).length>65536)throw new a("HOST_REJECTED","Storage value exceeds 64 KiB.");if(t.scope==="device"&&c?.features?.deviceStorage!==!0)throw new a("UNSUPPORTED","This host does not support device storage.");let o=await y({...b,type:"storage",id:l(d),payload:t});if(!o||!("storage"in o)||o.op!==t.op)throw new a("HOST_REJECTED","Host did not return storage data.");return o},wt=(t,o)=>c?.features?.popovers!==!0&&!(c?.surface==="popover"&&c.popover?.id===t)?Promise.reject(new a("UNSUPPORTED","This host does not support popovers.")):x({...b,type:"popover-close",id:l(d),payload:o?{id:t,reason:o}:{id:t}}),Ut=(t,o)=>c?.features?.popovers!==!0&&!(c?.surface==="popover"&&c.popover?.id===t)?Promise.reject(new a("UNSUPPORTED","This host does not support popovers.")):x({...b,type:"popover-anchor",id:l(d),payload:{id:t,active:o}});return r.addEventListener("keydown",yt,!0),r.addEventListener("pointerover",ue),r.addEventListener("pointermove",ue),r.addEventListener("pointerout",Ot),r.addEventListener("focus",vt),r.addEventListener("blur",Rt),{onAction:t=>(te=t,()=>{te===t&&(te=null)}),listProjects:async()=>{let t=await Me({kind:"projects"});if(t.kind!=="projects")throw new a("HOST_REJECTED","Expected projects.");return t},listWorktrees:async t=>{let o=await Me({kind:"worktrees",projectId:t});if(o.kind!=="worktrees")throw new a("HOST_REJECTED","Expected worktrees.");return o},listSessions:async t=>{let o=await Me({kind:"sessions",projectId:t});if(o.kind!=="sessions")throw new a("HOST_REJECTED","Expected sessions.");return o},onProjects:t=>Le({kind:"projects"},o=>{o.kind==="projects"&&t(o)}),onWorktrees:(t,o)=>Le({kind:"worktrees",projectId:t},s=>{s.kind==="worktrees"&&o(s)}),onSessions:(t,o)=>Le({kind:"sessions",projectId:t},s=>{s.kind==="sessions"&&o(s)}),onRunningShells:(t,o)=>go(t,o),readShellOutput:async(t,o)=>{L(t,128);let s=o?.cursor;if(s!==void 0&&(!Number.isInteger(s)||s<0))throw new a("HOST_REJECTED","Shell output cursor must be a non-negative integer.");let i=o?.tailBytes;if(i!==void 0&&(!Number.isInteger(i)||i<1||i>65536))throw new a("HOST_REJECTED",`Shell output tailBytes must be an integer between 1 and ${65536}.`);let f=await y({...b,type:"shell-output",id:l(d),payload:{shellId:t,cursor:s,tailBytes:i}});if(!f||typeof f.output!="string"||!Number.isFinite(f.cursor))throw new a("HOST_REJECTED","Host did not return shell output.");return f},stopShell:async t=>{if(L(t,128),(await y({...b,type:"shell-stop",id:l(d),payload:{shellId:t}}))?.stopped!==!0)throw new a("HOST_REJECTED","Host did not stop the shell.");return{stopped:!0}},openSession:async t=>{L(t),await x({...b,type:"open-session",id:l(d),payload:{sessionId:t}})},storage:{get:async(t,o)=>{let s=ge(o),i={op:"get",key:t};s&&(i.scope=s);let _=await Ee(i);return _.op==="get"&&_.found?_.value:void 0},set:async(t,o,s)=>{let i=ge(s),_={op:"set",key:t,value:o};i&&(_.scope=i),await Ee(_)},delete:async(t,o)=>{let s=ge(o),i={op:"delete",key:t};s&&(i.scope=s),await Ee(i)},keys:async t=>{let o=ge(t),s={op:"keys"};o&&(s.scope=o);let i=await Ee(s);if(i.op!=="keys")throw new a("HOST_REJECTED","Expected storage keys.");return i.keys}},onReady:t=>(E.add(t),c&&t(c),()=>{E.delete(t)}),onDirectory:t=>(g.add(t),c&&t(c.directory),()=>{g.delete(t)}),onSession:t=>(U.add(t),c&&t(c.session),()=>{U.delete(t)}),onSessionLifecycle:t=>(M.add(t),N&&t(N),()=>{M.delete(t)}),onConnection:t=>($.add(t),c&&t(c.connection),()=>{$.delete(t)}),onSettings:t=>(F.add(t),c&&t(c.settings),()=>{F.delete(t)}),onItem:t=>(q.add(t),c&&t(c.item),()=>{q.delete(t)}),onStatusControl:t=>(ae.add(t),()=>{ae.delete(t)}),onPopoverClosed:t=>(ce.add(t),()=>{ce.delete(t)}),setStatusControls:t=>c?.features?.statusControls!==!0?Promise.reject(new a("UNSUPPORTED","This host does not support status controls.")):Pt(t)?x({...b,type:"status-controls",id:l(d),payload:{controls:t}}):Promise.reject(new a("HOST_REJECTED","Status controls must have unique bounded ids and valid selected options.")),openPopover:t=>c?.features?.popovers!==!0?Promise.reject(new a("UNSUPPORTED","This host does not support popovers.")):He(t)?x({...b,type:"popover-open",id:l(d),payload:t}):Promise.reject(new a("HOST_REJECTED","Popover requests need bounded geometry and JSON data.")),closePopover:wt,setPopoverAnchorActive:Ut,onResolve:t=>(ee=t,()=>{ee===t&&(ee=null)}),toast:t=>{let o=t.message.trim();return!o||o.length>_e?Promise.reject(new a("HOST_REJECTED",`Toast message must contain 1 to ${_e} characters.`)):t.copy&&t.copy!==!0&&(!t.copy.text.length||t.copy.text.length>Se)?Promise.reject(new a("HOST_REJECTED",`Toast copy text must contain 1 to ${Se} characters.`)):x({channel:p,v:1,type:"toast",id:l(d),payload:{...t,message:o}})},openUrl:t=>x({channel:p,v:1,type:"open-url",id:l(d),payload:{url:t}}),openCommit:t=>Be(t)?x({channel:p,v:1,type:"open-commit",id:l(d),payload:{sha:t}}):Promise.reject(new a("HOST_REJECTED","Commit id must be 7 to 64 hex characters.")),openSurface:t=>x({channel:p,v:1,type:"open-surface",id:l(d),payload:{surfaceId:t}}),writeClipboard:t=>x({channel:p,v:1,type:"clipboard-write",id:l(d),payload:{text:t}}),compose:t=>x({channel:p,v:1,type:"compose",id:l(d),payload:t}),attach:t=>x({channel:p,v:1,type:"attach",id:l(d),payload:W(t)}),startSession:async t=>{t.projectId!==void 0&&L(t.projectId);let o=t.worktree;o&&o!==!0&&(o.kind==="existing"?L(o.directory):(o.name!==void 0&&L(o.name,200),o.baseBranch!==void 0&&L(o.baseBranch,200)));let s=await y({channel:p,v:1,type:"start-session",id:l(d),payload:Ke(t)},e.requestTimeoutMs??18e4);if(!Fe(s))throw new a("HOST_REJECTED","Host did not return a session.");return s},prompt:t=>y({channel:p,v:1,type:"prompt",id:l(d),payload:We(t)}).then(o=>{if(!Xe(o))throw new a("HOST_REJECTED","Host did not return a prompt result.");return o}),sessionLink:t=>x({channel:p,v:1,type:"session-link",id:l(d),payload:W(t)}),close:()=>x({channel:p,v:1,type:"close",id:l(d)}),oauthStart:()=>x({channel:p,v:1,type:"oauth-start",id:l(d)}),oauthDisconnect:()=>x({channel:p,v:1,type:"oauth-disconnect",id:l(d)}),request:t=>(be(t.path)?y({channel:p,v:1,type:"request",id:l(d),payload:t}):co()).then(o=>{if(!Ae(o))throw new a("HOST_REJECTED","Host request result was empty.");return o}),serviceRequest:t=>(be(t.path)?y({channel:p,v:1,type:"service-request",id:l(d),payload:t}):co()).then(o=>{if(!Ae(o))throw new a("HOST_REJECTED","Host service request result was empty.");return o}),serviceStatus:()=>y({channel:p,v:1,type:"service-status",id:l(d)}).then(t=>{if(!Qe(t))throw new a("HOST_REJECTED","Host did not return service status.");return t}),readFile:t=>(J(t)?y({channel:p,v:1,type:"file-read",id:l(d),payload:{path:t}}):ke()).then(o=>{if(!Ze(o))throw new a("HOST_REJECTED","Host did not return file content.");return o}),writeFile:(t,o)=>J(t)?o.length>me?Promise.reject(new a("FILE_TOO_LARGE",`Content is over ${me} characters.`)):y({channel:p,v:1,type:"file-write",id:l(d),payload:{path:t,content:o}}).then(s=>{if(!qe(s))throw new a("HOST_REJECTED","Host did not confirm the write.");return s}):ke(),listDir:t=>(J(t)?y({channel:p,v:1,type:"file-list",id:l(d),payload:{path:t}}):ke()).then(o=>{if(!et(o))throw new a("HOST_REJECTED","Host did not return directory entries.");return o}),stat:t=>(J(t)?y({channel:p,v:1,type:"file-stat",id:l(d),payload:{path:t}}):ke()).then(o=>{if(!tt(o))throw new a("HOST_REJECTED","Host did not return file status.");return o}),generate:t=>{let o=t.prompt.trim(),s=t.system?.trim();if(o.length===0||o.length>he)return Promise.reject(new a("HOST_REJECTED",`Prompt must be 1 to ${he} characters.`));if(s!==void 0&&(s.length===0||s.length>xe))return Promise.reject(new a("HOST_REJECTED",`System prompt must be 1 to ${xe} characters.`));let i=t.maxOutputTokens===void 0?void 0:Math.min(ze,Math.max(1,Math.floor(t.maxOutputTokens)));if(i!==void 0&&!Number.isFinite(i))return Promise.reject(new a("HOST_REJECTED","maxOutputTokens must be a number."));let _={prompt:o};return s!==void 0&&(_.system=s),i!==void 0&&(_.maxOutputTokens=i),y({channel:p,v:1,type:"generate",id:l(d),payload:_},e.requestTimeoutMs??je).then(f=>{if(!ot(f))throw new a("HOST_REJECTED","Host did not return generated text.");return f})},setBadge:t=>x({channel:p,v:1,type:"badge",id:l(d),payload:{count:Je(t)}}),setHeight:t=>x({channel:p,v:1,type:"resize",id:l(d),payload:{height:Ye(t)}}),onFileOpen:t=>(de.add(t),Ie||(Ie=!0,r.addEventListener("keydown",gt,!0)),re&&t(re),()=>{de.delete(t)}),onFileSnapshot:t=>(oe=t,()=>{oe===t&&(oe=null)}),onFileSaved:t=>(le.add(t),()=>{le.delete(t)}),reportFileChange:t=>Ce({...b,type:"file-change",payload:{dirty:t.dirty,edited:t.edited}}),requestFileSave:kt,reportFileUnsupported:()=>Ce({...b,type:"file-unsupported"}),dispose:()=>{for(let t of z.keys())I({...b,type:"workspace-unsubscribe",id:l(d),payload:{subscriptionId:t}});z.clear();for(let t of j.keys())I({...b,type:"shells-unsubscribe",id:l(d),payload:{subscriptionId:t}});j.clear(),G=!0,ee=null,te=null,oe=null,de.clear(),le.clear(),Ie&&r.removeEventListener("keydown",gt,!0),r.removeEventListener("message",At),r.removeEventListener("keydown",yt,!0),r.removeEventListener("pointerover",ue),r.removeEventListener("pointermove",ue),r.removeEventListener("pointerout",Ot),r.removeEventListener("focus",vt),r.removeEventListener("blur",Rt);for(let t of V.values())clearTimeout(t.timer),t.reject(new a("HOST_UNAVAILABLE","Host client was disposed."));V.clear(),E.clear(),g.clear(),U.clear(),M.clear(),$.clear(),F.clear(),q.clear(),ae.clear(),ce.clear()}}};var uo=["browser.open","browser.snapshot","browser.click","browser.type","browser.scroll","browser.back","browser.forward","browser.inspect","browser.capture","browser.resize"];var fr=new Set(uo);var Eo=["none","agent","user"];var Sr=new Set(Eo);var Go=[["--oc-bg","background"],["--oc-elevated","elevated"],["--oc-fg","foreground"],["--oc-muted","muted"],["--oc-subtle","subtle"],["--oc-border","border"],["--oc-hover","hover"],["--oc-selection","selection"],["--oc-focus","focus"],["--oc-primary","primary"],["--oc-muted-surface","mutedSurface"],["--oc-elevated-fg","elevatedForeground"],["--oc-active","active"],["--oc-selection-fg","selectionForeground"],["--oc-primary-fg","primaryForeground"],["--oc-primary-text","primaryText"],["--oc-success-text","successText"],["--oc-warning-text","warningText"],["--oc-error-text","errorText"],["--oc-info-text","infoText"],["--oc-success","success"],["--oc-warning","warning"],["--oc-error","error"],["--oc-info","info"],["--oc-font","font"],["--oc-mono","mono"],["--oc-radius","radius"],["--surface-background","background"],["--surface-elevated","elevated"],["--surface-foreground","foreground"],["--surface-muted-foreground","muted"],["--surface-subtle","subtle"],["--interactive-border","border"],["--interactive-hover","hover"],["--interactive-selection","selection"],["--interactive-focus-ring","focus"],["--primary","primary"],["--surface-muted","mutedSurface"],["--surface-elevated-foreground","elevatedForeground"],["--interactive-active","active"],["--interactive-selection-foreground","selectionForeground"],["--primary-foreground","primaryForeground"],["--primary-text","primaryText"],["--success-text","successText"],["--warning-text","warningText"],["--error-text","errorText"],["--info-text","infoText"],["--status-success","success"],["--status-warning","warning"],["--status-error","error"],["--status-info","info"],["--font-sans","font"],["--font-mono","mono"],["--radius","radius"]],No=[["--oc-syntax-keyword","--syntax-keyword","syntaxKeyword"],["--oc-syntax-string","--syntax-string","syntaxString"],["--oc-syntax-number","--syntax-number","syntaxNumber"],["--oc-syntax-function","--syntax-function","syntaxFunction"],["--oc-syntax-type","--syntax-type","syntaxType"],["--oc-syntax-comment","--syntax-comment","syntaxComment"],["--oc-syntax-variable","--syntax-variable","syntaxVariable"],["--oc-syntax-operator","--syntax-operator","syntaxOperator"]],fo=(e,r)=>{r.style.colorScheme=e.mode;for(let[n,S]of Go)r.style.setProperty(n,e.tokens[S]);for(let[n,S,E]of No){let g=e.tokens[E]??"";r.style.setProperty(n,g),r.style.setProperty(S,g)}r.style.setProperty("font-family",e.tokens.font),r.style.setProperty("font-size","0.875rem"),r.style.setProperty("line-height","1.45"),r.style.setProperty("color",e.tokens.foreground)},dt=(e,r)=>{fo(e.theme,r),r.dataset&&(r.dataset.ocSurface=e.surface,r.dataset.ocTheme=e.theme.mode)};var Po={"surface-background":"bg","surface-elevated":"elevated","surface-elevated-foreground":"elevated-fg","surface-foreground":"fg","surface-muted-foreground":"muted","surface-muted":"muted-surface","surface-subtle":"subtle","interactive-border":"border","interactive-hover":"hover","interactive-active":"active","interactive-selection":"selection","interactive-selection-foreground":"selection-fg","interactive-focus-ring":"focus",primary:"primary","primary-foreground":"primary-fg","primary-text":"primary-text","success-text":"success-text","warning-text":"warning-text","error-text":"error-text","info-text":"info-text","status-success":"success","status-warning":"warning","status-error":"error","status-info":"info","font-sans":"font","font-mono":"mono",radius:"radius"},m=(e,r)=>`var(--${e}, var(--oc-${Po[e]}, ${r}))`,D=m("surface-background","transparent"),Oe=m("surface-elevated","transparent"),Y=m("surface-elevated-foreground","inherit"),C=m("surface-foreground","inherit"),T=m("surface-muted-foreground","gray"),Do=m("surface-muted","transparent"),X=m("interactive-border","currentColor"),O=m("interactive-hover","transparent"),B=m("interactive-active","transparent"),lt=m("interactive-selection","transparent"),pt=m("interactive-selection-foreground","inherit"),P=m("primary","currentColor"),ut=m("primary-text","inherit"),Et=m("error-text","inherit"),Ho=m("font-sans","inherit"),ft=m("font-mono","monospace"),ho=m("radius","9px"),_t=`calc(${ho} - 2px)`,_o=`calc(${ho} - 4px)`,h=(e,r,n="transparent")=>`color-mix(in srgb, ${e} ${r}%, ${n})`,So=`background-image: linear-gradient(${O}, ${O});`,St=e=>`box-shadow: inset 0 0 0 1px ${e}, var(--oc-sdk-field-lift);`,Tt="box-shadow: inset 0 0 0 1px var(--oc-sdk-edge), var(--oc-sdk-raised-lift);",To="box-shadow: var(--oc-sdk-lit);",mo=`inset 0 1px 0 0 ${h(C,1.5)}, 0 1px 1px 0 rgb(0 0 0 / 0.28), 0 2px 3px -2px rgb(0 0 0 / 0.2)`,$o=`
:root {
  --oc-sdk-edge: ${h(C,10)};
  --oc-sdk-field-bg: ${Oe};
  --oc-sdk-raised-bg: ${D};
  --oc-sdk-field-lift: inset 0 1px 2px 0 rgb(0 0 0 / 0.04);
  --oc-sdk-raised-lift: 0 1px 2px 0 rgb(0 0 0 / 0.06);
  --oc-sdk-lit: inset 0 1px 0 0 rgb(255 255 255 / 0.45), 0 1px 2px 0 rgb(0 0 0 / 0.08);
  --oc-sdk-float: inset 0 1px 0 0 rgb(255 255 255 / 0.8), inset 0 0 0 1px rgb(0 0 0 / 0.04), 0 0 0 1px rgb(0 0 0 / 0.1), 0 1px 2px -0.5px rgb(0 0 0 / 0.08), 0 4px 8px -2px rgb(0 0 0 / 0.08), 0 12px 20px -4px rgb(0 0 0 / 0.08);
}
:root[data-oc-theme="dark"] {
  --oc-sdk-edge: ${h(C,6)};
  --oc-sdk-field-bg: ${h(D,50,Oe)};
  --oc-sdk-raised-bg: ${Oe};
  --oc-sdk-field-lift: ${mo};
  --oc-sdk-raised-lift: ${mo};
  --oc-sdk-lit: inset 0 1px 0 0 ${h(C,1.5)}, 0 1px 1px 0 rgb(0 0 0 / 0.28), 0 2px 3px -2px rgb(0 0 0 / 0.2);
  --oc-sdk-float: inset 0 1px 0 0 rgb(255 255 255 / 0.06), inset 0 0 0 1px rgb(255 255 255 / 0.08), 0 0 0 1px rgb(0 0 0 / 0.36), 0 1px 1px -0.5px rgb(0 0 0 / 0.22), 0 3px 3px -1.5px rgb(0 0 0 / 0.2), 0 6px 6px -3px rgb(0 0 0 / 0.16);
}`,ye=e=>{let r=m(`status-${e}`,"currentColor");return`
.oc-sdk[data-tone="${e}"], .oc-sdk [data-tone="${e}"] { --oc-sdk-tone: ${r}; --oc-sdk-tone-text: ${m(`${e}-text`,"inherit")}; }`},Fo=`
.oc-sdk { box-sizing: border-box; font-size: 0.875rem; line-height: 1.45; }
.oc-sdk *, .oc-sdk *::before, .oc-sdk *::after { box-sizing: border-box; }
/* :where() keeps the reset at zero specificity so every primitive class below overrides it. */
:where(.oc-sdk) :where(button, input, textarea), :where(button.oc-sdk, input.oc-sdk, textarea.oc-sdk) { font: inherit; color: inherit; margin: 0; }
:where(.oc-sdk) :where(button), :where(button.oc-sdk) { cursor: pointer; background: none; border: 0; padding: 0; }
.oc-sdk button:disabled, button.oc-sdk:disabled, .oc-sdk[aria-disabled="true"], .oc-sdk [aria-disabled="true"] { opacity: .5; pointer-events: none; }

.oc-sdk-btn { display: inline-flex; align-items: center; justify-content: center; gap: 8px; height: 32px; padding: 0 12px; border: 1px solid transparent; font-size: 0.875rem; font-weight: 500; line-height: 1; white-space: nowrap; }
.oc-sdk-btn[data-size="sm"] { gap: 6px; height: 28px; padding: 0 10px; font-size: 0.8125rem; }
.oc-sdk-btn[data-size="xs"] { gap: 4px; height: 24px; padding: 0 8px; font-size: 0.75rem; }
.oc-sdk-btn[data-loading="true"] { opacity: .5; pointer-events: none; }
.oc-sdk-btn > .oc-sdk-spinner-ring { width: 14px; height: 14px; }

.oc-sdk-field { display: flex; flex-direction: column; gap: 4px; min-width: 0; }
.oc-sdk-field-label { font-size: 0.8125rem; font-weight: 500; }
.oc-sdk-field-note { font-size: 0.75rem; }
.oc-sdk-input { display: block; width: 100%; min-width: 0; height: 32px; padding: 0 10px; border: 0; font-size: 0.875rem; line-height: 1.45; appearance: none; }
textarea.oc-sdk-input { height: auto; padding: 8px 10px; resize: vertical; }

.oc-sdk-search { position: relative; min-width: 0; }
.oc-sdk-search .oc-sdk-input { padding-left: 34px; padding-right: 34px; }
.oc-sdk-search-icon { position: absolute; left: 11px; top: 50%; transform: translateY(-50%); pointer-events: none; }
.oc-sdk-search-clear { position: absolute; right: 6px; top: 50%; transform: translateY(-50%); display: none; align-items: center; justify-content: center; width: 24px; height: 24px; }
.oc-sdk-search[data-active="true"] .oc-sdk-search-clear { display: inline-flex; }

.oc-sdk-select { position: relative; display: flex; flex-direction: column; gap: 4px; min-width: 0; }
.oc-sdk-trigger { display: inline-flex; align-items: center; gap: 6px; align-self: flex-start; width: auto; max-width: 100%; min-width: 0; height: 28px; padding: 0 10px; border: 1px solid transparent; font-size: 0.8125rem; text-align: left; }
.oc-sdk-trigger-value { flex: 1 1 auto; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.oc-sdk-trigger-chevron { flex: 0 0 auto; }
.oc-sdk-popup { position: fixed; z-index: 50; display: flex; flex-direction: column; gap: 2px; min-width: 160px; max-width: calc(100vw - 16px); max-height: min(320px, calc(100vh - 16px)); overflow: auto; padding: 4px; border: 1px solid transparent; }
.oc-sdk-popup-search { flex: 0 0 auto; padding: 2px 2px 4px; }
.oc-sdk-popup-search .oc-sdk-input { height: 28px; font-size: 0.8125rem; }
.oc-sdk-option { display: flex; align-items: center; gap: 8px; width: 100%; padding: 6px 8px; font-size: 0.8125rem; text-align: left; }
.oc-sdk-option-label { flex: 1 1 auto; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.oc-sdk-option-hint { flex: 0 0 auto; font-size: 0.75rem; }
.oc-sdk-option-check { flex: 0 0 auto; display: inline-flex; width: 14px; visibility: hidden; }
.oc-sdk-option[aria-selected="true"] > .oc-sdk-option-check { visibility: visible; }
.oc-sdk-popup-empty { padding: 8px; font-size: 0.8125rem; }

.oc-sdk-check { display: inline-flex; align-items: flex-start; gap: 8px; width: 100%; text-align: left; }
.oc-sdk-check-box { flex: 0 0 auto; display: inline-flex; align-items: center; justify-content: center; width: 14px; height: 14px; margin-top: 3px; border: 1px solid transparent; }
.oc-sdk-check-box > svg { display: none; }
.oc-sdk-check[aria-checked="true"] .oc-sdk-check-box > svg { display: block; }
.oc-sdk-check-thumb { flex: 0 0 auto; position: relative; width: 36px; height: 20px; }
.oc-sdk-check-thumb::after { content: ""; position: absolute; top: 2px; left: 2px; width: 16px; height: 16px; }
.oc-sdk-check-text { display: flex; flex-direction: column; min-width: 0; }
.oc-sdk-check-label { font-size: 0.875rem; }
.oc-sdk-check-desc { font-size: 0.75rem; }

.oc-sdk-tabs { display: inline-flex; gap: 2px; padding: 2px; max-width: 100%; overflow: auto; }
.oc-sdk-tab { display: inline-flex; align-items: center; gap: 6px; height: 28px; padding: 0 10px; border: 1px solid transparent; font-size: 0.8125rem; font-weight: 500; white-space: nowrap; }
.oc-sdk-tab-count { font-size: 0.75rem; font-variant-numeric: tabular-nums; }

.oc-sdk-badge { display: inline-flex; align-items: center; padding: 1px 6px; font-size: 11px; font-weight: 500; line-height: 16px; white-space: nowrap; }

.oc-sdk-list { display: flex; flex-direction: column; gap: 1px; min-width: 0; }
.oc-sdk-row { display: flex; align-items: center; gap: 8px; width: 100%; padding: 6px 8px; text-align: left; }
.oc-sdk-row-lead { flex: 0 0 auto; width: 64px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-size: 0.75rem; }
.oc-sdk-row-main { flex: 1 1 auto; min-width: 0; display: flex; flex-direction: column; }
.oc-sdk-row-title { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.oc-sdk-row-sub { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-size: 0.75rem; }
.oc-sdk-row-meta { flex: 0 0 auto; font-size: 0.75rem; font-variant-numeric: tabular-nums; }
.oc-sdk-list-empty { padding: 16px 8px; text-align: center; font-size: 0.8125rem; }

.oc-sdk-empty { display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 4px; padding: 40px 16px; text-align: center; }
.oc-sdk-empty-title { margin: 0; font-size: 0.8125rem; font-weight: 600; }
.oc-sdk-empty-body { margin: 0; max-width: 32rem; font-size: 0.8125rem; }
.oc-sdk-empty-action { margin-top: 12px; }

@keyframes oc-sdk-spin { to { transform: rotate(360deg); } }
.oc-sdk-spinner { display: inline-flex; align-items: center; gap: 8px; font-size: 0.8125rem; }
.oc-sdk-spinner-ring { width: 16px; height: 16px; border: 2px solid transparent; animation: oc-sdk-spin .8s linear infinite; }
.oc-sdk-spinner[data-size="sm"] .oc-sdk-spinner-ring { width: 12px; height: 12px; }

.oc-sdk-banner { display: flex; align-items: flex-start; gap: 12px; padding: 8px 12px; border: 1px solid transparent; }
.oc-sdk-banner-text { flex: 1 1 auto; min-width: 0; display: flex; flex-direction: column; gap: 2px; }
.oc-sdk-banner-title { font-size: 0.8125rem; font-weight: 500; }
.oc-sdk-banner-body { font-size: 0.8125rem; }
.oc-sdk-banner-action { flex: 0 0 auto; }

.oc-sdk-separator { display: flex; align-items: center; gap: 8px; width: 100%; margin: 8px 0; font-size: 0.75rem; }
.oc-sdk-separator::before, .oc-sdk-separator::after { content: ""; flex: 1 1 auto; height: 1px; }
.oc-sdk-separator[data-labeled="false"]::after { display: none; }
.oc-sdk-popup > .oc-sdk-separator { margin: 4px 0; }

.oc-sdk-progress { display: flex; flex-direction: column; gap: 4px; min-width: 0; }
.oc-sdk-progress-label { display: flex; justify-content: space-between; font-size: 0.75rem; font-variant-numeric: tabular-nums; }
.oc-sdk-progress-track { height: 6px; overflow: hidden; }
.oc-sdk-progress-fill { height: 100%; transform-origin: left; transition: transform 200ms ease-out; }

.oc-sdk-menu { position: relative; display: inline-flex; }

.oc-sdk-text { white-space: pre-wrap; overflow-wrap: anywhere; }
.oc-sdk-text img { display: block; max-width: 100%; margin: 8px 0; }
`,xo=`${$o}
.oc-sdk { color: ${C}; font-family: ${Ho}; }
.oc-sdk :focus-visible, .oc-sdk:focus-visible { outline: none; }
.oc-sdk :where(button, a[href], [role="button"], [role="tab"], [role="option"]):focus-visible, button.oc-sdk:focus-visible { ${So} }
.oc-sdk-mono { font-family: ${ft}; }
.oc-sdk-muted { color: ${T}; }
${ye("success")}${ye("warning")}${ye("error")}${ye("info")}
.oc-sdk[data-tone="primary"], .oc-sdk [data-tone="primary"] { --oc-sdk-tone: ${P}; --oc-sdk-tone-text: ${ut}; }

.oc-sdk-btn { border-radius: ${_t}; transition: background 150ms ease-out, color 150ms ease-out; }
.oc-sdk-btn[data-size="xs"] { border-radius: ${_o}; }
.oc-sdk-btn[data-variant="default"] { color: ${ut}; background: ${h(P,10,D)}; border-color: ${h(P,12)}; ${To} }
.oc-sdk-btn[data-variant="default"]:hover { background: ${h(P,16,D)}; }
.oc-sdk-btn[data-variant="default"]:active { background: ${h(P,22,D)}; box-shadow: none; }
.oc-sdk-btn[data-variant="secondary"] { background: ${Do}; color: var(--oc-fg); }
.oc-sdk-btn[data-variant="secondary"]:hover { background-image: linear-gradient(${O}, ${O}); }
.oc-sdk-btn[data-variant="secondary"]:active { background-image: linear-gradient(${B}, ${B}); }
.oc-sdk-btn[data-variant="outline"] { background: var(--oc-sdk-raised-bg); color: ${Y}; border-color: transparent; ${Tt} }
.oc-sdk-btn[data-variant="outline"]:hover { background-image: linear-gradient(${O}, ${O}); }
.oc-sdk-btn[data-variant="outline"]:active { background-image: linear-gradient(${B}, ${B}); box-shadow: inset 0 0 0 1px var(--oc-sdk-edge); }
.oc-sdk-btn[data-variant="ghost"] { background: transparent; }
.oc-sdk-btn[data-variant="ghost"]:hover { background: ${O}; }
.oc-sdk-btn[data-variant="ghost"]:active { background: ${B}; }
.oc-sdk-btn[data-variant="destructive"] { --oc-sdk-tone: ${m("status-error","red")}; color: ${Et}; background: ${h("var(--oc-sdk-tone)",7,D)}; border-color: ${h("var(--oc-sdk-tone)",12)}; ${To} }
.oc-sdk-btn[data-variant="destructive"]:hover { background: ${h("var(--oc-sdk-tone)",9,D)}; }
.oc-sdk-btn[data-variant="destructive"]:active { background: ${h("var(--oc-sdk-tone)",11,D)}; box-shadow: none; }

.oc-sdk-field-note { color: ${T}; }
.oc-sdk-field[data-invalid="true"] .oc-sdk-field-note { color: ${Et}; }
.oc-sdk-input { border-radius: ${_t}; background: var(--oc-sdk-field-bg); color: ${Y}; ${St("var(--oc-sdk-edge)")} transition: background 150ms ease-out; }
.oc-sdk-input::placeholder { color: ${T}; }
.oc-sdk-input:hover:not(:focus) { background-image: linear-gradient(${O}, ${O}); }
.oc-sdk-input:focus, .oc-sdk-input:focus-visible { ${St(h(C,26))} }
.oc-sdk-field[data-invalid="true"] .oc-sdk-input, .oc-sdk-field[data-invalid="true"] .oc-sdk-input:focus { ${St(m("status-error","red"))} }
.oc-sdk-input[data-mono="true"] { font-family: ${ft}; }

.oc-sdk-search-icon { color: ${T}; }
.oc-sdk-search[data-active="true"] .oc-sdk-search-icon { color: ${P}; }
.oc-sdk-search-clear { border-radius: ${_o}; color: ${T}; }
.oc-sdk-search-clear:hover { background: ${O}; color: ${C}; }

.oc-sdk-trigger { border-color: transparent; border-radius: ${_t}; background: var(--oc-sdk-raised-bg); color: ${Y}; ${Tt} transition: background 150ms ease-out; }
.oc-sdk-trigger:hover { background-image: linear-gradient(${O}, ${O}); }
.oc-sdk-trigger[aria-expanded="true"] { background-image: linear-gradient(${B}, ${B}); }
.oc-sdk-trigger-value[data-empty="true"] { color: ${T}; }
.oc-sdk-trigger-chevron { color: ${T}; }
/* The app's dropdown light: lit top, hairline rings and a layered shadow, no border. */
.oc-sdk-popup { --surface-foreground: ${Y}; border-color: transparent; border-radius: 12px; background: ${Oe}; color: ${Y}; box-shadow: var(--oc-sdk-float); }
.oc-sdk-option { border-radius: 8px; }
.oc-sdk-option[data-active="true"] { background: ${O}; }
/* A selected option shows a check mark in the text colour, like the app's own pickers. Options without the mark come
   from bundles built before it existed and keep the selection fill as their only sign of the choice. */
.oc-sdk-option[aria-selected="true"]:not([data-mark]) { background: ${lt}; color: ${pt}; }
.oc-sdk-option-check { color: ${C}; }
.oc-sdk-option[data-destructive="true"] { color: ${Et}; }
.oc-sdk-option[data-destructive="true"][data-active="true"] { background: ${h(m("status-error","red"),10)}; }
.oc-sdk-option-hint { color: ${T}; }
.oc-sdk-popup-empty { color: ${T}; }

/* Checked stays neutral: the mark carries the state, and the primary colour stays with primary actions. */
.oc-sdk-check-box { border-color: ${X}; border-radius: 4px; color: ${C}; transition: border-color 150ms ease-out; }
.oc-sdk-check[aria-checked="true"] .oc-sdk-check-box { border-color: ${h(C,60,X)}; }
.oc-sdk-check-thumb { border-radius: 9999px; background: ${X}; transition: background 150ms ease-out; }
.oc-sdk-check-thumb::after { border-radius: 9999px; background: ${D}; transition: transform 150ms ease-out; }
.oc-sdk-check[aria-checked="true"] .oc-sdk-check-thumb { background: ${P}; }
.oc-sdk-check[aria-checked="true"] .oc-sdk-check-thumb::after { transform: translateX(16px); }
.oc-sdk-check:focus-visible { box-shadow: none; }
.oc-sdk-check:focus-visible .oc-sdk-check-box, .oc-sdk-check:focus-visible .oc-sdk-check-thumb { ${So} }
.oc-sdk-check-desc { color: ${T}; }

.oc-sdk-tabs { border-radius: 10px; }
.oc-sdk-tabs[data-track="true"] { background: ${h(C,4)}; box-shadow: inset 0 1px 2px 0 rgb(0 0 0 / 0.16); }
.oc-sdk-tab { border-radius: 8px; color: ${T}; transition: color 150ms ease-out, background 150ms ease-out; }
.oc-sdk-tab:hover { color: ${C}; }
.oc-sdk-tab[aria-selected="true"] { color: ${pt}; background: ${lt}; border-color: ${X}; }
.oc-sdk-tabs[data-track="true"] .oc-sdk-tab[aria-selected="true"] { color: ${Y}; background: var(--oc-sdk-raised-bg); border-color: transparent; ${Tt} }
.oc-sdk-tab-count { color: ${T}; }

.oc-sdk-badge { border-radius: 9999px; background: ${O}; color: ${T}; }
.oc-sdk-badge[data-tone] { color: var(--oc-sdk-tone-text, var(--oc-sdk-tone)); background: ${h("var(--oc-sdk-tone)",15)}; }

.oc-sdk-row { border-radius: 6px; transition: background 120ms ease-out; }
.oc-sdk-row:hover, .oc-sdk-row[data-active="true"] { background: ${O}; }
.oc-sdk-row[aria-selected="true"] { background: ${lt}; color: ${pt}; }
.oc-sdk-row-lead { font-family: ${ft}; color: ${T}; }
.oc-sdk-row-sub { color: ${T}; }
.oc-sdk-row-meta { color: ${T}; }
.oc-sdk-row[aria-selected="true"] .oc-sdk-row-lead, .oc-sdk-row[aria-selected="true"] .oc-sdk-row-sub, .oc-sdk-row[aria-selected="true"] .oc-sdk-row-meta { color: inherit; opacity: .75; }
.oc-sdk-list-empty { color: ${T}; }

.oc-sdk-empty-body { color: ${T}; }

.oc-sdk-spinner { color: ${T}; }
.oc-sdk-spinner-ring { border-color: ${X}; border-top-color: ${P}; border-radius: 9999px; }

/* Set apart by its tint alone, like the app's banners. */
.oc-sdk-banner { border-color: transparent; border-radius: 8px; background: ${h("var(--oc-sdk-tone)",10)}; }
.oc-sdk-banner-title { color: var(--oc-sdk-tone-text, var(--oc-sdk-tone)); }
.oc-sdk-banner-body { color: ${T}; }

.oc-sdk-separator { color: ${T}; }
.oc-sdk-separator::before, .oc-sdk-separator::after { background: ${h(X,40)}; }

.oc-sdk-progress-label { color: ${T}; }
.oc-sdk-progress-track { border-radius: 9999px; background: ${X}; }
.oc-sdk-progress-fill { border-radius: 9999px; background: var(--oc-sdk-tone, ${P}); }

.oc-sdk-text a { color: ${ut}; text-decoration: underline; text-underline-offset: 2px; }
.oc-sdk-text img { border-radius: 8px; border: 1px solid ${h(X,60)}; }
`,v=`
${Ge}
${Fo}
${xo}`;var bo=ct(),Z=document.querySelector("#root");if(!Z)throw new Error("Missing #root");var Ao=document.createElement("style");Ao.textContent=`
  html, body { margin: 0; background: transparent; color: var(--oc-fg); font: 12px/1.45 var(--oc-font); }
  #root { display: flex; flex-direction: column; gap: 4px; padding: 2px 2px 4px; }
  .row { display: flex; align-items: baseline; gap: 10px; padding: 1px 0; }
  .label { color: color-mix(in srgb, var(--oc-fg) 66%, transparent); min-width: 56px; font-weight: 600; }
  .value { flex: 1; text-align: right; font-variant-numeric: tabular-nums; color: var(--oc-fg); font-weight: 600;
    overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  .note { color: color-mix(in srgb, var(--oc-fg) 76%, transparent); line-height: 1.45; }
  .note.error { color: var(--oc-error); font-weight: 600; }
`;document.head.append(Ao);var ko=async()=>{if(!document.hidden)try{let e=await bo.serviceRequest({method:"GET",path:"/status"});if(e.status!==200)return;let r=JSON.parse(e.body);Z.replaceChildren();for(let n of r.rows??[]){if(n.kind==="note"){let U=document.createElement("div");U.className=n.tone==="warning"||n.tone==="error"?"note error":"note",U.textContent=n.text,Z.append(U);continue}let S=document.createElement("div");S.className="row";let E=document.createElement("span");E.className="label",E.textContent=n.label??"";let g=document.createElement("span");g.className="value",g.textContent=n.value??"",n.tooltip&&(S.title=n.tooltip),S.append(E,g),Z.append(S)}}catch(e){Z.replaceChildren();let r=document.createElement("div");r.className="note error",r.textContent=e instanceof a&&(e.code==="NO_SERVICE"||e.code==="NOT_GRANTED")?"Allow the local service for Basalt in Settings \u2192 Extensions.":"Basalt is not reachable.",Z.append(r)}};bo.onReady(e=>{dt(e,document.documentElement)});setInterval(()=>{ko()},5e3);ko();})();
