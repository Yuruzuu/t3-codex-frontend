import{i as e}from"./rolldown-runtime-9C0vUP4u.js";import{AW as t,BW as n,FW as r,IW as i,OW as a,PW as o,Q as s,_B as c,kW as l,mB as u}from"./ownerWindow-BKYoq107.js";import{t as d}from"./previewHtml-C0-ppLqd.js";import{o as f}from"./fileSurfaceChrome-BCIgvDUq.js";var p=e(o(),1),m=c(),h=`<!doctype html>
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
`,g=`body{overflow-wrap:anywhere;margin:0;padding:32px;font-family:preview}h1{font-size:40px;font-weight:400}p{font-size:24px;line-height:1.4}small{opacity:.6;margin-bottom:8px;font:12px monospace;display:block}.size-12{font-size:12px}.size-16{font-size:16px}.size-40{font-size:40px}.size-64{font-size:64px}`,_=e(r(),1),v=0xa00000;async function y(e,t){let r=await i(),a=await fetch(e,{signal:t});if(!a.ok)throw Error(r(n(`The font could not be loaded.`)));if(Number(a.headers.get(`content-length`))>v)throw Error(r(n(`Font previews are limited to 10 MB.`)));let o=a.body?.getReader();if(!o)throw Error(r(n(`The font is unavailable.`)));let s=[],c=0;try{for(;;){let{done:e,value:t}=await o.read();if(e)break;if(c+=t.length,c>v)throw Error(r(n(`Font previews are limited to 10 MB.`)));s.push(t)}}finally{await o.cancel()}let l=new Blob(s);return await new FontFace(`file-preview`,await l.arrayBuffer()).load(),await new Promise((e,t)=>{let i=new FileReader;i.addEventListener(`load`,()=>e(String(i.result)),{once:!0}),i.addEventListener(`error`,()=>t(Error(r(n(`The font could not be decoded.`)))),{once:!0}),i.readAsDataURL(l)})}var b=(e=getComputedStyle(document.documentElement))=>[e.getPropertyValue(`--background`),e.getPropertyValue(`--foreground`)];function x(e){let r=(0,m.c)(31),i=a(),o;r[0]===i?o=r[1]:(o=()=>i,r[0]=i,r[1]=o);let c=(0,p.useEffectEvent)(o),v;r[2]===e?v=r[3]:(v=()=>e.onLoad?.(),r[2]=e,r[3]=v);let x=(0,p.useEffectEvent)(v),C=l(),{theme:w,resolvedTheme:T,themeHalves:E}=s(),[D,O]=(0,p.useState)(b),[k,A]=D,j;r[4]===Symbol.for(`react.memo_cache_sentinel`)?(j=()=>{O(b())},r[4]=j):j=r[4];let M;r[5]!==T||r[6]!==w||r[7]!==E?(M=[w,T,E],r[5]=T,r[6]=w,r[7]=E,r[8]=M):M=r[8],(0,p.useEffect)(j,M);let[N,P]=(0,p.useState)(null),[F,I]=(0,p.useState)(null),L;r[9]!==x||r[10]!==e.src||r[11]!==c?(L=()=>{let t=new AbortController,r=setTimeout(()=>{I(c()(n(`The font took too long to load.`))),t.abort()},3e4);return y(e.src,t.signal).then(e=>{t.signal.aborted||(P(e),x())}).catch(e=>{t.signal.aborted||I(u(e,c())??c()(n(`The font is damaged or unsupported.`)))}).finally(()=>clearTimeout(r)),()=>{t.abort(),clearTimeout(r)}},r[9]=x,r[10]=e.src,r[11]=c,r[12]=L):L=r[12];let R;if(r[13]===e.src?R=r[14]:(R=[e.src],r[13]=e.src,r[14]=R),(0,p.useEffect)(L,R),F){let e;r[15]===Symbol.for(`react.memo_cache_sentinel`)?(e=(0,_.jsx)(`p`,{className:`text-sm font-medium`,children:(0,_.jsx)(t,{_hash:`b6b07d6a9d9ac3d8`,children:`No preview for this file`})}),r[15]=e):e=r[15];let n;r[16]!==F||r[17]!==C?(n=C({$_hash:`924d45f1b5ad9588`,$_tree:[[`error`],` Save it to open in another app.`]},{error:F}),r[16]=F,r[17]=C,r[18]=n):n=r[18];let i;return r[19]===n?i=r[20]:(i=(0,_.jsxs)(`div`,{role:`alert`,className:`flex min-h-0 flex-1 flex-col items-center justify-center gap-1 px-6 text-center`,children:[e,(0,_.jsx)(`p`,{className:`max-w-sm text-xs leading-relaxed text-muted-foreground`,children:n})]}),r[19]=n,r[20]=i),i}if(!N){let e;return r[21]===Symbol.for(`react.memo_cache_sentinel`)?(e=(0,_.jsx)(f,{}),r[21]=e):e=r[21],e}let z=S,B;r[22]!==k||r[23]!==N||r[24]!==A||r[25]!==C||r[26]!==T?(B=d(h,{css:g,font:N,theme:T,background:k,foreground:A,heading:z(C({$_hash:`e26efca047ed0020`,$_tree:`Font preview`})),sample:z(C({$_hash:`570fc00b92df0235`,$_tree:`The quick brown fox jumps over the lazy dog.`}))}),r[22]=k,r[23]=N,r[24]=A,r[25]=C,r[26]=T,r[27]=B):B=r[27];let V=B,H;return r[28]!==e.name||r[29]!==V?(H=(0,_.jsx)(`iframe`,{title:e.name,srcDoc:V,sandbox:``,className:`min-h-0 flex-1 border-0`}),r[28]=e.name,r[29]=V,r[30]=H):H=r[30],H}function S(e){return e.replaceAll(`&`,`&amp;`).replaceAll(`<`,`&lt;`).replaceAll(`>`,`&gt;`)}export{x as default};