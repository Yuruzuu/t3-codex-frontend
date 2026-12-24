import{i as e}from"./rolldown-runtime-9C0vUP4u.js";import{CK as t,JV as n,Q as r,TK as i,ZV as a,_K as o,kK as s,vK as c,wK as l,yK as u}from"./ownerWindow-DQXp6ilf.js";import{t as d}from"./previewHtml-C0-ppLqd.js";import{o as f}from"./fileSurfaceChrome-B5php9WS.js";var p=e(t(),1),m=a(),h=`<!doctype html>
<html>
  <head>
    <meta charset="utf-8" />
    <meta
      http-equiv="Content-Security-Policy"
      content="default-src 'none'; font-src data:; style-src 'unsafe-inline'; base-uri 'none'; form-action 'none'"
    />
    <style>
      @font-face {
        font-family: preview;
        src: url("__font__");
      }
      html {
        color-scheme: __theme__;
        background: __background__;
        color: __foreground__;
      }
      __css__
    </style>
  </head>
  <body>
    <h1>__heading__</h1>
    <p>
      ABCDEFGHIJKLMNOPQRSTUVWXYZ<br />abcdefghijklmnopqrstuvwxyz<br />0123456789 !?&amp;@#%(){}[]
    </p>
    <p class="size-12"><small>12 px</small>__sample__</p>
    <p class="size-16"><small>16 px</small>__sample__</p>
    <p><small>24 px</small>__sample__</p>
    <p class="size-40"><small>40 px</small>__sample__</p>
    <p class="size-64"><small>64 px</small>__sample__</p>
  </body>
</html>
`,g=`body{overflow-wrap:anywhere;margin:0;padding:32px;font-family:preview}h1{font-size:40px;font-weight:400}p{font-size:24px;line-height:1.4}small{opacity:.6;margin-bottom:8px;font:12px monospace;display:block}.size-12{font-size:12px}.size-16{font-size:16px}.size-40{font-size:40px}.size-64{font-size:64px}`,_=e(l(),1),v=0xa00000;async function y(e,t){let n=await i(),r=await fetch(e,{signal:t});if(!r.ok)throw Error(n(s(`The font could not be loaded.`)));if(Number(r.headers.get(`content-length`))>v)throw Error(n(s(`Font previews are limited to 10 MB.`)));let a=r.body?.getReader();if(!a)throw Error(n(s(`The font is unavailable.`)));let o=[],c=0;try{for(;;){let{done:e,value:t}=await a.read();if(e)break;if(c+=t.length,c>v)throw Error(n(s(`Font previews are limited to 10 MB.`)));o.push(t)}}finally{await a.cancel()}let l=new Blob(o);return await new FontFace(`file-preview`,await l.arrayBuffer()).load(),await new Promise((e,t)=>{let r=new FileReader;r.addEventListener(`load`,()=>e(String(r.result)),{once:!0}),r.addEventListener(`error`,()=>t(Error(n(s(`The font could not be decoded.`)))),{once:!0}),r.readAsDataURL(l)})}var b=(e=getComputedStyle(document.documentElement))=>[e.getPropertyValue(`--background`),e.getPropertyValue(`--foreground`)];function x(e){let t=(0,m.c)(31),i=o(),a;t[0]===i?a=t[1]:(a=()=>i,t[0]=i,t[1]=a);let l=(0,p.useEffectEvent)(a),v;t[2]===e?v=t[3]:(v=()=>e.onLoad?.(),t[2]=e,t[3]=v);let x=(0,p.useEffectEvent)(v),C=c(),{theme:w,resolvedTheme:T,themeHalves:E}=r(),[D,O]=(0,p.useState)(b),[k,A]=D,j;t[4]===Symbol.for(`react.memo_cache_sentinel`)?(j=()=>{O(b())},t[4]=j):j=t[4];let M;t[5]!==T||t[6]!==w||t[7]!==E?(M=[w,T,E],t[5]=T,t[6]=w,t[7]=E,t[8]=M):M=t[8],(0,p.useEffect)(j,M);let[N,P]=(0,p.useState)(null),[F,I]=(0,p.useState)(null),L;t[9]!==x||t[10]!==e.src||t[11]!==l?(L=()=>{let t=new AbortController,r=setTimeout(()=>{I(l()(s(`The font took too long to load.`))),t.abort()},3e4);return y(e.src,t.signal).then(e=>{t.signal.aborted||(P(e),x())}).catch(e=>{t.signal.aborted||I(n(e,l())??l()(s(`The font is damaged or unsupported.`)))}).finally(()=>clearTimeout(r)),()=>{t.abort(),clearTimeout(r)}},t[9]=x,t[10]=e.src,t[11]=l,t[12]=L):L=t[12];let R;if(t[13]===e.src?R=t[14]:(R=[e.src],t[13]=e.src,t[14]=R),(0,p.useEffect)(L,R),F){let e;t[15]===Symbol.for(`react.memo_cache_sentinel`)?(e=(0,_.jsx)(`p`,{className:`text-sm font-medium`,children:(0,_.jsx)(u,{_hash:`b6b07d6a9d9ac3d8`,children:`No preview for this file`})}),t[15]=e):e=t[15];let n;t[16]!==F||t[17]!==C?(n=C({$_hash:`924d45f1b5ad9588`,$_tree:[[`error`],` Save it to open in another app.`]},{error:F}),t[16]=F,t[17]=C,t[18]=n):n=t[18];let r;return t[19]===n?r=t[20]:(r=(0,_.jsxs)(`div`,{role:`alert`,className:`flex min-h-0 flex-1 flex-col items-center justify-center gap-1 px-6 text-center`,children:[e,(0,_.jsx)(`p`,{className:`max-w-sm text-xs leading-relaxed text-muted-foreground`,children:n})]}),t[19]=n,t[20]=r),r}if(!N){let e;return t[21]===Symbol.for(`react.memo_cache_sentinel`)?(e=(0,_.jsx)(f,{}),t[21]=e):e=t[21],e}let z=S,B;t[22]!==k||t[23]!==N||t[24]!==A||t[25]!==C||t[26]!==T?(B=d(h,{css:g,font:N,theme:T,background:k,foreground:A,heading:z(C({$_hash:`e26efca047ed0020`,$_tree:`Font preview`})),sample:z(C({$_hash:`570fc00b92df0235`,$_tree:`The quick brown fox jumps over the lazy dog.`}))}),t[22]=k,t[23]=N,t[24]=A,t[25]=C,t[26]=T,t[27]=B):B=t[27];let V=B,H;return t[28]!==e.name||t[29]!==V?(H=(0,_.jsx)(`iframe`,{title:e.name,srcDoc:V,sandbox:``,className:`min-h-0 flex-1 border-0`}),t[28]=e.name,t[29]=V,t[30]=H):H=t[30],H}function S(e){return e.replaceAll(`&`,`&amp;`).replaceAll(`<`,`&lt;`).replaceAll(`>`,`&gt;`)}export{x as default};