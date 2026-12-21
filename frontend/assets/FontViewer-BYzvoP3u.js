import{i as e}from"./rolldown-runtime-9C0vUP4u.js";import{$H as t,JH as n,KH as r,QH as i,RR as a,VR as o,Z as s,eU as c,iU as l,qH as u}from"./ownerWindow-BFnlenfd.js";import{t as d}from"./previewHtml-C0-ppLqd.js";import{o as f}from"./fileSurfaceChrome-DSddHfIO.js";var p=e(i(),1),m=o(),h=`<!doctype html>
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
`,g=`body{overflow-wrap:anywhere;margin:0;padding:32px;font-family:preview}h1{font-size:40px;font-weight:400}p{font-size:24px;line-height:1.4}small{opacity:.6;margin-bottom:8px;font:12px monospace;display:block}.size-12{font-size:12px}.size-16{font-size:16px}.size-40{font-size:40px}.size-64{font-size:64px}`,_=e(t(),1),v=0xa00000;async function y(e,t){let n=await c(),r=await fetch(e,{signal:t});if(!r.ok)throw Error(n(l(`The font could not be loaded.`)));if(Number(r.headers.get(`content-length`))>v)throw Error(n(l(`Font previews are limited to 10 MB.`)));let i=r.body?.getReader();if(!i)throw Error(n(l(`The font is unavailable.`)));let a=[],o=0;try{for(;;){let{done:e,value:t}=await i.read();if(e)break;if(o+=t.length,o>v)throw Error(n(l(`Font previews are limited to 10 MB.`)));a.push(t)}}finally{await i.cancel()}let s=new Blob(a);return await new FontFace(`file-preview`,await s.arrayBuffer()).load(),await new Promise((e,t)=>{let r=new FileReader;r.addEventListener(`load`,()=>e(String(r.result)),{once:!0}),r.addEventListener(`error`,()=>t(Error(n(l(`The font could not be decoded.`)))),{once:!0}),r.readAsDataURL(s)})}var b=(e=getComputedStyle(document.documentElement))=>[e.getPropertyValue(`--background`),e.getPropertyValue(`--foreground`)];function x(e){let t=(0,m.c)(28),i=r(),o;t[0]===i?o=t[1]:(o=()=>i,t[0]=i,t[1]=o);let c=(0,p.useEffectEvent)(o),v=u(),{theme:x,resolvedTheme:C,themeHalves:w}=s(),[T,E]=(0,p.useState)(b),[D,O]=T,k;t[2]===Symbol.for(`react.memo_cache_sentinel`)?(k=()=>{E(b())},t[2]=k):k=t[2];let A;t[3]!==C||t[4]!==x||t[5]!==w?(A=[x,C,w],t[3]=C,t[4]=x,t[5]=w,t[6]=A):A=t[6],(0,p.useEffect)(k,A);let[j,M]=(0,p.useState)(null),[N,P]=(0,p.useState)(null),F;t[7]!==e.src||t[8]!==c?(F=()=>{let t=new AbortController,n=setTimeout(()=>{P(c()(l(`The font took too long to load.`))),t.abort()},3e4);return y(e.src,t.signal).then(e=>{t.signal.aborted||M(e)}).catch(e=>{t.signal.aborted||P(a(e,c())??c()(l(`The font is damaged or unsupported.`)))}).finally(()=>clearTimeout(n)),()=>{t.abort(),clearTimeout(n)}},t[7]=e.src,t[8]=c,t[9]=F):F=t[9];let I;if(t[10]===e.src?I=t[11]:(I=[e.src],t[10]=e.src,t[11]=I),(0,p.useEffect)(F,I),N){let e;t[12]===Symbol.for(`react.memo_cache_sentinel`)?(e=(0,_.jsx)(`p`,{className:`text-sm font-medium`,children:(0,_.jsx)(n,{_hash:`b6b07d6a9d9ac3d8`,children:`No preview for this file`})}),t[12]=e):e=t[12];let r;t[13]!==N||t[14]!==v?(r=v({$_hash:`924d45f1b5ad9588`,$_tree:[[`error`],` Save it to open in another app.`]},{error:N}),t[13]=N,t[14]=v,t[15]=r):r=t[15];let i;return t[16]===r?i=t[17]:(i=(0,_.jsxs)(`div`,{role:`alert`,className:`flex min-h-0 flex-1 flex-col items-center justify-center gap-1 px-6 text-center`,children:[e,(0,_.jsx)(`p`,{className:`max-w-sm text-xs leading-relaxed text-muted-foreground`,children:r})]}),t[16]=r,t[17]=i),i}if(!j){let e;return t[18]===Symbol.for(`react.memo_cache_sentinel`)?(e=(0,_.jsx)(f,{}),t[18]=e):e=t[18],e}let L=S,R;t[19]!==D||t[20]!==j||t[21]!==O||t[22]!==v||t[23]!==C?(R=d(h,{css:g,font:j,theme:C,background:D,foreground:O,heading:L(v({$_hash:`e26efca047ed0020`,$_tree:`Font preview`})),sample:L(v({$_hash:`570fc00b92df0235`,$_tree:`The quick brown fox jumps over the lazy dog.`}))}),t[19]=D,t[20]=j,t[21]=O,t[22]=v,t[23]=C,t[24]=R):R=t[24];let z=R,B;return t[25]!==e.name||t[26]!==z?(B=(0,_.jsx)(`iframe`,{title:e.name,srcDoc:z,sandbox:``,className:`min-h-0 flex-1 border-0`}),t[25]=e.name,t[26]=z,t[27]=B):B=t[27],B}function S(e){return e.replaceAll(`&`,`&amp;`).replaceAll(`<`,`&lt;`).replaceAll(`>`,`&gt;`)}export{x as default};