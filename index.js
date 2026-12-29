var ns=Object.defineProperty;var bn=e=>{throw TypeError(e)};var rs=(e,t,n)=>t in e?ns(e,t,{enumerable:!0,configurable:!0,writable:!0,value:n}):e[t]=n;var w=(e,t,n)=>rs(e,typeof t!="symbol"?t+"":t,n),Dt=(e,t,n)=>t.has(e)||bn("Cannot "+n);var u=(e,t,n)=>(Dt(e,t,"read from private field"),n?n.call(e):t.get(e)),R=(e,t,n)=>t.has(e)?bn("Cannot add the same private member more than once"):t instanceof WeakSet?t.add(e):t.set(e,n),x=(e,t,n,r)=>(Dt(e,t,"write to private field"),r?r.call(e,n):t.set(e,n),n),D=(e,t,n)=>(Dt(e,t,"access private method"),n);var Sn=(e,t,n,r)=>({set _(o){x(e,t,o,n)},get _(){return u(e,t,r)}});import{AsyncLocalStorage as ss}from"node:async_hooks";function os(){const{process:e,Deno:t}=globalThis;return!(typeof(t==null?void 0:t.noColor)=="boolean"?t.noColor:e!==void 0&&"NO_COLOR"in(e==null?void 0:e.env))}const ar="__COMPOSED_HANDLER",ir=e=>e.length>1,cr=e=>e.__COMPOSED_HANDLER?cr(e[ar]):e,as=e=>e.name||(ir(e)?"[middleware]":"[handler]"),is=e=>e.routes.map(({path:t,method:n,handler:r})=>{const o=cr(r);return{path:t,method:n,name:as(o),isMiddleware:ir(o)}}),cs=(e,t)=>{const n=os(),r={};let o=0,s=0;is(e).filter(({isMiddleware:a})=>!a).map(a=>{const i=`${a.method}-${a.path}`;if((r[i]||(r[i]=[])).push(a),!(r[i].length>1))return o=Math.max(o,a.method.length),s=Math.max(s,a.path.length),{method:a.method,path:a.path,routes:r[i]}}).forEach(a=>{if(!a)return;const{method:i,path:c,routes:l}=a,f=n?`\x1B[32m${i}\x1B[0m`:i;console.log(`${f} ${" ".repeat(o-i.length)} ${c}`)})},ls=e=>(e.status(404),e.render("404 Not Found")),us=Object.freeze(Object.defineProperty({__proto__:null,default:ls},Symbol.toStringTag,{value:"Module"})),ds=(e,t)=>"getResponse"in e?e.getResponse():(console.error(e.message),t.status(500),t.render("Internal Server Error")),fs=Object.freeze(Object.defineProperty({__proto__:null,default:ds},Symbol.toStringTag,{value:"Module"})),Re={Stringify:1,BeforeStream:2,Stream:3},j=(e,t)=>{const n=new String(e);return n.isEscaped=!0,n.callbacks=t,n},hs=/[&<>'"]/,Et=async(e,t)=>{let n="";t||(t=[]);const r=await Promise.all(e);for(let o=r.length-1;n+=r[o],o--,!(o<0);o--){let s=r[o];if(s==null||typeof s=="boolean")continue;if(typeof s=="number"){n+=s;continue}typeof s=="object"&&t.push(...s.callbacks||[]);const a=s.isEscaped;if(s=await(typeof s=="object"?s.toString():s),typeof s=="object"&&t.push(...s.callbacks||[]),s.isEscaped??a)n+=s;else{const i=[n];de(s,i),n=i[0]}}return j(n,t)},de=(e,t)=>{const n=e.search(hs);if(n===-1){t[0]+=e;return}let r,o,s=0;for(o=n;o<e.length;o++){switch(e.charCodeAt(o)){case 34:r="&quot;";break;case 39:r="&#39;";break;case 38:r="&amp;";break;case 60:r="&lt;";break;case 62:r="&gt;";break;default:continue}t[0]+=e.substring(s,o)+r,s=o+1}t[0]+=e.substring(s,o)},lr=e=>{const t=e.callbacks;if(!(t!=null&&t.length))return e;const n=[e],r={};return t.forEach(o=>o({phase:Re.Stringify,buffer:n,context:r})),n[0]},At=async(e,t,n,r,o)=>{typeof e=="object"&&!(e instanceof String)&&(e instanceof Promise||(e=e.toString()),e instanceof Promise&&(e=await e));const s=e.callbacks;if(!(s!=null&&s.length))return Promise.resolve(e);o?o[0]+=e:o=[e];const a=Promise.all(s.map(i=>i({phase:t,buffer:o,context:r}))).then(i=>Promise.all(i.filter(Boolean).map(c=>At(c,t,!1,r,o))).then(()=>o[0]));return n?j(await a,s):a},ps=(e,...t)=>{const n=[""];for(let r=0,o=e.length-1;r<o;r++){n[0]+=e[r];const s=Array.isArray(t[r])?t[r].flat(1/0):[t[r]];for(let a=0,i=s.length;a<i;a++){const c=s[a];if(typeof c=="string")de(c,n);else if(typeof c=="number")n[0]+=c;else{if(typeof c=="boolean"||c===null||c===void 0)continue;if(typeof c=="object"&&c.isEscaped)if(c.callbacks)n.unshift("",c);else{const l=c.toString();l instanceof Promise?n.unshift("",l):n[0]+=l}else c instanceof Promise?n.unshift("",c):de(c.toString(),n)}}}return n[0]+=e.at(-1),n.length===1?"callbacks"in n?j(lr(j(n[0],n.callbacks))):j(n[0]):Et(n,n.callbacks)},cn=Symbol("RENDERER"),Kt=Symbol("ERROR_HANDLER"),P=Symbol("STASH"),ur=Symbol("INTERNAL"),ms=Symbol("MEMO"),Ct=Symbol("PERMALINK"),dr=Symbol("RENDERED_JSX"),gs=new Map([["className","class"],["htmlFor","for"],["crossOrigin","crossorigin"],["httpEquiv","http-equiv"],["itemProp","itemprop"],["fetchPriority","fetchpriority"],["noModule","nomodule"],["formAction","formaction"]]),vt=e=>gs.get(e)||e,ys=/[\s"'<>/=`\\\x00-\x1f\x7f-\x9f]/,It=new Set,wn=1024,bs=/^[!?]|[\s"'<>/=`\\\x00-\x1f\x7f-\x9f]/,An=new Set,Ss=256,Ke=(e,t,n)=>{e.size>=t&&e.clear(),e.add(n)},ws=e=>An.has(e)?!0:typeof e!="string"?!1:e.length===0?!0:bs.test(e)?!1:(Ke(An,Ss,e),!0),As=e=>{if(It.has(e))return!0;const t=e.length;if(t===0)return!1;for(let n=0;n<t;n++){const r=e.charCodeAt(n);if(!(r>=97&&r<=122||r>=65&&r<=90||r>=48&&r<=57||r===45||r===95||r===46||r===58))return ys.test(e)?!1:(Ke(It,wn,e),!0)}return Ke(It,wn,e),!0},Cs=/[\s"'():;\\/\[\]{}\x00-\x1f\x7f-\x9f]/,Pt=new Set,Cn=1024,vs=e=>{if(Pt.has(e))return!0;const t=e.length;if(t===0)return!1;for(let n=0;n<t;n++){const r=e.charCodeAt(n);if(!(r>=97&&r<=122||r>=65&&r<=90||r>=48&&r<=57||r===45||r===95))return Cs.test(e)?!1:(Ke(Pt,Cn,e),!0)}return Ke(Pt,Cn,e),!0},xs=/[;"'\\/\[\](){}]/,Es=e=>{if(!xs.test(e))return!1;let t=0;const n=[];for(let r=0,o=e.length;r<o;r++){const s=e.charCodeAt(r);if(s===92){if(r===o-1)return!0;r++}else if(t!==0){if(s===10||s===12||s===13)return!0;s===t&&(t=0)}else if(s===47&&e.charCodeAt(r+1)===42){const a=e.indexOf("*/",r+2);if(a===-1)return!0;r=a+1}else if(s===34||s===39)t=s;else if(s===40)n.push(41);else if(s===91)n.push(93);else{if(s===123||s===125)return!0;if(s===41||s===93){if(n[n.length-1]!==s)return!0;n.pop()}else if(s===59&&n.length===0)return!0}}return t!==0||n.length!==0},fr=(e,t)=>{for(const[n,r]of Object.entries(e)){const o=n[0]==="-"||!/[A-Z]/.test(n)?n:n.replace(/[A-Z]/g,a=>`-${a.toLowerCase()}`);if(!vs(o))continue;if(r==null){t(o,null);continue}let s;if(typeof r=="number")s=o.match(/^(?:a|border-im|column(?:-c|s)|flex(?:$|-[^b])|grid-(?!.*gap)(?:ar|[^a])|font-w|li|or|sca|st|ta|wido|z)|ty$/)?`${r}`:`${r}px`;else if(typeof r=="string"){if(Es(r))continue;s=r}else continue;t(o,s)}},vn=e=>(e[ur]=!0,e),hr=e=>({value:t,children:n})=>{if(!n)return;const r={children:[{tag:vn(()=>{e.push(t)}),props:{}}]};Array.isArray(n)?r.children.push(...n.flat()):r.children.push(n),r.children.push({tag:vn(()=>{e.pop()}),props:{}});const o={tag:"",props:r,type:""};return o[Kt]=s=>{throw e.pop(),s},o},pr=e=>{const t=[e],n=hr(t);return n.values=t,n.Provider=n,he.push(n),n},he=[];let xn=!1,Tt,qt,Vt=0,Jt=!1;const ln=()=>{if(xn)return Tt;xn=!0;const e=globalThis;let t;for(const n of[()=>{var r,o,s;return(s=(o=(r=e.process)==null?void 0:r.getBuiltinModule)==null?void 0:o.call(r,"node:async_hooks"))==null?void 0:s.AsyncLocalStorage},()=>{var r,o,s,a;return(a=(s=(o=(r=e.process)==null?void 0:r.mainModule)==null?void 0:o.require)==null?void 0:s.call(o,"node:async_hooks"))==null?void 0:a.AsyncLocalStorage}]){try{t=n()}catch{}if(t)break}return t&&(Tt=new t),Tt},at=()=>{var e;return((e=ln())==null?void 0:e.getStore())||qt},mr=()=>{Vt>0&&!Jt&&(Jt=!0,console.warn("hono/jsx: AsyncLocalStorage is unavailable in this runtime, so useContext() after an await in an async component falls back to the context default value during server-side rendering. To get provided values across await boundaries, use a runtime with AsyncLocalStorage (Node.js >= 20.16, Deno, Bun, or Cloudflare Workers with the nodejs_compat flag)."))},Zt=(e,t)=>{if(!e)return mr(),t.values;let n=e.get(t);return n||(n=[t.values[0]],e.set(t,n)),n},gr=(e,t)=>{if(!e)return mr(),t.values.at(-1);const n=e.get(t);return n!=null&&n.length?n.at(-1):t.values[0]},ks=e=>(e?he.filter(t=>e.has(t)):he).map(t=>[t,gr(e,t)]),Rs=(e,t,n)=>kt(()=>{const r=at(),o=n.map(([a,i])=>{const c=Zt(r,a);return c.push(i),c}),s=()=>{o.forEach(a=>{a.pop()})};try{const a=e();return a instanceof Promise?a.finally(s):(s(),a)}catch(a){throw s(),a}},t),kt=(e,t)=>{if(at())return e();const n=t??new WeakMap,r=ln();if(r)return r.run(n,e);qt=n;let o;try{o=e()}finally{qt=void 0}return!Jt&&o instanceof Promise&&(Vt++,o=o.finally(()=>{Vt--})),o},Ds=()=>{const e=at(),t=ks(e);return n=>Rs(n,e,t)},Rt=e=>{const t=[e],n=r=>{const o=()=>typeof r.children=="string"?dn([r.children]):Gs(r.children)?Us(r.children):r.children?(Array.isArray(r.children)?new Ar("",{},r.children):r.children).toString():j(""),s=at(),a=s&&ln();if(s&&a){const l=new WeakMap;for(const h of he){const d=s.get(h);d&&l.set(h,[...d])}Zt(l,n).push(r.value);const f=a.run(l,o);return f instanceof Promise?f.then(h=>j(h,h.callbacks)):j(f)}const i=Zt(s,n);i.push(r.value);let c;try{c=o()}catch(l){throw i.pop(),l}return c instanceof Promise?c.finally(()=>i.pop()).then(l=>j(l,l.callbacks)):(i.pop(),j(c))};return n.values=t,n.Provider=n,n[cn]=hr(t),he.push(n),n},Ae=e=>gr(at(),e),xt={title:[],script:["src"],style:["data-href"],link:["href"],meta:["name","httpEquiv","charset","itemProp"]},Xt={},Qt="data-precedence",yr=e=>e.rel==="stylesheet"&&"precedence"in e,br=(e,t)=>e==="link"?t:xt[e].length>0;var En=Object.defineProperty,Is=(e,t)=>{let n={};for(var r in e)En(n,r,{get:e[r],enumerable:!0});return En(n,Symbol.toStringTag,{value:"Module"}),n};const it=e=>Array.isArray(e)?e:[e];var Lt=Is({button:()=>Ms,form:()=>js,input:()=>Ns,link:()=>Os,meta:()=>_s,script:()=>Ts,style:()=>Ls,title:()=>Ps});const kn=new WeakMap,Rn=(e,t,n,r)=>({buffer:o,context:s})=>{if(!o)return;const a=kn.get(s)||{};kn.set(s,a);const i=a[e]||(a[e]=[]);let c=!1;const l=xt[e],f=br(e,r!==void 0);if(f){e:for(const[,h]of i)if(!(e==="link"&&!(h.rel==="stylesheet"&&h["data-precedence"]!==void 0))){for(const d of l)if(((h==null?void 0:h[d])??null)===(n==null?void 0:n[d])){c=!0;break e}}}if(c?o[0]=o[0].replaceAll(t,""):f||e==="link"?i.push([t,n,r]):i.unshift([t,n,r]),o[0].indexOf("</head>")!==-1){let h;if(e==="link"||r!==void 0){const d=[];h=i.map(([y,,A],E)=>{if(A===void 0)return[y,Number.MAX_SAFE_INTEGER,E];let C=d.indexOf(A);return C===-1&&(d.push(A),C=d.length-1),[y,C,E]}).sort((y,A)=>y[1]-A[1]||y[2]-A[2]).map(([y])=>y)}else h=i.map(([d])=>d);h.forEach(d=>{o[0]=o[0].replaceAll(d,"")}),o[0]=o[0].replace(/(?=<\/head>)/,()=>h.join(""))}},ct=(e,t,n)=>dn([new H(e,n,it(t??[]))]),lt=(e,t,n,r)=>{if("itemProp"in n)return ct(e,t,n);let{precedence:o,blocking:s,...a}=n;o=r?o??"":void 0,r&&(a[Qt]=o);const i=new H(e,a,it(t||[])).toString();return i instanceof Promise?i.then(c=>j(c,[...c.callbacks||[],Rn(e,c,a,o)])):j(i,[Rn(e,i,a,o)])},Ps=({children:e,...t})=>{const n=un();if(n){const r=Ae(n);if(r==="svg"||r==="head")return new H("title",t,it(e??[]))}return lt("title",e,t,!1)},Ts=({children:e,...t})=>{const n=un();return["src","async"].some(r=>!t[r])||n&&Ae(n)==="head"?ct("script",e,t):lt("script",e,t,!1)},Ls=({children:e,...t})=>["href","precedence"].every(n=>n in t)?(t["data-href"]=t.href,delete t.href,lt("style",e,t,!0)):ct("style",e,t),Os=({children:e,...t})=>["onLoad","onError"].some(n=>n in t)||t.rel==="stylesheet"&&(!("precedence"in t)||"disabled"in t)?ct("link",e,t):lt("link",e,t,yr(t)),_s=({children:e,...t})=>{const n=un();return n&&Ae(n)==="head"?ct("meta",e,t):lt("meta",e,t,!1)},Sr=(e,{children:t,...n})=>new H(e,n,it(t??[])),js=e=>(typeof e.action=="function"&&(e.action=Ct in e.action?e.action[Ct]:void 0),Sr("form",e)),wr=(e,t)=>(typeof t.formAction=="function"&&(t.formAction=Ct in t.formAction?t.formAction[Ct]:void 0),Sr(e,t)),Ns=e=>wr("input",e),Ms=e=>wr("button",e);let qe;const un=()=>qe,$s=e=>/[A-Z]/.test(e)&&e.match(/^(?:al|basel|clip(?:Path|Rule)$|co|do|fill|fl|fo|gl|let|lig|i|marker[EMS]|o|pai|pointe|sh|st[or]|text[^L]|tr|u|ve|w)/)?e.replace(/([A-Z])/g,"-$1").toLowerCase():e,Fs=["area","base","br","col","embed","hr","img","input","keygen","link","meta","param","source","track","wbr"],Ws=new Set(["allowfullscreen","async","autofocus","autoplay","checked","controls","default","defer","disabled","download","formnovalidate","hidden","inert","ismap","itemscope","loop","multiple","muted","nomodule","novalidate","open","playsinline","readonly","required","reversed","selected","shadowrootclonable","shadowrootdelegatesfocus","shadowrootserializable"]),Dn=(e,t)=>e.then(n=>{if(typeof n!="string"&&!Array.isArray(n)&&!(n instanceof H))return n;const r=Array.isArray(n)?n:[n],o=()=>{const s=[""];return We(r,s),s.length===1?j(s[0],s.callbacks):Et(s,s.callbacks)};return t?t(o):kt(o)}),Bs=e=>(e[dr]=!0,e),In=e=>e instanceof String&&e.isEscaped&&!(dr in e),Pn=e=>{const t=e.toString();return t instanceof Promise?t.then(String):String(t)},Hs=(e,t,n,r,o)=>{if(!(n==="ref"||r===null||r===void 0)){if(typeof r=="boolean"&&Ws.has(n)){r&&(e[0]+=`${t}${n}=""`);return}if(typeof r=="function"){if(!n.startsWith("on"))throw new Error(`Invalid prop '${n}' of type 'function' supplied to ${o?`'${o}'`:"a JSX element"}.`);return}if(e[0]+=`${t}${n}="`,n==="style"&&typeof r=="object"){let s="";fr(r,(a,i)=>{i!=null&&(s+=`${s?";":""}${a}:${i}`)}),de(s,e)}else if(typeof r=="string")de(r,e);else if(typeof r=="number"||In(r))e[0]+=`${r}`;else{const s=r instanceof Promise?r.then(a=>typeof a=="object"&&a!==null&&!In(a)?Pn(a):a):Pn(r);if(s instanceof Promise){e.unshift('"',s);return}de(s,e)}e[0]+='"'}},We=(e,t)=>{for(let n=0,r=e.length;n<r;n++){const o=e[n];if(typeof o=="string")de(o,t);else{if(typeof o=="boolean"||o===null||o===void 0)continue;if(o instanceof H)o.toStringToBuffer(t);else if(typeof o=="number")t[0]+=o;else if(o.isEscaped){t[0]+=o;const s=o.callbacks;s&&(t.callbacks||(t.callbacks=[]),t.callbacks.push(...s))}else o instanceof Promise?t.unshift("",o):Array.isArray(o)&&We(o,t)}}},dn=e=>kt(()=>{const t=[""];return We(e,t),t.length===1?j(t[0],t.callbacks):Et(t,t.callbacks)}),Gs=e=>typeof e=="object"&&e!==null&&!Array.isArray(e)&&!(e instanceof H)&&!(e instanceof Promise)&&!e.isEscaped&&typeof e.toString=="function",Us=e=>{const t=e.toString(),n=r=>dn([String(r)]);return t instanceof Promise?t.then(n):n(t)};var H=class{constructor(e,t,n){w(this,"tag");w(this,"props");w(this,"key");w(this,"children");w(this,"isEscaped",!0);if(typeof e!="function"&&!ws(e))throw new Error(`Invalid JSX tag name: ${e}`);this.tag=e,this.props=t,this.children=n}get type(){return this.tag}get ref(){return this.props.ref||null}toString(){return kt(()=>{const t=[""];return this.toStringToBuffer(t),t.length===1?"callbacks"in t?lr(j(t[0],t.callbacks)).toString():t[0]:Et(t,t.callbacks).then(Bs)})}toStringToBuffer(e){const t=this.tag,n=this.props;let{children:r}=this;e[0]+=`<${t}`;const o=t==="svg"||qe&&Ae(qe)==="svg"?s=>$s(vt(s)):s=>vt(s);for(let[s,a]of Object.entries(n))if(s=o(s),!!As(s)&&s!=="children")if(s==="dangerouslySetInnerHTML"&&typeof a=="object"&&a!==null&&"__html"in a){if(r.length>0)throw new Error("Can only set one of `children` or `props.dangerouslySetInnerHTML`.");r=[j(a.__html)]}else Hs(e," ",s,a,t);if(Fs.includes(t)&&r.length===0){e[0]+="/>";return}e[0]+=">",We(r,e),e[0]+=`</${t}>`}},Ot=class extends H{toStringToBuffer(e){const{children:t}=this,n={...this.props};t.length&&(n.children=t.length===1?t[0]:t);const r=this.tag.call(null,n);typeof r=="boolean"||r==null||(r instanceof Promise?he.length===0?e.unshift("",Dn(r)):e.unshift("",Dn(r,Ds())):r instanceof H?r.toStringToBuffer(e):Array.isArray(r)?We(r,e):typeof r=="number"||r.isEscaped?(e[0]+=r,r.callbacks&&(e.callbacks||(e.callbacks=[]),e.callbacks.push(...r.callbacks))):de(r,e))}},Ar=class extends H{toStringToBuffer(e){We(this.children,e)}};const Yt=(e,t,...n)=>{t??(t={}),n.length&&(t.children=n.length===1?n[0]:n);const r=t.key;delete t.key;const o=pt(e,t,n);return o.key=r,o};let Tn=!1;const pt=(e,t,n)=>{if(!Tn){for(const r in Xt)Lt[r][cn]=Xt[r];Tn=!0}return typeof e=="function"?new Ot(e,t,n):Lt[e]?new Ot(Lt[e],t,n):e==="svg"||e==="head"?(qe||(qe=Rt("")),new H(e,t,[new Ot(qe,{value:e},n)])):new H(e,t,n)},Ne=({children:e})=>new Ar("",{children:e},Array.isArray(e)?e:e?[e]:[]),zs=e=>!!(e&&typeof e=="object"&&"tag"in e&&"props"in e);function p(e,t,n){let r;if(!t||!("children"in t))r=pt(e,t,[]);else{const o=t.children;r=Array.isArray(o)?pt(e,t,o):pt(e,t,[o])}return r.key=n,r}const _t=0,jt=2,Nt=3,Mt=new WeakMap,fn=(e,t)=>!e||!t||e.length!==t.length||t.some((n,r)=>n!==e[r]);let Ks;const Ln=[],Ve=e=>{var a;const t=()=>typeof e=="function"?e():e,n=Me.at(-1);if(!n)return[t(),()=>{}];const[,r]=n,o=(a=r[P][1])[_t]||(a[_t]=[]),s=r[P][0]++;return o[s]||(o[s]=[t(),i=>{const c=Ks,l=o[s];if(typeof i=="function"&&(i=i(l[0])),!Object.is(i,l[0]))if(l[0]=i,Ln.length){const[f,h]=Ln.at(-1);Promise.all([f===3?r:gt([f,!1,c],r),h]).then(([d])=>{if(!d||!(f===2||f===3))return;const y=d.vC;requestAnimationFrame(()=>{setTimeout(()=>{y===d.vC&&gt([f===3?1:0,!1,c],d)})})})}else gt([0,!1,c],r)}])},qs=(e,t,n)=>{var l;const r=Me.at(-1);if(!r)return;const[,o]=r,s=(l=o[P][1])[1]||(l[1]=[]),a=o[P][0]++,[i,,c]=s[a]||(s[a]=[]);if(fn(i,n)){c&&c();const f=()=>{h[e]=void 0,h[2]=t()},h=[n,void 0,void 0,void 0,void 0];h[e]=f,s[a]=h}},On=(e,t)=>qs(3,e,t),hn=(e,t)=>{var i;const n=Me.at(-1);if(!n)return e;const[,r]=n,o=(i=r[P][1])[jt]||(i[jt]=[]),s=r[P][0]++,a=o[s];return fn(a==null?void 0:a[1],t)?o[s]=[e,t]:e=o[s][0],e},Vs=e=>{const t=Mt.get(e);if(t){if(t.length===2)throw t[1];return t[0]}throw e.then(n=>Mt.set(e,[n]),n=>Mt.set(e,[void 0,n])),e},Js=(e,t)=>{var i;const n=Me.at(-1);if(!n)return e();const[,r]=n,o=(i=r[P][1])[Nt]||(i[Nt]=[]),s=r[P][0]++,a=o[s];return fn(a==null?void 0:a[1],t)&&(o[s]=[e(),t]),o[s][0]},Je="_hp",Zs={Change:"Input",DoubleClick:"DblClick"},Xs={svg:"2000/svg",math:"1998/Math/MathML"},Me=[],He=new WeakMap;let $e;const Qs=()=>$e,M=e=>"t"in e,$t={onClick:["click",!1]},_n=e=>{if(!e.startsWith("on"))return;if($t[e])return $t[e];const t=e.match(/^on([A-Z][a-zA-Z]+?(?:PointerCapture)?)(Capture)?$/);if(t){const[,n,r]=t;return $t[e]=[(Zs[n]||n).toLowerCase(),!!r]}},jn=(e,t)=>$e&&e instanceof SVGElement&&/[A-Z]/.test(t)&&(t in e.style||t.match(/^(?:o|pai|str|u|ve)/))?t.replace(/([A-Z])/g,"-$1").toLowerCase():t,Cr=e=>e==null||e===!1?null:e,Ys=(e,t)=>{"value"in t&&(e.value=Cr(t.value),!e.multiple&&e.selectedIndex===-1&&(e.selectedIndex=0))},Nn=e=>e instanceof DOMException&&e.name==="InvalidCharacterError",eo=(e,t,n)=>{var r,o;t||(t={});for(let s in t){const a=t[s];if(s!=="children"&&(!n||n[s]!==a)){s=vt(s);const i=_n(s);if(i){if((n==null?void 0:n[s])!==a&&(n&&e.removeEventListener(i[0],n[s],i[1]),a!=null)){if(typeof a!="function")throw new Error(`Event handler for "${s}" is not a function`);e.addEventListener(i[0],a,i[1])}}else if(s==="dangerouslySetInnerHTML"&&a)e.innerHTML=a.__html;else if(s==="ref"){(r=He.get(e))==null||r();let c;typeof a=="function"?c=a(e)||(()=>a(null)):a&&"current"in a&&(a.current=e,c=()=>a.current=null),He.set(e,c)}else if(s==="style"){const c=e.style;typeof a=="string"?c.cssText=a:(c.cssText="",a!=null&&fr(a,c.setProperty.bind(c)))}else{if(s==="value"){const l=e.nodeName;if(l==="SELECT")continue;if((l==="INPUT"||l==="TEXTAREA")&&(e.value=Cr(a),l==="TEXTAREA")){e.textContent=a;continue}}else(s==="checked"&&e.nodeName==="INPUT"||s==="selected"&&e.nodeName==="OPTION")&&(e[s]=a);const c=jn(e,s);try{a==null||a===!1?e.removeAttribute(c):a===!0?e.setAttribute(c,""):typeof a=="string"||typeof a=="number"?e.setAttribute(c,a):e.setAttribute(c,a.toString())}catch(l){if(!Nn(l))throw l}}}}if(n)for(let s in n){const a=n[s];if(s!=="children"&&!(s in t)){s=vt(s);const i=_n(s);if(i)e.removeEventListener(i[0],a,i[1]);else if(s==="ref")(o=He.get(e))==null||o(),He.delete(e);else try{e.removeAttribute(jn(e,s))}catch(c){if(!Nn(c))throw c}}}},to=(e,t)=>{t[P][0]=0,Me.push([e,t]);const n=t.tag[cn]||t.tag,r=n.defaultProps?{...n.defaultProps,...t.props}:t.props;try{return[n.call(null,r)]}finally{Me.pop()}},vr=(e,t,n,r,o)=>{var s,a;(s=e.vR)!=null&&s.length&&(r.push(...e.vR),delete e.vR),typeof e.tag=="function"&&((a=e[P][1][1])==null||a.forEach(i=>o.push(i))),e.vC.forEach(i=>{var c;if(M(i))n.push(i);else if(typeof i.tag=="function"||i.tag===""){i.c=t;const l=n.length;if(vr(i,t,n,r,o),i.s){for(let f=l;f<n.length;f++)n[f].s=!0;i.s=!1}}else n.push(i),(c=i.vR)!=null&&c.length&&(r.push(...i.vR),delete i.vR)})},no=e=>{var t;for(;e&&(e.tag===Je||!e.e);)e=e.tag===Je||!((t=e.vC)!=null&&t[0])?e.nN:e.vC[0];return e==null?void 0:e.e},xr=e=>{var t,n,r,o;if(!M(e)){const s=e[P];s!=null&&s[1][1]&&(s[1][1].forEach(a=>{var i;return(i=a[2])==null?void 0:i.call(a)}),delete s[1][1]),(t=He.get(e.e))==null||t(),e.p===2&&((n=e.vC)==null||n.forEach(a=>a.p=2)),(r=e.vC)==null||r.forEach(xr)}e.p||((o=e.e)==null||o.remove(),delete e.e),typeof e.tag=="function"&&(Ge.delete(e),mt.delete(e),delete e[P][3],e.a=!0)},Er=(e,t,n)=>{e.c=t,kr(e,t,n)},Mn=(e,t)=>{if(t){for(let n=0,r=e.length;n<r;n++)if(e[n]===t)return n}},$n=Symbol(),kr=(e,t,n)=>{var l;const r=[],o=[],s=[];vr(e,t,r,o,s),o.forEach(xr);const a=n?void 0:t.childNodes;let i,c=null;if(n)i=-1;else if(!a.length)i=0;else{const f=Mn(a,no(e.nN));f!==void 0?(c=a[f],i=f):i=Mn(a,(l=r.find(h=>h.tag!==Je&&h.e))==null?void 0:l.e)??-1,i===-1&&(n=!0)}for(let f=0,h=r.length;f<h;f++,i++){const d=r[f];let y;if(d.s&&d.e)y=d.e,d.s=!1;else{const A=n||!d.e;if(M(d))d.e&&d.d&&(d.e.textContent=d.t),d.d=!1,y=d.e||(d.e=document.createTextNode(d.t));else{const E=!d.e;y=d.e||(d.e=d.n?document.createElementNS(d.n,d.tag):document.createElement(d.tag)),eo(y,d.props,E?void 0:d.pP),kr(d,y,A),d.tag==="select"&&Ys(y,d.props)}}d.tag===Je?i--:n?y.parentNode||t.appendChild(y):a[i]!==y&&a[i-1]!==y&&(a[i+1]===y?t.appendChild(a[i]):t.insertBefore(y,c||a[i]||null))}if(e.pP&&(e.pP=void 0),s.length){const f=[],h=[];s.forEach(([,d,,y,A])=>{d&&f.push(d),y&&h.push(y),A==null||A()}),f.forEach(d=>d()),h.length&&requestAnimationFrame(()=>{h.forEach(d=>d())})}},ro=(e,t)=>!!(e&&e.length===t.length&&e.every((n,r)=>n[1]===t[r][1])),so=e=>{const t=new Map;for(const n of e){const r=n.key;if(t.has(r))return;t.set(r,n)}return t},mt=new WeakMap,en=(e,t,n)=>{var s,a,i,c,l,f,h;const r=!n&&t.pC;n&&(t.pC||(t.pC=t.vC));let o;try{n||(n=typeof t.tag=="function"?to(e,t):it(t.props.children)),((s=n[0])==null?void 0:s.tag)===""&&n[0][Kt]&&(o=n[0][Kt],e[5].push([e,o,t]));let d=r?[...t.pC]:t.vC?[...t.vC]:void 0;const y=[];let A,E=((d==null?void 0:d.length)||0)*2,C;for(let k=0;k<n.length;k++){if(Array.isArray(n[k])){n.splice(k,1,...n[k].flat(1/0)),k--;continue}let S=oo(n[k]);if(S){typeof S.tag=="function"&&!S.tag[ur]&&(he.length>0&&(S[P][2]=he.map(g=>[g,g.values.at(-1)])),(a=e[5])!=null&&a.length&&(S[P][3]=e[5].at(-1)));let m;if(C&&S.key===void 0&&!M(S)&&(d=[...C.values()],C=void 0),C){const g=S.key,b=C.get(g);b&&(M(S)?M(b):b.tag===S.tag&&b.key===g)&&(m=b,C.delete(g))}else if(d&&d.length){const g=d[0];if(M(S)?M(g):!M(g)&&(S.key!==void 0?g.key===S.key&&g.tag===S.tag:g.tag===S.tag))m=d.shift();else{const b=d.findIndex(M(S)?v=>M(v):S.key!==void 0?v=>v.key===S.key&&v.tag===S.tag:v=>v.tag===S.tag);E-=b===-1?d.length:b,b!==-1&&(m=d[b],d.splice(b,1)),E<0&&(E=1/0,C=so(d))}}if(m)if(M(S))m.t!==S.t&&(m.t=S.t,m.d=!0),S=m;else{const g=m.pP=m.props;if(m.props=S.props,m.f||(m.f=S.f||t.f),typeof S.tag=="function"){const b=m[P][2];m[P][2]=S[P][2]||[],m[P][3]=S[P][3],!m.f&&((m.o||m)===S.o||(c=(i=m.tag)[ms])!=null&&c.call(i,g,m.props))&&ro(b,m[P][2])&&(m.s=!0)}S=m}else if(!M(S)&&$e){const g=Ae($e);g&&(S.n=g)}if(!M(S)&&!S.s&&(en(e,S),delete S.f),y.push(S),A&&!A.s&&!S.s)for(let g=A;g&&!M(g);g=(l=g.vC)==null?void 0:l.at(-1))g.nN=S;A=S}}if(A&&!A.s)for(let k=A;k&&!M(k);k=(f=k.vC)==null?void 0:f.at(-1))k.nN=t.nN;d=C?[...C.values()]:d,t.vR=r?[...t.vC,...d||[]]:d||[],t.vC=y,r&&delete t.pC}catch(d){if(t.f=!0,d===$n){if(o)return;throw d}const[y,A,E]=((h=t[P])==null?void 0:h[3])||[];if(A){const C=()=>gt([0,!1,e[2]],E),k=mt.get(E)||[];k.push(C),mt.set(E,k);const S=A(d,()=>{const m=mt.get(E);if(m){const g=m.indexOf(C);if(g!==-1)return m.splice(g,1),C()}});if(S){if(e[0]===1)e[1]=!0;else if(en(e,E,[S]),(A.length===1||e!==y)&&E.c&&!e[5].some(([,,m])=>m===E)){Er(E,E.c,!1);return}throw $n}}throw d}finally{o&&e[5].pop()}},oo=e=>{if(!(e==null||typeof e=="boolean")){if(typeof e=="string"||typeof e=="number")return{t:e.toString(),d:!0};if("vR"in e&&(e={tag:e.tag,props:e.props,key:e.key,f:e.f,type:e.tag,ref:e.props.ref,o:e.o||e}),typeof e.tag=="function")e[P]=[0,[]];else{const t=Xs[e.tag];t&&($e||($e=pr("")),e.props.children=[{tag:$e,props:{value:e.n=`http://www.w3.org/${t}`,children:e.props.children}}])}return e}},Fn=(e,t)=>{var n,r;(n=t[P][2])==null||n.forEach(([o,s])=>{o.values.push(s)});try{en(e,t,void 0)}catch{return}if(t.a){delete t.a;return}(r=t[P][2])==null||r.forEach(([o])=>{o.values.pop()}),(e[0]!==1||!e[1])&&Er(t,t.c,!1)},Ge=new WeakMap,Wn=[],gt=async(e,t)=>{e[5]||(e[5]=[]);const n=Ge.get(t);n&&n[0](void 0);let r;const o=new Promise(s=>r=s);if(Ge.set(t,[r,()=>{e[2]?e[2](e,t,s=>{Fn(s,t)}).then(()=>r(t)):(Fn(e,t),r(t))}]),Wn.length)Wn.at(-1).add(t);else{await Promise.resolve();const s=Ge.get(t);s&&(Ge.delete(t),s[1]())}return o},ao=(e,t,n)=>({tag:Je,props:{children:e},key:n,e:t,p:1}),io=pr({pending:!1,data:null,method:null,action:null}),Bn=new Set,co=e=>{Bn.add(e);const t=()=>{Bn.delete(e)};e.then(t,t)},pn=(e,t)=>Js(()=>n=>{let r;e&&(typeof e=="function"?r=e(n)||(()=>{e(null)}):e&&"current"in e&&(e.current=n,r=()=>{e.current=null}));const o=t(n);return()=>{o==null||o(),r==null||r()}},[e]);let xe=Object.create(null),dt=Object.create(null);const ut=(e,t,n,r,o)=>{if(t!=null&&t.itemProp)return{tag:e,props:t,type:e,ref:t.ref};const s=document.head;let{onLoad:a,onError:i,precedence:c,blocking:l,...f}=t,h=null,d=!1;const y=xt[e],A=br(e,r),E=g=>g.getAttribute("rel")==="stylesheet"&&g.getAttribute("data-precedence")!==null;let C;if(A){const g=s.querySelectorAll(e);e:for(const b of g)if(!(e==="link"&&!E(b))){for(const v of y)if(b.getAttribute(v)===t[v]){h=b;break e}}if(!h){const b=y.reduce((v,I)=>t[I]===void 0?v:`${v}-${I}-${t[I]}`,e);d=!dt[b],h=dt[b]||(dt[b]=(()=>{const v=document.createElement(e);for(const I of y)t[I]!==void 0&&v.setAttribute(I,t[I]);return t.rel&&v.setAttribute("rel",t.rel),v})())}}else C=s.querySelectorAll(e);c=r?c??"":void 0,r&&(f[Qt]=c);const k=hn(g=>{if(A){if(e==="link"&&c!==void 0){let v=!1;for(const I of s.querySelectorAll(e)){const B=I.getAttribute(Qt);if(B===null){s.insertBefore(g,I);return}if(v&&B!==c){s.insertBefore(g,I);return}B===c&&(v=!0)}s.appendChild(g);return}let b=!1;for(const v of s.querySelectorAll(e)){if(b&&v.getAttribute("data-precedence")!==c){s.insertBefore(g,v);return}v.getAttribute("data-precedence")===c&&(b=!0)}s.appendChild(g)}else if(e==="link")s.contains(g)||s.appendChild(g);else if(C){let b=!1;for(const v of C)if(v===g){b=!0;break}b||s.insertBefore(g,s.contains(C[0])?C[0]:s.querySelector(e)),C=void 0}},[A,c,e]),S=pn(t.ref,g=>{var I;const b=y[0];if(n===2&&(g.innerHTML=""),(d||C)&&k(g),!i&&!a||!b)return;let v=xe[I=g.getAttribute(b)]||(xe[I]=new Promise((B,re)=>{g.addEventListener("load",B),g.addEventListener("error",re)}));a&&(v=v.then(a)),i&&(v=v.catch(i)),v.catch(()=>{})});if(o&&l==="render"){const g=xt[e][0];if(g&&t[g]){const b=t[g],v=xe[b]||(xe[b]=new Promise((I,B)=>{k(h),h.addEventListener("load",I),h.addEventListener("error",B)}));Vs(v)}}const m={tag:e,type:e,props:{...f,ref:S},ref:S};return m.p=n,h&&(m.e=h),ao(m,s)},lo=e=>{var n;const t=Qs();return(n=t&&Ae(t))!=null&&n.endsWith("svg")?{tag:"title",props:e,type:"title",ref:e.ref}:ut("title",e,void 0,!1,!1)},uo=e=>!e||["src","async"].some(t=>!e[t])?{tag:"script",props:e,type:"script",ref:e.ref}:ut("script",e,1,!1,!0),fo=e=>!e||!["href","precedence"].every(t=>t in e)?{tag:"style",props:e,type:"style",ref:e.ref}:(e["data-href"]=e.href,delete e.href,ut("style",e,2,!0,!0)),ho=e=>!e||["onLoad","onError"].some(t=>t in e)||e.rel==="stylesheet"&&(!("precedence"in e)||"disabled"in e)?{tag:"link",props:e,type:"link",ref:e.ref}:ut("link",e,1,yr(e),!0),po=e=>ut("meta",e,void 0,!1,!1),Rr=Symbol(),mo=e=>{const{action:t,...n}=e;typeof t!="function"&&(n.action=t);const[r,o]=Ve([null,!1]),s=hn(async l=>{const f=l.isTrusted?t:l.detail[Rr];if(typeof f!="function")return;l.preventDefault();const h=new FormData(l.target);o([h,!0]);try{const d=f(h);d instanceof Promise&&(co(d),await d)}finally{o([null,!0])}},[]),a=pn(e.ref,l=>(l.addEventListener("submit",s),()=>{l.removeEventListener("submit",s)})),[i,c]=r;return r[1]=!1,{tag:io,props:{value:{pending:i!==null,data:i,method:i?"post":null,action:i?t:null},children:{tag:"form",props:{...n,ref:a},type:"form",ref:a}},f:c}},Dr=(e,{formAction:t,...n})=>{if(typeof t=="function"){const r=hn(o=>{o.preventDefault(),o.currentTarget.form.dispatchEvent(new CustomEvent("submit",{detail:{[Rr]:t}}))},[]);n.ref=pn(n.ref,o=>(o.addEventListener("click",r),()=>{o.removeEventListener("click",r)}))}return{tag:e,props:n,type:e,ref:n.ref}},go=e=>Dr("input",e),yo=e=>Dr("button",e);Object.assign(Xt,{title:lo,script:uo,style:fo,link:ho,meta:po,form:mo,input:go,button:yo});Rt(null);const Hn=new TextEncoder,bo=(e,t=console.trace)=>{let n=!1;return new ReadableStream({async start(r){var o;try{e instanceof H&&(e=e.toString());const s=typeof e=="object"?e:{},a=await At(e,Re.BeforeStream,!0,s);n||r.enqueue(Hn.encode(a));let i=0;const c=[],l=f=>{c.push(f.catch(h=>(console.log(h),t(h),"")).then(async h=>{var d;h=await At(h,Re.BeforeStream,!0,s),(d=h.callbacks)==null||d.map(y=>y({phase:Re.Stream,context:s})).filter(Boolean).forEach(l),i++,n||r.enqueue(Hn.encode(h))}))};for((o=a.callbacks)==null||o.map(f=>f({phase:Re.Stream,context:s})).filter(Boolean).forEach(l);i!==c.length;)await Promise.all(c)}catch(s){t(s)}n||r.close()},cancel(){n=!0}})},So=Rt(null),wo=(e,t,n,r)=>(o,s)=>{r=typeof r=="function"?r(e):r;const a=typeof(r==null?void 0:r.docType)=="string"?r.docType:(r==null?void 0:r.docType)===!1?"":"<!DOCTYPE html>",i=n?Yt(l=>n(l,e),{Layout:t,...s},o):o,c=ps`${j(a)}${Yt(So.Provider,{value:e},i)}`;if(r!=null&&r.stream){if(r.stream===!0)e.header("Transfer-Encoding","chunked"),e.header("Content-Type","text/html; charset=UTF-8"),e.header("Content-Encoding","Identity");else for(const[l,f]of Object.entries(r.stream))e.header(l,f);return e.body(bo(c))}else return e.html(c)},Ao=(e,t)=>function(r,o){const s=r.getLayout()??Ne;return e&&r.setLayout(a=>e({...a,Layout:s},r)),r.setRenderer(wo(r,s,e,t)),o()},Co=Ao(({children:e})=>p("html",{lang:"en",children:[p("head",{children:[p("meta",{charset:"utf-8"}),p("meta",{name:"viewport",content:"width=device-width, initial-scale=1.0"}),p("link",{href:"/favicon.ico",rel:"icon"}),p(Ja,{href:"/app/style.css",rel:"stylesheet"}),p(Va,{src:"/app/client.ts",async:!0})]}),p("body",{children:e})]})),vo=Object.freeze(Object.defineProperty({__proto__:null,default:Co},Symbol.toStringTag,{value:"Module"})),xo="component-name",Eo="component-export",ko="data-serialized-props",Ro="data-hono-template",fe="__importing_islands",tn=Symbol(),nn=Symbol(),Ft=Rt({[tn]:!1,[nn]:!1}),Ir=e=>Array.isArray(e)?e.some(Ir):typeof e=="object"&&zs(e),mn=({componentName:e,componentExport:t,Component:n,props:r})=>{const o={},s={};for(const i in r){const c=r[i];Ir(c)?o[i]=c:s[i]=c}const a=Ae(Ft);return a[nn]||!a[tn]?p("honox-island",{[xo]:e,[Eo]:t||void 0,[ko]:JSON.stringify(s),children:[p(Ft.Provider,{value:{...a,[tn]:!0},children:p(n,{...r})}),Object.entries(o).map(([i,c])=>Yt("template",{[Ro]:i,key:i},p(Ft.Provider,{value:{...a,[nn]:!0},children:c})))]}):p(n,{...r})},Pr=({title:e,level:t,className:n})=>{const o=`${(s=>{switch(s){case 2:return"text-2xl font-bold text-gray-800";case 3:return"text-xl font-semibold text-blue-900";case 4:return"text-lg font-semibold text-gray-800";default:return"text-3xl font-bold text-gray-900"}})(t)} ${n||""}`;return p("h2",{className:o,dangerouslySetInnerHTML:{__html:e}})},Do=({title:e,level:t,isOpen:n,onClick:r})=>p("button",{type:"button",onClick:r,className:"flex items-center gap-3 w-full text-left p-4 hover:bg-gray-50 transition-colors rounded-lg",children:[p("span",{className:`transform transition-transform text-gray-500 ${n?"rotate-90":""}`,children:"▶"}),p(Pr,{title:e,level:t})]});function Tr(e){return[/github\.com\/[^/]+\/[^/]+/,/qiita\.com\/[^/]+\/items/,/qiita\.com\/tags/,/zenn\.dev\/[^/]+\/articles/,/zenn\.dev\/[^/]+\/books/,/zenn\.dev\/topics/,/dev\.classmethod\.jp\/articles/,/speakerdeck\.com\/[^/]+\/[^/]+/,/x\.com\/[^/]+\/status/,/x\.com\/search/,/docswell\.com\/slide/].some(r=>r.test(e))?!1:[/https?:\/\/dev\.classmethod\.jp\/author\/[a-zA-Z0-9_-]+$/,/https?:\/\/github\.com\/[a-zA-Z0-9_-]+$/,/https?:\/\/zenn\.dev\/[a-zA-Z0-9_-]+$/,/https?:\/\/speakerdeck\.com\/[a-zA-Z0-9_-]+$/,/https?:\/\/x\.com\/[a-zA-Z0-9_-]+$/,/https?:\/\/qiita\.com\/[a-zA-Z0-9_-]+$/,/https?:\/\/www\.docswell\.com\/user\/[a-zA-Z0-9_-]+$/].some(r=>r.test(e))}function Io(e){const t=/\[([^\]]+)\]\(([^)]+)\)/g;let n=t.exec(e);for(;n!==null;){const r=n[2];if(Tr(r))return!0;n=t.exec(e)}return!1}function Po(e,t){if(!Io(e))return e;const n={"dev.classmethod.jp":{name:"DevelopersIO",logo:"amazonaws",color:"orange",usernameRegex:/dev\.classmethod\.jp\/author\/([^/\s)]+)/},"github.com":{name:"GitHub",logo:"github",color:"black",usernameRegex:/github\.com\/([^/\s)]+)/},"zenn.dev":{name:"Zenn",logo:"zenn",color:"blue",usernameRegex:/zenn\.dev\/([^/\s)]+)/},"speakerdeck.com":{name:"Speaker--Deck",logo:"speakerdeck",color:"green",usernameRegex:/speakerdeck\.com\/([^/\s)]+)/},"x.com":{name:"X",logo:"x",color:"black",usernameRegex:/x\.com\/([^/\s)]+)/},"qiita.com":{name:"Qiita",logo:"qiita",color:"brightgreen",usernameRegex:/qiita\.com\/([^/\s)]+)/},"www.docswell.com":{name:"Docswell",logo:"readthedocs",color:"blue",usernameRegex:/www\.docswell\.com\/user\/([^/\s)]+)/}};let r=e;return Object.entries(n).forEach(([o,s])=>{const a=new RegExp(`\\[([^\\]]+)\\]\\(https?://${o.replace(/\./g,"\\.")}[^\\)]*\\)`,"g");r=r.replace(a,i=>{try{const c=i.match(/\[([^\]]+)\]\(([^)]+)\)/);if(!c)return i;const l=c[2];if(!Tr(l))return i;const f=i.match(s.usernameRegex),h=f?f[1]:"";if(h){const d=encodeURIComponent(`${s.name}-@${h}`),y=encodeURIComponent(s.logo),A=encodeURIComponent(s.color),E=`https://img.shields.io/badge/${d}-${A}?style=flat&logo=${y}`;return`<a href="${l}" target="_blank" rel="noopener"><img src="${E}" alt="${s.name}" /></a>`}else{const d=encodeURIComponent(s.name),y=encodeURIComponent(s.logo),A=encodeURIComponent(s.color),E=`https://img.shields.io/badge/${d}-${A}?style=flat&logo=${y}`;return`<a href="${l}" target="_blank" rel="noopener"><img src="${E}" alt="${s.name}" /></a>`}}catch(c){return console.warn("Error converting account link:",c),i}})}),r}const To="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800 border border-blue-200 shadow-sm hover:bg-blue-200 transition-colors duration-200",Wt=/^\d+\.\s/;function Lo(e){return e.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function Gn(e,t){return`<li class="ml-4 mb-2 flex items-start"><span class="mr-2 text-blue-500">${t}</span><span>${Ue(e)}</span></li>`}function Lr(e){return e.replace(/\*\*([^*]+)\*\*/g,'<strong class="font-bold">$1</strong>').replace(new RegExp("(?<!\\*)\\*([^*]+)\\*(?!\\*)","g"),'<em class="italic">$1</em>').replace(/`([^`]+)`/g,`<code class="${To}">$1</code>`)}function Ue(e){return Lr(e.replace(/\[([^\]]+)\]\(([^)]+)\)/g,'<a href="$2" class="text-blue-600 hover:underline" target="_blank" rel="noopener">$1</a>'))}function Oo(e){var o;const t=e.trim().split(`
`);let n="",r=0;for(;r<t.length;){const s=t[r].trim();if(s==="---"){n+='<hr class="my-6 border-t border-gray-200">',r++;continue}if(s.startsWith("```")){let a="";for(r++;r<t.length;){const c=t[r];if(c.trim()==="```"||c.trim().startsWith("```"))break;a+=`${c}
`,r++}const i=Lo(a.trim());n+=`<div class="my-6 bg-white border border-gray-200 rounded-lg shadow-sm overflow-hidden"><pre class="p-4 overflow-x-auto bg-gray-50"><code class="text-sm text-gray-800 font-mono leading-6 whitespace-pre-wrap">${i}</code></pre></div>`,r<t.length&&r++;continue}if(s.startsWith("> ")){let a="";for(;r<t.length&&t[r].trim().startsWith("> ");)a+=`${t[r].trim().substring(2)} `,r++;n+=`<blockquote class="my-4 pl-4 border-l-4 border-blue-500 bg-blue-50 py-3 pr-4 rounded-r-lg"><p class="text-gray-700 italic">${Ue(a.trim())}</p></blockquote>`;continue}if(Wt.test(s)){let a=1;for(;r<t.length&&Wt.test(t[r].trim());){const i=t[r].trim().replace(Wt,"");n+=Gn(i,`${a}.`),a++,r++}continue}if(s.startsWith("- ")){const a=s.substring(2);n+=Gn(a,"•"),r++;continue}if(s.includes("|")&&((o=t[r+1])!=null&&o.includes("---"))){const a=s.split("|").map(i=>i.trim()).filter(i=>i);if(t[r+1].includes("---")){for(n+='<div class="overflow-x-auto my-4"><table class="min-w-full bg-white border border-gray-200 rounded-lg shadow-sm"><thead class="bg-gray-50"><tr>',a.forEach(i=>{n+=`<th class="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider border-b border-gray-200">${Ue(i)}</th>`}),n+='</tr></thead><tbody class="divide-y divide-gray-200">',r+=2;r<t.length&&t[r].trim().includes("|");){const i=t[r].trim().split("|").map(c=>c.trim()).filter(c=>c);i.length>0&&(n+='<tr class="hover:bg-gray-50">',i.forEach(c=>{n+=`<td class="px-4 py-3 text-sm text-gray-900 border-b border-gray-200">${Ue(c)}</td>`}),n+="</tr>"),r++}n+="</tbody></table></div>";continue}}s?n+=`${Ue(s)}<br>`:n+="<br>",r++}return n}function _o(e){const t=/- \[([^\]]+)\]\((https:\/\/(?:speakerdeck\.com\/player\/|www\.docswell\.com\/slide\/[^/]+\/embed?)[^)]+)\)/g;return e.replace(t,(n,r,o)=>{let s=r,a="";return o.includes("speakerdeck.com")?(s=r.replace(/\s*\\?\s*-\s*Speaker\s*Deck\s*$/i,""),a="speakerdeck-iframe"):o.includes("docswell.com")&&(s=r.replace(/\s*\|\s*ドクセル\s*$/i,""),a="docswell-iframe"),`<iframe class="${a}" frameborder="0" src="${o}" title="${s}" allowfullscreen="true" style="border: 0px; background: padding-box padding-box rgba(0, 0, 0, 0.1); margin: 0px; padding: 0px; border-radius: 6px; box-shadow: rgba(0, 0, 0, 0.2) 0px 5px 40px; width: 100%; height: auto; aspect-ratio: 560 / 315;" data-ratio="1.7777777777777777"></iframe>`})}function jo(e){const t=/- \[([^\]]+)\]\((https:\/\/www\.youtube\.com\/embed\/[^)]+)\)/g,n=/\[([^\]]+)\]\((https:\/\/www\.youtube\.com\/embed\/[^)]+)\)/g,r="width: 100%; height: auto; aspect-ratio: 560 / 315; border: 0px; background: padding-box padding-box rgba(0, 0, 0, 0.1); margin: 0px; padding: 0px; border-radius: 6px; box-shadow: rgba(0, 0, 0, 0.2) 0px 5px 40px;";let o=e.replace(t,(s,a,i)=>`<iframe style="${r}" src="${i}" title="${a}" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>`);return o=o.replace(n,(s,a,i)=>`<iframe style="${r}" src="${i}" title="${a}" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>`),o}function No(e){const t=/- \[([^\]]+)\]\((https:\/\/(?:dev\.classmethod\.jp\/articles\/[^)]+|qiita\.com\/[^/]+\/items\/[^)]+|zenn\.dev\/[^/]+\/articles\/[^)]+))\)/g;return e.replace(t,(n,r,o)=>`<iframe class="hatenablogcard" style="width:100%;height:155px;" title="${r}" src="https://hatenablog-parts.com/embed?url=${encodeURIComponent(o)}" width="300" height="150" frameborder="0" scrolling="no"></iframe>`)}function Fe(e,t){if(!e.trim())return"";let n=jo(e);return n=_o(n),n=No(n),n=Po(n),n=Oo(n),Lr(n)}function Mo(e){const t=e.split(`
`),n=[];let r=null,o=0;for(const s of t){const a=s.match(/^(#+)\s+(.+)/);if(a){r&&n.push(r);const i=a[1].length;let c=a[2];c=c.replace(/\[([^\]]+)\]\(([^)]+)\)/g,'<a href="$2" class="text-blue-600 hover:underline" target="_blank" rel="noopener">$1</a>'),r={title:c,content:"",level:i,id:`section-${++o}`}}else r?r.content+=`${s}
`:n.length===0&&(r={title:"",content:`${s}
`,level:0,id:"intro"})}return r&&n.push(r),n}const $o=function({title:e,content:t,level:n,defaultOpen:r=!1}){const[o,s]=Ve(r);return n!==4?p("div",{className:"mb-6",children:[p(Pr,{title:e,level:n,className:"mb-4"}),p("div",{className:"prose max-w-none",dangerouslySetInnerHTML:{__html:Fe(t)}})]}):p("div",{className:"mb-6 border border-gray-200 rounded-lg",children:[p(Do,{title:e,level:n,isOpen:o,onClick:()=>s(!o)}),o&&p("div",{className:"px-4 pb-4 border-t border-gray-100",children:p("div",{className:"prose max-w-none pt-3",dangerouslySetInnerHTML:{__html:Fe(t)}})})]})},Fo=function(e){return p(mn,{componentName:"/app/islands/CollapsibleSection.tsx",Component:$o,props:e})},Wo=()=>p("svg",{className:"animate-spin h-4 w-4",fill:"none",viewBox:"0 0 24 24",children:[p("title",{children:"Loading"}),p("circle",{className:"opacity-25",cx:"12",cy:"12",r:"10",stroke:"currentColor",strokeWidth:"4"}),p("path",{className:"opacity-75",fill:"currentColor",d:"M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"})]}),Bo=()=>p("svg",{className:"h-5 w-5",fill:"currentColor",viewBox:"0 0 24 24",children:[p("title",{children:"Markdown"}),p("path",{d:"M3 3h18v18H3V3zm16 16V5H5v14h14zM7 7h10v2H7V7zm0 4h10v2H7v-2zm0 4h7v2H7v-2z"})]}),Ho=()=>p("svg",{className:"h-5 w-5",fill:"currentColor",viewBox:"0 0 24 24",children:[p("title",{children:"PDF"}),p("path",{d:"M14,2H6A2,2 0 0,0 4,4V20A2,2 0 0,0 6,22H18A2,2 0 0,0 20,20V8L14,2M18,20H6V4H13V9H18V20Z"})]}),Un=({type:e,isLoading:t,onClick:n})=>{const r=e==="pdf";return p("button",{type:"button",onClick:n,disabled:t,className:`flex items-center justify-center gap-2 px-6 py-3 text-white font-medium rounded-lg shadow-md transition-colors duration-200 w-[280px] ${r?"bg-orange-500 hover:bg-orange-600 disabled:bg-orange-300":"bg-slate-500 hover:bg-slate-600 disabled:bg-slate-300"}`,children:t?p(Ne,{children:[p(Wo,{}),p("span",{children:"ダウンロード中..."})]}):p(Ne,{children:[r?p(Ho,{}):p(Bo,{}),p("span",{children:r?"PDFをダウンロード":"Markdownをダウンロード"})]})})},Go=function(){const[e,t]=Ve(null),n=async r=>{t(r);try{const o=r==="markdown"?"README.md":"README.pdf",s=`/resume/${o}`,a=document.createElement("a");a.href=s,a.download=o,document.body.appendChild(a),a.click(),document.body.removeChild(a)}catch(o){console.error("Download failed:",o)}finally{t(null)}};return p("div",{className:"flex flex-col sm:flex-row gap-3 items-center justify-center mb-8",children:[p(Un,{type:"markdown",isLoading:e==="markdown",onClick:()=>n("markdown")}),p(Un,{type:"pdf",isLoading:e==="pdf",onClick:()=>n("pdf")})]})},Uo=function(e){return p(mn,{componentName:"/app/islands/DownloadSection.tsx",Component:Go,props:e})},zo=({allOpen:e,onClick:t})=>p("button",{type:"button",onClick:t,className:`px-3 py-1 text-sm rounded-md transition-colors flex items-center gap-2 ${e?"bg-red-100 hover:bg-red-200 text-red-700":"bg-blue-100 hover:bg-blue-200 text-blue-700"}`,children:[p("span",{className:"text-xs",children:e?"全て閉じる":"全て開く"}),p("span",{className:`transform transition-transform ${e?"rotate-180":""}`,children:"▼"})]}),Ko=e=>{const[t,n]=Ve({}),[r,o]=Ve(!1);return On(()=>{const i={};e.forEach(c=>{i[c.id]=!1}),n(i)},[e]),On(()=>{const i=Object.values(t).filter(Boolean).length;o(i===e.length&&e.length>0)},[t,e.length]),{toggleStates:t,allOpen:r,handleToggle:i=>{n(c=>({...c,[i]:!c[i]}))},handleBulkToggle:()=>{const i=!r,c={};e.forEach(l=>{c[l.id]=i}),n(c),o(i)}}},qo=({title:e,hasSubsections:t,allOpen:n,onBulkToggle:r})=>p("div",{className:"flex items-center justify-between mb-4",children:[p("h3",{className:"text-xl font-semibold text-blue-900",dangerouslySetInnerHTML:{__html:e}}),t&&p(zo,{allOpen:n,onClick:r})]}),Vo=({subsection:e,isOpen:t,onToggle:n})=>p("div",{className:"mb-4 border border-gray-200 rounded-lg",children:[p("button",{type:"button",onClick:n,className:"flex items-center gap-3 w-full text-left p-4 hover:bg-gray-50 transition-colors rounded-lg",children:[p("span",{className:`transform transition-transform text-gray-500 ${t?"rotate-90":""}`,children:"▶"}),p("span",{className:"text-lg font-semibold text-gray-800",dangerouslySetInnerHTML:{__html:e.title}})]}),t&&p("div",{className:"px-4 pb-4 border-t border-gray-100",children:p("div",{className:"prose max-w-none pt-3",dangerouslySetInnerHTML:{__html:Fe(e.content,e.title)}})})]}),Jo=function({section:e,subsections:t}){const{toggleStates:n,allOpen:r,handleToggle:o,handleBulkToggle:s}=Ko(t);return p("div",{className:"mb-8",children:[p(qo,{title:e.title,hasSubsections:t.length>0,allOpen:r,onBulkToggle:s}),e.content.trim()&&p("div",{className:"prose max-w-none mb-6",dangerouslySetInnerHTML:{__html:Fe(e.content,e.title)}}),t.map(a=>p(Vo,{subsection:a,isOpen:n[a.id]||!1,onToggle:()=>o(a.id)},a.id))]})},Zo=function(e){return p(mn,{componentName:"/app/islands/SectionGroup.tsx",Component:Jo,props:e})},Xo=`## 基本情報

### プロフィール

|項目|値|
|---|---|
|ハンドルネーム|つくぼし|
|最終学歴|早稲田大学 商学部卒|
|主要職種|クラウドインフラエンジニア|

### アカウント

- [DevelopersIO](https://dev.classmethod.jp/author/tsukuboshi)
- [Zenn](https://zenn.dev/tsukuboshi)
- [Github](https://github.com/tsukuboshi)
- [SpeakerDeck](https://speakerdeck.com/tsukuboshi)
- [X](https://x.com/tsukuboshi0755)

## 業務スキル

### クラウドインフラ設計

\`\`\`txt
クラウドインフラの設計を専門としており、特にAWS のアーキテクチャ設計・構築が一番得意です。  
モノリシック、マイクロサービス、静的ウェブサイトホスティング、CICD パイプライン、マルチアカウント、イベント駆動といった様々なパターンの設計・構築経験があります。  
AWS アーキテクチャを構築するにあたり、CloudFormation、Terraform、CDK といった IaC の開発経験も多数あります。  
\`\`\`

### 生成AIの専門知識

\`\`\`txt
LLMが流行し始めた頃から生成 AI、RAG、及び AI エージェントの分野に特化し、様々な情報を発信してきました。  
生成 AI を活用したチャットボットアプリの自社開発や導入支援に携わった経験があります。
さらに、生成 AI インフラに特化した社内チームのリーダーを務めていたり、生成 AI コンピテンシーの取得に貢献した経験もあります。  
\`\`\`

### サーバレス開発

\`\`\`txt
インフラ側のみならずアプリ側の問題にも幅広く対応できるエンジニアになりたいという思いから、サーバレスのアプリケーション開発経験も積極的に積んできました。  
アーキテクチャとしては、主に Lambda や ECS Fargate、Cloud Run 上でのサーバレスアプリケーションを設計・開発してきています。  
言語としては主に Python 及び TypeScript を使用したバックエンド開発経験があります。    
\`\`\`

### プロジェクトマネジメント

\`\`\`txt
プロジェクトマネージャーを務めることが多く、チームマネジメント及び顧客折衝の経験が豊富です。  
小規模チームで(3 - 5 人程度)でリーダーを務めた事が多数あります。  
プロジェクトを成功に導くため、メンバーのモチベーション向上や業務効率化に繋がるような仕組みづくりを大切にしています。  
\`\`\`

### アウトプット活動

\`\`\`txt
多くの方と技術の面白さを語り合いたい思いから、ブログ執筆や勉強会登壇、個人開発等のアウトプット活動に積極的に取り組んできました。   
DevelopersIO、Zennなどで100本以上の技術記事を執筆すると共に、技術雑誌への寄稿実績もあり、AWSや生成AIを中心に発信しています。
またJAWS-UGを主とした勉強会への登壇も20回以上実施しており、様々な形態での発信を心がけています。  
\`\`\`

## 技術スキル

実業務で使用した技術のみ列挙します。

### AWS

\`IAM\` \`VPC\` \`ELB(ALB・NLB)\` \`EC2\` \`EFS\` \`RDS(MySQL・Aurora)\` \`ElastiCache(Redis)\` \`S3\` \`CloudFront\` \`Route 53\` \`ACM\` \`WAF\` \`ECS(Fargate)\` \`App Runner\` \`ECR\` \`API Gateway\` \`Lambda(Node.js・Python)\` \`DynamoDB\` \`Step Functions\` \`CodeCommit\` \`CodeBuild\` \`CodeDeploy\` \`CodePipeline\` \`SQS\` \`SNS\` \`Data Firehose\` \`EventBridge\` \`CloudWatch (Alarm・Logs)\` \`Security Hub\` \`GuardDuty\` \`Control Tower\` \`Organizations\` \`Identity Center\` \`Service Catalog\` \`DevOps Guru\` \`Bedrock\` \`Kendra\`

### Google Cloud

\`Cloud Run\` \`Alloy DB\`

### IaC

\`Terraform\` \`CloudFormation\` \`SAM\` \`CDK\`

### OS

\`Linux\` \`Windows\`

### Programming Language / Framework

\`Python\` \`TypeScript\` \`Node.js\` \`Fastify\` \`Prisma\`

### SaaS

\`GitHub\` \`GitHub Actions\`

## 保有称号

### 表彰

|表彰名|対象年度|
|---|---|
|Japan AWS Top Engineer|2024/2025|
|AWS Community Builder|2024/2025|

### 資格

|資格名|取得日|
|---|---|
|AWS DOP|2023/6/15|
|AWS SAP|2022/8/3|
|LPIC-2|2021/6/28|
|ORACLE MASTER Silver Oracle Database 12c|2021/3/29|
|基本情報 技術者試験|2019/11/20|

## 経歴

### 株式会社ゼスト(業務委託：2025/3 -2025/6、正社員：2025/7 - 2025/8)

#### 業務要約

**役割**：バックエンドエンジニア

**プロジェクト一覧**

- 介護事業者向けZEST SCHEDULE開発
- 関係者向けZEST SCHEDULE ADMIN開発

**業務内容**

1. フロントエンドのNext.jsと技術スタックを統一し開発チーム全体の開発チーム全体の保守性向上のためTypeScript/Fastify/Prismaを用いて介護事業者向けスケジューリングシステムのRESTful APIを設計・開発し、どのエンジニアでも比較的運用しやすいバックエンド基盤を構築
2. 社内のインフラ運用担当者が少なかったため、Cloud Runを活用したコンテナデプロイやAlloy DBでのSQLオペレーションも兼任し、フルスタックな開発運用体制に貢献

**使用技術**

- 言語・フレームワーク：\`TypeScript\` \`Node.js\` \`Fastify\` \`Prisma\`
- Google Cloudサービス：\`Cloud Run\` \`Alloy DB\`
- SaaS：\`GitHub\` \`GitHub Actions\`

### クラスメソッド株式会社(正社員：2022/3 - 2025/6)

参画したプロジェクトが多いため、以下で主要なもののみ個別で記載します。

#### SaaSログ連携・保管コンテナシステム設計構築 (2024/9 - 2025/6)

**概要**：SaaS から出力されるログを定期的に AWS にアップロードし、監査で使用するためのログ形式に加工するコンテナインフラ/アプリを設計・構築・開発

**役割**：プロジェクトマネージャー(3名チーム)/バックエンドエンジニア

**業務内容**

1. 3名チームのリーダーとして技術選定から実装までの全工程を主導し、メンバーの技術レベルに応じたタスク配分と週次定例による進捗管理を実施
2. タイムアウト制限を回避しつつ運用負荷を最小限にするためECS Fargateをインフラ/アプリの両面で設計・構築し、SaaSログの定期取得と加工処理を自動化
3. マルチテナント環境での設定差分管理のためCloudFormation/SAMでIaC化し、パラメータファイルによる環境別デプロイを実現
4. ログ欠損による業務影響を防ぐためStep Functionsの自動リトライ機構とCloudWatch Alarmsによる監視を設計・構築し、障害時の自動復旧を確立

**使用技術**

- AWS サービス：\`VPC\` \`ECR\` \`ECS(Fargate)\` \`Lambda(Python)\` \`SQS\` \`SNS\` \`S3\` \`CloudWatch (Alarm・Logs)\` \`EventBridge\` \`Step Functions\`
- IaC： \`CloudFormation\` \`SAM\`
- SaaS： \`GitHub\`

#### AI-Starter内製開発(2024/1 - 2025/6)

**概要**：生成AIを活用した自社SaaSチャットボットアプリ基盤を設計・開発

**役割**：生成AIエンジニア/インフラエンジニア

**参考URL**：[生成AI環境構築サービス「AI\\-Starter」 \\| サービス \\| クラスメソッド株式会社](https://classmethod.jp/services/generative-ai/ai-starter/)

**業務内容**

1. React.jsアプリと技術スタックを統一し保守性を向上させるためCDK（TypeScript）でIaCを刷新
2. 運用負荷削減のためApp Runner/DynamoDB/Bedrock/Kendra/S3/Secrets Managerを用いたサーバレスアーキテクチャを設計・構築
3. 要件に応じた構成パターンの提供を実現するためCDKのコンストラクト分割を実装すると共に、デプロイ作業を効率化するためCDKメタデータ削除及びパラメータ最適化がされたCloudFormationを生成する標準化されたデプロイ手法を確立
4. 障害発生時の迅速な対応のためCloudWatch Alarmにて5xxエラー時及びメトリクスフィルターを用いたエラーログ出力時のアラートを定義し、SNS/ChatbotでSlackに通知される仕組みを実装


**使用技術**

- AWS サービス：\`WAF\` \`App Runner\` \`DynamoDB\` \`Secrets Manager\` \`Lambda(Node.js)\` \`Bedrock\` \`Kendra\` \`S3\`
- IaC： \`CDK(Typescript)\`

#### AIチャットボット設計構築 (2024/9 - 2025/3)

**概要**：生成 AI を活用したOSSである[GenU](https://github.com/aws-samples/generative-ai-use-cases)を用いたチャットボットを構築  

**役割**：プロジェクトマネージャー(3名チーム)/生成AIエンジニア

**業務内容**

1. 3名体制のチームを統括し、顧客要件定義から技術選定、リソース配分、進捗管理まで一貫してマネジメント
2. お客様の業務内容に適した生成AIユースケース選定のためGenUを提案し、セキュリティ要件を満たすためBedrock Knowledge BaseのRAGシステムをCDKで実装
3. 社内文書に含まれる図表も検索対象にする必要からAdvanced Parsing機能を有効化し、テキストだけでなく視覚的情報も含めた高精度な回答生成を実現
4. 知識レベルの異なる関係者への説明のため生成AI基礎からKendraとの技術比較、検索精度評価のRAGASやBedrock Guardrailの活用方法まで幅広く技術QAに対応

**使用技術**

- AWS サービス：\`WAF\` \`DynamoDB\` \`Secrets Manager\` \`Lambda(Node.js)\` \`Bedrock\` \`Kendra\` \`S3\`
- IaC： \`CDK(Typescript)\`

#### 社内生成AIインフラチーム活動(2024/1 - 2025/6)

**概要**：生成 AI 関連の案件に対応する体制作りのため、生成 AI に特化したインフラを専門に部署を跨いだ交流を促進する活動を主導

**役割**：チームリーダー(5名チーム)/生成AIエンジニア

**参考URL**：[40社の支援実績によりAWSの「生成AIコンピテンシー」を取得 \\| クラスメソッド株式会社](https://classmethod.jp/news/250619-generative-ai-competency/)

**業務内容**

1. 5名チームのリーダーとして生成AIインフラチームを立ち上げ、メンバーの自主性を重視した運営方針で各自の得意分野での専門性向上を促進
2. 部門間の連携不足解消のため定期交流会を主導し、成功事例の共有とナレッジベース構築により効率的な業務フローを整備
3. 部門内の生成AI知識格差を解消するために定期的なブログ作成/勉強会を企画するとともに、生成AIに関する各種QA対応を積極的に実施
4. AWSコンピテンシー取得要件を満たすため生成AI案件のドキュメント整備と監査対応準備を部門横断で実施し、コンピテンシー取得に貢献

#### RAG システム設計構築 (2023/11 - 2024/3)

**概要**：生成 AI を活用したチャットボットアプリで使用する、社内ドキュメントを検索するための RAG システムを設計・構築

**役割**：生成AIエンジニア/インフラエンジニア

**業務内容**

1. 運用負荷を最小化するため当時まだ実績の少なかったBedrock/Kendra/S3のフルマネージドサービスを組み合わせたサーバレスRAGアーキテクチャを設計・構築
2. インフラ担当者不足に対応するためApp Runnerのオートスケーリングを活用し、NWやOSの運用が不要なAIチャットボット基盤を確立

**使用技術**

- AWS サービス：\`WAF\` \`App Runner\` \`Bedrock\` \`Kendra\` \`S3\`
- IaC： \`CloudFormation\`

#### AWSマルチアカウント管理支援通知集約システム内製開発(2023/8 - 2024/2)

**概要**：複数の AWS アカウントに対する通知設定を一括で付与できる、通知集約システムを構築

**役割**：インフラエンジニア

**参考URL**：[AWSマルチアカウント管理支援 \\| クラスメソッド株式会社](https://classmethod.jp/aws/services/multi-account/)

**業務内容**

1. 複数アカウントのセキュリティアラート見逃しを防ぐためSecurity Hub/GuardDutyの通知をEventBridge経由で集約し、Step Functionsで一元管理する構成を実装
2. アカウント追加の度に手動設定する運用負荷を削減するためCDK(TypeScript)でマルチアカウント対応のIaC実装を行い、パラメータ化による効率的なデプロイを実現

**使用技術**

- AWS サービス：\`Security Hub\` \`GuardDuty\` \`Step Functions\` \`EventBridge\`
- IaC： \`CDK(Typescript)\`

#### SaaSログ連携・保管サーバレスシステム設計構築(2023/5 - 2024/6)

**概要**：SaaS から出力されるログを定期的に AWS にアップロードし、監査で使用するためのログ形式に加工するサーバレスインフラ/アプリ及びCICDシステムを設計・構築・開発

**役割**：プロジェクトマネージャー(3名チーム)/バックエンドエンジニア

**業務内容**

1. 3名チームのリーダーとして要件定義から運用移管まで一貫して管理し、週次定例とドキュメント整備による品質管理を実施
2. サーバレス構成で運用負荷を最小化するためLambdaをインフラ/アプリの両面で設計・構築し、SaaSログの定期取得と加工処理を自動化
3. 長期的な保守性確保のためPycodeStyle準拠のコーディング規約を策定し、pytestによる品質担保とloggingモジュールによる障害時の原因特定を容易化
4. 複数メンバーでの並行開発を効率化するためGitHub Pull requests/Wiki/Actionsで開発プロセスを標準化し、自動テスト/デプロイでリリース品質を向上

**使用技術**

- AWS サービス：\`EventBridge\` \`Lambda(Python)\` \`SQS\` \`SNS\` \`S3\` \`CloudWatch (Alarm・Logs)\` \`DevOps Guru\`
- IaC： \`CloudFormation\` \`SAM\`
- SaaS： \`GitHub\` \`GitHub Actions\`

#### 認証システム用コンテナ基盤技術支援(2022/11 - 2023/6)

**概要**：顧客情報利用のための認証システムにおけるアプリケーションのコンテナ化に伴うインフラ基盤を設計・構築  

**役割**：プロジェクトマネージャー(5名チーム)/インフラエンジニア

**業務内容**

1. 5名チームのリーダーとして顧客との週次定例を主導し、技術的課題の早期発見と解決策の提案により計画通りのプロジェクト完遂を達成
2. アクセス数に応じたスケーリングの要求に対しECS Fargateを設計・構築し、PHPログの用途別振り分けのためFireLensによるログルーティングを実装
3. CI/CD未経験の顧客のためCodePipelineのローリングアップデートとブルー・グリーンの比較検証を実施し、シンプルな構成を重視してローリングアップデートを設計・構築
4. 社内ネットワーク限定アクセスとTLS暗号化要件を満たすため、API Gateway/NLB/ECSのプライベート統合にCloudFront/WAFを組み合わせたセキュアな認証基盤を実現

**使用技術**

- AWS サービス： \`VPC\` \`ELB(ALB・NLB)\` \`ECS\` \`EFS\` \`RDS(Aurora)\` \`ElastiCache(Redis)\` \`S3\` \`CloudFront\` \`WAF\` \`ECS(Fargate)\` \`ECR\` \`API Gateway\` \`CodeCommit\` \`CodeBuild\` \`CodeDeploy\` \`CodePipeline\` \`EventBridge\`
- IaC： \`CloudFormation\`

#### 基幹システム用マルチアカウント基盤技術支援 (2022/7 - 2024/3)

**概要**：部門・プロジェクト単位での権限/環境の分離やガバナンス統一に必要な、社内システム用のマルチアカウント管理基盤の設計・構築に伴う技術支援を実施。

**役割**：プロジェクトマネージャー(3名チーム)/インフラエンジニア

**業務内容**

1. 3名チームのリーダーとして顧客要件のヒアリングと技術課題の整理を実施し、定期的な進捗報告と課題解決策の提案により円滑なプロジェクト推進を実現
2. 部門・プロジェクト単位での権限分離要求に対しControl Tower/Organizationsの設計支援を実施し、セキュリティとガバナンスを統一した管理基盤を実現
3. 各部門が安全にリソース作成できる仕組みのためService Catalogでの標準テンプレート作成を支援し、承認済みリソースのみ展開可能な環境を確立
4. 複数アカウントのログ分析効率化のためWAF/Data Firehose/CloudWatch Logsによる集約基盤の設計支援を行い、インシデント調査時間の短縮を実現

**使用技術**

- AWS サービス： \`Control Tower\` \`Organizations\` \`Identity Center\` \`Service Catalog\` \`WAF\` \`Data Firehose\` \`CloudWatch (Logs)\`
- IaC： \`CloudFormation\`
- SaaS： \`GitHub\`

#### ECサイト用AWS環境構築(2022/6 - 2022/7)

**概要**：新規 EC サイトにおけるランディングページに必要な静的ウェブサイトホスティング基盤を設計・構築

**役割**：インフラエンジニア

**業務内容**

1. 3週間の短納期要求に対しインフラ構築を高速化するためTerraformでIaC化し、CloudFront/S3による高可用性の静的ホスティング基盤を設計・構築
2. 公開前のランディングページ保護のためCloudFront Functions(Node.js)によるBasic認証を開発し、開発段階での不正アクセスを防止
3. 企業ブランディング確立のためRoute 53/ACMでカスタムドメインとHTTPS配信を設定し、信頼性の高いWebサイト環境を実現

**使用技術**

- AWS サービス：\`IAM\` \`CloudFront\` \`S3\` \`Lambda(Node.js)\` \`Route 53\` \`ACM\`
- IaC： \`Terraform\`

#### CMSインフラ用AWS環境構築(2022/5 - 2022/8)

**概要**：動画サイト構築 CMS 新規導入のためのウェブサイト基盤を設計・構築

**役割**：インフラエンジニア

**業務内容**

1. 2週間の短納期と環境別構成要求に対応するためTerraformでIaC化し、ALB/EC2/RDS/ElastiCacheのCMS基盤を迅速に設計・構築
2. 検証・本番環境の差異による不具合を防ぐためTerraform Moduleで共通部分を抽出し、パラメータのみの変更で環境差分を吸収
3. 夜間のトラフィック減少に着目しLambda/EventBridgeでRDSインスタンスタイプの定期切り替えを自動化し、ランニングコストを削減

**使用技術**

- AWS サービス：\`IAM\` \`VPC\` \`ELB(ALB)\` \`EC2\` \`RDS(MySQL)\` \`ElastiCache(Redis)\` \`S3\` \`Route 53\` \`ACM\` \`Lambda(Python)\`
- IaC： \`Terraform\`

### 兼松エレクトロニクス株式会社(正社員：2019/4 - 2022/2)

#### 業務要約

**役割**：インフラエンジニア  

**プロジェクト一覧**

- 基幹システム用vSphere基盤更改(2021/10 - 2022/2): Oracle19c DBサーバの設計・構築
- 情報システム用vSphere基盤更改(2021/10 - 2021/12): RHEL8・Apache2.4環境の構築
- 基幹システム用z/VM基盤更改(2021/6 - 2021/12): SLES12 SP5へのバージョンアップ
- 基幹システム用VIOS基盤更改(2021/1 - 2021/7): WAS9.0.5 APサーバの設計・構築
- 社内コンテナ検証チーム活動(2020/6 - 2022/1): Kubernetes・OpenShift検証環境構築

**業務内容**

1. 基幹システムの老朽化対応のためVMware vSphere/zVM/VIOS上での更改を担当し、Oracle19c/RHEL8/SLES12/WAS9.0.5の設計・構築により安定稼働を継続
2. 社内のコンテナ技術導入推進のためDocker/Kubernetes/OpenShiftの検証チームに参加し、従来の仮想化環境からの移行検討と技術標準の策定に貢献

**使用技術**: Linux(RHEL/SLES), VMware vSphere, Oracle, WebSphere, Apache, Docker, Kubernetes, OpenShift

## 業務外活動

### 個人開発

以下では開発した自作リポジトリの内、主要なものを記載します。

|リポジトリ名|言語・フレームワーク|概要|
|---|---|---|
|[dotfiles](https://github.com/tsukuboshi/dotfiles)|\`Bash\`|自身の PC セットアップ用の dotfiles|
|[honox-resume-template](https://github.com/tsukuboshi/honox-resume-template)|\`TypeScript\` \`HonoX\` \`Vite\`|Markdown職務経歴書をWebサイトとPDFに変換し自動デプロイするテンプレート|
|[sam-notify-aws-billing](https://github.com/tsukuboshi/sam-notify-aws-billing)|\`SAM\` \`Python\`|AWS 利用料金を通知するサーバレスシステムコード|
|[sam-ai-cloud-engineer](https://github.com/tsukuboshi/sam-ai-cloud-engineer)|\`SAM\` \`Python\`|Amazon Bedrock を活用し構成図を CloudFormation テンプレートとパラメータシートに変換するサーバレスシステムコード|
|[nextjs-mastra-mcp-with-aws](https://github.com/tsukuboshi/nextjs-mastra-mcp-with-aws)|\`CDK\` \`TypeScript\`|AWS とMastraで実装したMCP Serverを呼び出すAIエージェント|
|[gas-count-schedule-time](https://github.com/tsukuboshi/gas-count-schedule-time)|\`Apps Script\` \`TypeScript\`|Googleカレンダーの予定から色ごとに工数をカウントし集計するアプリコード|
|[sam-bedrock-kb-aurora-rag](https://github.com/tsukuboshi/sam-bedrock-kb-aurora-rag)|\`SAM\` \`Python\`|Amazon Aurora と Amazon Bedrock Knowledge Bases を用いた RAG システムデプロイするためのコード|
|[terraform-microservices-template](https://github.com/tsukuboshi/terraform-microservices-template)|\`Terraform\`|AWS を用いたマイクロサービス構成用 Terraform テンプレート|

### ブログ投稿

#### DevelopersIO

2022/3から2025/6までに、100本以上の記事を作成していました。代表的な記事は以下の通りです。

- [AWS入門ブログリレー2024〜Amazon Bedrock編〜](https://dev.classmethod.jp/articles/introduction-2024-aws-bedrock/)
- [CloudFormation一撃で作るAWS料金通知ツール(Email/Slack/LINE対応)](https://dev.classmethod.jp/articles/notify-aws-billing-for-cloudformaiton/)
- [Knowledge Bases for Amazon Bedrock (with OpenSearch Serverless)をSAMで実装してみた](https://dev.classmethod.jp/articles/sam-knowledge-base-for-bedrock-with-oss/)
- [Kendraのアクセスコントロール設定をEntra IDのOpen ID Connectを用いて有効化してみた](https://dev.classmethod.jp/articles/kendra-sharepoint-entraid-oidc/)
- [ECSとCodePipelineのブルー/グリーンデプロイ構成をCDKで実装してみた](https://dev.classmethod.jp/articles/cdk-ecr-ecs-bluegreen-deployment/)
- [FireLens(Fluent Bit)におけるログルーティングの仕組みについて調査してみた](https://dev.classmethod.jp/articles/ecs_firelens_tag/)
- [ECS Service ConnectをTerraformでデプロイしてみた](https://dev.classmethod.jp/articles/ecs-service-connect-terraform/)
- [CloudFormationでAWS WAFのカウントモードとブロックモードを切り替えてみた](https://dev.classmethod.jp/articles/cfn-create-waf-count-block-switch/)
- [NLB/GWLB/CLBの作成を禁止するIAMポリシーを作ってみた](https://dev.classmethod.jp/articles/deny-nlb-glb-clb-iam-policy/)
- [TerraformでCloudFront Functionsを環境ごとに有効化/無効化してみた](https://dev.classmethod.jp/articles/cloudfront-functions-per-env-terraform/)

#### Zenn

2023/5から現在まで投稿している主要のブログサイトになります。代表的な記事は以下の通りです。

- [Macの環境をdotfilesでセットアップしてみた改](https://zenn.dev/tsukuboshi/articles/6e82aef942d9af)
- [Google Calenderの予定をTypeScriptを用いて色別で工数集計してみた](https://zenn.dev/tsukuboshi/articles/31c95d863d8896)
- [MCP Serverを呼び出すAIエージェントをMastra、Next.js、AWS CDKで実装してみた](https://zenn.dev/tsukuboshi/articles/nextjs-mastra-mcp-with-aws)
- [Markdownで書いた職務経歴書を良い感じのWebサイトとPDFに自動変換するツールを作ってみた](https://zenn.dev/tsukuboshi/articles/honox-resume)
- [Claude Codeとghコマンドで作るカスタムスラッシュコマンドn選](https://zenn.dev/tsukuboshi/articles/claude-code-custom-slash-commands)

### イベント登壇

#### [Mita.ts #5](https://mitats.connpass.com/event/340678/)：Mastraに入門してみた 〜AWS CDKを添えて〜

- [Mastraに入門してみた 〜AWS CDKを添えて〜 - Speaker Deck](https://speakerdeck.com/player/c5f37701df3a4d46a3f4ea1e55d2223a)

#### [Classmethod AI Talks(CATs) #14](https://cats.doorkeeper.jp/events/180830)：AWSエンジニアに捧ぐLangChainの歩き方

- [AWSエンジニアに捧ぐLangChainの歩き方 - Speaker Deck](https://speakerdeck.com/player/8c6afd2c50c34c189d72892eebf4c2ae)
- [AWSエンジニアに捧ぐLangChainの歩き方 - YouTube](https://www.youtube.com/embed/AJKS7i67Sxg?si=sFiaMmE_17lAaWO8)

#### [Toranomon Tech Hub #2](https://toranomon-tech-hub.connpass.com/event/337629/)：世界の中心でApp Runnerを叫ぶ  〜Aurora DSQLを添えて〜

- [世界の中心でApp Runnerを叫ぶ  〜Aurora DSQLを添えて〜 - Speaker Deck](https://speakerdeck.com/player/46b7da3d0de64407bdaf9f1226040a21)

#### [JAWS FESTA 2024 in 広島](https://jawsfesta2024.jaws-ug.jp/)：Amplify Gen 2ではじめる 生成AIアプリ開発入門

- [Amplify Gen 2ではじめる 生成AIアプリ開発入門 - Speaker Deck](https://speakerdeck.com/player/98e6569af2b24e4ebff41b46dc4d253a)

#### [Classmethod Odyssey](https://classmethod.connpass.com/event/322685/)：AWSで構築するパターン別RAG構成解説

- [AWSで構築するパターン別RAG構成解説 - Speaker Deck](https://speakerdeck.com/player/2707682b444841d19d18771759abc78e)
- [AWSで実現するRAG構成！Retrieverの種類と最適なインフラパターン解説 - YouTube](https://www.youtube.com/embed/QPhGs0iwBR8?si=_DFt38cwSZKl0bvf)

#### [Bedrock Claude Night 2](https://jawsug-ai.connpass.com/event/319748/)：AWS構成図からCloudFormationとパラメータシートを自動生成するシステムを作ってみた

- [AWS構成図からCloudFormationとパラメータシートを自動生成するシステムを作ってみた - Speaker Deck](https://speakerdeck.com/player/1464a901f9fb4e2e89fda1fa85ab6471)

#### [JAWS-UG東京 ランチタイムLT会 #11](https://jawsug.connpass.com/event/316451/)：5分で分かる(かもしれない)Vector engine for OpenSearch Serverless

- [5分で分かる(かもしれない)Vector engine for OpenSearch Serverless - Speaker Deck](https://speakerdeck.com/player/aaa0830e33354ea6a63b8322be7e08bf)

#### [JAWS-UG朝会 #55](https://jawsug-asa.connpass.com/event/301827/)：君はApplication Composerというサービスを知っているか

- [君はApplication Composerというサービスを知っているか - Speaker Deck](https://speakerdeck.com/player/209b17ab0ec7448da834f4df887d0652)

#### [JAWS-UG CDK支部 #12](https://jawsug-cdk.connpass.com/event/307989/)：CDKをCloudFormationテンプレートとして利用する際の注意点n選

- [CDKをCloudFormationテンプレートとして利用する際の注意点n選 - Speaker Deck](https://speakerdeck.com/player/eb548fa38dd745969c32ccc138cced66)

#### [JAWS-UG朝会 #51](https://jawsug-asa.connpass.com/event/291917/)：インフラエンジニアのためのLambda実践入門

- [インフラエンジニアのためのLambda実践入門 - Speaker Deck](https://speakerdeck.com/player/f541cbd494e941558827ec87039ebfe4)

#### [DevelopersIO 2023](https://event.classmethod.jp/developers-io/2023)：AWSとGitHubを用いたパターン別CI/CD構成解説

- [AWSとGitHubを用いたパターン別CI/CD構成解説 - Speaker Deck](https://speakerdeck.com/player/13ed26fb607a41d598f64b0b899dd0da)
- [AWS基盤でのCI/CD構成を徹底解説！CodeシリーズとGitHubの使い分けも解消 - YouTube](https://www.youtube.com/embed/nJ-eEgfbjG8?si=CiEVatkJa5fNdYqC)

#### [JAWS-UG朝会 #39](https://jawsug-asa.connpass.com/event/255874/)：(今更ながら)AWSのコンテナサービスについてざっくりまとめてみる

- [(今更ながら)AWSのコンテナサービスについてざっくりまとめてみる - Speaker Deck](https://speakerdeck.com/player/bac50c7f2ab44ab5a94c80f82883334b)

#### [JAWS-UG CLI専門支部 #273R](https://jawsug-cli.connpass.com/event/253108/)：LambdaとLine Messaging APIで湯婆婆botを作ってみた

- [LambdaとLine Messaging APIで湯婆婆botを作ってみた - Speaker Deck](https://speakerdeck.com/player/9c9d25fecd894b9b845063e50662b5ea)

#### [DevelopersIO 2022](https://dev.classmethod.jp/news/devio-2022/)：AWS初心者に捧ぐコスト可視化のススメ

- [AWS初心者に捧ぐコスト可視化のススメ - Speaker Deck](https://speakerdeck.com/player/6864a287e4074215b7f179716df7a0b4)
- [AWS初心者に捧ぐコスト可視化のススメ - YouTube](https://www.youtube.com/embed/KWBxZIyDUJY?si=LkuNB641YEB0DF5M)

#### [AKIBA.AWS ONLINE #08](https://dev.classmethod.jp/news/akiba-aws-220523/)：それ、t2.micro選んで大丈夫？

- [それ、t2.micro選んで大丈夫？ - Speaker Deck](https://speakerdeck.com/player/d12345c2b1f94f7fb6626de0d7b81211)

#### [JAWS-UG CLI専門支部 #256M](https://jawsug-cli.connpass.com/event/243629/)：CLI専門支部に参加したらAWSエンジニアに転職できた件について

- [CLI専門支部に参加したらAWSエンジニアに転職できた件について - Speaker Deck](https://speakerdeck.com/player/19623bacacf44d4d8567255085941c1b)

### 特筆事項

#### Software Design 2024年11月号寄稿

**概要**：「第1特集 新世代の開発スタイル はじめてのAI駆動開発」内の「第4章：Infrastructure as Codeで生成AIを活用するアーキテクチャ図⇔IaCコードの変換も自由自在」を寄稿

**参考URL**：[Software Design 2024年11月号 \\| 技術評論社](https://gihyo.jp/magazine/SD/archive/2024/202411)

#### JAWS-UG 茨城運営

**概要**：JAWS-UG茨城の初期メンバーとして2024/11からの立ち上げに貢献し、運営メンバーとして活動中

**参考URL**：[JAWS\\-UG 茨城 \\- connpass](https://jawsug-ibaraki.connpass.com/)
`;function Qo(){const e=Mo(Xo),n=(r=>{const o=[];let s=null,a=[];return r.forEach(i=>{!i.title&&i.level===0?o.push({type:"intro",section:i}):i.level===1||i.level===2?(s&&(o.push({type:"h3-group",section:s,subsections:a}),s=null,a=[]),o.push({type:"regular",section:i})):i.level===3?(s&&o.push({type:"h3-group",section:s,subsections:a}),s=i,a=[]):i.level===4&&s?a.push(i):(s&&(o.push({type:"h3-group",section:s,subsections:a}),s=null,a=[]),o.push({type:"regular",section:i}))}),s&&o.push({type:"h3-group",section:s,subsections:a}),o})(e);return p("div",{className:"min-h-screen bg-gray-50",children:p("div",{className:"max-w-4xl mx-auto py-8 px-4",children:[p("header",{className:"text-center mb-12",children:[p("h1",{className:"text-4xl font-bold text-gray-900 mb-4",children:"職務経歴書"}),p(Uo,{})]}),p("main",{className:"bg-white rounded-lg shadow-lg p-8",children:n.map((r,o)=>{if(r.type==="intro")return p("div",{className:"mb-8",dangerouslySetInnerHTML:{__html:`<p class="mb-4">${Fe(r.section.content)}</p>`}},r.section.id);if(r.type==="h3-group")return p(Zo,{section:r.section,subsections:r.subsections||[]},r.section.id);{const s=Fe(r.section.content);return p(Fo,{title:r.section.title,content:s,level:r.section.level,defaultOpen:r.section.level<=2},r.section.id)}})}),p("footer",{className:"text-center mt-12 text-gray-500",children:[p("p",{children:"Built with HonoX on GitHub Pages"}),p("p",{className:"mt-2",children:["Generated by:"," ",p("a",{href:"https://zenn.dev/tsukuboshi/articles/honox-resume",target:"_blank",rel:"noopener noreferrer",className:"text-blue-600 hover:text-blue-800 underline",children:"Markdownで書いた職務経歴書を良い感じのWebサイトとPDFに自動変換するツールを作ってみた"})]})]})]})})}const Yo=!0,ea=Object.freeze(Object.defineProperty({__proto__:null,__importing_islands:Yo,default:Qo},Symbol.toStringTag,{value:"Module"}));var ft=class extends Error{constructor(t=500,n){super(n==null?void 0:n.message,{cause:n==null?void 0:n.cause});w(this,"res");w(this,"status");this.res=n==null?void 0:n.res,this.status=t}getResponse(){return this.res?new Response(this.res.body,{status:this.status,headers:this.res.headers}):new Response(this.message,{status:this.status})}};const gn=Symbol(),ta=(e,t)=>new Response(e,{headers:{"Content-Type":t.replace(/^[^;]+/,n=>n.toLowerCase())}}).formData(),na=1e4,yt=e=>"headers"in e,ra=async(e,t=Object.create(null))=>{var s;const{all:n=!1,dot:r=!1}=t,o=(s=(yt(e)?e.headers:e.raw.headers).get("Content-Type"))==null?void 0:s.split(";")[0].trim().toLowerCase();return o==="multipart/form-data"||o==="application/x-www-form-urlencoded"?sa(e,{all:n,dot:r}):{}};async function sa(e,t){if(!yt(e)&&e.bodyCache.formData)return zn(await e.bodyCache.formData,t);const n=yt(e)?e.headers:e.raw.headers,r=await e.arrayBuffer(),o=ta(r,n.get("Content-Type")||"");yt(e)||(e.bodyCache.formData=o);const s=await o;return s?zn(s,t):{}}function zn(e,t){const n=Object.create(null),r={count:0};return e.forEach((o,s)=>{t.all||s.endsWith("[]")?oa(n,s,o):n[s]=o}),t.dot&&Object.entries(n).forEach(([o,s])=>{o.includes(".")&&(aa(n,o,s,r),delete n[o])}),n}const oa=(e,t,n)=>{e[t]!==void 0?Array.isArray(e[t])?e[t].push(n):e[t]=[e[t],n]:t.endsWith("[]")?e[t]=[n]:e[t]=n},aa=(e,t,n,r)=>{if(/(?:^|\.)(?:__proto__|constructor\.prototype)\./.test(t))return;let o=e;const s=t.split(".",34);s.length>33&&Kn(),s.forEach((a,i)=>{i===s.length-1?o[a]=n:((!o[a]||typeof o[a]!="object"||Array.isArray(o[a])||o[a]instanceof File)&&(r.count++>=na&&Kn(),o[a]=Object.create(null)),o=o[a])})},Kn=()=>{throw new Error("Nesting limit exceeded")},Or=e=>{const t=e.split("/");return t[0]===""&&t.shift(),t},_r=e=>{const{groups:t,path:n}=ia(e),r=Or(n);return ca(r,t)},ia=e=>{const t=[];return e=e.replace(/\{[^}]+\}/g,(n,r)=>{const o=`@${r}`;return t.push([o,n]),o}),{groups:t,path:e}},ca=(e,t)=>{for(let n=t.length-1;n>=0;n--){const[r]=t[n];for(let o=e.length-1;o>=0;o--)if(e[o].includes(r)){e[o]=e[o].replace(r,t[n][1]);break}}return e},ht={},jr=(e,t)=>{if(e==="*")return"*";const n=e.match(/^\:([^\{\}]+)(?:\{(.+)\})?$/);if(n){const r=`${e}#${t}`;return ht[r]||(n[2]?ht[r]=t===""?[r,n[1],new RegExp(`^(?:${n[2]})(?=/$)`)]:t&&t[0]!==":"&&t[0]!=="*"?[r,n[1],new RegExp(`^(?:${n[2]})(?=/${t})`)]:[e,n[1],new RegExp(`^(?:${n[2]})$`)]:ht[r]=[e,n[1],!0]),ht[r]}return null},ze=(e,t)=>{try{return t(e)}catch{return e.replace(/(?:%[0-9A-Fa-f]{2})+/g,n=>{try{return t(n)}catch{return n}})}},Bt=e=>decodeURI(e.includes("%25")?e.replace(/%25/g,"%2525"):e),Nr=e=>{const t=e.url,n=t.charCodeAt(0)===47?0:t.indexOf("/",t.indexOf(":")+4);let r=n;for(;r<t.length;r++){const o=t.charCodeAt(r);if(o===37){const s=t.indexOf("?",r),a=t.indexOf("#",r),i=s===-1?a===-1?void 0:a:a===-1?s:Math.min(s,a),c=t.slice(n,i),l=ze(c,Bt);if(/%(?![0-9A-Fa-f]{2})/.test(c)){const f=new URL("http://localhost");if(f.pathname=l.replace(/[\\\t\n\r]/g,encodeURIComponent),ze(f.pathname,Bt)!==l)return ze(c.replace(/%(?![0-9A-Fa-f]{2})/g,"%25"),Bt)}return l}else if(o===63||o===35)break}return t.slice(n,r)},la=e=>{const t=Nr(e);return t.length>1&&t.at(-1)==="/"?t.slice(0,-1):t},Ee=(e,t,...n)=>(n.length&&(t=Ee(t,...n)),`${(e==null?void 0:e[0])==="/"?"":"/"}${e}${t==="/"?"":`${(e==null?void 0:e.at(-1))==="/"?"":"/"}${(t==null?void 0:t[0])==="/"?t.slice(1):t}`}`),Mr=e=>{if(e.charCodeAt(e.length-1)!==63||!e.includes(":"))return null;const t=e.split("/"),n=[];let r="";return t.forEach(o=>{if(o!==""&&!/\:/.test(o))r+="/"+o;else if(/\:/.test(o))if(o.charCodeAt(o.length-1)===63){n.length===0&&r===""?n.push("/"):n.push(r);const s=o.slice(0,-1);r+="/"+s,n.push(r)}else r+="/"+o}),n.filter((o,s,a)=>a.indexOf(o)===s)},rn=e=>e.indexOf("%")!==-1?ze(e,fa):e,Ht=e=>(e.indexOf("+")!==-1&&(e=e.replace(/\+/g," ")),rn(e)),$r=(e,t,n)=>{const r=e.indexOf("#",8);r!==-1&&(e=e.slice(0,r));let o;if(!n&&t&&!/[%+&=]/.test(t)){const i=e.indexOf("?",8);let c=i;if(c===-1)return;for(e.startsWith(t,c+1)||(c=e.indexOf(`&${t}`,c+1));c!==-1;){const l=e.charCodeAt(c+t.length+1);if(l===61||l===38||isNaN(l)){if(c>i&&/(?:^|&)[^=&]*[%+]/.test(e.slice(i+1,c)))break;if(l===61){const f=c+t.length+2,h=e.indexOf("&",f);return Ht(e.slice(f,h===-1?void 0:h))}return""}c=e.indexOf(`&${t}`,c+1)}if(o=/[%+]/.test(e),!o)return}const s=Object.create(null);o??(o=/[%+]/.test(e));let a=e.indexOf("?",8);for(;a!==-1;){const i=e.indexOf("&",a+1);let c=e.indexOf("=",a);c>i&&i!==-1&&(c=-1);let l=e.slice(a+1,c===-1?i===-1?void 0:i:c);if(o&&(l=Ht(l)),a=i,l==="")continue;let f;c===-1?f="":(f=e.slice(c+1,i===-1?void 0:i),o&&(f=Ht(f))),n?(s[l]&&Array.isArray(s[l])||(s[l]=[]),s[l].push(f)):s[l]??(s[l]=f)}return t?s[t]:s},ua=$r,da=(e,t)=>$r(e,t,!0),fa=decodeURIComponent;var Ze,G,ne,Fr,Wr,sn,Q,er,ha=(er=class{constructor(e,t="/",n=[[]]){R(this,ne);w(this,"raw");R(this,Ze);R(this,G);w(this,"routeIndex",0);w(this,"path");w(this,"bodyCache",{});R(this,Q,e=>{const{bodyCache:t,raw:n}=this,r=t[e];if(r)return r;for(const o in t)return t[o].then(s=>{o==="json"&&(s=JSON.stringify(s));const a=o==="formData"?void 0:n.headers.get("content-type");return new Response(s,{headers:a?{"Content-Type":a}:void 0})[e]()});return t[e]=n[e]()});this.raw=e,this.path=t,x(this,G,n)}param(e){return e?D(this,ne,Fr).call(this,e):D(this,ne,Wr).call(this)}query(e){return ua(this.url,e)}queries(e){return da(this.url,e)}header(e){if(e)return this.raw.headers.get(e)??void 0;const t=Object.create(null);return this.raw.headers.forEach((n,r)=>{t[r]=n}),t}async parseBody(e){return ra(this,e)}json(){return u(this,Q).call(this,"text").then(e=>JSON.parse(e))}text(){return u(this,Q).call(this,"text")}arrayBuffer(){return u(this,Q).call(this,"arrayBuffer")}bytes(){return u(this,Q).call(this,"arrayBuffer").then(e=>new Uint8Array(e))}blob(){return u(this,Q).call(this,"blob")}formData(){return u(this,Q).call(this,"formData")}addValidatedData(e,t){(u(this,Ze)??x(this,Ze,{}))[e]=t}valid(e){var t;return(t=u(this,Ze))==null?void 0:t[e]}get url(){return this.raw.url}get method(){return this.raw.method}get[gn](){return u(this,G)}get matchedRoutes(){return u(this,G)[0].map(([[,e]])=>e)}get routePath(){return u(this,G)[0].map(([[,e]])=>e)[this.routeIndex].path}},Ze=new WeakMap,G=new WeakMap,ne=new WeakSet,Fr=function(e){var r;const t=(r=u(this,G)[0][this.routeIndex])==null?void 0:r[1][e],n=D(this,ne,sn).call(this,t);return n&&rn(n)},Wr=function(){var n;const e={},t=Object.keys(((n=u(this,G)[0][this.routeIndex])==null?void 0:n[1])??{});for(const r of t){const o=D(this,ne,sn).call(this,u(this,G)[0][this.routeIndex][1][r]);o!==void 0&&(e[r]=rn(o))}return e},sn=function(e){return u(this,G)[1]?u(this,G)[1][e]:e},Q=new WeakMap,er);const pa="text/plain; charset=UTF-8",Gt=(e,t)=>({"Content-Type":e,...t}),Be=(e,t)=>new Response(e,t);var Xe,Qe,Y,De,ee,$,Ye,Ie,Pe,ye,et,tt,ae,ke,tr,ma=(tr=class{constructor(e,t){R(this,ae);R(this,Xe);R(this,Qe);w(this,"env",{});R(this,Y);w(this,"finalized",!1);w(this,"error");R(this,De);R(this,ee);R(this,$);R(this,Ye);R(this,Ie);R(this,Pe);R(this,ye);R(this,et);R(this,tt);w(this,"render",(...e)=>(u(this,Ie)??x(this,Ie,t=>this.html(t)),u(this,Ie).call(this,...e)));w(this,"setLayout",e=>x(this,Ye,e));w(this,"getLayout",()=>u(this,Ye));w(this,"setRenderer",e=>{x(this,Ie,e)});w(this,"header",(e,t,n)=>{this.finalized&&!u(this,$).bodyUsed&&x(this,$,Be(u(this,$).body,u(this,$)));const r=u(this,$)?u(this,$).headers:u(this,ye)??x(this,ye,new Headers);t===void 0?r.delete(e):n!=null&&n.append?r.append(e,t):r.set(e,t)});w(this,"status",e=>{x(this,De,e)});w(this,"set",(e,t)=>{u(this,Y)??x(this,Y,new Map),u(this,Y).set(e,t)});w(this,"get",e=>u(this,Y)?u(this,Y).get(e):void 0);w(this,"newResponse",(...e)=>D(this,ae,ke).call(this,...e));w(this,"body",(e,t,n)=>D(this,ae,ke).call(this,e,t,n));w(this,"text",(e,t,n)=>!u(this,ye)&&!u(this,De)&&!t&&!n&&!this.finalized?new Response(e):D(this,ae,ke).call(this,e,t,Gt(pa,n)));w(this,"json",(e,t,n)=>D(this,ae,ke).call(this,JSON.stringify(e),t,Gt("application/json",n)));w(this,"html",(e,t,n)=>{const r=o=>D(this,ae,ke).call(this,o,t,Gt("text/html; charset=UTF-8",n));return typeof e=="object"?At(e,Re.Stringify,!1,{}).then(r):r(e)});w(this,"redirect",(e,t)=>{const n=String(e);return this.header("Location",/[^\x00-\xFF]/.test(n)?encodeURI(n):n),this.newResponse(null,t??302)});w(this,"notFound",()=>(u(this,Pe)??x(this,Pe,()=>Be()),u(this,Pe).call(this,this)));x(this,Xe,e),t&&(x(this,ee,t.executionCtx),this.env=t.env,x(this,Pe,t.notFoundHandler),x(this,tt,t.path),x(this,et,t.matchResult))}get req(){return u(this,Qe)??x(this,Qe,new ha(u(this,Xe),u(this,tt),u(this,et))),u(this,Qe)}get event(){if(u(this,ee)&&"respondWith"in u(this,ee))return u(this,ee);throw Error("This context has no FetchEvent")}get executionCtx(){if(u(this,ee))return u(this,ee);throw Error("This context has no ExecutionContext")}get res(){return u(this,$)||x(this,$,Be(null,{headers:u(this,ye)??x(this,ye,new Headers)}))}set res(e){if(u(this,$)&&e){e=Be(e.body,e);for(const[t,n]of u(this,$).headers.entries())if(t!=="content-type")if(t==="set-cookie"){const r=u(this,$).headers.getSetCookie();e.headers.delete("set-cookie");for(const o of r)e.headers.append("set-cookie",o)}else e.headers.set(t,n)}x(this,$,e),this.finalized=!0}get var(){return u(this,Y)?Object.fromEntries(u(this,Y)):{}}},Xe=new WeakMap,Qe=new WeakMap,Y=new WeakMap,De=new WeakMap,ee=new WeakMap,$=new WeakMap,Ye=new WeakMap,Ie=new WeakMap,Pe=new WeakMap,ye=new WeakMap,et=new WeakMap,tt=new WeakMap,ae=new WeakSet,ke=function(e,t,n){let r=u(this,$)?new Headers(u(this,$).headers):u(this,ye);if(typeof t=="object"&&t.headers){r??(r=new Headers);for(const[s,a]of new Headers(t.headers))s==="set-cookie"?r.append(s,a):r.set(s,a)}if(n){if(!r){let s=0;for(const a in n)if(++s>1||typeof n[a]!="string"){r=new Headers;break}}if(r)for(const s in n){const a=n[s];if(typeof a=="string")r.set(s,a);else{r.delete(s);for(const i of a)r.append(s,i)}}}const o=typeof t=="number"?t:(t==null?void 0:t.status)??u(this,De);return Be(e,{status:o,headers:r??n})},tr);const qn=(e,t,n)=>(r,o)=>{let s=-1;return a(0);async function a(i){if(i<=s)throw new Error("next() called multiple times");s=i;let c,l=!1,f;if(e[i]?(f=e[i][0][0],r.req.routeIndex=i):f=i===e.length&&o||void 0,f)try{c=await f(r,()=>a(i+1))}catch(h){if(h instanceof Error&&t)r.error=h,c=await t(h,r),l=!0;else throw h}else r.finalized===!1&&n&&(c=await n(r));return c&&(r.finalized===!1||l)&&(r.res=c),r}},ga=e=>e.req[gn][0].map(([[,t]])=>t),ya=(e,t)=>{var n;return((n=ga(e).at(e.req.routeIndex))==null?void 0:n.path)??""},ba=["get","post","put","delete","options","patch","query"],Br="Can not add a route since the matcher is already built.";var Hr=class extends Error{};const Vn=e=>{let t=e.length;for(;t>0&&e.charCodeAt(t-1)===47;)t--;return e.length-t},Sa=(e,t,n)=>{if(!/[:*]/.test(t))return t.length;const r=e.req.path,o=e.req[gn],s=new Set;let a=0;for(const i of _r(t)){if(i[0]===":"&&i.endsWith("}?"))throw new Error(`mount(): Optional regular expression parameters are not supported in "${n}".`);const c=jr(i);if(c&&c!=="*"){const l=c[1];if(s.has(l))throw new Error(`mount(): Duplicate path parameter "${l}" in "${n}".`);s.add(l)}if(c&&c!=="*"&&c[2]!==!0){const l=o.length===2?o[1][o[0][e.req.routeIndex][1][c[1]]]:o[0][e.req.routeIndex][1][c[1]];a+=l.length+1}else if(c||i.endsWith("*")){const l=r.indexOf("/",a+1);a=l===-1?r.length:l}else a+=i.length+1}return a},wa=(e,t,n)=>{if(/[^/]\*$/.test(n))throw new Error(`mount(): Wildcard must follow "/" in "${n}".`);const r=Sa(e,t,n),o=e.req.path.slice(r)||"/";if(r>e.req.path.length||o[0]!=="/"||/\/(?:\.|%2e){1,2}(?:\/|$)/i.test(o))throw new ft(400,{message:"Invalid mounted path"});const s=e.req.raw.url;if(/^[^/?#]*\/\/[^/?#\\]*[?#\\]/.test(s))throw new ft(400,{message:"Invalid mounted path"});const a=s.search(/[?#]/),i=Vn(a===-1?s:s.slice(0,a));if(i>1&&Vn(e.req.path)===i-1)throw new ft(400,{message:"Invalid mounted path"});const c=new URL(s);if(c.pathname=o.replace(/[\\\t\n\r]/g,encodeURIComponent),o.includes("%")){let l;try{l=decodeURI(o)}catch{}if(l===void 0&&ze(c.pathname,f=>decodeURI(f.replace(/%25/g,"%2525")))!==o)throw new ft(400,{message:"Invalid mounted path"})}return new Request(c,e.req.raw)},Aa=e=>e.text("404 Not Found",404),Jn=(e,t)=>{if("getResponse"in e){const n=e.getResponse();return t.newResponse(n.body,n)}return console.error(e),t.text("Internal Server Error",500)};var z,O,Gr,K,me,bt,St,Te,Ca=(Te=class{constructor(t={}){R(this,O);w(this,"get");w(this,"post");w(this,"put");w(this,"delete");w(this,"options");w(this,"patch");w(this,"query");w(this,"all");w(this,"on");w(this,"use");w(this,"router");w(this,"getPath");w(this,"_basePath","/");R(this,z,"/");w(this,"routes",[]);R(this,K,Aa);w(this,"errorHandler",Jn);w(this,"onError",t=>(this.errorHandler=t,this));w(this,"notFound",t=>(x(this,K,t),this));w(this,"fetch",(t,...n)=>D(this,O,St).call(this,t,n[1],n[0],t.method));w(this,"request",(t,n,r,o)=>t instanceof Request?this.fetch(n?new Request(t,n):t,r,o):(t=t.toString(),this.fetch(new Request(/^https?:\/\//.test(t)?t:`http://localhost${Ee("/",t)}`,n),r,o)));w(this,"fire",()=>{addEventListener("fetch",t=>{t.respondWith(D(this,O,St).call(this,t.request,t,void 0,t.request.method))})});[...ba,"all"].forEach(o=>{this[o]=(s,...a)=>{const i=o.toUpperCase();return typeof s=="string"?x(this,z,s):D(this,O,me).call(this,i,u(this,z),s),a.forEach(c=>{D(this,O,me).call(this,i,u(this,z),c)}),this}}),this.on=(o,s,...a)=>{for(const i of[s].flat()){x(this,z,i);for(const c of[o].flat()){const l=c.toUpperCase();for(const f of a)D(this,O,me).call(this,l,u(this,z),f)}}return this},this.use=(o,...s)=>(typeof o=="string"?x(this,z,o):(x(this,z,"*"),s.unshift(o)),s.forEach(a=>{D(this,O,me).call(this,"ALL",u(this,z),a)}),this);const{strict:n,...r}=t;Object.assign(this,r),this.getPath=n??!0?t.getPath??Nr:la}route(t,n){const r=this.basePath(t);return n.routes.map(o=>{var a;let s;n.errorHandler===Jn?s=o.handler:(s=async(i,c)=>(await qn([],n.errorHandler)(i,()=>o.handler(i,c))).res,s[ar]=o.handler),D(a=r,O,me).call(a,o.method,o.path,s,o.basePath)}),this}basePath(t){const n=D(this,O,Gr).call(this);return n._basePath=Ee(this._basePath,t),n}mount(t,n,r){let o,s;r&&(typeof r=="function"?s=r:(s=r.optionHandler,r.replaceRequest===!1?o=l=>l:o=r.replaceRequest));const a=s?l=>{const f=s(l);return Array.isArray(f)?f:[f]}:l=>{let f;try{f=l.executionCtx}catch{}return[l.env,f]},i=l=>{const f=ya(l);return wa(l,f.replace(/\/?\*$/,""),f)},c=async(l,f)=>{const h=await n(o?o(l.req.raw):i(l),...a(l));if(h)return h;await f()};return D(this,O,me).call(this,"ALL",/(?:^|\/)\*$/.test(t)?t:Ee(t,"*"),c),this}},z=new WeakMap,O=new WeakSet,Gr=function(){const t=new Te({router:this.router,getPath:this.getPath});return t.errorHandler=this.errorHandler,x(t,K,u(this,K)),t.routes=this.routes,t},K=new WeakMap,me=function(t,n,r,o){n=Ee(this._basePath,n);const s={basePath:o!==void 0?Ee(this._basePath,o):this._basePath,path:n,method:t,handler:r};this.router.add(t,n,[r,s]),this.routes.push(s)},bt=function(t,n){if(t instanceof Error)return this.errorHandler(t,n);throw t},St=function(t,n,r,o){if(o==="HEAD")return(async()=>new Response(null,await D(this,O,St).call(this,t,n,r,"GET")))();const s=this.getPath(t,{env:r}),a=this.router.match(o,s),i=new ma(t,{path:s,matchResult:a,env:r,executionCtx:n,notFoundHandler:u(this,K)});if(a[0].length===1){let l;try{l=a[0][0][0][0](i,async()=>{i.res=await u(this,K).call(this,i)})}catch(f){return D(this,O,bt).call(this,f,i)}return l instanceof Promise?l.then(f=>f||(i.finalized?i.res:u(this,K).call(this,i))).catch(f=>D(this,O,bt).call(this,f,i)):l??u(this,K).call(this,i)}const c=qn(a[0],this.errorHandler,u(this,K));return(async()=>{try{const l=await c(i);if(!l.finalized)throw new Error("Context is not finalized. Did you forget to return a Response object or `await next()`?");return l.res}catch(l){return D(this,O,bt).call(this,l,i)}})()},Te);const X=()=>Object.create(null),Ur=[];function va(e,t){const n=this.buildAllMatchers(),r=(o,s)=>{const a=n[o]||n.ALL,i=a[2][s];if(i)return i;const c=s.match(a[0]);if(!c)return[[],Ur];const l=c.indexOf("",1);return[a[1][l],c]};return this.match=r,r(e,t)}const xa="[^/]+",Ea="[^]*",ka="(?:|/[^]*)",ge=Symbol(),Zn=new Set(".\\+*[^]$()");function Ra(e,t){return e.length===1?t.length===1?e<t?-1:1:-1:t.length===1?1:e==="[^]*"||e==="(?:|/[^]*)"?t==="[^]*"?-1:1:t==="[^]*"||t==="(?:|/[^]*)"?-1:e==="[^/]+"?1:t==="[^/]+"?-1:e.length===t.length?e<t?-1:1:t.length-e.length}var ie,be,q,Se,Da=(Se=class{constructor(){R(this,ie);R(this,be);R(this,q,X())}insert(t,n,r,o,s){let a=this;for(let i=0,c=t.length;i<c;i++){const l=t[i],f=l.length===1?l==="*"?i===c-1?["","",Ea]:["","",xa]:null:l==="/*"?["","",ka]:l.match(/^\:([^\{\}]+)(?:\{(.+)\})?$/);let h;if(f){const d=f[1];let y=f[2]||"[^/]+";if(d&&f[2]&&(new RegExp(y).test("")||(y=y.replace(/^\((?!\?:)(?=[^)]+\)$)/,"(?:"),/\((?!\?:)/.test(y))||y.length===1&&Zn.has(y)))throw ge;if(s.push(y),h=u(a,q)[y],!h){if(y!=="[^]*"&&y!=="(?:|/[^]*)"){for(const A in u(a,q))if((y.length>1||A.length>1)&&A!=="[^]*"&&A!=="(?:|/[^]*)")throw ge}h=u(a,q)[y]=new Se}d!==""&&(u(h,be)??x(h,be,o.varIndex++),r.push([d,u(h,be)]))}else if(s.push(l),h=u(a,q)[l],!h){for(const d in u(a,q))if(d.length>1&&d!=="[^]*"&&d!=="(?:|/[^]*)")throw ge;h=u(a,q)[l]=new Se}a=h}if(u(a,ie)!==void 0)throw ge;x(a,ie,n)}buildRegExpStr(){const t=Object.keys(u(this,q)).sort(Ra).map(n=>{const r=u(this,q)[n],o=r.buildRegExpStr();return o===""?"":(typeof u(r,be)=="number"?`(${n})@${u(r,be)}`:Zn.has(n)?`\\${n}`:n)+o}).filter(Boolean);return typeof u(this,ie)=="number"&&u(this,ie)!==-1&&t.unshift(`#${u(this,ie)}`),t.length===0?"":t.length===1?t[0]:"(?:"+t.join("|")+")"}},ie=new WeakMap,be=new WeakMap,q=new WeakMap,Se),nt,Le,rt,nr,Xn=(nr=class{constructor(){R(this,nt,{varIndex:0});R(this,Le,new Da);R(this,rt,0);w(this,"paths",X())}insert(e,t){const n=[];if(t){u(this,Le).insert(e.split(""),-1,[],u(this,nt),n),this.paths[e]=[-1,[],n];return}const r=[],o=[];let s=e;for(let i=0;;){let c=!1;if(s=s.replace(/\{(?:\{[\d,]+\}|[^}])+\}/g,l=>{const f=`@\\${i}`;return o[i]=[f,l],i++,c=!0,f}),!c)break}const a=s.match(/(?::[^\/]+)|(?:\/\*$)|./gs)||[];for(let i=o.length-1;i>=0;i--){const[c]=o[i];for(let l=a.length-1;l>=0;l--)if(a[l].indexOf(c)!==-1){a[l]=a[l].replace(c,o[i][1]);break}}u(this,Le).insert(a,u(this,rt),r,u(this,nt),n),this.paths[e]=[Sn(this,rt)._++,r,n]}buildRegExp(){let e=u(this,Le).buildRegExpStr();if(e==="")return[/^$/,[],[]];let t=0;const n=[],r=[];return e=e.replace(/#(\d+)|@(\d+)|\.\*\$/g,(o,s,a)=>s!==void 0?(n[++t]=Number(s),"$()"):(a!==void 0&&(r[Number(a)]=++t),"")),[new RegExp(`^${e}`),n,r]}},nt=new WeakMap,Le=new WeakMap,rt=new WeakMap,nr);function Ia(e){const t=e[e.length-1];return t==="[^]*"||t==="(?:|/[^]*)"}function Pa(e,t){const n=e.length-1;for(let r=0;r<n;r++)if(e[r]!==t[r])return!1;return e[n]==="[^]*"||t.length===n||t[n]==="/"}var ce,le,we,on,zr,rr,Ta=(rr=class{constructor(){R(this,we);w(this,"name","RegExpRouter");R(this,ce);R(this,le);w(this,"match",va);x(this,ce,{ALL:[]}),x(this,le,{ALL:new Xn})}add(e,t,n){const r=u(this,ce);if(!r)throw new Error(Br);const o=u(this,le);if(!r[e]){o[e]=new Xn,r[e]=[...r.ALL];for(const i in o.ALL.paths)D(this,we,on).call(this,e,i)}t==="/*"&&(t="*");const s=e==="ALL"?Object.keys(r):[e],a=Mr(t)||[t];for(const i of a)for(const c of s)o[c].paths[i]||D(this,we,on).call(this,c,i),r[c].push([n,i])}buildAllMatchers(){const e=X();for(const t of Object.keys(u(this,ce)))e[t]=D(this,we,zr).call(this,t);return x(this,ce,x(this,le,void 0)),e}},ce=new WeakMap,le=new WeakMap,we=new WeakSet,on=function(e,t){try{u(this,le)[e].insert(t,!/\*|\/:/.test(t))}catch(n){throw n===ge?new Hr(t):n}},zr=function(e){const t=u(this,ce)[e],n=u(this,le)[e],r=X(),o=[],[s,a,i]=n.buildRegExp(),c=X(),l=t.map(([h,d],y)=>((c[d]??(c[d]=[])).push(y),[h,n.paths[d][1].reduceRight((A,[E,C])=>(A[E]=i[C],A),X())])),f=Object.keys(c).filter(h=>Ia(n.paths[h][2]));for(const h in n.paths){const[d,,y]=n.paths[h],A=[...c[h]];for(const C of f)C!==h&&Pa(n.paths[C][2],y)&&A.push(...c[C]);const E=A.sort((C,k)=>C-k).map(C=>l[C]);if(d===-1){const C=Math.max(-1,...E.flatMap(([,k])=>Object.values(k)));r[h]=[E,C===-1?Ur:h.match(s).slice(0,C+1)]}else o[d]=E}return[s,a.map(h=>o[h]),r]},rr),ue,te,sr,La=(sr=class{constructor(e){w(this,"name","SmartRouter");R(this,ue,[]);R(this,te,[]);x(this,ue,e.routers)}add(e,t,n){if(!u(this,te))throw new Error(Br);u(this,te).push([e,t,n])}match(e,t){if(!u(this,te))throw new Error("Fatal error");const n=u(this,ue),r=u(this,te),o=n.length;let s=0,a;for(;s<o;s++){const i=n[s];try{for(let c=0,l=r.length;c<l;c++)i.add(...r[c]);a=i.match(e,t)}catch(c){if(c instanceof Hr)continue;throw c}this.match=i.match.bind(i),x(this,ue,[i]),x(this,te,void 0);break}if(s===o)throw new Error("Fatal error");return this.name=`SmartRouter + ${this.activeRouter.name}`,a}get activeRouter(){if(u(this,te)||u(this,ue).length!==1)throw new Error("No active router has been determined yet.");return u(this,ue)[0]}},ue=new WeakMap,te=new WeakMap,sr);const Ut=X();let Oa=0;var Oe,U,st,_e,_,Z,oe,je,_a=(je=class{constructor(){R(this,Z);R(this,Oe,[]);R(this,U,X());R(this,st,[]);R(this,_e);R(this,_,Ut)}insert(t,n,r){var l;let o=this;const s=_r(n),a=new Set;let i=0;for(const f of s){const h=s[++i],d=jr(f,h)||(h===void 0&&f&&f.indexOf("*")===f.length-1?f:null),y=Array.isArray(d),A=y?d[0]:d||f,E=(l=u(o,U))[A]||(l[A]=new je);d&&!u(E,_e)&&(x(E,_e,d),u(o,st).push(E)),o=E,y&&a.add(d[1])}const c=X();c[t]={handler:r,possibleKeys:[...a],score:++Oa},u(o,Oe).push(c)}search(t,n){var l;const r=[];x(this,_,Ut);let o=[this];const s=Or(n),a=[],i=s.length;let c=null;for(let f=0;f<i;f++){const h=s[f],d=f===i-1,y=[];for(let E=0,C=o.length;E<C;E++){const k=o[E],S=u(k,U)[h];S&&(x(S,_,u(k,_)),d?(u(S,U)["*"]&&D(this,Z,oe).call(this,r,u(S,U)["*"],t,u(k,_)),D(this,Z,oe).call(this,r,S,t,u(k,_))):y.push(S));for(const m of u(k,st)){const g=u(m,_e),b=u(k,_)===Ut?{}:{...u(k,_)};if(typeof g=="string"){(g==="*"||h.startsWith(g.slice(0,-1)))&&(D(this,Z,oe).call(this,r,m,t,u(k,_)),g==="*"&&h!==""&&(x(m,_,b),y.push(m)));continue}const[,v,I]=g;if(!(!h&&I===!0)){if(I!==!0){if(!c){c=[];let Ce=n[0]==="/"?1:0;for(let V=0;V<i;V++)c[V]=Ce,Ce+=s[V].length+1}const B=n.slice(c[f]),re=I.exec(B);if(re){Object.hasOwn(b,v)||(b[v]=re[0]),D(this,Z,oe).call(this,r,m,t,u(k,_),b),re[0].length===B.length&&u(m,U)["*"]&&D(this,Z,oe).call(this,r,u(m,U)["*"],t,u(k,_),b);for(const Ce in u(m,U)){x(m,_,b);const V=((l=re[0].match(/\//g))==null?void 0:l.length)??0;(a[V]||(a[V]=[])).push(m);break}continue}}(I===!0||I.test(h))&&(Object.hasOwn(b,v)||(b[v]=h),d?(D(this,Z,oe).call(this,r,m,t,b,u(k,_)),u(m,U)["*"]&&D(this,Z,oe).call(this,r,u(m,U)["*"],t,b,u(k,_))):(x(m,_,b),y.push(m)))}}}const A=a.shift();o=A?y.concat(A):y}return r[1]&&r.sort((f,h)=>f.score-h.score),[r.map(({handler:f,params:h})=>[f,h])]}},Oe=new WeakMap,U=new WeakMap,st=new WeakMap,_e=new WeakMap,_=new WeakMap,Z=new WeakSet,oe=function(t,n,r,o,s){for(let a=0,i=u(n,Oe).length;a<i;a++){const c=u(n,Oe)[a],l=c[r]||c.ALL;if(l){l.params=X(),t.push(l);for(let f=0,h=l.possibleKeys.length;f<h;f++){const d=l.possibleKeys[f];l.params[d]=s!=null&&s[d]&&!f?s[d]:o[d]??(s==null?void 0:s[d])}}}},je),ot,or,ja=(or=class{constructor(){w(this,"name","TrieRouter");R(this,ot,new _a)}add(e,t,n){for(const r of Mr(t)||[t])u(this,ot).insert(e,r,n)}match(e,t){return u(this,ot).search(e,t)}},ot=new WeakMap,or),wt=class extends Ca{constructor(e={}){super(e),this.router=e.router??new La({routers:[new Ta,new ja]})}};const Na=e=>e,Kr=new ss,Qn=e=>(e=e.replace(/\.tsx?$/g,"").replace(/\.mdx?$/g,"").replace(/^\/?index$/,"/").replace(/\/index$/,"").replace(/\[\.{3}.+\]/,"*").replace(/\((.+?)\)/g,"").replace(/\[(.+?)\]/g,":$1").replace(/\/\/+/g,"/"),e.startsWith("/")?e:"/"+e),zt=e=>{const t={};for(const[n,r]of Object.entries(e)){const o=n.split("/"),s=o.pop(),a=o.join("/");t[a]||(t[a]={}),s&&(t[a][s]=r)}for(const[n,r]of Object.entries(t)){const o=Object.entries(r).sort(([s],[a])=>s[0]==="["&&a[0]!=="["?1:s[0]!=="["&&a[0]==="["?-1:s.localeCompare(a));t[n]=Object.fromEntries(o)}return t},Ma=e=>Object.keys(e).sort((n,r)=>{const o=n.split("/").length,s=r.split("/").length;return o-s||r.localeCompare(n)}).map(n=>({[n]:e[n]})),$a=e=>{const t={};for(const r of Object.keys(e)){const o=r.split("/");o.pop();const s=o.join("/");t[s]||(t[s]=[]),t[s].includes(r)||t[s].push(r)}const n=Object.keys(t).sort((r,o)=>o.length-r.length);for(const r of n)for(const o of n)if(o.startsWith(r)&&o!==r){const s=new Set([...t[o],...t[r]]);t[o]=[...s]}return t},qr="_404.tsx",Fa="_error.tsx",Wa=["GET","POST","PUT","DELETE","OPTIONS","PATCH"],Ba=e=>{var k;const t=e.root,n=new RegExp(`^${t}`),r=S=>Qn(S.replace(n,"")),o=new wt,s=new Map;o.use(async function(m,g){await Kr.run(m,()=>g())});const a=e.NOT_FOUND,i=zt(a),c=e.ERROR,l=zt(c),f=e.RENDERER,h=$a(f),d=e.MIDDLEWARE,y=e.ROUTES,A=Ma(zt(y)),E=(S,m)=>{let g=m[S]??[];const b=I=>(g=m[I.join("/")],g||(I.pop(),I.length&&b(I)),g??[]),v=S.split("/");return g=b(v),g.sort((I,B)=>I.split("/").length-B.split("/").length),g},C={};for(const S of A)for(const[m,g]of Object.entries(S)){const b=new wt;let v=!1;const I=Ha(m,i);I&&b.use(async(L,T)=>{if(await T(),L.res.status===404){const F=await I(L),N=new Response(F.body,{status:404,headers:F.headers});L.res=N}}),E(m,h).map(L=>{const T=f[L];T[fe]&&(v=!0);const N=T.default;N&&b.all("*",N)});const re=L=>L.replaceAll("[","\\[").replaceAll("]","\\]").replaceAll("(","\\(").replaceAll(")","\\)"),Ce=L=>Object.keys(d).find(T=>new RegExp(re(L)+"/_middleware.tsx?").test(T)),V=(L,T)=>{const F=T.split("/"),N=[];for(let W=F.length-1;W>0;W--)N.push(F.slice(0,W).join("/"));return N.some(W=>{var J;return(J=s.get(W))==null?void 0:J.has(L)})};let ve=Ce(m);if(!ve){const L=m.split("/");for(let T=L.length-1;T>=0;T--){const F=L.slice(0,T).join("/");if(!F.includes(t))break;const N=Ce(F);if(N&&!V(N,m)){ve=N;break}}}if(ve){const L=d[ve],T=ve.replace("/_middleware.tsx","").replace("/_middleware.ts",""),F=T===m||m.startsWith(T+"/");L.default&&F&&(b.use(...L.default),s.has(m)||s.set(m,new Set),(k=s.get(m))==null||k.add(ve))}for(const[L,T]of Object.entries(g)){const F=T[fe],N=Na(async function(se,ts){se.set(fe,F?!0:v),await ts()}),W=T.default,J=Qn(L);W&&"fetch"in W&&(b.use(N),b.route(J,W));for(const pe of Wa){const se=T[pe];se&&(b.on(pe,J,N),b.on(pe,J,...se))}W&&Array.isArray(W)&&(b.get(J,N),b.get(J,...W)),typeof W=="function"&&(b.get(J,N),b.get(J,async pe=>{const se=await W(pe);return se instanceof Response?se:pe.render(se,T)}))}const yn=Ua(m,l);yn&&(C[m]=yn);for(const[L,T]of Object.entries(C))new RegExp(`^${L}`).test(m)&&T&&b.onError(T);let es=r(m);o.route(es,b)}for(const S of A.reverse()){const m=Object.entries(S)[0][0],g=new wt;Ga(g,m,i);const b=r(m);o.route(b,g)}return o};function Ha(e,t){for(const[n,r]of Object.entries(t))if(e===n){const o=r[qr];if(o)return o.default}}function Ga(e,t,n){for(const[r,o]of Object.entries(n))if(t===r){const s=o[qr];if(s){const a=s.default;s[fe]&&e.use("*",(c,l)=>(c.set(fe,!0),l())),e.get("*",c=>(c.status(404),a(c)))}}}function Ua(e,t){for(const[n,r]of Object.entries(t))if(e===n){const o=r[Fa];if(o){const s=o.default;if(s)return async(i,c)=>{const l=o[fe];return l&&c.set(fe,l),c.status(500),s(i,c)}}}}const za=e=>Ba({root:"/app/routes",NOT_FOUND:Object.assign({"/app/routes/_404.tsx":us}),ERROR:Object.assign({"/app/routes/_error.tsx":fs}),RENDERER:Object.assign({"/app/routes/_renderer.tsx":vo}),MIDDLEWARE:Object.assign({}),ROUTES:Object.assign({"/app/routes/index.tsx":ea})}),Ka=({children:e})=>{const t=Kr.getStore();if(!t)throw new Error("No context found");return p(Ne,{children:t.get(fe)&&e})},qa={"_honox-island-7BZCfgFv.js":{file:"static/honox-island-7BZCfgFv.js",name:"honox-island",imports:["app/client.ts"]},"_index-AjTEzyjf.js":{file:"static/index-AjTEzyjf.js",name:"index"},"app/client.ts":{file:"static/client-CnHdlAMA.js",name:"client",src:"app/client.ts",isEntry:!0,dynamicImports:["app/islands/CollapsibleSection.tsx","app/islands/DownloadSection.tsx","app/islands/SectionGroup.tsx","node_modules/honox/dist/client/runtime.js","node_modules/honox/dist/client/runtime.js"]},"app/islands/CollapsibleSection.tsx":{file:"static/CollapsibleSection-DjTuBI5o.js",name:"CollapsibleSection",src:"app/islands/CollapsibleSection.tsx",isDynamicEntry:!0,imports:["app/client.ts","_honox-island-7BZCfgFv.js","_index-AjTEzyjf.js"]},"app/islands/DownloadSection.tsx":{file:"static/DownloadSection-DZcLqZm1.js",name:"DownloadSection",src:"app/islands/DownloadSection.tsx",isDynamicEntry:!0,imports:["app/client.ts","_honox-island-7BZCfgFv.js"]},"app/islands/SectionGroup.tsx":{file:"static/SectionGroup-Dwqx2Wp7.js",name:"SectionGroup",src:"app/islands/SectionGroup.tsx",isDynamicEntry:!0,imports:["app/client.ts","_honox-island-7BZCfgFv.js","_index-AjTEzyjf.js"]},"app/style.css":{file:"static/style-r3P0Jr5R.css",src:"app/style.css",isEntry:!0},"node_modules/honox/dist/client/runtime.js":{file:"static/runtime-WQ2_5UCs.js",name:"runtime",src:"node_modules/honox/dist/client/runtime.js",isDynamicEntry:!0,imports:["app/client.ts"]}},Vr=Object.freeze(Object.defineProperty({__proto__:null,default:qa},Symbol.toStringTag,{value:"Module"})),Jr=e=>e.endsWith("/")?e:e+"/",Va=e=>{const t=e.src;if(e.prod??!0){let n=e.manifest;if(!n){const r=Object.assign({"/dist/.vite/manifest.json":Vr});for(const[,o]of Object.entries(r))if(o.default){n=o.default;break}}if(n){const r=n[t.replace(/^\//,"")];if(r)return p(Ka,{children:p("script",{type:"module",async:!!e.async,src:`${Jr("/resume/")}${r.file}`,nonce:e.nonce})})}return p(Ne,{})}else return p("script",{type:"module",async:!!e.async,src:t,nonce:e.nonce})},Ja=e=>{let{href:t,prod:n,manifest:r,...o}=e;if(t)if(n??!0){if(!r){const s=Object.assign({"/dist/.vite/manifest.json":Vr});for(const[,a]of Object.entries(s))if(a.default){r=a.default;break}}if(r){const s=r[t.replace(/^\//,"")];if(s)return t.startsWith("/")?p("link",{href:`${Jr("/resume/")}${s.file}`,...o}):p("link",{href:s.file,...o})}return p(Ne,{})}else return p("link",{href:t,...o});return p("link",{...o})},Zr=za();cs(Zr);const an=new wt,Xr=Object.assign({"/app/server.ts":Zr});let Qr=!1;for(const[,e]of Object.entries(Xr))e&&(an.all("*",t=>{let n;try{n=t.executionCtx}catch{}return e.fetch(t.req.raw,t.env,n)}),an.notFound(t=>{let n;try{n=t.executionCtx}catch{}return e.fetch(t.req.raw,t.env,n)}),Qr=!0);if(!Qr)throw new Error("Can't import modules from ['/src/index.ts','/src/index.tsx','/app/server.ts']");const Yr={},Yn=new Set;for(const[e,t]of Object.entries(Xr))for(const[n,r]of Object.entries(t))if(n!=="fetch"){if(Yn.has(n))throw new Error(`Handler "${n}" is defined in multiple entry files. Please ensure each handler (except fetch) is defined only once.`);Yn.add(n),Yr[n]=r}const Qa={...Yr,fetch:an.fetch};export{Qa as default};
