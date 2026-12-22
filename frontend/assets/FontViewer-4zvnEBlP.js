import{i as e}from"./rolldown-runtime-9C0vUP4u.js";import{BU as t,Ez as n,GU as r,KU as i,RU as a,WU as o,XU as s,Z as c,kz as l,zU as u}from"./ownerWindow-DBUw6G4D.js";import{t as d}from"./previewHtml-C0-ppLqd.js";import{o as f}from"./fileSurfaceChrome-BNkwPBTD.js";var p=e(o(),1),m=l(),h=`<!doctype html>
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
`,g=`body{overflow-wrap:anywhere;margin:0;padding:32px;font-family:preview}h1{font-size:40px;font-weight:400}p{font-size:24px;line-height:1.4}small{opacity:.6;margin-bottom:8px;font:12px monospace;display:block}.size-12{font-size:12px}.size-16{font-size:16px}.size-40{font-size:40px}.size-64{font-size:64px}`,_=e(r(),1),v=0xa00000;async function y(e,t){let n=await i(),r=await fetch(e,{signal:t});if(!r.ok)throw Error(n(s(`The font could not be loaded.`)));if(Number(r.headers.get(`content-length`))>v)throw Error(n(s(`Font previews are limited to 10 MB.`)));let a=r.body?.getReader();if(!a)throw Error(n(s(`The font is unavailable.`)));let o=[],c=0;try{for(;;){let{done:e,value:t}=await a.read();if(e)break;if(c+=t.length,c>v)throw Error(n(s(`Font previews are limited to 10 MB.`)));o.push(t)}}finally{await a.cancel()}let l=new Blob(o);return await new FontFace(`file-preview`,await l.arrayBuffer()).load(),await new Promise((e,t)=>{let r=new FileReader;r.addEventListener(`load`,()=>e(String(r.result)),{once:!0}),r.addEventListener(`error`,()=>t(Error(n(s(`The font could not be decoded.`)))),{once:!0}),r.readAsDataURL(l)})}var b=(e=getComputedStyle(document.documentElement))=>[e.getPropertyValue(`--background`),e.getPropertyValue(`--foreground`)];function x(e){let r=(0,m.c)(28),i=a(),o;r[0]===i?o=r[1]:(o=()=>i,r[0]=i,r[1]=o);let l=(0,p.useEffectEvent)(o),v=u(),{theme:x,resolvedTheme:C,themeHalves:w}=c(),[T,E]=(0,p.useState)(b),[D,O]=T,k;r[2]===Symbol.for(`react.memo_cache_sentinel`)?(k=()=>{E(b())},r[2]=k):k=r[2];let A;r[3]!==C||r[4]!==x||r[5]!==w?(A=[x,C,w],r[3]=C,r[4]=x,r[5]=w,r[6]=A):A=r[6],(0,p.useEffect)(k,A);let[j,M]=(0,p.useState)(null),[N,P]=(0,p.useState)(null),F;r[7]!==e.src||r[8]!==l?(F=()=>{let t=new AbortController,r=setTimeout(()=>{P(l()(s(`The font took too long to load.`))),t.abort()},3e4);return y(e.src,t.signal).then(e=>{t.signal.aborted||M(e)}).catch(e=>{t.signal.aborted||P(n(e,l())??l()(s(`The font is damaged or unsupported.`)))}).finally(()=>clearTimeout(r)),()=>{t.abort(),clearTimeout(r)}},r[7]=e.src,r[8]=l,r[9]=F):F=r[9];let I;if(r[10]===e.src?I=r[11]:(I=[e.src],r[10]=e.src,r[11]=I),(0,p.useEffect)(F,I),N){let e;r[12]===Symbol.for(`react.memo_cache_sentinel`)?(e=(0,_.jsx)(`p`,{className:`text-sm font-medium`,children:(0,_.jsx)(t,{_hash:`b6b07d6a9d9ac3d8`,children:`No preview for this file`})}),r[12]=e):e=r[12];let n;r[13]!==N||r[14]!==v?(n=v({$_hash:`924d45f1b5ad9588`,$_tree:[[`error`],` Save it to open in another app.`]},{error:N}),r[13]=N,r[14]=v,r[15]=n):n=r[15];let i;return r[16]===n?i=r[17]:(i=(0,_.jsxs)(`div`,{role:`alert`,className:`flex min-h-0 flex-1 flex-col items-center justify-center gap-1 px-6 text-center`,children:[e,(0,_.jsx)(`p`,{className:`max-w-sm text-xs leading-relaxed text-muted-foreground`,children:n})]}),r[16]=n,r[17]=i),i}if(!j){let e;return r[18]===Symbol.for(`react.memo_cache_sentinel`)?(e=(0,_.jsx)(f,{}),r[18]=e):e=r[18],e}let L=S,R;r[19]!==D||r[20]!==j||r[21]!==O||r[22]!==v||r[23]!==C?(R=d(h,{css:g,font:j,theme:C,background:D,foreground:O,heading:L(v({$_hash:`e26efca047ed0020`,$_tree:`Font preview`})),sample:L(v({$_hash:`570fc00b92df0235`,$_tree:`The quick brown fox jumps over the lazy dog.`}))}),r[19]=D,r[20]=j,r[21]=O,r[22]=v,r[23]=C,r[24]=R):R=r[24];let z=R,B;return r[25]!==e.name||r[26]!==z?(B=(0,_.jsx)(`iframe`,{title:e.name,srcDoc:z,sandbox:``,className:`min-h-0 flex-1 border-0`}),r[25]=e.name,r[26]=z,r[27]=B):B=r[27],B}function S(e){return e.replaceAll(`&`,`&amp;`).replaceAll(`<`,`&lt;`).replaceAll(`>`,`&gt;`)}export{x as default};