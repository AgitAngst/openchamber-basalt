(()=>{var jr=Object.defineProperty;var Kr=(e,o,s)=>o in e?jr(e,o,{enumerable:!0,configurable:!0,writable:!0,value:s}):e[o]=s;var Mo=(e,o,s)=>Kr(e,typeof o!="symbol"?o+"":o,s);var h="openchamber.sdk";var ct="data-oc-scrolling",Mt=`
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
:hover, [${ct}] {
  scrollbar-color: var(--oc-scrollbar-thumb) transparent;
}
/* Chromium's standard scrollbar properties otherwise override its pseudo-elements. */
@supports selector(::-webkit-scrollbar) {
  *, :hover, [${ct}] { scrollbar-width: auto; scrollbar-color: auto; }
  ::-webkit-scrollbar { width: 6px; height: 6px; background: transparent; }
  ::-webkit-scrollbar-track { background: transparent; }
  ::-webkit-scrollbar-thumb {
    background: transparent;
    border-radius: 999px;
    min-width: 24px;
    min-height: 24px;
  }
  :hover::-webkit-scrollbar-thumb, [${ct}]::-webkit-scrollbar-thumb { background: var(--oc-scrollbar-thumb); }
  ::-webkit-scrollbar-thumb:hover { background: var(--oc-scrollbar-thumb-hover); }
  ::-webkit-scrollbar-corner { background: transparent; }
  ::-webkit-scrollbar-button { display: none; width: 0; height: 0; }
}
@media (forced-colors: active) {
  *, :hover, [${ct}] { scrollbar-color: auto; }
  ::-webkit-scrollbar-thumb, ::-webkit-scrollbar-thumb:hover { background: CanvasText; }
}
`;function No(e){let o=e.documentElement;if(o.hasAttribute("data-oc-scrollbar-activity"))return;o.setAttribute("data-oc-scrollbar-activity","");let s=new WeakMap;e.addEventListener("scroll",a=>{let c=a.target===e?o:a.target;if(!(c instanceof Element))return;c.hasAttribute("data-oc-scrolling")||c.setAttribute("data-oc-scrolling","");let u=s.get(c);u!==void 0&&clearTimeout(u),s.set(c,setTimeout(()=>{s.delete(c),c.removeAttribute("data-oc-scrolling")},1e3))},{capture:!0,passive:!0})}var Jr=`(${No.toString()})(document);`;var Do=/^[a-z][a-z0-9-]{0,39}$/;var Go=e=>Object(e)===e&&!Array.isArray(e),Nt=(e,o)=>Object.keys(e).every(s=>o.includes(s)),Po=e=>String(e)===e&&e.length>=1&&e.length<=60,$o=e=>String(e)===e&&e.length>=1&&e.length<=80,Ho=e=>{if(!Array.isArray(e)||e.length>4)return!1;let o=new Set;for(let s of e){if(!Go(s)||!Do.test(s.id)||!Po(s.label)||s.disabled!==void 0&&s.disabled!==!0&&s.disabled!==!1||o.has(s.id))return!1;if(o.add(s.id),s.kind==="button"){if(!Nt(s,["kind","id","label","disabled"]))return!1;continue}if(s.kind!=="select"||!Nt(s,["kind","id","label","value","options","disabled"])||!$o(s.value)||!Array.isArray(s.options)||s.options.length<1||s.options.length>16)return!1;let a=new Set;for(let c of s.options){if(!Go(c)||!Nt(c,["value","label"])||!$o(c.value)||!Po(c.label)||a.has(c.value))return!1;a.add(c.value)}if(!a.has(s.value))return!1}return!0};var Gt=e=>"bytes"in e?e.bytes.byteLength:e.content.length,Fo=(e,o)=>{if(e.path!==o.path||e.readOnly!==o.readOnly)return!1;if(e.encoding==="text"||o.encoding==="text")return e.encoding==="text"&&o.encoding==="text"&&e.content===o.content;if(e.bytes.byteLength!==o.bytes.byteLength)return!1;for(let s=0;s<e.bytes.byteLength;s+=1)if(e.bytes[s]!==o.bytes[s])return!1;return!0};var Xo=/^[A-Za-z0-9_-]{1,80}$/;var Bo=["left","right","top","bottom"];var zo=(e,o=0,s={remaining:16e3})=>{if(--s.remaining<0||o>=32)return!1;if(e===null)return!0;let a=Array.isArray(e)?e:Object(e)===e?Object.values(e):[];for(let c of a)if(!zo(c,o+1,s))return!1;return!0},Pt=e=>{if(e===null||e===!0||e===!1)return!0;if(Array.isArray(e))return Object.keys(e).every(o=>/^(0|[1-9]\d*)$/.test(o)&&Number(o)<e.length)&&e.every(Pt);if(Object(e)===e){let o=Object.getPrototypeOf(e);return(o===null||o===Object.prototype)&&Object.values(e).every(Pt)}return String(e)===e||Number.isFinite(e)},$t=e=>{try{return String(e.id)!==e.id||!Xo.test(e.id)||!Number.isFinite(e.anchor.x)||Math.abs(e.anchor.x)>1e5||!Number.isFinite(e.anchor.y)||Math.abs(e.anchor.y)>1e5||!Number.isFinite(e.anchor.width)||!Number.isFinite(e.anchor.height)||e.anchor.width<=0||e.anchor.height<=0||e.anchor.width>1e5||e.anchor.height>1e5||!Number.isInteger(e.width)||e.width<160||e.width>640||!Number.isInteger(e.height)||e.height<48||e.height>480||e.side!==void 0&&!Bo.includes(e.side)||e.focus!==void 0&&e.focus!==!0&&e.focus!==!1||!zo(e.data)||!Pt(e.data)?!1:JSON.stringify(e.data).length<=16e3}catch{return!1}};var jo=["file","directory","other","missing"],Ht=e=>!!(e&&"sessionId"in e),Ft=e=>!!(e&&"sent"in e&&!("sessionId"in e));var Ko=/^[0-9a-f]{7,64}$/i,Xt=e=>Ko.test(e),dt=500,lt=32e3,Jo=16e3,Wo=128,Yo=200,qo=2e3,Qo=16e3,Zo=80,er=200,tr=16e3;var or=2e3;var Bt=2e4,pt=1024,ut=2e6;var ft=64e3,mt=8e3,zt=4e3;var Vt=9e4;var rr=999,nr=1e4,Ze=500,sr=["HOST_UNAVAILABLE","HOST_TIMEOUT","HOST_REJECTED","DISCONNECTED","DISABLED","BAD_PATH","NO_INTEGRATION","NO_SERVICE","SERVICE_FAILED","REQUEST_FAILED","RESPONSE_TOO_LARGE","NO_SESSION","SESSION_BUSY","NOT_GRANTED","NO_DIRECTORY","NOT_FOUND","FILE_TOO_LARGE","DENIED","NO_MODEL","MODEL_FAILED","UNSUPPORTED"],ir=["stopped","starting","ready","failed"],Wr=new Set(sr),ar=e=>Wr.has(e),cr=e=>e&&ar(e)?e:"HOST_REJECTED",Xe=e=>e===void 0?!1:e===null||e===!0||e===!1||String(e)===e?!0:Number(e)===e?Number.isFinite(e):Array.isArray(e)?e.every(Xe):Object(e)===e?Object.values(e).every(Xe):!1,dr=e=>Xe(e)&&JSON.stringify(e).length<=tr,Vo=e=>e?.trim().slice(0,er)??"",Be=e=>{let o=e.id.trim().slice(0,Wo),s=e.title.trim().slice(0,Yo),a=e.url.trim().slice(0,qo),c=e.text?.trim().slice(0,Qo),u=e.author?.trim().slice(0,Zo),d=e.kind==="pull"?"pull":"issue",_={providerId:e.providerId.trim(),id:o,title:s||o,url:a,kind:d};if(c&&(_.text=c),u&&(_.author=u),d==="pull"){let v=Vo(e.branches?.head),R=Vo(e.branches?.base);v&&R&&(_.branches={head:v,base:R})}return dr(e.data)&&(_.data=e.data),_},jt=e=>{let o=Be(e);return e.projectId&&(o.projectId=e.projectId),e.navigation&&(o.navigation=e.navigation),e.worktree&&(o.worktree=e.worktree),o},Kt=e=>{let o={text:e.text.trim().slice(0,Jo)};return e.send&&(o.send=!0),o},Jt=e=>e===null||!Number.isFinite(e)?null:Math.min(rr,Math.max(0,Math.round(e))),Wt=e=>Number.isFinite(e)?Math.min(nr,Math.max(0,Math.ceil(e))):0;var ze=e=>e.length>0&&e.length<=pt&&!e.includes("\0")&&!e.includes("\\");var bt=e=>!e.startsWith("/")||e.includes("\0")||e.includes("\\")||e.includes("://")||e.length>or?!1:!e.split("/").some(s=>s==="."||s===".."),Yr=new Set(ir),Yt=e=>!!(e&&"status"in e&&Yr.has(String(e.status))&&!("body"in e)),gt=e=>!!(e&&"status"in e&&"body"in e&&Number.isInteger(e.status)),qt=e=>!!(e&&"content"in e&&String(e.content)===e.content),Qt=e=>!!(e&&"written"in e&&e.written===!0),Zt=e=>!!(e&&"entries"in e&&Array.isArray(e.entries)),qr=new Set(jo),eo=e=>!!(e&&"kind"in e&&"size"in e&&qr.has(String(e.kind))&&Number.isFinite(e.size)),to=e=>!!(e&&"text"in e&&String(e.text)===e.text&&!("status"in e)),Qr=new Set(["workspace","shells","ready","directory","session","connection","settings","session-lifecycle","item","resolve","action","status-control-event","popover-closed","file-open","file-snapshot","file-saved"]),Zr=e=>Object(e)===e?e:null,Dt=e=>String(e)===e&&e.length>0,en=e=>{if(!Dt(e.id))return null;if(e.ok===!0){let o={channel:h,v:1,type:"result",id:e.id,ok:!0};return Object(e.payload)===e.payload&&(o.payload=e.payload),o}return e.ok===!1&&Dt(e.error)?{channel:h,v:1,type:"result",id:e.id,ok:!1,error:e.error,code:cr(Dt(e.code)?e.code:void 0)}:null},oo=e=>{let o=Zr(e);return!o||o.channel!==h||o.v!==1?null:o.type==="result"?en(o):!Qr.has(String(o.type))||Object(o.payload)!==o.payload?null:o};var lr=e=>"key"in e&&"metaKey"in e&&"ctrlKey"in e,tn=e=>(e.metaKey||e.ctrlKey)&&!e.altKey&&!e.shiftKey&&e.key.toLowerCase()==="s",b=class extends Error{constructor(s,a){super(a);Mo(this,"code");this.name="HostRequestError",this.code=s}},pr=()=>Promise.reject(new b("BAD_PATH",'Request path must start with "/" and stay on the declared origin.')),xt=()=>Promise.reject(new b("BAD_PATH",`File path must be 1 to ${pt} characters without NUL or backslash.`)),Et=e=>{if(e!==void 0){if(Object(e)!==e||Array.isArray(e)||e.scope!==void 0&&e.scope!=="instance"&&e.scope!=="device")throw new b("HOST_REJECTED",'Storage scope must be "instance" or "device".');return e.scope==="device"?"device":void 0}},g=e=>(e.value+=1,`oc-${e.value}`),ao=(e={})=>{let o=e.target??("window"in globalThis?window:null);if(!o)throw new b("HOST_UNAVAILABLE","No window. connectHost runs in a browser frame.");let s=e.acceptSource??(t=>t===o.parent),a=e.requestTimeoutMs??Bt,c=new Set,u=new Set,d=new Set,_=new Set,v=new Set,R=new Set,z=new Set,V=new Set,C=new Set,H=null,F=null,y=new Set,Ee=new Set,j=null,he=null,me=!1,W=new Map,ce=new Map,te=new Map,K=!1,f={value:0},p=null,J=null,oe=!1,Y=!1,X=null,de=t=>t?{sessionId:t.id,phase:t.busy?"started":"completed"}:null,P=t=>{o.parent.postMessage(t,"*")},T=(t,r)=>{for(let l of t)try{l(r)}catch(m){console.error(m)}},Te=t=>{if(!(t instanceof MessageEvent)||!s(t.source))return;let r=oo(t.data);if(!r)return;if(r.type==="workspace"){let m=ce.get(r.payload.subscriptionId);m&&T([m],r.payload.snapshot);return}if(r.type==="shells"){let m=te.get(r.payload.subscriptionId);m&&T([m],r.payload.snapshot);return}if(r.type==="ready"){p=r.payload,J=de(r.payload.session),T(c,r.payload),T(u,r.payload.directory),T(d,r.payload.session),J&&T(_,J),T(v,r.payload.connection),T(R,r.payload.settings),T(z,r.payload.item);return}if(r.type==="directory"){p&&(p={...p,directory:r.payload.directory}),T(u,r.payload.directory);return}if(r.type==="session"){p&&(p={...p,session:r.payload.session}),r.payload.session?J?.sessionId!==r.payload.session.id&&(J=de(r.payload.session)):J=null,T(d,r.payload.session);return}if(r.type==="session-lifecycle"){J=r.payload,T(_,r.payload);return}if(r.type==="connection"){p&&(p={...p,connection:r.payload.connection}),T(v,r.payload.connection);return}if(r.type==="settings"){p&&(p={...p,settings:r.payload.settings}),T(R,r.payload.settings);return}if(r.type==="item"){p&&(p={...p,item:r.payload.item}),T(z,r.payload.item);return}if(r.type==="status-control-event"){T(V,r.payload);return}if(r.type==="popover-closed"){T(C,r.payload);return}if(r.type==="action"){let m=w=>{K||P({channel:h,v:1,type:"action-result",id:r.id,payload:w})},O=F;if(!O){m({ok:!1,error:"This extension does not handle background actions."});return}Promise.resolve().then(()=>O(r.payload)).then(()=>m({ok:!0}),w=>{let D=(w instanceof Error?w.message:String(w)).trim();m({ok:!1,error:(D||"Action failed.").slice(0,Ze)})});return}if(r.type==="file-open"){let m=r.payload;if(he&&Fo(he,m))return;he=m,T(y,r.payload);return}if(r.type==="file-saved"){T(Ee,r.payload.version);return}if(r.type==="file-snapshot"){let m=D=>{K||P({channel:h,v:1,type:"file-snapshot-result",id:r.id,payload:D})},O=D=>m({error:(D.trim()||"Could not read the edited file.").slice(0,Ze)}),w=j;if(!w){O("This extension does not edit files.");return}Promise.resolve().then(()=>w(r.payload.purpose)).then(D=>{if(Gt(D)>2e7){O(`The file is over ${2e7} ${"bytes"in D?"bytes":"characters"}.`);return}if(D.version.length>256){O(`The snapshot version is over ${256} characters.`);return}m({snapshot:"bytes"in D?{bytes:D.bytes,version:D.version}:{content:D.content,version:D.version}})},D=>O(D instanceof Error?D.message:String(D)));return}if(r.type==="resolve"){let m=w=>{P({channel:h,v:1,type:"resolve-result",id:r.id,payload:w})},O=H;if(!O){m({error:"This extension does not resolve commands."});return}Promise.resolve().then(()=>O(r.payload)).then(w=>m({item:w?Be(w):null}),w=>{let D=(w instanceof Error?w.message:String(w)).trim();m({error:(D||"Command failed.").slice(0,Ze)})});return}let l=W.get(r.id);if(l){if(clearTimeout(l.timer),W.delete(r.id),r.ok){l.resolve(r.payload);return}l.reject(new b(r.code,r.error))}};o.addEventListener("message",Te),P({channel:h,v:1,type:"hello"});let $=(t,r=a)=>K||o.parent===o?Promise.reject(new b("HOST_UNAVAILABLE","No host frame. This page is not in an iframe.")):new Promise((l,m)=>{let O=setTimeout(()=>{W.delete(t.id),m(new b("HOST_TIMEOUT","Host did not answer in time."))},r);W.set(t.id,{resolve:l,reject:m,timer:O}),P(t)}),E=t=>$(t).then(()=>{}),n={channel:h,v:1},k=t=>{!K&&o.parent!==o&&P(t)},q=()=>k({...n,type:"file-save"}),ve=t=>{!lr(t)||!tn(t)||(t.preventDefault(),q())},ke=t=>{!lr(t)||t.key!=="Escape"||p?.surface!=="popover"||!p.popover||(t.preventDefault(),x(p.popover.id,"escape").catch(()=>{}))},le=()=>{let t=p?.surface==="popover"?p.popover:void 0;if(!t)return;let r=oe||Y;X!==r&&(X=r,N(t.id,r).catch(()=>{}))},re=()=>{p?.surface!=="popover"||oe||(oe=!0,le())},qe=t=>{p?.surface!=="popover"||t.relatedTarget!==null||!oe||(oe=!1,le())},Ge=()=>{p?.surface!=="popover"||Y||(Y=!0,le())},Qe=()=>{p?.surface!=="popover"||!Y||(Y=!1,le())},M=(t,r=1024)=>{if(!t.trim()||t.length>r)throw new b("HOST_REJECTED",`Identity must contain 1 to ${r} characters.`)},Fe=async t=>{t.kind!=="projects"&&M(t.projectId);let r=await $({...n,type:"workspace-read",id:g(f),payload:t});if(!r||!("kind"in r)||!("state"in r)||r.kind!==t.kind)throw new b("HOST_REJECTED","Host did not return workspace data.");return r},Pe=async(t,r)=>{t.kind!=="projects"&&M(t.projectId);let l=g(f);ce.set(l,r);try{await E({...n,type:"workspace-subscribe",id:g(f),payload:{subscriptionId:l,query:t}})}catch(m){throw ce.delete(l),K||P({...n,type:"workspace-unsubscribe",id:g(f),payload:{subscriptionId:l}}),m}return()=>{!ce.delete(l)||K||P({...n,type:"workspace-unsubscribe",id:g(f),payload:{subscriptionId:l}})}},at=async(t,r)=>{t.kind==="session"&&M(t.sessionId),t.kind==="project"&&M(t.projectId);let l=g(f);te.set(l,r);try{await E({...n,type:"shells-subscribe",id:g(f),payload:{subscriptionId:l,scope:t}})}catch(m){throw te.delete(l),K||P({...n,type:"shells-unsubscribe",id:g(f),payload:{subscriptionId:l}}),m}return()=>{!te.delete(l)||K||P({...n,type:"shells-unsubscribe",id:g(f),payload:{subscriptionId:l}})}},Ue=async t=>{if("key"in t&&(t.key.length===0||t.key.length>128))throw new b("HOST_REJECTED","Storage key must contain 1 to 128 characters.");if(t.op==="set"&&!Xe(t.value))throw new b("HOST_REJECTED","Storage values must be JSON.");if(t.op==="set"&&new TextEncoder().encode(JSON.stringify(t.value)).length>65536)throw new b("HOST_REJECTED","Storage value exceeds 64 KiB.");if(t.scope==="device"&&p?.features?.deviceStorage!==!0)throw new b("UNSUPPORTED","This host does not support device storage.");let r=await $({...n,type:"storage",id:g(f),payload:t});if(!r||!("storage"in r)||r.op!==t.op)throw new b("HOST_REJECTED","Host did not return storage data.");return r},x=(t,r)=>p?.features?.popovers!==!0&&!(p?.surface==="popover"&&p.popover?.id===t)?Promise.reject(new b("UNSUPPORTED","This host does not support popovers.")):E({...n,type:"popover-close",id:g(f),payload:r?{id:t,reason:r}:{id:t}}),N=(t,r)=>p?.features?.popovers!==!0&&!(p?.surface==="popover"&&p.popover?.id===t)?Promise.reject(new b("UNSUPPORTED","This host does not support popovers.")):E({...n,type:"popover-anchor",id:g(f),payload:{id:t,active:r}});return o.addEventListener("keydown",ke,!0),o.addEventListener("pointerover",re),o.addEventListener("pointermove",re),o.addEventListener("pointerout",qe),o.addEventListener("focus",Ge),o.addEventListener("blur",Qe),{onAction:t=>(F=t,()=>{F===t&&(F=null)}),listProjects:async()=>{let t=await Fe({kind:"projects"});if(t.kind!=="projects")throw new b("HOST_REJECTED","Expected projects.");return t},listWorktrees:async t=>{let r=await Fe({kind:"worktrees",projectId:t});if(r.kind!=="worktrees")throw new b("HOST_REJECTED","Expected worktrees.");return r},listSessions:async t=>{let r=await Fe({kind:"sessions",projectId:t});if(r.kind!=="sessions")throw new b("HOST_REJECTED","Expected sessions.");return r},onProjects:t=>Pe({kind:"projects"},r=>{r.kind==="projects"&&t(r)}),onWorktrees:(t,r)=>Pe({kind:"worktrees",projectId:t},l=>{l.kind==="worktrees"&&r(l)}),onSessions:(t,r)=>Pe({kind:"sessions",projectId:t},l=>{l.kind==="sessions"&&r(l)}),onRunningShells:(t,r)=>at(t,r),readShellOutput:async(t,r)=>{M(t,128);let l=r?.cursor;if(l!==void 0&&(!Number.isInteger(l)||l<0))throw new b("HOST_REJECTED","Shell output cursor must be a non-negative integer.");let m=r?.tailBytes;if(m!==void 0&&(!Number.isInteger(m)||m<1||m>65536))throw new b("HOST_REJECTED",`Shell output tailBytes must be an integer between 1 and ${65536}.`);let w=await $({...n,type:"shell-output",id:g(f),payload:{shellId:t,cursor:l,tailBytes:m}});if(!w||typeof w.output!="string"||!Number.isFinite(w.cursor))throw new b("HOST_REJECTED","Host did not return shell output.");return w},stopShell:async t=>{if(M(t,128),(await $({...n,type:"shell-stop",id:g(f),payload:{shellId:t}}))?.stopped!==!0)throw new b("HOST_REJECTED","Host did not stop the shell.");return{stopped:!0}},openSession:async t=>{M(t),await E({...n,type:"open-session",id:g(f),payload:{sessionId:t}})},storage:{get:async(t,r)=>{let l=Et(r),m={op:"get",key:t};l&&(m.scope=l);let O=await Ue(m);return O.op==="get"&&O.found?O.value:void 0},set:async(t,r,l)=>{let m=Et(l),O={op:"set",key:t,value:r};m&&(O.scope=m),await Ue(O)},delete:async(t,r)=>{let l=Et(r),m={op:"delete",key:t};l&&(m.scope=l),await Ue(m)},keys:async t=>{let r=Et(t),l={op:"keys"};r&&(l.scope=r);let m=await Ue(l);if(m.op!=="keys")throw new b("HOST_REJECTED","Expected storage keys.");return m.keys}},onReady:t=>(c.add(t),p&&t(p),()=>{c.delete(t)}),onDirectory:t=>(u.add(t),p&&t(p.directory),()=>{u.delete(t)}),onSession:t=>(d.add(t),p&&t(p.session),()=>{d.delete(t)}),onSessionLifecycle:t=>(_.add(t),J&&t(J),()=>{_.delete(t)}),onConnection:t=>(v.add(t),p&&t(p.connection),()=>{v.delete(t)}),onSettings:t=>(R.add(t),p&&t(p.settings),()=>{R.delete(t)}),onItem:t=>(z.add(t),p&&t(p.item),()=>{z.delete(t)}),onStatusControl:t=>(V.add(t),()=>{V.delete(t)}),onPopoverClosed:t=>(C.add(t),()=>{C.delete(t)}),setStatusControls:t=>p?.features?.statusControls!==!0?Promise.reject(new b("UNSUPPORTED","This host does not support status controls.")):Ho(t)?E({...n,type:"status-controls",id:g(f),payload:{controls:t}}):Promise.reject(new b("HOST_REJECTED","Status controls must have unique bounded ids and valid selected options.")),openPopover:t=>p?.features?.popovers!==!0?Promise.reject(new b("UNSUPPORTED","This host does not support popovers.")):$t(t)?E({...n,type:"popover-open",id:g(f),payload:t}):Promise.reject(new b("HOST_REJECTED","Popover requests need bounded geometry and JSON data.")),closePopover:x,setPopoverAnchorActive:N,onResolve:t=>(H=t,()=>{H===t&&(H=null)}),toast:t=>{let r=t.message.trim();return!r||r.length>dt?Promise.reject(new b("HOST_REJECTED",`Toast message must contain 1 to ${dt} characters.`)):t.copy&&t.copy!==!0&&(!t.copy.text.length||t.copy.text.length>lt)?Promise.reject(new b("HOST_REJECTED",`Toast copy text must contain 1 to ${lt} characters.`)):E({channel:h,v:1,type:"toast",id:g(f),payload:{...t,message:r}})},openUrl:t=>E({channel:h,v:1,type:"open-url",id:g(f),payload:{url:t}}),openCommit:t=>Xt(t)?E({channel:h,v:1,type:"open-commit",id:g(f),payload:{sha:t}}):Promise.reject(new b("HOST_REJECTED","Commit id must be 7 to 64 hex characters.")),openSurface:t=>E({channel:h,v:1,type:"open-surface",id:g(f),payload:{surfaceId:t}}),writeClipboard:t=>E({channel:h,v:1,type:"clipboard-write",id:g(f),payload:{text:t}}),compose:t=>E({channel:h,v:1,type:"compose",id:g(f),payload:t}),attach:t=>E({channel:h,v:1,type:"attach",id:g(f),payload:Be(t)}),startSession:async t=>{t.projectId!==void 0&&M(t.projectId);let r=t.worktree;r&&r!==!0&&(r.kind==="existing"?M(r.directory):(r.name!==void 0&&M(r.name,200),r.baseBranch!==void 0&&M(r.baseBranch,200)));let l=await $({channel:h,v:1,type:"start-session",id:g(f),payload:jt(t)},e.requestTimeoutMs??18e4);if(!Ht(l))throw new b("HOST_REJECTED","Host did not return a session.");return l},prompt:t=>$({channel:h,v:1,type:"prompt",id:g(f),payload:Kt(t)}).then(r=>{if(!Ft(r))throw new b("HOST_REJECTED","Host did not return a prompt result.");return r}),sessionLink:t=>E({channel:h,v:1,type:"session-link",id:g(f),payload:Be(t)}),close:()=>E({channel:h,v:1,type:"close",id:g(f)}),oauthStart:()=>E({channel:h,v:1,type:"oauth-start",id:g(f)}),oauthDisconnect:()=>E({channel:h,v:1,type:"oauth-disconnect",id:g(f)}),request:t=>(bt(t.path)?$({channel:h,v:1,type:"request",id:g(f),payload:t}):pr()).then(r=>{if(!gt(r))throw new b("HOST_REJECTED","Host request result was empty.");return r}),serviceRequest:t=>(bt(t.path)?$({channel:h,v:1,type:"service-request",id:g(f),payload:t}):pr()).then(r=>{if(!gt(r))throw new b("HOST_REJECTED","Host service request result was empty.");return r}),serviceStatus:()=>$({channel:h,v:1,type:"service-status",id:g(f)}).then(t=>{if(!Yt(t))throw new b("HOST_REJECTED","Host did not return service status.");return t}),readFile:t=>(ze(t)?$({channel:h,v:1,type:"file-read",id:g(f),payload:{path:t}}):xt()).then(r=>{if(!qt(r))throw new b("HOST_REJECTED","Host did not return file content.");return r}),writeFile:(t,r)=>ze(t)?r.length>ut?Promise.reject(new b("FILE_TOO_LARGE",`Content is over ${ut} characters.`)):$({channel:h,v:1,type:"file-write",id:g(f),payload:{path:t,content:r}}).then(l=>{if(!Qt(l))throw new b("HOST_REJECTED","Host did not confirm the write.");return l}):xt(),listDir:t=>(ze(t)?$({channel:h,v:1,type:"file-list",id:g(f),payload:{path:t}}):xt()).then(r=>{if(!Zt(r))throw new b("HOST_REJECTED","Host did not return directory entries.");return r}),stat:t=>(ze(t)?$({channel:h,v:1,type:"file-stat",id:g(f),payload:{path:t}}):xt()).then(r=>{if(!eo(r))throw new b("HOST_REJECTED","Host did not return file status.");return r}),generate:t=>{let r=t.prompt.trim(),l=t.system?.trim();if(r.length===0||r.length>ft)return Promise.reject(new b("HOST_REJECTED",`Prompt must be 1 to ${ft} characters.`));if(l!==void 0&&(l.length===0||l.length>mt))return Promise.reject(new b("HOST_REJECTED",`System prompt must be 1 to ${mt} characters.`));let m=t.maxOutputTokens===void 0?void 0:Math.min(zt,Math.max(1,Math.floor(t.maxOutputTokens)));if(m!==void 0&&!Number.isFinite(m))return Promise.reject(new b("HOST_REJECTED","maxOutputTokens must be a number."));let O={prompt:r};return l!==void 0&&(O.system=l),m!==void 0&&(O.maxOutputTokens=m),$({channel:h,v:1,type:"generate",id:g(f),payload:O},e.requestTimeoutMs??Vt).then(w=>{if(!to(w))throw new b("HOST_REJECTED","Host did not return generated text.");return w})},setBadge:t=>E({channel:h,v:1,type:"badge",id:g(f),payload:{count:Jt(t)}}),setHeight:t=>E({channel:h,v:1,type:"resize",id:g(f),payload:{height:Wt(t)}}),onFileOpen:t=>(y.add(t),me||(me=!0,o.addEventListener("keydown",ve,!0)),he&&t(he),()=>{y.delete(t)}),onFileSnapshot:t=>(j=t,()=>{j===t&&(j=null)}),onFileSaved:t=>(Ee.add(t),()=>{Ee.delete(t)}),reportFileChange:t=>k({...n,type:"file-change",payload:{dirty:t.dirty,edited:t.edited}}),requestFileSave:q,reportFileUnsupported:()=>k({...n,type:"file-unsupported"}),dispose:()=>{for(let t of ce.keys())P({...n,type:"workspace-unsubscribe",id:g(f),payload:{subscriptionId:t}});ce.clear();for(let t of te.keys())P({...n,type:"shells-unsubscribe",id:g(f),payload:{subscriptionId:t}});te.clear(),K=!0,H=null,F=null,j=null,y.clear(),Ee.clear(),me&&o.removeEventListener("keydown",ve,!0),o.removeEventListener("message",Te),o.removeEventListener("keydown",ke,!0),o.removeEventListener("pointerover",re),o.removeEventListener("pointermove",re),o.removeEventListener("pointerout",qe),o.removeEventListener("focus",Ge),o.removeEventListener("blur",Qe);for(let t of W.values())clearTimeout(t.timer),t.reject(new b("HOST_UNAVAILABLE","Host client was disposed."));W.clear(),c.clear(),u.clear(),d.clear(),_.clear(),v.clear(),R.clear(),z.clear(),V.clear(),C.clear()}}};var mr=["browser.open","browser.snapshot","browser.click","browser.type","browser.scroll","browser.back","browser.forward","browser.inspect","browser.capture","browser.resize"];var Wn=new Set(mr);var br=["none","agent","user"];var qn=new Set(br);var on=[["--oc-bg","background"],["--oc-elevated","elevated"],["--oc-fg","foreground"],["--oc-muted","muted"],["--oc-subtle","subtle"],["--oc-border","border"],["--oc-hover","hover"],["--oc-selection","selection"],["--oc-focus","focus"],["--oc-primary","primary"],["--oc-muted-surface","mutedSurface"],["--oc-elevated-fg","elevatedForeground"],["--oc-active","active"],["--oc-selection-fg","selectionForeground"],["--oc-primary-fg","primaryForeground"],["--oc-primary-text","primaryText"],["--oc-success-text","successText"],["--oc-warning-text","warningText"],["--oc-error-text","errorText"],["--oc-info-text","infoText"],["--oc-success","success"],["--oc-warning","warning"],["--oc-error","error"],["--oc-info","info"],["--oc-font","font"],["--oc-mono","mono"],["--oc-radius","radius"],["--surface-background","background"],["--surface-elevated","elevated"],["--surface-foreground","foreground"],["--surface-muted-foreground","muted"],["--surface-subtle","subtle"],["--interactive-border","border"],["--interactive-hover","hover"],["--interactive-selection","selection"],["--interactive-focus-ring","focus"],["--primary","primary"],["--surface-muted","mutedSurface"],["--surface-elevated-foreground","elevatedForeground"],["--interactive-active","active"],["--interactive-selection-foreground","selectionForeground"],["--primary-foreground","primaryForeground"],["--primary-text","primaryText"],["--success-text","successText"],["--warning-text","warningText"],["--error-text","errorText"],["--info-text","infoText"],["--status-success","success"],["--status-warning","warning"],["--status-error","error"],["--status-info","info"],["--font-sans","font"],["--font-mono","mono"],["--radius","radius"]],rn=[["--oc-syntax-keyword","--syntax-keyword","syntaxKeyword"],["--oc-syntax-string","--syntax-string","syntaxString"],["--oc-syntax-number","--syntax-number","syntaxNumber"],["--oc-syntax-function","--syntax-function","syntaxFunction"],["--oc-syntax-type","--syntax-type","syntaxType"],["--oc-syntax-comment","--syntax-comment","syntaxComment"],["--oc-syntax-variable","--syntax-variable","syntaxVariable"],["--oc-syntax-operator","--syntax-operator","syntaxOperator"]],gr=(e,o)=>{o.style.colorScheme=e.mode;for(let[s,a]of on)o.style.setProperty(s,e.tokens[a]);for(let[s,a,c]of rn){let u=e.tokens[c]??"";o.style.setProperty(s,u),o.style.setProperty(a,u)}o.style.setProperty("font-family",e.tokens.font),o.style.setProperty("font-size","0.875rem"),o.style.setProperty("line-height","1.45"),o.style.setProperty("color",e.tokens.foreground)},co=(e,o)=>{gr(e.theme,o),o.dataset&&(o.dataset.ocSurface=e.surface,o.dataset.ocTheme=e.theme.mode)};var nn={"surface-background":"bg","surface-elevated":"elevated","surface-elevated-foreground":"elevated-fg","surface-foreground":"fg","surface-muted-foreground":"muted","surface-muted":"muted-surface","surface-subtle":"subtle","interactive-border":"border","interactive-hover":"hover","interactive-active":"active","interactive-selection":"selection","interactive-selection-foreground":"selection-fg","interactive-focus-ring":"focus",primary:"primary","primary-foreground":"primary-fg","primary-text":"primary-text","success-text":"success-text","warning-text":"warning-text","error-text":"error-text","info-text":"info-text","status-success":"success","status-warning":"warning","status-error":"error","status-info":"info","font-sans":"font","font-mono":"mono",radius:"radius"},I=(e,o)=>`var(--${e}, var(--oc-${nn[e]}, ${o}))`,Ae=I("surface-background","transparent"),_t=I("surface-elevated","transparent"),Ve=I("surface-elevated-foreground","inherit"),pe=I("surface-foreground","inherit"),U=I("surface-muted-foreground","gray"),sn=I("surface-muted","transparent"),Ie=I("interactive-border","currentColor"),Q=I("interactive-hover","transparent"),$e=I("interactive-active","transparent"),lo=I("interactive-selection","transparent"),po=I("interactive-selection-foreground","inherit"),ye=I("primary","currentColor"),uo=I("primary-text","inherit"),fo=I("error-text","inherit"),an=I("font-sans","inherit"),mo=I("font-mono","monospace"),Sr=I("radius","9px"),bo=`calc(${Sr} - 2px)`,xr=`calc(${Sr} - 4px)`,G=(e,o,s="transparent")=>`color-mix(in srgb, ${e} ${o}%, ${s})`,Er=`background-image: linear-gradient(${Q}, ${Q});`,go=e=>`box-shadow: inset 0 0 0 1px ${e}, var(--oc-sdk-field-lift);`,xo="box-shadow: inset 0 0 0 1px var(--oc-sdk-edge), var(--oc-sdk-raised-lift);",hr="box-shadow: var(--oc-sdk-lit);",_r=`inset 0 1px 0 0 ${G(pe,1.5)}, 0 1px 1px 0 rgb(0 0 0 / 0.28), 0 2px 3px -2px rgb(0 0 0 / 0.2)`,cn=`
:root {
  --oc-sdk-edge: ${G(pe,10)};
  --oc-sdk-field-bg: ${_t};
  --oc-sdk-raised-bg: ${Ae};
  --oc-sdk-field-lift: inset 0 1px 2px 0 rgb(0 0 0 / 0.04);
  --oc-sdk-raised-lift: 0 1px 2px 0 rgb(0 0 0 / 0.06);
  --oc-sdk-lit: inset 0 1px 0 0 rgb(255 255 255 / 0.45), 0 1px 2px 0 rgb(0 0 0 / 0.08);
  --oc-sdk-float: inset 0 1px 0 0 rgb(255 255 255 / 0.8), inset 0 0 0 1px rgb(0 0 0 / 0.04), 0 0 0 1px rgb(0 0 0 / 0.1), 0 1px 2px -0.5px rgb(0 0 0 / 0.08), 0 4px 8px -2px rgb(0 0 0 / 0.08), 0 12px 20px -4px rgb(0 0 0 / 0.08);
}
:root[data-oc-theme="dark"] {
  --oc-sdk-edge: ${G(pe,6)};
  --oc-sdk-field-bg: ${G(Ae,50,_t)};
  --oc-sdk-raised-bg: ${_t};
  --oc-sdk-field-lift: ${_r};
  --oc-sdk-raised-lift: ${_r};
  --oc-sdk-lit: inset 0 1px 0 0 ${G(pe,1.5)}, 0 1px 1px 0 rgb(0 0 0 / 0.28), 0 2px 3px -2px rgb(0 0 0 / 0.2);
  --oc-sdk-float: inset 0 1px 0 0 rgb(255 255 255 / 0.06), inset 0 0 0 1px rgb(255 255 255 / 0.08), 0 0 0 1px rgb(0 0 0 / 0.36), 0 1px 1px -0.5px rgb(0 0 0 / 0.22), 0 3px 3px -1.5px rgb(0 0 0 / 0.2), 0 6px 6px -3px rgb(0 0 0 / 0.16);
}`,ht=e=>{let o=I(`status-${e}`,"currentColor");return`
.oc-sdk[data-tone="${e}"], .oc-sdk [data-tone="${e}"] { --oc-sdk-tone: ${o}; --oc-sdk-tone-text: ${I(`${e}-text`,"inherit")}; }`},dn=`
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
`,Tr=`${cn}
.oc-sdk { color: ${pe}; font-family: ${an}; }
.oc-sdk :focus-visible, .oc-sdk:focus-visible { outline: none; }
.oc-sdk :where(button, a[href], [role="button"], [role="tab"], [role="option"]):focus-visible, button.oc-sdk:focus-visible { ${Er} }
.oc-sdk-mono { font-family: ${mo}; }
.oc-sdk-muted { color: ${U}; }
${ht("success")}${ht("warning")}${ht("error")}${ht("info")}
.oc-sdk[data-tone="primary"], .oc-sdk [data-tone="primary"] { --oc-sdk-tone: ${ye}; --oc-sdk-tone-text: ${uo}; }

.oc-sdk-btn { border-radius: ${bo}; transition: background 150ms ease-out, color 150ms ease-out; }
.oc-sdk-btn[data-size="xs"] { border-radius: ${xr}; }
.oc-sdk-btn[data-variant="default"] { color: ${uo}; background: ${G(ye,10,Ae)}; border-color: ${G(ye,12)}; ${hr} }
.oc-sdk-btn[data-variant="default"]:hover { background: ${G(ye,16,Ae)}; }
.oc-sdk-btn[data-variant="default"]:active { background: ${G(ye,22,Ae)}; box-shadow: none; }
.oc-sdk-btn[data-variant="secondary"] { background: ${sn}; color: var(--oc-fg); }
.oc-sdk-btn[data-variant="secondary"]:hover { background-image: linear-gradient(${Q}, ${Q}); }
.oc-sdk-btn[data-variant="secondary"]:active { background-image: linear-gradient(${$e}, ${$e}); }
.oc-sdk-btn[data-variant="outline"] { background: var(--oc-sdk-raised-bg); color: ${Ve}; border-color: transparent; ${xo} }
.oc-sdk-btn[data-variant="outline"]:hover { background-image: linear-gradient(${Q}, ${Q}); }
.oc-sdk-btn[data-variant="outline"]:active { background-image: linear-gradient(${$e}, ${$e}); box-shadow: inset 0 0 0 1px var(--oc-sdk-edge); }
.oc-sdk-btn[data-variant="ghost"] { background: transparent; }
.oc-sdk-btn[data-variant="ghost"]:hover { background: ${Q}; }
.oc-sdk-btn[data-variant="ghost"]:active { background: ${$e}; }
.oc-sdk-btn[data-variant="destructive"] { --oc-sdk-tone: ${I("status-error","red")}; color: ${fo}; background: ${G("var(--oc-sdk-tone)",7,Ae)}; border-color: ${G("var(--oc-sdk-tone)",12)}; ${hr} }
.oc-sdk-btn[data-variant="destructive"]:hover { background: ${G("var(--oc-sdk-tone)",9,Ae)}; }
.oc-sdk-btn[data-variant="destructive"]:active { background: ${G("var(--oc-sdk-tone)",11,Ae)}; box-shadow: none; }

.oc-sdk-field-note { color: ${U}; }
.oc-sdk-field[data-invalid="true"] .oc-sdk-field-note { color: ${fo}; }
.oc-sdk-input { border-radius: ${bo}; background: var(--oc-sdk-field-bg); color: ${Ve}; ${go("var(--oc-sdk-edge)")} transition: background 150ms ease-out; }
.oc-sdk-input::placeholder { color: ${U}; }
.oc-sdk-input:hover:not(:focus) { background-image: linear-gradient(${Q}, ${Q}); }
.oc-sdk-input:focus, .oc-sdk-input:focus-visible { ${go(G(pe,26))} }
.oc-sdk-field[data-invalid="true"] .oc-sdk-input, .oc-sdk-field[data-invalid="true"] .oc-sdk-input:focus { ${go(I("status-error","red"))} }
.oc-sdk-input[data-mono="true"] { font-family: ${mo}; }

.oc-sdk-search-icon { color: ${U}; }
.oc-sdk-search[data-active="true"] .oc-sdk-search-icon { color: ${ye}; }
.oc-sdk-search-clear { border-radius: ${xr}; color: ${U}; }
.oc-sdk-search-clear:hover { background: ${Q}; color: ${pe}; }

.oc-sdk-trigger { border-color: transparent; border-radius: ${bo}; background: var(--oc-sdk-raised-bg); color: ${Ve}; ${xo} transition: background 150ms ease-out; }
.oc-sdk-trigger:hover { background-image: linear-gradient(${Q}, ${Q}); }
.oc-sdk-trigger[aria-expanded="true"] { background-image: linear-gradient(${$e}, ${$e}); }
.oc-sdk-trigger-value[data-empty="true"] { color: ${U}; }
.oc-sdk-trigger-chevron { color: ${U}; }
/* The app's dropdown light: lit top, hairline rings and a layered shadow, no border. */
.oc-sdk-popup { --surface-foreground: ${Ve}; border-color: transparent; border-radius: 12px; background: ${_t}; color: ${Ve}; box-shadow: var(--oc-sdk-float); }
.oc-sdk-option { border-radius: 8px; }
.oc-sdk-option[data-active="true"] { background: ${Q}; }
/* A selected option shows a check mark in the text colour, like the app's own pickers. Options without the mark come
   from bundles built before it existed and keep the selection fill as their only sign of the choice. */
.oc-sdk-option[aria-selected="true"]:not([data-mark]) { background: ${lo}; color: ${po}; }
.oc-sdk-option-check { color: ${pe}; }
.oc-sdk-option[data-destructive="true"] { color: ${fo}; }
.oc-sdk-option[data-destructive="true"][data-active="true"] { background: ${G(I("status-error","red"),10)}; }
.oc-sdk-option-hint { color: ${U}; }
.oc-sdk-popup-empty { color: ${U}; }

/* Checked stays neutral: the mark carries the state, and the primary colour stays with primary actions. */
.oc-sdk-check-box { border-color: ${Ie}; border-radius: 4px; color: ${pe}; transition: border-color 150ms ease-out; }
.oc-sdk-check[aria-checked="true"] .oc-sdk-check-box { border-color: ${G(pe,60,Ie)}; }
.oc-sdk-check-thumb { border-radius: 9999px; background: ${Ie}; transition: background 150ms ease-out; }
.oc-sdk-check-thumb::after { border-radius: 9999px; background: ${Ae}; transition: transform 150ms ease-out; }
.oc-sdk-check[aria-checked="true"] .oc-sdk-check-thumb { background: ${ye}; }
.oc-sdk-check[aria-checked="true"] .oc-sdk-check-thumb::after { transform: translateX(16px); }
.oc-sdk-check:focus-visible { box-shadow: none; }
.oc-sdk-check:focus-visible .oc-sdk-check-box, .oc-sdk-check:focus-visible .oc-sdk-check-thumb { ${Er} }
.oc-sdk-check-desc { color: ${U}; }

.oc-sdk-tabs { border-radius: 10px; }
.oc-sdk-tabs[data-track="true"] { background: ${G(pe,4)}; box-shadow: inset 0 1px 2px 0 rgb(0 0 0 / 0.16); }
.oc-sdk-tab { border-radius: 8px; color: ${U}; transition: color 150ms ease-out, background 150ms ease-out; }
.oc-sdk-tab:hover { color: ${pe}; }
.oc-sdk-tab[aria-selected="true"] { color: ${po}; background: ${lo}; border-color: ${Ie}; }
.oc-sdk-tabs[data-track="true"] .oc-sdk-tab[aria-selected="true"] { color: ${Ve}; background: var(--oc-sdk-raised-bg); border-color: transparent; ${xo} }
.oc-sdk-tab-count { color: ${U}; }

.oc-sdk-badge { border-radius: 9999px; background: ${Q}; color: ${U}; }
.oc-sdk-badge[data-tone] { color: var(--oc-sdk-tone-text, var(--oc-sdk-tone)); background: ${G("var(--oc-sdk-tone)",15)}; }

.oc-sdk-row { border-radius: 6px; transition: background 120ms ease-out; }
.oc-sdk-row:hover, .oc-sdk-row[data-active="true"] { background: ${Q}; }
.oc-sdk-row[aria-selected="true"] { background: ${lo}; color: ${po}; }
.oc-sdk-row-lead { font-family: ${mo}; color: ${U}; }
.oc-sdk-row-sub { color: ${U}; }
.oc-sdk-row-meta { color: ${U}; }
.oc-sdk-row[aria-selected="true"] .oc-sdk-row-lead, .oc-sdk-row[aria-selected="true"] .oc-sdk-row-sub, .oc-sdk-row[aria-selected="true"] .oc-sdk-row-meta { color: inherit; opacity: .75; }
.oc-sdk-list-empty { color: ${U}; }

.oc-sdk-empty-body { color: ${U}; }

.oc-sdk-spinner { color: ${U}; }
.oc-sdk-spinner-ring { border-color: ${Ie}; border-top-color: ${ye}; border-radius: 9999px; }

/* Set apart by its tint alone, like the app's banners. */
.oc-sdk-banner { border-color: transparent; border-radius: 8px; background: ${G("var(--oc-sdk-tone)",10)}; }
.oc-sdk-banner-title { color: var(--oc-sdk-tone-text, var(--oc-sdk-tone)); }
.oc-sdk-banner-body { color: ${U}; }

.oc-sdk-separator { color: ${U}; }
.oc-sdk-separator::before, .oc-sdk-separator::after { background: ${G(Ie,40)}; }

.oc-sdk-progress-label { color: ${U}; }
.oc-sdk-progress-track { border-radius: 9999px; background: ${Ie}; }
.oc-sdk-progress-fill { border-radius: 9999px; background: var(--oc-sdk-tone, ${ye}); }

.oc-sdk-text a { color: ${uo}; text-decoration: underline; text-underline-offset: 2px; }
.oc-sdk-text img { border-radius: 8px; border: 1px solid ${G(Ie,60)}; }
`,Z=`
${Mt}
${dn}
${Tr}`;var mn=3e3,bn=`
  /* Fallbacks first: applyHostReady overrides these inline when the host sends its palette. */
  :root {
    --oc-bg: #faf9f7; --oc-fg: #262521; --oc-muted: #696960; --oc-border: #e2e0dc;
    --oc-primary: #2f6feb; --oc-primary-text: #1f57c4; --oc-elevated: #ffffff; --oc-elevated-fg: #262521;
    --oc-success: #1a7f37; --oc-warning: #9a6700; --oc-error: #b42318;
    --oc-radius: 8px; --oc-font: -apple-system, BlinkMacSystemFont, "Segoe UI", system-ui, sans-serif;
    --oc-mono: ui-monospace, SFMono-Regular, "Cascadia Mono", Consolas, monospace;
  }
  @media (prefers-color-scheme: dark) {
    :root {
      --oc-bg: #1b1b19; --oc-fg: #ece9e2; --oc-muted: #a8a49b; --oc-border: #33322e;
      --oc-primary: #7aa2ff; --oc-primary-text: #a9c1ff; --oc-elevated: #26251f; --oc-elevated-fg: #f2efe8;
      --oc-success: #57d38c; --oc-warning: #e2b34a; --oc-error: #ff8d80;
    }
  }

  html, body { margin: 0; color: var(--oc-fg); font: 13px/1.55 var(--oc-font);
    background: var(--oc-bg); color-scheme: light dark; }
  html, body { height: 100%; overflow-y: auto; overflow-x: hidden; }
  * { box-sizing: border-box; }
  #root { display: flex; flex-direction: column; gap: 14px; padding: 14px 14px 28px; }

  .num { font-variant-numeric: tabular-nums; }
  .muted { color: var(--oc-muted); }
  .label { font-size: 10.5px; font-weight: 650; letter-spacing: .07em; color: color-mix(in srgb, var(--oc-fg) 68%, transparent); text-transform: uppercase; }

  /* Header: one calm status card, so the server state reads at a glance. */
  .head { display: flex; align-items: flex-start; gap: 10px; padding: 13px 14px;
    border: 1px solid var(--oc-border); border-radius: 14px;
    background: color-mix(in srgb, var(--oc-fg) 4%, transparent); }
  .head .titles { flex: 1; min-width: 0; }
  .title { display: flex; align-items: center; gap: 8px; font-size: 16px; font-weight: 700; letter-spacing: -.015em; }
  .dot { width: 9px; height: 9px; border-radius: 50%; background: var(--oc-muted); flex: none; }
  .dot.on { background: var(--oc-success); box-shadow: 0 0 0 3px color-mix(in srgb, var(--oc-success) 18%, transparent); }
  .dot.busy { background: var(--oc-warning); box-shadow: 0 0 0 3px color-mix(in srgb, var(--oc-warning) 18%, transparent); }
  .meta { color: color-mix(in srgb, var(--oc-fg) 72%, transparent); font-size: 11.5px; line-height: 1.45;
    overflow-wrap: anywhere; margin-top: 2px; }
  .pill { font-size: 11px; font-weight: 650; line-height: 20px; padding: 1px 9px; border-radius: 999px; white-space: nowrap;
    background: color-mix(in srgb, var(--oc-fg) 10%, transparent); color: var(--oc-fg); }
  .pill.on { background: color-mix(in srgb, var(--oc-success) 18%, transparent); color: var(--oc-success); }
  .pill.busy { background: color-mix(in srgb, var(--oc-warning) 18%, transparent); color: var(--oc-warning); }
  .pill.off { background: color-mix(in srgb, var(--oc-error) 16%, transparent); color: var(--oc-error); }

  /* Flash line for action results */
  .note { font-size: 12px; line-height: 1.5; padding: 9px 11px; border-radius: 9px;
    border: 1px solid var(--oc-border); background: color-mix(in srgb, var(--oc-fg) 5%, transparent);
    color: color-mix(in srgb, var(--oc-fg) 86%, transparent); }
  .note.error { background: color-mix(in srgb, var(--oc-error) 10%, transparent); border-color: color-mix(in srgb, var(--oc-error) 28%, transparent); color: var(--oc-error); }

  /* At-a-glance stats: a predictable 2x2 grid in the rail. */
  .grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 8px; }
  .stat { display: flex; flex-direction: column; gap: 4px; padding: 11px 12px 12px;
    border: 1px solid var(--oc-border); border-radius: 12px; background: color-mix(in srgb, var(--oc-fg) 4%, transparent); }
  .stat-top { display: flex; align-items: baseline; gap: 6px; }
  .stat-top .label { flex: 1; }
  .big { font-size: 19px; font-weight: 700; line-height: 1.2; letter-spacing: -.015em; color: var(--oc-fg); }
  .sub { color: color-mix(in srgb, var(--oc-fg) 72%, transparent); font-size: 11px; line-height: 1.4;
    overflow-wrap: anywhere; }
  .bar { height: 6px; border-radius: 999px; overflow: hidden; background: color-mix(in srgb, var(--oc-fg) 10%, transparent); }
  .bar > span { display: block; height: 100%; border-radius: 999px; background: var(--oc-primary); transition: width .3s ease; }
  .bar.warn > span { background: var(--oc-warning); }

  /* Server controls: one quiet toolbar card. */
  .actions { display: flex; flex-wrap: wrap; gap: 7px; padding: 9px;
    border: 1px solid var(--oc-border); border-radius: 12px; background: color-mix(in srgb, var(--oc-fg) 4%, transparent); }
  button { font: inherit; font-size: 12px; height: 30px; padding: 0 12px; border-radius: 8px; cursor: pointer;
    border: 1px solid color-mix(in srgb, var(--oc-fg) 12%, transparent);
    background: color-mix(in srgb, var(--oc-fg) 7%, transparent); color: var(--oc-fg); }
  button:hover:not(:disabled) { background: color-mix(in srgb, var(--oc-fg) 13%, transparent); }
  button:disabled { opacity: .45; cursor: default; }
  button.primary { background: color-mix(in srgb, var(--oc-primary) 18%, transparent); border-color: color-mix(in srgb, var(--oc-primary) 30%, transparent);
    color: var(--oc-primary-text, var(--oc-primary)); font-weight: 650; }
  button.primary:hover:not(:disabled) { background: color-mix(in srgb, var(--oc-primary) 27%, transparent); }
  button.danger { color: var(--oc-error); border-color: color-mix(in srgb, var(--oc-error) 22%, transparent); }
  button.danger:hover:not(:disabled) { background: color-mix(in srgb, var(--oc-error) 13%, transparent); }
  button.link { height: auto; padding: 3px 6px; background: none; border-color: transparent; font-size: 11px; color: var(--oc-muted); }
  button.link:hover:not(:disabled) { background: color-mix(in srgb, var(--oc-fg) 7%, transparent); color: var(--oc-fg); text-decoration: none; }
  button:focus-visible, select:focus-visible, textarea:focus-visible, summary:focus-visible {
    outline: 2px solid var(--oc-primary); outline-offset: 2px; }

  /* Models: each one is a card you scan top to bottom - name and state, settings, note. */
  .section { display: flex; flex-direction: column; gap: 8px; }
  .section-head { display: flex; align-items: center; gap: 8px; padding: 0 2px; }
  .section-head .label { flex: 1; }
  .count { font-size: 10.5px; font-weight: 600; line-height: 18px; padding: 0 8px; border-radius: 999px;
    background: color-mix(in srgb, var(--oc-fg) 8%, transparent); color: color-mix(in srgb, var(--oc-fg) 72%, transparent); }
  .models-list { display: flex; flex-direction: column; gap: 10px; }
  .mcard { display: flex; flex-direction: column; gap: 9px; padding: 12px 13px 13px;
    border: 1px solid var(--oc-border); border-radius: 14px; background: color-mix(in srgb, var(--oc-fg) 3.5%, transparent); }
  .mcard.loaded { border-color: color-mix(in srgb, var(--oc-primary) 38%, transparent);
    background: color-mix(in srgb, var(--oc-primary) 8%, transparent);
    box-shadow: inset 3px 0 0 var(--oc-primary); }
  .mhead { display: flex; align-items: center; gap: 8px; }
  .collapse-btn { width: 26px; height: 26px; padding: 0; flex: none; display: grid; place-items: center;
    background: transparent; border-color: transparent; border-radius: 7px; color: var(--oc-muted); }
  .collapse-btn:hover:not(:disabled) { background: color-mix(in srgb, var(--oc-fg) 8%, transparent); color: var(--oc-fg); }
  .chev { width: 7px; height: 7px; margin-top: -3px; border-right: 2px solid currentColor; border-bottom: 2px solid currentColor;
    transform: rotate(45deg); transition: transform .18s ease; }
  .collapse-btn.collapsed .chev { margin-top: 0; margin-left: -3px; transform: rotate(-45deg); }
  .mcard.collapsed { padding-top: 10px; padding-bottom: 10px; }
  .mname { flex: 0 1 auto; max-width: 44%; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;
    font-weight: 650; font-size: 13.5px; letter-spacing: -.005em; }
  .mdir { flex: 1 1 auto; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;
    font-family: var(--oc-mono); font-size: 10.5px; color: color-mix(in srgb, var(--oc-fg) 52%, transparent); }
  .tag { font-size: 10.5px; font-weight: 650; padding: 2px 8px; line-height: 17px; border-radius: 999px;
    background: color-mix(in srgb, var(--oc-fg) 9%, transparent); color: color-mix(in srgb, var(--oc-fg) 74%, transparent); }
  .tag.on { background: color-mix(in srgb, var(--oc-success) 18%, transparent); color: var(--oc-success); }
  .tag.busy { background: color-mix(in srgb, var(--oc-warning) 18%, transparent); color: var(--oc-warning); }
  .tag.error { background: color-mix(in srgb, var(--oc-error) 16%, transparent); color: var(--oc-error); }
  .mcard button { height: 28px; padding: 0 12px; font-size: 11.5px; }
  .mcard button.toggle { width: 44px; height: 24px; padding: 2px; flex: none; cursor: pointer;
    border-radius: 999px; border: 1px solid color-mix(in srgb, var(--oc-fg) 18%, transparent);
    background: color-mix(in srgb, var(--oc-fg) 14%, transparent); }
  .mcard button.toggle:hover:not(:disabled) { background: color-mix(in srgb, var(--oc-fg) 20%, transparent); }
  .mcard button.toggle.on { background: var(--oc-primary); border-color: var(--oc-primary); }
  .mcard button.toggle.on:hover:not(:disabled) { background: color-mix(in srgb, var(--oc-primary) 86%, var(--oc-fg)); }
  .mcard button.toggle.busy { background: color-mix(in srgb, var(--oc-warning) 45%, transparent); border-color: var(--oc-warning); cursor: progress; }
  .toggle .thumb { display: block; width: 18px; height: 18px; border-radius: 50%;
    background: var(--oc-bg); border: 1px solid var(--oc-border);
    transform: translateX(0); transition: transform .18s ease, background .18s ease; }
  .toggle.on .thumb { transform: translateX(20px); }
  .toggle.busy .thumb { transform: translateX(10px); background: var(--oc-warning); border-color: var(--oc-warning); }
  .toggle:disabled { opacity: .5; cursor: default; }
  .mctl { display: flex; flex-wrap: wrap; align-items: flex-end; gap: 8px 14px; padding: 9px 10px;
    border-radius: 10px; background: color-mix(in srgb, var(--oc-fg) 5%, transparent); }
  .field { display: inline-flex; align-items: center; gap: 6px; font-size: 11px; color: color-mix(in srgb, var(--oc-fg) 72%, transparent); }
  .auto-off-field { margin-left: auto; }
  .fname { font-size: 10px; font-weight: 650; letter-spacing: .06em; text-transform: uppercase; white-space: nowrap; }
  select { font: inherit; font-size: 11.5px; height: 28px; padding: 0 4px; border: 1px solid var(--oc-border); border-radius: 7px;
    background: var(--oc-bg); color: var(--oc-fg); cursor: pointer; }
  select:hover:not(:disabled) { border-color: color-mix(in srgb, var(--oc-fg) 24%, transparent); }
  select:disabled { opacity: .45; cursor: default; }
  .running { margin-left: auto; font-size: 10.5px; color: var(--oc-muted); white-space: nowrap; font-variant-numeric: tabular-nums; }
  .mmeta { flex: none; font-size: 10px; color: color-mix(in srgb, var(--oc-fg) 52%, transparent); white-space: nowrap; }
  button.mdir { height: auto; padding: 0; border: 0; border-radius: 4px; background: transparent; text-align: left; }
  button.mdir:hover:not(:disabled) { background: transparent; color: color-mix(in srgb, var(--oc-fg) 78%, transparent); text-decoration: underline; text-underline-offset: 2px; }
  .search-input { font: inherit; font-size: 11.5px; height: 27px; width: 118px; padding: 0 8px; border-radius: 7px;
    border: 1px solid var(--oc-border); background: var(--oc-bg); color: var(--oc-fg); }
  .search-input:focus { outline: none; border-color: var(--oc-primary); }
  button.fav-filter { width: 30px; height: 27px; padding: 0; flex: none; display: grid; place-items: center;
    font-size: 17px; line-height: 1; border-radius: 7px; color: color-mix(in srgb, var(--oc-fg) 45%, transparent); }
  button.fav-filter:hover:not(:disabled) { color: color-mix(in srgb, var(--oc-fg) 78%, transparent); }
  button.fav-filter.fav-on { color: #ca8a04; border-color: color-mix(in srgb, #ca8a04 45%, transparent);
    background: color-mix(in srgb, #ca8a04 12%, transparent); }
  button.fav-filter.fav-on:hover:not(:disabled) { color: #ca8a04; }
  .preset-row { display: flex; flex-wrap: wrap; align-items: center; gap: 6px; }
  .preset-row .plabel { font-size: 10px; font-weight: 650; letter-spacing: .06em; text-transform: uppercase; color: var(--oc-muted); margin-right: 2px; }
  .preset-row button { height: 24px; padding: 0 9px; font-size: 10.5px; }
  .backup-list { display: flex; flex-direction: column; padding: 0 12px 10px; gap: 2px; }
  .backup-row { display: flex; align-items: center; gap: 8px; padding: 4px 0; border-top: 1px solid var(--oc-border); font-size: 11px; }
  .backup-row:first-child { border-top: 0; }
  .backup-name { flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-family: var(--oc-mono); font-size: 10.5px; }
  .backup-meta { color: var(--oc-muted); font-size: 10.5px; white-space: nowrap; }
  .spark { width: 100%; height: 22px; display: block; }
  .spark polyline { fill: none; stroke: var(--oc-primary); stroke-width: 1.6; stroke-linejoin: round; stroke-linecap: round; }
  .bar.vram { background: linear-gradient(90deg, color-mix(in srgb, var(--oc-success) 32%, transparent) 0 65%, color-mix(in srgb, var(--oc-warning) 32%, transparent) 65% 88%, color-mix(in srgb, var(--oc-error) 32%, transparent) 88% 100%); }
  #root.density-compact { gap: 10px; padding-top: 10px; }
  #root.density-compact .stat { padding: 8px 10px 9px; }
  #root.density-compact .mcard { padding: 9px 11px 10px; gap: 7px; }
  #root.density-compact .msum, #root.density-compact .pitem { font-size: 11px; }
  #root.density-compact .head { padding: 10px 12px; }

  /* The note: summary first, then the trade-offs in labelled rows. */
  .mnote { display: flex; flex-direction: column; gap: 7px; }
  .msum { font-size: 12px; line-height: 1.55; color: color-mix(in srgb, var(--oc-fg) 88%, transparent); }
  details.more { margin: 0; }
  details.more > summary { list-style: none; cursor: pointer; font-size: 11px; font-weight: 600;
    color: color-mix(in srgb, var(--oc-fg) 76%, transparent); padding: 6px 8px; border-radius: 7px;
    background: color-mix(in srgb, var(--oc-fg) 6%, transparent); user-select: none; }
  details.more > summary::-webkit-details-marker { display: none; }
  details.more > summary::before { content: "\\25B8  "; display: inline-block; transition: transform .15s ease; }
  details.more[open] > summary::before { transform: rotate(90deg); }
  details.more > summary:hover { color: var(--oc-fg); background: color-mix(in srgb, var(--oc-fg) 9%, transparent); }
  .mlines { display: flex; flex-direction: column; gap: 6px; padding-top: 7px; }
  .pitem { display: block; font-size: 11.5px; line-height: 1.55; padding: 7px 9px 8px;
    border-left: 3px solid transparent; border-radius: 0 8px 8px 0;
    color: color-mix(in srgb, var(--oc-fg) 84%, transparent); }
  .pitem.pros { border-left-color: var(--oc-success); background: color-mix(in srgb, var(--oc-success) 7%, transparent); }
  .pitem.cons { border-left-color: var(--oc-error); background: color-mix(in srgb, var(--oc-error) 7%, transparent); }
  .pitem.best { border-left-color: var(--oc-primary); background: color-mix(in srgb, var(--oc-primary) 8%, transparent); }
  .pk { display: inline-block; min-width: 52px; margin-right: 7px; font-size: 9.5px; font-weight: 700;
    letter-spacing: .07em; text-transform: uppercase; vertical-align: 1px; }
  .pk.pros { color: var(--oc-success); }
  .pk.cons { color: var(--oc-error); }
  .pk.best { color: var(--oc-primary-text, var(--oc-primary)); }
  .mfoot { display: flex; gap: 8px; align-items: center; justify-content: flex-end; }
  .mfoot .spacer { flex: 1; }
  .mcard button.fav-btn { width: 29px; height: 29px; padding: 0; flex: none; display: grid; place-items: center;
    font-size: 23px; line-height: 1; background: transparent; border-color: transparent; border-radius: 8px;
    color: color-mix(in srgb, var(--oc-fg) 45%, transparent); }
  .mcard button.fav-btn:hover:not(:disabled) { background: color-mix(in srgb, var(--oc-fg) 8%, transparent); color: color-mix(in srgb, var(--oc-fg) 78%, transparent); }
  .mcard button.fav-btn.fav-on { color: #ca8a04; }
  .mcard button.fav-btn.fav-on:hover:not(:disabled) { color: #ca8a04; background: color-mix(in srgb, #ca8a04 12%, transparent); }

  .medit { display: flex; flex-direction: column; gap: 9px; padding: 10px;
    border: 1px solid var(--oc-border); border-radius: 10px; background: color-mix(in srgb, var(--oc-fg) 4%, transparent); }
  .mfield { display: flex; flex-direction: column; gap: 3px; }
  textarea { font: inherit; font-size: 11.5px; line-height: 1.5; padding: 7px 8px; border: 1px solid var(--oc-border);
    border-radius: 7px; background: var(--oc-bg); color: var(--oc-fg); resize: vertical; width: 100%; }
  textarea:focus { outline: none; border-color: var(--oc-primary); }
  .mbtns { display: flex; gap: 7px; justify-content: flex-end; }

  /* Logs */
  details.logs { border: 1px solid var(--oc-border); border-radius: 12px; background: color-mix(in srgb, var(--oc-fg) 4%, transparent); }
  details.logs > summary { cursor: pointer; padding: 10px 12px; font-size: 10.5px; font-weight: 650; letter-spacing: .06em;
    color: color-mix(in srgb, var(--oc-fg) 72%, transparent); text-transform: uppercase; list-style: none; border-radius: 12px; }
  details.logs > summary::-webkit-details-marker { display: none; }
  details.logs > summary:hover { color: var(--oc-fg); }
  pre { margin: 0; padding: 0 12px 12px; font: 11px/1.6 var(--oc-mono); color: color-mix(in srgb, var(--oc-fg) 78%, transparent);
    white-space: pre-wrap; word-break: break-word; max-height: 280px; overflow-y: auto; }

  /* Footer hint under the models */
  .hint { color: color-mix(in srgb, var(--oc-fg) 74%, transparent); font-size: 11px; line-height: 1.55;
    padding: 9px 11px; border-radius: 10px; background: color-mix(in srgb, var(--oc-fg) 4%, transparent); }
  .hint .warn { color: var(--oc-warning); font-weight: 600; }
  .empty { color: var(--oc-muted); padding: 14px 12px; font-size: 12px; line-height: 1.5; text-align: center;
    border: 1px dashed var(--oc-border); border-radius: 12px; }

  @media (max-width: 250px) {
    .grid { grid-template-columns: 1fr; }
    .head { flex-direction: column; }
  }
  @media (prefers-reduced-motion: reduce) {
    .bar > span, details.more > summary::before, .toggle .thumb, .chev { transition: none; }
  }
`,B=ao(),Ct=document.querySelector("#root");if(!Ct)throw new Error("Missing #root");var Cr=document.createElement("style");Cr.textContent=bn;document.head.append(Cr);var i=(e,o="",s="")=>{let a=document.createElement(e);return o&&(a.className=o),s&&(a.textContent=s),a},Ao=i("span","dot"),Ur=i("div","title","Basalt");Ur.prepend(Ao);var At=i("div","meta","Reading\u2026"),nt=i("span","pill","\u2026"),Ir=i("div","head"),Lr=i("div","titles");Lr.append(Ur,At);Ir.append(Lr,nt);var Ut=e=>{let o=i("div","big num","\u2014"),s=i("div","sub"),a=i("div","bar"),c=i("span");a.append(c),a.hidden=!0;let u=i("div","stat-top");u.append(i("span","label",e));let d=i("div","stat");return d.append(u,o,s,a),{box:d,value:o,sub:s,bar:a,fill:c}},De=Ut("Model"),Oe=Ut("VRAM"),st=Ut("Decode"),To=Ut("Requests"),Mr=i("div","grid");Mr.append(De.box,Oe.box,st.box,To.box);var Me=document.createElementNS("http://www.w3.org/2000/svg","svg");Me.setAttribute("class","spark num");Me.setAttribute("viewBox","0 0 100 24");Me.setAttribute("preserveAspectRatio","none");Me.hidden=!0;var Nr=document.createElementNS("http://www.w3.org/2000/svg","polyline");Me.append(Nr);st.box.insertBefore(Me,st.bar);var ge=i("button","","Restart server");ge.type="button";var Je=i("button","danger","Stop server");Je.type="button";Je.addEventListener("click",()=>void yo("stop",Je,"stop",null,null,"Confirm stop"));var wo=i("button","","Open Basalt UI");wo.type="button";wo.addEventListener("click",()=>void An());var Gr=i("label","field auto-off-field"),ie=i("select");ie.title="Stop the whole Basalt server after this long without requests; the countdown runs from the last request, or from unloading the last model (0 = off, On unload = right after unload)";ie.setAttribute("aria-label","Auto-off timeout");for(let[e,o]of[[0,"Off"],[-1,"On unload"],[15,"15m"],[30,"30m"],[60,"1h"],[120,"2h"],[240,"4h"]]){let s=i("option","",o);s.value=String(e),ie.append(s)}ie.value="0";ie.addEventListener("change",()=>{ue("autoShutdown",null,ie,{minutes:Number(ie.value)})});Gr.append(i("span","fname","Auto-off"),ie);var Pr=i("div","actions");Pr.append(ge,Je,wo,Gr);var $r=i("div","section"),Oo=i("div","section-head"),gn=i("span","label","Models"),Dr=i("span","count"),Re=i("button","primary","Sync to OpenChamber");Re.type="button";Re.hidden=!0;Re.addEventListener("click",()=>void ue("sync",null,Re));Oo.append(gn,Dr,Re);var We=i("input","search-input");We.type="search";We.placeholder="Search models";We.setAttribute("aria-label","Search models");We.addEventListener("input",()=>{Xr=We.value,ae="init",A&&xe(A)});var Se=i("button","fav-filter","\u2606");Se.type="button";Se.title="Show favorites only";Se.setAttribute("aria-label","Show favorites only");Se.setAttribute("aria-pressed","false");Se.addEventListener("click",()=>{be=!be,Ne(),ae="init",A&&xe(A)});var Ro=i("button","link","Expand all");Ro.type="button";Ro.addEventListener("click",()=>{fe.clear(),Ne(),ae="init",A&&xe(A)});var Co=i("button","link","Collapse all");Co.type="button";Co.addEventListener("click",()=>{for(let e of A?.models??[])e.id&&fe.add(e.id);Ne(),ae="init",A&&xe(A)});var It=i("button","link","Compact");It.type="button";It.addEventListener("click",()=>{Ye=Ye==="compact"?"comfortable":"compact",zr(),Ne()});var Uo=i("button","link","Copy notes");Uo.type="button";Uo.addEventListener("click",async()=>{try{await B.writeClipboard(JSON.stringify(A?.notes??{},null,2)),ee("Model notes copied to the clipboard")}catch{ee("Could not copy the notes",!0)}});Oo.append(We,Se,Ro,Co,It,Uo);var tt=i("div","models-list"),wt=i("div","hint");$r.append(Oo,tt,wt);var Hr=i("details","logs"),xn=i("summary","","Config backups"),Ot=i("div","backup-list");Hr.append(xn,Ot);var Lt=i("details","logs"),Fr=i("summary","","Logs"),vo=i("pre","","Loading\u2026");Lt.append(Fr,vo);var ot=i("div","note");ot.hidden=!0;Ct.append(Ir,ot,Mr,Pr,$r,Hr,Lt);var L=!1,A=null,ae="init",et=new Set,yt=new Map,rt=new Set,fe=new Set,Ce=new Set,Le=[],Xr="",be=!1,Ye="comfortable",Io,vr=!1,kr=null,He=null,Rt=0,yr=null,Ar=null,_o=null,ee=(e,o)=>{ot.textContent=e,ot.hidden=!e,ot.className=o?"note error":"note"},wr=e=>(e/1024).toFixed(1),En=e=>{if(!Number.isFinite(e))return"\u2014";let o=Math.max(0,Math.round(e)),s=Math.floor(o/3600),a=Math.floor(o%3600/60);return s>0?`${s}h ${a}m`:`${a}m ${o%60}s`},Lo=e=>{if(e instanceof b){if(e.code==="NO_SERVICE"||e.code==="NOT_GRANTED")return"Allow the local service for Basalt in Settings \u2192 Extensions.";if(e.code==="DISABLED")return"Basalt is paused in Settings \u2192 Extensions.";if(e.code==="SERVICE_FAILED")return"The Basalt service stopped. It restarts on the next refresh."}return"Could not reach the Basalt service."},hn=e=>e==="loaded"?"on":e==="loading"||e==="starting"||e==="downloading"?"busy":e==="failed"||e==="missing"?"error":"",So=[{value:131072,label:"128k"},{value:262144,label:"256k"},{value:524288,label:"512k"}];var _n=e=>{let o=String(e?.id??"").toLowerCase();return/nemochonk|mistral/.test(o)?["fp8","int8"]:/glimmer/.test(o)?["fp16","int8","fp8","nvfp4"]:["fp16","int8","nvfp4","q4_0","k8v4","k8v5"]},Ke=null,_e=null,Sn=()=>{let e=document.activeElement;return!e||!tt.contains(e)?!1:e.tagName==="SELECT"||e.tagName==="INPUT"||e.tagName==="TEXTAREA"},ko=e=>{if(e){for(let o of A?.models??[])o.id&&o.id!==e&&fe.add(o.id);fe.delete(e),ae="init",Ne()}},Br="basalt-panel-ui-v1",Ne=()=>{try{if(!B.storage)return;B.storage.set(Br,{v:1,collapsed:[...fe],openNotes:[...rt],favorites:[...Ce],favoritesOnly:be,density:Ye},Io).catch(()=>{})}catch{}},Tn=async()=>{try{if(!B.storage)return;let e=await B.storage.get(Br,Io);if(!e||typeof e!="object")return;let o=(s,a)=>{if(Array.isArray(a))for(let c of a)typeof c=="string"&&s.add(c)};o(fe,e.collapsed),o(rt,e.openNotes),o(Ce,e.favorites),typeof e.favoritesOnly=="boolean"&&(be=e.favoritesOnly),(e.density==="compact"||e.density==="comfortable")&&(Ye=e.density)}catch{}},zr=()=>{Ct.classList.toggle("density-compact",Ye==="compact"),It.textContent=Ye==="compact"?"Comfortable":"Compact"},Or=async(e,o)=>{let s=o?null:_e?{..._e}:null;L=!0,ee(o?"Resetting the description...":"Saving the description...");try{let a=JSON.stringify({action:"note",model:e,note:s}),c=await B.serviceRequest({method:"POST",path:"/action",body:a}),u=c.status===200?JSON.parse(c.body):{ok:!1,message:"The service refused the action."};u.ok&&(Ke=null,_e=null),ee(u.message??"",u.ok!==!0),B.toast({kind:u.ok?"success":"error",message:u.message??(u.ok?"Saved":"Failed")})}catch(a){ee(Lo(a),!0)}finally{L=!1,ae="init",await it()}},vn=(e,o)=>{let s=e.id??"model",a=i("div","mnote");if(Ke===s){_e||(_e={summary:"",pros:"",cons:"",best:""});let d=i("div","medit"),_=[["summary","Summary","What the model is, one or two lines"],["pros","Pros","What it is good at / what you gain"],["cons","Cons","Caveats, memory cost, limits"],["best","Best for","Tasks to use this model for"]];for(let[V,C,H]of _){let F=i("label","mfield");F.append(i("span","label",C));let y=i("textarea");y.rows=V==="best"?1:2,y.placeholder=H,y.value=_e[V]??"",y.addEventListener("input",()=>{_e&&(_e[V]=y.value)}),F.append(y),d.append(F)}let v=i("div","mbtns"),R=i("button","primary","Save");R.disabled=L,R.addEventListener("click",()=>void Or(s,!1));let z=i("button","","Cancel");return z.disabled=L,z.addEventListener("click",()=>{Ke=null,_e=null,ae="init",A&&xe(A)}),v.append(R,z),d.append(v),a.append(d),a}if(o){o.summary&&a.append(i("div","msum",o.summary));let d=i("details","more");d.open=rt.has(s),d.addEventListener("toggle",()=>{d.open?rt.add(s):rt.delete(s),Ne()}),d.append(i("summary","","Pros, cons & best use"));let _=i("div","mlines"),v=(R,z,V)=>{let C=i("div","pitem "+R);C.append(i("span","pk "+R,z),document.createTextNode(V)),_.append(C)};o.pros&&v("pros","Pros",o.pros),o.cons&&v("cons","Cons",o.cons),o.best&&v("best","Best for",o.best),_.childElementCount>0&&d.append(_),a.append(d)}let c=i("div","mfoot"),u=i("button","link",o?"Edit":"Add description");if(u.disabled=L,u.addEventListener("click",()=>{Ke=s,fe.delete(s),_e=o?{summary:o.summary||"",pros:o.pros||"",cons:o.cons||"",best:o.best||""}:{summary:"",pros:"",cons:"",best:""},ae="init",A&&xe(A)}),c.append(u),o&&o.custom){let d=i("button","link","Reset");d.title="Drop your description and go back to the built-in one",d.disabled=L,d.addEventListener("click",()=>void Or(s,!0)),c.append(d)}return a.append(c),a},kn=(e,o,s,a,c)=>{let u=e.status?.value??"unknown",d=e.id??"model",_=s?.maxContext??null,v=s?.kv??null,R=s?.model??null,z=s?.sizeBytes??null,V=s?.idleUnload??null,C=s?.maxRunning??1,H=s?.exists===!1&&!s?.pendingDownload,F=fe.has(d)&&Ke!==d,y=i("div",(u==="loaded"&&!e.asleep?"mcard loaded":"mcard")+(F?" collapsed":"")),Ee=i("span","mname",e.id??"model");Ee.title=e.id??"";let j=R?String(R).replace(/\//g,"\\"):"",he=j.lastIndexOf("\\"),me=he>0?j.slice(0,he):"",W=me?i("button","mdir num",me):null;W&&(W.type="button",W.title=`Copy full path: ${j}`,W.setAttribute("aria-label",`Copy model path ${j}`),W.addEventListener("click",async()=>{try{await B.writeClipboard(j),B.toast({kind:"success",message:"Model path copied"})}catch{ee("Could not copy the path",!0)}}));let ce=z?`${(z/1073741824).toFixed(1)} GiB`:"",te=_??e.meta?.n_ctx??null,K=[ce,te?`${Math.round(te/1024)}k`:"",v??""].filter(Boolean).join(" \xB7 "),f=K?i("span","mmeta num",K):null,p=u==="loaded"&&e.asleep?"asleep":u;s?.pendingDownload?p="downloading":H?p="missing":(u==="loading"||u==="starting")&&(p=`${Math.round(Number(c??0))}%`);let J=i("span",`tag ${hn(p==="downloading"?"downloading":H?"missing":u)}`.trim(),p),oe=u==="loaded",Y=u==="loading"||u==="starting",X=i("button","toggle"+(oe?" on":"")+(Y?" busy on":""));X.type="button",X.setAttribute("role","switch"),X.setAttribute("aria-checked",String(oe||Y)),X.setAttribute("aria-label",`${e.id??"model"} ${Y?"loading":oe?"loaded":"unloaded"}`),X.title=Y?"Loading...":oe?"Unload model":"Load model",X.append(i("span","thumb")),oe?X.addEventListener("click",()=>{let x=(A?.status?.activity?.in_flight??0)>0||(A?.status?.concurrency?.running??0)>0,N="unload:"+e.id;if(x&&!(He===N&&Date.now()<Rt)){He=N,Rt=Date.now()+4e3,ee(`Request running - click the switch again to unload ${e.id}`),B.toast({kind:"info",message:"Request running - click again to unload"});return}ue("unload",e.id,X)}):Y||X.addEventListener("click",()=>{ko(e.id),ue("load",e.id,X)}),(!o||L||Y)&&(X.disabled=!0);let de=i("button","collapse-btn"+(F?" collapsed":""));de.type="button",de.setAttribute("aria-expanded",String(!F)),de.setAttribute("aria-label",`${F?"Expand":"Collapse"} ${d} card`),de.title=F?"Expand card":"Collapse card",de.append(i("span","chev")),de.addEventListener("click",()=>{fe.has(d)?fe.delete(d):fe.add(d),Ne(),ae="init",A&&xe(A)});let P=Ce.has(d),T=i("button","fav-btn"+(P?" fav-on":""),P?"\u2605":"\u2606");T.type="button",T.title=P?"Remove from favorites":"Add to favorites",T.setAttribute("aria-label",T.title),T.setAttribute("aria-pressed",String(P)),T.disabled=L,T.addEventListener("click",()=>{Ce.has(d)?Ce.delete(d):Ce.add(d),Ne(),ae="init",A&&xe(A)});let Te=i("div","mhead");Te.append(de,T,Ee,...W?[W]:[],...f?[f]:[],J,X);let $=i("label","field"),E=i("select");E.title="max-context for this model, saved in basalt_config.json";for(let x of So){let N=i("option","",x.label);N.value=String(x.value),E.append(N)}let n=_??e.meta?.n_ctx??So[0].value;if(!So.some(x=>x.value===n)){let x=i("option","",`${Math.round(n/1024)}k`);x.value=String(n),E.prepend(x)}E.value=String(n),(!o||L)&&(E.disabled=!0),E.addEventListener("change",()=>{ue("context",e.id,E,{context:Number(E.value)})}),$.append(i("span","fname","Context"),E);let k=i("label","field"),q=i("select");q.title="KV cache format for this model, saved in basalt_config.json";let ve=_n(e);for(let x of ve){let N=i("option","",x);N.value=x,q.append(N)}let ke=v??ve[0]??"fp16";if(!ve.includes(ke)){let x=i("option","",ke);x.value=ke,q.prepend(x)}q.value=ke,(!o||L)&&(q.disabled=!0),q.addEventListener("change",()=>{ue("kv",e.id,q,{kv:q.value})}),k.append(i("span","fname","KV cache"),q);let le=i("label","field"),re=i("select");re.title="idle-unload for this model, in seconds (saved in basalt_config.json)";let qe=[300,900,1200,3600];for(let x of qe){let N=x===3600?"1h":`${Math.round(x/60)}m`,t=i("option","",N);t.value=String(x),re.append(t)}let Ge=V??1200;if(!qe.includes(Ge)){let x=i("option","",`${Ge}s`);x.value=String(Ge),re.prepend(x)}re.value=String(Ge),(!o||L)&&(re.disabled=!0),re.addEventListener("change",()=>{ue("idleUnload",e.id,re,{seconds:Number(re.value)})}),le.append(i("span","fname","Idle unload"),re);let Qe=i("label","field"),M=i("select");M.title="max-running for this model (parallel requests)";let Fe=/nemochonk|mistral/i.test(d)?[1]:[1,2,4,8];for(let x of Fe){let N=i("option","",`${x} slot${x===1?"":"s"}`);N.value=String(x),M.append(N)}if(!Fe.includes(C)){let x=i("option","",`${C} slots`);x.value=String(C),M.prepend(x)}M.value=String(C),(!o||L)&&(M.disabled=!0),M.addEventListener("change",()=>{ue("maxRunning",e.id,M,{slots:Number(M.value)})}),Qe.append(i("span","fname","Slots"),M);let Pe=i("div","mctl");Pe.append($,k,le,Qe);let at=e.meta?.n_ctx?`${Math.round(e.meta.n_ctx/1024)}k running`:"";at&&Pe.append(i("span","running num",at));let Ue=i("div","preset-row");Ue.append(i("span","plabel","Preset"));for(let[x,N]of[["fast","Fast"],["balanced","Balanced"],["long","Long context"]]){let t=i("button","",N);t.disabled=L||!o,t.addEventListener("click",()=>void ue("preset",e.id,t,{preset:x})),Ue.append(t)}if(y.append(Te),!F){if(y.append(Pe,Ue),u==="loading"){let x=i("div","bar"),N=i("span");N.style.width=`${Math.min(100,Math.max(0,c))}%`,x.append(N),y.append(x)}y.append(vn(e,a))}return y},yn=()=>{if(Le.length<2){Me.hidden=!0;return}let e=Math.min(...Le),s=Math.max(...Le)-e||1,a=Le.map((c,u)=>`${(u/(Le.length-1)*100).toFixed(1)},${(21-(c-e)/s*19).toFixed(1)}`).join(" ");Nr.setAttribute("points",a),Me.hidden=!1},xe=e=>{A=e;let o=e.health??{},s=e.status??{},a=e.models??[],c=e.online===!0,u=a.find(n=>n.status?.value==="loaded"&&!n.asleep)??null,d=a.find(n=>n.status?.value==="loading"||n.status?.value==="starting")??null,_=Number(o.percent??0);Ao.className=c?d?"dot busy":"dot on":"dot",nt.className=c?d?"pill busy":u?"pill on":"pill":"pill off",nt.textContent=c?d?`${Math.round(_)}%`:u?"Loaded":"Idle":"Offline";let v=d??u??a[0]??null,R=v?.meta?.n_ctx??s.context?.native??o.max_context??null,z=e.version?`v${e.version}`:"";At.textContent=c?`${v?.id??o.model??"basalt"}${R?` \xB7 ${Math.round(R/1024)}k ctx`:""}${z?` \xB7 ${z}`:""}`:`${e.base??""} \xB7 not running`,At.title=At.textContent;let V=R?`${Math.round(R/1024)}k ctx`:"";De.value.textContent=d?`${Math.round(_)}%`:u?"Loaded":"Unloaded",De.sub.textContent=d?[`Reading ${d.id??""}`.trim(),V].filter(Boolean).join(" \xB7 "):u?[u.id,V,o.images?"vision":""].filter(Boolean).join(" \xB7 "):["Loads on demand",V].filter(Boolean).join(" \xB7 "),De.sub.title=De.sub.textContent,De.bar.hidden=!d,De.fill.style.width=`${Math.min(100,Math.max(0,_))}%`;let C=s.machine?.gpu??null;if(C){let n=Math.min(100,C.used_mib/Math.max(1,C.total_mib)*100);Oe.value.textContent=`${wr(C.used_mib)} / ${wr(C.total_mib)}`,Oe.sub.textContent=`${n.toFixed(0)}% used${C.temp_c?` \xB7 ${C.temp_c}\xB0C`:""}`,Oe.bar.hidden=!1,Oe.bar.className=n>92?"bar vram warn":"bar vram",Oe.fill.style.width=`${n}%`}else Oe.value.textContent="\u2014",Oe.sub.textContent="No GPU reading",Oe.bar.hidden=!0;let H=s.last_timings?.predicted_per_second;if(st.value.textContent=typeof H=="number"&&H>0?`${H.toFixed(0)}`:"\u2014",st.sub.textContent=typeof H=="number"&&H>0?"tok/s \xB7 last request":"No request yet",typeof H=="number"&&H>0){let n=s.activity?.requests??null;n!==kr&&(kr=n,Le.push(H),Le.length>24&&Le.shift(),yn())}To.value.textContent=String(s.activity?.requests??0),To.sub.textContent=c?`uptime ${En(s.uptime_s)}`:"server offline";let F=e.config?.models??[],y=n=>F.find(k=>k.alias===n)??F.find(k=>typeof k.model=="string"&&k.model.split(/[\\/]/).pop()?.replace(/\.basalt$/i,"")===n),Ee=n=>y(n)?.maxContext??null,j=n=>y(n)?.kv??null,he=n=>y(n)?.model??null,me=s.started??null;me!==null&&_o!==null&&me!==_o&&(et.clear(),yt.clear()),me!==null&&(_o=me);for(let n of a)yt.has(n.id)?et.has(n.id)&&j(n.id)===yt.get(n.id)&&et.delete(n.id):yt.set(n.id,j(n.id)??"fp16");let ce=(u??a.find(n=>n.status?.value==="loaded")??null)?.id??null,te=d?.id??null;te&&te!==Ar&&ko(te),ce&&ce!==yr&&ko(ce),Ar=te,yr=ce;let K=e.notes??{},f=Xr.trim().toLowerCase(),p=n=>{let k=n.status?.value;return k==="loading"||k==="starting"?0:k==="loaded"?1:Ce.has(n.id)?2:3},J=a.filter(n=>!be||Ce.has(n.id)).filter(n=>!f||[n.id??"",y(n.id)?.model??"",K[n.id]?.summary??""].join(" ").toLowerCase().includes(f)).slice().sort((n,k)=>p(n)-p(k)||String(n.id??"").localeCompare(String(k.id??"")));Dr.textContent=a.length?f||be?`${J.length}/${a.length}`:`${a.length}`:"";let oe=c?`${L?"b":""}|${Ke??""}|${f}|${[...Ce].sort().join(",")}|${[...fe].sort().join(",")}|${J.map(n=>`${n.id}:${n.status?.value}:${n.meta?.n_ctx}:${Ee(n.id)}:${j(n.id)}:${he(n.id)}:${y(n.id)?.sizeBytes??""}:${y(n.id)?.idleUnload??""}:${y(n.id)?.maxRunning??""}:${JSON.stringify(K[n.id]??null)}`).join("|")}`:"offline";if(oe!==ae&&!Sn())if(ae=oe,tt.replaceChildren(),J.length===0)tt.append(i("div","empty",c?be?"No favorite models yet - mark one with the star next to its name.":f?"No models match the search.":"No models in the config.":"Start the server to list models."));else for(let n of J)tt.append(kn(n,c,y(n.id),K[n.id]??null,_));wt.replaceChildren(),wt.append(i("div","","KV in VRAM: 128k ~ 1.5 GiB - 256k ~ 3 GiB (experts move deeper into RAM) - 512k ~ 6 GiB (tight on 16 GB)"));let Y=a.map(n=>({id:n.id,saved:Ee(n.id),running:n.meta?.n_ctx??null})).filter(n=>n.saved&&n.running&&n.saved!==n.running),X=a.map(n=>n.id).filter(n=>et.has(n));if(Y.length>0||X.length>0){let n=[];for(let k of Y)n.push(`${Math.round(k.saved/1024)}k for ${k.id}`);for(let k of X)n.push(`kv ${j(k)??""} for ${k}`.trim());wt.append(i("div","warn",`Saved ${n.join(", ")} - press Restart server`))}Ot.replaceChildren();let de=e.backups??[];if(de.length===0)Ot.append(i("div","empty","No backups yet - they appear after the first context or KV change."));else for(let n of de){let k=i("div","backup-row"),q=i("span","backup-name",n.name);q.title=n.name;let ve=new Date(n.mtime),ke=i("span","backup-meta num",`${ve.toLocaleDateString()} ${ve.toLocaleTimeString([],{hour:"2-digit",minute:"2-digit"})} \xB7 ${(n.size/1024).toFixed(0)} KiB`),le=i("button","link","Restore");le.title="Restore this config (the current one is saved first)",le.addEventListener("click",()=>void yo("restore:"+n.name,le,"restoreBackup",null,{backup:n.name},"Confirm restore")),k.append(q,ke,le),Ot.append(k)}let P=e.opencode?.ids??[],T=a.map(n=>n.id).filter(Boolean),Te=T.filter(n=>!P.includes(n)),$=P.filter(n=>!T.includes(n));Re.hidden=Te.length===0&&$.length===0,Re.textContent=Te.length>0?`Add ${Te.length} to OpenChamber`:"Sync OpenChamber",Re.disabled=L||!c,Re.title=e.opencode?.error?e.opencode.error:`Rewrites providers.basalt.models in ${e.opencode?.path??"the OpenCode config"}`,Se.textContent=be?"\u2605":"\u2606",Se.classList.toggle("fav-on",be),Se.setAttribute("aria-pressed",String(be)),Se.title=be?"Showing favorites only - click to show all":"Show favorites only",ge.textContent=c?"Restart server":"Start server",ge.onclick=()=>{c?yo("restart",ge,"restart",null,null,"Confirm restart"):ue("start",null,ge)},ge.disabled=L,Je.disabled=L||!c;let E=String(e.autoShutdownMinutes??0);if(ie.value!==E){if(![...ie.options].some(n=>n.value===E)){let n=i("option","",`${E}m`);n.value=E,ie.append(n)}ie.value=E}ie.disabled=L},Rr=e=>{ee(e,!0),Ao.className="dot",nt.className="pill off",nt.textContent="Offline",ge.textContent="Start server",ge.onclick=()=>{ue("start",null,ge)},ge.disabled=L,Je.disabled=!0,ie.disabled=L},it=async()=>{if(!(document.hidden||Ct.getBoundingClientRect().width===0))try{let e=await B.serviceRequest({method:"GET",path:"/state"});if(e.status!==200){Rr("The Basalt service answered with an error.");return}ee(""),xe(JSON.parse(e.body)),Lt.open&&await Vr()}catch(e){Rr(Lo(e))}},Vr=async()=>{try{let e=await B.serviceRequest({method:"GET",path:"/logs?lines=80"});if(e.status!==200)return;let o=JSON.parse(e.body),s=[...(o.service??[]).slice(-5),...o.server??[]];vo.textContent=s.length?s.join(`
`):"No log lines yet."}catch{vo.textContent="Could not read the logs."}},An=async()=>{try{await B.openUrl((A&&A.base)||"http://127.0.0.1:8080")}catch{ee("Could not open the Basalt page.",!0)}},ue=async(e,o,s,a)=>{L=!0;let c=s.tagName==="BUTTON"&&!s.classList.contains("toggle"),u=c?s.textContent:"";c&&(s.textContent=e==="load"?"Loading\u2026":"Working\u2026"),A&&xe(A),ee(e==="load"?`Loading ${o??"the model"}\u2026`:"Working\u2026");try{let d={action:e,...o?{model:o}:{},...a??{}},_=await B.serviceRequest({method:"POST",path:"/action",body:JSON.stringify(d)}),v=_.status===200?JSON.parse(_.body):{ok:!1,message:"The service refused the action."};v.ok&&(e==="kv"||e==="preset")&&o&&et.add(o),ee(v.message??"",v.ok!==!0),B.toast({kind:v.ok?"success":"error",message:v.message??(v.ok?"Done":"Failed")})}catch(d){let _=Lo(d);ee(_,!0),B.toast({kind:"error",message:_})}finally{L=!1,c&&(s.textContent=u),ae="init",await it()}},yo=(e,o,s,a,c,u)=>{let d=Date.now();if(He===e&&d<Rt)return He=null,ue(s,a,o,c);He=e,Rt=d+4e3;let _=o.textContent;return o.textContent=u,ee("Click again to confirm"),B.toast({kind:"info",message:"Click again to confirm"}),setTimeout(()=>{He===e&&(He=null,o.textContent=_,ee(""))},4100),Promise.resolve()};Fr.addEventListener("click",()=>{Lt.open&&Vr()});B.onReady(e=>{co(e,document.documentElement),Io=e.features?.deviceStorage===!0?{scope:"device"}:void 0,vr||(vr=!0,Tn().then(()=>{zr(),ae="init",A&&xe(A)}))});setInterval(()=>{it()},mn);document.addEventListener("visibilitychange",()=>{document.hidden||it()});it();})();
