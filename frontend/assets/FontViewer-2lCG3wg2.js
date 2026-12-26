import{i as e}from"./rolldown-runtime-9C0vUP4u.js";import{$ as t,Fq as n,Gq as r,Iq as i,Kq as a,Lq as o,Qq as s,gU as c,qq as l,yU as u}from"./ownerWindow-CLBAe-AQ.js";import{t as d}from"./previewHtml-C0-ppLqd.js";import{o as f}from"./fileSurfaceChrome-BTKITYuV.js";var p=e(r(),1),m=u(),h=`<!doctype html>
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
`,g=`body{overflow-wrap:anywhere;margin:0;padding:32px;font-family:preview}h1{font-size:40px;font-weight:400}p{font-size:24px;line-height:1.4}small{opacity:.6;margin-bottom:8px;font:12px monospace;display:block}.size-12{font-size:12px}.size-16{font-size:16px}.size-40{font-size:40px}.size-64{font-size:64px}`,_=e(a(),1),v=0xa00000;async function y(e,t){let n=await l(),r=await fetch(e,{signal:t});if(!r.ok)throw Error(n(s(`The font could not be loaded.`)));if(Number(r.headers.get(`content-length`))>v)throw Error(n(s(`Font previews are limited to 10 MB.`)));let i=r.body?.getReader();if(!i)throw Error(n(s(`The font is unavailable.`)));let a=[],o=0;try{for(;;){let{done:e,value:t}=await i.read();if(e)break;if(o+=t.length,o>v)throw Error(n(s(`Font previews are limited to 10 MB.`)));a.push(t)}}finally{await i.cancel()}let c=new Blob(a);return await new FontFace(`file-preview`,await c.arrayBuffer()).load(),await new Promise((e,t)=>{let r=new FileReader;r.addEventListener(`load`,()=>e(String(r.result)),{once:!0}),r.addEventListener(`error`,()=>t(Error(n(s(`The font could not be decoded.`)))),{once:!0}),r.readAsDataURL(c)})}var b=(e=getComputedStyle(document.documentElement))=>[e.getPropertyValue(`--background`),e.getPropertyValue(`--foreground`)];function x(e){let r=(0,m.c)(31),a=n(),s;r[0]===a?s=r[1]:(s=T(a),r[0]=a,r[1]=s);let c=(0,p.useEffectEvent)(s),l;r[2]===e?l=r[3]:(l=w(e),r[2]=e,r[3]=l);let u=(0,p.useEffectEvent)(l),v=i(),{theme:y,resolvedTheme:x,themeHalves:D}=t(),[O,k]=(0,p.useState)(b),[A,j]=O,M;r[4]===Symbol.for(`react.memo_cache_sentinel`)?(M=C(k),r[4]=M):M=r[4];let N;r[5]!==x||r[6]!==y||r[7]!==D?(N=[y,x,D],r[5]=x,r[6]=y,r[7]=D,r[8]=N):N=r[8],(0,p.useEffect)(M,N);let[P,F]=(0,p.useState)(null),[I,L]=(0,p.useState)(null),R;r[9]!==u||r[10]!==e.src||r[11]!==c?(R=S(e,L,c,F,u),r[9]=u,r[10]=e.src,r[11]=c,r[12]=R):R=r[12];let z;if(r[13]===e.src?z=r[14]:(z=[e.src],r[13]=e.src,r[14]=z),(0,p.useEffect)(R,z),I){let e;r[15]===Symbol.for(`react.memo_cache_sentinel`)?(e=(0,_.jsx)(`p`,{className:`text-sm font-medium`,children:(0,_.jsx)(o,{_hash:`b6b07d6a9d9ac3d8`,children:`No preview for this file`})}),r[15]=e):e=r[15];let t;r[16]!==I||r[17]!==v?(t=v({$_hash:`924d45f1b5ad9588`,$_tree:[[`error`],` Save it to open in another app.`]},{error:I}),r[16]=I,r[17]=v,r[18]=t):t=r[18];let n;return r[19]===t?n=r[20]:(n=(0,_.jsxs)(`div`,{role:`alert`,className:`flex min-h-0 flex-1 flex-col items-center justify-center gap-1 px-6 text-center`,children:[e,(0,_.jsx)(`p`,{className:`max-w-sm text-xs leading-relaxed text-muted-foreground`,children:t})]}),r[19]=t,r[20]=n),n}if(!P){let e;return r[21]===Symbol.for(`react.memo_cache_sentinel`)?(e=(0,_.jsx)(f,{}),r[21]=e):e=r[21],e}let B=E,V;r[22]!==A||r[23]!==P||r[24]!==j||r[25]!==v||r[26]!==x?(V=d(h,{css:g,font:P,theme:x,background:A,foreground:j,heading:B(v({$_hash:`e26efca047ed0020`,$_tree:`Font preview`})),sample:B(v({$_hash:`570fc00b92df0235`,$_tree:`The quick brown fox jumps over the lazy dog.`}))}),r[22]=A,r[23]=P,r[24]=j,r[25]=v,r[26]=x,r[27]=V):V=r[27];let H=V,U;return r[28]!==e.name||r[29]!==H?(U=(0,_.jsx)(`iframe`,{title:e.name,srcDoc:H,sandbox:``,className:`min-h-0 flex-1 border-0`}),r[28]=e.name,r[29]=H,r[30]=U):U=r[30],U}function S(e,t,n,r,i){return()=>{let a=new AbortController,o=setTimeout(()=>{t(n()(s(`The font took too long to load.`))),a.abort()},3e4);return y(e.src,a.signal).then(e=>{a.signal.aborted||(r(e),i())}).catch(e=>{a.signal.aborted||t(c(e,n())??n()(s(`The font is damaged or unsupported.`)))}).finally(()=>clearTimeout(o)),()=>{a.abort(),clearTimeout(o)}}}function C(e){return()=>{e(b())}}function w(e){return()=>e.onLoad?.()}function T(e){return()=>e}function E(e){return e.replaceAll(`&`,`&amp;`).replaceAll(`<`,`&lt;`).replaceAll(`>`,`&gt;`)}export{x as default};