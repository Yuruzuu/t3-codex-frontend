import{i as e}from"./rolldown-runtime-9C0vUP4u.js";import{$ as t,DJ as n,EJ as r,NJ as i,OJ as a,XU as o,_J as s,eW as c,gJ as l,vJ as u}from"./ownerWindow-DQvHdhdl.js";import{t as d}from"./previewHtml-C0-ppLqd.js";import{o as f}from"./fileSurfaceChrome-CH4oFQiw.js";var p=e(r(),1),m=c(),h=`<!doctype html>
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
`,g=`body{overflow-wrap:anywhere;margin:0;padding:32px;font-family:preview}h1{font-size:40px;font-weight:400}p{font-size:24px;line-height:1.4}small{opacity:.6;margin-bottom:8px;font:12px monospace;display:block}.size-12{font-size:12px}.size-16{font-size:16px}.size-40{font-size:40px}.size-64{font-size:64px}`,_=e(n(),1),v=0xa00000;async function y(e,t){let n=await a(),r=await fetch(e,{signal:t});if(!r.ok)throw Error(n(i(`The font could not be loaded.`)));if(Number(r.headers.get(`content-length`))>v)throw Error(n(i(`Font previews are limited to 10 MB.`)));let o=r.body?.getReader();if(!o)throw Error(n(i(`The font is unavailable.`)));let s=[],c=0;try{for(;;){let{done:e,value:t}=await o.read();if(e)break;if(c+=t.length,c>v)throw Error(n(i(`Font previews are limited to 10 MB.`)));s.push(t)}}finally{await o.cancel()}let l=new Blob(s);return await new FontFace(`file-preview`,await l.arrayBuffer()).load(),await new Promise((e,t)=>{let r=new FileReader;r.addEventListener(`load`,()=>e(String(r.result)),{once:!0}),r.addEventListener(`error`,()=>t(Error(n(i(`The font could not be decoded.`)))),{once:!0}),r.readAsDataURL(l)})}var b=(e=getComputedStyle(document.documentElement))=>[e.getPropertyValue(`--background`),e.getPropertyValue(`--foreground`)];function x(e){let n=(0,m.c)(31),r=l(),i;n[0]===r?i=n[1]:(i=T(r),n[0]=r,n[1]=i);let a=(0,p.useEffectEvent)(i),o;n[2]===e?o=n[3]:(o=w(e),n[2]=e,n[3]=o);let c=(0,p.useEffectEvent)(o),v=s(),{theme:y,resolvedTheme:x,themeHalves:D}=t(),[O,k]=(0,p.useState)(b),[A,j]=O,M;n[4]===Symbol.for(`react.memo_cache_sentinel`)?(M=C(k),n[4]=M):M=n[4];let N;n[5]!==x||n[6]!==y||n[7]!==D?(N=[y,x,D],n[5]=x,n[6]=y,n[7]=D,n[8]=N):N=n[8],(0,p.useEffect)(M,N);let[P,F]=(0,p.useState)(null),[I,L]=(0,p.useState)(null),R;n[9]!==c||n[10]!==e.src||n[11]!==a?(R=S(e,L,a,F,c),n[9]=c,n[10]=e.src,n[11]=a,n[12]=R):R=n[12];let z;if(n[13]===e.src?z=n[14]:(z=[e.src],n[13]=e.src,n[14]=z),(0,p.useEffect)(R,z),I){let e;n[15]===Symbol.for(`react.memo_cache_sentinel`)?(e=(0,_.jsx)(`p`,{className:`text-sm font-medium`,children:(0,_.jsx)(u,{_hash:`b6b07d6a9d9ac3d8`,children:`No preview for this file`})}),n[15]=e):e=n[15];let t;n[16]!==I||n[17]!==v?(t=v({$_hash:`924d45f1b5ad9588`,$_tree:[[`error`],` Save it to open in another app.`]},{error:I}),n[16]=I,n[17]=v,n[18]=t):t=n[18];let r;return n[19]===t?r=n[20]:(r=(0,_.jsxs)(`div`,{role:`alert`,className:`flex min-h-0 flex-1 flex-col items-center justify-center gap-1 px-6 text-center`,children:[e,(0,_.jsx)(`p`,{className:`max-w-sm text-xs leading-relaxed text-muted-foreground`,children:t})]}),n[19]=t,n[20]=r),r}if(!P){let e;return n[21]===Symbol.for(`react.memo_cache_sentinel`)?(e=(0,_.jsx)(f,{}),n[21]=e):e=n[21],e}let B=E,V;n[22]!==A||n[23]!==P||n[24]!==j||n[25]!==v||n[26]!==x?(V=d(h,{css:g,font:P,theme:x,background:A,foreground:j,heading:B(v({$_hash:`e26efca047ed0020`,$_tree:`Font preview`})),sample:B(v({$_hash:`570fc00b92df0235`,$_tree:`The quick brown fox jumps over the lazy dog.`}))}),n[22]=A,n[23]=P,n[24]=j,n[25]=v,n[26]=x,n[27]=V):V=n[27];let H=V,U;return n[28]!==e.name||n[29]!==H?(U=(0,_.jsx)(`iframe`,{title:e.name,srcDoc:H,sandbox:``,className:`min-h-0 flex-1 border-0`}),n[28]=e.name,n[29]=H,n[30]=U):U=n[30],U}function S(e,t,n,r,a){return()=>{let s=new AbortController,c=setTimeout(()=>{t(n()(i(`The font took too long to load.`))),s.abort()},3e4);return y(e.src,s.signal).then(e=>{s.signal.aborted||(r(e),a())}).catch(e=>{s.signal.aborted||t(o(e,n())??n()(i(`The font is damaged or unsupported.`)))}).finally(()=>clearTimeout(c)),()=>{s.abort(),clearTimeout(c)}}}function C(e){return()=>{e(b())}}function w(e){return()=>e.onLoad?.()}function T(e){return()=>e}function E(e){return e.replaceAll(`&`,`&amp;`).replaceAll(`<`,`&lt;`).replaceAll(`>`,`&gt;`)}export{x as default};